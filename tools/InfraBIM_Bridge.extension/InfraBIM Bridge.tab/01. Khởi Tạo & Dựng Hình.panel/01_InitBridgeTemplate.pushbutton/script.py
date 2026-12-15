# -*- coding: utf-8 -*-
"""
Tool 01: Khoi tao Chuan Cau Duong (Revit 2024 - 2027)
  1. Nap & gan 10 Shared Parameters tu resources/HTC_SharedParameters.txt (DB.GroupTypeId.Data)
  2. Tao 5 vat lieu Be tong Cau (C10, C25, C30, C35, C50) voi mau phan biet ro rang
  3. Tao 3 View Filter QA/QC (C30, C35, C50) va ap dung len ActiveView (neu cho phep)
  4. Tuy chon sinh Mo hinh Lab Cau Ho Voi (3 Levels, 4 Grids, Be Mo M1) de thu nghiem ngay
"""
from __future__ import division, print_function

import os
from pyrevit import revit, DB, forms, script
import infrabim_bridge_core as core

doc = revit.doc
app = doc.Application
output = script.get_output()

BRIDGE_BICS = [
    DB.BuiltInCategory.OST_StructuralFoundation,
    DB.BuiltInCategory.OST_StructuralColumns,
    DB.BuiltInCategory.OST_StructuralFraming,
    DB.BuiltInCategory.OST_Floors,
    DB.BuiltInCategory.OST_Walls,
    DB.BuiltInCategory.OST_GenericModel,
    DB.BuiltInCategory.OST_Rebar,
]

# Bo sung cac Category Ha tang Cau (Revit 2023-2027) neu co trong BuiltInCategory
OPTIONAL_BRIDGE_BIC_NAMES = [
    "OST_BridgeAbutments",
    "OST_BridgePiers",
    "OST_BridgeFraming",
    "OST_BridgeDecks",
    "OST_BridgeBearings",
    "OST_BridgeFoundations",
    "OST_BridgeCables",
]

CONCRETE_MATERIALS = [
    ("BT_C10_Lot", (180, 180, 180)),
    ("BT_C25_PhuKien", (160, 210, 190)),
    ("BT_C30_CocBeMo", (90, 185, 130)),
    ("BT_C35_ThanTruXaMu", (70, 145, 225)),
    ("BT_C50_DamDUL", (235, 135, 65)),
]

FILTER_SPECS = [
    ("InfraBIM_QAQC_BT_C30", "C30", (34, 197, 94)),
    ("InfraBIM_QAQC_BT_C35", "C35", (59, 130, 246)),
    ("InfraBIM_QAQC_BT_C50", "C50", (249, 115, 22)),
]


def get_bridge_categories():
    cat_set = app.Create.NewCategorySet()
    cat_ids = []
    bics = list(BRIDGE_BICS)
    for name in OPTIONAL_BRIDGE_BIC_NAMES:
        if hasattr(DB.BuiltInCategory, name):
            bics.append(getattr(DB.BuiltInCategory, name))
    for bic in bics:
        try:
            cat = doc.Settings.Categories.get_Item(bic)
            if cat and cat.AllowsBoundParameters:
                cat_set.Insert(cat)
                cat_ids.append(cat.Id)
        except Exception:
            pass
    return cat_set, cat_ids


def bind_shared_parameters(cat_set):
    sp_path = core.get_resource_path("HTC_SharedParameters.txt")
    if not os.path.exists(sp_path):
        forms.alert("Khong tim thay file: {}".format(sp_path), exitscript=True)

    prev_sp = app.SharedParametersFilename
    bound_names = []
    skipped_names = []
    try:
        app.SharedParametersFilename = sp_path
        sp_file = app.OpenSharedParameterFile()
        if sp_file is None:
            forms.alert("Khong the mo Shared Parameter file:\n{}".format(sp_path), exitscript=True)

        binding = app.Create.NewInstanceBinding(cat_set)
        binding_map = doc.ParameterBindings

        for grp in sp_file.Groups:
            for defn in grp.Definitions:
                try:
                    ok = binding_map.Insert(defn, binding, DB.GroupTypeId.Data)
                    if not ok:
                        ok = binding_map.ReInsert(defn, binding, DB.GroupTypeId.Data)
                    if ok:
                        bound_names.append(defn.Name)
                    else:
                        skipped_names.append(defn.Name)
                except Exception:
                    skipped_names.append(defn.Name)
    finally:
        if prev_sp and os.path.exists(prev_sp):
            app.SharedParametersFilename = prev_sp
    return bound_names, skipped_names


def ensure_concrete_materials():
    existing = {}
    for m in DB.FilteredElementCollector(doc).OfClass(DB.Material):
        existing[m.Name] = m
    created = []
    for name, (r, g, b) in CONCRETE_MATERIALS:
        if name in existing:
            continue
        mid = DB.Material.Create(doc, name)
        mat = doc.GetElement(mid)
        if mat:
            mat.Color = DB.Color(r, g, b)
            mat.UseRenderAppearanceForShading = False
            created.append(name)
    return created


def ensure_grade_filters(cat_ids):
    if not cat_ids:
        return []
    # Tim tham bien HTC_Concrete_Grade (uu tien) hoac fallback sang Comments
    param_id = None
    it = doc.ParameterBindings.ForwardIterator()
    while it.MoveNext():
        if it.Key and it.Key.Name == "HTC_Concrete_Grade":
            sp_elems = DB.FilteredElementCollector(doc).OfClass(DB.SharedParameterElement)
            for spe in sp_elems:
                if spe.Name == "HTC_Concrete_Grade":
                    param_id = spe.Id
                    break
            break
    if param_id is None:
        param_id = DB.ElementId(DB.BuiltInParameter.ALL_MODEL_INSTANCE_COMMENTS)

    solid_fill = None
    for fp in DB.FilteredElementCollector(doc).OfClass(DB.FillPatternElement):
        if fp.GetFillPattern().IsSolidFill:
            solid_fill = fp.Id
            break

    existing = {
        f.Name: f for f in DB.FilteredElementCollector(doc).OfClass(DB.ParameterFilterElement)
    }
    net_cats = core.to_net_id_list(cat_ids)
    created_filters = []
    active_view = doc.ActiveView
    can_apply_view = (
        active_view is not None
        and not active_view.IsTemplate
        and active_view.AreGraphicsOverridesAllowed()
    )

    for fname, grade, (r, g, b) in FILTER_SPECS:
        pfe = existing.get(fname)
        if pfe is None:
            rule = DB.ParameterFilterRuleFactory.CreateContainsRule(param_id, grade)
            epf = DB.ElementParameterFilter(rule)
            pfe = DB.ParameterFilterElement.Create(doc, fname, net_cats, epf)
            created_filters.append(fname)
        if can_apply_view and pfe is not None:
            try:
                if not active_view.IsFilterApplied(pfe.Id):
                    active_view.AddFilter(pfe.Id)
                ogs = DB.OverrideGraphicSettings()
                if solid_fill:
                    ogs.SetSurfaceForegroundPatternId(solid_fill)
                ogs.SetSurfaceForegroundPatternColor(DB.Color(r, g, b))
                active_view.SetFilterOverrides(pfe.Id, ogs)
            except Exception:
                pass
    return created_filters


def create_bridge_lab_sample():
    lvls = {}
    existing_lvls = {l.Name: l for l in DB.FilteredElementCollector(doc).OfClass(DB.Level)}
    for name, elev_m in [("00_DAY_BE_MO", -2.5), ("01_DINH_BE_MO", 0.0), ("02_DINH_XA_MU", 5.6)]:
        if name in existing_lvls:
            lvls[name] = existing_lvls[name]
        else:
            lv = DB.Level.Create(doc, core.m_to_ft(elev_m))
            lv.Name = name
            lvls[name] = lv

    existing_grids = set(g.Name for g in DB.FilteredElementCollector(doc).OfClass(DB.Grid))
    grid_defs = [
        ("M1", (0.0, -14.0), (0.0, 14.0)),
        ("T1", (16.5, -14.0), (16.5, 14.0)),
        ("M2", (33.0, -14.0), (33.0, 14.0)),
        ("CL", (-4.0, 0.0), (37.0, 0.0)),
    ]
    grids_created = 0
    for gname, p1, p2 in grid_defs:
        if gname in existing_grids:
            continue
        ln = DB.Line.CreateBound(
            DB.XYZ(core.m_to_ft(p1[0]), core.m_to_ft(p1[1]), 0.0),
            DB.XYZ(core.m_to_ft(p2[0]), core.m_to_ft(p2[1]), 0.0),
        )
        g = DB.Grid.Create(doc, ln)
        g.Name = gname
        grids_created += 1

    footing_id = None
    ft = DB.FilteredElementCollector(doc).OfClass(DB.FloorType).FirstElement()
    if ft is not None:
        loop = DB.CurveLoop()
        pts = [(-3.0, -12.5), (3.0, -12.5), (3.0, 12.5), (-3.0, 12.5)]
        for i in range(4):
            a = pts[i]
            b = pts[(i + 1) % 4]
            loop.Append(
                DB.Line.CreateBound(
                    DB.XYZ(core.m_to_ft(a[0]), core.m_to_ft(a[1]), 0.0),
                    DB.XYZ(core.m_to_ft(b[0]), core.m_to_ft(b[1]), 0.0),
                )
            )
        fl = DB.Floor.Create(
            doc, core.to_net_curveloop_list([loop]), ft.Id, lvls["01_DINH_BE_MO"].Id, True, None, 0.0
        )
        core.set_param_value(fl, "HTC_WBS_PourSeq", "BR01-M1-FOOT-01")
        core.set_param_value(fl, "HTC_Concrete_Grade", "C30")
        core.set_param_value(fl, "HTC_Uniclass_Ss", "Ss_20_20")
        core.set_param_value(fl, "Comments", "C30 - Be mong Mo M1 Cau Ho Voi")
        footing_id = fl.Id
    return grids_created, footing_id


def main():
    options = [
        "1. Chi khoi tao Chuan Cau (10 Shared Params + 5 Vat lieu BT + 3 View Filters)",
        "2. Khoi tao Chuan Cau + Sinh kem Mo hinh Lab Cau Ho Voi (Levels, Grids, Be Mo M1)",
    ]
    choice = forms.SelectFromList.show(
        options,
        title="InfraBIM Bridge — Khoi Tao Chuan Cau Duong (Revit 2024–2027)",
        multiselect=False,
        button_name="Thuc thi ngay",
    )
    if not choice:
        return

    with_lab = choice.startswith("2.")
    cat_set, cat_ids = get_bridge_categories()

    with revit.Transaction("InfraBIM: Khoi tao Chuan Cau Duong & Shared Params"):
        bound_params, skipped_params = bind_shared_parameters(cat_set)
        created_mats = ensure_concrete_materials()
        created_filters = ensure_grade_filters(cat_ids)
        grids_cnt, footing_id = (0, None)
        if with_lab:
            grids_cnt, footing_id = create_bridge_lab_sample()

    output.print_md("## InfraBIM Bridge — Kết Quả Khởi Tạo Chuẩn Cầu Đường")
    rows = [
        ["Shared Parameters (HTC_*)", str(len(bound_params)), ", ".join(bound_params) or "Đã tồn tại"],
        ["Vật liệu Bê tông Cầu (C10–C50)", str(len(created_mats)), ", ".join(created_mats) or "Đã đầy đủ"],
        ["View Filters QA/QC (C30/C35/C50)", str(len(created_filters)), ", ".join(created_filters) or "Đã cập nhật lên View"],
    ]
    if with_lab:
        foot_link = output.linkify(footing_id) if footing_id else "Không tìm thấy FloorType"
        rows.append(["Mô hình Lab Cầu Hố Voi", "{} Grids + Bệ M1".format(grids_cnt), foot_link])

    output.print_table(table_data=rows, columns=["Hạng mục", "Số lượng mới", "Chi tiết"])
    output.print_md("> **Gợi ý:** Lưu file này qua `File → Save As → Template (.rte)` để dùng chung cho mọi dự án cầu của phòng BIM!")


if __name__ == "__main__":
    main()
