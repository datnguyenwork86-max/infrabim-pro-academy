# -*- coding: utf-8 -*-
"""
Tool 07: Auto-Join Ket cau Cau chuan thu tu uu tien BOQ (Revit 2024 - 2027)
  - Thu tu uu tien cat: 1. Mong/Coc -> 2. Than Tru/Mo/Tuong -> 3. Xa mu/Dam -> 4. Ban mat cau/San
  - Quet nhanh cap cham nhau bang BoundingBoxIntersectsFilter (tranh O(N^2))
  - Gan IFailuresPreprocessor (BridgeWarningSwallower) triet tieu 100% popup canh bao Join vo hai
  - Boc trong TransactionGroup.Assimilate() de gop thanh 1 buoc Ctrl+Z duy nhat
"""
from __future__ import division, print_function

from pyrevit import revit, DB, forms, script
import infrabim_bridge_core as core

doc = revit.doc
uidoc = revit.uidoc
output = script.get_output()

PRIORITY_BICS = [
    (1, DB.BuiltInCategory.OST_StructuralFoundation),
    (2, DB.BuiltInCategory.OST_StructuralColumns),
    (2, DB.BuiltInCategory.OST_Walls),
    (3, DB.BuiltInCategory.OST_StructuralFraming),
    (4, DB.BuiltInCategory.OST_Floors),
]


def get_priority_map():
    pmap = {}
    for prio, bic in PRIORITY_BICS:
        pmap[core.get_id_val(DB.ElementId(bic))] = prio
    return pmap


def collect_target_elements(scope_mode):
    bics = [bic for _, bic in PRIORITY_BICS]
    cat_filter = DB.ElementMulticategoryFilter(core.to_net_id_list([DB.ElementId(b) for b in bics]))

    if scope_mode.startswith("Chi cac doi tuong dang chon"):
        sel_ids = list(uidoc.Selection.GetElementIds())
        if not sel_ids:
            forms.alert("Ban chua chon cau kien nao tren man hinh!", exitscript=True)
        allowed = set(core.get_id_val(DB.ElementId(b)) for b in bics)
        elems = []
        for eid in sel_ids:
            el = doc.GetElement(eid)
            if el and el.Category and core.get_id_val(el.Category.Id) in allowed:
                elems.append(el)
        return elems

    return list(
        DB.FilteredElementCollector(doc, doc.ActiveView.Id)
        .WherePasses(cat_filter)
        .WhereElementIsNotElementType()
    )


def main():
    scope = forms.CommandSwitchWindow.show(
        [
            "Toan bo cau kien Ket cau trong Active View",
            "Chi cac doi tuong dang chon san (Selection)",
        ],
        message="Chon pham vi chay Auto-Join Ket cau Cau:",
    )
    if not scope:
        return

    elems = collect_target_elements(scope)
    if len(elems) < 2:
        forms.alert("Can it nhat 2 cau kien ket cau de thuc hien Auto-Join!", exitscript=True)

    pmap = get_priority_map()
    elem_by_id = {core.get_id_val(e.Id): e for e in elems}
    swallower = core.BridgeWarningSwallower()

    joined_new = 0
    switched_cnt = 0
    visited_pairs = set()

    tg = DB.TransactionGroup(doc, "InfraBIM: Auto-Join Ket cau Cau")
    tg.Start()
    try:
        tx = DB.Transaction(doc, "Auto-Join Bridge Pairs")
        tx.Start()
        fho = tx.GetFailureHandlingOptions()
        fho.SetFailuresPreprocessor(swallower)
        fho.SetClearAfterRollback(True)
        tx.SetFailureHandlingOptions(fho)

        for el in elems:
            id_a = core.get_id_val(el.Id)
            prio_a = pmap.get(core.get_id_val(el.Category.Id), 99)
            bb = el.get_BoundingBox(None)
            if bb is None:
                continue

            outline = DB.Outline(bb.Min, bb.Max)
            bb_filter = DB.BoundingBoxIntersectsFilter(outline)
            cands = DB.FilteredElementCollector(doc).WherePasses(bb_filter).WhereElementIsNotElementType()

            for other in cands:
                id_b = core.get_id_val(other.Id)
                if id_b == id_a or id_b not in elem_by_id:
                    continue
                pair_key = (min(id_a, id_b), max(id_a, id_b))
                if pair_key in visited_pairs:
                    continue
                visited_pairs.add(pair_key)

                prio_b = pmap.get(core.get_id_val(other.Category.Id), 99)
                cutter, cuttee = (el, other) if prio_a <= prio_b else (other, el)

                try:
                    if not DB.JoinGeometryUtils.AreElementsJoined(doc, cutter, cuttee):
                        DB.JoinGeometryUtils.JoinGeometry(doc, cutter, cuttee)
                        joined_new += 1
                    if DB.JoinGeometryUtils.AreElementsJoined(doc, cutter, cuttee):
                        if not DB.JoinGeometryUtils.IsCuttingElementInJoin(doc, cutter, cuttee):
                            DB.JoinGeometryUtils.SwitchJoinOrder(doc, cutter, cuttee)
                            switched_cnt += 1
                except Exception:
                    pass

        tx.Commit()
        tg.Assimilate()
    except Exception as ex:
        tg.RollBack()
        forms.alert("Loi khi chay Auto-Join (da RollBack an toan):\n{}".format(ex), exitscript=True)

    output.print_md("## InfraBIM Bridge — Kết Quả Auto-Join Kết Cấu Cầu")
    output.print_table(
        table_data=[
            ["Số cấu kiện kiểm tra", str(len(elems))],
            ["Số cặp giao nhau đã quét", str(len(visited_pairs))],
            ["Số cặp Join MỚI thành công", str(joined_new)],
            ["Số cặp đã đảo thứ tự cắt (SwitchJoinOrder)", str(switched_cnt)],
            ["Cảnh báo vô hại đã tự động nuốt (IFailuresPreprocessor)", str(swallower.swallowed_count)],
        ],
        columns=["Chỉ số thực thi", "Giá trị"],
    )
    output.print_md("> **Hoàn tất sạch 1 bước Undo (`Ctrl+Z`).** Khối lượng bê tông trên Schedule hiện đã loại bỏ tính đúp tại các nút giao!")


if __name__ == "__main__":
    main()
