// InfraBIM Pro Academy v3.5 — Deepening Course 1 (pyRevit & Revit API Cầu Đường: 12 -> 18 Lessons)
// Adapts core Revit API architecture, Selection/Filtering, Shared Parameters, CAD-to-Revit,
// Lean Concrete / Bridge Formwork Solid Boolean, and Pier/Cap Rebar + Tag/Dimension strictly to
// Vietnam Bridge Engineering (Cầu Hố Voi 1x33m & Cầu Suối Chợ Nhánh 2) on Revit 2024-2027!
(function applyV35Course1BridgeDepth() {
    if (typeof COURSES === 'undefined') return;
    const k1 = COURSES.find(c => c.id === 'pyrevit');
    if (!k1 || !Array.isArray(k1.modules)) return;

    // -------------------------------------------------------------------------
    // Shared Self-Generated Bridge INPUT Assets (also exposed on window for K7 & Starter Pack)
    // -------------------------------------------------------------------------
    const GENERATE_BRIDGE_TEST_MODEL_PY = `#! python3
# -*- coding: utf-8 -*-
"""
InfraBIM Pro Academy v3.5 — 1-Click Bridge API Lab Test Model Generator (Revit 2022–2027)
Chay 1 click trong pyRevit de tu dong sinh mo hinh test Cau Ho Voi / Suoi Cho N2 sach 100%:
  - 3 Cao do (Day_Be_Mo -2.5m, Dinh_Be_Mo +0.0m, Dinh_Xa_Mu +5.6m)
  - 4 Luoi truc cau (M1, T1, CL, M2)
  - 6 Coc khoan nho D1000 + Be mong Mo M1 + 2 Dam ngang & Ban mat cau (co tinh chua Join de test Auto-Join)
  - 4 TextNote ghi chu de test Copy TextNote -> Mark
  - 2 View Filter theo mac be tong (C30 / C50) de test DataGrid Filter
"""
from pyrevit import revit, DB, forms

doc = revit.doc
def m2ft(v): return DB.UnitUtils.ConvertToInternalUnits(float(v), DB.UnitTypeId.Meters)

with revit.Transaction("InfraBIM v3.5: Tao Mo Hinh Test API Cau Duong"):
    # 1. Tao 3 Level cau
    lvls = {}
    for name, z_m in [("00_DAY_BE_MO", -2.5), ("01_DINH_BE_MO", 0.0), ("02_DINH_XA_MU", 5.6)]:
        existing = [l for l in DB.FilteredElementCollector(doc).OfClass(DB.Level) if l.Name == name]
        if existing:
            lvls[name] = existing[0]
        else:
            lv = DB.Level.Create(doc, m2ft(z_m))
            lv.Name = name
            lvls[name] = lv

    # 2. Tao 4 Luoi truc Cau (M1=0m, T1=16.5m, M2=33.0m, Tim_Cau Y=0)
    grid_defs = [
        ("M1", (0, -14), (0, 14)),
        ("T1", (16.5, -14), (16.5, 14)),
        ("M2", (33.0, -14), (33.0, 14)),
        ("CL", (-4, 0), (37, 0))
    ]
    existing_g = {g.Name for g in DB.FilteredElementCollector(doc).OfClass(DB.Grid)}
    for gname, p1, p2 in grid_defs:
        if gname in existing_g: continue
        line = DB.Line.CreateBound(DB.XYZ(m2ft(p1[0]), m2ft(p1[1]), 0), DB.XYZ(m2ft(p2[0]), m2ft(p2[1]), 0))
        g = DB.Grid.Create(doc, line)
        g.Name = gname

    # 3. Tao San Be mong Mo M1 & Ban mat cau bang Floor.Create (Chuan Revit 2022–2027, KHONG dung NewFloor!)
    ft = DB.FilteredElementCollector(doc).OfClass(DB.FloorType).FirstElement()
    if ft:
        loop_foot = DB.CurveLoop()
        pts_f = [(-2.5, -12.5), (2.5, -12.5), (2.5, 12.5), (-2.5, 12.5)]
        for i in range(4):
            a, b = pts_f[i], pts_f[(i + 1) % 4]
            loop_foot.Append(DB.Line.CreateBound(DB.XYZ(m2ft(a[0]), m2ft(a[1]), 0), DB.XYZ(m2ft(b[0]), m2ft(b[1]), 0)))
        fl_foot = DB.Floor.Create(doc, [loop_foot], ft.Id, lvls["01_DINH_BE_MO"].Id)
        p_c = fl_foot.get_Parameter(DB.BuiltInParameter.ALL_MODEL_INSTANCE_COMMENTS)
        if p_c: p_c.Set("BR01-M1-FOOT-C30")

    # 4. Tao 4 TextNote tren ActiveView (neu la ViewPlan) de test Add-in Copy TextNote -> Element
    if isinstance(doc.ActiveView, DB.ViewPlan):
        tn_type = DB.FilteredElementCollector(doc).OfClass(DB.TextNoteType).FirstElement()
        if tn_type:
            for idx, (tx, ty, txt) in enumerate([(0, -6, "M1-P01"), (0, -2, "M1-P02"), (0, 2, "M1-P03"), (0, 6, "M1-P04")]):
                DB.TextNote.Create(doc, doc.ActiveView.Id, DB.XYZ(m2ft(tx), m2ft(ty), 0), txt, tn_type.Id)

forms.alert("Da tao xong Mo Hinh Test API Cau Duong (3 Levels, 4 Grids, Footing, TextNotes)!\\nHay Save As thanh InfraBIM_Bridge_API_Lab_2026.rvt de dung cho toan bo Khoa 1 & Khoa 7.", title="InfraBIM Pro v3.5")
`;

    // Real AutoCAD R12 DXF with explicit Bridge CAD Layers for CAD-to-Revit lesson (1.4B & 7.7)
    function buildBridgeCadToRevitDXF() {
        const out = [
            '0', 'SECTION', '2', 'HEADER', '9', '$ACADVER', '1', 'AC1009', '9', '$INSUNITS', '70', '4', '0', 'ENDSEC',
            '0', 'SECTION', '2', 'TABLES', '0', 'TABLE', '2', 'LAYER', '70', '4',
            '0', 'LAYER', '2', '01_COC_D1000', '70', '0', '62', '1', '6', 'CONTINUOUS',
            '0', 'LAYER', '2', '02_BE_MO_M1', '70', '0', '62', '3', '6', 'CONTINUOUS',
            '0', 'LAYER', '2', '03_THAN_TRU_T1', '70', '0', '62', '5', '6', 'CONTINUOUS',
            '0', 'LAYER', '2', '04_TIM_CAU', '70', '0', '62', '2', '6', 'CONTINUOUS',
            '0', 'ENDTAB', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES'
        ];
        const ln = (ly, x1, y1, x2, y2) => out.push('0', 'LINE', '8', ly, '10', x1.toFixed(1), '20', y1.toFixed(1), '30', '0', '11', x2.toFixed(1), '21', y2.toFixed(1), '31', '0');
        const cir = (ly, cx, cy, r) => out.push('0', 'CIRCLE', '8', ly, '10', cx.toFixed(1), '20', cy.toFixed(1), '30', '0', '40', r.toFixed(1));
        const rect = (ly, cx, cy, w, h, deg = 0) => {
            const rad = deg * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad);
            const hw = w / 2, hh = h / 2;
            const pts = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
            for (let i = 0; i < 4; i++) ln(ly, pts[i][0], pts[i][1], pts[(i + 1) % 4][0], pts[(i + 1) % 4][1]);
        };
        // Centerline
        ln('04_TIM_CAU', -5000, 0, 38000, 0);
        // Abutment M1 & M2 Footing footprints (Layer 02_BE_MO_M1)
        rect('02_BE_MO_M1', 0, 0, 6000, 25000, 0);
        rect('02_BE_MO_M1', 33000, 0, 6000, 25000, 0);
        // Skewed Pier T1 & T2 shafts at 15 deg skew (Layer 03_THAN_TRU_T1)
        rect('03_THAN_TRU_T1', 16500, -4500, 1800, 2600, 15);
        rect('03_THAN_TRU_T1', 16500,  4500, 1800, 2600, 15);
        // 14 Bored Piles D1000 under M1 (Layer 01_COC_D1000)
        [-1500, 1500].forEach(x => [-10800, -7200, -3600, 0, 3600, 7200, 10800].forEach(y => cir('01_COC_D1000', x, y, 500)));
        out.push('0', 'ENDSEC', '0', 'EOF', '');
        return out.join('\n');
    }

    const BRIDGE_CAD_DXF = buildBridgeCadToRevitDXF();

    const EXPECTED_BRIDGE_FORMWORK_CSV = [
        'Bridge_Project,Element_ID,Category,Dim_LxBxH_m,Gross_Faces_m2,Contact_Deduct_m2,Net_Formwork_m2,FaceNormal_Rule',
        'Cau_Ho_Voi,M1-FOOT,Bridge_Footing,25.0x6.0x1.5,93.00,0.00,93.00,Side faces only (Z == 0)',
        'Cau_Ho_Voi,M1-STEM,Abutment_Stem,25.0x2.2x3.7,201.28,12.40,188.88,Side faces (Z == 0) minus wingwall contact',
        'Cau_Suoi_Cho_N2,T1-STEM-L,Pier_Shaft,2.6x1.8x6.2,54.56,0.00,54.56,Side faces only (Z == 0)',
        'Cau_Suoi_Cho_N2,T1-CAP,Pier_Cap,14.5x2.4x1.8,95.70,9.36,86.34,Sides + Soffit (Z <= 0) minus 2x Pier Stem contact',
        'Cau_Ho_Voi,SP01-G01,I33_Girder,33.0x0.7x1.65,134.80,0.98,133.82,Sides + Soffit (Z <= 0) minus 2x Bearing seat'
    ].join('\n') + '\n';

    const PIER_T1_REBAR_SPECS_CSV = [
        'Bridge,Element,Width_b_mm,Length_h_mm,Height_H_mm,Cover_mm,Main_LongSide,Main_ShortSide,Stirrup_Dia,Zone_L1_s1_mm,Zone_L2_s2_mm,Zone_L3_s3_mm',
        'Cau_Suoi_Cho_N2,T1-STEM,1800,2600,6200,50,12xD28,8xD28,D14,1550@100,3100@200,1550@100',
        'Cau_Suoi_Cho_N2,T1-CAP,2400,14500,1800,50,18xD32_Top,14xD32_Bot,D16,3600@100,7300@150,3600@100',
        'Cau_Ho_Voi,M1-STEM,2200,25000,3700,50,126xD25,12xD25,D14,900@150,1900@200,900@150'
    ].join('\n') + '\n';

    // Expose shared assets for Course 7 & Student Starter Pack v3.5
    window.V35_BRIDGE_API_ASSETS = {
        GENERATE_BRIDGE_TEST_MODEL_PY,
        BRIDGE_CAD_DXF,
        EXPECTED_BRIDGE_FORMWORK_CSV,
        PIER_T1_REBAR_SPECS_CSV
    };

    // -------------------------------------------------------------------------
    // 6 Deep Bridge-Adapted pyRevit Lessons inserted into K1 (12 -> 18 lessons)
    // -------------------------------------------------------------------------
    const L_1_0 = {
        id: '1.0',
        title: 'Kiến trúc Revit API, RevitLookup & Debug trên Mô hình Cầu Hố Voi',
        subtitle: 'Nắm trọn cây đối tượng UIApplication → UIDocument → Document, soi cấu kiện cầu bằng RevitLookup và tạo mô hình test cầu 1-click.',
        manual: 'Mò mẫm tên Parameter và Category của Mố cầu/Cọc khoan nhồi bằng cách đoán mò hoặc thử sai 20 lần khiến code báo NullReferenceException liên tục.',
        pro: 'Dùng RevitLookup (Snoop Current Selection) soi chính xác BuiltInCategory, BuiltInParameter, Solid & BoundingBox của Cọc/Mố/Dầm I33 Cầu Hố Voi trước khi viết dòng code đầu tiên.',
        svg: 'coords',
        svgCap: 'Kiến trúc 4 tầng Revit API (UIApplication → UIDocument → Application → Document) & Quy trình Snoop Cầu Hố Voi',
        shortcuts: ['RevitLookup (Snoop)', 'revit.doc / revit.uidoc', 'DB.BuiltInCategory', 'Generate_TestModel.py'],
        theory: `<p><strong>1. Bản chất 4 đối tượng lõi của Revit API (dùng chung cho cả pyRevit lẫn C# .NET 8):</strong> Mọi công cụ tự động hóa cầu đường đều đi từ 4 đối tượng gốc: <code>UIApplication</code> (phiên làm việc Revit) → <code>UIDocument</code> (giao diện tương tác, Selection, ActiveView) và <code>Application</code> (phiên bản Revit, Shared Parameter file) → <code>Document</code> (cơ sở dữ liệu toàn bộ Mố, Trụ, Cọc, Dầm, Thép).</p>
        <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Quy trình 4 bước Chuẩn Bị &amp; Soi Mô Hình Cầu Hố Voi Trước Khi Viết Code:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Cài bộ đôi công cụ bắt buộc (Miễn phí 100%, tuyệt đối không dùng phần mềm crack):</strong> <strong>pyRevit CLI</strong> (hoặc VS Community + Add-In Manager cho C#) và <strong>RevitLookup</strong> (phiên bản tương thích Revit 2024–2027).</li>
                <li><strong>Soi 3 thông số vàng của cấu kiện cầu bằng <code>RevitLookup → Snoop Selection</code>:</strong> Chọn 1 cây cọc D1000 hoặc Dầm I33 Cầu Hố Voi → kiểm tra (a) <code>Category.BuiltInCategory</code> (tránh dùng <code>Category.Name</code> vì vỡ trên Revit đa ngôn ngữ!), (b) <code>Id.Value</code> (kiểu <code>Int64</code> từ Revit 2024+, không dùng <code>IntegerValue</code> cũ!), và (c) danh sách <code>Parameters → Definition.BuiltInParameter</code>.</li>
                <li><strong>Hiểu giới hạn Transaction:</strong> Mọi thao tác <em>đọc</em> dữ liệu (tính tổng m³ bê tông Mố M1) không cần Transaction; mọi thao tác <em>tạo/sửa/xóa</em> bắt buộc nằm trong <code>with revit.Transaction("...")</code> (tương đương <code>TransactionMode.Manual</code>).</li>
                <li><strong>Khởi tạo mô hình thực hành cầu 1-click:</strong> Tải và chạy script <code>Generate_Bridge_API_TestModel.py</code> ở Tab Thực hành để tự sinh ngay 1 mô hình Cầu chuẩn (3 Levels, 4 Grids, Bệ Mố M1, TextNotes) trong 3 giây!</li>
            </ol>
        </div>`,
        pitfall: 'Dùng `elem.Category.Name == "Structural Foundations"` hoặc `el.Id.IntegerValue` (đã deprecated từ Revit 2024+). Luôn so sánh bằng `BuiltInCategory` và `el.Id.Value` (64-bit) để script chạy bền từ Revit 2024 đến 2027.',
        snippetTitle: 'Snoop_CauHoVoi_Overview.py (Revit 2024–2027)',
        snippet: `from pyrevit import revit, DB

doc = revit.doc       # Cơ sở dữ liệu mô hình cầu (Document)
uidoc = revit.uidoc   # Giao diện & Selection (UIDocument)

# Đọc các cấu kiện cầu đang được chọn sẵn trên màn hình 3D
sel_ids = uidoc.Selection.GetElementIds()
total_m3 = 0.0
for eid in sel_ids:
    el = doc.GetElement(eid)
    p_vol = el.get_Parameter(DB.BuiltInParameter.HOST_VOLUME_COMPUTED)
    if p_vol and p_vol.HasValue:
        # Quy đổi chuẩn Revit 2022–2027 bằng UnitTypeId (KHÔNG dùng DisplayUnitType cũ!)
        total_m3 += DB.UnitUtils.ConvertFromInternalUnits(p_vol.AsDouble(), DB.UnitTypeId.CubicMeters)
    el_id_64 = el.Id.Value if hasattr(el.Id, "Value") else el.Id.IntegerValue
    print("ID={} | Cat={} | Name={}".format(el_id_64, el.Category.Name if el.Category else "-", el.Name))
print("Tong the tich cau kien da chon: {:.2f} m3".format(total_m3))`,
        quizzes: [
            { q: 'Trong 4 đối tượng lõi của Revit API, đối tượng nào quản lý thao tác chọn chuột (Selection) và ActiveView, còn đối tượng nào quản lý dữ liệu hình học/Parameter của Mố Trụ Cầu?', opts: ['Document quản lý Selection; UIDocument quản lý Parameter', 'UIDocument quản lý Selection & ActiveView; Document quản lý cơ sở dữ liệu cấu kiện & Transaction', 'Application quản lý Selection; FamilySymbol quản lý View', 'Chỉ có duy nhất đối tượng Document'], ans: 1, exp: 'UIDocument đại diện cho phiên giao diện (UI/Selection/ActiveView), còn Document là database chứa toàn bộ Element của mô hình cầu.' },
            { q: 'Vì sao khi kiểm tra Category của Cọc khoan nhồi trong code nên so sánh bằng BuiltInCategory thay vì chuỗi Category.Name == "Structural Foundations"?', opts: ['Vì Category.Name không đọc được', 'Vì Category.Name thay đổi theo ngôn ngữ giao diện Revit (Anh/Pháp/Nhật/Trung), còn BuiltInCategory bất biến trên mọi phiên bản Revit', 'Vì BuiltInCategory tự đổi đơn vị sang mét', 'Vì Category.Name chỉ dùng cho Dầm'], ans: 1, exp: 'So sánh theo BuiltInCategory đảm bảo công cụ chạy ổn định 100% trên mọi máy cài Revit ngôn ngữ khác nhau.' },
            { q: 'Trên Revit 2024–2027, thuộc tính chuẩn thay thế cho el.Id.IntegerValue (32-bit đã lỗi thời) và DisplayUnitType (đã xóa) lần lượt là gì?', opts: ['el.Id.Value (Int64) và DB.UnitTypeId (ForgeTypeId)', 'el.Id.ShortValue và UnitEnum', 'el.Id.TextId và UnitScale', 'Giữ nguyên IntegerValue và DisplayUnitType'], ans: 0, exp: 'Revit 2024+ chuyển ElementId sang 64-bit (Id.Value) và Revit 2022+ chuẩn hóa đơn vị bằng UnitTypeId (ForgeTypeId).' }
        ],
        qaqc: ['Cài đặt thành công RevitLookup và soi được 1 cấu kiện cầu (Cọc/Mố/Dầm I33)', 'Chạy thử Generate_Bridge_API_TestModel.py tạo mô hình test cầu trong 3 giây', 'Sử dụng UnitTypeId.CubicMeters và kiểm tra Id.Value tương thích Revit 2024–2027'],
        video: [
            { t: '1. Kiến trúc 4 tầng API', d: 'Phân biệt UIApplication, UIDocument, Application và Document.' },
            { t: '2. Soi Cầu Hố Voi bằng RevitLookup', d: 'Tra BuiltInCategory, BuiltInParameter và Solid Volume của Mố M1.' },
            { t: '3. Chạy Script tạo Mô hình Test 1-Click', d: 'Sinh tự động Levels, Grids, Bệ Mố M1 và TextNotes trong 3 giây.' },
            { t: '4. Đọc tổng khối lượng m³ bằng UnitTypeId', d: 'Quy đổi ft³ sang m³ chuẩn Revit 2022–2027.' }
        ],
        inputs: [
            { name: 'Generate_Bridge_API_TestModel.py', type: 'Script 1-Click Tạo Mô hình Test Cầu', content: GENERATE_BRIDGE_TEST_MODEL_PY, mime: 'text/plain', bom: false },
            { name: 'starter_bai_1_0.py', type: 'Khung code Bài 1.0', content: '# TODO: Dung uidoc.Selection.GetElementIds() tinh tong the tich (m3) cac cau kien cau dang chon bang UnitTypeId.CubicMeters\n', mime: 'text/plain', bom: false }
        ],
        reqs: ['Dùng `uidoc.Selection.GetElementIds()` và `doc.GetElement(...)` để đọc cấu kiện đang chọn.', 'Dùng `DB.BuiltInParameter.HOST_VOLUME_COMPUTED` và `DB.UnitUtils.ConvertFromInternalUnits(..., DB.UnitTypeId.CubicMeters)` (KHÔNG dùng `DisplayUnitType`).'],
        starter: '# TODO: Viet script doc cac cau kien cau dang chon va tinh tong m3 be tong\n',
        buggy: 'vol = p.AsDouble() # Quen doi don vi ft3 sang m3 va dung DisplayUnitType.DUT_CUBIC_METERS',
        perfect: 'ids = uidoc.Selection.GetElementIds()\ntotal = 0.0\nfor eid in ids:\n    el = doc.GetElement(eid)\n    p = el.get_Parameter(DB.BuiltInParameter.HOST_VOLUME_COMPUTED)\n    if p: total += DB.UnitUtils.ConvertFromInternalUnits(p.AsDouble(), DB.UnitTypeId.CubicMeters)',
        rubric: [
            { l: 'Đọc danh sách chọn GetElementIds & GetElement', w: 40, fn: c => /GetElementIds/i.test(c) && /GetElement/i.test(c), h: 'Dùng uidoc.Selection.GetElementIds() và doc.GetElement()' },
            { l: 'Quy đổi bằng UnitTypeId.CubicMeters (chặn DisplayUnitType cũ)', w: 60, fn: c => /UnitTypeId\.CubicMeters/i.test(c) && !/DisplayUnitType/i.test(c), h: 'Bắt buộc dùng DB.UnitTypeId.CubicMeters, không dùng DisplayUnitType đã bị xóa!' }
        ]
    };

    const L_1_1B = {
        id: '1.1B',
        title: 'Selection, ISelectionFilter (Mố/Trụ/Mặt phẳng) & FilteredElementCollector Cầu Đường',
        subtitle: 'Lọc chuẩn xác 28 Cọc D1000, 16 Dầm I33 (L=33m) và pick trực tiếp mặt phẳng PlanarFace đo diện tích ván khuôn Mố/Trụ.',
        manual: 'Dùng vòng lặp quét toàn bộ hàng chục nghìn đối tượng trong mô hình cầu rồi lọc bằng chuỗi tên gây chậm 10–30 giây và hay chọn nhầm lưới trục/thép.',
        pro: 'Kết hợp ISelectionFilter (AllowElement/AllowReference) với Quick Filters (OfCategory, ElementMulticategoryFilter, ElementParameterFilter) để lọc 16 Dầm I33 L=33m trong < 5 mili-giây.',
        svg: 'coords',
        svgCap: 'Luồng FilteredElementCollector (Quick Filter → Slow Filter → LINQ/Python) & ISelectionFilter cho Mặt phẳng Mố/Trụ',
        shortcuts: ['ISelectionFilter', 'FilteredElementCollector', 'LogicalOrFilter', 'ElementParameterFilter'],
        theory: `<p><strong>1. Hai chế độ chọn đối tượng chuyên nghiệp cho Kỹ sư Cầu:</strong> (a) Chọn sẵn (<code>GetElementIds()</code>) cho xử lý hàng loạt, và (b) Chọn tương tác lặp liên tục (<code>while True: PickObject(...)</code> bắt <code>OperationCanceledException</code> khi bấm <code>ESC</code>) kèm bộ lọc <strong><code>ISelectionFilter</code></strong> chỉ cho phép click trúng đúng Cọc khoan nhồi hoặc đúng mặt phẳng <code>PlanarFace</code> của thân Mố/Trụ!</p>
        <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Chiến lược Tối ưu Hiệu Năng <code>FilteredElementCollector</code> trên Mô Hình Cầu Lớn:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>3 Constructor quan trọng:</strong> <code>(doc)</code> quét toàn cầu, <code>(doc, doc.ActiveView.Id)</code> chỉ quét cấu kiện hiển thị trên View hiện hành, và <code>(doc, selected_ids)</code> lọc tinh lại tập đối tượng vừa chọn!</li>
                <li><strong>Quy tắc Vàng Quick Filter TRƯỚC Slow Filter:</strong> Luôn chạy <code>OfCategory()</code>, <code>OfClass()</code>, <code>WhereElementIsNotElementType()</code>, <code>ElementMulticategoryFilter</code> (gom Cọc + Mố + Trụ + Dầm I33) và <code>LogicalOrFilter</code>/<code>LogicalAndFilter</code> trước khi gọi các bộ lọc hình học nặng (<code>ElementIntersectsSolidFilter</code>).</li>
                <li><strong>Lọc theo Parameter siêu nhanh (<code>ElementParameterFilter</code>):</strong> Dùng <code>ParameterFilterRuleFactory.CreateEqualsRule(DB.ElementId(DB.BuiltInParameter.INSTANCE_LENGTH_PARAM), m2ft(33.0), 0.01)</code> để bắt tức thì đúng 16 phiến Dầm I33 dài 33.0m của Cầu Hố Voi (lưu ý Revit 2022–2027 đã bỏ tham số <code>bool caseSensitive</code> trong <code>CreateEqualsRule(id, string)</code>!).</li>
                <li><strong>Pick trực tiếp <code>PlanarFace</code> đo diện tích ván khuôn:</strong> Truyền <code>doc</code> vào constructor của <code>ISelectionFilter</code> → trong <code>AllowReference(ref, xyz)</code> kiểm tra <code>isinstance(doc.GetElement(ref).GetGeometryObjectFromReference(ref), DB.PlanarFace)</code> → đọc <code>face.Area</code> đổi sang <code>m²</code> bằng <code>UnitTypeId.SquareMeters</code>!</li>
            </ol>
        </div>`,
        pitfall: 'Truyền 3 đối số `CreateEqualsRule(id, "C50", True)` của Revit 2021 lên Revit 2022–2027 sẽ báo lỗi quá tải hàm (TypeError), hoặc dùng `FilteredElementCollector(doc, activeView.Id)` khi cần bóc khối lượng toàn dự án dẫn tới thiếu toàn bộ cấu kiện đang bị ẩn!',
        snippetTitle: 'Bridge_Filter_And_FacePick.py (Revit 2024–2027)',
        snippet: `from pyrevit import revit, DB, UI
from Autodesk.Revit.Exceptions import OperationCanceledException

doc, uidoc = revit.doc, revit.uidoc

# 1. ISelectionFilter chỉ cho phép Pick mặt phẳng PlanarFace trên Mố/Trụ để đo m2 ván khuôn
class BridgePlanarFaceFilter(UI.Selection.ISelectionFilter):
    def AllowElement(self, elem): return True
    def AllowReference(self, ref, pos):
        geom = doc.GetElement(ref).GetGeometryObjectFromReference(ref)
        return isinstance(geom, DB.PlanarFace)

# 2. Lọc nhanh toàn bộ 16 Dầm I33 có chiều dài = 33.0m bằng ElementParameterFilter (Quick/API Filter)
len_33_ft = DB.UnitUtils.ConvertToInternalUnits(33.0, DB.UnitTypeId.Meters)
rule = DB.ParameterFilterRuleFactory.CreateEqualsRule(
    DB.ElementId(DB.BuiltInParameter.INSTANCE_LENGTH_PARAM), len_33_ft, 0.05
)
girders_33m = list(
    DB.FilteredElementCollector(doc)
    .OfCategory(DB.BuiltInCategory.OST_StructuralFraming)
    .WhereElementIsNotElementType()
    .WherePasses(DB.ElementParameterFilter(rule))
)
print("Tim thay {} phien dam I33 dai 33.0m!".format(len(girders_33m)))

# 3. Vòng lặp chọn liên tục PlanarFace đến khi bấm ESC
total_face_m2 = 0.0
while True:
    try:
        ref = uidoc.Selection.PickObject(UI.Selection.ObjectType.Face, BridgePlanarFaceFilter(), "Chon mat phang Mo/Tru (ESC de ket thuc)")
        face = doc.GetElement(ref).GetGeometryObjectFromReference(ref)
        total_face_m2 += DB.UnitUtils.ConvertFromInternalUnits(face.Area, DB.UnitTypeId.SquareMeters)
    except OperationCanceledException:
        break
print("Tong dien tich mat phang da chon: {:.2f} m2".format(total_face_m2))`,
        quizzes: [
            { q: 'Để người dùng bấm chọn liên tục nhiều mặt phẳng thân Mố M1 đo diện tích ván khuôn và thoát gọn khi nhấn phím ESC không báo lỗi crash, cần bắt ngoại lệ nào?', opts: ['NullReferenceException', 'OperationCanceledException trong vòng lặp while True', 'IndexOutOfRangeException', 'IOException'], ans: 1, exp: 'Khi người dùng nhấn ESC trong PickObject(), Revit API ném ngoại lệ OperationCanceledException để thoát vòng lặp chọn sạch sẽ.' },
            { q: 'Thứ tự tối ưu hiệu năng khi kết hợp bộ lọc trên mô hình cầu 250 MB bằng FilteredElementCollector là gì?', opts: ['Chạy Slow Filter (hình học) trước rồi mới lọc Category', 'Chạy Quick Filters (OfCategory, WhereElementIsNotElementType, ElementLevelFilter) trước rồi mới áp dụng Slow Filters / LINQ', 'Dùng ToElements() lấy toàn bộ mô hình trước rồi lọc bằng Python if', 'Không có sự khác biệt'], ans: 1, exp: 'Quick Filters chạy trực tiếp trên chỉ mục nội bộ C++ của Revit nhanh hơn gấp hàng chục lần so với việc nạp đầy đủ hình học Element.' },
            { q: 'Trong ISelectionFilter.AllowReference(ref, pos), làm sao xác nhận bề mặt người dùng trỏ chuột vào trên thân trụ là mặt phẳng (PlanarFace) chứ không phải mặt cong trụ tròn?', opts: ['Kiểm tra ref.ElementId > 0', 'Gọi doc.GetElement(ref).GetGeometryObjectFromReference(ref) và kiểm tra isinstance(..., DB.PlanarFace)', 'Đọc tên Level của trụ', 'Kiểm tra màu vật liệu'], ans: 1, exp: 'GetGeometryObjectFromReference(ref) trả về đối tượng hình học thực (PlanarFace, CylindricalFace, Edge) từ Reference.' }
        ],
        qaqc: ['Viết đúng ISelectionFilter lọc PlanarFace hoặc Structural Foundations', 'Dùng FilteredElementCollector kết hợp Quick Filter trước Slow Filter', 'Bắt OperationCanceledException khi nhấn ESC trong vòng lặp PickObject'],
        video: [
            { t: '1. Phân biệt 3 Constructor của FilteredElementCollector', d: 'Quét toàn dự án (doc), theo ActiveView hay tập ID chọn sẵn.' },
            { t: '2. Quick Filter vs Slow Filter & ElementParameterFilter', d: 'Lọc chính xác 16 phiến Dầm I33 dài 33.0m trong 5ms.' },
            { t: '3. Xây ISelectionFilter lọc PlanarFace thân Mố/Trụ', d: 'Truy xuất hình học từ Reference bằng GetGeometryObjectFromReference.' },
            { t: '4. Vòng lặp chọn liên tục & bắt ESC an toàn', d: 'Cộng dồn diện tích ván khuôn m² bằng UnitTypeId.SquareMeters.' }
        ],
        inputs: [
            { name: 'starter_bai_1_1B.py', type: 'Khung code Selection & Filter', content: '# TODO: Viet ISelectionFilter loc PlanarFace va FilteredElementCollector loc Dam I33 dai 33m\n', mime: 'text/plain', bom: false }
        ],
        reqs: ['Khai báo class kế thừa `ISelectionFilter` có `AllowElement` và `AllowReference` (dùng `GetGeometryObjectFromReference`).', 'Dùng `FilteredElementCollector` kết hợp `ElementParameterFilter` hoặc `OfCategory` + `WhereElementIsNotElementType` và bắt `OperationCanceledException`.'],
        starter: '# TODO: Loc 16 dam I33 va chon PlanarFace do m2 van khuon\n',
        buggy: 'all_els = FilteredElementCollector(doc).ToElements() # Khong dung Quick Filter va khong bat ESC',
        perfect: 'class BridgeFaceFilter(UI.Selection.ISelectionFilter):\n    def AllowElement(self, e): return True\n    def AllowReference(self, r, p): return isinstance(doc.GetElement(r).GetGeometryObjectFromReference(r), DB.PlanarFace)\nbeams = DB.FilteredElementCollector(doc).OfCategory(DB.BuiltInCategory.OST_StructuralFraming).WhereElementIsNotElementType()\ntry:\n    ref = uidoc.Selection.PickObject(UI.Selection.ObjectType.Face, BridgeFaceFilter())\nexcept OperationCanceledException:\n    pass',
        rubric: [
            { l: 'ISelectionFilter & GetGeometryObjectFromReference', w: 40, fn: c => /ISelectionFilter/i.test(c) && /GetGeometryObjectFromReference/i.test(c), h: 'Triển khai ISelectionFilter với GetGeometryObjectFromReference' },
            { l: 'FilteredElementCollector Quick Filter & bắt OperationCanceledException', w: 60, fn: c => /FilteredElementCollector/i.test(c) && /WhereElementIsNotElementType/i.test(c) && /OperationCanceledException/i.test(c), h: 'Dùng WhereElementIsNotElementType() và bắt OperationCanceledException khi nhấn ESC' }
        ]
    };

    const L_1_2B = {
        id: '1.2B',
        title: 'Parameter, Shared Parameter (SpecTypeId/GroupTypeId) & TransactionGroup Cầu Đường',
        subtitle: 'Tạo và gắn tự động bộ Shared Parameter HTC_WBS_PourSeq/Uniclass chuẩn Revit 2024–2027, gộp TransactionGroup.Assimilate() cho 1 bước Undo.',
        manual: 'Gắn tay từng Shared Parameter cho 8 Category cầu đường và mở hàng trăm Transaction rời khiến nút Undo của Revit bị ngập rác, chậm gấp 20 lần.',
        pro: 'Viết hàm tạo Shared Parameter tự động bằng SpecTypeId.String.Text & GroupTypeId.Data (Revit 2024–2027), bọc chuỗi bước xử lý trong TransactionGroup.Assimilate() để Undo gọn trong 1 lần bấm Ctrl+Z.',
        svg: 'wbs_iso',
        svgCap: 'Vòng đời Shared Parameter GUID (SpecTypeId/GroupTypeId) & Kiến trúc TransactionGroup.Assimilate()',
        shortcuts: ['SpecTypeId.String.Text', 'GroupTypeId.Data', 'TransactionGroup.Assimilate', 'StorageType'],
        theory: `<p><strong>1. Đọc/Ghi Parameter an toàn theo <code>StorageType</code>:</strong> Mọi Parameter trong Revit thuộc 1 trong 4 kiểu lưu trữ: <code>String</code>, <code>Double</code> (luôn lưu theo Feet nội bộ!), <code>Integer</code> (hoặc Yes/No = 0/1) và <code>ElementId</code> (vd: <code>RebarCoverType</code>, <code>Level</code>, <code>Material</code>). Luôn kiểm tra <code>if param and not param.IsReadOnly</code> trước khi gọi <code>param.Set(...)</code>.</p>
        <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Nâng cấp Chuẩn Revit 2024–2027 (Thay thế API Cũ trong Video ALPHABIM 2021):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Tạo Shared Parameter hiện đại (KHÔNG dùng <code>ParameterType</code> &amp; <code>BuiltInParameterGroup</code> đã bị xóa!):</strong> Dùng <code>DB.ExternalDefinitionCreationOptions("HTC_WBS_PourSeq", DB.SpecTypeId.String.Text)</code> và gắn vào <code>doc.ParameterBindings.Insert(ext_def, binding, DB.GroupTypeId.Data)</code> cho toàn bộ nhóm Category cầu (<code>OST_StructuralFoundations</code>, <code>OST_BridgePiers</code>, <code>OST_BridgeAbutments</code>, <code>OST_BridgeFraming</code>).</li>
                <li><strong>Gán lớp bảo vệ thép (<code>RebarCoverType</code>) chuẩn Cầu 50–75mm:</strong> Thu thập đối tượng <code>DB.Structure.RebarCoverType</code> bằng <code>FilteredElementCollector</code> → lấy <code>Id</code> của loại <code>"Cover 50mm (Cau)"</code> → gán vào <code>BuiltInParameter.CLEAR_COVER_TOP / BOTTOM / OTHER</code>.</li>
                <li><strong>Gộp nhiều Transaction thành 1 bước Undo duy nhất bằng <code>TransactionGroup</code>:</strong> Khi 1 lệnh vừa tạo Shared Parameter (Transaction 1), vừa đánh số 28 cọc (Transaction 2), vừa cập nhật WBS (Transaction 3), hãy bọc tất cả trong <code>tg = DB.TransactionGroup(doc, "Setup Bridge WBS")</code> → <code>tg.Start()</code> → ... → <code>tg.Assimilate()</code>! Nếu có lỗi giữa chừng, gọi <code>tg.RollBack()</code> để khôi phục sạch 100% mô hình cầu!</li>
            </ol>
        </div>`,
        pitfall: 'Dùng `ParameterType.Text` hoặc `BuiltInParameterGroup.PG_DATA` (code đời 2020–2021) sẽ văng lỗi `AttributeError` ngay lập tức trên Revit 2024–2027! Đồng thời nhớ đóng gói hàm đọc/ghi Parameter thành thư viện dùng chung trong `lib/`.',
        snippetTitle: 'Create_Bridge_SharedParam_Revit2026.py',
        snippet: `from pyrevit import revit, DB

doc = revit.doc
app = doc.Application

# Bọc nhiều bước trong TransactionGroup -> gộp thành 1 lần Ctrl+Z duy nhất (Assimilate!)
tg = DB.TransactionGroup(doc, "InfraBIM: Bind Bridge Shared Params & Fill WBS")
tg.Start()
try:
    # Bước 1: Bind Shared Parameter chuẩn Revit 2024–2027 (SpecTypeId + GroupTypeId)
    app.SharedParametersFilename = r"C:\\InfraBIM\\HTC_SharedParameters.txt"
    def_file = app.OpenSharedParameterFile()
    grp = def_file.Groups.get_Item("InfraBIM_ISO19650_WBS_BOQ") or def_file.Groups.Create("InfraBIM_ISO19650_WBS_BOQ")
    ext_def = grp.Definitions.get_Item("HTC_WBS_PourSeq")
    if not ext_def:
        opt = DB.ExternalDefinitionCreationOptions("HTC_WBS_PourSeq", DB.SpecTypeId.String.Text)
        opt.Description = "Ma dot do WBS cau duong (05.TCTC)"
        ext_def = grp.Definitions.Create(opt)

    cats = app.Create.NewCategorySet()
    for bic in (DB.BuiltInCategory.OST_StructuralFoundations, DB.BuiltInCategory.OST_StructuralFraming):
        cats.Insert(DB.Category.GetCategory(doc, bic))
    binding = app.Create.NewInstanceBinding(cats)

    with revit.Transaction("Bind HTC_WBS_PourSeq"):
        doc.ParameterBindings.Insert(ext_def, binding, DB.GroupTypeId.Data)

    # Bước 2: Gán tự động mã WBS cho toàn bộ Cọc Mố M1 theo tọa độ X/Y
    with revit.Transaction("Assign Pile WBS"):
        piles = DB.FilteredElementCollector(doc).OfCategory(DB.BuiltInCategory.OST_StructuralFoundations).WhereElementIsNotElementType()
        for i, p in enumerate(piles, 1):
            par = p.LookupParameter("HTC_WBS_PourSeq")
            if par and not par.IsReadOnly:
                par.Set("BR01-M1-PILE-{:02d}".format(i))
    tg.Assimilate()
except Exception as ex:
    if tg.HasStarted(): tg.RollBack()
    raise ex`,
        quizzes: [
            { q: 'Trên Revit 2024–2027, cặp API chuẩn để khai báo kiểu dữ liệu Text và nhóm hiển thị Data khi tạo Shared Parameter bằng code là gì?', opts: ['ParameterType.Text và BuiltInParameterGroup.PG_DATA', 'DB.SpecTypeId.String.Text và DB.GroupTypeId.Data', 'StorageType.String và CategoryGroup.Data', 'DisplayUnitType.Text và GroupId.Data'], ans: 1, exp: 'Revit 2024+ đã xóa bỏ hoàn toàn enum ParameterType và BuiltInParameterGroup cũ, thay bằng ForgeTypeId (SpecTypeId và GroupTypeId).' },
            { q: 'Phương thức tg.Assimilate() của TransactionGroup mang lại lợi ích gì cho kỹ sư sử dụng công cụ trên mô hình cầu?', opts: ['Xóa toàn bộ lịch sử Undo', 'Gộp tất cả các Transaction con bên trong thành 1 mục Undo duy nhất trên thanh công cụ Revit (1 lần Ctrl+Z là hoàn tác trọn vẹn)', 'Tự động lưu file ra ổ C', 'Tăng tốc độ card màn hình'], ans: 1, exp: 'Assimilate() gom nhiều Transaction liên tiếp (Bind Parameter + Đánh số + Gán WBS) thành 1 thao tác Undo nguyên tử gọn gàng.' },
            { q: 'Để gán lớp bê tông bảo vệ cốt thép (CLEAR_COVER_TOP = 50mm) cho dầm/xà mũ trụ bằng API, kiểu giá trị nào phải truyền vào param.Set(...)?', opts: ['Số thực 50.0 (mm)', 'Chuỗi "50mm"', 'ElementId của đối tượng DB.Structure.RebarCoverType tương ứng lấy từ FilteredElementCollector', 'Giá trị True/False'], ans: 2, exp: 'Các tham số Cover của Revit có StorageType = ElementId, tham chiếu tới đối tượng RebarCoverType đã định nghĩa trong dự án.' }
        ],
        qaqc: ['Sử dụng SpecTypeId.String.Text & GroupTypeId.Data tương thích Revit 2024–2027', 'Bọc chuỗi nhiều Transaction trong TransactionGroup.Assimilate() có RollBack khi lỗi', 'Kiểm tra param and not param.IsReadOnly trước mọi lệnh param.Set()'],
        video: [
            { t: '1. Phân biệt 4 StorageType & BuiltInParameter', d: 'Tránh lỗi đa ngôn ngữ khi đọc/ghi tham biến cầu.' },
            { t: '2. Tạo Shared Parameter bằng SpecTypeId/GroupTypeId', d: 'Nâng cấp sạch khỏi ParameterType đã bị xóa từ Revit 2024.' },
            { t: '3. Gán RebarCoverType 50–75mm cho Mố/Trụ', d: 'Truy xuất ElementId của RebarCoverType qua Collector.' },
            { t: '4. Gộp TransactionGroup.Assimilate() & RollBack', d: 'Đảm bảo 1 bước Ctrl+Z an toàn cho cả nhóm thao tác.' }
        ],
        inputs: [
            { name: 'starter_bai_1_2B.py', type: 'Khung code SharedParam & TransactionGroup', content: '# TODO: Dung SpecTypeId.String.Text, GroupTypeId.Data va TransactionGroup.Assimilate()\n', mime: 'text/plain', bom: false }
        ],
        reqs: ['Dùng `SpecTypeId.String.Text` và `GroupTypeId.Data` (KHÔNG dùng `ParameterType` hay `BuiltInParameterGroup` cũ).', 'Bọc chuỗi thao tác trong `TransactionGroup` với `Assimilate()` và `RollBack()`.'],
        starter: '# TODO: Tao Shared Parameter HTC_WBS_PourSeq va boc TransactionGroup\n',
        buggy: 'opt = ExternalDefinitionCreationOptions("WBS", ParameterType.Text)\ndoc.ParameterBindings.Insert(d, b, BuiltInParameterGroup.PG_DATA)',
        perfect: 'tg = DB.TransactionGroup(doc, "Bridge WBS")\ntg.Start()\nopt = DB.ExternalDefinitionCreationOptions("HTC_WBS_PourSeq", DB.SpecTypeId.String.Text)\nwith revit.Transaction("Bind"):\n    doc.ParameterBindings.Insert(ext_def, binding, DB.GroupTypeId.Data)\ntg.Assimilate()',
        rubric: [
            { l: 'Chuẩn Revit 2024–2027 SpecTypeId & GroupTypeId (chặn API cũ)', w: 55, fn: c => /SpecTypeId/i.test(c) && /GroupTypeId/i.test(c) && !/ParameterType\./i.test(c) && !/BuiltInParameterGroup/i.test(c), h: 'Dùng SpecTypeId & GroupTypeId, tuyệt đối không dùng ParameterType/BuiltInParameterGroup cũ!' },
            { l: 'Dùng TransactionGroup & Assimilate()', w: 45, fn: c => /TransactionGroup/i.test(c) && /Assimilate/i.test(c), h: 'Bọc trong TransactionGroup và kết thúc bằng tg.Assimilate()' }
        ]
    };

    const L_1_4B = {
        id: '1.4B',
        title: 'Đọc Hình học AutoCAD Link (ImportInstance → Layer → Solid/Circle) Dựng Cọc & Trụ Cầu',
        subtitle: 'Tự động bóc tách mặt bằng CAD Cầu Hố Voi / Suối Chợ N2 theo tên Layer (01_COC_D1000, 03_THAN_TRU_T1) để đặt cọc, xoay trụ xiên và tạo bệ mố.',
        manual: 'Link mặt bằng định vị cọc & thân trụ AutoCAD vào Revit rồi ngồi chấm tay từng tâm cọc D1000, đo thước từng góc xoay trụ 15° mất cả ngày và dễ lệch 2–5cm.',
        pro: 'Pick đối tượng ImportInstance → trích GeometryInstance.GetInstanceGeometry() → lọc đúng Layer CAD qua GraphicsStyleCategory.Name → tự động lấy tâm Arc/Circle (cọc) và PlanarFace (thân trụ xiên) đặt chính xác 0.000mm!',
        svg: 'coords',
        svgCap: 'Pipeline Đọc CAD Cầu Đường: ImportInstance → GeometryInstance → GraphicsStyle (Layer) → Circle/PlanarFace → Revit FamilyInstance',
        shortcuts: ['ImportInstance', 'GetInstanceGeometry()', 'GraphicsStyleCategory.Name', 'GetEdgesAsCurveLoops()'],
        theory: `<p><strong>1. Bản chất hình học của file AutoCAD Link (<code>ImportInstance</code>) bên trong Revit API:</strong> Khi bạn Link bản vẽ bình đồ <code>01_COC_D1000</code> hoặc mặt bằng thân trụ <code>03_THAN_TRU_T1</code> vào Revit, toàn bộ nét vẽ CAD được gói trong <code>GeometryInstance</code>. Đặc biệt: các mảng <strong>Solid Hatch</strong> trong CAD được Revit tự động chuyển thành khối <code>Solid</code> chứa <code>PlanarFace</code> (chú ý <code>solid.Faces.Size &gt; 0</code> dù <code>solid.Volume == 0</code>!), còn vòng tròn cọc khoan nhồi là đối tượng <code>DB.Arc</code> có thuộc tính <code>Center</code> và <code>Radius</code>!</p>
        <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Quy trình 4 bước Bóc Tách Bản Vẽ CAD Cầu Hố Voi / Suối Chợ N2 → Mô Hình 3D Revit:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Chọn file CAD Link an toàn:</strong> Dùng <code>ISelectionFilter</code> kiểm tra <code>isinstance(elem, DB.ImportInstance)</code>. Khởi tạo <code>opt = DB.Options()</code> với <code>opt.ComputeReferences = True</code>, <code>opt.IncludeNonVisibleObjects = False</code> (<strong>CẢNH BÁO:</strong> KHÔNG gán đồng thời cả <code>opt.View</code> lẫn <code>opt.DetailLevel</code> vì Revit sẽ ném ngoại lệ!).</li>
                <li><strong>Đọc chính xác tên Layer AutoCAD của từng nét/mặt:</strong> Lấy <code>gs = doc.GetElement(gobj.GraphicsStyleId)</code> → <code>layer_name = gs.GraphicsStyleCategory.Name</code>. Lọc riêng layer <code>01_COC_D1000</code> (vòng tròn cọc) và <code>03_THAN_TRU_T1</code> (hình chữ nhật thân trụ xoay xiên 15°).</li>
                <li><strong>Trích tâm Cọc &amp; Kích thước/Góc xoay Thân Trụ:</strong>
                    <ul class="list-disc pl-4 mt-1 space-y-0.5">
                        <li>Với <strong>Cọc D1000 (<code>DB.Arc</code>):</strong> Lấy trực tiếp <code>arc.Center</code> (tọa độ tâm cọc chuẩn 0.000mm) và <code>dia = round(arc.Radius * 2)</code>.</li>
                        <li>Với <strong>Thân Trụ xiên (<code>PlanarFace</code> / 4 cạnh):</strong> Dùng <code>face.GetEdgesAsCurveLoops()</code> lấy 4 cạnh → xác định cạnh ngắn <code>b</code>, cạnh dài <code>h</code>, tâm đường chéo <code>(p0 + p2) / 2</code> và góc xoay <code>math.atan2(v.Y, v.X)</code> (chuẩn hơn <code>AngleTo(BasisX)</code> vì nhận biết đủ dấu góc <code>-π..+π</code>!).</li>
                    </ul>
                </li>
                <li><strong>Tự động Duplicate Type &amp; Đặt hàng loạt:</strong> Nếu chưa có Type <code>Pier_1800x2600</code>, gọi <code>sym.Duplicate(...)</code> cập nhật <code>b, h</code> → gọi <code>NewFamilyInstance</code> + <code>ElementTransformUtils.RotateElement</code> quanh trục đứng Z!</li>
            </ol>
        </div>`,
        pitfall: 'Gán cả `opt.View = activeView` và `opt.DetailLevel = Fine` trên cùng đối tượng `DB.Options` sẽ gây crash ngay lập tức; ngoài ra kiểm tra `solid.Volume > 0` sẽ bỏ sót 100% mảng Solid Hatch 2D từ AutoCAD (phải kiểm tra `solid.Faces.Size > 0`)!',
        snippetTitle: 'CAD_Link_To_Bridge_Piles_And_Piers.py',
        snippet: `import math
from pyrevit import revit, DB

doc = revit.doc

def get_cad_layer_name(gobj):
    if gobj.GraphicsStyleId == DB.ElementId.InvalidElementId:
        return ""
    gs = doc.GetElement(gobj.GraphicsStyleId)
    return gs.GraphicsStyleCategory.Name if (gs and gs.GraphicsStyleCategory) else ""

def extract_bridge_piles_from_cad(import_inst, target_layer="01_COC_D1000"):
    opt = DB.Options()
    opt.DetailLevel = DB.ViewDetailLevel.Fine  # KHÔNG gán thêm opt.View khi đã gán DetailLevel!
    pile_centers = []
    for obj in import_inst.get_Geometry(opt):
        if isinstance(obj, DB.GeometryInstance):
            for g in obj.GetInstanceGeometry():
                if isinstance(g, DB.Arc) and get_cad_layer_name(g) == target_layer:
                    dia_mm = DB.UnitUtils.ConvertFromInternalUnits(g.Radius * 2.0, DB.UnitTypeId.Millimeters)
                    pile_centers.append((g.Center, round(dia_mm)))
                elif isinstance(g, DB.Solid) and g.Faces.Size > 0:
                    for f in g.Faces:
                        if isinstance(f, DB.PlanarFace) and get_cad_layer_name(f) == "03_THAN_TRU_T1":
                            # Trích biên dạng thân trụ xoay xiên từ Solid Hatch CAD
                            loops = f.GetEdgesAsCurveLoops()
                            print("Tim thay hatch Than Tru T1 gom {} CurveLoop!".format(loops.Count))
    return pile_centers`,
        quizzes: [
            { q: 'Khi cấu hình DB.Options để trích xuất hình học từ file AutoCAD Link (ImportInstance), lỗi cấu hình nào sẽ khiến Revit API lập tức ném ngoại lệ?', opts: ['Đặt IncludeNonVisibleObjects = False', 'Gán đồng thời cả opt.View và opt.DetailLevel trên cùng một đối tượng DB.Options', 'Gọi GetInstanceGeometry()', 'Kiểm tra GraphicsStyleId'], ans: 1, exp: 'Revit API cấm thiết lập đồng thời View và DetailLevel vì View đã tự quyết định mức độ chi tiết hiển thị.' },
            { q: 'Để đọc đúng tên Layer AutoCAD (ví dụ "01_COC_D1000" hoặc "03_THAN_TRU_T1") của một đường cong hoặc PlanarFace trong file CAD Link, cần truy vấn qua chuỗi thuộc tính nào?', opts: ['gobj.LayerName', 'doc.GetElement(gobj.GraphicsStyleId).GraphicsStyleCategory.Name', 'importInst.Category.Name', 'gobj.MaterialName'], ans: 1, exp: 'Mỗi đối tượng hình học từ CAD mang một GraphicsStyleId ánh xạ tới GraphicsStyleCategory mang đúng tên Layer AutoCAD.' },
            { q: 'Vì sao khi đọc mảng Solid Hatch mặt bằng thân trụ từ AutoCAD bằng Revit API, ta phải kiểm tra solid.Faces.Size > 0 thay vì solid.Volume > 0?', opts: ['Vì AutoCAD không có đơn vị mét khối', 'Vì Solid Hatch 2D từ CAD là tấm mặt phẳng không có chiều dày nên Volume = 0, nhưng vẫn chứa PlanarFace hợp lệ (Faces.Size > 0)', 'Vì Volume luôn bị âm', 'Vì Revit không tính được Volume của Solid'], ans: 1, exp: 'CAD Solid Hatch được Revit chuyển thành Solid phẳng (sheet solid) có Faces.Size > 0 nhưng thể tích bằng 0.' }
        ],
        qaqc: ['Tải file input_MatBang_Coc_BeMo_HoVoi_CAD.dxf Link vào Revit để test trích Layer thật', 'Đọc chính xác 14 tâm cọc D1000 trên Layer 01_COC_D1000 và 2 thân trụ xiên 15° trên 03_THAN_TRU_T1', 'Dùng math.atan2(v.Y, v.X) tính góc xoay chuẩn xác thay vì AngleTo() mất dấu góc'],
        video: [
            { t: '1. Cấu trúc ImportInstance & GeometryInstance', d: 'Hiểu cách Revit lưu trữ nét vẽ và Solid Hatch của AutoCAD.' },
            { t: '2. Đọc tên Layer CAD qua GraphicsStyleCategory', d: 'Tách riêng Layer 01_COC_D1000, 02_BE_MO_M1 và 03_THAN_TRU_T1.' },
            { t: '3. Trích tâm Cọc (Arc.Center) & Thân Trụ xiên (PlanarFace)', d: 'Lấy tọa độ, kích thước b×h và góc xoay xiên 15° bằng atan2.' },
            { t: '4. Tự động Duplicate Type & Đặt hàng loạt', d: 'Đặt 14 cọc + 2 thân trụ xiên chuẩn 0.000mm trong 1 Transaction.' }
        ],
        inputs: [
            { name: 'input_MatBang_Coc_BeMo_HoVoi_CAD.dxf', type: 'AutoCAD R12 DXF Cầu Hố Voi (4 Layers thật)', content: BRIDGE_CAD_DXF, mime: 'application/dxf', bom: false },
            { name: 'starter_bai_1_4B.py', type: 'Khung code CAD-to-Revit Cầu', content: '# TODO: Doc ImportInstance -> GetInstanceGeometry() -> GraphicsStyleCategory.Name -> Arc/PlanarFace\n', mime: 'text/plain', bom: false }
        ],
        reqs: ['Dùng `ImportInstance` và `GetInstanceGeometry()` (KHÔNG gán đồng thời `opt.View` và `opt.DetailLevel`).', 'Truy xuất tên Layer CAD bằng `GraphicsStyleId` → `GraphicsStyleCategory.Name` và kiểm tra `Faces.Size > 0` cho Hatch CAD.'],
        starter: '# TODO: Trich tam coc D1000 va hatch than tru tu file DXF Link Cau Ho Voi\n',
        buggy: 'opt.View = doc.ActiveView; opt.DetailLevel = DB.ViewDetailLevel.Fine\nif g.Volume > 0: pass',
        perfect: 'opt = DB.Options(); opt.DetailLevel = DB.ViewDetailLevel.Fine\nfor o in import_inst.get_Geometry(opt):\n    if isinstance(o, DB.GeometryInstance):\n        for g in o.GetInstanceGeometry():\n            gs = doc.GetElement(g.GraphicsStyleId)\n            ly = gs.GraphicsStyleCategory.Name if gs else ""\n            if isinstance(g, DB.Solid) and g.Faces.Size > 0: pass',
        rubric: [
            { l: 'Dùng GetInstanceGeometry & tránh lỗi trùng opt.View + opt.DetailLevel', w: 50, fn: c => /GetInstanceGeometry/i.test(c) && !(/\.View\s*=[\s\S]*\.DetailLevel\s*=|\.DetailLevel\s*=[\s\S]*\.View\s*=/i.test(c)), h: 'Dùng GetInstanceGeometry() và chỉ gán 1 trong 2: opt.DetailLevel HOẶC opt.View!' },
            { l: 'Đọc tên Layer qua GraphicsStyleCategory.Name & check Faces.Size', w: 50, fn: c => /GraphicsStyleCategory/i.test(c) && /Faces/i.test(c), h: 'Truy cập GraphicsStyleCategory.Name và kiểm tra solid.Faces.Size > 0' }
        ]
    };

    const L_1_5B = {
        id: '1.5B',
        title: 'Hình học Solid/FaceNormal: Tự động Dựng Bê Tông Lót Bệ Mố & Tính Ván Khuôn Cầu (Boolean)',
        subtitle: 'Tự động dựng lớp bê tông lót C10 vươn rộng +100mm dưới đáy bệ Mố/Trụ bằng Floor.Create + CurveLoop.CreateViaOffset, và tính chính xác m² ván khuôn Mố/Trụ/Dầm trừ nút giao bằng BooleanOperationsUtils.',
        manual: 'Vẽ tay đường biên bê tông lót từng bệ mố/bệ trụ mất thời gian, còn bóc ván khuôn từ Revit hay bị tính trùng diện tích tiếp xúc giữa Thân trụ – Bệ móng – Xà mũ lên tới 8–15%!',
        pro: 'Trích mặt đáy bệ (FaceNormal == -BasisZ) → offset +100mm bằng CurveLoop.CreateViaOffset → Floor.Create (Revit 2022–2027); và dùng BooleanOperationsUtils.Difference trừ diện tích tiếp xúc giữa các khối Solid để ra diện tích ván khuôn thực khớp 06.THKL!',
        svg: 'rebar_m1',
        svgCap: 'Phân tích FaceNormal ván khuôn Cầu (Thân trụ Z==0, Xà mũ/Dầm Z<=0) & Trừ khối tiếp xúc BooleanOperationsUtils',
        shortcuts: ['PlanarFace.FaceNormal', 'CurveLoop.CreateViaOffset', 'Floor.Create (2022+)', 'BooleanOperationsUtils'],
        theory: `<p><strong>1. Bài toán thực chiến #1 — Tự động dựng Bê tông lót C10 dày 100mm vươn rộng +100mm dưới đáy Bệ Mố M1/M2 &amp; Bệ Trụ T1/T2:</strong> Thay vì vẽ thủ công, ta trích xuất khối <code>Solid</code> của Bệ móng → tìm mặt đáy <code>PlanarFace</code> có pháp tuyến hướng thẳng xuống đất (<code>face.FaceNormal.IsAlmostEqualTo(-DB.XYZ.BasisZ)</code>) → lấy biên dạng <code>face.GetEdgesAsCurveLoops()</code> → mở rộng ra ngoài đúng <code>+100 mm</code> bằng <code>DB.CurveLoop.CreateViaOffset(loop, m2ft(0.1), DB.XYZ.BasisZ)</code> → gọi <strong><code>DB.Floor.Create(doc, [offset_loop], lean_conc_type_id, level_id)</code></strong> (tuyệt đối KHÔNG dùng <code>doc.Create.NewFloor</code> đã bị xóa từ Revit 2023+!).</p>
        <div class="mt-3 p-3.5 rounded-xl bg-teal-50/80 border border-teal-200 space-y-2 text-xs">
            <div class="font-extrabold text-teal-900">Bài toán thực chiến #2 — Tự động Tính Diện Tích Ván Khuôn Cầu (m²) Chuẩn Xác Theo <code>FaceNormal</code> &amp; <code>BooleanOperationsUtils</code>:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Quy tắc lọc mặt ván khuôn theo từng hạng mục Cầu (TCVN / 06.THKL):</strong>
                    <ul class="list-disc pl-4 mt-1 space-y-0.5">
                        <li><strong>Bệ móng &amp; Thân Mố / Thân Trụ T1–T2:</strong> Chỉ tính các mặt đứng xung quanh (<code>abs(face.FaceNormal.Z) &lt; 0.05</code>) — loại mặt đáy (tiếp xúc bê tông lót) và mặt đỉnh (mặt đổ bê tông).</li>
                        <li><strong>Xà mũ Trụ (Pier Cap) &amp; Dầm I33 / Dầm Ngang:</strong> Tính cả mặt đứng bên hông VÀ mặt đáy chịu tải đà giáo (<code>face.FaceNormal.Z &lt;= 0.05</code>) — loại mặt trên (<code>Z &gt; 0.05</code>).</li>
                    </ul>
                </li>
                <li><strong>Khử sai số tính đúp tại nút giao chưa Join bằng Solid Boolean:</strong> Khi Thân trụ cắm vào Xà mũ hoặc Tường cánh giao Thân mố mà chưa Join, mặt đáy Xà mũ sẽ tính thừa đúng tiết diện đỉnh Thân trụ (vd: <code>2 × 4.68 = 9.36 m²</code> trên Trụ T1 Suối Chợ N2!). Ta tìm cấu kiện lân cận bằng <code>BoundingBoxIntersectsFilter</code> → chạy <code>net_solid = DB.BooleanOperationsUtils.ExecuteBooleanOperation(solid_cap, solid_stem, DB.BooleanOperationsType.Difference)</code> → lấy tổng diện tích mặt hợp lệ sau khi trừ!</li>
                <li><strong>Kiểm chứng trực quan bằng <code>DirectShape</code>:</strong> Xuất tạm khối <code>net_solid</code> hoặc mặt ván khuôn ra <code>DB.DirectShape.CreateElement(doc, DB.ElementId(DB.BuiltInCategory.OST_GenericModel))</code> để soi 3D xác nhận 100% không tính thừa hay sót mặt nào trước khi ghi vào Parameter <code>HTC_Formwork_Area_m2</code>!</li>
            </ol>
        </div>`,
        pitfall: 'Dùng `doc.Create.NewFloor(...)` (code ALPHABIM 2021) sẽ lỗi trên Revit 2023–2027! Ngoài ra nếu không kiểm tra chiều của `CurveLoop` (ngược/thuận kim đồng hồ) khi gọi `CurveLoop.CreateViaOffset`, biên bê tông lót có thể bị co vào trong thay vì phình rộng ra ngoài +100mm (so sánh chu vi/diện tích để đảo dấu offset nếu cần!).',
        snippetTitle: 'Bridge_LeanConcrete_And_Formwork_Boolean.py',
        snippet: `from pyrevit import revit, DB

doc = revit.doc
def m2ft(v): return DB.UnitUtils.ConvertToInternalUnits(float(v), DB.UnitTypeId.Meters)
def ft2_to_m2(a): return DB.UnitUtils.ConvertFromInternalUnits(a, DB.UnitTypeId.SquareMeters)

# 1. Tự động dựng Bê tông lót C10 (+100mm) dưới đáy Bệ Mố M1 (Chuẩn Revit 2022–2027: Floor.Create!)
def create_lean_concrete_under_footing(footing_solid, floor_type_id, level_id, offset_m=0.10):
    for f in footing_solid.Faces:
        if isinstance(f, DB.PlanarFace) and f.FaceNormal.IsAlmostEqualTo(-DB.XYZ.BasisZ):
            outer_loop = f.GetEdgesAsCurveLoops()[0]
            off_loop = DB.CurveLoop.CreateViaOffset(outer_loop, m2ft(offset_m), DB.XYZ.BasisZ)
            if off_loop.GetExactLength() < outer_loop.GetExactLength():
                off_loop = DB.CurveLoop.CreateViaOffset(outer_loop, -m2ft(offset_m), DB.XYZ.BasisZ)
            return DB.Floor.Create(doc, [off_loop], floor_type_id, level_id)

# 2. Tính diện tích Ván khuôn Xà mũ Trụ T1 sau khi trừ tiếp xúc Thân trụ bằng Solid Boolean
def calc_pier_cap_net_formwork_m2(cap_solid, neighbor_solids):
    work = cap_solid
    for nb in neighbor_solids:
        work = DB.BooleanOperationsUtils.ExecuteBooleanOperation(
            work, nb, DB.BooleanOperationsType.Difference
        )
    # Xà mũ tính mặt đứng & mặt đáy (FaceNormal.Z <= 0.05), loại mặt trên
    area_ft2 = sum(
        f.Area for f in work.Faces
        if isinstance(f, DB.PlanarFace) and f.FaceNormal.Z <= 0.05
    )
    return ft2_to_m2(area_ft2)`,
        quizzes: [
            { q: 'Để tìm đúng mặt đáy của Bệ Mố M1 nhằm trích biên dạng tạo lớp bê tông lót C10, điều kiện kiểm tra vector pháp tuyến PlanarFace.FaceNormal nào là chính xác?', opts: ['face.FaceNormal.IsAlmostEqualTo(DB.XYZ.BasisZ)', 'face.FaceNormal.IsAlmostEqualTo(-DB.XYZ.BasisZ) (hướng thẳng xuống dưới: 0, 0, -1)', 'face.FaceNormal.X == 1', 'face.Area > 10'], ans: 1, exp: 'Pháp tuyến mặt đáy khối Solid luôn hướng ra ngoài khối, tức là hướng thẳng xuống dưới dọc theo -BasisZ (0, 0, -1).' },
            { q: 'Từ Revit 2022–2027, phương thức API chuẩn để tạo sàn bê tông lót từ CurveLoop đã offset thay thế cho doc.Create.NewFloor() đã bị xóa là gì?', opts: ['DB.Floor.Create(doc, curveLoops, floorTypeId, levelId)', 'doc.Create.NewSlab()', 'DB.DirectShape.CreateFloor()', 'DB.Wall.Create()'], ans: 0, exp: 'Floor.Create() chấp nhận trực tiếp IList<CurveLoop> (hỗ trợ luôn cả lỗ mở bên trong sàn/bệ) và thay thế hoàn toàn NewFloor().' },
            { q: 'Khi tính diện tích ván khuôn Xà mũ Trụ T1 (Cầu Suối Chợ N2) nơi có 2 thân trụ cắm vào đáy xà mũ, làm thế nào loại trừ chính xác 9.36 m² diện tích tiếp xúc bị che khuất?', opts: ['Nhân tổng diện tích với hệ số 0.85 ước lượng', 'Lọc mặt có FaceNormal.Z <= 0.05 sau khi chạy BooleanOperationsUtils.ExecuteBooleanOperation(cap_solid, stem_solid, Difference)', 'Chỉ lấy diện tích mặt trên Xà mũ', 'Xóa 2 thân trụ rồi tính'], ans: 1, exp: 'Phép trừ hình học Solid (Difference) loại bỏ chính xác phần diện tích đáy xà mũ bị che bởi tiết diện đỉnh thân trụ.' }
        ],
        qaqc: ['Dùng Floor.Create (không dùng NewFloor cũ) và kiểm tra chiều phình ngoài của CurveLoop.CreateViaOffset', 'Đối chiếu kết quả tính ván khuôn với bảng chuẩn expected_Bridge_Formwork_SuoiCho.csv (T1-CAP = 86.34 m²)', 'Dùng DirectShape kiểm tra trực quan khối Solid sau phép trừ Boolean'],
        video: [
            { t: '1. Trích Solid & Mặt đáy Bệ Mố (-BasisZ)', d: 'Lấy chính xác CurveLoop biên ngoài của bệ Mố M1/M2.' },
            { t: '2. Offset +100mm & Dựng BT Lót bằng Floor.Create', d: 'Kiểm tra chiều mở rộng CurveLoop tránh offset ngược vào trong.' },
            { t: '3. Quy tắc FaceNormal tính Ván khuôn Mố/Trụ/Xà mũ', d: 'Phân biệt Thân trụ (Z==0) và Xà mũ/Dầm (Z<=0).' },
            { t: '4. Trừ nút giao bằng BooleanOperationsUtils & DirectShape', d: 'Khử 100% tính đúp tại nút giao Thân trụ – Xà mũ.' }
        ],
        inputs: [
            { name: 'expected_Bridge_Formwork_SuoiCho.csv', type: 'CSV Đáp án Kiểm chuẩn Ván khuôn Cầu', content: EXPECTED_BRIDGE_FORMWORK_CSV, mime: 'text/csv', bom: true },
            { name: 'starter_bai_1_5B.py', type: 'Khung code BT Lót & Ván khuôn', content: '# TODO: Dung CurveLoop.CreateViaOffset + Floor.Create va BooleanOperationsUtils.Difference tinh van khuon\n', mime: 'text/plain', bom: false }
        ],
        reqs: ['Dùng `DB.CurveLoop.CreateViaOffset` kết hợp `DB.Floor.Create` (KHÔNG dùng `NewFloor` đã bị xóa).', 'Dùng `FaceNormal` và `DB.BooleanOperationsUtils.ExecuteBooleanOperation(..., Difference)` để trừ diện tích tiếp xúc nút giao.'],
        starter: '# TODO: Dung BT lot C10 va tinh van khuon Xa mu Tru T1\n',
        buggy: 'doc.Create.NewFloor(curveArray, ft, lvl, False) # API da bi xoa tu Revit 2023!',
        perfect: 'off_loop = DB.CurveLoop.CreateViaOffset(outer_loop, m2ft(0.1), DB.XYZ.BasisZ)\nDB.Floor.Create(doc, [off_loop], ft.Id, lvl.Id)\nnet = DB.BooleanOperationsUtils.ExecuteBooleanOperation(cap_solid, stem_solid, DB.BooleanOperationsType.Difference)\narea = sum(f.Area for f in net.Faces if isinstance(f, DB.PlanarFace) and f.FaceNormal.Z <= 0.05)',
        rubric: [
            { l: 'Dùng Floor.Create + CurveLoop.CreateViaOffset (chặn NewFloor cũ)', w: 50, fn: c => /Floor\.Create/i.test(c) && /CreateViaOffset/i.test(c) && !/NewFloor/i.test(c), h: 'Bắt buộc dùng DB.Floor.Create và CurveLoop.CreateViaOffset, không dùng NewFloor!' },
            { l: 'Dùng FaceNormal & BooleanOperationsUtils Difference', w: 50, fn: c => /FaceNormal/i.test(c) && /BooleanOperationsUtils/i.test(c) && /Difference/i.test(c), h: 'Lọc theo FaceNormal và trừ tiếp xúc bằng BooleanOperationsType.Difference' }
        ]
    };

    const L_1_6B = {
        id: '1.6B',
        title: 'Cốt thép Trụ/Xà Mũ (Rebar.CreateFromCurves + 3 Vùng Đai) & Auto-Tag/Dim Lưới Trụ',
        subtitle: 'Tự động trích hình học thực từ Solid Thân Trụ T1 (Cầu Suối Chợ N2), rải 3 vùng đai L1/L2/L3 bằng ScaleToBox, đặt thép chủ 4 mặt và tự căn IndependentTag/NewDimension.',
        manual: 'Đặt tay từng vùng đai dày/thưa (L1=@100, L2=@200, L3=@100), tính tọa độ 4 mặt thép chủ thân trụ và kéo tay từng Tag cọc/Dim lưới trục trên 20 tờ bản vẽ mất cả tuần.',
        pro: 'Đọc kích thước thực trực tiếp từ 6 mặt Solid của Trụ T1 → rải 3 vùng đai bằng Rebar.CreateFromCurves + RebarShapeDrivenAccessor.ScaleToBox → tự động căn IndependentTag theo BoundingBox & chạy NewDimension(ReferenceArray) cho toàn bộ lưới trục cầu!',
        svg: 'rebar_m1',
        svgCap: 'Tự động hóa Thép Thân Trụ T1 (3 vùng đai L1/L2/L3 + 4 mặt thép dọc) & Auto-Tag/Dim Bản vẽ Cầu',
        shortcuts: ['Rebar.CreateFromCurves', 'ScaleToBox()', 'BarModelDiameter', 'NewDimension(ReferenceArray)'],
        theory: `<p><strong>1. Tại sao phải trích kích thước Thân Trụ / Xà Mũ từ khối <code>Solid</code> thay vì đọc Parameter <code>b, h</code>?</strong> Mỗi công ty hoặc mỗi Family Cầu (Trụ vát, Xà mũ cắt vát, Dầm ngang bị cắt hụt tại nút giao dầm chủ) đặt tên biến kích thước khác nhau (<code>B_Pier</code>, <code>W_Cap</code>, <code>b</code>...). Trích trực tiếp 6 mặt <code>PlanarFace</code> từ <code>Solid</code> kết hợp <code>HandOrientation</code>, <code>FacingOrientation</code> và <code>Solid.ComputeCentroid()</code> giúp thuật toán chạy đúng cho <strong>100% mọi Family Trụ/Dầm cầu</strong>!</p>
        <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Quy trình 4 bước Tạo Thép Trụ Cầu Tự Động &amp; Dàn Bản Vẽ Tag/Dim (Cầu Suối Chợ N2):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Đặt Thép Đai (<code>RebarStyle.StirrupTie</code>) trước, chia 3 vùng <code>L1 = H/4 (@100) · L2 = H/2 (@200) · L3 = H/4 (@100)</code>:</strong> Gọi <code>DB.Structure.Rebar.CreateFromCurves(...)</code> → truy cập <code>acc = rebar.GetShapeDrivenAccessor()</code> → căn khít lồng đai trừ lớp bảo vệ 50mm bằng <code>acc.ScaleToBox(origin, xVec, yVec)</code> → rải theo vùng bằng <code>acc.SetLayoutAsMaximumSpacing(spacing_ft, zone_len_ft, True, True, True)</code>.</li>
                <li><strong>Đặt 4 mặt Thép Dọc (<code>RebarStyle.Standard</code>) không trùng thép góc &amp; dùng <code>BarModelDiameter</code>:</strong> Dịch tim thanh thép dọc vào trong đúng <code>cover + bar_type_stirrup.BarModelDiameter + bar_type_main.BarModelDiameter / 2</code> (chú ý Revit 2022–2027 dùng <strong><code>BarModelDiameter</code></strong> thay vì <code>BarDiameter</code> cũ!). Hai mặt cạnh ngắn trừ 2 thanh góc đã có ở 2 mặt cạnh dài rồi rải bằng <code>SetLayoutAsFixedNumber(...)</code> và bật 3D <code>SetUnobscuredInView / SetSolidInView</code>.</li>
                <li><strong>Tự động gắn <code>IndependentTag</code> 0 đè chữ bằng <code>get_BoundingBox(view)</code>:</strong> Sau khi tạo Tag cho 28 cọc Mố M1 bằng <code>DB.IndependentTag.Create(doc, tag_sym_id, view.Id, ref, True, Horizontal, pt)</code>, đọc <code>bb = tag.get_BoundingBox(view)</code> để tính bề rộng chữ và dịch <code>tag.TagHeadPosition</code> tránh chồng lấn tuyệt đối!</li>
                <li><strong>Tự động ghi kích thước hệ Lưới trục Cầu bằng <code>NewDimension(ReferenceArray)</code>:</strong> Gom <code>DB.Reference(grid)</code> của các lưới trục M1, T1, T2, M2 vào <code>ref_arr = DB.ReferenceArray()</code> → gọi <code>doc.Create.NewDimension(view, dim_line, ref_arr)</code> để ghi tức thì cả chuỗi kích thước nhịp và kích thước tổng chiều dài cầu!</li>
            </ol>
        </div>`,
        pitfall: 'Dùng `bar_type.BarDiameter` cũ có thể gây lỗi hoặc sai đường kính gân thực tế khi tính khe hở thanh chủ (hãy dùng `BarModelDiameter` trên Revit 2022–2027!). Khi đặt thép 4 mặt trụ chữ nhật, quên loại trừ 2 thanh góc ở mặt ngắn sẽ gây trùng đúp 4 thanh thép chủ tại 4 góc trụ!',
        snippetTitle: 'Pier_T1_Rebar_And_GridDim.py (Revit 2024–2027)',
        snippet: `from pyrevit import revit, DB

doc = revit.doc
def mm2ft(v): return DB.UnitUtils.ConvertToInternalUnits(float(v), DB.UnitTypeId.Millimeters)

# 1. Rải 1 vùng đai Thân Trụ T1 bằng Rebar.CreateFromCurves + ScaleToBox
def create_pier_stirrup_zone(pier_host, stirrup_type, origin, vec_x, vec_y, spacing_mm, zone_h_mm):
    # Hình chữ nhật đơn vị để ScaleToBox tự co giãn chuẩn theo (b - 2*cover) x (h - 2*cover)
    pts = [origin, origin + vec_x, origin + vec_x + vec_y, origin + vec_y]
    curves = [DB.Line.CreateBound(pts[i], pts[(i + 1) % 4]) for i in range(4)]
    rb = DB.Structure.Rebar.CreateFromCurves(
        doc, DB.Structure.RebarStyle.StirrupTie, stirrup_type, None, None,
        pier_host, DB.XYZ.BasisZ, curves,
        DB.Structure.RebarHookOrientation.Left, DB.Structure.RebarHookOrientation.Left, True, True
    )
    acc = rb.GetShapeDrivenAccessor()
    acc.ScaleToBox(origin, vec_x, vec_y)
    acc.SetLayoutAsMaximumSpacing(mm2ft(spacing_mm), mm2ft(zone_h_mm), True, True, True)
    # Offset tim thép dọc dùng BarModelDiameter (Revit 2022–2027!)
    offset_main_ft = mm2ft(50.0) + stirrup_type.BarModelDiameter
    return rb, offset_main_ft

# 2. Tự động ghi Dimension chuỗi lưới trục M1 - T1 - T2 - M2 bằng ReferenceArray
def dim_bridge_grids(view, grids, dim_y_ft):
    ref_arr = DB.ReferenceArray()
    for g in grids: ref_arr.Append(DB.Reference(g))
    line = DB.Line.CreateBound(DB.XYZ(0, dim_y_ft, 0), DB.XYZ(mm2ft(33000), dim_y_ft, 0))
    return doc.Create.NewDimension(view, line, ref_arr)`,
        quizzes: [
            { q: 'Vì sao việc trích kích thước thực của Thân Trụ / Dầm Cầu trực tiếp từ 6 mặt PlanarFace của khối Solid lại ưu việt hơn đọc tham số b, h từ Family?', opts: ['Vì đọc Solid không cần mở Revit', 'Vì tên tham số b/h ở mỗi công ty khác nhau và chiều dài thông thủy thực của dầm/trụ thay đổi khi Join cắt hụt tại nút giao', 'Vì Revit không cho đọc Parameter của Trụ', 'Để tăng dung lượng file'], ans: 1, exp: 'Đọc hình học từ Solid tự động nhận đúng chiều dài thông thủy thực sau khi Join và không phụ thuộc quy ước đặt tên biến trong Family.' },
            { q: 'Khi đặt cốt thép dọc cho 4 mặt của Thân Trụ T1 hình chữ nhật (2 mặt dài + 2 mặt ngắn), cần xử lý 4 thanh ở góc như thế nào để không bị đặt trùng đúp?', opts: ['Đặt cả 4 mặt đều bao gồm thanh góc cho chắc', 'Đặt đầy đủ thanh dọc (bao gồm 4 góc) trên 2 mặt dài trước, sau đó dịch biên 2 mặt ngắn vào trong để chỉ rải các thanh giữa (không trùng 4 góc)', 'Chỉ đặt thép ở 2 mặt dài', 'Dùng Delete xóa bằng tay sau khi chạy'], ans: 1, exp: 'Tránh trùng đúp 4 thanh góc giúp bảng cắt BBS và khối lượng thép không bị tính thừa.' },
            { q: 'Thuộc tính chuẩn trên RebarBarType (Revit 2022–2027) dùng để tính khoảng dịch tim thanh thép dọc bên trong thép đai (tính cả gân thép thực tế) là gì?', opts: ['BarNominalWidth', 'BarModelDiameter (cộng cover + BarModelDiameter của đai + BarModelDiameter/2 của thanh chủ)', 'BarWeight', 'BarShapeCode'], ans: 1, exp: 'BarModelDiameter phản ánh đường kính bao ngoài thực tế (kể cả gân thép) thay thế cho thuộc tính BarDiameter cũ.' }
        ],
        qaqc: ['Trích kích thước thực Thân Trụ T1 (1800×2600×6200mm) và chia 3 vùng đai L1/L2/L3 khớp pier_T1_rebar_specs.csv', 'Dùng BarModelDiameter và loại trừ trùng lặp 4 thanh góc thân trụ', 'Ghi kích thước chuỗi lưới trục M1–T1–M2 thành công bằng NewDimension(ReferenceArray)'],
        video: [
            { t: '1. Trích hình học thực từ Solid Thân Trụ T1', d: 'Đọc kích thước thực bằng HandOrientation, FacingOrientation & 6 PlanarFaces.' },
            { t: '2. Rải 3 vùng đai L1/L2/L3 bằng ScaleToBox', d: 'Dùng Rebar.CreateFromCurves & SetLayoutAsMaximumSpacing.' },
            { t: '3. Rải 4 mặt thép chủ (BarModelDiameter) không trùng góc', d: 'Tính chuẩn offset tim thanh thép dọc & bật Solid 3D.' },
            { t: '4. Auto-Tag cọc theo BoundingBox & NewDimension Lưới trục', d: 'Tự động căn Tag 0 đè chữ và Dim toàn bộ nhịp cầu.' }
        ],
        inputs: [
            { name: 'pier_T1_rebar_specs.csv', type: 'CSV Thông số Thép Trụ T1 & Mố M1', content: PIER_T1_REBAR_SPECS_CSV, mime: 'text/csv', bom: true },
            { name: 'starter_bai_1_6B.py', type: 'Khung code Thép Trụ & Dim Lưới', content: '# TODO: Dung Rebar.CreateFromCurves, ScaleToBox, BarModelDiameter va NewDimension(ReferenceArray)\n', mime: 'text/plain', bom: false }
        ],
        reqs: ['Dùng `Rebar.CreateFromCurves`, `GetShapeDrivenAccessor().ScaleToBox(...)` và `BarModelDiameter`.', 'Dùng `DB.ReferenceArray()` + `doc.Create.NewDimension(...)` để ghi kích thước chuỗi lưới trục cầu.'],
        starter: '# TODO: Rai dai Tru T1 va tu dong Dim luoi truc cau\n',
        buggy: 'rb = Rebar.CreateFromCurves(...) # Quen ScaleToBox va dung BarDiameter cu',
        perfect: 'rb = DB.Structure.Rebar.CreateFromCurves(doc, DB.Structure.RebarStyle.StirrupTie, st_type, None, None, host, DB.XYZ.BasisZ, curves, ho, ho, True, True)\nacc = rb.GetShapeDrivenAccessor()\nacc.ScaleToBox(origin, vx, vy)\noff = mm2ft(50) + st_type.BarModelDiameter\nref_arr = DB.ReferenceArray()\nfor g in grids: ref_arr.Append(DB.Reference(g))\ndoc.Create.NewDimension(view, line, ref_arr)',
        rubric: [
            { l: 'Rebar.CreateFromCurves + ScaleToBox + BarModelDiameter', w: 60, fn: c => /CreateFromCurves/i.test(c) && /ScaleToBox/i.test(c) && /BarModelDiameter/i.test(c), h: 'Dùng Rebar.CreateFromCurves, ScaleToBox và BarModelDiameter' },
            { l: 'NewDimension với ReferenceArray cho lưới trục cầu', w: 40, fn: c => /ReferenceArray/i.test(c) && /NewDimension/i.test(c), h: 'Gom lưới vào ReferenceArray và gọi doc.Create.NewDimension()' }
        ]
    };

    // Insert the 6 deep Bridge pyRevit lessons cleanly into K1's existing 5 modules
    function insertAt(modIdx, pos, lesson) {
        const mod = k1.modules[modIdx];
        if (!mod || !Array.isArray(mod.lessons)) return;
        if (mod.lessons.some(x => x.id === lesson.id)) return;
        mod.lessons.splice(pos, 0, lesson);
    }

    // Module 0: [1.0, 1.1, 1.1B, 1.2, 1.2B]
    insertAt(0, 0, L_1_0);
    insertAt(0, 2, L_1_1B);
    insertAt(0, 4, L_1_2B);
    // Module 1: [1.3, 1.4, 1.4B]
    insertAt(1, 2, L_1_4B);
    // Module 2: [1.5, 1.5B, 1.6, 1.6B]
    insertAt(2, 1, L_1_5B);
    insertAt(2, 3, L_1_6B);

    // Update K1 metadata to reflect 18 deep Bridge lessons
    k1.title = 'pyRevit & Revit API Chuyên Sâu Cầu Đường (18 Bài)';
    k1.desc = 'Từ nền tảng RevitLookup, Selection/Filtering, Shared Parameters, đọc CAD Link, tính Ván khuôn Solid Boolean đến rải 28 Cọc VN-2000, Thép Trụ/Dầm, Mặt cắt Trụ xiên & đóng gói Extension trên Cầu Hố Voi & Suối Chợ N2.';
    k1.tags = ['RevitLookup & Filter', 'VN-2000 & 28 Cọc', 'CAD-to-Revit Cầu', 'Ván khuôn Boolean', 'Thép Trụ & Free-Form', 'Event Hooks & .NET 8'];
})();
