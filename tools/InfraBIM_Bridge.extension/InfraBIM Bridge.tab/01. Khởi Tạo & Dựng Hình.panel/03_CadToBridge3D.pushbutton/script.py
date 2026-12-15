# -*- coding: utf-8 -*-
"""
Tool 03: CAD Link (DWG / DXF) -> Mo hinh Cau 3D Native Revit (Revit 2024 - 2027)
  - Chon file CAD an toan bang CadImportSelectionFilter (bat ESC khong crash)
  - Doc ten Layer tu GraphicsStyleCategory.Name
  - Tu dong noi chuoi doan thang thanh CurveLoop kin -> kiem tra IsCounterclockwise(BasisZ)
  - Dung Be Mong & Be Tong Lot mo rong +100mm moi canh bang DB.Floor.Create()
  - Dat Coc tai tam Arc/Circle va xoay Than tru xien theo goc canh CAD
"""
from __future__ import division, print_function

import math
from Autodesk.Revit.Exceptions import OperationCanceledException
from Autodesk.Revit.UI.Selection import ObjectType
from pyrevit import revit, DB, forms, script
import infrabim_bridge_core as core

doc = revit.doc
uidoc = revit.uidoc
output = script.get_output()


def get_cad_layer_name(geom_obj):
    try:
        gs = doc.GetElement(geom_obj.GraphicsStyleId)
        if gs and gs.GraphicsStyleCategory:
            return gs.GraphicsStyleCategory.Name
    except Exception:
        pass
    return ""


def flatten_pt(pt):
    return DB.XYZ(pt.X, pt.Y, 0.0)


def extract_cad_geometry_by_layer(import_inst):
    """Tra ve dict: layer_name -> {'arcs': [...], 'lines': [...]}"""
    data = {}
    opt = DB.Options()
    geom = import_inst.get_Geometry(opt)
    if geom is None:
        return data

    def add_item(layer, kind, obj):
        if not layer:
            return
        if layer not in data:
            data[layer] = {"arcs": [], "lines": []}
        data[layer][kind].append(obj)

    for g_obj in geom:
        if isinstance(g_obj, DB.GeometryInstance):
            for item in g_obj.GetInstanceGeometry():
                layer = get_cad_layer_name(item)
                if isinstance(item, DB.Arc):
                    add_item(layer, "arcs", item)
                elif isinstance(item, DB.Line):
                    add_item(layer, "lines", item)
                elif isinstance(item, DB.PolyLine):
                    coords = item.GetCoordinates()
                    for i in range(len(coords) - 1):
                        p1 = flatten_pt(coords[i])
                        p2 = flatten_pt(coords[i + 1])
                        if p1.DistanceTo(p2) > 1e-4:
                            add_item(layer, "lines", DB.Line.CreateBound(p1, p2))
    return data


def chain_lines_to_closed_loops(lines, tol_ft=0.01):
    """Ghep cac doan Line roi rac tren cung Layer thanh cac CurveLoop kin."""
    remaining = []
    for ln in lines:
        p0 = flatten_pt(ln.GetEndPoint(0))
        p1 = flatten_pt(ln.GetEndPoint(1))
        if p0.DistanceTo(p1) > tol_ft:
            remaining.append((p0, p1))

    loops = []
    while remaining:
        chain = [remaining.pop(0)]
        changed = True
        while changed:
            changed = False
            tail = chain[-1][1]
            for idx, (a, b) in enumerate(remaining):
                if a.DistanceTo(tail) <= tol_ft:
                    chain.append((a, b))
                    remaining.pop(idx)
                    changed = True
                    break
                elif b.DistanceTo(tail) <= tol_ft:
                    chain.append((b, a))
                    remaining.pop(idx)
                    changed = True
                    break
            if chain[0][0].DistanceTo(chain[-1][1]) <= tol_ft and len(chain) >= 3:
                break

        if len(chain) >= 3 and chain[0][0].DistanceTo(chain[-1][1]) <= tol_ft:
            cl = DB.CurveLoop()
            ok = True
            for i in range(len(chain)):
                p_start = chain[i][0]
                p_end = chain[(i + 1) % len(chain)][0]
                if p_start.DistanceTo(p_end) <= 1e-4:
                    ok = False
                    break
                cl.Append(DB.Line.CreateBound(p_start, p_end))
            if ok and not cl.IsOpen():
                loops.append(cl)
    return loops


def get_loop_center_and_angle(curve_loop):
    pts = [c.GetEndPoint(0) for c in curve_loop]
    cx = sum(p.X for p in pts) / float(len(pts))
    cy = sum(p.Y for p in pts) / float(len(pts))
    first_curve = list(curve_loop)[0]
    vec = first_curve.GetEndPoint(1) - first_curve.GetEndPoint(0)
    angle_rad = math.atan2(vec.Y, vec.X)
    return DB.XYZ(cx, cy, 0.0), angle_rad


def pick_optional_symbol(title_txt, bic_list):
    cat_filter = DB.ElementMulticategoryFilter(core.to_net_id_list([DB.ElementId(b) for b in bic_list]))
    syms = list(DB.FilteredElementCollector(doc).OfClass(DB.FamilySymbol).WherePasses(cat_filter))
    if not syms:
        return None
    sym_map = {"[Bo qua khong dung]": None}
    for s in syms:
        fam = s.FamilyName if hasattr(s, "FamilyName") else s.Family.Name
        tname = DB.Element.Name.GetValue(s)
        sym_map["{} : {}".format(fam, tname)] = s
    picked = forms.SelectFromList.show(sorted(sym_map.keys()), title=title_txt, multiselect=False)
    return sym_map.get(picked) if picked else None


def main():
    try:
        ref = uidoc.Selection.PickObject(
            ObjectType.Element,
            core.CadImportSelectionFilter(),
            "Chon file CAD Link / Import mat bang Cau (nhan ESC de huy)",
        )
    except OperationCanceledException:
        return

    cad_inst = doc.GetElement(ref.ElementId)
    layer_data = extract_cad_geometry_by_layer(cad_inst)
    if not layer_data:
        forms.alert("Khong trich xuat duoc net ve nao (Arc/Line/PolyLine) tu file CAD da chon!", exitscript=True)

    all_layers = sorted(layer_data.keys())
    layer_choices = ["[Bo qua]"] + all_layers

    pile_layer = forms.SelectFromList.show(
        layer_choices,
        title="Buoc 1/3: Chon Layer CAD cho COC (Arc/Circle) — vd: 01_COC_D1000",
        multiselect=False,
    )
    if pile_layer is None:
        return
    foot_layer = forms.SelectFromList.show(
        layer_choices,
        title="Buoc 2/3: Chon Layer CAD cho BE MO & BT LOT (+100mm) — vd: 02_BE_MO_M1",
        multiselect=False,
    )
    if foot_layer is None:
        return
    pier_layer = forms.SelectFromList.show(
        layer_choices,
        title="Buoc 3/3: Chon Layer CAD cho THAN TRU XIEN — vd: 03_THAN_TRU_T1",
        multiselect=False,
    )
    if pier_layer is None:
        return

    levels = sorted(list(DB.FilteredElementCollector(doc).OfClass(DB.Level)), key=lambda l: l.Elevation)
    if not levels:
        forms.alert("Mo hinh chua co Level!", exitscript=True)
    lvl_map = {"{} (Z={:.2f}m)".format(l.Name, core.ft_to_m(l.Elevation)): l for l in levels}
    picked_lvl = forms.SelectFromList.show(list(lvl_map.keys()), title="Chon Level dat Be Mo / Coc", multiselect=False)
    if not picked_lvl:
        return
    level = lvl_map[picked_lvl]

    pile_sym = None
    if pile_layer != "[Bo qua]":
        pile_sym = pick_optional_symbol(
            "Chon Family Type Coc khoan nhoi (cho Layer {})".format(pile_layer),
            [DB.BuiltInCategory.OST_StructuralFoundation, DB.BuiltInCategory.OST_GenericModel],
        )

    pier_sym = None
    if pier_layer != "[Bo qua]":
        pier_sym = pick_optional_symbol(
            "Chon Family Type Than Tru (cho Layer {})".format(pier_layer),
            [DB.BuiltInCategory.OST_StructuralColumns, DB.BuiltInCategory.OST_StructuralFoundation, DB.BuiltInCategory.OST_GenericModel],
        )

    floor_types = list(DB.FilteredElementCollector(doc).OfClass(DB.FloorType))
    foot_floor_type = floor_types[0] if floor_types else None
    if foot_layer != "[Bo qua]" and floor_types:
        ft_map = {DB.Element.Name.GetValue(ft): ft for ft in floor_types}
        picked_ft = forms.SelectFromList.show(
            sorted(ft_map.keys()),
            title="Chon FloorType dung cho Be Mo & Be Tong Lot (+100mm)",
            multiselect=False,
        )
        if picked_ft:
            foot_floor_type = ft_map[picked_ft]

    created_piles = []
    created_footings = []
    created_lean = []
    created_piers = []

    with revit.Transaction("InfraBIM: CAD DXF -> Mo hinh Cau 3D"):
        # 1. Dat Coc tu Arc/Circle
        if pile_sym is not None and pile_layer in layer_data:
            if not pile_sym.IsActive:
                pile_sym.Activate()
                doc.Regenerate()
            seen_centers = []
            for idx, arc in enumerate(layer_data[pile_layer]["arcs"], 1):
                c = flatten_pt(arc.Center)
                if any(c.DistanceTo(old) < 0.05 for old in seen_centers):
                    continue
                seen_centers.append(c)
                inst = doc.Create.NewFamilyInstance(c, pile_sym, level, DB.Structure.StructuralType.Footing)
                core.set_param_value(inst, "Mark", "CAD-P{:02d}".format(len(seen_centers)))
                core.set_param_value(inst, "HTC_WBS_PourSeq", "BR01-CAD-PILE")
                core.set_param_value(inst, "HTC_Concrete_Grade", "C30")
                created_piles.append(inst.Id)

        # 2. Dung Be Mo + Be Tong Lot mo rong +100mm bang Floor.Create (Chuan Revit 2024-2027)
        if foot_floor_type is not None and foot_layer in layer_data:
            loops = chain_lines_to_closed_loops(layer_data[foot_layer]["lines"])
            offset_ft = core.mm_to_ft(100.0)
            for idx, lp in enumerate(loops, 1):
                fl = DB.Floor.Create(
                    doc, core.to_net_curveloop_list([lp]), foot_floor_type.Id, level.Id, True, None, 0.0
                )
                core.set_param_value(fl, "Mark", "CAD-FOOT-{:02d}".format(idx))
                core.set_param_value(fl, "HTC_WBS_PourSeq", "BR01-CAD-FOOT")
                core.set_param_value(fl, "HTC_Concrete_Grade", "C30")
                created_footings.append(fl.Id)

                # Kiem tra chieu CurveLoop truoc khi Offset de LUON no ra ngoai +100mm
                signed_off = offset_ft if lp.IsCounterclockwise(DB.XYZ.BasisZ) else -offset_ft
                try:
                    expanded = DB.CurveLoop.CreateViaOffset(lp, signed_off, DB.XYZ.BasisZ)
                    lean = DB.Floor.Create(
                        doc, core.to_net_curveloop_list([expanded]), foot_floor_type.Id, level.Id, True, None, 0.0
                    )
                    p_off = lean.get_Parameter(DB.BuiltInParameter.FLOOR_HEIGHTABOVELEVEL_PARAM)
                    if p_off and not p_off.IsReadOnly:
                        # Ha xuong duoi day be mong (tuy chinh theo chieu day be, mac dinh -1500mm)
                        p_off.Set(-core.mm_to_ft(1500.0))
                    core.set_param_value(lean, "Mark", "CAD-LEAN-{:02d}".format(idx))
                    core.set_param_value(lean, "HTC_WBS_PourSeq", "BR01-CAD-LEAN")
                    core.set_param_value(lean, "HTC_Concrete_Grade", "C10")
                    created_lean.append(lean.Id)
                except Exception as ex:
                    print("[WARN] Khong the tao BT lot cho vong {}: {}".format(idx, ex))

        # 3. Dat & Xoay Than Tru Xien theo goc canh CAD
        if pier_sym is not None and pier_layer in layer_data:
            if not pier_sym.IsActive:
                pier_sym.Activate()
                doc.Regenerate()
            pier_loops = chain_lines_to_closed_loops(layer_data[pier_layer]["lines"])
            is_col = (
                pier_sym.Category is not None
                and core.get_id_val(pier_sym.Category.Id) == core.get_id_val(DB.ElementId(DB.BuiltInCategory.OST_StructuralColumns))
            )
            stype = DB.Structure.StructuralType.Column if is_col else DB.Structure.StructuralType.Footing
            for idx, plp in enumerate(pier_loops, 1):
                center, ang_rad = get_loop_center_and_angle(plp)
                inst = doc.Create.NewFamilyInstance(center, pier_sym, level, stype)
                if abs(ang_rad) > 1e-5:
                    axis = DB.Line.CreateBound(center, center + DB.XYZ.BasisZ)
                    DB.ElementTransformUtils.RotateElement(doc, inst.Id, axis, ang_rad)
                core.set_param_value(inst, "Mark", "CAD-PIER-{:02d}".format(idx))
                core.set_param_value(inst, "HTC_WBS_PourSeq", "BR01-CAD-PIER")
                core.set_param_value(inst, "HTC_Concrete_Grade", "C35")
                created_piers.append((inst.Id, math.degrees(ang_rad)))

    output.print_md("## InfraBIM Bridge — Kết Quả Dựng Mô Hình Cầu 3D Từ CAD")
    summary = [
        ["Cọc khoan nhồi (Layer {})".format(pile_layer), str(len(created_piles)), ", ".join(output.linkify(i) for i in created_piles[:10])],
        ["Bệ Mố / Bệ Trụ (Layer {})".format(foot_layer), str(len(created_footings)), ", ".join(output.linkify(i) for i in created_footings)],
        ["Bê tông lót mở rộng +100mm", str(len(created_lean)), ", ".join(output.linkify(i) for i in created_lean)],
        ["Thân Trụ Xiên (Layer {})".format(pier_layer), str(len(created_piers)), ", ".join("{} ({:.1f}°)".format(output.linkify(i), a) for i, a in created_piers)],
    ]
    output.print_table(table_data=summary, columns=["Hạng mục", "Số lượng", "ElementId (Click để soi 3D)"])


if __name__ == "__main__":
    main()
