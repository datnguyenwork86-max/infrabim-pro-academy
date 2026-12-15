# -*- coding: utf-8 -*-
"""
Tool 04: Tinh & Dong bo Cao do Da Ke Goi (Bearing Pedestal) bu Sieu cao & Sole Plate (Revit 2024 - 2027)
Cong thuc chuan Viet Nam Bridge BIM (TCVN 11823):
  Z_Road_i   = Z_Road_CL + Offset_y_i * (Superelevation_Pct / 100)
  t_SolePlate = 25 mm neu |Long_Grade_Pct| > 1.0% (nguoc lai 0 mm)
  Z_Pedestal = Z_Road_i - (h_Asphalt + h_Deck + h_Haunch + H_Girder + t_SolePlate + H_Bearing + h_Grout) / 1000
  H_Pedestal = (Z_Pedestal - Z_PierCap_Top) * 1000  [Yeu cau: 150 mm <= H_Pedestal <= 600 mm]
"""
from __future__ import division, print_function

import os
from pyrevit import revit, DB, forms, script
import infrabim_bridge_core as core

doc = revit.doc
output = script.get_output()


def compute_pedestal_row(r):
    pid = r.get("Pedestal_ID") or r.get("Mark") or "PED-01"
    z_cl = core.parse_float(r.get("Z_Road_CL_m"), 15.0)
    off_y = core.parse_float(r.get("Offset_y_m"), 0.0)
    ic_pct = core.parse_float(r.get("Superelevation_Pct"), 2.0)
    grade_pct = core.parse_float(r.get("Long_Grade_Pct"), 0.0)
    h_asp = core.parse_float(r.get("h_Asphalt_mm"), 70.0)
    h_deck = core.parse_float(r.get("h_Deck_mm"), 200.0)
    h_haunch = core.parse_float(r.get("h_Haunch_mm"), 50.0)
    h_girder = core.parse_float(r.get("H_Girder_mm"), 1650.0)
    h_bearing = core.parse_float(r.get("H_Bearing_mm"), 78.0)
    h_grout = core.parse_float(r.get("h_Grout_mm"), 30.0)
    z_cap = core.parse_float(r.get("Z_PierCap_Top_m"), 12.6)

    t_sole = core.parse_float(r.get("t_SolePlate_mm"), -1.0)
    if t_sole < 0:
        t_sole = 25.0 if abs(grade_pct) > 1.0 else 0.0

    z_road_i = z_cl + off_y * (ic_pct / 100.0)
    stack_m = (h_asp + h_deck + h_haunch + h_girder + t_sole + h_bearing + h_grout) / 1000.0
    z_ped = z_road_i - stack_m
    h_ped_mm = (z_ped - z_cap) * 1000.0

    if h_ped_mm < 150.0:
        status = "FAIL (<150mm!)"
    elif h_ped_mm > 600.0:
        status = "WARN (>600mm)"
    else:
        status = "PASS (TCVN)"

    return {
        "id": pid,
        "z_road_i": z_road_i,
        "t_sole": t_sole,
        "z_ped": z_ped,
        "h_ped_mm": h_ped_mm,
        "status": status,
    }


def main():
    sample_csv = core.get_resource_path("sample_Pedestals_SuoiCho_N2.csv")
    mode = forms.CommandSwitchWindow.show(
        [
            "Chon file CSV thong so Da ke goi tu may tinh",
            "Dung file mau Cau Suoi Cho N2 (resources)",
        ],
        message="Chon nguon bang tinh cao do Da ke goi:",
    )
    if not mode:
        return
    csv_path = sample_csv if (mode.startswith("Dung file mau") and os.path.exists(sample_csv)) else forms.pick_file(file_ext="csv")
    if not csv_path:
        return

    raw_rows = core.read_csv_dicts(csv_path)
    if not raw_rows:
        forms.alert("File CSV rong!", exitscript=True)

    results = [compute_pedestal_row(r) for r in raw_rows]
    res_by_mark = {x["id"]: x for x in results}

    # Tim cac FamilyInstance trong mo hinh co Mark trung Pedestal_ID de hoi dong bo vao Revit
    matched_elems = []
    for fi in DB.FilteredElementCollector(doc).OfClass(DB.FamilyInstance).WhereElementIsNotElementType():
        mk = core.get_param_str(fi, "Mark")
        if mk and mk in res_by_mark:
            matched_elems.append((fi, res_by_mark[mk]))

    updated_cnt = 0
    if matched_elems:
        do_sync = forms.alert(
            "Tim thay {} cau kien Da ke goi trong mo hinh co Mark trung khop CSV.\n"
            "Ban co muon TU DONG ghi tham bien H_Pedestal_mm & H_Pedestal (height) vao Revit khong?".format(len(matched_elems)),
            yes=True,
            no=True,
        )
        if do_sync:
            with revit.Transaction("InfraBIM: Cap nhat chieu cao Da ke goi (H_Pedestal)"):
                for fi, info in matched_elems:
                    ok1 = core.set_param_value(fi, "H_Pedestal_mm", round(info["h_ped_mm"], 1))
                    ok2 = core.set_param_value(fi, "H_Pedestal", core.mm_to_ft(info["h_ped_mm"]))
                    core.set_param_value(fi, "HTC_Elev_HonDau_Z", "{:.3f}".format(info["z_ped"]))
                    if ok1 or ok2:
                        updated_cnt += 1

    # Xuat bang ket qua HTML dep trong pyRevit
    output.print_md("## InfraBIM Bridge — Bảng Kiểm Toán Cao Độ Đá Kê Gối & Sole Plate")
    output.print_md(
        "- **Nguồn CSV:** `{}` | **Tổng số gối:** `{}` | **Đã đồng bộ vào Revit:** `{}`".format(
            os.path.basename(csv_path), len(results), updated_cnt
        )
    )
    table_rows = [
        [
            x["id"],
            "{:.3f} m".format(x["z_road_i"]),
            "{:.0f} mm".format(x["t_sole"]),
            "{:.3f} m".format(x["z_ped"]),
            "{:.1f} mm".format(x["h_ped_mm"]),
            x["status"],
        ]
        for x in results
    ]
    output.print_table(
        table_data=table_rows,
        columns=["Pedestal ID", "Z_Road_i", "t_SolePlate", "Z_Pedestal (Đỉnh)", "H_Pedestal", "Kiểm toán TCVN 11823"],
    )

    # Tuy chon xuat file CSV Trac dac UTF-8 BOM
    out_csv = forms.save_file(file_ext="csv", default_name="Bang_CaoDo_DaKeGoi_TracDac.csv")
    if out_csv:
        headers = ["Pedestal_ID", "Z_Road_i_m", "t_SolePlate_mm", "Z_Pedestal_Top_m", "H_Pedestal_mm", "Status_TCVN11823"]
        csv_rows = [
            [x["id"], "{:.3f}".format(x["z_road_i"]), "{:.0f}".format(x["t_sole"]), "{:.3f}".format(x["z_ped"]), "{:.1f}".format(x["h_ped_mm"]), x["status"]]
            for x in results
        ]
        core.write_csv_rows(out_csv, headers, csv_rows)
        output.print_md("> **Đã xuất bảng trắc đạc Excel UTF-8 BOM:** `{}`".format(out_csv))


if __name__ == "__main__":
    main()
