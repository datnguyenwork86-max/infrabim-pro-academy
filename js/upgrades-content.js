// InfraBIM Pro Academy v2.0 — Deep 6-Layer Engineering Content Upgrades for All 47 Legacy Lessons
// Eliminates all 27 thin (<450 char) lessons, upgrades every lesson to 3-question progressive quizzes,
// adds Revit Shortcut Cheatsheets, and expands 6-step interactive Revit walkthrough scripts.
(function applyLessonContentUpgrades() {
    if (typeof COURSES === 'undefined') return;

    // 1. Deep Engineering Step-by-Step Add-on HTML for thin legacy lessons (20+ yrs BIM Lead depth)
    const THEORY_UPGRADES = {
        'bridge:2.1': `<div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
            <div class="font-extrabold text-teal-900"><i class="fa-solid fa-layer-group mr-1"></i> Quy trình 5 bước Khởi tạo Master Coordinates &amp; Federated Model Cầu Dài:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Thiết lập 1 File Master Coordinates duy nhất:</strong> Tạo file nhẹ <code>HTC-BCM-BR-ZZ-M3-S-0000_COORD.rvt</code> chỉ chứa Lưới trục cầu, Survey Point VN-2000 và góc True North. Đặt Mố M1 cách <em>Internal Origin (0,0)</em> dưới <strong>100m</strong> (tuyệt đối không để vượt giới hạn 33km/20 miles của Revit!).</li>
                <li><strong>Chốt chiến lược Tách File theo Ngưỡng &lt; 300 MB:</strong> Tách cố định 3 nhóm: (1) <code>Substructure.rvt</code> (Cọc, Bệ, Mố, Trụ), (2) <code>Superstructure.rvt</code> (Dầm I33/Hộp, BMC, Gối, Khe co giãn, Lan can), (3) <code>Rebar_Pier_01-04.rvt</code> (mỗi file cốt thép chỉ chứa tối đa 3–5 trụ cầu lớn).</li>
                <li><strong>Publish Coordinates &amp; Link ngược:</strong> Link từng file con vào Master bằng <em>Origin to Origin</em> → bấm <code>Manage → Coordinates → Publish Coordinates</code> → lưu lại Shared Site. Từ đây mọi file con tự động lắp ghép khớp 0.000mm bằng <code>Auto - By Shared Coordinates</code>.</li>
                <li><strong>Phân 5 Worksets chuẩn &amp; Kiểm soát mở file:</strong> Khóa quyền chỉnh sửa Workset <code>01_Shared_Levels_Grids</code> cho duy nhất BIM Coordinator; khi kỹ sư dựng thép Trụ T1 chỉ cần đóng Workset phần trên và cọc Mố M2 để mở file trong 8 giây!</li>
                <li><strong>Kiểm tra Audit hàng tuần:</strong> Mở Central bằng chế độ <code>Audit</code>, chạy <code>Purge Unused</code>, xóa 100% file CAD nhúng (<code>Import CAD</code>) và giữ số lượng <code>Warnings &lt; 150</code>.</li>
            </ol>
        </div>`,
        'bridge:2.2': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900"><i class="fa-solid fa-route mr-1"></i> Quy trình 4 bước Đồng bộ Civil 3D (Alignment + Profile + Superelevation) → Revit:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Xuất báo cáo tọa độ 3D từ Civil 3D:</strong> Vào <code>Toolspace → Toolbox → Reports Manager → Corridor / Alignment</code>, xuất bảng tọa độ theo bước lý trình <code>5.0m</code> (đoạn cong gắt/chuyển tiếp siêu cao lấy bước <code>2.0m</code>) gồm đủ 6 cột: <code>Station, East_X, North_Y, Design_Z, Super_Left_%, Super_Right_%</code>.</li>
                <li><strong>Kiểm tra quy ước dấu Siêu cao (Up-Station Rule):</strong> Đứng nhìn theo chiều tăng lý trình (từ Mố M1 → Mố M2): lề dốc xuống có dấu <code>(-)</code>, lề nâng cao có dấu <code>(+)</code>. Đặc biệt kiểm tra đoạn chuyển tiếp từ mái 2 chiều (<code>-2% / -2%</code>) sang dốc 1 chiều (<code>+4% / -4%</code>).</li>
                <li><strong>Chuẩn hóa file CSV sang tọa độ cục bộ Revit:</strong> Trừ tọa độ gốc Survey Point <code>(X0, Y0)</code> để tránh lỗi độ chính xác dấu phẩy động, sau đó nạp qua Dynamo (<code>NurbsCurve.ByPoints</code>) hoặc pyRevit dựng đường xương sống 3D (<code>Reference Spline</code>).</li>
                <li><strong>Đối chiếu cao độ kiểm chứng tại 3 lý trình vàng:</strong> Đo <code>Spot Elevation</code> tại Tim Mố M1, Giữa nhịp (hoặc Đỉnh trụ T1/T2) và Tim Mố M2 so với bản vẽ <code>2.TRAC DOC</code> — sai số cho phép <strong>≤ 1.0 mm</strong>!</li>
            </ol>
        </div>`,
        'bridge:2.8': `<div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
            <div class="font-extrabold text-teal-900"><i class="fa-solid fa-archway mr-1"></i> Quy trình 5 bước Dựng Adaptive Family Đốt Dầm Hộp Đúc Hẫng Parabol:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Khởi tạo Template:</strong> Mở <code>Metric Generic Model Adaptive.rft</code> → đổi Category sang <code>Bridge Framing</code> → đặt 2 điểm <code>Point 1 (Start)</code> &amp; <code>Point 2 (End)</code> → bấm <code>Make Adaptive</code> → nối bằng <code>Reference Line (3D Snapping)</code>.</li>
                <li><strong>Dựng tiết diện mặt cắt Dầm hộp tham biến (Nested Adaptive Profile):</strong> Tạo 1 Profile 2D riêng có đầy đủ biến: bề rộng cánh <code>B_Deck</code>, chiều cao bụng <code>H_Box</code>, bề dày bản đáy <code>t_Bot</code> (biến thiên từ 900mm tại K0 xuống 280mm tại hợp long), bề dày sườn <code>t_Web</code> và nách vát hộp.</li>
                <li><strong>Gắn 2 Profile vào Point 1 &amp; Point 2 và liên kết tham số:</strong> Liên kết <code>H_Start</code>, <code>t_Bot_Start</code>, <code>Tilt_Start = atan(ic_Start/100)</code> cho mặt cắt đầu và <code>H_End</code>, <code>t_Bot_End</code>, <code>Tilt_End</code> cho mặt cắt cuối.</li>
                <li><strong>Tạo khối rỗng bên trong hộp (Void Loft):</strong> Quét <code>Create Solid Form</code> cho biên ngoài hộp và <code>Create Void Form</code> cho lõi rỗng bên trong để Revit tự động cắt rỗng chính xác thể tích bê tông C50 từng đốt (sai số &lt; 0.5% so với lý thuyết!).</li>
                <li><strong>Tách riêng Đốt K0 (Pier Table) &amp; Đốt Hợp Long (Closure Segment):</strong> Đốt K0 có vách ngăn dày đặc + lỗ thăm nên dựng Family riêng; toàn bộ chuỗi K1–Kn dùng chung 1 Adaptive Family rải tự động qua Dynamo (Bài 5.5).</li>
            </ol>
        </div>`,
        'bridge:2.9': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900"><i class="fa-solid fa-cubes mr-1"></i> Chi tiết Kỹ thuật LOD 350 cho 4 Nhóm Phụ Kiện Cầu Quan Trọng:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Cọc Khoan Nhồi &amp; Ống Siêu Âm (TCVN 9395):</strong> Dùng Category <code>Structural Foundations</code>, biến Instance <code>Pile_Length</code>, <code>Cutoff_Elev</code>. Lồng Nested Family ống siêu âm (<code>Shared = Yes</code>): cọc D1000 đặt 3 ống D60/D65.1 (hoặc 3 ống D65.1 + 1 ống D114 như Cầu Hố Voi) dài hơn mũi cọc đáy lồng và nhô cao khỏi mặt cắt cọc +500mm để lên đủ 5,284m ống thép trên Schedule!</li>
                <li><strong>Bản Quá Độ 8m (Approach Slab):</strong> Dựng bằng Floor/Structural Foundation nghiêng 1:10 (hoặc theo trắc dọc) đặt tựa trên gờ kê mố M1/M2 có lớp bê tông lót C10 dày 100mm và tấm giấy dầu/cao su đệm.</li>
                <li><strong>Khe Co Giãn (Expansion Joint):</strong> Chọn đúng loại theo chuyển vị nhiệt (Răng lược thép cho nhịp 33–60m; Ray mô-đun Modular cho nhịp lớn &gt; 80m), đặt biến <code>Skew_Angle</code> và khối <strong>Void cắt hốc chừa khe co giãn</strong> trên đỉnh bản mặt cầu &amp; tường đỉnh mố!</li>
                <li><strong>Lan can Jersey &amp; Phễu thoát nước D150:</strong> Lan can dựng bằng Profile 2D quét Sweep bám mép cầu, cắt khe co ngót nhiệt mỗi 6–8m; Phễu thoát nước đặt tại điểm thấp của siêu cao và kiểm tra Clash 3D không đụng cánh dầm biên!</li>
            </ol>
        </div>`,
        'bridge:2.12': `<div class="mt-3 p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-2 text-xs">
            <div class="font-extrabold text-emerald-900"><i class="fa-solid fa-sitemap mr-1"></i> Bảng Ánh Xạ Chuẩn Uniclass 2015 &amp; Mã Hóa WBS Cầu Đường (ISO 19650):</div>
            <table class="eng-table">
                <thead><tr><th>Bộ phận Cầu</th><th><code>HTC_Uniclass_Ss</code></th><th><code>HTC_WBS_PourSeq</code> (05.TCTC)</th><th><code>HTC_Concrete_Grade</code></th></tr></thead>
                <tbody>
                    <tr><td>Cọc khoan nhồi D1000–D1500</td><td><code>Ss_20_10_60</code></td><td><code>BR01-M1-PILE-01..14</code></td><td>C30</td></tr>
                    <tr><td>Bệ móng / Thân Mố &amp; Trụ</td><td><code>Ss_20_20 / Ss_20_30</code></td><td><code>BR01-T1-FOOT / PIER-L01</code></td><td>C30 / C35</td></tr>
                    <tr><td>Dầm I33 / Super-T / Dầm hộp</td><td><code>Ss_30_10_08 / Ss_30_10_12</code></td><td><code>BR01-SP01-G01..G16</code></td><td>C50</td></tr>
                    <tr><td>Bản mặt cầu &amp; Dầm ngang</td><td><code>Ss_30_12_10</code></td><td><code>BR01-SP01-DECK-P01</code></td><td>C35</td></tr>
                    <tr><td>Gối cầu / Khe co giãn / Lan can</td><td><code>Pr_20_85 / Ss_25_60</code></td><td><code>BR01-M1-BEARING / KCG</code></td><td>C25 / Thép</td></tr>
                </tbody>
            </table>
        </div>`,
        'pyrevit:1.1': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Quy trình chuẩn xử lý Hệ Tọa Độ VN-2000 &amp; Ma trận Biến đổi trong Revit API:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Bản chất đơn vị nội bộ Revit API:</strong> Dù dự án cài milimet hay mét, mọi tọa độ <code>DB.XYZ(x, y, z)</code> trong Revit API <strong>100% tính bằng Feet</strong> (<code>1 ft = 0.3048 m</code>). Từ Revit 2022–2027, dùng <code>DB.UnitUtils.ConvertToInternalUnits(val_m, DB.UnitTypeId.Meters)</code> thay cho hằng số chia tay.</li>
                <li><strong>Quy ước hoán đổi trục VN-2000 ↔ Revit:</strong> Trong trắc đạc VN-2000, <strong>X là hướng Bắc (North)</strong> và <strong>Y là hướng Đông (East)</strong>; trong Revit, <strong>+X là East</strong> và <strong>+Y là North</strong>. Luôn truyền <code>DB.XYZ(east_Y_ft, north_X_ft, elev_Z_ft)</code>!</li>
                <li><strong>Chiều chuyển đổi Ma trận <code>GetTotalTransform()</code> (CHUẨN REVIT API):</strong> Gọi <code>tf = doc.ActiveProjectLocation.GetTotalTransform()</code>. Trong Revit API, <code>tf</code> ánh xạ <strong>Shared (VN-2000) → Internal Origin</strong>, tức là: muốn <em>đặt cọc từ tọa độ VN-2000 vào Revit</em> dùng <code>tf.OfPoint(pt_shared)</code>; còn muốn <em>xuất tọa độ cọc trong Revit ra VN-2000</em> thì dùng ma trận nghịch đảo <code>tf.Inverse.OfPoint(pt_internal)</code>!</li>
                <li><strong>Phân biệt <code>OfPoint()</code> và <code>OfVector()</code>:</strong> Khi chuyển tọa độ 1 điểm cọc dùng <code>OfPoint()</code> (có cả tịnh tiến + xoay True North); khi chỉ cần xoay hướng tiếp tuyến cầu dùng <code>OfVector()</code> (chỉ xoay, không cộng dịch chuyển gốc!).</li>
            </ol>
        </div>`,
        'pyrevit:1.2': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Quy trình 4 bước đọc CSV Tọa độ Cọc (28 Cọc Cầu Hố Voi) &amp; Đặt Hàng Loạt:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li>Đọc file CSV có UTF-8 BOM (<code>encoding='utf-8-sig'</code>) bằng <code>csv.DictReader</code> với cấu trúc cột đồng bộ: <code>Pile_ID, East_Y_VN2000, North_X_VN2000, Cutoff_Z_m, Length_m</code>.</li>
                <li>Tìm đúng <code>FamilySymbol</code> của Cọc khoan nhồi bằng <code>FilteredElementCollector(doc).OfClass(DB.FamilySymbol)</code> — và <strong>bắt buộc kiểm tra <code>if not sym.IsActive: sym.Activate()</code></strong> trước khi đặt!</li>
                <li>Gom toàn bộ vòng lặp đặt 28 cọc vào trong <strong>1 Transaction duy nhất</strong> (<code>with revit.Transaction("Place 28 Piles"):</code>) thay vì tạo 28 Transaction rời gây chậm gấp 20 lần.</li>
                <li>Quy đổi tọa độ VN-2000 sang Internal Origin bằng <code>tf.OfPoint(DB.XYZ(east_ft, north_ft, z_ft))</code> (dùng <code>UnitUtils.ConvertToInternalUnits(..., DB.UnitTypeId.Meters)</code>), gọi <code>doc.Create.NewFamilyInstance(pt, sym, level, DB.Structure.StructuralType.Footing)</code> rồi gán <code>Mark</code> &amp; <code>Pile_Length</code> ngay trong vòng lặp.</li>
            </ol>
        </div>`,
        'pyrevit:1.3': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Ứng dụng Toán Vector 3D trong Bài toán Cầu Cong &amp; Góc Xiên (Skew):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Hệ trục Frenet cục bộ (T, N, B):</strong> Từ vector tiếp tuyến tim cầu <code>T = dir.Normalize()</code>, tính vector pháp tuyến ngang cầu (vuông góc tim cầu trên mặt bằng) bằng tích có hướng: <code>N = DB.XYZ.BasisZ.CrossProduct(T).Normalize()</code>.</li>
                <li><strong>Kiểm tra tính trực giao &amp; góc xoay bằng <code>DotProduct</code>:</strong> Hai vector vuông góc khi <code>T.DotProduct(N) == 0</code>; góc xoay trục trụ theo mặt bằng <code>angle_rad = math.atan2(T.Y, T.X) + math.radians(skew_deg)</code>.</li>
                <li><strong>Áp dụng đặt Gối cầu lệch tâm:</strong> Vị trí tâm gối cầu thứ <code>k</code> cách tim cầu khoảng <code>offset_k</code> được tính tức thì: <code>pt_bearing = pt_center + N.Multiply(offset_k_ft)</code>.</li>
            </ol>
        </div>`,
        'pyrevit:1.4': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Thuật toán 4 bước Rải Trụ Cầu &amp; Gối Cầu bám Đường Cong 3D:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li>Lấy đường cong tim cầu <code>curve = model_curve.GeometryCurve</code> và gọi <code>deriv = curve.ComputeDerivatives(t, True)</code> với tham số chuẩn hóa <code>t ∈ [0.0, 1.0]</code>.</li>
                <li>Trích xuất tức thì điểm đặt <code>origin = deriv.Origin</code> và vector tiếp tuyến <code>tangent = deriv.BasisX.Normalize()</code> (chú ý chiếu phẳng <code>DB.XYZ(tangent.X, tangent.Y, 0).Normalize()</code> nếu trụ đặt thẳng đứng theo trọng lực!).</li>
                <li>Tạo trục xoay đứng qua tâm trụ: <code>axis = DB.Line.CreateBound(origin, origin + DB.XYZ.BasisZ)</code>.</li>
                <li>Xoay trụ bằng <code>DB.ElementTransformUtils.RotateElement(doc, pier.Id, axis, rot_rad + skew_rad)</code> — chạy trong 0.5 giây cho toàn bộ 20 trụ cầu cong!</li>
            </ol>
        </div>`,
        'pyrevit:1.5': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Quy trình Điều khiển Adaptive Component qua Revit API (Dầm Hộp &amp; Tường Cánh):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li>Tạo thực thể Adaptive: <code>inst = DB.AdaptiveComponentInstanceUtils.CreateAdaptiveComponentInstance(doc, fam_sym)</code>.</li>
                <li>Lấy danh sách Id các điểm thích nghi: <code>pt_ids = DB.AdaptiveComponentInstanceUtils.GetInstancePlacementPointElementRefIds(inst)</code>.</li>
                <li>Lặp qua từng điểm, tính vector dịch chuyển <code>delta = target_xyz - ref_pt.Position</code> rồi gọi <code>DB.ElementTransformUtils.MoveElement(doc, pt_id, delta)</code> để kéo khít điểm Adaptive về đúng tọa độ 3D tim cầu!</li>
                <li>Cập nhật ngay các Instance Parameter hình học (<code>H_Start</code>, <code>H_End</code>, <code>Tilt_Start</code>, <code>Tilt_End</code>) và gọi <code>doc.Regenerate()</code> để Revit dựng mượt bề mặt xoắn siêu cao.</li>
            </ol>
        </div>`,
        'pyrevit:1.6': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Tự động hóa Cốt Thép Tự Do (Free-Form Rebar) &amp; Kiểm tra Va Chạm Solid Boolean:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li>Tạo danh sách đường cong tâm từng thanh thép biến thiên <code>List[IList[DB.Curve]]</code> (mỗi thanh là 1 đường <code>Curve</code> hoặc <code>CurveLoop</code> nằm trong lớp bê tông bảo vệ).</li>
                <li>Gọi <code>DB.Structure.Rebar.CreateFreeForm(doc, bar_type, host_elem, curve_sets, err)</code> để tạo nguyên 1 nhóm thép biến thiên (Varying Rebar Set) gọn nhẹ trong 1 đối tượng duy nhất!</li>
                <li><strong>Lưu ý tương thích IronPython 2.7 vs CPython 3 (<code>#! python3</code> — Revit 2025–2027 .NET 8):</strong> Với IronPython 2.7 dùng <code>clr.Reference[DB.Structure.RebarFreeFormValidationResult]()</code> và <code>elem.get_Geometry(opt)</code>; với CPython 3 (.NET 8) tham số <code>out</code> trả về dạng tuple <code>rebar, err = DB.Structure.Rebar.CreateFreeForm(..., None)</code> và truy cập hình học bằng <code>elem.Geometry[opt]</code>.</li>
                <li><strong>Kiểm tra va chạm cục bộ siêu nhanh bằng Solid Boolean:</strong> Trích khối <code>Solid</code> của ống gen PT và từng thanh thép → chạy <code>inter = DB.BooleanOperationsUtils.ExecuteBooleanOperation(s1, s2, DB.BooleanOperationsType.Intersect)</code> → nếu <code>inter.Volume &gt; 1e-6</code> nghĩa là có va chạm thực sự cần dịch thanh thép!</li>
            </ol>
        </div>`,
        'pyrevit:1.7': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Thuật toán Toán học Dựng Mặt Cắt ViewSection Vuông Góc Trụ Xoay Xiên:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Chiếu phẳng <code>BasisX</code> xuống mặt bằng XY trước khi chuẩn hóa:</strong> Nếu đường tim cầu có dốc dọc (<code>dir.Z != 0</code>), bắt buộc chiếu phẳng <code>bx = DB.XYZ(dir.X, dir.Y, 0).Normalize()</code> để <code>BasisX ⟂ BasisY</code> tuyệt đối — nếu không, <code>ViewSection.CreateSection()</code> sẽ báo lỗi <em>Transform is not orthogonal</em>!</li>
                <li><strong>Xác định 3 trục trực giao của hệ tọa độ Mặt cắt (<code>Transform</code>):</strong> <code>BasisX = bx</code> (sang phải tờ bản vẽ), <code>BasisY = DB.XYZ.BasisZ</code> (hướng lên trên tờ giấy), <code>BasisZ = BasisX.CrossProduct(BasisY)</code> (lưu ý: hướng nhìn của <code>ViewSection</code> trong Revit đi dọc theo <strong><code>-BasisZ</code></strong> — từ mặt cắt nhìn sâu vào vùng có tọa độ <code>Z ∈ [-Depth, 0]</code>!).</li>
                <li>Tạo hộp <code>bbox = DB.BoundingBoxXYZ()</code>, gán <code>bbox.Transform = tf</code> và đặt giới hạn cắt <code>Min = XYZ(-W/2, -H_bot, -Depth)</code>, <code>Max = XYZ(W/2, H_top, 0)</code> → gọi <code>sec = DB.ViewSection.CreateSection(doc, section_view_type_id, bbox)</code> → gán <code>sec.Name</code>, tỷ lệ <code>sec.Scale = 50</code> và áp ngay <code>ViewTemplateId</code> chuẩn dự án!</li>
            </ol>
        </div>`,
        'pyrevit:1.8': `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Kỹ thuật Chặn Cảnh Báo Tự Động &amp; Xây Giao Diện WPF (XAML) Chuyên Nghiệp:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Bắt buộc gắn <code>WarningSwallower</code> vào <code>Transaction</code>:</strong> Định nghĩa class kế thừa <code>DB.IFailuresPreprocessor</code> chưa đủ — bạn PHẢI gắn nó vào <code>Transaction</code> bằng <code>opts = t.GetFailureHandlingOptions()</code> → <code>opts.SetFailuresPreprocessor(WarningSwallower())</code> → <code>t.SetFailureHandlingOptions(opts)</code> trước khi gọi <code>t.Commit()</code>!</li>
                <li><strong>Tách giao diện WPF bằng XAML (<code>ui.xaml</code> + <code>script.py</code>):</strong> Dùng <code>pyrevit.script.get_bundle_file("ui.xaml")</code> để luôn tìm đúng đường dẫn tuyệt đối của file XAML trong thư mục <code>.pushbutton</code> (tránh lỗi <em>FileNotFoundException</em> khi Current Working Directory khác!), sau đó nạp bằng <code>pyrevit.forms.WPFWindow</code>.</li>
            </ol>
        </div>`,
        'coord:3.1': `<div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Bản đồ Trách nhiệm BIM Coordinator theo Chuẩn ISO 19650-2 (QĐ 258/QĐ-TTg):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Chuyển dịch tư duy:</strong> BIM Senior chịu trách nhiệm "dựng đẹp &amp; đúng 1 bộ môn"; BIM Coordinator chịu trách nhiệm "toàn bộ các bộ môn khớp nhau 0 va chạm, đúng tiến độ MIDP và đúng dữ liệu thanh toán".</li>
                <li><strong>Tam giác pháp lý ISO 19650:</strong> <strong>EIR</strong> (Yêu cầu thông tin của Chủ đầu tư — đề bài) → <strong>BEP</strong> (Kế hoạch thực hiện BIM của Nhà thầu/Tư vấn — lời giải) → <strong>TIDP / MIDP</strong> (Danh mục &amp; lịch bàn giao chi tiết từng bản vẽ, mô hình, bảng BOQ).</li>
                <li><strong>Tiêu chuẩn kiểm soát LOIN (Level of Information Need):</strong> Thay vì chỉ nói chung chung "LOD 350", phải quy định rõ 3 trụ cột cho từng hạng mục cầu/nhà: <em>Hình học (Geometry)</em> + <em>Thông tin tham biến (Alphanumerical)</em> + <em>Hồ sơ đi kèm (Documentation)</em>.</li>
            </ol>
        </div>`,
        'coord:3.2': `<div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Luồng 4 Trạng thái CDE (ACC / BIM 360) &amp; Quy chuẩn Đặt tên File 7 Trường:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>4 Vùng CDE bất biến:</strong> <code>WIP (S0)</code> — làm việc nội bộ từng đội → <code>SHARED (S1–S4)</code> — chia sẻ phối hợp đa bộ môn sau khi tự QA/QC → <code>PUBLISHED (A1–A3 / C01)</code> — đã được Chủ đầu tư duyệt phát hành thi công → <code>ARCHIVED</code> — lưu trữ lịch sử không chỉnh sửa.</li>
                <li><strong>Cấu trúc đặt tên file chuẩn ISO 19650 (7 trường):</strong> <code>Project-Originator-Volume-Level-Type-Role-Number</code> (ví dụ thật của dự án: <code>HTC-BCM-BR01-ZZ-M3-S-0001.rvt</code>). Tuyệt đối không dùng tiếng Việt có dấu, khoảng trắng hay chữ <code>_FINAL_FINAL_v2</code>!</li>
                <li><strong>Phân quyền Folder ACC:</strong> Chỉ BIM Coordinator có quyền duyệt chuyển file từ <em>WIP → Shared</em> (Review Workflow) và khóa Read-only thư mục Published.</li>
            </ol>
        </div>`,
        'coord:3.3': `<div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Chiến lược Federation &amp; Thiết lập Ma trận Va chạm (Clash Matrix) Chuẩn Dự Án:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Nguyên tắc Federation (Liên kết không sao chép):</strong> Mỗi bộ môn xuất file <code>.NWC</code> sạch theo View <code>3D_Navisworks_Export</code> (đã tắt lưới 2D, đường nét thừa, bật <em>Convert Element Properties</em>) ghép vào file tổng <code>.NWF</code>.</li>
                <li><strong>Thứ tự ưu tiên nhường đường (Priority Hierarchy):</strong> Trong Cầu Đường: <em>Tĩnh không giao thông &amp; Ống gen cáp PT → Kết cấu chịu lực (Mố/Trụ/Dầm) → Thép chủ D32–D40 → Thoát nước trọng lực → Điện chiếu sáng &amp; Hào kỹ thuật</em>. Trong Building: <em>Kết cấu → Ống thoát nước có độ dốc → Ống gió lớn → Ống chữa cháy → Thang máng cáp → Ống cấp nước nhỏ</em>.</li>
                <li><strong>Đặt dung sai (Tolerance) hợp lý:</strong> Hard Clash kết cấu–MEP đặt <code>10–25 mm</code> (không để 0mm gây ra hàng nghìn cảnh báo chạm bề mặt giả!).</li>
            </ol>
        </div>`,
        'coord:3.4': `<div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Quy trình Gom nhóm Clash (Grouping) &amp; Quản lý Issue BCF Giảm 90% Nhiễu:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Vì sao KHÔNG BAO GIỜ gửi báo cáo "2,400 Clashes" cho đội thiết kế?</strong> 1 ống thoát nước đâm xuyên 1 dầm có 20 thanh thép sẽ sinh ra 21 clashes lẻ — nhưng thực chất chỉ là <strong>1 Issue duy nhất</strong>!</li>
                <li><strong>Gom nhóm thông minh (Clash Grouping):</strong> Nhóm theo <em>Vị trí Lưới trục / Mố Trụ (Grid Intersection)</em> hoặc theo <em>Đối tượng chủ (Level / Selection A)</em> để rút 2,400 clashes thô xuống còn 35–50 Issue rõ ràng, gắn ưu tiên <code>P1 (Khẩn) / P2 (Trung bình) / P3 (Nhẹ)</code>.</li>
                <li><strong>Vòng đời Issue chuẩn BCF (BIM Collaboration Format):</strong> Xuất Issue kèm tọa độ camera 3D + Element GUID qua <code>ACC Issues / BIMcollab</code> → Giao đúng 1 Owner &amp; Due Date → Kiểm chứng lại ở vòng tuần sau trước khi chuyển trạng thái <code>Closed</code>.</li>
            </ol>
        </div>`,
        'coord:3.5': `<div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Bảng Thang Điểm Kiểm Toán Sức Khỏe Mô Hình Revit (Model Health Check KPI — Thống nhất dự án):</div>
            <table class="eng-table">
                <thead><tr><th>Chỉ số Audit</th><th>Xanh (Đạt chuẩn)</th><th>Vàng (Cảnh báo)</th><th>Đỏ (Bắt buộc xử lý)</th></tr></thead>
                <tbody>
                    <tr><td>Dung lượng file (.rvt)</td><td>&lt; 250 MB</td><td>250 – 350 MB</td><td>&gt; 350 MB (Tách ngay Federated Model)</td></tr>
                    <tr><td>Số lượng Warnings</td><td>&lt; 100</td><td>100 – 250</td><td>&gt; 250 (Nguy cơ chậm Sync &amp; lỗi BOQ)</td></tr>
                    <tr><td>Imported CAD (Nhúng rác)</td><td><strong>0 file</strong></td><td>1 file (cần xử lý trong ngày)</td><td>&ge; 2 file (Cấm tuyệt đối — chỉ Link CAD!)</td></tr>
                    <tr><td>Model In-Place Families</td><td>&le; 5</td><td>6 – 15</td><td>&gt; 15 (Làm chậm 3D &amp; sai BOQ)</td></tr>
                </tbody>
            </table>
        </div>`,
        'coord:3.6': `<div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Tự động hóa QA/QC &amp; Xây Dashboard Báo Cáo Tiến Độ cho Chủ Đầu Tư:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Chạy kiểm tra tự động bằng Autodesk Model Checker / pyRevit:</strong> Cấu hình bộ luật XML kiểm tra hàng loạt: 100% cấu kiện có mã Uniclass &amp; WBS, đúng tọa độ VN-2000, không trùng lặp đối tượng (Duplicate Instances), sạch Imported CAD.</li>
                <li><strong>Đẩy dữ liệu lên Power BI / ACC Insight Dashboard:</strong> Xuất bảng Health Check &amp; Clash Log hàng tuần ra CSV/Excel nối trực tiếp Power BI hiển thị 4 biểu đồ lãnh đạo muốn xem nhất: <em>(1) Đường cong đóng Clash (Burn-down Chart)</em>, <em>(2) % Hoàn thiện dữ liệu WBS/BOQ</em>, <em>(3) Tiến độ bàn giao MIDP</em>, <em>(4) Điểm sức khỏe từng file mô hình</em>.</li>
            </ol>
        </div>`,
        'coord:3.7': `<div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Kịch Bản Điều Hành Cuộc Họp ICE (45 Phút Chuẩn / Tối đa 60 Phút):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Trước họp 24 giờ:</strong> Gửi trước danh sách Top 10–15 Issue ưu tiên <code>P1/P2</code> (kèm ảnh 3D BCF &amp; phương án đề xuất) để các chủ trì bộ môn chuẩn bị quyết định — tuyệt đối không mở Navisworks đi dò lỗi trực tiếp trong giờ họp!</li>
                <li><strong>Trong họp (45 phút chuẩn — giới hạn cứng tối đa 60 phút):</strong> 5 phút rà soát Action Log tuần trước → 30 phút chốt giải pháp từng Issue P1 (giới hạn 3 phút/Issue; vấn đề kỹ thuật quá sâu tách sang <em>Parking Lot</em>) → 10 phút chốt Owner &amp; Deadline (dự phòng 15 phút cho dự án đa bộ môn lớn).</li>
                <li><strong>Sau họp trong vòng 4 giờ làm việc:</strong> Gửi biên bản Action Log 1 trang (Issue ID, Mô tả, Phương án chốt, Người chịu trách nhiệm duy nhất, Ngày hoàn thành) và đồng bộ trực tiếp lên ACC Issues.</li>
            </ol>
        </div>`,
        'coord:3.8': `<div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Quản Trị Rủi Ro BIM, Ma Trận RACI &amp; Lộ Trình Thăng Tiến Lên BIM Manager:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Phân quyền rõ ràng bằng RACI:</strong> Mọi hạng mục trên MIDP chỉ có đúng <strong>1 người chịu trách nhiệm duyệt cuối (A — Accountable)</strong> và các người thực thi (R — Responsible), tránh tình trạng "cha chung không ai khóc" khi trễ tiến độ.</li>
                <li><strong>4 KPI đo lường hiệu quả BIM Coordinator:</strong> (1) Tỷ lệ đóng Issue P1 đúng hạn <code>&ge; 90%</code>, (2) Điểm Model Health trung bình <code>&ge; 85/100</code>, (3) Sai số đối soát BOQ 5D <code>&lt; 2%</code>, (4) Tỷ lệ phát sinh sửa đổi ngoài công trường do va chạm giảm <code>&gt; 70%</code>.</li>
                <li><strong>Bước đệm lên BIM Manager:</strong> Mở rộng từ kỹ thuật phối hợp sang quản trị chi phí/ROI áp dụng BIM, đàm phán điều khoản pháp lý hợp đồng EIR/BEP, xây dựng thư viện chuẩn doanh nghiệp và đào tạo đội ngũ.</li>
            </ol>
        </div>`,
        'building:4.1': `<div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
            <div class="font-extrabold text-sky-900">Quy trình 4 bước Dựng Hệ Kết Cấu Thân Tháp VNC-TW01 (Lõi Cứng, Dầm Sàn &amp; Lỗ Mở):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Chuẩn hóa hệ Lưới trục &amp; Cao độ kết cấu (SSL vs FFL):</strong> Kết cấu luôn dựng theo <strong>Cao độ mặt bê tông thô (SSL — Structural Slab Level)</strong> thấp hơn cao độ hoàn thiện kiến trúc (FFL) đúng chiều dày lớp vữa lát <code>50–70mm</code> (riêng khu vệ sinh/ban công hạ cốt âm <code>-50mm</code>).</li>
                <li><strong>Tách rõ Vách Lõi Cứng (Core Wall) theo từng tầng:</strong> Tuyệt đối không vẽ 1 vách cao thông suốt từ hầm B2 lên tầng 25! Phải ngắt vách theo từng tầng để gán đúng mác bê tông giảm dần theo chiều cao (<code>C50 tầng B2–L10 → C40 tầng L11–L18 → C35 tầng L19–L25</code>) và bóc chính xác khối lượng từng đợt đổ.</li>
                <li><strong>Dựng Lỗ Mở MEP bằng Family Opening có Tag (KHÔNG dùng Edit Profile):</strong> Mọi lỗ mở kỹ thuật xuyên vách lõi/dầm bắt buộc đặt bằng Loadable Family (<code>Void Face-Based Opening</code>) có biến <code>W, H, Sill_Elev, MEP_Discipline</code> để tự động Tag lên bản vẽ CBWD!</li>
                <li><strong>Kiểm soát Join Geometry chuẩn BOQ:</strong> Cột &amp; Vách lõi (C50) cắt Dầm (C35) → Dầm cắt Sàn (C35) tránh tính đúp bê tông tại hàng nghìn nút giao.</li>
            </ol>
        </div>`,
        'building:4.2': `<div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
            <div class="font-extrabold text-sky-900">Quy trình Dựng Phần Ngầm Nhà Cao Tầng (Cọc Khoan Nhồi, Đài Móng, Tường Vây &amp; Hệ Chống):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Cọc Khoan Nhồi / Cọc Barrett &amp; Đài Móng:</strong> Đặt <code>Cutoff_Elev</code> theo cao độ đáy đài (đập đầu cọc ngàm 100mm vào đài móng), lồng bê tông lót C10 dày 100mm vươn rộng mỗi cạnh 100mm.</li>
                <li><strong>Tường Vây (Diaphragm Wall dày 800–1000mm):</strong> Chia rõ từng Panel đào dài <code>3.0–6.0m</code> (<em>Primary / Secondary Panels</em>) kèm ống gioăng chống thấm <code>Waterstop</code> ở khe nối tấm và <strong>Hộp Coupler Box</strong> chờ nối thép sàn tầng hầm B1/B2!</li>
                <li><strong>Hệ Chống Tầng Hầm (Kingpost H400 &amp; Shoring Struts):</strong> Dựng trên Workset riêng <code>06_Temporary_Shoring</code>, kiểm tra 3D đảm bảo vị trí cột Kingpost không đâm trúng dầm chính sàn hầm hay cửa thang máy!</li>
            </ol>
        </div>`,
        'building:4.3': `<div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
            <div class="font-extrabold text-sky-900">Chiến lược Bố Trí Thép Cột/Vách LOD 400 &amp; Bài Toán Kinh Tế Coupler D25–D32:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Quy định Nối So Le &amp; Vùng Cấm Nối (TCVN 5574 / 9386):</strong> Không nối quá 50% số thanh trên cùng 1 mặt cắt; khoảng cách 2 mặt cắt nối so le tối thiểu <code>600mm</code> (hoặc <code>1.3·L_lap</code>); tránh đặt mối nối tại chân cột (vùng khớp dẻo chịu động đất).</li>
                <li><strong>So sánh kinh tế Nối chồng (45d) vs Coupler:</strong> Với thép D32, 1 mối nối chồng dài tới <code>1.44m</code> (~<code>9.1 kg</code> thép thừa/mối) và làm nghẹt bê tông ở góc cột. Dùng Coupler cho D25–D32 vừa tiết kiệm hàng chục tấn thép cho tháp 25 tầng, vừa giảm mật độ thép nút khung!</li>
                <li><strong>Bẻ cổ chai chuyển tiết diện cột:</strong> Khi cột thu nhỏ tiết diện ở tầng trên, độ dốc bẻ cổ chai không được vượt quá <strong>1:6</strong> (nếu lệch lớn hơn phải dùng thép chờ cấy độc lập).</li>
            </ol>
        </div>`,
        'building:4.4': `<div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
            <div class="font-extrabold text-sky-900">Kỹ thuật Cốt Thép Dầm/Sàn, Chống Cắt Chọc Thủng (Punching Shear) &amp; Tối Ưu Cắt Thép 11.7m:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Xử lý Nút Giao Dầm Chính – Dầm Phụ – Cột:</strong> Quy ước thứ tự lớp thép từ ngoài vào trong: Thép cột ở lớp ngoài cùng → Thép dầm chính nằm ngay trong lồng thép cột → Thép dầm phụ đặt gác lên trên lớp thép dầm chính (giảm 25mm chiều cao hữu ích <code>h0</code> để 0 va chạm thực tế!).</li>
                <li><strong>Chống Cắt Chọc Thủng Sàn Phẳng (Shear Stud Rails):</strong> Tại đầu cột đỡ sàn phẳng không dầm (220–250mm), bố trí thanh nấm chống cắt (<em>Stud Rails</em>) hoặc đai C gia cường xuyên suốt vùng chu vi <code>1.5·h0</code> quanh chu vi cột — kiểm tra tránh lỗ mở ống thoát nước MEP sát cột!</li>
                <li><strong>Khống chế Chiều Dài Cây Thép Thương Mại ≤ 11.7m:</strong> Dùng Filter trong Rebar Schedule tô đỏ mọi thanh có <code>Bar Length &gt; 11,700 mm</code> để chia cắt và bố trí mối nối hợp lý tại vùng mô-men nhỏ (thép trên nối giữa nhịp, thép dưới nối gần gối).</li>
            </ol>
        </div>`,
        'building:4.5': `<div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
            <div class="font-extrabold text-sky-900">Quy trình Phối Hợp Lỗ Mở Kỹ Thuật (CBWD — Combined Builders Work Drawing) 0 Sai Sót:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Gom nhu cầu lỗ mở (Penetration Request):</strong> Nhận mô hình ống gió HVAC, ống thoát nước Plumbing, thang máng cáp Electrical từ đội MEP (Shared Coordinates) → chạy tự động đặt Family <code>MEP_Opening_Request</code> có cộng khe hở chèn chống cháy <code>+50mm mỗi phía</code>.</li>
                <li><strong>Thẩm định Kết cấu (Structural Approval):</strong> Kỹ sư kết cấu kiểm tra vị trí lỗ mở xuyên dầm (tránh vùng lực cắt lớn sát đầu cột <code>&lt; 2h</code>, đường kính lỗ <code>&le; H/3</code>, cách mép trên/dưới dầm tối thiểu <code>150mm</code>) và đổi trạng thái <code>Approval_Status = Approved / Rejected</code>.</li>
                <li><strong>Thép Gia Cường Quanh Lỗ Mở &amp; Phát Hành CBWD:</strong> Mọi lỗ mở sàn <code>&gt; 300×300mm</code> bổ sung thép gia cường biên + 4 thanh chéo 45°; gắn Tag tự động (<code>ID - W×H - Cao độ đáy SSL</code>) phát hành bản vẽ CBWD ký xác nhận 3 bên (STR – MEP – ARCH)!</li>
            </ol>
        </div>`,
        'building:4.6': `<div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
            <div class="font-extrabold text-sky-900">Chuẩn Hóa Bộ Bản Vẽ Thi Công Building LOD 400 &amp; Kiểm Soát Định Mức BOQ:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Cấu trúc Bộ Bản vẽ Thi công Kết cấu chuẩn:</strong> (1) Ghi chú chung &amp; Chi tiết điển hình, (2) Mặt bằng Định vị Cọc/Đài/Tường vây, (3) Mặt bằng Định vị Cột/Vách &amp; Bảng Thống kê Cột theo tầng, (4) Mặt bằng Kết cấu Dầm–Sàn &amp; Lỗ mở CBWD, (5) Triển khai Cốt thép chi tiết + BBS + Coupler.</li>
                <li><strong>Kiểm soát Định mức Hàm lượng Thép QA/QC (Rule of Thumb Building):</strong>
                    <table class="eng-table">
                        <thead><tr><th>Cấu kiện Building</th><th>Hàm lượng Thép (kg/m³)</th><th>Ghi chú kiểm toán</th></tr></thead>
                        <tbody>
                            <tr><td>Đài móng / Sàn hầm / Tường vây</td><td>110 – 150 kg/m³</td><td>Kiểm tra đủ thép chờ &amp; Coupler Box</td></tr>
                            <tr><td>Cột &amp; Vách lõi chịu lực</td><td>160 – 250 kg/m³</td><td>Cao nhất ở tầng đế &amp; tầng hầm</td></tr>
                            <tr><td>Dầm &amp; Sàn điển hình</td><td>110 – 145 kg/m³</td><td>Tổng cả sàn điển hình: 48–65 kg/m²</td></tr>
                            <tr><td>Dầm chuyển (Transfer Girder)</td><td>240 – 330 kg/m³</td><td>Bắt buộc mô hình LOD 400 + Coupler</td></tr>
                        </tbody>
                    </table>
                </li>
            </ol>
        </div>`
    };

    // 2. Shortcut Cheatsheets for Legacy Courses
    const SHORTCUTS_MAP = {
        'pyrevit': ['RevitLookup (Snoop)', 'pyRevit Reload', 'Ctrl+Shift+C (Console)', 'DB.Transaction'],
        'bridge': ['RP (Ref Plane)', 'DI (Dim)', 'AL (Align)', 'EQ (Equal)', 'VV (Filters)', 'BX (3D Box)'],
        'coord': ['Navisworks NWC/NWF', 'ACC Issues / BCF', 'ISO 19650 Naming', 'Audit & Purge'],
        'building': ['CL (Column)', 'BM (Beam)', 'SB (Floor)', 'WA (Wall)', 'JG (Join)', 'VV (Filters)']
    };

    // 3. Additional 2 High-Quality Progressive Quiz Questions for ALL 47 legacy lessons (turning 1 Q -> 3 Qs/lesson!)
    const EXTRA_QUIZZES = {
        'bridge:2.1': [
            { q: 'Khoảng cách tối đa khuyến nghị từ hình học công trình cầu tới Internal Origin (0,0,0) trong Revit để tránh lỗi vỡ độ chính xác hình học là bao nhiêu?', opts: ['Dưới 33 km (20 miles — thực tế giữ < 1km là tốt nhất)', '500 km', '1,000 km', 'Không giới hạn'], ans: 0, exp: 'Revit sử dụng giới hạn chính xác hình học bán kính 20 miles (~33 km) quanh Internal Origin; đặt cầu gần (0,0) và dùng Survey Point cho VN-2000.' },
            { q: 'Khi mở file cầu lớn đã chia 5 Worksets để chỉ sửa cốt thép Trụ T1, thao tác nào giúp mở file nhanh nhất và tiết kiệm RAM nhất?', opts: ['Xóa các trụ khác', 'Chọn Specify Worksets khi mở file và đóng (Close) các Worksets không liên quan (phần trên, mố khác)', 'Tắt màn hình', 'Đổi sang Wireframe'], ans: 1, exp: 'Đóng các Worksets không cần thiết giúp Revit không phải nạp hình học nặng vào RAM.' }
        ],
        'bridge:2.2': [
            { q: 'Tại đoạn đường cong chuyển tiếp siêu cao (Superelevation Transition), lỗi sai phổ biến nhất khi nhập dữ liệu Civil 3D sang Revit là gì?', opts: ['Sai màu chữ', 'Sai dấu (+/-) chiều nâng/hạ giữa lề trái và lề phải so với hướng tăng lý trình (Up-Station)', 'File CSV bị thiếu màu nền', 'Sai phông chữ'], ans: 1, exp: 'Luôn xác định rõ chiều nhìn tăng lý trình Up-Station để gán đúng dấu góc xoay siêu cao.' },
            { q: 'Để đảm bảo độ mượt mặt cầu trên đoạn đường cong gắt hoặc chuyển tiếp siêu cao, bước lý trình xuất tọa độ từ Civil 3D nên chọn bao nhiêu?', opts: ['50 m', '2.0 m – 5.0 m (hoặc tại đúng mặt cắt từng đốt đúc hẫng)', '100 m', 'Chỉ lấy điểm đầu và điểm cuối'], ans: 1, exp: 'Bước 2–5m giúp nội suy siêu cao và đường cong đứng chính xác từng milimet.' }
        ],
        'bridge:2.3': [
            { q: 'Vì sao khi lấy biên dạng Mố cầu từ file CAD 2D vào Family Editor, kỹ sư bắt buộc phải xóa sạch file CAD trước khi Load Family vào Project?', opts: ['Cho file đẹp hơn', 'Tránh mang hàng trăm Layer, Line Style và dữ liệu rác CAD nhân bản vào toàn bộ dự án gây nặng và lỗi file', 'Revit không cho lưu nếu có CAD', 'Để giảm số lượng gối'], ans: 1, exp: 'Giữ file CAD bên trong Loadable Family là nguồn rác lớn nhất làm suy giảm Model Health.' },
            { q: 'Tại sao nên dựng vát dốc ngang 2% trên đỉnh bệ/xà mũ mố bằng Void Extrusion từ mặt đứng Back trước khi đặt Đá kê gối?', opts: ['Để tiết kiệm bê tông', 'Để nước mưa không đọng quanh gối cầu gây ăn mòn và các đá kê gối bám chính xác bậc cao độ dốc 2%', 'Cho dễ in bản vẽ', 'Không cần thiết'], ans: 1, exp: 'Đỉnh xà mũ/bệ mố bắt buộc vát dốc thoát nước 2% và đá kê gối phải có đáy khớp chính xác mặt vát đó.' }
        ],
        'bridge:2.4': [
            { q: 'Khi dựng Trụ cầu cong 2 phương mượt từ thân trụ lên xà mũ, vì sao lệnh Blend đơn thuần không đáp ứng được?', opts: ['Blend chỉ nối đường thẳng giữa 2 tiết diện phẳng, không tạo được đường cong chuyển tiếp 2 phương mượt', 'Blend không đổ được vật liệu Concrete', 'Blend bị xóa khỏi Revit', 'Blend chỉ dùng cho cửa sổ'], ans: 0, exp: 'Cần dùng Multi-Section Loft (Create Solid Form qua 3+ mặt cắt trong Adaptive/Mass) cho đoạn vuốt cong mượt.' },
            { q: 'Mật độ cốt thép điển hình tại vùng nút giao đỉnh thân trụ – xà mũ có cáp dự ứng lực thường rơi vào khoảng nào?', opts: ['30–50 kg/m³', '200–280 kg/m³ (rất dày, bắt buộc check Clash 3D với ống gen PT & hốc neo)', '10 kg/m³', '900 kg/m³'], ans: 1, exp: 'Vùng xà mũ chịu mô-men và lực cắt cực lớn nên mật độ thép rất cao, dễ xảy ra xung đột nếu không kiểm tra 3D.' }
        ],
        'bridge:2.5': [
            { q: 'Khi bố trí thép đai cho dầm cong trên Revit để tránh lỗi đai bị xiên và bung ra khỏi bề mặt bê tông, kỹ thuật thực chiến đúng là gì?', opts: ['Dùng Maximum Spacing kéo thẳng dọc dầm cong', 'Đặt 1 đai Layout Single đúng Cover rồi dùng Array Radial theo tâm cung tròn (hoặc Free-Form Aligned)', 'Vẽ bằng Detail Line 2D', 'Tắt lớp bảo vệ Cover'], ans: 1, exp: 'Array Radial (hoặc Free-Form Aligned) giữ mọi thanh đai luôn nằm đúng mặt phẳng hướng tâm của cung tròn.' },
            { q: 'Từ Revit 2024 trở đi, tính năng nào cho phép hiển thị tự động hình dạng uốn cốt thép kèm kích thước A, B, C ngay trên bản vẽ và trong Rebar Schedule mà không cần tạo ảnh tay?', opts: ['Detail Line', 'Bending Detail (trong Schedule & trên View)', 'Decal Image', 'Filled Region'], ans: 1, exp: 'Bending Detail sinh động trực tiếp hình học khai triển thanh thép đồng bộ 100% với mô hình 3D.' }
        ],
        'bridge:2.6': [
            { q: 'Loại ống nối ren cơ khí nào được dùng để nối hai thanh thép chủ đường kính lớn mà cả hai thanh đều cố định không thể xoay được (ví dụ cốt thép lắp ghép lồng cọc hoặc nút khung)?', opts: ['Standard Coupler', 'Position Coupler (Ống nối vị trí có ren dài/đai ốc khóa)', 'Ống nhựa PVC', 'Bu-lông thường'], ans: 1, exp: 'Position Coupler cho phép vặn ống nối trượt qua hai đầu thanh cố định mà không cần xoay thanh thép.' },
            { q: 'Khi nối thép chủ cọc khoan nhồi D32 bằng Coupler có khe hở tâm Gap = 4mm, mỗi đầu thanh thép trên bảng cắt BBS cần được điều chỉnh như thế nào?', opts: ['Cộng thêm +100mm', 'Trừ đi -2mm mỗi đầu (thiết lập tự động qua End Treatment / Bar Engagement)', 'Không liên quan', 'Trừ đi -500mm'], ans: 1, exp: 'Khai báo chuẩn Gap_Center trong End Treatment đảm bảo chiều dài cắt thực tế ngoài xưởng khớp tuyệt đối.' }
        ],
        'bridge:2.7': [
            { q: 'Khi dựng Dầm bản rỗng (nhịp 12–24m) có các lỗ rỗng bên trong bằng Void Extrusion, quy tắc khóa kích thước nào giúp đổi chiều dài nhịp 15m → 21m không bị báo lỗi hình học?', opts: ['Không khóa kích thước nào', 'Khóa đối xứng EQ qua tim dầm cho chiều dài L và khóa đầu lỗ rỗng vào Reference Planes cách đầu dầm 1 khoảng cố định', 'Vẽ lỗ rỗng bằng Model Line', 'Đặt Group'], ans: 1, exp: 'Khóa đối xứng EQ và Reference Planes cho vùng đặc đầu dầm đảm bảo Void lỗ rỗng tự co giãn ổn định khi đổi nhịp.' },
            { q: 'Biến Visibility (Yes/No) dạng Instance gắn cho lớp bê tông chèn khe nối dầm bản rỗng giúp ích gì?', opts: ['Đổi mác bê tông', 'Dầm giữa bật đủ 2 bên, dầm biên tắt 1 bên, hoặc tắt cả 2 bên khi xuất bản vẽ chế tạo dầm đúc sẵn', 'Xóa dầm', 'Tính độ vồng'], ans: 1, exp: 'Biến Visibility Instance giúp dùng duy nhất 1 Family cho cả dầm biên, dầm giữa và bản vẽ đúc sẵn.' }
        ],
        'bridge:2.8': [
            { q: 'Vì sao trong dự án cầu đúc hẫng cân bằng nên tách Đốt K0 (trên đỉnh trụ) thành một Family riêng thay vì ép dùng chung Family với chuỗi đốt K1–Kn?', opts: ['Cho nhiều file hơn', 'Đốt K0 có vách ngăn đặc dày, lỗ người chui, bệ kích tạm và hốc neo khác hẳn tiết diện hộp rỗng điển hình của K1–Kn', 'Vì K0 không có bê tông', 'Revit cấm dùng chung'], ans: 1, exp: 'Tách riêng đốt K0 giúp Family đốt K1–Kn cực kỳ gọn nhẹ, dễ flex và rải tự động bằng Dynamo.' },
            { q: 'Trong Adaptive Family đốt dầm hộp biến thiên siêu cao, tham biến góc nghiêng Tilt_Angle = atan(ic/100) được gán vào thuộc tính nào của Hosted Point?', opts: ['Offset', 'Rotation Angle', 'Visible', 'Normalized Curve Parameter'], ans: 1, exp: 'Rotation Angle xoay mặt phẳng làm việc của Profile quanh trục đường dẫn Reference Line đúng bằng góc nghiêng siêu cao.' }
        ],
        'bridge:2.9': [
            { q: 'Tại sao việc dựng 3D Phễu thoát nước mặt cầu kèm ống xả đứng lại rất quan trọng ở bước LOD 350?', opts: ['Để tính tiền nhựa', 'Phát hiện sớm va chạm giữa phễu/ống thoát nước với sườn dầm biên I33 hoặc hộp neo cáp dự ứng lực trước khi đổ bản mặt cầu', 'Để tăng chiều rộng cầu', 'Không cần dựng'], ans: 1, exp: 'Rất nhiều dự án bị đặt phễu thoát nước đâm trúng cánh dầm biên nếu chỉ bố trí trên bản vẽ 2D.' },
            { q: 'Trên hồ sơ Cầu Hố Voi (28 cọc D1000), vì sao ống siêu âm kiểm tra chất lượng bê tông cọc cần lồng dưới dạng Nested Family bật Shared = Yes?', opts: ['Để tự động bóc tổng chiều dài ống thép (5,284m), số cút nối và nắp đậy lên Schedule đối soát với 06.THKL', 'Cho đẹp màu', 'Để đặt được cốt thép vào ống', 'Không cần thiết'], ans: 0, exp: 'Nested Family bật Shared = Yes giúp thống kê chính xác mét dài ống siêu âm D65.1 và D114.3.' }
        ],
        'bridge:2.10': [
            { q: 'Bộ đôi lệnh nào trong Revit cho phép tạo hình chiếu 3D tách lớp lộ lồng cốt thép bên trong khối bê tông Mố/Trụ cầu cực kỳ trực quan trên bản vẽ?', opts: ['Delete + Undo', 'Create Parts → Divide Parts kết hợp Displace Elements (+ Path đường gióng)', 'Mirror + Rotate', 'Array + Trim'], ans: 1, exp: 'Divide Parts cắt mảng bê tông và Displace Elements kéo tách khối bê tông tạo hình chiếu bùng nổ 3D chuyên nghiệp.' },
            { q: 'Khi tạo Khung tên bản vẽ (TitleBlock) chuẩn TCVN trong Revit, thông tin tự động cập nhật theo từng tờ bản vẽ (Sheet Number, Sheet Name, Scale) phải tạo bằng công cụ nào?', opts: ['Text thường', 'Create → Label', 'Detail Line', 'Symbol'], ans: 1, exp: 'Label liên kết trực tiếp với Parameter của Sheet và Project Information, tự động cập nhật đồng loạt.' }
        ],
        'bridge:2.11': [
            { q: 'Nếu muốn khóa đồng bộ khe hở khe co giãn 40mm tại đồng thời cả Mố M1 và Mố M2 trong 1 file dự án (sửa 1 chỗ cả 2 mố tự chạy theo), bạn dùng loại Parameter nào?', opts: ['Family Parameter', 'Global Parameter', 'Project Parameter', 'Keynote'], ans: 1, exp: 'Global Parameter cho phép gán ràng buộc kích thước liên kết nhiều cấu kiện khác nhau trong cùng Project.' },
            { q: 'Điều gì xảy ra nếu 1 kỹ sư tự ý xóa một Shared Parameter trong file .txt rồi tạo lại một biến mới có TÊN GIỐNG HỆT?', opts: ['Không ảnh hưởng gì', 'Biến mới sinh ra mã GUID hoàn toàn khác, khiến toàn bộ Tag và cột Schedule cũ bị mất trắng dữ liệu!', 'File nhẹ đi một nửa', 'Revit tự khôi phục GUID cũ'], ans: 1, exp: 'Revit nhận diện Shared Parameter bằng mã GUID chứ không phải bằng tên hiển thị.' }
        ],
        'bridge:2.12': [
            { q: 'Trong hệ phân loại quốc tế Uniclass 2015 áp dụng theo ISO 19650, nhóm mã Ss_20 và Ss_30 đại diện cho hai phân hệ nào của công trình cầu?', opts: ['Ánh sáng và Cây xanh', 'Ss_20: Kết cấu phần dưới (Cọc, Mố, Trụ) và Ss_30: Kết cấu phần trên (Dầm, Bản mặt cầu)', 'Cửa đi và Cửa sổ', 'Đường ống điều hòa'], ans: 1, exp: 'Uniclass bảng Ss (Systems) mã hóa nhất quán phần dưới (Ss_20) và phần trên (Ss_30) phục vụ lọc BOQ & 4D.' },
            { q: 'Việc gắn mã WBS đợt đổ (WBS_Pour_Sequence) đồng bộ với hồ sơ 05.TCTC giúp kết nối trực tiếp mô hình 3D sang hai chiều BIM nào?', opts: ['Chỉ để in cho đẹp', '4D (Tiến độ thi công Timeliner/Synchro) và 5D (Quản lý khối lượng thanh toán theo từng đợt đổ)', 'Chống sét', 'Thiết kế nội thất'], ans: 1, exp: 'Mã WBS là cầu nối bắt buộc liên kết đối tượng 3D với công tác tiến độ 4D và hạng mục dự toán 5D.' }
        ],
        'bridge:2.13': [
            { q: 'Công thức Calculated Value tính khối lượng thép (kg) chuẩn từ Total Bar Length (m) và Bar Diameter (mm) trong Revit Rebar Schedule là gì?', opts: ['(Total Bar Length / 1 m) * 0.006165 * (Bar Diameter / 1 mm)^2', 'Bar Diameter * 100', 'Total Bar Length * 7850', 'Volume * 2500'], ans: 0, exp: 'Khối lượng 1m thép tròn d(mm) = 0.006165 × d² (kg/m); chia cho 1m và 1mm để khử đơn vị tránh lỗi Inconsistent Units trong Revit!' },
            { q: 'Tại sao KHÔNG ĐƯỢC chia trực tiếp Weight_kg / Volume ngay trong Revit Structural Rebar Schedule để tính hàm lượng thép (kg/m³ bê tông)?', opts: ['Vì Revit không hỗ trợ phép chia', 'Vì trường Volume trong Rebar Schedule là thể tích bản thân thanh thép (khoảng 1/7850 khối lượng thép), KHÔNG phải thể tích khối bê tông Host — phải đối chiếu 2 bảng (Concrete Schedule + Rebar Schedule) theo mã HTC_WBS_PourSeq trên Excel/Power BI hoặc đẩy Host_Volume qua Dynamo/pyRevit', 'Vì Volume chỉ tính theo đơn vị lít', 'Vì thép không có thể tích'], ans: 1, exp: 'Rất nhiều kỹ sư mới mắc lỗi chia trực tiếp cho Volume của Rebar Schedule khiến hàm lượng luôn ra ~7,850 kg/m³! Cần đối chiếu Concrete Volume & Rebar Weight theo cùng mã HTC_WBS_PourSeq.' }
        ],
        'bridge:2.14': [
            { q: 'Vì sao chiều sâu thân Hố ga thoát nước đường đầu cầu bắt buộc phải thiết lập thành Instance Parameter thay vì Type Parameter?', opts: ['Cho dễ đặt tên', 'Mỗi hố ga dọc tuyến có cao độ mặt đường và cao độ đáy cống khác nhau nên chiều sâu từng hố ga thay đổi liên tục', 'Revit không có Type Parameter cho hố ga', 'Để giảm trọng lượng hố ga'], ans: 1, exp: 'Instance Parameter cho phép 1 Type Hố ga duy nhất tự co giãn chiều sâu khớp từng vị trí dọc tuyến thoát nước.' },
            { q: 'Lợi ích trực tiếp nhất của việc đưa mô hình Địa tầng hố khoan 3D vào chung mô hình cầu Revit là gì?', opts: ['Tô màu nền đẹp', 'Kiểm tra trực quan chiều sâu ngàm mũi của 100% cọc khoan nhồi vào tầng đá/sét cứng chịu lực và kiểm soát khối lượng khoan đá', 'Thay thế phần mềm tính kết cấu', 'Tính lưu lượng xe'], ans: 1, exp: 'Đối chiếu 3D mũi cọc – địa tầng giúp phát hiện ngay các cây cọc bị hụt chiều dài ngàm tại khu vực địa chất biến động mạnh.' }
        ]
    };

    // Apply upgrades across all existing courses (v2.5: no hidden DOM marker; bespoke K1/K3/K4 quizzes & shortcuts loaded in upgrades-v25.js)
    COURSES.forEach(course => {
        course.modules.forEach(mod => {
            mod.lessons.forEach(lesson => {
                const key = `${course.id}:${lesson.id}`;
                // 1. Expand thin theories cleanly without DOM marker pollution
                if (THEORY_UPGRADES[key] && !lesson._upgraded) {
                    lesson.theory = (lesson.theory || '') + THEORY_UPGRADES[key];
                    lesson._upgraded = true;
                }
                // 2. Add baseline shortcuts if missing (overridden per-lesson in upgrades-v25.js)
                if (!lesson.shortcuts || !lesson.shortcuts.length) {
                    lesson.shortcuts = SHORTCUTS_MAP[course.id] || ['RP (Ref Plane)', 'DI (Dim)', 'VV (Filters)'];
                }
                // 3. Upgrade bridge legacy single quiz -> 3 progressive quizzes
                if ((!lesson.quizzes || lesson.quizzes.length < 3) && EXTRA_QUIZZES[key]) {
                    const baseQ = lesson.quiz ? [lesson.quiz] : [];
                    lesson.quizzes = [...baseQ, ...EXTRA_QUIZZES[key]].slice(0, 3);
                }
            });
        });
    });

    // 4. Expand 6-Step Detailed Interactive Revit Video Scripts for Additional Bridge Lessons
    window.EXTRA_DETAILED_VIDEO_SCRIPTS = {
        'bridge:2.0': [
            { t: 'Bước 1: Đọc 4 Bản vẽ Gốc Hồ sơ TKKT Cầu Hố Voi', at: 0, menu: '01. TONG QUAN → 1. BTC & 2. TRAC DOC', action: 'Đọc TKKT chuẩn', clicks: ['1. Đọc sơ đồ nhịp 1×33m, B=25m', '2. Tra cao độ Hòn Dấu & mực nước TK', '3. Đối chiếu 06.THKL mốc bê tông/thép'], props: [['Tiêu chuẩn', 'TCVN 11823 / QĐ 258'], ['Hệ tọa độ', 'VN-2000 & Hòn Dấu'], ['Đơn vị bản vẽ', 'mm (CK) & m (Cao độ)']], browser: '01. TONG QUAN', d: 'Bắt đầu mọi dự án cầu bằng việc đọc 4 hồ sơ cốt lõi: Bố trí chung, Bình đồ VN-2000, Trắc dọc Hòn Dấu và Tổng hợp khối lượng 06.THKL.' },
            { t: 'Bước 2: Cấu hình Project Units (mm & m)', at: 15, menu: 'Manage → Project Units (UN)', action: 'Units mm & m', clicks: ['1. Bấm phím tắt UN', '2. Đặt Length = Millimeters (0 dec)', '3. Đặt Spot Elevation = Meters (3 dec)'], props: [['Length', 'Millimeters (0)'], ['Elevation', 'Meters (+0.000)'], ['Slope', 'Percentage (%)']], browser: 'Manage > Settings', d: 'Chuẩn hóa đơn vị đo lường: kích thước chi tiết bằng milimet và cao độ trắc dọc/mực nước bằng mét có 3 chữ số thập phân.' },
            { t: 'Bước 3: Kích hoạt Infrastructure Bridge Categories', at: 30, menu: 'Manage → Object Styles → Filter: Infrastructure', action: 'Bridge Categories', clicks: ['1. Mở Object Styles', '2. Tick Filter List = Infrastructure', '3. Gán nét cắt & màu Bridge Piers/Framing'], props: [['Bridge Piers', 'Cut Weight = 4'], ['Bridge Framing', 'Cut Weight = 4'], ['Rebar', 'Color = Red']], browser: 'Object Styles', d: 'Bật bộ lọc Infrastructure để kích hoạt toàn bộ nhóm danh mục chuyên dụng cho cầu đường từ Revit 2021–2026.' },
            { t: 'Bước 4: Thiết lập 5 Mác Bê tông & View Filters', at: 45, menu: 'Manage → Materials & VV → Filters', action: 'C10 → C50 Filters', clicks: ['1. Tạo vật liệu C10, C25, C30, C35, C50', '2. Tạo View Filter tô màu theo Mác BT', '3. Lưu View Template GA & 3D QA/QC'], props: [['C30 (KCPD)', 'Xanh ngọc'], ['C35 (BMC)', 'Vàng cam'], ['C50 (Dầm I)', 'Chàm Indigo']], browser: 'View Templates', d: 'Phân màu tự động theo mác bê tông giúp kiểm soát tức thì vật liệu của từng hạng mục cầu chỉ bằng 1 cái nhìn trên 3D.' },
            { t: 'Bước 5: Nạp Shared Parameters & Working Schedules', at: 60, menu: 'Manage → Shared Parameters → Schedules', action: 'Shared Params + BOQ', clicks: ['1. Nạp HTC_SharedParameters.txt', '2. Tạo sẵn 4 Schedule Bê tông/Thép/Coupler', '3. Thêm bảng QA/QC lọc ô trống'], props: [['Shared Params', 'Uniclass / WBS / Grade'], ['Schedules', '4 Bảng chuẩn hóa'], ['QA/QC Blank', 'Active ✔']], browser: 'Schedules/Quantities', d: 'Tích hợp sẵn file Shared Parameters duy nhất và các bảng thống kê mẫu để mọi dự án mới đều sẵn sàng xuất BOQ ngay lập tức.' },
            { t: 'Bước 6: Lưu Template .RTE & Cài Đường Dẫn Mặc Định', at: 75, menu: 'File → Save As → Template (.rte)', action: 'Lưu .RTE chuẩn', clicks: ['1. Purge Unused làm sạch file', '2. Save As InfraBIM_Bridge_TCVN.rte', '3. Gắn vào File → Options → File Locations'], props: [['Định dạng', 'Revit Template (.rte)'], ['Dung lượng', '< 12 MB (Siêu nhẹ)'], ['Sẵn sàng', 'Dùng cho mọi dự án ✔']], browser: 'File Locations', d: 'Đóng gói hoàn chỉnh Bridge Template .rte để tái sử dụng cho hàng chục cây cầu sau này, tiết kiệm 2 ngày setup cho mỗi dự án.' }
        ],
        'bridge:2.2B': [
            { t: 'Bước 1: Chuẩn hóa Alignment & Corridor trên Civil 3D', at: 0, menu: 'Civil 3D → Output → Export IMX', action: 'Civil 3D → .IMX', clicks: ['1. Khóa tọa độ VN-2000 trên Civil 3D', '2. Hoàn thiện Alignment, Profile, Superelevation', '3. Xuất gói dữ liệu .IMX'], props: [['Phần mềm', 'Civil 3D 2024–2026'], ['Định dạng', 'Autodesk .IMX'], ['Tọa độ', 'VN-2000 ✔']], browser: 'Civil 3D Output', d: 'Xuất trọn bộ tim tuyến, đường đỏ trắc dọc, siêu cao và bề mặt địa hình từ Civil 3D sang định dạng chuẩn IMX.' },
            { t: 'Bước 2: Tạo Component Road & Add Bridge trên InfraWorks', at: 16, menu: 'InfraWorks → Add Structure → Bridge', action: 'Parametric Bridge', clicks: ['1. Import .IMX tạo Component Road', '2. Add Bridge theo Start/End Station', '3. Nhập số nhịp, loại dầm & góc Skew'], props: [['Loại cầu', 'Precast I / Box / Steel'], ['Số trụ', 'Tự động theo Station'], ['Siêu cao', 'Tự bám 100% ✔']], browser: 'InfraWorks Model', d: 'Dựng nhanh cầu cong tham biến bám sát hoàn toàn siêu cao chuyển tiếp trên InfraWorks chỉ trong vài phút.' },
            { t: 'Bước 3: Tùy biến Tiết diện Việt Nam (Parts Editor)', at: 32, menu: 'Infrastructure Parts Editor / Inventor', action: 'Custom I33 / Super-T', clicks: ['1. Tạo Parametric Part dầm I33 / Trụ T', '2. Nạp vào InfraWorks Style Palette', '3. Cập nhật tiết diện toàn cầu'], props: [['Tiết diện', 'Dầm I33 / Super-T VN'], ['Công cụ', 'Parts Editor'], ['Tái sử dụng', '100% Tham biến']], browser: 'Style Palette', d: 'Thay thế mẫu cầu Mỹ mặc định bằng thư viện dầm và trụ chuẩn thiết kế Việt Nam.' },
            { t: 'Bước 4: Publish Civil Structures sang Revit', at: 48, menu: 'InfraWorks → Publish Civil Structures → Create New', action: 'Publish → Revit', clicks: ['1. Chọn toàn bộ cầu trên InfraWorks', '2. Publish Civil Structures (.IMX)', '3. Lưu lên ACC / Thư mục dự án'], props: [['Định dạng', 'Civil Structures IMX'], ['Mapping', 'Bridge Categories'], ['Liên kết', 'Động 2 chiều']], browser: 'ACC / Local Folder', d: 'Đóng gói mô hình cầu tham biến để chuyển sang môi trường triển khai chi tiết Autodesk Revit.' },
            { t: 'Bước 5: Import Civil Structures vào Bridge Template Revit', at: 64, menu: 'Revit → Add-Ins → Import Civil Structures', action: 'Native Bridge Revit', clicks: ['1. Mở Bridge Template .rte', '2. Add-Ins → Import Civil Structures', '3. Kiểm tra Bridge Categories & Can Host Rebar'], props: [['Categories', 'Native Bridge ✔'], ['Can Host Rebar', 'Enabled ✔'], ['Sai số vị trí', '0.0 mm']], browser: '3D Views > Bridge', d: 'Revit tự sinh toàn bộ Mố, Trụ, Gối, Dầm, Bản mặt cầu dưới dạng Native Family sẵn sàng đặt cốt thép 3D.' },
            { t: 'Bước 6: Thử nghiệm Update Tự Động khi Đổi Đường Đỏ', at: 80, menu: 'Revit → Add-Ins → Update Civil Structures', action: 'Auto-Update 1 Click', clicks: ['1. Đội đường nâng đường đỏ +300mm', '2. Bấm Update trên InfraWorks', '3. Update Civil Structures trên Revit'], props: [['Cập nhật hình', 'Tự động 100%'], ['Cốt thép 3D', 'Tự co giãn theo Host'], ['Tiết kiệm', '70% công chỉnh sửa']], browser: '3D Views > Updated', d: 'Chứng minh ưu thế vượt trội của luồng AEC Collection: đổi thiết kế đường không phải dựng lại cầu từ đầu.' }
        ],
        'bridge:2.3B': [
            { t: 'Bước 1: Đọc Cao độ Đường Đỏ & Mặt cắt ngang Siêu cao', at: 0, menu: '01. TONG QUAN → Trắc dọc & Mặt cắt ngang', action: 'Z_Road ± y·ic', clicks: ['1. Tra Z_Road tim cầu tại M1/T1/T2', '2. Xác định khoảng cách ngang y_i từng dầm', '3. Tính Z_Road_i tại từng vị trí dầm G1..Gn'], props: [['Z_Road CL', '+15.000 m'], ['Siêu cao ic', '+4.0%'], ['Số gối/mố', '16 gối (Hố Voi)']], browser: '01. TONG QUAN', d: 'Tính cao độ mặt đường thiết kế tại đúng tim từng phiến dầm từ tim cầu ra mép biên theo độ dốc ngang/siêu cao.' },
            { t: 'Bước 2: Trừ Chuỗi Lớp Kết Cấu Trên Xuống Đỉnh Đá Kê', at: 16, menu: 'Mini Lab / Excel → Bearing Pedestal Calc', action: 'Chuỗi trừ cao độ', clicks: ['1. Trừ lớp phủ BT nhựa (70–100mm)', '2. Trừ BMC (220mm) + Vát bù Haunch (40mm)', '3. Trừ Dầm + Gối + Vữa SikaGrout (25mm)'], props: [['H_Girder', '1,650 mm (I33)'], ['H_Bearing', '78 mm (Cao su)'], ['h_Grout', '25 mm']], browser: 'Schedules > Pedestals', d: 'Trừ chính xác từng milimet toàn bộ chuỗi lớp vật liệu để ra cao độ đỉnh đá kê gối Z_Pedestal.' },
            { t: 'Bước 3: Kiểm tra Ngưỡng An Toàn H_Pedestal ≥ 150mm', at: 32, menu: 'QA/QC Check → Min Pedestal Height', action: 'Check ≥ 150mm', clicks: ['1. So sánh Z_Pedestal với đỉnh xà mũ dốc 2%', '2. Kiểm tra gối biên thấp nhất ≥ 150mm', '3. Báo hạ cao độ xà mũ nếu bị mỏng'], props: [['H_min chuẩn', '≥ 150 mm'], ['H_max chuẩn', '≤ 600 mm'], ['Lưới thép cục bộ', 'Đủ lớp bảo vệ ✔']], browser: 'Elevations > Pier Cap', d: 'Đảm bảo không có đá kê gối nào quá mỏng gây vỡ nứt bê tông dưới phản lực gối lớn.' },
            { t: 'Bước 4: Bổ sung Bản Thép Vát (Sole Plate) cho Cầu Dốc Dọc', at: 48, menu: 'Family Editor → Bearing_Pedestal.rfa', action: 'Tapered Sole Plate', clicks: ['1. Kiểm tra độ dốc dọc cầu (> 1%)', '2. Lồng bản thép vát giữa đáy dầm & gối', '3. Đảm bảo mặt gối luôn nằm ngang 0°'], props: [['Độ dốc dọc', '2.5% – 4.0%'], ['Mặt gối', 'Nằm ngang 0° ✔'], ['Shared', 'Yes (Lên Schedule)']], browser: 'Families > Bearings', d: 'Ngăn chặn lỗi nén lệch tâm và trượt gối cao su/gối chậu trên các cây cầu có độ dốc dọc lớn.' },
            { t: 'Bước 5: Gán Biến Instance H_Pedestal cho Toàn Bộ Gối', at: 64, menu: 'Properties / Dynamo → SetParameterByName', action: 'Gán H_Pedestal', clicks: ['1. Đặt Nested Family Gối + Đá kê', '2. Gán chiều cao riêng từng vị trí G1..G16', '3. Kiểm tra tiếp xúc khít với đáy dầm I33'], props: [['Binding', 'Instance Parameter'], ['Số lượng', '32 gối (HV) / 42 (SC)'], ['Clash Check', '0 lỗi ✔']], browser: '3D Views > Bearings', d: 'Cập nhật đồng bộ chiều cao tất cả đá kê gối khớp tuyệt đối với đáy dầm và mặt xà mũ vát 2%.' },
            { t: 'Bước 6: Xuất Bearing Elevation Schedule cho Đội Trắc Đạc', at: 80, menu: 'View → Schedules → Bridge Bearings Schedule', action: 'Bảng Trắc Đạc ✔', clicks: ['1. Thêm cột Mark, VN2000_X, VN2000_Y', '2. Thêm cột Z_Top_Pedestal & H_Pedestal', '3. Xuất CSV/Excel giao công trường đổ BT'], props: [['Sai số cho phép', '± 1.0 mm'], ['Định dạng xuất', 'Excel + Sheet A1'], ['Nghiệm thu', 'Đạt chuẩn TKKT ✔']], browser: 'Schedules > Bearings', d: 'Xuất bảng cao độ và tọa độ đỉnh đá kê gối chính xác từng milimet phục vụ đổ bê tông và lắp gối ngoài công trường.' }
        ]
    };
})();
