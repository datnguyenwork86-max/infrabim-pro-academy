# -*- coding: utf-8 -*-
"""
Tool 06: Tinh Dien tich Van khuon Cau bang FaceNormal + BooleanOperationsUtils (Revit 2024 - 2027)
  - Loai mat dinh do be tong (FaceNormal.Z > 0.05)
  - Che do Mong/Than tru: chi tinh mat thanh dung (|Normal.Z| <= 0.05)
  - Che do Xa mu/Dam cau: tinh mat thanh dung + mat day hang (Normal.Z <= 0.05)
  - Tu dong quet cau kien lan can qua BoundingBoxIntersectsFilter, dich ban sao +5mm Z de cat vung tiep xuc (Touching)
  - Quy doi UnitTypeId.SquareMeters, ghi tham bien HTC_Formwork_m2, tao DirectShape kiem chung & xuat CSV BOM
"""
from __future__ import division, print_function

from Autodesk.Revit.Exceptions import OperationCanceledException
from Autodesk.Revit.UI.Selection import ObjectType
from pyrevit import revit, DB, forms, script
import infrabim_bridge_core as core

doc = revit.doc
uidoc = revit.uidoc
output = script.get_output()


def compute_gross_and_net_formwork(elem, include_soffit):
    target_solids = core.get_all_solids(elem)
    if not target_solids:
        return 0.0, 0.0, []

    bb = elem.get_BoundingBox(None)
    neighbors = []
    if bb is not None:
        pad = core.mm_to_ft(20.0)
        outline = DB.Outline(
            bb.Min - DB.XYZ(pad, pad, pad),
            bb.Max + DB.XYZ(pad, pad, pad),
        )
        bb_filter = DB.BoundingBoxIntersectsFilter(outline)
        for nb in DB.FilteredElementCollector(doc).WherePasses(bb_filter).WhereElementIsNotElementType():
            if core.get_id_val(nb.Id) == core.get_id_val(elem.Id) or nb.Category is None:
                continue
            neighbors.append(nb)

    def sum_formwork_sqft(solid_obj):
        total = 0.0
        for face in solid_obj.Faces:
            try:
                uv_box = face.GetBoundingBox()
                mid_uv = (uv_box.Min + uv_box.Max) * 0.5
                normal = face.ComputeNormal(mid_uv)
                # Loai mat dinh do be tong
                if normal.Z > 0.05:
                    continue
                # Neu la Be mong / Than tru: loai them mat day
                if (not include_soffit) and normal.Z < -0.05:
                    continue
                total += face.Area
            except Exception:
                pass
        return total

    gross_sqft = 0.0
    net_sqft = 0.0
    net_solids = []
    shift_tf = DB.Transform.CreateTranslation(DB.XYZ(0.0, 0.0, core.mm_to_ft(5.0)))

    for raw_solid in target_solids:
        gross_sqft += sum_formwork_sqft(raw_solid)
        working = DB.SolidUtils.Clone(raw_solid)

        for nb in neighbors:
            for nb_solid in core.get_all_solids(nb):
                try:
                    # Dich nhe +5mm theo Z tren BAN SAO de xu ly tinh huong cham mat (Touching)
                    shifted_nb = DB.SolidUtils.CreateTransformed(nb_solid, shift_tf)
                    diff = DB.BooleanOperationsUtils.ExecuteBooleanOperation(
                        working, shifted_nb, DB.BooleanOperationsType.Difference
                    )
                    if diff is not None and diff.Volume > 1e-6:
                        working = diff
                except Exception:
                    pass

        net_sqft += sum_formwork_sqft(working)
        net_solids.append(working)

    return core.sqft_to_sqm(gross_sqft), core.sqft_to_sqm(net_sqft), net_solids


def main():
    bics = [
        DB.BuiltInCategory.OST_StructuralFoundation,
        DB.BuiltInCategory.OST_StructuralColumns,
        DB.BuiltInCategory.OST_StructuralFraming,
        DB.BuiltInCategory.OST_Floors,
        DB.BuiltInCategory.OST_Walls,
        DB.BuiltInCategory.OST_GenericModel,
    ]
    try:
        refs = uidoc.Selection.PickObjects(
            ObjectType.Element,
            core.CategorySelectionFilter(bics),
            "Chon cac cau kien Cau can boc Van khuon roi bam Finish (ESC de huy)",
        )
    except OperationCanceledException:
        return

    if not refs:
        return

    rule_mode = forms.CommandSwitchWindow.show(
        [
            "Xa mu / Dam cau (Mat thanh dung + Mat day hang - Tru tiep xuc)",
            "Be mong / Than tru / Tuong mo (Chi tinh mat thanh dung - Tru tiep xuc)",
        ],
        message="Chon quy tac loc Vector phap tuyen FaceNormal:",
    )
    if not rule_mode:
        return
    include_soffit = rule_mode.startswith("Xa mu")

    make_ds = forms.alert(
        "Ban co muon tao them lop hinh hoc kiem chung DirectShape (Generic Model) de soi truc quan voi TVGS khong?",
        yes=True,
        no=True,
    )

    rows_html = []
    rows_csv = []
    total_gross = 0.0
    total_net = 0.0

    with revit.Transaction("InfraBIM: Boc Van Khuon Cau (Boolean FaceNormal)"):
        for ref in refs:
            el = doc.GetElement(ref.ElementId)
            gross_m2, net_m2, net_solids = compute_gross_and_net_formwork(el, include_soffit)
            deduct_m2 = max(0.0, gross_m2 - net_m2)
            total_gross += gross_m2
            total_net += net_m2

            core.set_param_value(el, "HTC_Formwork_m2", round(net_m2, 2))
            if make_ds and net_solids:
                try:
                    ds = DB.DirectShape.CreateElement(doc, DB.ElementId(DB.BuiltInCategory.OST_GenericModel))
                    geom_list = core.NetList[DB.GeometryObject]()
                    for s in net_solids:
                        geom_list.Add(s)
                    ds.SetShape(geom_list)
                    ds.Name = "InfraBIM_Formwork_Audit_{}".format(core.get_id_val(el.Id))
                except Exception:
                    pass

            mark = core.get_param_str(el, "Mark") or el.Name
            wbs = core.get_param_str(el, "HTC_WBS_PourSeq") or "—"
            cat_name = el.Category.Name if el.Category else "—"
            rows_html.append([
                output.linkify(el.Id),
                mark,
                cat_name,
                wbs,
                "{:.2f}".format(gross_m2),
                "{:.2f}".format(deduct_m2),
                "{:.2f}".format(net_m2),
            ])
            rows_csv.append([
                str(core.get_id_val(el.Id)),
                mark,
                cat_name,
                wbs,
                "{:.2f}".format(gross_m2),
                "{:.2f}".format(deduct_m2),
                "{:.2f}".format(net_m2),
            ])

    output.print_md("## InfraBIM Bridge — Bảng Tổng Hợp Diện Tích Ván Khuôn (Boolean 3D)")
    output.print_md(
        "- **Quy tắc:** `{}` | **Tổng thô:** `{:.2f} m²` | **Đã trừ tiếp xúc:** `{:.2f} m²` | **TỔNG THỰC (NET):** **`{:.2f} m²`**".format(
            "Thành đứng + Đáy hẫng" if include_soffit else "Chỉ mặt thành đứng",
            total_gross,
            max(0.0, total_gross - total_net),
            total_net,
        )
    )
    output.print_table(
        table_data=rows_html,
        columns=["ElementId", "Mark", "Category", "WBS", "Thô (m²)", "Trừ giao (m²)", "Ván khuôn Thực (m²)"],
    )

    out_csv = forms.save_file(file_ext="csv", default_name="InfraBIM_BOQ_VanKhuon_Cau.csv")
    if out_csv:
        core.write_csv_rows(
            out_csv,
            ["ElementId", "Mark", "Category", "HTC_WBS_PourSeq", "Gross_m2", "Deduct_Contact_m2", "Net_Formwork_m2"],
            rows_csv,
        )
        output.print_md("> **Đã xuất bảng ván khuôn Excel UTF-8 BOM:** `{}`".format(out_csv))


if __name__ == "__main__":
    main()
