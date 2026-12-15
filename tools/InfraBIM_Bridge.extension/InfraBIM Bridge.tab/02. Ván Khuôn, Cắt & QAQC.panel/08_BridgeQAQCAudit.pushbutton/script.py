# -*- coding: utf-8 -*-
"""
Tool 08: Kiem toan QA/QC Mo hinh Cau & BOQ 5D Thuc Te (Read-Only mac dinh | Revit 2024 - 2027)
  1. Model Health Score: Warnings (<100), Imported CAD (=0), In-Place Families (<=5)
  2. Kiem tra Metadata: Thieu HTC_WBS_PourSeq, HTC_Concrete_Grade, Mark, Volume <= 0
  3. Kiem tra Cot thep LOD 400: Phat hien thanh dai > 11,700 mm (vuot cay thep thuong mai VN)
  4. Tong hop BOQ 5D theo WBS: Be tong (m3), Thep (kg) & Ham luong Thep THUC (kg/m3 be tong Host, tranh bay 7,850!)
  5. Bang loi tuong tac click output.linkify() zoom thang 3D + Xuat CSV UTF-8 BOM + Tuy chon day HTC_Host_Vol_m3
"""
from __future__ import division, print_function

from pyrevit import revit, DB, forms, script
import infrabim_bridge_core as core

doc = revit.doc
output = script.get_output()

CONCRETE_BICS = [
    DB.BuiltInCategory.OST_StructuralFoundation,
    DB.BuiltInCategory.OST_StructuralColumns,
    DB.BuiltInCategory.OST_StructuralFraming,
    DB.BuiltInCategory.OST_Floors,
    DB.BuiltInCategory.OST_Walls,
]

MAX_COMMERCIAL_BAR_MM = 11700.0


def get_level_name(elem):
    try:
        if hasattr(elem, "LevelId") and elem.LevelId and core.get_id_val(elem.LevelId) > 0:
            lv = doc.GetElement(elem.LevelId)
            if lv:
                return lv.Name
    except Exception:
        pass
    return "—"


def get_family_type_label(elem):
    try:
        tid = elem.GetTypeId()
        if tid and core.get_id_val(tid) > 0:
            t = doc.GetElement(tid)
            if t:
                fam = t.FamilyName if hasattr(t, "FamilyName") else ""
                tname = DB.Element.Name.GetValue(t)
                return "{} : {}".format(fam, tname) if fam else tname
    except Exception:
        pass
    return elem.Name or "—"


def audit_model():
    issues = []  # [ElementId_link, ElementId_raw, Category, FamilyType, Level, Rule, Severity, CurrentValue, Details]

    # 1. Model Health metrics
    warnings_cnt = len(list(doc.GetWarnings()))
    imported_cad = [
        imp for imp in DB.FilteredElementCollector(doc).OfClass(DB.ImportInstance)
        if not imp.IsLinked
    ]
    inplace_fams = [
        fi for fi in DB.FilteredElementCollector(doc).OfClass(DB.FamilyInstance)
        if fi.Symbol and fi.Symbol.Family and fi.Symbol.Family.IsInPlace
    ]

    for cad in imported_cad:
        issues.append([
            output.linkify(cad.Id), str(core.get_id_val(cad.Id)), "ImportInstance", cad.Name, "—",
            "CAD_IMPORTED", "Critical", "Imported CAD",
            "Cấm Import CAD vào mô hình Cầu! Hãy xóa và dùng Link CAD để tránh phình file & lỗi tọa độ.",
        ])

    # 2. Audit Concrete / Structural Bridge elements & build Concrete BOQ by WBS
    cat_filter = DB.ElementMulticategoryFilter(core.to_net_id_list([DB.ElementId(b) for b in CONCRETE_BICS]))
    struct_elems = list(
        DB.FilteredElementCollector(doc).WherePasses(cat_filter).WhereElementIsNotElementType()
    )

    boq_by_wbs = {}  # wbs -> {'concrete_m3': 0.0, 'steel_kg': 0.0, 'elem_cnt': 0}

    for el in struct_elems:
        cat_name = el.Category.Name if el.Category else "—"
        ft_label = get_family_type_label(el)
        lvl_name = get_level_name(el)
        vol_m3 = core.get_element_volume_m3(el)
        wbs = core.get_param_str(el, "HTC_WBS_PourSeq")
        grade = core.get_param_str(el, "HTC_Concrete_Grade")
        mark = core.get_param_str(el, "Mark")

        wbs_key = wbs if wbs else "UNASSIGNED_WBS"
        if wbs_key not in boq_by_wbs:
            boq_by_wbs[wbs_key] = {"concrete_m3": 0.0, "steel_kg": 0.0, "elem_cnt": 0}
        boq_by_wbs[wbs_key]["concrete_m3"] += vol_m3
        boq_by_wbs[wbs_key]["elem_cnt"] += 1

        if vol_m3 <= 1e-6:
            issues.append([
                output.linkify(el.Id), str(core.get_id_val(el.Id)), cat_name, ft_label, lvl_name,
                "ZERO_VOLUME", "Critical", "0.000 m³",
                "Cấu kiện có thể tích <= 0 (lỗi hình học hoặc bị cắt rỗng hoàn toàn).",
            ])
        if not wbs:
            issues.append([
                output.linkify(el.Id), str(core.get_id_val(el.Id)), cat_name, ft_label, lvl_name,
                "MISSING_WBS", "Warning", "(Trống)",
                "Thiếu mã HTC_WBS_PourSeq (khóa nối 4D/5D đối soát 06.THKL).",
            ])
        if not grade:
            issues.append([
                output.linkify(el.Id), str(core.get_id_val(el.Id)), cat_name, ft_label, lvl_name,
                "MISSING_GRADE", "Info", "(Trống)",
                "Chưa gán mác bê tông HTC_Concrete_Grade (C30/C35/C50).",
            ])
        if not mark:
            issues.append([
                output.linkify(el.Id), str(core.get_id_val(el.Id)), cat_name, ft_label, lvl_name,
                "MISSING_MARK", "Info", "(Trống)",
                "Chưa đánh số hiệu Mark phục vụ Auto-Tag & Shop Drawing.",
            ])

    # 3. Audit Structural Rebar (Length > 11,700 mm + True Steel Weight kg by Host WBS)
    rebars = list(
        DB.FilteredElementCollector(doc)
        .OfCategory(DB.BuiltInCategory.OST_Rebar)
        .WhereElementIsNotElementType()
    )
    rebar_host_updates = []  # (rebar_elem, host_vol_m3)

    for rb in rebars:
        p_bar_len = rb.get_Parameter(DB.BuiltInParameter.REBAR_ELEM_LENGTH)
        p_tot_len = rb.get_Parameter(DB.BuiltInParameter.REBAR_ELEM_TOTAL_LENGTH)
        bar_len_mm = core.ft_to_mm(p_bar_len.AsDouble()) if (p_bar_len and p_bar_len.HasValue) else 0.0
        tot_len_m = core.ft_to_m(p_tot_len.AsDouble()) if (p_tot_len and p_tot_len.HasValue) else (bar_len_mm / 1000.0)

        rb_type = doc.GetElement(rb.GetTypeId())
        dia_mm = 0.0
        if rb_type is not None:
            if hasattr(rb_type, "BarNominalDiameter"):
                dia_mm = core.ft_to_mm(rb_type.BarNominalDiameter)
            elif hasattr(rb_type, "BarModelDiameter"):
                dia_mm = core.ft_to_mm(rb_type.BarModelDiameter)

        weight_kg = tot_len_m * 0.006165 * (dia_mm ** 2)

        host_wbs = core.get_param_str(rb, "HTC_WBS_PourSeq")
        host_vol = 0.0
        if hasattr(rb, "GetHostId"):
            host_el = doc.GetElement(rb.GetHostId())
            if host_el is not None:
                host_vol = core.get_element_volume_m3(host_el)
                if not host_wbs:
                    host_wbs = core.get_param_str(host_el, "HTC_WBS_PourSeq")
                if host_vol > 0:
                    rebar_host_updates.append((rb, host_vol))

        wbs_key = host_wbs if host_wbs else "UNASSIGNED_WBS"
        if wbs_key not in boq_by_wbs:
            boq_by_wbs[wbs_key] = {"concrete_m3": 0.0, "steel_kg": 0.0, "elem_cnt": 0}
        boq_by_wbs[wbs_key]["steel_kg"] += weight_kg

        if bar_len_mm > MAX_COMMERCIAL_BAR_MM:
            issues.append([
                output.linkify(rb.Id), str(core.get_id_val(rb.Id)), "Structural Rebar",
                get_family_type_label(rb), get_level_name(rb),
                "REBAR_OVER_11700MM", "Critical", "{:.0f} mm".format(bar_len_mm),
                "Thanh thép dài vượt cây thương mại 11,700 mm! Cần cắt chia mối nối so le hoặc dùng Coupler.",
            ])

    # Compute Model Health Score (0 - 100)
    score = 100
    if warnings_cnt > 300:
        score -= 30
    elif warnings_cnt > 100:
        score -= 12
    score -= min(30, len(imported_cad) * 15)
    if len(inplace_fams) > 15:
        score -= 15
    elif len(inplace_fams) > 5:
        score -= 5
    score = max(0, score)

    return {
        "score": score,
        "warnings_cnt": warnings_cnt,
        "imported_cad_cnt": len(imported_cad),
        "inplace_cnt": len(inplace_fams),
        "struct_cnt": len(struct_elems),
        "rebar_cnt": len(rebars),
        "issues": issues,
        "boq_by_wbs": boq_by_wbs,
        "rebar_host_updates": rebar_host_updates,
    }


def main():
    res = audit_model()

    output.print_md("## InfraBIM Bridge — Báo Cáo Kiểm Toán QA/QC & BOQ 5D (Read-Only)")
    health_label = "KHỎE — Sẵn sàng CDE Shared" if res["score"] >= 85 else ("CẦN DỌN DẸP" if res["score"] >= 65 else "NGUY HIỂM — Bắt buộc xử lý")
    output.print_table(
        table_data=[
            ["Model Health Score", "{} / 100 ({})".format(res["score"], health_label)],
            ["Revit Warnings (Ngưỡng < 100)", str(res["warnings_cnt"])],
            ["Imported CAD (Ngưỡng = 0)", str(res["imported_cad_cnt"])],
            ["In-Place Families (Ngưỡng <= 5)", str(res["inplace_cnt"])],
            ["Tổng cấu kiện Kết cấu / Thép", "{} cấu kiện BT · {} thanh/nhóm Rebar".format(res["struct_cnt"], res["rebar_cnt"])],
            ["Tổng vấn đề QA/QC phát hiện", str(len(res["issues"]))],
        ],
        columns=["Chỉ số Model Health", "Kết quả thực tế"],
    )

    # BOQ 5D Summary with TRUE Rebar Ratio (Steel kg / Concrete Host m3)
    output.print_md("### 1. Tổng Hợp BOQ 5D Theo Mã WBS (`HTC_WBS_PourSeq`) — Tránh Bẫy 7,850 kg/m³")
    boq_rows = []
    tot_conc = 0.0
    tot_steel = 0.0
    for wbs_key in sorted(res["boq_by_wbs"].keys()):
        d = res["boq_by_wbs"][wbs_key]
        c_m3 = d["concrete_m3"]
        s_kg = d["steel_kg"]
        tot_conc += c_m3
        tot_steel += s_kg
        ratio_str = "{:.1f} kg/m³".format(s_kg / c_m3) if (c_m3 > 1e-4 and s_kg > 0) else "—"
        boq_rows.append([wbs_key, str(d["elem_cnt"]), "{:.2f}".format(c_m3), "{:.1f}".format(s_kg), ratio_str])

    tot_ratio = "{:.1f} kg/m³".format(tot_steel / tot_conc) if (tot_conc > 1e-4 and tot_steel > 0) else "—"
    boq_rows.append(["**TỔNG TOÀN MÔ HÌNH**", str(res["struct_cnt"]), "**{:.2f}**".format(tot_conc), "**{:.1f}**".format(tot_steel), "**{}**".format(tot_ratio)])
    output.print_table(
        table_data=boq_rows,
        columns=["HTC_WBS_PourSeq", "Số cấu kiện", "Bê tông (m³)", "Thép (kg)", "Hàm lượng Thực (kg/m³)"],
    )

    # Issues table (clickable linkify)
    output.print_md("### 2. Chi Tiết Lỗi QA/QC (Click vào ElementId để chọn & zoom 3D)")
    if res["issues"]:
        display_issues = [
            [r[0], r[2], r[3], r[4], r[5], r[6], r[7], r[8]] for r in res["issues"][:120]
        ]
        output.print_table(
            table_data=display_issues,
            columns=["ElementId", "Category", "Family : Type", "Level", "Rule", "Severity", "CurrentValue", "Details"],
        )
        if len(res["issues"]) > 120:
            output.print_md("> *Đang hiển thị 120/{} lỗi đầu tiên. Xuất file CSV bên dưới để xem đầy đủ 100%.*".format(len(res["issues"])))
    else:
        output.print_md("> **CHÚC MỪNG! 0 lỗi QA/QC phát hiện — Mô hình đạt chuẩn phát hành CDE!**")

    # Optional CSV export (UTF-8 BOM)
    out_csv = forms.save_file(file_ext="csv", default_name="InfraBIM_QAQC_Issues_Report.csv")
    if out_csv:
        headers = ["ElementId", "Category", "FamilyType", "Level", "Rule", "Severity", "CurrentValue", "Details"]
        csv_data = [[r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8]] for r in res["issues"]]
        core.write_csv_rows(out_csv, headers, csv_data)
        output.print_md("> **Đã xuất báo cáo QA/QC CSV UTF-8 BOM:** `{}`".format(out_csv))

    # Optional confirmed write: Push HTC_Host_Vol_m3 to Rebar instances
    if res["rebar_host_updates"]:
        do_push = forms.alert(
            "Tim thay {} doi tuong Rebar co Host Be tong hop le.\n"
            "Ban co muon ghi the tich be tong Host vao tham bien HTC_Host_Vol_m3 tren Rebar de tinh Ham luong thep chuan ngay trong Revit Schedule khong?".format(
                len(res["rebar_host_updates"])
            ),
            yes=True,
            no=True,
        )
        if do_push:
            pushed = 0
            with revit.Transaction("InfraBIM: Dong bo HTC_Host_Vol_m3 cho Rebar"):
                for rb, h_vol in res["rebar_host_updates"]:
                    if core.set_param_value(rb, "HTC_Host_Vol_m3", round(h_vol, 3)):
                        pushed += 1
            output.print_md("> **Đã đồng bộ `HTC_Host_Vol_m3` cho `{}` thanh/nhóm Rebar.**".format(pushed))


if __name__ == "__main__":
    main()
