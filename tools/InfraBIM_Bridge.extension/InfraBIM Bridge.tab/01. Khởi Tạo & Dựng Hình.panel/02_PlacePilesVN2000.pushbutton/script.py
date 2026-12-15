# -*- coding: utf-8 -*-
"""
Tool 02: Dat hang loat Coc khoan nhoi / Tru cau theo CSV toa do VN-2000 (Revit 2024 - 2027)
  - Tu dong hoan doi truc VN-2000 (East_Y -> +X, North_X -> +Y)
  - Quy doi chuan bang GetTotalTransform().OfPoint() & UnitTypeId.Meters
  - Kiem tra nguong an toan < 33 km quanh Internal Origin (ho tro tru goc tu dong neu chua cai Survey Point)
  - Xoay dung goc Azimuth + Skew, gan Mark, Pile_Length, HTC_WBS_PourSeq, HTC_VN2000_* trong 1 Transaction
"""
from __future__ import division, print_function

import os
from pyrevit import revit, DB, forms, script
import infrabim_bridge_core as core

doc = revit.doc
output = script.get_output()


def pick_csv_source():
    sample_csv = core.get_resource_path("sample_28Piles_HoVoi_VN2000.csv")
    mode = forms.CommandSwitchWindow.show(
        [
            "Chon file CSV toa do VN-2000 tu may tinh",
            "Dung file mau 28 Coc Cau Ho Voi (resources)",
        ],
        message="Chon nguon du lieu CSV toa do VN-2000:",
    )
    if not mode:
        return None
    if mode.startswith("Dung file mau") and os.path.exists(sample_csv):
        return sample_csv
    return forms.pick_file(file_ext="csv", title="Chon file CSV toa do VN-2000 (UTF-8)")


def pick_family_symbol():
    bics = [
        DB.BuiltInCategory.OST_StructuralFoundation,
        DB.BuiltInCategory.OST_StructuralColumns,
        DB.BuiltInCategory.OST_GenericModel,
    ]
    cat_filter = DB.ElementMulticategoryFilter(core.to_net_id_list([DB.ElementId(b) for b in bics]))
    symbols = list(
        DB.FilteredElementCollector(doc)
        .OfClass(DB.FamilySymbol)
        .WherePasses(cat_filter)
    )
    if not symbols:
        forms.alert(
            "Mo hinh chua co Family Coc/Tru (Structural Foundations / Columns / Generic Model).\n"
            "Hay Load Family Coc khoan nhoi vao truoc khi chay cong cu!",
            exitscript=True,
        )

    sym_map = {}
    for s in symbols:
        fam_name = s.FamilyName if hasattr(s, "FamilyName") else s.Family.Name
        type_name = DB.Element.Name.GetValue(s)
        label = "{} : {}".format(fam_name, type_name)
        sym_map[label] = s

    picked = forms.SelectFromList.show(
        sorted(sym_map.keys()),
        title="Chon Family Type Coc / Tru de dat hang loat",
        multiselect=False,
    )
    return sym_map[picked] if picked else None


def pick_level():
    levels = sorted(
        list(DB.FilteredElementCollector(doc).OfClass(DB.Level)),
        key=lambda l: l.Elevation,
    )
    if not levels:
        forms.alert("Mo hinh chua co Level nao!", exitscript=True)
    lvl_map = {
        "{} (Z = {:.3f} m)".format(l.Name, core.ft_to_m(l.Elevation)): l for l in levels
    }
    picked = forms.SelectFromList.show(
        list(lvl_map.keys()),
        title="Chon Level tham chieu dat Coc / Tru",
        multiselect=False,
    )
    return lvl_map[picked] if picked else None


def main():
    csv_path = pick_csv_source()
    if not csv_path:
        return

    rows = core.read_csv_dicts(csv_path)
    if not rows:
        forms.alert("File CSV rong hoac khong doc duoc dong du lieu nao!", exitscript=True)

    symbol = pick_family_symbol()
    if not symbol:
        return
    level = pick_level()
    if not level:
        return

    # Kiem tra diem dau tien de phat hien mo hinh chua thiet lap Survey Point VN-2000 (> 33 km)
    first = rows[0]
    e0 = core.parse_float(first.get("East_Y_VN2000") or first.get("East_Y") or first.get("Y"))
    n0 = core.parse_float(first.get("North_X_VN2000") or first.get("North_X") or first.get("X"))
    z0 = core.parse_float(first.get("Elev_Z") or first.get("Z"), 0.0)
    test_pt = core.vn2000_to_internal_xyz(doc, e0, n0, z0)
    dist_m = core.check_internal_origin_safety_m(test_pt)

    use_relative_shift = False
    if dist_m > 30000.0:
        res = forms.alert(
            "CANH BAO AN TOAN TOA DO (< 33 km)!\n\n"
            "Diem dat dau tien cach Internal Origin {:.1f} km (do mo hinh chua cai dat Survey Point VN-2000).\n"
            "Chon 'Yes' de TU DONG tru toa do diem dau (E0={:.3f}, N0={:.3f}) dua cum coc ve gan (0,0) de giu do chinh xac hinh hoc.\n"
            "Chon 'No' de huy va cai dat Survey Point VN-2000 truoc.".format(dist_m / 1000.0, e0, n0),
            yes=True,
            no=True,
        )
        if not res:
            return
        use_relative_shift = True

    is_col = (
        symbol.Category is not None
        and core.get_id_val(symbol.Category.Id) == core.get_id_val(DB.ElementId(DB.BuiltInCategory.OST_StructuralColumns))
    )
    struct_type = DB.Structure.StructuralType.Column if is_col else DB.Structure.StructuralType.Footing

    placed_rows = []
    skipped = 0

    with revit.Transaction("InfraBIM: Dat {} Coc/Tru VN-2000".format(len(rows))):
        if not symbol.IsActive:
            symbol.Activate()
            doc.Regenerate()

        for idx, r in enumerate(rows, 1):
            mark = r.get("Mark") or r.get("ID") or "P-{:02d}".format(idx)
            east_m = core.parse_float(r.get("East_Y_VN2000") or r.get("East_Y") or r.get("Y"))
            north_m = core.parse_float(r.get("North_X_VN2000") or r.get("North_X") or r.get("X"))
            elev_m = core.parse_float(r.get("Elev_Z") or r.get("Z"), core.ft_to_m(level.Elevation))
            az_deg = core.parse_float(r.get("Azimuth_Deg") or r.get("Azimuth"), 90.0)
            skew_deg = core.parse_float(r.get("Skew_Deg") or r.get("Skew"), 0.0)
            length_m = core.parse_float(r.get("Length_m") or r.get("Pile_Length_m"), 0.0)
            wbs = r.get("HTC_WBS_PourSeq") or r.get("WBS") or "BR01-PILE"
            grade = r.get("HTC_Concrete_Grade") or r.get("Grade") or "C30"

            try:
                if use_relative_shift:
                    pt = DB.XYZ(core.m_to_ft(east_m - e0), core.m_to_ft(north_m - n0), core.m_to_ft(elev_m))
                else:
                    pt = core.vn2000_to_internal_xyz(doc, east_m, north_m, elev_m)

                inst = doc.Create.NewFamilyInstance(pt, symbol, level, struct_type)

                rot_rad = core.azimuth_skew_to_revit_rad(az_deg, skew_deg)
                if abs(rot_rad) > 1e-6:
                    axis = DB.Line.CreateBound(pt, pt + DB.XYZ.BasisZ)
                    DB.ElementTransformUtils.RotateElement(doc, inst.Id, axis, rot_rad)

                core.set_param_value(inst, "Mark", mark)
                core.set_param_value(inst, "HTC_WBS_PourSeq", wbs)
                core.set_param_value(inst, "HTC_Concrete_Grade", grade)
                core.set_param_value(inst, "HTC_Uniclass_Ss", "Ss_20_10_60")
                core.set_param_value(inst, "HTC_VN2000_East_Y", "{:.3f}".format(east_m))
                core.set_param_value(inst, "HTC_VN2000_North_X", "{:.3f}".format(north_m))
                core.set_param_value(inst, "HTC_Elev_HonDau_Z", "{:.3f}".format(elev_m))
                if length_m > 0:
                    core.set_param_value(inst, "Pile_Length", core.m_to_ft(length_m))
                    core.set_param_value(inst, "Length", core.m_to_ft(length_m))

                placed_rows.append([
                    output.linkify(inst.Id),
                    mark,
                    "{:.3f}".format(east_m),
                    "{:.3f}".format(north_m),
                    "{:.3f}".format(elev_m),
                    "{:.1f}°".format(skew_deg),
                    wbs,
                ])
            except Exception as ex:
                skipped += 1
                print("[SKIP] Dong {} ({}): {}".format(idx, mark, ex))

    output.print_md("## InfraBIM Bridge — Kết Quả Đặt Cọc/Trụ VN-2000")
    output.print_md(
        "- **Nguồn CSV:** `{}` | **Đã tạo:** `{}` đối tượng | **Bỏ qua:** `{}` | **Chế độ gốc:** `{}`".format(
            os.path.basename(csv_path),
            len(placed_rows),
            skipped,
            "Trừ gốc điểm đầu (an toàn < 33 km)" if use_relative_shift else "VN-2000 Shared Coordinates",
        )
    )
    if placed_rows:
        output.print_table(
            table_data=placed_rows,
            columns=["ElementId", "Mark", "East Y (m)", "North X (m)", "Cao độ Z (m)", "Skew", "WBS"],
        )


if __name__ == "__main__":
    main()
