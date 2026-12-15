# -*- coding: utf-8 -*-
"""
Tool 05: Tu dong cat Mat cat truc giao cho hang loat Tru / Mo xoay xien Skew (Revit 2024 - 2027)
  - Lay truc BasisX cuc bo cua FamilyInstance va chieu phang xuong mat XY (Z = 0) de tranh loi Transform not orthogonal
  - Quy tac ban tay phai: BasisX (phai to giay), BasisY = BasisZ_World (len), BasisZ = X x Y (huong nhin -BasisZ)
  - Tinh kich thuoc hop cat BoundingBoxXYZ bao tron cau kien + le du ±1.5m
  - Gan View Template va chong trung ten View tu dong
"""
from __future__ import division, print_function

from Autodesk.Revit.Exceptions import OperationCanceledException
from Autodesk.Revit.UI.Selection import ObjectType
from pyrevit import revit, DB, forms, script
import infrabim_bridge_core as core

doc = revit.doc
uidoc = revit.uidoc
output = script.get_output()


def get_section_view_family_type():
    for vft in DB.FilteredElementCollector(doc).OfClass(DB.ViewFamilyType):
        if vft.ViewFamily == DB.ViewFamily.Section:
            return vft
    return None


def unique_view_name(base_name, existing_names):
    cand = base_name
    idx = 1
    while cand in existing_names:
        cand = "{}_{:02d}".format(base_name, idx)
        idx += 1
    existing_names.add(cand)
    return cand


def build_section_box(elem, use_longitudinal=False, margin_m=1.5, depth_m=4.0):
    bb = elem.get_BoundingBox(None)
    if bb is None:
        return None

    center = (bb.Min + bb.Max) * 0.5
    if hasattr(elem, "GetTransform"):
        tf = elem.GetTransform()
        raw_dir = tf.BasisY if use_longitudinal else tf.BasisX
    else:
        raw_dir = DB.XYZ.BasisY if use_longitudinal else DB.XYZ.BasisX

    # Chieu phang xuong XY de dam bao he truc truc chuan (orthonormal) ngay ca khi cau doc doc!
    bx = DB.XYZ(raw_dir.X, raw_dir.Y, 0.0)
    if bx.GetLength() < 1e-6:
        bx = DB.XYZ.BasisX
    bx = bx.Normalize()
    by = DB.XYZ.BasisZ
    bz = bx.CrossProduct(by).Normalize()

    sec_tf = DB.Transform.Identity
    sec_tf.Origin = center
    sec_tf.BasisX = bx
    sec_tf.BasisY = by
    sec_tf.BasisZ = bz

    # Chuyen 8 dinh BoundingBox the gioi ve he truc mat cat de do chieu rong & chieu cao chinh xac
    inv = sec_tf.Inverse
    corners = [
        DB.XYZ(x, y, z)
        for x in (bb.Min.X, bb.Max.X)
        for y in (bb.Min.Y, bb.Max.Y)
        for z in (bb.Min.Z, bb.Max.Z)
    ]
    local_pts = [inv.OfPoint(c) for c in corners]
    min_x = min(p.X for p in local_pts) - core.m_to_ft(margin_m)
    max_x = max(p.X for p in local_pts) + core.m_to_ft(margin_m)
    min_y = min(p.Y for p in local_pts) - core.m_to_ft(margin_m)
    max_y = max(p.Y for p in local_pts) + core.m_to_ft(margin_m)
    half_d = core.m_to_ft(depth_m)

    sbox = DB.BoundingBoxXYZ()
    sbox.Transform = sec_tf
    sbox.Min = DB.XYZ(min_x, min_y, -half_d)
    sbox.Max = DB.XYZ(max_x, max_y, half_d)
    return sbox


def main():
    vft = get_section_view_family_type()
    if vft is None:
        forms.alert("Khong tim thay ViewFamilyType = Section trong du an!", exitscript=True)

    bics = [
        DB.BuiltInCategory.OST_StructuralColumns,
        DB.BuiltInCategory.OST_StructuralFoundation,
        DB.BuiltInCategory.OST_StructuralFraming,
        DB.BuiltInCategory.OST_GenericModel,
    ]
    try:
        refs = uidoc.Selection.PickObjects(
            ObjectType.Element,
            core.CategorySelectionFilter(bics),
            "Chon 1 hoac nhieu Tru / Mo / Dam cau xoay xien roi bam Finish (ESC de huy)",
        )
    except OperationCanceledException:
        return

    if not refs:
        return

    mode = forms.CommandSwitchWindow.show(
        [
            "Tao CA HAI: Mat cat Ngang (X) + Mat cat Doc (Y)",
            "Chi tao Mat cat Ngang (theo truc X tru)",
            "Chi tao Mat cat Doc (theo truc Y tru)",
        ],
        message="Chon che do tao Mat cat Tru xien:",
    )
    if not mode:
        return

    templates = [
        v for v in DB.FilteredElementCollector(doc).OfClass(DB.View)
        if v.IsTemplate and v.ViewType == DB.ViewType.Section
    ]
    tpl_map = {"[Khong ap View Template]": None}
    for t in templates:
        tpl_map[t.Name] = t
    picked_tpl = forms.SelectFromList.show(
        sorted(tpl_map.keys()),
        title="Chon View Template ap cho cac Mat cat (tuy chon)",
        multiselect=False,
    )
    tpl_view = tpl_map.get(picked_tpl) if picked_tpl else None

    existing_names = set(v.Name for v in DB.FilteredElementCollector(doc).OfClass(DB.View))
    created = []

    with revit.Transaction("InfraBIM: Tao Mat cat Tru Xien Skew"):
        for idx, ref in enumerate(refs, 1):
            el = doc.GetElement(ref.ElementId)
            mark = core.get_param_str(el, "Mark") or "PIER_{:02d}".format(idx)
            dirs = []
            if mode.startswith("Tao CA HAI"):
                dirs = [("NGANG", False), ("DOC", True)]
            elif "Ngang" in mode:
                dirs = [("NGANG", False)]
            else:
                dirs = [("DOC", True)]

            for suffix, is_long in dirs:
                sbox = build_section_box(el, use_longitudinal=is_long)
                if sbox is None:
                    continue
                sec = DB.ViewSection.CreateSection(doc, vft.Id, sbox)
                sec.Name = unique_view_name("MC_{}_{}".format(mark, suffix), existing_names)
                sec.Scale = 50
                if tpl_view is not None:
                    sec.ViewTemplateId = tpl_view.Id
                created.append([output.linkify(sec.Id), sec.Name, mark, "1:50", tpl_view.Name if tpl_view else "—"])

    output.print_md("## InfraBIM Bridge — Kết Quả Tạo Mặt Cắt Trụ Xiên")
    output.print_md("- **Đã tạo thành công:** `{}` mặt cắt trực giao chuẩn góc xoay Skew.".format(len(created)))
    if created:
        output.print_table(table_data=created, columns=["ViewId", "Tên Mặt cắt", "Cấu kiện", "Tỷ lệ", "View Template"])


if __name__ == "__main__":
    main()
