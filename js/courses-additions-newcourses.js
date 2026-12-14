// InfraBIM Pro Academy v2.0 — Course 5: Dynamo Cầu Đường (10 Lessons) & Course 6: Cầu Đặc Biệt & OpenBIM IFC 4.3 (8 Lessons)
(function injectNewCourses() {
    if (typeof COURSES === 'undefined') return;

    const makeDYN = (name, nodesDesc) => JSON.stringify({
        Uuid: "infrabim-dynamo-template-" + name,
        Name: name,
        Description: "InfraBIM Pro Academy Dynamo Starter Graph — " + nodesDesc,
        Author: "InfraBIM Pro Academy (20+ yrs BIM Bridge Lead)",
        DynamoVersion: "2.19 / Revit 2024-2026",
        Nodes: nodesDesc.split(' -> ').map((n, i) => ({ Step: i + 1, NodeName: n, IsInput: i === 0 }))
    }, null, 2);

    // =========================================================================
    // KHÓA 5: DYNAMO THỰC CHIẾN CHO KỸ SƯ CẦU ĐƯỜNG & HẠ TẦNG (10 BÀI)
    // =========================================================================
    const courseDynamo = {
        id: 'dynamo',
        badge: 'KHÓA 5 · VISUAL AUTOMATION',
        title: 'Dynamo Thực chiến cho Kỹ sư Cầu Đường & Hạ tầng',
        shortTitle: 'Dynamo Cầu Đường',
        level: 'Không cần biết Code → Chuyên gia Dynamo',
        theme: 'purple',
        icon: 'fa-diagram-project',
        desc: 'Cầu nối hoàn hảo trước pyRevit API ({lessonCount} bài): làm chủ lập trình trực quan Dynamo dựng cầu cong 3D từ Civil 3D/Excel, rải cọc/trụ xiên Skew, tính tự động đá kê gối, đốt đầm hộp parabol, địa tầng 3D và đóng gói Dynamo Player.',
        tags: ['Excel/CSV → Tim 3D', 'Rải Trụ & Đá kê gối', 'Dầm hộp Parabol', 'Địa tầng 3D', 'Dynamo Player', 'Python Node'],
        sandboxSub: 'Mô phỏng Dynamo List Lacing & Rải Cầu Cong',
        refSub: '10 Node Dynamo Cầu Đường Cốt lõi',
        reference: [
            { name: 'Data.ImportExcel / Data.ImportCSV', desc: 'Đọc bảng tọa độ tim tuyến (Station, X, Y, Z, ic%) xuất từ Civil 3D.', snippet: 'Data.ImportCSV(filePath) -> List.RestOfItems' },
            { name: 'NurbsCurve.ByPoints', desc: 'Dựng đường tim cầu 3D cong mượt từ danh sách điểm tọa độ Civil 3D.', snippet: 'NurbsCurve.ByPoints(points, degree=3)' },
            { name: 'Curve.CoordinateSystemAtParameter', desc: 'Lấy hệ trục cục bộ (Origin, X-Tiếp tuyến, Y-Pháp tuyến, Z) tại mọi lý trình.', snippet: 'cs = Curve.CoordinateSystemAtParameter(curve, t)' },
            { name: 'AdaptiveComponent.ByPoints', desc: 'Rải hàng loạt đốt dầm hộp / dầm I33 / lan can Adaptive bám đường cong 3D.', snippet: 'AdaptiveComponent.ByPoints(pointPairs@L2, familyType)' },
            { name: 'FamilyInstance.ByPointAndLevel', desc: 'Đặt hàng loạt cọc khoan nhồi, mố, trụ, hố ga theo danh sách tọa độ.', snippet: 'FamilyInstance.ByPointAndLevel(famType, pts, level)' },
            { name: 'FamilyInstance.SetRotation', desc: 'Xoay trụ cầu / gối cầu đúng góc tiếp tuyến tim cầu cộng góc xiên Skew.', snippet: 'FamilyInstance.SetRotation(inst, tangentDeg + skewDeg)' },
            { name: 'Element.SetParameterByName', desc: 'Gán hàng loạt chiều cao đá kê gối H_Pedestal, WBS_Pour, Partition, Uniclass.', snippet: 'Element.SetParameterByName(elems, "H_Pedestal", vals)' },
            { name: 'Geometry.Intersect', desc: 'Tìm giao điểm giữa trục cọc khoan nhồi và bề mặt địa tầng 3D để tính chiều dài cọc.', snippet: 'pts = Geometry.Intersect(pileLines, rockSurface)' },
            { name: 'List Levels (@L1/@L2/@L3) & Lacing', desc: 'Kiểm soát ghép cặp danh sách (Shortest / Longest / Cross Product) không bị nhân bản sai.', snippet: 'Use Levels @L2 + Lacing = Longest' },
            { name: 'Dynamo Player (Is Input / Is Output)', desc: 'Biến đồ thị Dynamo thành công cụ giao diện nút bấm đơn giản cho cả phòng BIM dùng.', snippet: 'Right-click Node -> Is Input (Checked)' }
        ],
        modules: [
            {
                name: 'Module 1: Tư Duy Dynamo, List Management & Nhập Tim Tuyến Civil 3D',
                lessons: [
                    {
                        id: '5.1',
                        title: 'Tư duy Visual Programming, List Levels (@L2), Lacing & Đơn vị Revit trong Dynamo',
                        subtitle: 'Nền tảng sống còn giúp kỹ sư không bao giờ bị lỗi ghép cặp danh sách khi xử lý hàng trăm cọc/dầm: hiểu đúng Lacing (Shortest/Longest/Cross Product), List@Level và Working Range cho tọa độ lớn VN-2000.',
                        manual: 'Nối dây Dynamo theo cảm tính khiến 10 vị trí đặt cọc lại sinh ra 100 cọc chồng lên nhau hoặc cảnh báo Geometry Working Range do nhập tọa độ VN-2000 hàng triệu mét.',
                        pro: 'Làm chủ List.Transpose, List@Level (@L2), đặt Geometry Scaling = Medium (luôn trừ tọa độ gốc VN-2000 trước khi dựng điểm) và đóng gói cụm lệnh gọn sạch bằng Group màu.',
                        svg: 'dynamo_workflow',
                        svgCap: 'Kiến trúc Dynamo Graph chuẩn Cầu Đường: Import → Xử lý List@L2 → Dựng hình Native Revit',
                        shortcuts: ['Manage → Dynamo', 'Ctrl+G (Group Nodes)', 'Run Manual (Tránh treo máy!)'],
                        theory: `<p><strong>1. Tại sao Kỹ sư Cầu Đường phải thành thạo Dynamo trước khi code pyRevit?</strong> Dynamo có sẵn trong Revit (<code>Manage → Visual Programming → Dynamo</code>), cho phép kéo-thả node để dựng cầu cong, tính cao độ đá kê gối và đồng bộ Excel chỉ trong 30 phút mà không cần nhớ cú pháp C#/API phức tạp.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-purple-50/70 border border-purple-200 space-y-2 text-xs">
                            <div class="font-extrabold text-purple-900">4 Quy tắc Vàng chống treo máy &amp; sai hình trong Dynamo Hạ tầng:</div>
                            <ol class="list-decimal pl-4 space-y-1.5 text-slate-700 leading-relaxed">
                                <li><strong>Luôn chuyển chế độ chạy sang <code>Manual</code> (góc dưới trái):</strong> Để <code>Automatic</code> khi nối sai dây sẽ làm Revit tạo hàng nghìn đối tượng lặp và treo ngay lập tức!</li>
                                <li><strong>Bẫy <code>Geometry Working Range</code> với tọa độ VN-2000:</strong> Tuyệt đối KHÔNG chuyển Geometry Scaling sang <em>Extra Large</em> (sẽ làm vỡ độ chính xác hình học Revit!). Cách đúng 20+ năm kinh nghiệm: <strong>trừ đi tọa độ gốc Survey Point <code>(X0, Y0)</code> ngay trong Dynamo</strong> để đưa điểm về gần <code>(0,0)</code>, giữ <code>Geometry Scaling = Medium</code>.</li>
                                <li><strong>Làm chủ 3 chế độ <code>Lacing</code>:</strong> <code>Shortest</code> (cắt theo list ngắn nhất), <code>Longest</code> (lặp phần tử cuối — hay dùng khi gán 1 FamilyType cho 28 tọa độ cọc), <code>Cross Product</code> (tổ hợp tất cả với tất cả — ví dụ rải 5 dầm trên 10 mặt cắt).</li>
                                <li><strong>Phân biệt <code>@L2</code> và <code>@L3</code>:</strong> Với <code>AdaptiveComponent.ByPoints</code> đặt 16 dầm I33 (mỗi dầm cần cặp 2 điểm <code>[StartPt, EndPt]</code>), danh sách đầu vào phải là List bậc 2 <code>[[P1a,P1b], [P2a,P2b]...]</code> và bật <code>Use Levels = @L2</code>.</li>
                            </ol>
                        </div>`,
                        pitfall: 'Lỗi phổ biến số 1 của người học Dynamo hạ tầng: bấm chấp nhận chuyển Geometry Scaling sang Extra Large theo bảng cảnh báo màu vàng của Dynamo khi nhập tọa độ VN-2000 (X=1,223,541m). Hậu quả là toàn bộ các mặt cong Solid và Rebar trong Revit bị răng cưa và sai số hàng centimet!',
                        snippetTitle: 'dynamo_golden_rules_infra.txt',
                        snippet: `// CODE BLOCK CHUẨN QUY ĐỔI TỌA ĐỘ VN-2000 TRONG DYNAMO (GIỮ SCALING = MEDIUM):\nx_local = (x_vn2000 - 1223534.0) * 1000; // Đổi sang mm nếu Project Unit = mm\ny_local = (y_vn2000 - 605910.0)  * 1000;\nz_local = z_hondau * 1000;\npts = Point.ByCoordinates(x_local, y_local, z_local);\n// QUY TẮC: Run Mode = Manual | Geometry Scaling = Medium | Lacing = Longest`,
                        quiz: { q: 'Khi Dynamo hiện cảnh báo vàng vì tọa độ VN-2000 quá lớn (X ≈ 1,223,541m), cách xử lý đúng chuẩn kỹ sư BIM là gì?', opts: ['Chuyển Geometry Scaling sang Extra Large', 'Giữ Geometry Scaling = Medium và trừ đi tọa độ gốc (X0, Y0) của Survey Point trước khi tạo Point', 'Chia tọa độ cho 1000', 'Bỏ qua tọa độ X, Y'], ans: 1, exp: 'Trừ tọa độ gốc Survey Point đưa mô hình về gần (0,0) giúp giữ độ chính xác hình học tuyệt đối ở mức Medium Scaling.' },
                        quizzes: [
                            { q: 'Cách xử lý đúng chuẩn khi Dynamo cảnh báo tọa độ VN-2000 vượt ngưỡng Geometry Working Range là gì?', opts: ['Đổi sang Extra Large', 'Giữ Medium Scaling và trừ tọa độ gốc Survey Point (X0, Y0) về gần (0,0)', 'Tắt cảnh báo', 'Vẽ bằng tay'], ans: 1, exp: 'Giữ Medium Scaling và tịnh tiến về gần gốc tọa độ đảm bảo Solid/Rebar không bị vỡ hình học.' },
                            { q: 'Chế độ chạy (Run Mode) nào bắt buộc chọn khi viết Graph Dynamo đặt hàng trăm cấu kiện cầu vào Revit?', opts: ['Automatic', 'Manual', 'Periodic 100ms', 'Random'], ans: 1, exp: 'Chế độ Manual tránh việc Dynamo tự chạy lại tạo đối tượng rác mỗi khi bạn kéo nối 1 dây.' },
                            { q: 'Để gán 1 loại FamilyType Cọc D1000 cho danh sách 28 điểm tọa độ khác nhau, chế độ Lacing nào phù hợp?', opts: ['Shortest (chỉ đặt được 1 cọc)', 'Longest (lặp lại FamilyType cho cả 28 điểm)', 'None', 'Reverse'], ans: 1, exp: 'Lacing = Longest lặp phần tử của danh sách ngắn (1 FamilyType) khớp đủ với 28 điểm.' }
                        ],
                        qaqc: ['Đã đặt Run Mode = Manual và Geometry Scaling = Medium', 'Đã trừ tọa độ gốc VN-2000 trước khi dựng Point.ByCoordinates', 'Các cụm Node được đặt tên Group rõ ràng (Input / Logic / Output)'],
                        video: [
                            { t: '1. Giao diện Dynamo & Quy tắc Run Manual', d: 'Tổ chức màu Group: Xanh lá (Input), Xanh dương (Logic), Cam (Output Revit).' },
                            { t: '2. Xử lý tọa độ VN-2000 không vỡ Scaling', d: 'Trừ tọa độ gốc Survey Point và quy đổi chính xác m ↔ mm.' },
                            { t: '3. Thực hành List Levels (@L2) & Lacing', d: 'Phân biệt Shortest, Longest, Cross Product trên bài toán rải cọc.' },
                            { t: '4. Debug bằng Watch & Watch 3D', d: 'Kiểm tra cấu trúc List trước khi bấm Run đẩy sang Revit.' }
                        ],
                        yt: [{ t: 'Dynamo List Levels & Lacing Explained Clearly', url: 'https://www.youtube.com/results?search_query=Dynamo+Revit+list+levels+lacing+tutorial', src: 'Dynamo Core' }],
                        inputs: [
                            { name: '01_Dynamo_VN2000_Starter.dyn.json', type: 'Mẫu Graph Dynamo', content: makeDYN('VN2000_Point_Transform', 'Data.ImportCSV -> List.RestOfItems -> CodeBlock_Subtract_Origin -> Point.ByCoordinates -> Watch3D'), mime: 'application/json', bom: false },
                            { name: 'starter_dyn_5_1.txt', type: 'Khung bài làm', content: '# TODO: Nêu cách xử lý tọa độ VN-2000 trong Dynamo (Scaling), Run Mode và phân biệt Lacing Shortest/Longest\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu rõ giữ `Geometry Scaling = Medium` và trừ tọa độ gốc VN-2000.', 'Nêu bắt buộc chọn `Run Mode = Manual`.', 'Phân biệt đúng `Lacing = Longest` (hoặc `@L2`) khi gán dữ liệu vào nhiều điểm.'],
                        starter: `# Nguyên tắc thiết lập Dynamo cho dự án Cầu Đường:\n`,
                        buggy: `Để Run Automatic và chuyển Geometry Scaling sang Extra Large cho tiện.`,
                        perfect: `1. Luôn đặt Run Mode = Manual để tránh tạo đối tượng rác khi nối dây.\n2. Giữ Geometry Scaling = Medium, trừ tọa độ gốc Survey Point VN-2000 (X0, Y0) đưa điểm về gần (0,0) trước khi dựng Point.\n3. Dùng Lacing = Longest (và List@Level @L2) để gán 1 FamilyType cho danh sách nhiều điểm chính xác.`,
                        rubric: [
                            { l: 'Medium Scaling + Trừ tọa độ gốc VN-2000', w: 40, fn: c => /Medium/i.test(c) && /(trừ|gốc|Origin|Survey)/i.test(c), h: 'Giữ Medium Scaling và trừ tọa độ gốc Survey Point' },
                            { l: 'Run Mode = Manual', w: 30, fn: c => /Manual/i.test(c), h: 'Đặt Run Mode = Manual' },
                            { l: 'Lacing Longest / List@Level', w: 30, fn: c => /(Longest|@L2|Lacing)/i.test(c), h: 'Dùng Lacing = Longest hoặc @L2 đúng cấu trúc List' }
                        ]
                    },
                    {
                        id: '5.2',
                        title: 'Đọc Excel/CSV từ Civil 3D dựng Đường Tim Cầu 3D (NurbsCurve) & Hệ Trục Biến Thiên',
                        subtitle: 'Biến file CSV tim tuyến (Station, E, N, Z, Superelevation %) từ Civil 3D thành xương sống 3D chuẩn xác trong Revit kèm hệ trục CoordinateSystem tại từng lý trình cọc/trụ/đốt dầm.',
                        manual: 'Vẽ đường cong tim cầu bằng Spline 2D trong Revit không có cao độ trắc dọc Z và không biết góc xoay siêu cao tại từng mặt cắt.',
                        pro: 'Dùng Data.ImportCSV → Point.ByCoordinates → NurbsCurve.ByPoints → Curve.CoordinateSystemAtSegmentLength tạo trọn bộ hệ trục 3D xoay sẵn theo tiếp tuyến và siêu cao.',
                        svg: 'dynamo_workflow',
                        svgCap: 'Import CSV Civil 3D → NurbsCurve 3D → CoordinateSystem tại mọi lý trình Station',
                        shortcuts: ['Data.ImportCSV', 'NurbsCurve.ByPoints', 'CoordinateSystem.Rotate'],
                        theory: `<p><strong>1. Xương sống của mọi Graph Dynamo Cầu Đường:</strong> Khi có đường cong tim cầu 3D (<code>NurbsCurve</code>) dựng từ bước lý trình <code>2m–5m</code> xuất từ Civil 3D, bạn có thể tính chính xác vị trí và góc tiếp tuyến tại <em>bất kỳ lý trình Station nào</em>.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
                            <div class="font-extrabold text-indigo-900">Chuỗi 5 Node chuẩn dựng Tim cầu 3D &amp; Hệ trục Siêu cao:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><code>File Path → Data.ImportCSV → List.RestOfItems</code> (bỏ dòng tiêu đề cột) → <code>List.Transpose</code> tách thành 5 cột: <code>Station, X, Y, Z, Super_Pct</code>.</li>
                                <li>Trừ gốc tọa độ VN-2000 và chuyển <code>m → mm</code> bằng Code Block → <code>Point.ByCoordinates(x, y, z)</code>.</li>
                                <li><code>NurbsCurve.ByPoints(pts)</code> tạo đường tim tuyến 3D liền mạch (bật <code>ModelCurve.ByCurve</code> nếu muốn hiện trên Revit kiểm tra).</li>
                                <li>Tại danh sách lý trình trụ/đốt dầm <code>target_stations</code>, dùng <code>Curve.CoordinateSystemAtSegmentLength(curve, len)</code> lấy gốc tọa độ và vector tiếp tuyến <code>YAxis/XAxis</code>.</li>
                                <li>Xoay hệ trục quanh trục tiếp tuyến một góc <code>tilt = Math.Atan(Super_Pct / 100)</code> (đơn vị độ trong Dynamo!) bằng <code>CoordinateSystem.Rotate</code> để sẵn sàng đặt tiết diện dầm hoặc đá kê gối!</li>
                            </ol>
                        </div>`,
                        pitfall: 'Lưu ý sự khác biệt cực kỳ quan trọng về đơn vị góc: trong Dynamo, hàm Math.Atan() trả về ĐỘ (Degrees) chứ KHÔNG phải Radian như Python/C#! Đừng nhân thêm 180/PI kẻo cầu bị xoay lật úp 57 lần!',
                        snippetTitle: 'dynamo_civil3d_nurbs_alignment.txt',
                        snippet: `// CODE BLOCK DYNAMO DỰNG TIM CẦU 3D & GÓC XOAY SIÊU CAO:\ndata = List.RestOfItems(csv_rows);\ncols = List.Transpose(data);\nsta  = String.ToNumber(cols[0]);\nx_mm = (String.ToNumber(cols[1]) - x0) * 1000;\ny_mm = (String.ToNumber(cols[2]) - y0) * 1000;\nz_mm = String.ToNumber(cols[3]) * 1000;\nic   = String.ToNumber(cols[4]);\nalign3D = NurbsCurve.ByPoints(Point.ByCoordinates(x_mm, y_mm, z_mm));\ntilt_deg = Math.Atan(ic / 100); // Dynamo Math.Atan trả về ĐỘ (Degrees)!`,
                        quiz: { q: 'Khác với Python (trả về Radian), hàm Math.Atan(ic / 100) trong Dynamo Code Block trả về đơn vị góc nào?', opts: ['Radian', 'Độ (Degrees)', 'Phần trăm (%)', 'Gradian'], ans: 1, exp: 'Các hàm lượng giác trong Dynamo (Math.Sin, Math.Atan...) mặc định dùng Độ (Degrees).' },
                        quizzes: [
                            { q: 'Hàm Math.Atan(ic / 100) trong Dynamo trả về đơn vị góc nào?', opts: ['Radian', 'Độ (Degrees)', 'Mét', 'Milimet'], ans: 1, exp: 'Dynamo dùng Độ (Degrees) cho toàn bộ node lượng giác và xoay CoordinateSystem.' },
                            { q: 'Node nào dùng để bỏ dòng tiêu đề cột (Header Row) và xoay hàng thành cột sau khi đọc file CSV trong Dynamo?', opts: ['List.Delete', 'List.RestOfItems và List.Transpose', 'Geometry.Explode', 'String.Split'], ans: 1, exp: 'List.RestOfItems bỏ hàng đầu tiên, List.Transpose tách bảng thành các danh sách cột X, Y, Z riêng.' },
                            { q: 'Vì sao nên dùng Curve.CoordinateSystemAtSegmentLength thay vì AtParameter (0..1) khi đặt trụ cầu theo lý trình Station?', opts: ['Nhanh hơn', 'Tham số Parameter 0..1 trên NurbsCurve không tuyến tính tuyệt đối theo chiều dài thật, còn SegmentLength đặt chính xác từng milimet lý trình Station', 'AtParameter bị xóa', 'Không có sự khác biệt'], ans: 1, exp: 'Trên đường cong NurbsCurve không đều, SegmentLength đảm bảo khoảng cách dọc tim tuyến đúng chính xác lý trình Civil 3D.' }
                        ],
                        qaqc: ['Đọc sạch file CSV bỏ header và chuyển kiểu String → Number', 'Dựng đúng NurbsCurve 3D khớp 100% điểm kiểm tra Civil 3D', 'Tính đúng góc xoay siêu cao bằng độ (không nhân thừa 180/PI)'],
                        video: [
                            { t: '1. Chuẩn bị file CSV Alignment + Superelevation', d: 'Kiểm tra dấu phân cách thập phân và dòng tiêu đề.' },
                            { t: '2. Dựng NurbsCurve 3D trong Dynamo', d: 'Tách cột bằng List.Transpose và trừ gốc VN-2000.' },
                            { t: '3. Lấy CoordinateSystem theo SegmentLength', d: 'Đảm bảo đúng lý trình trụ cầu từng milimet.' },
                            { t: '4. Xoay hệ trục theo góc siêu cao ic(%)', d: 'Kiểm tra chiều xoay trái/phải trực quan trên Watch 3D.' }
                        ],
                        yt: [{ t: 'Dynamo Bridge Alignment from Civil 3D Excel to Revit', url: 'https://www.youtube.com/results?search_query=Dynamo+Revit+bridge+alignment+Excel+NurbsCurve+CoordinateSystem', src: 'Dynamo Bridge' }],
                        inputs: [
                            { name: '02_Alignment_3D_Civil3D.csv', type: 'CSV Tim cầu cong', content: 'Station_m,X_VN2000,Y_VN2000,Z_HonDau,Super_Pct\n0,1223541.340,605926.814,12.500,-2.0\n15,1223555.120,605920.890,12.875,1.5\n30,1223569.450,605915.200,13.250,4.0\n45,1223584.200,605910.400,13.625,4.0\n', mime: 'text/csv', bom: true },
                            { name: 'starter_dyn_5_2.txt', type: 'Khung bài làm', content: '# TODO: Trình bày chuỗi node Dynamo đọc CSV -> NurbsCurve 3D -> CoordinateSystemAtSegmentLength & góc xoay siêu cao\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu chuỗi `Data.ImportCSV` → `List.RestOfItems` → `List.Transpose`.', 'Nêu `NurbsCurve.ByPoints` và `CoordinateSystemAtSegmentLength` theo lý trình.', 'Nêu công thức `Math.Atan(ic / 100)` (trả về Độ trong Dynamo).'],
                        starter: `# Chuỗi Node Dynamo đọc Tim cầu 3D từ Civil 3D:\n`,
                        buggy: `Dùng Curve.PointAtParameter và nhân Math.Atan(ic/100) với 180/PI trong Dynamo.`,
                        perfect: `1. Đọc CSV: Data.ImportCSV -> List.RestOfItems -> List.Transpose tách Station, X, Y, Z, ic.\n2. Trừ gốc VN-2000, dựng điểm và tạo đường tim 3D bằng NurbsCurve.ByPoints.\n3. Lấy hệ trục đúng lý trình bằng Curve.CoordinateSystemAtSegmentLength và xoay góc siêu cao tilt_deg = Math.Atan(ic / 100) (Dynamo trả về Độ).`,
                        rubric: [
                            { l: 'Đọc CSV + List.RestOfItems + Transpose', w: 35, fn: c => /ImportCSV|ImportExcel/i.test(c) && /Transpose/i.test(c), h: 'Dùng ImportCSV và List.Transpose tách cột dữ liệu' },
                            { l: 'NurbsCurve + CoordinateSystemAtSegmentLength', w: 35, fn: c => /NurbsCurve/i.test(c) && /SegmentLength|CoordinateSystem/i.test(c), h: 'Dựng NurbsCurve và lấy hệ trục theo SegmentLength' },
                            { l: 'Góc siêu cao Math.Atan (Độ)', w: 30, fn: c => /Atan/i.test(c) && /100/i.test(c), h: 'Tính góc xoay siêu cao bằng Math.Atan(ic / 100)' }
                        ]
                    }
                ]
            },
            {
                name: 'Module 2: Tự Động Hóa Phần Dưới, Đá Kê Gối & Kết Cấu Phần Trên',
                lessons: [
                    {
                        id: '5.3',
                        title: 'Rải Tự Động Cọc Khoan Nhồi, Mố, Trụ Cầu dọc Đường Cong 3D & Xoay Góc Xiên (Skew)',
                        subtitle: 'Đặt cùng lúc 28 cọc D1000 Cầu Hố Voi / 20 cọc Cầu Suối Chợ N2 và hệ trụ cầu xoay chính xác theo tiếp tuyến đường cong + góc Skew chỉ trong 1 lần bấm Run.',
                        manual: 'Đặt tay từng cọc theo bảng tọa độ và đo góc xoay thủ công từng trụ dễ nhầm cọc M1-07 với M1-08 và sai góc xiên vài độ.',
                        pro: 'Dùng FamilyInstance.ByPointAndLevel + Vector.AngleAboutAxis + FamilyInstance.SetRotation kết hợp gán ngay Mark/ID từng cọc từ cột đầu tiên của file Excel.',
                        svg: 'dynamo_pier_array',
                        svgCap: 'Dynamo rải Trụ xiên Skew, Cọc khoan nhồi & Gán tự động Mark/Pile_Len',
                        shortcuts: ['FamilyInstance.ByPointAndLevel', 'FamilyInstance.SetRotation', 'Element.SetParameterByName'],
                        theory: `<p><strong>1. Thực chiến ngay trên file tọa độ thật Cầu Hố Voi (28 cọc) &amp; Cầu Suối Chợ N2 (20 cọc):</strong> File <code>TOA DO CAU HO VOI.xlsx</code> chứa sẵn tên cọc (<code>M1-1..M1-17</code>, <code>M2-1..M2-11</code>), tọa độ VN-2000 <code>(X, Y)</code>, cao độ cắt đầu cọc và chiều dài cọc.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
                            <div class="font-extrabold text-teal-900">Quy trình 4 bước rải Cọc &amp; Trụ Xiên tự động:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li>Đọc danh sách <code>(ID, X, Y, Cutoff_Z, Pile_Len, Skew_Deg)</code> từ Excel/CSV, trừ gốc Survey Point và tạo điểm 3D.</li>
                                <li>Đặt hàng loạt cọc bằng <code>FamilyInstance.ByPointAndLevel(famType, pts, baseLevel)</code> (đặt <code>Lacing = Longest</code>).</li>
                                <li>Với Trụ cầu trên đường cong: tính góc tiếp tuyến <code>angle_tan = Vector.AngleAboutAxis(Vector.XAxis(), tangent_vec, Vector.ZAxis())</code> rồi cộng <code>Skew_Deg</code> và truyền vào <code>FamilyInstance.SetRotation(piers, angle_tan + skew)</code>.</li>
                                <li>Gắn dữ liệu ngay lập tức: dùng 3 node <code>Element.SetParameterByName</code> điền <code>Mark = ID</code>, <code>Pile_Length = Pile_Len</code> và <code>WBS_Pour_Sequence</code> để sẵn sàng lên bảng tọa độ định vị!</li>
                            </ol>
                        </div>`,
                        pitfall: 'Lưu ý chiều xoay dương (+) của FamilyInstance.SetRotation trong Revit là ngược chiều kim đồng hồ (Counter-Clockwise) quanh trục Z! Nếu bảng khảo sát ghi góc phương vị Azimuth tính thuận chiều kim đồng hồ từ hướng Bắc (North), phải quy đổi: Rot_Revit = 90 - Azimuth.',
                        snippetTitle: 'dynamo_pile_pier_placement.txt',
                        snippet: `// QUY ĐỔI GÓC PHƯƠNG VỊ (AZIMUTH TỪ HƯỚNG BẮC) SANG GÓC XOAY REVIT:\n// Azimuth: 0° = Bắc (+Y), tăng theo chiều kim đồng hồ\n// Revit SetRotation: 0° = Đông (+X), tăng ngược chiều kim đồng hồ\nrevit_rot_deg = 90.0 - azimuth_deg + skew_deg;\n// Đặt Family & gán thông số:\npiles = FamilyInstance.ByPointAndLevel(pileType, pts, level0);\nElement.SetParameterByName(piles, "Mark", pileIDs);\nElement.SetParameterByName(piles, "Pile_Length", pileLens);`,
                        quiz: { q: 'Khi chuyển góc phương vị Azimuth (đo thuận chiều kim đồng hồ từ hướng Bắc) sang góc xoay của node FamilyInstance.SetRotation (ngược chiều kim đồng hồ từ trục +X), công thức đúng là gì?', opts: ['rot = azimuth', 'rot = 90 - azimuth', 'rot = azimuth * 2', 'rot = azimuth + 180'], ans: 1, exp: 'Góc Azimuth = 0° (Bắc/+Y) tương ứng góc +90° tính ngược chiều kim đồng hồ từ trục +X trong Revit.' },
                        quizzes: [
                            { q: 'Công thức quy đổi góc phương vị trắc đạc Azimuth (0° tại hướng Bắc, thuận chiều kim đồng hồ) sang góc xoay Revit là gì?', opts: ['rot = azimuth', 'rot = 90 - azimuth', 'rot = -azimuth', 'rot = azimuth / 2'], ans: 1, exp: 'Revit đo góc ngược chiều kim đồng hồ từ trục +X (Đông), nên rot = 90 - azimuth.' },
                            { q: 'Để đặt 28 cọc khoan nhồi có chiều dài khác nhau từ 1 Family Cọc duy nhất bằng Dynamo, biến Pile_Length trong Family phải là loại nào?', opts: ['Type Parameter', 'Instance Parameter', 'Global Parameter', 'Text Parameter'], ans: 1, exp: 'Chỉ Instance Parameter mới cho phép Dynamo gán 28 giá trị chiều dài khác nhau cho 28 cây cọc cùng 1 Type.' },
                            { q: 'Node nào dùng để lấy góc giữa vector tiếp tuyến đường cong và trục chuẩn X theo đúng chiều dấu quanh trục Z?', opts: ['Vector.Length', 'Vector.AngleAboutAxis(v1, v2, Vector.ZAxis())', 'Vector.Add', 'Point.DistanceTo'], ans: 1, exp: 'Vector.AngleAboutAxis trả về góc có hướng 0–360° quanh trục Z, tránh lỗi nhầm dấu của AngleWithVector.' }
                        ],
                        qaqc: ['28 cọc / Trụ đặt khớp tọa độ bảng Excel sai số 0.0mm', 'Góc xoay trụ khớp đúng hướng tiếp tuyến + góc Skew', '100% cọc được tự động gán Mark và Pile_Length'],
                        video: [
                            { t: '1. Nạp bảng tọa độ 28 cọc Cầu Hố Voi', d: 'Tách cột ID, X, Y, Z cắt cọc và chiều dài.' },
                            { t: '2. Đặt hàng loạt bằng FamilyInstance.ByPoint', d: 'Kiểm soát Level gốc và offset cao độ cắt đầu cọc.' },
                            { t: '3. Xoay Trụ cầu bằng AngleAboutAxis + Skew', d: 'Chú ý quy đổi Azimuth và chiều xoay ngược kim đồng hồ.' },
                            { t: '4. Gán tự động Mark & WBS_Pour_Sequence', d: 'Kiểm tra nhanh trên bảng Schedule định vị cọc.' }
                        ],
                        yt: [{ t: 'Dynamo Place Bridge Piles & Piers from Excel Coordinates', url: 'https://www.youtube.com/results?search_query=Dynamo+Revit+place+piles+piers+from+excel+coordinates+rotation', src: 'Dynamo Bridge' }],
                        inputs: [
                            { name: '03_Dynamo_PlacePiles_Starter.dyn.json', type: 'Mẫu Graph Dynamo', content: makeDYN('Auto_Place_Piles_And_Piers', 'Data.ImportCSV -> Subtract_VN2000 -> FamilyInstance.ByPointAndLevel -> FamilyInstance.SetRotation -> Element.SetParameterByName'), mime: 'application/json', bom: false },
                            { name: 'starter_dyn_5_3.txt', type: 'Khung bài làm', content: '# TODO: Nêu chuỗi node đặt cọc/trụ từ CSV, công thức đổi góc Azimuth và loại Parameter cho Pile_Length\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu node đặt cấu kiện `FamilyInstance.ByPointAndLevel` và xoay `SetRotation`.', 'Nêu công thức đổi góc phương vị `90 - azimuth` (hoặc `Vector.AngleAboutAxis`).', 'Chỉ rõ `Pile_Length` và `Mark` gán qua `Element.SetParameterByName` ở dạng `Instance`.'],
                        starter: `# Quy trình Dynamo đặt tự động Cọc & Trụ cầu:\n`,
                        buggy: `Đặt Pile_Length là Type Parameter rồi chạy SetParameterByName cho 28 cọc.`,
                        perfect: `1. Đọc CSV tọa độ -> trừ gốc VN-2000 -> đặt hàng loạt bằng FamilyInstance.ByPointAndLevel.\n2. Tính góc xoay bằng Vector.AngleAboutAxis (hoặc 90 - azimuth + skew) và xoay bằng FamilyInstance.SetRotation.\n3. Gán Mark và Pile_Length (dạng Instance Parameter) tự động qua Element.SetParameterByName.`,
                        rubric: [
                            { l: 'Đặt Family & Xoay SetRotation', w: 35, fn: c => /FamilyInstance/i.test(c) && /SetRotation/i.test(c), h: 'Dùng FamilyInstance.ByPointAndLevel và SetRotation' },
                            { l: 'Xử lý góc Azimuth / AngleAboutAxis', w: 35, fn: c => /(AngleAboutAxis|90\s*-\s*azimuth|Skew)/i.test(c), h: 'Quy đổi góc phương vị 90-azimuth hoặc dùng Vector.AngleAboutAxis' },
                            { l: 'Instance Parameter & SetParameterByName', w: 30, fn: c => /SetParameterByName/i.test(c) && /Instance/i.test(c), h: 'Dùng SetParameterByName cho biến Instance' }
                        ]
                    },
                    {
                        id: '5.4',
                        title: 'Tính Toán & Đặt Tự Động Hệ Đá Kê Gối + Gối Cầu Bám Siêu Cao Biến Thiên',
                        subtitle: 'Giải phóng 100% việc tính tay cho cầu có 100–300 gối cầu: Dynamo tự cắt lấy cao độ đường đỏ tại từng tim dầm G1..Gn, trừ chuỗi chiều dày dầm/gối/vữa và gán chiều cao H_Pedestal cho từng đá kê gối.',
                        manual: 'Với cầu cạn dài 1km gồm 200 gối cầu nằm trên đoạn chuyển tiếp siêu cao, tính tay và nhập từng chiều cao H_Pedestal vào Revit mất nguyên 1 tuần và rất dễ gõ nhầm.',
                        pro: 'Dynamo chiếu điểm vị trí gối lên bề mặt mặt đường 3D (hoặc nội suy theo ic%), tính tự động H_Pedestal từng cái, tô màu cảnh báo gối < 150mm và xuất bảng cao độ ra Excel cho trắc đạc.',
                        svg: 'bearing_pedestal',
                        svgCap: 'Dynamo tự động tính H_Pedestal cho hàng trăm gối cầu bám siêu cao chuyển tiếp',
                        shortcuts: ['Geometry.Project', 'Element.SetParameterByName', 'Data.ExportExcel'],
                        theory: `<p><strong>1. Sức mạnh thật sự của Dynamo trên cầu siêu cao chuyển tiếp:</strong> Trên đoạn đường cong chuyển tiếp Clothoid, siêu cao đổi liên tục từ <code>-2%</code> lên <code>+6%</code>. Dùng Dynamo chiếu thẳng từ tâm gối lên bề mặt <code>Road_Surface</code> (nhập từ Civil 3D) hoặc tính công thức theo từng <code>Offset_y</code> giúp tính ra chính xác từng milimet chiều cao 200 đá kê gối trong <strong>3 giây</strong>!</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
                            <div class="font-extrabold text-amber-900">Luồng 4 bước tự động hóa Đá kê gối &amp; Gối cầu:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li>Tạo lưới điểm vị trí gối <code>(Pier_i, Girder_j)</code> bằng cách Offset ngang dọc trục pháp tuyến xà mũ từ tim cầu (<code>Cross Product</code> giữa danh sách Trụ và danh sách khoảng cách dầm <code>[-9m..+9m]</code>).</li>
                                <li>Tính <code>Z_Road(i,j)</code> tại đúng điểm đó, rồi áp công thức Code Block: <code>H_ped = Z_Road - h_AC - h_Deck - h_Haunch - H_Girder - H_Bearing - h_Grout - Z_PierCap</code>.</li>
                                <li>Đặt Family Đá kê + Gối tại từng điểm và dùng <code>Element.SetParameterByName(peds, "H_Pedestal", H_ped)</code>.</li>
                                <li>Thêm nhánh QA/QC: lọc các phần tử có <code>H_ped &lt; 150mm</code> báo cảnh báo đỏ và xuất trọn bảng <code>(Bearing_ID, X, Y, Z_Top_Pedestal, H_Pedestal)</code> ra file Excel giao trắc đạc!</li>
                            </ol>
                        </div>`,
                        pitfall: 'Nhớ tính trừ thêm độ vồng ngược dư (Residual Camber) và độ dày lớp vát bù (Haunch) theo đúng hồ sơ thiết kế; nếu quên đồng bộ tọa độ đáy xà mũ đã cắt vát dốc thoát nước 2%, chiều cao H_Pedestal ở đầu cánh xà mũ sẽ hụt đi 80–120mm!',
                        snippetTitle: 'dynamo_bearing_pedestal_batch.txt',
                        snippet: `// CODE BLOCK DYNAMO TÍNH HÀNG LOẠT 200 ĐÁ KÊ GỐI:\nz_ped = z_road - (h_ac + h_deck + h_haunch + h_girder + h_bearing + h_grout);\nh_ped = z_ped - z_piercap_at_bearing;\nqaqc_flag = h_ped < 150 ? "FAIL_THAP_HON_150MM" : (h_ped > 600 ? "WARN_QUA_CAO" : "OK");\n// Gán trực tiếp vào Family Instance & Xuất Excel trắc đạc!`,
                        quiz: { q: 'Để tự động tạo tọa độ cho 32 gối cầu (2 mố × 16 dầm I33) từ danh sách 2 đường tim mố và 16 khoảng cách Offset ngang, chế độ Lacing nào được dùng?', opts: ['Shortest', 'Cross Product', 'Flatten', 'Reverse'], ans: 1, exp: 'Cross Product tổ hợp 2 mố với 16 khoảng cách dầm tạo ra đúng 2 × 16 = 32 tọa độ gối cầu.' },
                        quizzes: [
                            { q: 'Để tổ hợp 2 tim mố với 16 khoảng cách ngang dầm tạo ra đủ 32 vị trí gối cầu, ta dùng Lacing nào?', opts: ['Shortest', 'Cross Product', 'Longest', 'Unique'], ans: 1, exp: 'Cross Product tạo ma trận 2×16 = 32 điểm đặt gối chính xác.' },
                            { q: 'Biểu thức điều kiện (Ternary Operator) đúng trong Dynamo DesignScript để kiểm tra chiều cao đá kê tối thiểu 150mm là gì?', opts: ['if h_ped < 150 then FAIL', 'h_ped < 150 ? "FAIL" : "OK"', 'check(h_ped, 150)', 'select h_ped'], ans: 1, exp: 'DesignScript trong Dynamo Code Block dùng cú pháp điều kiện: condition ? valueIfTrue : valueIfFalse.' },
                            { q: 'Đầu ra quan trọng nhất của Graph Dynamo Đá kê gối gửi ra công trường ngoài mô hình 3D là gì?', opts: ['File nhạc MP3', 'Bảng Excel tọa độ VN-2000 (X, Y) và cao độ đỉnh đá kê Z_Top_Pedestal cho đội trắc đạc thi công', 'Ảnh nền desktop', 'File nén ZIP'], ans: 1, exp: 'Đội thi công ngoài hiện trường cần bảng tọa độ X, Y và cao độ đỉnh đá kê chính xác đến mm để đổ bê tông đá kê.' }
                        ],
                        qaqc: ['Tự động sinh đủ 100% vị trí gối theo số nhịp × số dầm', 'Công thức trừ đủ các lớp kết cấu và kiểm soát H_ped ≥ 150mm', 'Xuất thành công file Excel bảng cao độ đá kê gối cho trắc đạc'],
                        video: [
                            { t: '1. Tạo lưới tọa độ gối bằng Cross Product', d: 'Tổ hợp tim mố/trụ với khoảng cách tim dầm.' },
                            { t: '2. Tính H_Pedestal tự động trên siêu cao chuyển tiếp', d: 'Viết Code Block trừ chuỗi chiều dày và kiểm tra ngưỡng 150mm.' },
                            { t: '3. Gán biến Instance H_Pedestal vào Family', d: 'Cập nhật tức thì 32–200 đá kê gối chỉ với 1 lần Run.' },
                            { t: '4. Xuất bảng Excel bàn giao Trắc đạc', d: 'Dùng Data.ExportExcel tạo bảng X, Y, Z_Top_Pedestal.' }
                        ],
                        yt: [{ t: 'Dynamo Automated Bridge Bearing Pedestals in Revit', url: 'https://www.youtube.com/results?search_query=Dynamo+Revit+bridge+bearing+pedestal+elevation+automation', src: 'Dynamo Bridge' }],
                        inputs: [
                            { name: '04_Dynamo_Pedestals_Starter.dyn.json', type: 'Mẫu Graph Dynamo', content: makeDYN('Auto_Bearing_Pedestals', 'CrossProduct_Grid -> Calc_Z_Pedestal_CodeBlock -> FamilyInstance.ByPoint -> Element.SetParameterByName -> Data.ExportExcel'), mime: 'application/json', bom: false },
                            { name: 'starter_dyn_5_4.txt', type: 'Khung bài làm', content: '# TODO: Viết DesignScript tính h_ped, kiểm tra ngưỡng <150mm và xuất bảng Excel trắc đạc\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Dùng `Cross Product` tạo lưới tọa độ gối.', 'Viết biểu thức DesignScript tính `h_ped` và kiểm tra điều kiện `< 150 ? ... : ...`.', 'Nêu bước gán `SetParameterByName` và xuất `Data.ExportExcel`.'],
                        starter: `# Dynamo Code Block tự động hóa Đá kê gối:\n`,
                        buggy: `Nhập tay chiều cao 200 đá kê gối từng cái một trong Properties.`,
                        perfect: `1. Dùng Lacing = Cross Product tổ hợp tim mố/trụ và khoảng cách dầm tạo lưới tọa độ gối.\n2. Code Block DesignScript: h_ped = z_road - h_ac - h_deck - h_haunch - h_girder - h_bearing - h_grout - z_piercap; flag = h_ped < 150 ? "FAIL" : "OK";\n3. Gán H_Pedestal bằng Element.SetParameterByName và xuất tọa độ X, Y, Z_ped ra Excel qua Data.ExportExcel.`,
                        rubric: [
                            { l: 'Cross Product tạo lưới điểm gối', w: 30, fn: c => /Cross\s*Product/i.test(c), h: 'Dùng Cross Product tổ hợp vị trí trụ và tim dầm' },
                            { l: 'Công thức DesignScript & kiểm tra < 150', w: 40, fn: c => /150/.test(c) && /(\?|if)/i.test(c), h: 'Kiểm tra điều kiện h_ped < 150 ? ... : ...' },
                            { l: 'SetParameterByName & ExportExcel', w: 30, fn: c => /SetParameterByName/i.test(c) && /ExportExcel/i.test(c), h: 'Gán H_Pedestal và xuất Excel cho trắc đạc' }
                        ]
                    },
                    {
                        id: '5.5',
                        title: 'Rải Chuỗi Đốt Dầm Hộp Đúc Hẫng & Dầm Super-T bằng Adaptive Component tự Nội suy Parabol',
                        subtitle: 'Tự động hóa phần khó nhất của cầu vượt sông lớn: Dynamo chia chuỗi đốt K1–Kn dọc đường cong 3D, nội suy chiều cao parabol h(x) + góc siêu cao đầu/cuối mỗi đốt và rải mượt mà 100% bằng AdaptiveComponent.ByPoints.',
                        manual: 'Đặt tay 40 đốt dầm hộp đúc hẫng, gõ tay 80 giá trị H_Start/H_End và 80 góc Tilt_Start/Tilt_End rất dễ sai lệch khe nối làm hở bậc giữa đốt K5 và K6.',
                        pro: 'Dùng List.DropItems tạo cặp điểm nối tiếp [[P0,P1], [P1,P2]...] đảm bảo khe nối kín khít 0.000mm, tự gán H_Start/H_End theo công thức parabol và Tilt_Start/Tilt_End theo siêu cao.',
                        svg: 'dynamo_pier_array',
                        svgCap: 'Dynamo rải chuỗi đốt Dầm Hộp Parabol liền mạch [[P0,P1], [P1,P2]...] không hở khe',
                        shortcuts: ['List.DropItems', 'List.Transpose', 'AdaptiveComponent.ByPoints'],
                        theory: `<p><strong>1. Bí quyết "cặp điểm nối tiếp" chống hở khe nối đốt dầm:</strong> Nếu bạn có danh sách <code>N+1</code> điểm chia đốt <code>[P0, P1, P2, ..., Pn]</code> dọc đường tim 3D, cách tạo danh sách cặp điểm <code>[[P0,P1], [P1,P2], ..., [Pn-1,Pn]]</code> trong Dynamo chỉ tốn đúng 3 node:</p>
                        <ol class="list-decimal pl-5 space-y-1 text-xs mt-2">
                            <li><code>starts = List.DropItems(pts, -1)</code> (bỏ điểm cuối cùng → <code>[P0..Pn-1]</code>).</li>
                            <li><code>ends = List.DropItems(pts, 1)</code> (bỏ điểm đầu tiên → <code>[P1..Pn]</code>).</li>
                            <li><code>pairs = List.Transpose([starts, ends])</code> → đưa vào <code>AdaptiveComponent.ByPoints(pairs, boxGirderType)</code>!</li>
                        </ol>
                        <p class="mt-2">Tương tự, tính mảng chiều cao parabol <code>h_arr = H_mid + (H_pier - H_mid) * Math.Pow(x_from_mid / L_half, 2)</code> rồi tách <code>h_starts = DropItems(h_arr, -1)</code> và <code>h_ends = DropItems(h_arr, 1)</code> gán vào từng đốt bằng <code>Element.SetParameterByName</code> → Đốt sau luôn có <code>H_Start</code> trùng khít tuyệt đối với <code>H_End</code> của đốt trước!</p>`,
                        pitfall: 'Nếu thứ tự 2 điểm Adaptive trong Family bị đảo ngược (Point 1 ở cuối, Point 2 ở đầu) so với hướng tăng lý trình, mặt cắt đốt dầm hộp sẽ bị xoay ngược góc siêu cao sang phía đối diện! Luôn kiểm tra hướng mũi tên vector tiếp tuyến từ P0 → Pn.',
                        snippetTitle: 'dynamo_cantilever_pairs_parabola.txt',
                        snippet: `// TẠO CẶP ĐIỂM LIỀN MẠCH KHÔNG HỞ KHE CHO CHUỖI ĐỐT ĐÚC HẪNG:\nstarts = List.DropItems(pts, -1);\nends   = List.DropItems(pts, 1);\npairs  = List.Transpose([starts, ends]);\n// NỘI SUY PARABOL H(x) ĐẦU & CUỐI MỖI ĐỐT:\nh_all   = H_mid + (H_pier - H_mid) * Math.Pow(x_mid / L_half, 2);\nh_start = List.DropItems(h_all, -1);\nh_end   = List.DropItems(h_all, 1);\n// ĐẶT ADAPTIVE & GÁN THAM BIẾN:\nsegments = AdaptiveComponent.ByPoints(pairs, famType);\nElement.SetParameterByName(segments, "H_Start", h_start);\nElement.SetParameterByName(segments, "H_End", h_end);`,
                        quiz: { q: 'Từ danh sách 11 điểm chia đốt [P0..P10] dọc cầu, cặp lệnh Dynamo nào tạo ra chính xác 10 cặp điểm nối tiếp [[P0,P1], [P1,P2],...,[P9,P10]]?', opts: ['List.Reverse', 'List.DropItems(pts,-1) và List.DropItems(pts,1) rồi List.Transpose', 'List.Flatten', 'List.UniqueItems'], ans: 1, exp: 'Bỏ phần tử cuối làm điểm đầu, bỏ phần tử đầu làm điểm cuối rồi Transpose ghép cặp đảm bảo đốt sau nối kín khít đốt trước.' },
                        quizzes: [
                            { q: 'Kỹ thuật nào trong Dynamo tạo ra danh sách cặp điểm nối tiếp [[P0,P1], [P1,P2]...] từ danh sách điểm [P0..Pn]?', opts: ['List.Shuffle', 'List.DropItems(pts,-1) + List.DropItems(pts,1) + List.Transpose', 'List.Clear', 'List.Count'], ans: 1, exp: 'Cặp DropItems(-1) và DropItems(1) ghép qua Transpose là mẫu thiết kế kinh điển của Dynamo cho cầu đúc hẫng và lan can.' },
                            { q: 'Để đảm bảo mặt tiếp giáp giữa đốt K3 và K4 không bị bậc thang chiều cao đáy dầm, điều kiện gì phải thỏa mãn?', opts: ['H_Start(K4) == H_End(K3) và Tilt_Start(K4) == Tilt_End(K3)', 'Mọi đốt cao bằng nhau', 'Để hở 50mm', 'Xoay ngẫu nhiên'], ans: 0, exp: 'Chiều cao và góc nghiêng đầu đốt sau phải bằng đúng chiều cao và góc nghiêng cuối đốt trước.' },
                            { q: 'Hàm lũy thừa bậc 2 trong Dynamo DesignScript dùng để viết công thức parabol h(x) là gì?', opts: ['Math.Sqrt', 'Math.Pow(x / L, 2)', 'Math.Log', 'Math.Abs'], ans: 1, exp: 'Math.Pow(base, exponent) tính chính xác lũy thừa bậc 2 cho đường cong parabol đáy dầm hộp.' }
                        ],
                        qaqc: ['Chuỗi đốt K1–Kn nối kín khít 0.0mm tại mọi mặt cắt tiếp giáp', 'Chiều cao đáy dầm bám đúng quy luật parabol bậc 2', 'Mặt bản nắp dầm xoay mượt theo bảng siêu cao biến thiên'],
                        video: [
                            { t: '1. Chia lý trình các đốt K1–Kn dọc đường cong 3D', d: 'Lấy danh sách tọa độ điểm nối tiếp trên NurbsCurve.' },
                            { t: '2. Kỹ thuật DropItems(-1)/(1) + Transpose', d: 'Tạo cặp điểm đầu–cuối liền mạch cho AdaptiveComponent.ByPoints.' },
                            { t: '3. Tự động gán H_Start/H_End & Tilt_Start/Tilt_End', d: 'Nội suy Parabol và góc siêu cao cho từng đốt.' },
                            { t: '4. Kiểm tra 3D & Đánh mã SEG_ID hàng loạt', d: 'Hoàn thiện cầu đúc hẫng 3 nhịp trong 10 giây.' }
                        ],
                        yt: [{ t: 'Dynamo Revit Adaptive Box Girder Bridge Balanced Cantilever', url: 'https://www.youtube.com/results?search_query=Dynamo+Revit+adaptive+box+girder+bridge+parabolic', src: 'Dynamo Bridge' }],
                        inputs: [
                            { name: '05_Dynamo_CantileverBox_Starter.dyn.json', type: 'Mẫu Graph Dynamo', content: makeDYN('Cantilever_Box_Girder_Parabola', 'Alignment_Pts -> DropItems_Pairs -> AdaptiveComponent.ByPoints -> Parabola_CodeBlock -> SetParameterByName'), mime: 'application/json', bom: false },
                            { name: 'starter_dyn_5_5.txt', type: 'Khung bài làm', content: '# TODO: Viết DesignScript tạo cặp điểm nối tiếp [[P0,P1]...] và công thức Parabol Math.Pow cho chuỗi đốt dầm hộp\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Dùng `List.DropItems` (`-1` và `1`) + `List.Transpose` tạo cặp điểm liền mạch.', 'Dùng `AdaptiveComponent.ByPoints` đặt chuỗi đốt dầm.', 'Tính `H_Start` / `H_End` bằng công thức parabol `Math.Pow(..., 2)` và gán qua `SetParameterByName`.'],
                        starter: `# Dynamo DesignScript rải chuỗi đốt Dầm Hộp Đúc Hẫng:\n`,
                        buggy: `Dùng List.Chop(pts, 2) làm bị bỏ sót 1 khoảng trống giữa các cặp điểm.`,
                        perfect: `starts = List.DropItems(pts, -1);\nends = List.DropItems(pts, 1);\npairs = List.Transpose([starts, ends]);\nh_all = H_mid + (H_pier - H_mid) * Math.Pow(x / L, 2);\nsegments = AdaptiveComponent.ByPoints(pairs, famType);\nElement.SetParameterByName(segments, "H_Start", List.DropItems(h_all, -1));\nElement.SetParameterByName(segments, "H_End", List.DropItems(h_all, 1));`,
                        rubric: [
                            { l: 'List.DropItems(-1 & 1) + Transpose', w: 40, fn: c => /DropItems/i.test(c) && /Transpose/i.test(c), h: 'Dùng DropItems(-1), DropItems(1) và Transpose tạo cặp nối tiếp' },
                            { l: 'AdaptiveComponent.ByPoints', w: 30, fn: c => /AdaptiveComponent\.ByPoints/i.test(c), h: 'Đặt chuỗi đốt bằng AdaptiveComponent.ByPoints' },
                            { l: 'Parabol Math.Pow & SetParameterByName', w: 30, fn: c => /Pow|\^2/i.test(c) && /SetParameterByName/i.test(c), h: 'Tính parabol bậc 2 và gán H_Start/H_End' }
                        ]
                    }
                ]
            },
            {
                name: 'Module 3: Địa Chất 3D, Hạ Tầng Phụ Trợ & Đồng Bộ WBS / BOQ',
                lessons: [
                    {
                        id: '5.6',
                        title: 'Dựng Địa Tầng 3D từ Excel Hố Khoan & Tự Động Tính Chiều Dài Ngàm Mũi Cọc Khoan Nhồi',
                        subtitle: 'Chấm dứt cảnh tra mặt cắt địa chất bằng tay: Dynamo đọc bảng hố khoan (HK1–HK6), dựng bề mặt các lớp đất/đá 3D, tìm giao điểm với từng tim cọc khoan nhồi và tự tính chiều dài cọc ngàm đủ 3D vào tầng chịu lực.',
                        manual: 'Tra từng hố khoan PDF rồi nội suy tay chiều dài cho 28–100 cọc khoan nhồi trên cầu dài — dễ nhầm lớp sét yếu với đá phong hóa và lệch khối lượng khoan đá.',
                        pro: 'Dùng NurbsSurface.ByPoints / Toposolid.ByPoints dựng các lớp địa chất 3D, chạy Geometry.Intersect giữa tim cọc và mặt tầng đá để tự động tính Pile_Len = Z_cutoff - Z_rock + 3*D.',
                        svg: 'dynamo_geology_wbs',
                        svgCap: 'Dynamo dựng Địa tầng 3D từ Hố khoan & Tự tính chiều dài ngàm cọc (Geometry.Intersect)',
                        shortcuts: ['Toposolid.ByPoints (Revit 2024+)', 'Geometry.Intersect', 'Solid.ByLoft'],
                        theory: `<p><strong>1. Giá trị kinh tế cực lớn của Mô hình Địa chất 3D (BIM Geotechnical):</strong> Trên dự án cầu vượt sông, đơn giá khoan vào đá cứng cao gấp 3–4 lần khoan vào đất sét. Dynamo dựng trực tiếp các bề mặt địa tầng từ Excel hố khoan giúp kiểm soát tức thì <strong>chiều dài khoan đất vs chiều dài khoan đá</strong> của từng cây cọc!</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-2 text-xs">
                            <div class="font-extrabold text-emerald-900">Quy trình 4 bước Dynamo Địa tầng &amp; Ngàm mũi cọc:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li>Đọc file Excel bảng khảo sát hố khoan gồm <code>(Borehole_ID, X, Y, Z_Top_L1, Z_Top_L2, Z_Top_Rock)</code>.</li>
                                <li>Tạo từng lớp bề mặt địa tầng bằng <code>Toposolid.ByPointsAndLevel</code> (Revit 2024–2026) hoặc <code>DirectShape.ByGeometry</code> từ khối Solid giữa 2 bề mặt địa tầng, gắn vật liệu phân màu từng lớp đất/đá.</li>
                                <li>Tạo tia thẳng đứng (<code>Line.ByStartPointDirectionLength</code> hướng <code>-Z</code>) từ tâm cắt đầu cọc của 28 cây cọc, chạy <code>Geometry.Intersect(pile_lines, rock_surface)</code> lấy chính xác cao độ gặp đá <code>Z_rock(i)</code> của từng cọc.</li>
                                <li>Tính tự động <code>Pile_Len = (Z_cutoff - Z_rock) + 3 * Pile_Dia</code> (ngàm mũi cọc tối thiểu 3D vào tầng chịu lực) rồi ghi thẳng vào <code>Pile_Length</code> và <code>Rock_Socket_Len</code> để bóc tách dự toán khoan đất/khoan đá!</li>
                            </ol>
                        </div>`,
                        pitfall: 'Khi số lượng hố khoan ít (chỉ 2–3 hố khoan cho 1 cầu), bề mặt nội suy NurbsSurface có thể bị cong võng quá mức ở rìa ngoài hố khoan. Luôn dùng lưới tam giác Delaunay (Toposolid / Mesh) cho địa chất để tránh ngoại suy phi thực tế!',
                        snippetTitle: 'dynamo_geology_pile_socket.txt',
                        snippet: `// TỰ ĐỘNG TÍNH CHIỀU DÀI CỌC & ĐOẠN NGÀM ĐÁ TỪ ĐỊA TẦNG 3D:\npile_rays = Line.ByStartPointDirectionLength(pile_top_pts, Vector.ByCoordinates(0,0,-1), 80000);\nhit_pts   = Geometry.Intersect(pile_rays, rock_top_surface);\nz_rock    = hit_pts.Z;\nrock_socket = 3.0 * pile_dia_mm; // Ngàm tối thiểu 3D vào tầng chịu lực\npile_total_len = (z_cutoff - z_rock) + rock_socket;\nElement.SetParameterByName(piles, "Pile_Length", pile_total_len);`,
                        quiz: { q: 'Node Dynamo nào dùng để tìm chính xác cao độ gặp tầng đá chịu lực của 28 cây cọc khoan nhồi khi đã có bề mặt địa tầng 3D?', opts: ['Geometry.Translate', 'Geometry.Intersect(pile_rays, rock_surface)', 'Color.ByARGB', 'String.Length'], ans: 1, exp: 'Geometry.Intersect cắt tia tim cọc thẳng đứng với bề mặt tầng đá trả về đúng điểm giao (X, Y, Z_rock).' },
                        quizzes: [
                            { q: 'Node nào tìm chính xác điểm giao giữa tia trục cọc khoan nhồi và bề mặt tầng đá chịu lực 3D?', opts: ['Geometry.Scale', 'Geometry.Intersect', 'List.Sort', 'View.Duplicate'], ans: 1, exp: 'Geometry.Intersect trả về tọa độ 3D điểm chạm tầng đá cho từng cây cọc.' },
                            { q: 'Vì sao dùng lưới tam giác Toposolid/Mesh cho địa tầng thường an toàn hơn NurbsSurface bậc cao khi chỉ có 3–4 hố khoan?', opts: ['Nhẹ màu hơn', 'Tránh hiện tượng bề mặt nội suy cong võng phi thực tế ở vùng biên ngoài hố khoan', 'NurbsSurface không có trục Z', 'Bắt buộc theo TCVN'], ans: 1, exp: 'Lưới tam giác tuyến tính nội suy sát thực tế địa chất giữa các hố khoan mà không bị vọt quá đà.' },
                            { q: 'Tách riêng tham biến chiều dài khoan đất và chiều dài ngàm đá (Rock_Socket_Len) trong Revit mang lại lợi ích trực tiếp gì?', opts: ['Tăng FPS card đồ họa', 'Bóc tách chính xác đơn giá dự toán khoan đất và khoan đá (chênh nhau 3–4 lần) cho từng cọc', 'Giảm đường kính cọc', 'Không có lợi ích'], ans: 1, exp: 'Thanh toán thi công cọc khoan nhồi tách riêng hạng mục khoan qua đất và khoan vào đá.' }
                        ],
                        qaqc: ['Dựng đủ các lớp địa tầng 3D đúng cao độ hố khoan khảo sát', '100% cọc tính được cao độ gặp đá Z_rock và chiều dài ngàm mũi >= 3D', 'Xuất được bảng Schedule tách riêng chiều dài khoan đất & khoan đá'],
                        video: [
                            { t: '1. Nhập bảng hố khoan địa chất Excel', d: 'Tổ chức dữ liệu cao độ các lớp đất, sét, đá theo VN-2000.' },
                            { t: '2. Dựng Địa tầng 3D bằng Toposolid / Solid', d: 'Phân màu trực quan từng lớp địa chất trên mặt cắt dọc cầu.' },
                            { t: '3. Chiếu tia tìm giao điểm Geometry.Intersect', d: 'Tính tự động chiều dài toàn bộ 28 cọc theo tầng chịu lực.' },
                            { t: '4. Xuất Schedule tách khoan đất vs khoan đá', d: 'Đối soát khối lượng khoan thực tế phục vụ thanh toán.' }
                        ],
                        yt: [{ t: 'Dynamo Borehole Geotechnical 3D Layers & Pile Length Revit', url: 'https://www.youtube.com/results?search_query=Dynamo+Revit+geotechnical+borehole+soil+layers+pile+length', src: 'Geotech BIM' }],
                        inputs: [
                            { name: '06_Boreholes_Geology_5_6.csv', type: 'CSV Hố khoan', content: 'HK_ID,X_VN2000,Y_VN2000,Z_Ground,Z_Clay,Z_Rock\nHK1,1223535,605930,10.2,4.5,-18.5\nHK2,1223558,605918,9.8,3.8,-20.2\nHK3,1223580,605908,10.5,4.1,-17.8\n', mime: 'text/csv', bom: true },
                            { name: 'starter_dyn_5_6.txt', type: 'Khung bài làm', content: '# TODO: Trình bày luồng Dynamo dựng địa tầng 3D và tính chiều dài cọc bằng Geometry.Intersect\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu bước dựng bề mặt địa tầng 3D (`Toposolid` / `Surface`) từ Excel hố khoan.', 'Dùng `Geometry.Intersect` giữa tia trục cọc và mặt tầng đá lấy `Z_rock`.', 'Tính `Pile_Length` gồm đoạn ngàm mũi chịu lực (`>= 3D`) và ghi vào Revit bằng `SetParameterByName`.'],
                        starter: `# Quy trình Dynamo Địa chất 3D & Tính chiều dài cọc:\n`,
                        buggy: `Cho tất cả 28 cọc dài đều nhau 30m không cần quan tâm cao độ tầng đá thay đổi.`,
                        perfect: `1. Đọc bảng Excel hố khoan dựng các lớp địa tầng 3D (Toposolid/Mesh).\n2. Tạo tia thẳng đứng từ đầu mỗi cọc dùng Geometry.Intersect với bề mặt tầng chịu lực lấy cao độ Z_rock.\n3. Tính Pile_Length = (Z_cutoff - Z_rock) + 3*D và ghi vào Revit bằng Element.SetParameterByName để tách khối lượng khoan đất/đá.`,
                        rubric: [
                            { l: 'Dựng địa tầng 3D từ Excel hố khoan', w: 30, fn: c => /(Toposolid|địa tầng|Surface|hố khoan)/i.test(c), h: 'Dựng bề mặt địa tầng 3D từ dữ liệu hố khoan' },
                            { l: 'Geometry.Intersect tìm Z_rock', w: 40, fn: c => /Geometry\.Intersect|Intersect/i.test(c), h: 'Dùng Geometry.Intersect cắt tia cọc với tầng đá' },
                            { l: 'Tính ngàm mũi & SetParameterByName', w: 30, fn: c => /(3\s*\*|3D|ngàm)/i.test(c) && /SetParameterByName/i.test(c), h: 'Cộng chiều dài ngàm mũi và gán vào Pile_Length' }
                        ]
                    },
                    {
                        id: '5.7',
                        title: 'Rải Tự Động Lan Can, Gờ Chắn Bánh, Cột Đèn & Tường Hộ Lan bám Đường Cong & Địa Hình',
                        subtitle: 'Hoàn thiện nhanh toàn bộ hạng mục An toàn giao thông (ATGT) và phụ kiện mặt cầu dài hàng kilomet: rải cột đèn @30m, trụ lan can @2.0m, khe co giãn và hộ lan tôn sóng bám mượt trắc dọc 3D.',
                        manual: 'Đặt từng trụ lan can thép và cột đèn chiếu sáng theo bước 2m trên cây cầu cong dài 600m (600 vị trí!) mất 2 ngày công và dễ bị lệch mép gờ lan can.',
                        pro: 'Dùng Curve.PointsAtEqualSegmentLength dọc theo cạnh mép bản mặt cầu 3D (`Select Edge`), tự động rải 600 trụ lan can + cột đèn vuông góc tiếp tuyến và cắt khe co giãn tự động.',
                        svg: 'dynamo_pier_array',
                        svgCap: 'Dynamo Select Edge mép mặt cầu → PointsAtEqualSegmentLength → Rải Lan can & Cột đèn',
                        shortcuts: ['Select Edge', 'Curve.PointsAtEqualSegmentLength', 'FamilyInstance.ByPoint'],
                        theory: `<p><strong>1. Kỹ thuật <code>Select Edge</code> siêu tốc cho phụ kiện chạy dọc cầu:</strong> Không cần nhập lại tọa độ! Bạn chỉ cần bấm chọn trực tiếp cạnh mép 3D của Bản mặt cầu hoặc Gờ lan can bằng node <code>Select Edge</code> (hoặc gom cạnh bằng <code>PolyCurve.ByJoinedCurves</code>).</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
                            <div class="font-extrabold text-teal-900">Chuỗi 4 bước rải 600 trụ Lan can &amp; Cột đèn cầu trong 15 giây:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li>Chọn chuỗi cạnh mép gờ lan can trái/phải → nối thành 1 đường cong liên tục bằng <code>PolyCurve.ByJoinedCurves</code>.</li>
                                <li>Chia điểm theo đúng bước thiết kế (Trụ lan can <code>@2000mm</code>, Cột đèn <code>@30000mm</code>, Biển báo) bằng <code>Curve.PointsAtSegmentLengthFromPoint</code>.</li>
                                <li>Tính góc tiếp tuyến tại từng điểm để trụ lan can luôn quay vuông góc mép cầu nhưng <strong>cột đèn luôn dựng thẳng đứng theo phương trọng lực Z</strong> (không nghiêng theo siêu cao!).</li>
                                <li>Gắn mã lý trình <code>Station_Km</code> cho từng cột đèn/trụ lan can phục vụ quản lý vận hành bảo trì (AIM / Asset Management).</li>
                            </ol>
                        </div>`,
                        pitfall: 'Rất nhiều kỹ sư để Family Cột đèn chiếu sáng đặt theo Face-Based trên mặt gờ lan can có siêu cao 6% — kết quả là toàn bộ hàng cột đèn bị nghiêng 3.4° ra ngoài rất buồn cười! Luôn bật Always Vertical = Checked cho Family Cột đèn và Trụ lan can.',
                        snippetTitle: 'dynamo_railing_lights_array.txt',
                        snippet: `// RẢI TRỤ LAN CAN @2.0M & CỘT ĐÈN @30M DỌC MÉP MẶT CẦU 3D:\nedge_curve = PolyCurve.ByJoinedCurves(selected_edges);\nlen_total  = edge_curve.Length;\nsteps      = 1000..len_total..2000; // Bước 2000mm (mm)\npts        = Curve.PointAtSegmentLength(edge_curve, steps);\ntangents   = Curve.TangentAtParameter(edge_curve, Curve.ParameterAtSegmentLength(edge_curve, steps));\n// CHÚ Ý: Family Cột đèn & Trụ lan can bắt buộc bật Always Vertical = Yes!`,
                        quiz: { q: 'Để cột đèn chiếu sáng đặt trên gờ lan can cầu có siêu cao 6% luôn thẳng đứng theo phương trọng lực thay vì nghiêng theo mặt cầu, thiết lập nào bắt buộc bật trong Family Cột đèn?', opts: ['Shared = No', 'Always Vertical = Checked (Yes)', 'Can Host Rebar', 'Work Plane-Based = Off'], ans: 1, exp: 'Always Vertical ép cột đèn luôn hướng thẳng theo trục Z trọng lực bất kể độ dốc dọc hay siêu cao của gờ lan can.' },
                        quizzes: [
                            { q: 'Thuộc tính Family nào đảm bảo Cột đèn chiếu sáng trên cầu có siêu cao 6% luôn đứng thẳng theo phương trọng lực?', opts: ['Room Bounding', 'Always Vertical = Yes', 'Can Host Rebar', 'Cut with Voids'], ans: 1, exp: 'Always Vertical giữ cột đèn và trụ lan can đứng thẳng theo trục Z toàn cục.' },
                            { q: 'Để rải trụ lan can cách đều đúng 2,000mm dọc theo nhiều cạnh mép bản mặt cầu rời nhau, node đầu tiên cần dùng là gì?', opts: ['PolyCurve.ByJoinedCurves', 'List.Reverse', 'Solid.Union', 'Color.Brightness'], ans: 0, exp: 'PolyCurve.ByJoinedCurves nối liền các đoạn cạnh rời thành 1 đường dẫn liên tục để chia bước đều không bị nhảy khoảng cách tại mối nối nhịp.' },
                            { q: 'Cú pháp Range trong Dynamo Code Block để tạo chuỗi lý trình từ 1,000mm đến L bước 2,000mm là gì?', opts: ['range(1000, L, 2000)', '1000..L..2000', 'for(1000 to L)', '1000:2000:L'], ans: 1, exp: 'Cú pháp start..end..step (vd 1000..L..2000) là cách viết chuỗi bước đều ngắn gọn nhất trong Dynamo DesignScript.' }
                        ],
                        qaqc: ['Nối liền cạnh mép bằng PolyCurve trước khi chia bước @2m/@30m', 'Family Cột đèn & Trụ lan can đã bật Always Vertical = Yes', 'Mọi trụ lan can/cột đèn xoay đúng góc tiếp tuyến và không đụng khe co giãn'],
                        video: [
                            { t: '1. Select Edge & PolyCurve.ByJoinedCurves', d: 'Lấy đường dẫn 3D trực tiếp từ mép bản mặt cầu Revit.' },
                            { t: '2. Chia bước 2m/30m bằng DesignScript Range', d: 'Tự động tránh khu vực khe co giãn hai đầu mố.' },
                            { t: '3. Rải Trụ lan can & Cột đèn Always Vertical', d: 'Kiểm tra độ thẳng đứng và góc xoay tiếp tuyến.' },
                            { t: '4. Gắn mã tài sản Asset_ID theo lý trình Km', d: 'Sẵn sàng bàn giao vận hành chiếu sáng & ATGT.' }
                        ],
                        yt: [{ t: 'Dynamo Place Bridge Barriers & Light Poles Along Curve', url: 'https://www.youtube.com/results?search_query=Dynamo+Revit+place+elements+along+3D+curve+tangent+rotation', src: 'Dynamo Infra' }],
                        inputs: [
                            { name: '07_Dynamo_Railing_Lights.dyn.json', type: 'Mẫu Graph Dynamo', content: makeDYN('Array_Railing_And_Lights', 'SelectEdges -> PolyCurve.ByJoinedCurves -> Curve.PointAtSegmentLength -> FamilyInstance.ByPoint -> SetRotation'), mime: 'application/json', bom: false },
                            { name: 'starter_dyn_5_7.txt', type: 'Khung bài làm', content: '# TODO: Nêu chuỗi node rải lan can @2m/cột đèn @30m dọc cạnh cầu và thiết lập Always Vertical\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Dùng `PolyCurve.ByJoinedCurves` nối cạnh mép cầu và chia điểm theo bước (`1000..L..2000`).', 'Nêu bắt buộc bật `Always Vertical = Yes` cho Family Cột đèn/Trụ lan can.', 'Nêu việc xoay theo tiếp tuyến đường cong và kiểm tra tránh khe co giãn.'],
                        starter: `# Quy trình Dynamo rải phụ kiện ATGT dọc cầu:\n`,
                        buggy: `Đặt cột đèn bằng Face-Based không bật Always Vertical khiến cột nghiêng theo siêu cao.`,
                        perfect: `1. Chọn các cạnh mép mặt cầu, nối liền bằng PolyCurve.ByJoinedCurves và chia điểm bằng 1000..L..2000 (PointAtSegmentLength).\n2. Đảm bảo Family Cột đèn & Trụ lan can bật Always Vertical = Yes để luôn thẳng đứng theo phương trọng lực.\n3. Xoay theo góc tiếp tuyến đường cong, tránh vùng khe co giãn và gán mã lý trình Asset_ID.`,
                        rubric: [
                            { l: 'PolyCurve + Chia bước theo chiều dài', w: 35, fn: c => /PolyCurve/i.test(c) && /(SegmentLength|\.\.)/i.test(c), h: 'Dùng PolyCurve.ByJoinedCurves và chia bước chiều dài đều' },
                            { l: 'Always Vertical = Yes cho Cột đèn', w: 35, fn: c => /Always\s*Vertical/i.test(c), h: 'Bắt buộc bật Always Vertical cho Cột đèn/Trụ lan can' },
                            { l: 'Xoay tiếp tuyến & Tránh khe co giãn', w: 30, fn: c => /(tiếp tuyến|Tangent)/i.test(c) && /(khe co giãn|Asset|lý trình)/i.test(c), h: 'Xoay đúng tiếp tuyến và tránh khe co giãn' }
                        ]
                    },
                    {
                        id: '5.8',
                        title: 'Tự Động Gán Mã WBS, Rebar Partition, Uniclass 2015 & Đồng Bộ BOQ 2 Chiều với Excel',
                        subtitle: 'Chấm dứt gõ tay hàng nghìn ô dữ liệu tham biến: dùng Dynamo tự phân loại hàng nghìn cấu kiện theo tọa độ/Category, điền mã WBS đợt đổ, Partition cốt thép và xuất/nhập bảng Excel BOQ 2 chiều sạch 0% ô trống.',
                        manual: 'Click chọn từng cấu kiện và gõ tay WBS_Pour_Sequence, Uniclass_Ss_Code cho 3,000 đối tượng mất 3 ngày và sai chính tả lung tung làm vỡ nhóm bảng Schedule.',
                        pro: 'Chạy 1 Graph Dynamo ánh xạ từ bảng chuẩn Mapping Excel (Category + FamilyName → Uniclass + WBS) gán tự động cho 100% mô hình trong 4 giây và báo cáo tức thì các đối tượng bị thiếu dữ liệu.',
                        svg: 'revit_excel_sync',
                        svgCap: 'Dynamo Đồng bộ 2 chiều Revit ↔ Excel: Gán hàng loạt WBS, Partition & Uniclass 2015',
                        shortcuts: ['All Elements of Category', 'Dictionary.ByKeysValues', 'Data.ExportExcel'],
                        theory: `<p><strong>1. Tại sao <code>Dictionary.ByKeysValues</code> là vũ khí bí mật của BIM Coordinator?</strong> Thay vì dùng 20 lệnh <code>if</code> lồng nhau rối rắm, bạn chỉ cần 1 bảng từ điển (Dictionary) nạp từ file Excel chuẩn công ty: Key = <code>Tên Category/Family</code> → Value = <code>Mã Uniclass 2015</code>.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
                            <div class="font-extrabold text-indigo-900">Quy trình Đồng bộ 2 chiều Revit ↔ Excel chuẩn ISO 19650:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>Chiều Xuất (Revit → Excel):</strong> Lấy toàn bộ cấu kiện cầu → trích <code>Element.UniqueId</code> (khóa định danh không bao giờ đổi khi Sync Central!), <code>Category</code>, <code>FamilyType</code>, <code>Volume</code>, <code>WBS_Pour_Sequence</code> → xuất ra Excel bằng <code>Data.OpenXMLExportExcel</code> (không cần cài Excel trên máy!).</li>
                                <li><strong>Điền &amp; Kiểm tra trên Excel:</strong> Kỹ sư dự toán (QS) và Kế hoạch (4D) bổ sung mã tiến độ <code>WBS_Pour</code>, mã định mức <code>BOQ_Item</code> ngay trên bảng Excel.</li>
                                <li><strong>Chiều Nhập (Excel → Revit):</strong> Đọc lại file Excel, tìm đúng đối tượng trong Revit qua <code>Element.ByUniqueId</code> (hoặc ElementId) và ghi ngược hàng loạt bằng <code>Element.SetParameterByName</code>!</li>
                                <li><strong>Tự động truyền Partition cho Rebar:</strong> Đọc thuộc tính <code>WBS_Pour</code> của Host bê tông (<code>Rebar.GetHostElement</code>) và gán thẳng vào thuộc tính <code>Partition</code> của toàn bộ thanh thép nằm bên trong!</li>
                            </ol>
                        </div>`,
                        pitfall: 'Tuyệt đối dùng Element.UniqueId (GUID) thay vì ElementId (số nguyên) làm khóa đồng bộ trên dự án Worksharing nhiều người làm việc! ElementId có thể bị Revit cấp lại khi Sync Central hoặc gộp mô hình, còn UniqueId thì bất biến suốt vòng đời dự án.',
                        snippetTitle: 'dynamo_wbs_dictionary_sync.txt',
                        snippet: `// DÙNG DICTIONARY ÁNH XẠ TỰ ĐỘNG UNICLASS 2015 TRONG DYNAMO:\nkeys   = ["Bridge Abutments", "Bridge Piers", "Bridge Framing", "Bridge Decks"];\nvals   = ["Ss_20_20", "Ss_20_30", "Ss_30_10", "Ss_30_12"];\ndict   = Dictionary.ByKeysValues(keys, vals);\ncats   = Element.GetCategory(elems).Name;\ncodes  = Dictionary.ValueAtKey(dict, cats);\nElement.SetParameterByName(elems, "Uniclass_Ss_Code", codes);\n// CHÚ Ý: Dùng Data.OpenXMLExportExcel (không lỗi COM Excel) & khóa bằng Element.UniqueId!`,
                        quiz: { q: 'Trên mô hình Revit Worksharing có nhiều kỹ sư cùng Sync Central, khóa định danh nào an toàn nhất để đồng bộ 2 chiều dữ liệu với Excel?', opts: ['Tên vật liệu', 'Element.UniqueId (GUID bất biến)', 'Số thứ tự hàng trong Excel', 'Chiều dài cấu kiện'], ans: 1, exp: 'UniqueId là mã GUID bất biến suốt vòng đời đối tượng, không bị thay đổi khi Sync Central như ElementId.' },
                        quizzes: [
                            { q: 'Khóa định danh nào an toàn nhất để đồng bộ 2 chiều Revit ↔ Excel trên dự án Worksharing?', opts: ['Thứ tự dòng Excel', 'Element.UniqueId (GUID)', 'Tên Family', 'Thể tích bê tông'], ans: 1, exp: 'UniqueId không thay đổi khi nhiều người cùng Sync to Central.' },
                            { q: 'Ưu điểm của node Data.OpenXMLExportExcel so với node Data.ExportExcel cũ là gì?', opts: ['Đẹp hơn', 'Chạy trực tiếp không cần cài Microsoft Excel trên máy và không bị lỗi treo tiến trình COM', 'Xuất được file PDF', 'Chạy chậm hơn'], ans: 1, exp: 'OpenXML đọc/ghi thẳng định dạng .xlsx nên siêu nhanh và không bao giờ dính lỗi COM Excel.' },
                            { q: 'Node Dictionary.ByKeysValues giúp ích gì khi gán hàng loạt mã Uniclass 2015 cho 3,000 cấu kiện?', opts: ['Dịch tiếng Anh', 'Tra cứu ánh xạ siêu nhanh từ Category/Type sang mã Uniclass thay cho hàng chục câu lệnh if lồng nhau', 'Xóa cấu kiện trùng', 'Tạo bảng vẽ'], ans: 1, exp: 'Dictionary ánh xạ Key → Value tức thì, dễ bảo trì và có thể đọc trực tiếp từ bảng chuẩn Excel.' }
                        ],
                        qaqc: ['Dùng Element.UniqueId làm khóa đồng bộ 2 chiều Revit ↔ Excel', 'Dùng Data.OpenXMLExportExcel và Dictionary.ByKeysValues gán Uniclass/WBS', 'Tự động đồng bộ Partition của Rebar theo WBS_Pour của Host bê tông'],
                        video: [
                            { t: '1. Xuất bảng kiểm soát bằng OpenXMLExportExcel', d: 'Trích xuất UniqueId, Category, Volume và WBS ra Excel.' },
                            { t: '2. Tra cứu ánh xạ bằng Dictionary.ByKeysValues', d: 'Gán tự động 100% mã Uniclass 2015 cho toàn bộ cầu.' },
                            { t: '3. Đồng bộ ngược Excel → Revit bằng UniqueId', d: 'Cập nhật lịch đổ bê tông từ kỹ sư QS/4D vào mô hình.' },
                            { t: '4. Tự động đẩy WBS Host sang Rebar Partition', d: 'Đảm bảo bảng BBS cốt thép nhóm khớp từng đợt đổ.' }
                        ],
                        yt: [{ t: 'Dynamo Revit Excel Bidirectional Sync OpenXML & Dictionary', url: 'https://www.youtube.com/results?search_query=Dynamo+Revit+Excel+OpenXML+UniqueId+Dictionary+parameters', src: 'Dynamo Data' }],
                        inputs: [
                            { name: '08_Uniclass_Mapping_Dict_5_8.csv', type: 'CSV Từ điển Uniclass', content: 'Category,Uniclass_Ss_Code,Default_Grade\nBridge Abutments,Ss_20_20,C30\nBridge Piers,Ss_20_30,C30\nBridge Framing,Ss_30_10,C50\nBridge Decks,Ss_30_12,C35\n', mime: 'text/csv', bom: true },
                            { name: 'starter_dyn_5_8.txt', type: 'Khung bài làm', content: '# TODO: Nêu quy trình đồng bộ 2 chiều Revit-Excel dùng UniqueId, OpenXML và Dictionary.ByKeysValues\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu dùng `Element.UniqueId` làm khóa đồng bộ thay vì chỉ dùng số thứ tự.', 'Nêu dùng `Data.OpenXMLExportExcel` (hoặc OpenXML) và `Dictionary.ByKeysValues`.', 'Nêu cách đồng bộ `WBS_Pour` từ Host sang `Partition` của Rebar.'],
                        starter: `# Quy trình Dynamo đồng bộ dữ liệu WBS & Uniclass 2 chiều:\n`,
                        buggy: `Xuất dữ liệu không lưu UniqueId rồi gõ tay 20 hàm if để gán mã Uniclass.`,
                        perfect: `1. Xuất cấu kiện kèm khóa bất biến Element.UniqueId bằng Data.OpenXMLExportExcel.\n2. Dùng Dictionary.ByKeysValues ánh xạ tự động Category/Family sang mã Uniclass_Ss_Code và ghi ngược WBS từ Excel vào Revit qua SetParameterByName.\n3. Đọc WBS_Pour từ Host bê tông gán sang Partition của cốt thép để đồng bộ BBS.`,
                        rubric: [
                            { l: 'Khóa bất biến Element.UniqueId', w: 35, fn: c => /UniqueId/i.test(c), h: 'Bắt buộc dùng Element.UniqueId khi đồng bộ 2 chiều' },
                            { l: 'OpenXML & Dictionary.ByKeysValues', w: 35, fn: c => /OpenXML/i.test(c) && /Dictionary/i.test(c), h: 'Dùng OpenXML và Dictionary.ByKeysValues' },
                            { l: 'Đồng bộ Host WBS → Rebar Partition', w: 30, fn: c => /Partition/i.test(c) && /(WBS|Host)/i.test(c), h: 'Đẩy WBS từ Host bê tông sang Partition cốt thép' }
                        ]
                    }
                ]
            },
            {
                name: 'Module 4: Đóng Gói Dynamo Player & Cầu Nối Python Node sang pyRevit',
                lessons: [
                    {
                        id: '5.9',
                        title: 'Tự Động Tạo Mặt Cắt Cầu, Đánh Số Cọc Theo Tọa Độ & Đóng Gói Dynamo Player cho Cả Team',
                        subtitle: 'Biến đồ thị Dynamo phức tạp thành giao diện nút bấm siêu đơn giản qua Dynamo Player: mọi kỹ sư trong công ty chỉ cần chọn file Excel, bấm Play là tự đánh số cọc từ Trái→Phải, Dưới→Trên và cắt mặt cắt trụ xiên.',
                        manual: 'Chỉ có 1 người viết Dynamo biết mở đồ thị 80 node ra chạy; các kỹ sư khác mở lên kéo nhầm 1 sợi dây làm hỏng cả script.',
                        pro: 'Đánh dấu sạch các node Is Input / Is Output, viết mô tả rõ ràng từng ô nhập, lưu vào thư mục chung CDE để cả đội chạy qua Dynamo Player an toàn 100%.',
                        svg: 'dynamo_geology_wbs',
                        svgCap: 'Đóng gói Graph Dynamo → Dynamo Player (Is Input / Is Output) cho toàn đội BIM',
                        shortcuts: ['Manage → Dynamo Player', 'Right-Click → Is Input / Is Output', 'List.SortByKey'],
                        theory: `<p><strong>1. Tiêu chuẩn đóng gói Dynamo Player chuyên nghiệp:</strong> Một Graph Dynamo tốt phải có thể giao cho kỹ sư <em>chưa từng học Dynamo</em> chạy thành công ngay lần đầu tiên thông qua <strong>Dynamo Player</strong>.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-purple-50/70 border border-purple-200 space-y-2 text-xs">
                            <div class="font-extrabold text-purple-900">4 Bước chuẩn hóa Graph cho Dynamo Player &amp; Đánh số Cọc tự động:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>Sắp xếp tọa độ đánh số Cọc/Trụ có trật tự (<code>List.SortByKey</code>):</strong> Làm tròn tọa độ Y theo hàng (<code>Math.Round(y / 500) * 500</code>) rồi sắp xếp ghép khóa <code>key = y_row * 100000 + x</code> → cọc tự đánh số gọn gàng từ trái sang phải, hàng trên xuống hàng dưới (<code>M1-01 → M1-17</code>).</li>
                                <li><strong>Gắn cờ <code>Is Input</code> rõ ràng:</strong> Chuột phải chỉ tick <code>Is Input</code> cho đúng 3–4 ô người dùng cần chọn (vd: <em>1. Chọn file CSV tọa độ</em>, <em>2. Chọn Family Cọc</em>, <em>3. Nhập tiền tố Mark vd "M1-"</em>) và đặt tên có số thứ tự <code>01_</code>, <code>02_</code>.</li>
                                <li><strong>Gắn <code>Watch</code> node làm <code>Is Output</code>:</strong> Hiển thị ngay bảng kết quả sau khi chạy (vd: <em>"Đã đánh số thành công 28 cọc &amp; tạo 6 mặt cắt trụ!"</em>) để người dùng yên tâm.</li>
                                <li><strong>Quản lý Package &amp; Thư mục tập trung:</strong> Hạn chế tối đa cài Package ngoài (ưu tiên Node gốc + Python Node) để khi chia sẻ thư mục lên server công ty, máy nào bấm Play cũng chạy mượt không báo lỗi <em>Unresolved Node</em>!</li>
                            </ol>
                        </div>`,
                        pitfall: 'Sai lầm phổ biến nhất khi chia sẻ file .dyn cho đồng nghiệp: dùng quá nhiều Package bên thứ 3 (Clockwork, Archi-lab, GeniusLoci khác phiên bản) khiến máy đồng nghiệp mở lên báo đỏ rực "Missing Custom Nodes" không chạy được!',
                        snippetTitle: 'dynamo_player_sort_piles.txt',
                        snippet: `// SẮP XẾP ĐÁNH SỐ CỌC TỪ TRÁI SANG PHẢI, HÀNG TRÊN XUỐNG DƯỚI:\ny_round = Math.Round(pts.Y / 500) * 500; // Gom nhóm cùng hàng sai số 500mm\nsort_key = -y_round * 1000000 + pts.X;    // Y giảm dần (Trên->Dưới), X tăng dần (Trái->Phải)\nsorted_piles = List.SortByKey(piles, sort_key)["sorted list"];\n// Đặt tên Is Input: "01. Chọn Tiền tố Mark (vd M1-)" | Is Output: Watch("Tổng số cọc đã xử lý")`,
                        quiz: { q: 'Để một node nhập liệu (như File Path hoặc String tiền tố) xuất hiện thành ô nhập trên giao diện Dynamo Player, ta phải làm gì?', opts: ['Đổi màu đỏ cho node', 'Chuột phải vào node và tick chọn "Is Input"', 'Nhân đôi node', 'Xóa dây nối'], ans: 1, exp: 'Dynamo Player chỉ hiển thị những node được gắn thuộc tính Is Input (ô nhập) và Is Output (kết quả trả về).' },
                        quizzes: [
                            { q: 'Để ô chọn file Excel xuất hiện trên giao diện Dynamo Player, ta cần bật thuộc tính nào trên node File Path?', opts: ['Freeze', 'Is Input', 'Lacing Cross Product', 'Preview Off'], ans: 1, exp: 'Tick Is Input giúp Dynamo Player tự động sinh giao diện chọn file cho người dùng cuối.' },
                            { q: 'Vì sao khi đóng gói công cụ Dynamo chia sẻ cho 30 kỹ sư trong công ty, nên ưu tiên Node gốc (Out-of-the-Box) hoặc Python Node thay vì quá nhiều Package ngoài?', opts: ['Đẹp hơn', 'Tránh lỗi Missing Custom Nodes / xung đột phiên bản Package trên máy đồng nghiệp', 'Nhẹ hơn 1KB', 'Dynamo Player cấm Package'], ans: 1, exp: 'Hạn chế phụ thuộc Package ngoài giúp triển khai Dynamo Player ổn định trên mọi máy tính trong công ty.' },
                            { q: 'Khi đánh số cọc khoan nhồi tự động bằng List.SortByKey, vì sao nên làm tròn tọa độ Y theo bước 500mm trước khi sắp xếp?', opts: ['Cho dễ đọc', 'Tránh tình trạng 2 cọc cùng hàng lệch nhau 2mm bị đảo lộn thứ tự đánh số từ trái sang phải', 'Revit yêu cầu chẵn 500', 'Giảm số lượng cọc'], ans: 1, exp: 'Làm tròn Y theo nhóm hàng giúp sắp xếp thứ tự hàng ngang ổn định ngay cả khi cọc lệch nhẹ vài milimet.' }
                        ],
                        qaqc: ['Đã tick Is Input có đánh số thứ tự 01_, 02_ và Watch node Is Output', 'Hạn chế tối đa Package ngoài — kiểm thử chạy mượt trên Dynamo Player', 'Đánh số cọc đúng trật tự hàng/cột trên dự án Cầu Hố Voi'],
                        video: [
                            { t: '1. Thuật toán sắp xếp cọc List.SortByKey', d: 'Làm tròn nhóm hàng Y và đánh số chuẩn M1-01 → M1-17.' },
                            { t: '2. Gắn Is Input / Is Output chuẩn UX', d: 'Đặt tên rõ ràng để kỹ sư không biết Dynamo vẫn bấm chạy được.' },
                            { t: '3. Chạy thực tế trên Dynamo Player', d: 'Kiểm tra tốc độ xử lý và thông báo kết quả trả về.' },
                            { t: '4. Quy tắc chia sẻ thư mục Graph trên Server/CDE', d: 'Quản lý phiên bản và tránh lỗi thiếu Package.' }
                        ],
                        yt: [{ t: 'Dynamo Player Best Practices Is Input & Sorting Elements', url: 'https://www.youtube.com/results?search_query=Dynamo+Player+Revit+Is+Input+Output+SortByKey+numbering', src: 'Dynamo Player' }],
                        inputs: [
                            { name: '09_DynamoPlayer_AutoNumberPiles.dyn.json', type: 'Mẫu Dynamo Player', content: makeDYN('Player_AutoNumber_Piles', '01_Input_Prefix -> AllElementsOfCategory -> SortByKey_XY -> SetParameter_Mark -> Watch_IsOutput'), mime: 'application/json', bom: false },
                            { name: 'starter_dyn_5_9.txt', type: 'Khung bài làm', content: '# TODO: Nêu quy trình chuẩn hóa Graph lên Dynamo Player (Is Input/Output, tránh lỗi Package) và cách SortByKey đánh số cọc\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu cấu hình `Is Input` và `Is Output` cho `Dynamo Player`.', 'Giải thích thuật toán `List.SortByKey` (làm tròn hàng Y + sắp xếp X) đánh số cọc.', 'Nêu nguyên tắc hạn chế `Package` ngoài để tránh lỗi Missing Nodes khi chia sẻ toàn đội.'],
                        starter: `# Chuẩn hóa Graph lên Dynamo Player cho đội BIM:\n`,
                        buggy: `Cài 12 Package ngoài và không tick Is Input, bắt đồng nghiệp tự mở 100 node ra sửa.`,
                        perfect: `1. Sắp xếp cọc bằng List.SortByKey (làm tròn Y theo nhóm hàng để đánh số mượt từ trái sang phải).\n2. Tick Is Input (đánh số 01_, 02_) cho ô nhập và Watch Is Output cho kết quả trả về trên Dynamo Player.\n3. Ưu tiên Node gốc và Python Node (hạn chế Package ngoài) để tránh lỗi Missing Custom Nodes trên máy đồng nghiệp.`,
                        rubric: [
                            { l: 'Is Input / Is Output cho Dynamo Player', w: 35, fn: c => /Is\s*Input/i.test(c) && /Is\s*Output/i.test(c), h: 'Gắn cờ Is Input và Is Output cho Dynamo Player' },
                            { l: 'SortByKey sắp xếp tọa độ cọc', w: 35, fn: c => /SortByKey/i.test(c), h: 'Dùng List.SortByKey sắp xếp theo hàng Y và cột X' },
                            { l: 'Hạn chế Package ngoài tránh Missing Nodes', w: 30, fn: c => /Package/i.test(c), h: 'Hạn chế phụ thuộc Package ngoài khi triển khai toàn đội' }
                        ]
                    },
                    {
                        id: '5.10',
                        title: 'Cầu Nối Dynamo → Python Script Node (CPython3) & Bước Đệm Chuyển Sang pyRevit API',
                        subtitle: 'Vượt qua giới hạn cuối cùng của các Node kéo-thả: viết 20 dòng Python ngay bên trong Dynamo (UnwrapElement, TransactionManager) để xử lý những tác vụ mà Node gốc không làm được — mở cánh cửa bước thẳng vào Khóa 1 pyRevit!',
                        manual: 'Cài 5–6 Package ngoài chỉ để gọi 1 lệnh Revit API đơn giản (như tạo ViewSection xiên hoặc đổi Rebar Host) rồi gặp lỗi hỏng sạch khi nâng cấp Revit 2024 → 2026.',
                        pro: 'Viết 1 Python Script Node duy nhất dùng CPython3 + RevitServices (TransactionManager) + UnwrapElement() thay thế 30 node nối dây rườm rà và chạy nhanh gấp 10 lần.',
                        svg: 'dynamo_workflow',
                        svgCap: 'Python Script Node trong Dynamo: UnwrapElement → Revit API → TransactionManager → Output',
                        shortcuts: ['Python Script Node', 'UnwrapElement(IN[0])', 'TransactionManager.Instance'],
                        theory: `<p><strong>1. Bước nhảy vọt từ Người dùng Dynamo lên Chuyên gia Tự động hóa:</strong> Trong Dynamo, mọi đối tượng Revit đều bị "bọc" trong 1 lớp vỏ (Wrapper). Khi viết Python Script Node để gọi trực tiếp Revit API, bạn chỉ cần nhớ đúng <strong>3 quy tắc vàng</strong>:</p>
                        <ol class="list-decimal pl-5 space-y-1.5 text-xs mt-2">
                            <li><strong>Mở vỏ đối tượng đầu vào bằng <code>UnwrapElement(IN[0])</code>:</strong> Chuyển đối tượng Dynamo về đối tượng Revit API gốc (<code>Autodesk.Revit.DB.Element</code>) mới gọi được các phương thức <code>.get_Parameter()</code>, <code>.GetTotalTransform()</code> hay <code>JoinGeometryUtils</code>.</li>
                            <li><strong>Quản lý giao dịch bằng <code>TransactionManager</code>:</strong> Mọi thao tác ghi/sửa mô hình phải bọc giữa <code>TransactionManager.Instance.EnsureInTransaction(doc)</code> và <code>TransactionTaskDone()</code>.</li>
                            <li><strong>Tương thích Revit 2022–2026 với <code>CPython3</code>:</strong> Từ Revit 2022+, luôn chọn engine <strong>CPython3</strong> thay vì IronPython2 đã ngừng hỗ trợ — đoạn code Python này có thể copy thẳng sang làm nút bấm <strong>pyRevit (Khóa 1)</strong> với độ tương thích 95%!</li>
                        </ol>`,
                        pitfall: 'Lỗi kinh điển khi chuyển từ Node sang Python trong Dynamo: quên gọi UnwrapElement(IN[0]) dẫn tới lỗi "AttributeError: \'FamilyInstance\' object has no attribute \'LookupParameter\'". Luôn kiểm tra đã Unwrap toàn bộ List phần tử đầu vào chưa!',
                        snippetTitle: 'dynamo_cpython3_bridge_starter.py',
                        snippet: `import clr\nclr.AddReference('RevitAPI')\nclr.AddReference('RevitServices')\nfrom Autodesk.Revit import DB\nfrom RevitServices.Persistence import DocumentManager\nfrom RevitServices.Transactions import TransactionManager\n\ndoc = DocumentManager.Instance.CurrentDBDocument\nelems = UnwrapElement(IN[0]) # BẮT BUỘC mở vỏ Dynamo -> Revit API\n\nTransactionManager.Instance.EnsureInTransaction(doc)\nfor el in elems:\n    p = el.LookupParameter("WBS_Pour_Sequence")\n    if p and not p.IsReadOnly:\n        p.Set("HTC-M1-POUR01")\nTransactionManager.Instance.TransactionTaskDone()\nOUT = f"Đã cập nhật {len(elems)} cấu kiện thành công!"`,
                        quiz: { q: 'Trong Python Script Node của Dynamo, hàm bắt buộc phải gọi để chuyển đối tượng đầu vào IN[0] thành đối tượng Revit API gốc là gì?', opts: ['WrapElement()', 'UnwrapElement()', 'ToString()', 'DeleteElement()'], ans: 1, exp: 'UnwrapElement() tháo lớp vỏ Dynamo để truy cập trực tiếp toàn bộ thuộc tính và phương thức của Autodesk.Revit.DB.' },
                        quizzes: [
                            { q: 'Hàm nào trong Python Script Node của Dynamo dùng để chuyển đối tượng IN[0] sang đối tượng Revit API gốc?', opts: ['ConvertElement()', 'UnwrapElement()', 'ExtractObj()', 'GetElement()'], ans: 1, exp: 'UnwrapElement() là hàm bắt buộc trước khi gọi Revit API trên đối tượng truyền từ Dynamo vào Python.' },
                            { q: 'Khi sửa dữ liệu mô hình Revit bên trong Python Script Node của Dynamo, cặp lệnh quản lý giao dịch đúng là gì?', opts: ['Start() / Stop()', 'TransactionManager.Instance.EnsureInTransaction(doc) & TransactionTaskDone()', 'Open() / Close()', 'Begin() / End()'], ans: 1, exp: 'Dynamo quản lý giao dịch thông qua TransactionManager.Instance để đồng bộ hoàn hảo với hệ thống Undo của Revit.' },
                            { q: 'Python Engine nào được khuyến nghị sử dụng từ Revit 2022–2026 thay cho IronPython2 cũ?', opts: ['Python 1.0', 'CPython3', 'PHP 7', 'VBScript'], ans: 1, exp: 'CPython3 là chuẩn mặc định hiện đại trong Dynamo cho Revit 2022–2026 và hỗ trợ tốt thư viện khoa học dữ liệu.' }
                        ],
                        qaqc: ['Chọn đúng Engine CPython3 và import đầy đủ RevitAPI + RevitServices', 'Đã gọi UnwrapElement() cho đối tượng đầu vào và bọc TransactionManager', 'Thử chuyển đổi thành công 1 script sang nút bấm pyRevit'],
                        video: [
                            { t: '1. Khi nào nên thay 30 Node bằng 1 Python Node?', d: 'So sánh tốc độ và tính ổn định khi nâng cấp phiên bản Revit.' },
                            { t: '2. Bộ khung chuẩn CPython3 + UnwrapElement', d: 'Giải thích cơ chế vỏ bọc Dynamo Wrapper và đối tượng DB.Element.' },
                            { t: '3. Thực hành TransactionManager ghi tham biến', d: 'Viết 15 dòng Python gán WBS và tự động Join Geometry.' },
                            { t: '4. Lộ trình bước thẳng sang Khóa 1 pyRevit API', d: 'So sánh 3 điểm khác biệt nhỏ giữa Dynamo Python và pyRevit.' }
                        ],
                        yt: [{ t: 'Dynamo Python Script Node UnwrapElement & TransactionManager', url: 'https://www.youtube.com/results?search_query=Dynamo+Revit+Python+Script+UnwrapElement+TransactionManager+CPython3', src: 'Dynamo Python' }],
                        inputs: [
                            { name: '10_Dynamo_Python_Bridge_5_10.py', type: 'Python CPython3', content: '# Starter Python Script Node (CPython3)\n# TODO: Dùng UnwrapElement(IN[0]) và TransactionManager.Instance.EnsureInTransaction(doc)\n', mime: 'text/x-python', bom: false }
                        ],
                        reqs: ['Gọi `UnwrapElement(...)` cho đối tượng đầu vào `IN[0]`.', 'Bọc thao tác ghi vào mô hình bằng `TransactionManager.Instance.EnsureInTransaction(doc)` và `TransactionTaskDone()`.', 'Trả kết quả ra biến `OUT`.'],
                        starter: `# Python Script Node (CPython3) trong Dynamo:\n`,
                        buggy: `for el in IN[0]: el.LookupParameter("Mark").Set("P1")`,
                        perfect: `from RevitServices.Persistence import DocumentManager\nfrom RevitServices.Transactions import TransactionManager\ndoc = DocumentManager.Instance.CurrentDBDocument\nelems = UnwrapElement(IN[0])\nTransactionManager.Instance.EnsureInTransaction(doc)\nfor el in elems:\n    p = el.LookupParameter("WBS_Pour_Sequence")\n    if p: p.Set("M1-POUR01")\nTransactionManager.Instance.TransactionTaskDone()\nOUT = len(elems)`,
                        rubric: [
                            { l: 'Dùng UnwrapElement(IN[0])', w: 35, fn: c => /UnwrapElement/i.test(c), h: 'Bắt buộc dùng UnwrapElement() cho đầu vào IN[0]' },
                            { l: 'TransactionManager EnsureInTransaction & TaskDone', w: 40, fn: c => /EnsureInTransaction/i.test(c) && /TransactionTaskDone/i.test(c), h: 'Bọc trong EnsureInTransaction và TransactionTaskDone' },
                            { l: 'Xuất kết quả qua biến OUT', w: 25, fn: c => /\bOUT\s*=/.test(c), h: 'Gán kết quả trả về cho biến OUT' }
                        ]
                    }
                ]
            }
        ]
    };

    // =========================================================================
    // KHÓA 6: REVIT CẦU ĐẶC BIỆT, ĐƯỜNG BỘ & OPENBIM IFC 4.3 (8 BÀI)
    // =========================================================================
    const courseAdvancedInfra = {
        id: 'advanced_infra',
        badge: 'KHÓA 6 · CHUYÊN GIA & OPENBIM',
        title: 'Revit Cầu Đặc Biệt, Đường Bộ & Liên kết OpenBIM (IFC 4.3)',
        shortTitle: 'Cầu Đặc Biệt & IFC 4.3',
        level: 'BIM Bridge Engineer → Principal Infra BIM',
        theme: 'rose',
        icon: 'fa-earth-asia',
        desc: 'Đưa năng lực lên tầm quốc tế ({lessonCount} bài): Cầu Dây Văng & Vòm Thép, Phối hợp Nút giao Civil 3D Corridor, Liên kết Midas Civil / SOFiSTiK SBIM, Kết cấu tạm 4D, Thép đốt K0 LOD 400 và Bàn giao OpenBIM IFC 4.3 chuẩn buildingSMART.',
        tags: ['Cầu Dây Văng / Vòm', 'Nút giao Corridor', 'Midas / SOFiSTiK SBIM', 'Kết cấu tạm 4D', 'Thép K0 LOD 400', 'OpenBIM IFC 4.3'],
        sandboxSub: 'Trình kiểm tra OpenBIM IFC 4.3 & Định mức Cầu lớn',
        refSub: '8 Chuẩn Quốc tế Cầu Lớn & IFC 4.3',
        reference: [
            { name: 'IfcBridge & IfcBridgePart', desc: 'Thực thể chuẩn IFC 4.3 phân rã Substructure, Superstructure, Pier, Abutment, Deck.', snippet: 'IfcExportAs = IfcBridgePart.PIER' },
            { name: 'IfcAlignment & IfcLinearPlacement', desc: 'Định vị cấu kiện cầu theo lý trình Station và độ lệch ngang Offset trong IFC 4.3.', snippet: 'IfcAlignmentHorizontal + Vertical + Cant' },
            { name: 'SOFiSTiK Bridge + Infrastructure Modeler', desc: 'Add-in hàng đầu châu Âu dựng cầu cong/dầm hộp/cáp DƯL trực tiếp trên trục Revit.', snippet: 'SBIM: Axis -> Variable Cross-Section -> Tendons' },
            { name: 'Analytical Member / Panel (Revit 2023+)', desc: 'Mô hình phân tích độc lập vật lý, đồng bộ sang Midas Civil / ETABS / SOFiSTiK.', snippet: 'Analyze -> Analytical Automation (Physical to Analytical)' },
            { name: 'Clear Spacing (Đầm dùi LOD 400)', desc: 'Khoảng hở thông thủy tối thiểu giữa các thanh thép & ống gen PT vùng đốt K0.', snippet: 'S_clear >= max(1.5*d, 1.5*D_agg, 40mm)' },
            { name: 'Temporary Works (Cofferdam & Gantry)', desc: 'Mô hình hóa vòng vây cọc ván thép Larsen, trụ tạm và xe đúc hẫng kiểm tra Clash 4D.', snippet: 'Workset: 06_Temporary_Works_4D' },
            { name: 'buildingSMART Viadotto Acerno / CBBT', desc: 'Kho file mẫu IFC 4.3 cầu đường chính thức quốc tế để đối chiếu kiểm toán Schema.', snippet: 'github.com/buildingSMART/IFC4.x-IF' },
            { name: 'IfcProjectedCRS (VN-2000)', desc: 'Ghi nhận siêu dữ liệu hệ tọa độ quốc gia vào file IFC 4.3 để mở khớp trên GIS/Navisworks.', snippet: 'EPSG / VN-2000 Meridian Zone + Survey Point' }
        ],
        modules: [
            {
                name: 'Module 1: Cầu Dây Văng, Cầu Vòm Thép & Phối Hợp Nút Giao Civil 3D',
                lessons: [
                    {
                        id: '6.1',
                        title: 'Cầu Dây Văng (Cable-Stayed) & Cầu Vòm Thép: Tháp Pylon, Hộp Neo Cáp Văng & Thanh Treo',
                        subtitle: 'Chinh phục kết cấu cầu nhịp lớn biểu tượng: dựng tháp Pylon chữ A/chữ Y biến thiên 2 phương, hộp neo thép (Steel Anchor Box) trên đỉnh tháp và hệ cáp văng Adaptive 2 điểm kèm kiểm soát góc nghiêng ống dẫn cáp.',
                        manual: 'Dựng dây văng bằng thanh tròn thủ công không khớp tâm hộp neo trên tháp và dầm chủ — khi thay đổi độ vồng mặt cầu phải vẽ lại toàn bộ 160 bó cáp.',
                        pro: 'Dựng tháp Pylon bằng Conceptual Mass / Multi-Section Loft, tạo Adaptive Family Bó cáp văng 2 điểm (gồm ống bọc HDPE, giảm chấn Damper & đầu neo 2 đầu tự xoay theo trục cáp) nối trực tiếp từ tọa độ điểm neo Tháp → Dầm chủ.',
                        svg: 'cable_stayed_pylon',
                        svgCap: 'Cầu Dây Văng: Tháp Pylon biến thiên, Hộp neo thép (Steel Anchor Box) & Cáp văng Adaptive 2 điểm',
                        shortcuts: ['Conceptual Mass Loft', 'Adaptive 2-Point Cable', 'Work Plane by Reference'],
                        theory: `<p><strong>1. Đặc thù hình học không gian của Cầu Dây Văng &amp; Cầu Vòm:</strong> Ở các cây cầu biểu tượng (như Cầu Nhật Tân, Cầu Mỹ Thuận 2, Cầu Ba Son, Cầu Thủ Thiêm), thách thức lớn nhất không phải vẽ cho đẹp mà là <strong>độ chính xác tuyệt đối góc không gian 3D giữa ống dẫn cáp (Guide Pipe), hộp neo thép trên đỉnh Pylon và dầm chủ</strong>.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2 text-xs">
                            <div class="font-extrabold text-rose-900">Quy trình 4 bước dựng BIM Cầu Dây Văng / Cầu Vòm chuẩn Quốc tế:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>Tháp cầu Pylon biến thiên (Chữ A / H / Kim cương):</strong> Dựng từng tiết diện ngang theo cao độ <code>Z</code> (chân tháp → dầm ngang dưới → thân tháp → vùng neo cáp → đỉnh tháp) rồi Loft từng đoạn bằng <code>Create Form</code> trong Generic Model Adaptive để đảm bảo bề mặt vát phẳng sắc cạnh, dễ tách phân đoạn đổ bê tông <code>4.0–4.5m/đốt</code> (Hệ ván khuôn leo tự hành).</li>
                                <li><strong>Hộp neo thép (Steel Anchor Box) &amp; Ống dẫn hướng (Guide Pipe):</strong> Mỗi bó cáp có tọa độ 2 điểm làm việc (<em>Working Points</em>: <code>WP_Pylon(X,Y,Z)</code> và <code>WP_Deck(X,Y,Z)</code>) lấy từ mô hình phân tích Midas Civil. Dựng Family Hộp neo thép gắn theo tọa độ WP và kiểm tra va chạm với thép đứng D32–D40 dày đặc trong thành tháp Pylon!</li>
                                <li><strong>Adaptive Family Bó cáp văng 2 điểm:</strong> Gồm Point 1 (<code>WP_Pylon</code>), Point 2 (<code>WP_Deck</code>), tự động xoay ống dẫn hướng, đầu neo căng kéo, ống giảm chấn (Internal/External Damper) và ống bọc HDPE có đường kính tra theo số tao cáp (<code>31T15 / 55T15 / 73T15</code>).</li>
                                <li><strong>Bảng Thống Kê Chiều Dài Cắt Cáp &amp; Góc Đặt Ống Dẫn:</strong> Dùng Dynamo trích xuất <code>Length</code> (từ WP1 đến WP2) và góc nghiêng <code>Alpha / Beta</code> cho từng bó cáp phục vụ gia công chế tạo tại nhà máy!</li>
                            </ol>
                        </div>`,
                        pitfall: 'Lỗi cực nghiêm trọng khi dựng Cầu Dây Văng: đặt nhầm tọa độ Working Point (WP) tại mặt ngoài bê tông thay vì giao điểm trục cáp với trục bản đế neo! Chênh lệch 50mm làm lệch góc ống dẫn hướng Guide Pipe khiến không thể luồn bó cáp 55 tao qua thành tháp khi thi công.',
                        snippetTitle: 'cable_stayed_working_points.csv',
                        snippet: `Cable_ID,Strands_15.2mm,WP_Pylon_X,WP_Pylon_Y,WP_Pylon_Z,WP_Deck_X,WP_Deck_Y,WP_Deck_Z\nC01-L,31T15,0.00,6.50,82.40,28.00,11.20,18.50\nC02-L,37T15,0.00,6.42,84.60,40.00,11.20,18.75\nC03-L,43T15,0.00,6.34,86.80,52.00,11.20,19.00\n// Adaptive 2 điểm nối thẳng WP_Pylon -> WP_Deck tự tính Length & Góc đặt Guide Pipe!`,
                        quiz: { q: 'Trong mô hình BIM Cầu Dây Văng, cặp tọa độ (X, Y, Z) tiêu chuẩn dùng để định vị chính xác từng bó cáp và ống dẫn hướng gọi là gì?', opts: ['Random Points', 'Working Points (WP_Pylon & WP_Deck)', 'Grid Bubbles', 'Room Points'], ans: 1, exp: 'Working Points (WP) là giao điểm chuẩn giữa trục cáp văng với mặt làm việc của hệ neo trên tháp và trên dầm chủ.' },
                        quizzes: [
                            { q: 'Cặp tọa độ không gian 3D chuẩn dùng để định vị chính xác từng bó cáp văng từ tháp xuống dầm chủ gọi là gì?', opts: ['Survey Mark', 'Working Points (WP_Pylon & WP_Deck)', 'Level Head', 'Section Tail'], ans: 1, exp: 'Working Points liên kết trực tiếp mô hình tính toán (Midas Civil) với mô hình chế tạo BIM (Revit).' },
                            { q: 'Lý do chính cần dựng chi tiết 3D Hộp neo thép (Steel Anchor Box) và ống dẫn cáp trên đỉnh tháp Pylon là gì?', opts: ['Để render quảng cáo', 'Kiểm tra va chạm giữa ống dẫn cáp, bản neo với lồng cốt thép D32–D40 dày đặc và chừa không gian đặt kích căng cáp bên trong lòng tháp', 'Giảm chiều cao tháp', 'Bỏ qua thép đai'], ans: 1, exp: 'Vùng đỉnh tháp Pylon cực kỳ chật chội; dựng 3D phát hiện sớm xung đột ống dẫn cáp và không gian thao tác kích căng.' },
                            { q: 'Với thân tháp Pylon cao 100m thi công bằng ván khuôn leo tự hành (Climbing Formwork), mô hình BIM cần phân chia mã WBS theo bước chiều cao đổ bê tông điển hình bao nhiêu?', opts: ['0.5m / đốt', '4.0 – 4.5m / đốt (Lift)', '30m / đốt', 'Đổ 1 lần cả 100m'], ans: 1, exp: 'Ván khuôn leo tự hành đổ từng đốt cao 4.0–4.5m, gắn mã WBS theo từng Lift phục vụ 4D tiến độ và BBS cốt thép.' }
                        ],
                        qaqc: ['Tháp Pylon chia rõ từng đốt đổ ván khuôn leo 4.0–4.5m theo WBS', '100% bó cáp văng nối chính xác theo bảng tọa độ Working Points', 'Kiểm tra 0 va chạm giữa Steel Anchor Box, Guide Pipe và thép thành tháp'],
                        video: [
                            { t: '1. Dựng Tháp Pylon chữ A chia từng Lift 4.5m', d: 'Loft từng phân đoạn giữ sắc cạnh và đúng khối lượng đổ.' },
                            { t: '2. Nhập bảng Working Points từ Midas Civil', d: 'Tạo hệ điểm neo chính xác trên Pylon và Dầm chủ.' },
                            { t: '3. Adaptive Family Cáp văng + Damper + Guide Pipe', d: 'Tự động xoay đồng trục theo không gian 3D.' },
                            { t: '4. Xuất bảng chiều dài cáp & Check Clash vùng neo', d: 'Đảm bảo đủ không gian đặt kích căng kéo bên trong lòng tháp.' }
                        ],
                        yt: [{ t: 'Cable-Stayed Bridge Pylon & Stay Cables Modeling in Revit', url: 'https://www.youtube.com/results?search_query=Revit+cable+stayed+bridge+pylon+adaptive+cables+Dynamo', src: 'Major Bridges BIM' }],
                        inputs: [
                            { name: 'CableStayed_WorkingPoints_6_1.csv', type: 'CSV Working Points', content: 'Cable_ID,Strands,WP_Pylon_X,WP_Pylon_Y,WP_Pylon_Z,WP_Deck_X,WP_Deck_Y,WP_Deck_Z\nC01,31T15,0,6.5,82.4,28,11.2,18.5\nC02,37T15,0,6.4,84.6,40,11.2,18.8\n', mime: 'text/csv', bom: true },
                            { name: 'starter_pylon_6_1.txt', type: 'Khung bài làm', content: '# TODO: Nêu quy trình dựng Pylon chia đốt 4.5m, Adaptive Cáp văng theo Working Points và kiểm tra Clash vùng neo\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu cách dựng tháp `Pylon` phân đoạn theo đốt ván khuôn leo (`4.0–4.5m`).', 'Nêu định vị cáp văng bằng `Adaptive` 2 điểm nối đúng bảng `Working Points`.', 'Nêu kiểm tra va chạm giữa `Steel Anchor Box` / `Guide Pipe` với thép thành tháp & không gian kích căng.'],
                        starter: `# Quy trình BIM Cầu Dây Văng (Cable-Stayed Bridge):\n`,
                        buggy: `Vẽ cáp văng bằng đường thẳng 3D ngẫu nhiên không theo Working Points và không dựng hộp neo.`,
                        perfect: `1. Dựng tháp Pylon bằng Loft nhiều tiết diện, tách rõ từng phân đoạn đổ bê tông ván khuôn leo 4.0-4.5m theo WBS.\n2. Nạp bảng Working Points (WP_Pylon & WP_Deck) từ Midas Civil để đặt Adaptive Family Cáp văng 2 điểm kèm Guide Pipe và Damper.\n3. Dựng 3D Steel Anchor Box kiểm tra va chạm với thép đứng D32-D40 thành tháp và không gian thao tác kích căng cáp.`,
                        rubric: [
                            { l: 'Pylon chia đốt ván khuôn leo 4.0–4.5m', w: 30, fn: c => /Pylon/i.test(c) && /(4\.0|4\.5|đốt|Lift|ván khuôn)/i.test(c), h: 'Chia đốt tháp Pylon theo bước đổ ván khuôn leo 4.0–4.5m' },
                            { l: 'Adaptive Cáp văng nối Working Points', w: 40, fn: c => /Working\s*Point/i.test(c) && /Adaptive/i.test(c), h: 'Dùng Adaptive 2 điểm nối chính xác Working Points' },
                            { l: 'Clash vùng Steel Anchor Box / Guide Pipe', w: 30, fn: c => /(Anchor\s*Box|Hộp neo|Guide\s*Pipe)/i.test(c) && /(Clash|va chạm|kích)/i.test(c), h: 'Kiểm tra va chạm vùng hộp neo, thép tháp và không gian kích' }
                        ]
                    },
                    {
                        id: '6.2',
                        title: 'Nút Giao Khác Mức & Đường Đầu Cầu: Phối Hợp Civil 3D Corridor, Taluy & Tĩnh Không',
                        subtitle: 'Giải quyết ranh giới nhạy cảm nhất giữa bộ môn Đường (Civil 3D) và bộ môn Cầu (Revit): đồng bộ bề mặt nền đường Corridor, tứ nón, bản quá độ, tường chắn và kiểm tra tự động tĩnh không thông xe H ≥ 5.0m tại mọi mặt cắt.',
                        manual: 'Đội Đường làm riêng trên Civil 3D, đội Cầu làm riêng trên Revit — đến khi thi công mới phát hiện nhánh Ramp vượt bị thiếu tĩnh không 15cm ngay mép ngoài siêu cao hoặc tứ nón chôn lấp hố ga thoát nước!',
                        pro: 'Link bề mặt Topography từ Civil 3D lên Revit qua ACC (Link Topography) và Federation trên Navisworks kết hợp khối kiểm tra tĩnh không 3D (Clearance Envelope Solid H=5.0m) quét dọc toàn bộ tuyến dưới.',
                        svg: 'interchange_corridor',
                        svgCap: 'Phối hợp Nút giao khác mức: Civil 3D Corridor + Khối kiểm tra Tĩnh không 3D (H ≥ 5.0m) + Cầu vượt Revit',
                        shortcuts: ['Insert → Link Topography', 'Navisworks Clash (Clearance Envelope)', 'Shared Coordinates'],
                        theory: `<p><strong>1. Ranh giới "nóng" nhất trong dự án Hạ tầng:</strong> Hơn 60% lỗi thiết kế phải sửa ngoài công trường nằm ở <strong>vùng tiếp giáp giữa Đường (Civil 3D) và Cầu (Revit)</strong>: mố cầu – bản quá độ – tường chắn – tứ nón – hệ thống thoát nước mặt đường – và đặc biệt là <strong>Tĩnh không dưới gầm cầu vượt (Vertical Clearance)</strong>.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
                            <div class="font-extrabold text-indigo-900">Quy trình 4 bước Phối hợp Nút giao khác mức 0 sai sót:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>Đồng bộ Bề mặt &amp; Corridor từ Civil 3D:</strong> Từ Civil 3D bấm <code>Publish Surfaces</code> lên ACC (Autodesk Construction Cloud) rồi trong Revit dùng <code>Insert → Link Topography</code> (hoặc xuất <code>Corridor Solids → NWC</code> ghép trên Navisworks) theo đúng hệ tọa độ VN-2000.</li>
                                <li><strong>Dựng Khối Bao Tĩnh Không 3D (Clearance Envelope Solid):</strong> Trên tuyến đường chạy dưới gầm cầu, dựng khối hộp 3D cao đúng <code>H = 5.00m</code> (đường cao tốc/cấp I–II theo TCVN 5729) hoặc <code>4.75m</code> (cầu đô thị) quét dọc mặt đường kể cả siêu cao, rồi chạy <strong>Clash Detection giữa Khối tĩnh không và Đáy dầm cầu vượt</strong>!</li>
                                <li><strong>Kiểm soát Vùng Đường đầu cầu (Approach Zone):</strong> Kiểm tra tiếp giáp giữa tường cánh mố, bản quá độ 8m, mái taluy tứ nón (1:1.5), rãnh đỉnh/chân taluy và hố ga thoát nước dọc.</li>
                                <li><strong>Kiểm tra Tầm nhìn &amp; Biển báo trên Nút giao:</strong> Rà soát trụ cầu vượt giữa dải phân cách có đảm bảo khoảng lùi an toàn (Lateral Clearance) và không che khuất tầm nhìn xe vào nhánh Ramp hay không.</li>
                            </ol>
                        </div>`,
                        pitfall: 'Tĩnh không tối thiểu KHÔNG nằm ở tim đường mà thường nằm tại Mép làn xe cao nhất phía bên nâng siêu cao của tuyến dưới giao với mép dầm biên thấp nhất của cầu vượt! Chạy Clash bằng khối 3D Clearance Envelope phát hiện chính xác 100% điểm tĩnh không hẹp nhất.',
                        snippetTitle: 'interchange_clearance_check.txt',
                        snippet: `QUY CHUẨN PHỐI HỢP NÚT GIAO KHÁC MỨC (CIVIL 3D ↔ REVIT):\n1. Tĩnh không đứng tối thiểu (TCVN 5729 / 11823):\n   - Đường cao tốc / Quốc lộ cấp I–II: H >= 5.00 m (cộng dự phòng bù lún/thảm nhựa +0.20m)\n   - Đường đô thị / Đường dân sinh:    H >= 4.75 m / 4.50 m\n2. Phương pháp kiểm tra BIM: Dựng Solid Clearance Envelope (W_lane × H_min) dọc tuyến dưới -> Chạy Navisworks Clash vs Đáy dầm cầu vượt -> Yêu cầu 0 Hard Clash!\n3. Phối hợp vùng mố: Bản quá độ + Tứ nón (1:1.5) + Tường chắn + Rãnh thoát nước.`,
                        quiz: { q: 'Phương pháp BIM chính xác nhất để kiểm tra tĩnh không thông xe dưới gầm cầu vượt xiên có siêu cao phức tạp là gì?', opts: ['Đo 1 điểm duy nhất ở tim cầu', 'Dựng khối 3D Clearance Envelope (cao H_min ≥ 5.0m) quét dọc toàn bề rộng mặt đường dưới rồi chạy Clash Detection với đáy dầm cầu vượt', 'Nhìn bằng mắt thường trên 3D', 'Đo trên bản vẽ mặt bằng 2D'], ans: 1, exp: 'Khối 3D Clearance Envelope kiểm tra liên tục mọi điểm mép làn xe siêu cao với mọi dầm biên, không bao giờ bỏ sót điểm thắt hẹp.' },
                        quizzes: [
                            { q: 'Để phát hiện điểm tĩnh không nhỏ nhất tại nút giao cầu vượt xiên có siêu cao, phương pháp BIM chuẩn nhất là gì?', opts: ['Đo 1 điểm ở tim đường', 'Quét khối 3D Clearance Envelope (H_min) dọc toàn bề rộng tuyến dưới và chạy Clash với đáy dầm cầu vượt', 'Đo trên 2D', 'Ước lượng'], ans: 1, exp: 'Điểm thắt hẹp nhất thường nằm ở mép ngoài siêu cao chứ không phải tim đường — khối 3D Clearance Envelope bắt chính xác từng milimet.' },
                            { q: 'Chiều cao tĩnh không đứng tối thiểu tiêu chuẩn cho cầu vượt trên đường cao tốc tại Việt Nam là bao nhiêu?', opts: ['3.00 m', '≥ 5.00 m (thường thiết kế 5.20m dự phòng thảm bù mặt đường)', '2.50 m', '8.00 m'], ans: 1, exp: 'Theo TCVN 5729, tĩnh không đường cao tốc tối thiểu 5.00m (thực tế thường thiết kế 5.20m dự phòng nâng mặt đường sau này).' },
                            { q: 'Tính năng nào giúp Link trực tiếp bề mặt địa hình thiết kế từ Civil 3D vào Revit thông qua Autodesk Construction Cloud (ACC)?', opts: ['Import Image', 'Insert → Link Topography', 'Load Family', 'Export PDF'], ans: 1, exp: 'Link Topography đồng bộ trực tiếp bề mặt Civil 3D qua ACC về đúng tọa độ Shared Coordinates trong Revit.' }
                        ],
                        qaqc: ['Đồng bộ Civil 3D Corridor/Topography khớp hệ VN-2000 với cầu Revit', 'Đã dựng khối 3D Clearance Envelope (H ≥ 5.0m) chạy Clash sạch 0 vi phạm', 'Kiểm tra sạch vùng tiếp giáp Bản quá độ – Tứ nón – Hố ga thoát nước'],
                        video: [
                            { t: '1. Đồng bộ Civil 3D Corridor & Link Topography', d: 'Gắn bề mặt đường thiết kế vào mô hình cầu Revit đúng VN-2000.' },
                            { t: '2. Dựng khối Clearance Envelope 3D (H ≥ 5.0m)', d: 'Quét dọc mặt đường dưới kể cả siêu cao để check tĩnh không.' },
                            { t: '3. Phối hợp vùng đường đầu cầu & Tứ nón', d: 'Rà soát bản quá độ 8m, tường cánh và thoát nước dọc.' },
                            { t: '4. Xuất báo cáo Clash Nút giao trên Navisworks', d: 'Chốt phương án điều chỉnh đường đỏ kịp thời trước thi công.' }
                        ],
                        yt: [{ t: 'Civil 3D Corridor to Revit & Navisworks Bridge Clearance Check', url: 'https://www.youtube.com/results?search_query=Civil+3D+Corridor+Revit+Navisworks+bridge+vertical+clearance+check', src: 'Highway BIM' }],
                        inputs: [
                            { name: 'Interchange_Clearance_QAQC_6_2.csv', type: 'CSV Kiểm tra Tĩnh không', content: 'Location,Road_Class,Min_Clearance_m,Design_Clearance_m,Status\nMainLine_LeftEdge,Cao toc,5.00,5.28,PASS\nMainLine_RightEdge,Cao toc,5.00,5.12,PASS\nRamp_A_Underpass,Nhanh Ramp,4.75,4.90,PASS\n', mime: 'text/csv', bom: true },
                            { name: 'starter_interchange_6_2.txt', type: 'Khung bài làm', content: '# TODO: Trình bày quy trình phối hợp Civil 3D Corridor với Cầu Revit và phương pháp kiểm tra tĩnh không 3D Clearance Envelope\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu cách đồng bộ bề mặt/Corridor từ `Civil 3D` sang `Revit` (`Link Topography` / `Navisworks NWC`).', 'Nêu kỹ thuật dựng khối `Clearance Envelope` 3D (`>= 5.0m`) chạy Clash với đáy dầm cầu vượt.', 'Nêu kiểm tra vùng tiếp giáp đường đầu cầu (`Bản quá độ`, `Tứ nón`, thoát nước).'],
                        starter: `# Quy trình Phối hợp Nút giao Khác mức & Tĩnh không:\n`,
                        buggy: `Chỉ đo tĩnh không tại 1 điểm tim cầu trên bản vẽ 2D và không liên kết bề mặt Civil 3D.`,
                        perfect: `1. Đồng bộ bề mặt thiết kế từ Civil 3D vào Revit qua Link Topography (ACC) hoặc Corridor Solids NWC trên Navisworks chung VN-2000.\n2. Dựng khối 3D Clearance Envelope (H >= 5.0m cho cao tốc) quét dọc mặt đường dưới (kể cả siêu cao) rồi chạy Clash với đáy dầm cầu vượt.\n3. Kiểm soát vùng tiếp giáp mố cầu, bản quá độ, mái taluy tứ nón và hố ga thoát nước.`,
                        rubric: [
                            { l: 'Đồng bộ Civil 3D (Link Topography / NWC)', w: 30, fn: c => /(Link\s*Topography|Corridor|NWC)/i.test(c) && /Civil\s*3D/i.test(c), h: 'Đồng bộ Civil 3D qua Link Topography hoặc Corridor Solids NWC' },
                            { l: 'Clearance Envelope 3D >= 5.0m + Clash', w: 45, fn: c => /(Clearance\s*Envelope|tĩnh không)/i.test(c) && /(5\.0|5m)/i.test(c) && /(Clash|va chạm)/i.test(c), h: 'Dựng khối 3D Clearance Envelope >= 5.0m chạy Clash với đáy dầm' },
                            { l: 'Kiểm soát vùng đầu cầu (Bản quá độ / Tứ nón)', w: 25, fn: c => /(quá độ|tứ nón|taluy|thoát nước)/i.test(c), h: 'Kiểm tra tiếp giáp bản quá độ, tứ nón và thoát nước' }
                        ]
                    }
                ]
            },
            {
                name: 'Module 2: Phân Tích Kết Cấu (Midas / SOFiSTiK), Kết Cấu Tạm 4D & Thép K0 LOD 400',
                lessons: [
                    {
                        id: '6.3',
                        title: 'Liên Kết Mô Hình Vật Lý ↔ Phân Tích Kết Cấu (Revit Analytical ↔ Midas Civil / ETABS)',
                        subtitle: 'Chấm dứt dựng lại mô hình 2 lần: làm chủ mô hình phân tích độc lập từ Revit 2023–2026 (Analytical Automation), đồng bộ tiết diện sang Midas Civil / ETABS và đọc ngược nội lực/cốt thép về Revit.',
                        manual: 'Kỹ sư tính toán dựng lại cầu trong Midas Civil từ đầu, kỹ sư BIM dựng lại trong Revit — khi đổi tiết diện trụ hoặc nhịp dầm, 2 mô hình lệch nhau dẫn tới sai cốt thép thi công.',
                        pro: 'Chuẩn hóa Revit Analytical Members & Panels (độc lập vật lý từ Revit 2023+), xuất/nhập thông số tiết diện, tọa độ nút và bảng kết quả As yêu cầu qua cầu nối Dynamo / Midas API / CSiXRevit.',
                        svg: 'analytical_midas',
                        svgCap: 'Luồng đồng bộ 2 chiều: Revit Physical ↔ Analytical Model ↔ Midas Civil / ETABS → Detailing LOD 400',
                        shortcuts: ['Analyze → Analytical Automation', 'Analytical Member / Panel', 'Boundary Conditions'],
                        theory: `<p><strong>1. Bước ngoặt của Revit 2023–2026 về Mô hình Phân tích (Structural Analytical Model):</strong> Trước Revit 2023, mô hình phân tích bị "dính cứng" vào khối vật lý nên cực kỳ hay gãy nút trên cầu cong hay mố vát. Từ Revit 2023+, <strong>Analytical Member &amp; Analytical Panel hoàn toàn độc lập</strong> và được tạo tự động bằng <code>Analyze → Analytical Automation</code> (chạy trên Dynamo)!</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
                            <div class="font-extrabold text-amber-900">Quy trình thực chiến Kết nối Revit ↔ Midas Civil / ETABS:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>Revit → Midas Civil (Cầu):</strong> Trích tọa độ nút tim dầm/trụ/cọc, quy luật tiết diện biến thiên (Tapered Section) và góc xoay gối từ mô hình Revit qua Dynamo/pyRevit xuất sang định dạng kịch bản <strong>Midas Text File (<code>.MCT</code>)</strong> — mở thẳng trong Midas Civil ra ngay khung không gian 3D chuẩn tọa độ!</li>
                                <li><strong>Revit ↔ ETABS (Building):</strong> Dùng plugin chính hãng <code>CSiXRevit</code> (hoặc định dạng <code>.EXR</code>) đồng bộ lưới trục, vách lõi, cột, dầm, sàn và nhập ngược diện tích cốt thép yêu cầu <code>As_req</code> làm cơ sở bố trí Rebar LOD 400.</li>
                                <li><strong>Kiểm tra Kết nối Nút (Analytical Node Consistency):</strong> Chạy kiểm tra không có nút hở (Disconnected Nodes), gán đúng điều kiện biên gối tựa cố định/di động (<code>Fixed / Pinned / Roller</code>) và liên kết cứng (Rigid Links) giữa tâm dầm với tâm gối cầu.</li>
                            </ol>
                        </div>`,
                        pitfall: 'Đừng bao giờ đẩy nguyên mô hình vật lý LOD 350 đầy rẫy chi tiết lan can, gờ chắn bánh, vát góc nhỏ sang phần mềm phần tử hữu hạn (FEM)! Mô hình phân tích phải được đơn giản hóa sạch sẽ (chỉ giữ trục trung hòa, tiết diện chịu lực và tải trọng tĩnh tải quy đổi).',
                        snippetTitle: 'revit_to_midas_mct_snippet.txt',
                        snippet: `*NODE ; Tọa độ nút xuất tự động từ Revit/Dynamo sang Midas Civil (.MCT)\n  1, 0.000, 0.000, 12.500\n  2, 16.500, 0.000, 12.912\n  3, 33.000, 0.000, 13.325\n*ELEMENT ; Phần tử thanh dầm I33 (BEAM, Mat=C50, Sec=I33)\n  1, BEAM, 1, 1, 1, 2, 0\n  2, BEAM, 1, 1, 2, 3, 0\n// Gán Rigid Link từ tâm dầm xuống cao độ Gối cầu & Nhập ngược Camber/As về Revit!`,
                        quiz: { q: 'Định dạng file văn bản (text command) đặc trưng của Midas Civil cho phép Dynamo/pyRevit xuất thẳng nút, phần tử thanh và tiết diện từ Revit sang mở trực tiếp là gì?', opts: ['.MP4', '.MCT (Midas Civil Text File)', '.PSD', '.APK'], ans: 1, exp: 'File .MCT (Midas Civil Text) là định dạng văn bản cấu trúc mở giúp tự động sinh toàn bộ mô hình nút, phần tử, vật liệu và giai đoạn thi công trong Midas Civil.' },
                        quizzes: [
                            { q: 'Định dạng file kịch bản văn bản của Midas Civil giúp xuất trực tiếp tọa độ nút và phần tử từ Revit/Dynamo sang là gì?', opts: ['.DOC', '.MCT (Midas Civil Text)', '.JPG', '.WAV'], ans: 1, exp: 'Xuất file .MCT là con đường nhanh, chuẩn và linh hoạt nhất để liên thông Revit/Dynamo/Excel với Midas Civil.' },
                            { q: 'Thay đổi kiến trúc quan trọng nhất về Mô hình Phân tích kể từ Revit 2023 trở đi là gì?', opts: ['Bỏ luôn mô hình phân tích', 'Mô hình Analytical (Member/Panel) độc lập hoàn toàn với khối vật lý và tạo được bằng Analytical Automation', 'Chỉ chạy cho nhà gỗ', 'Không có liên kết gối tựa'], ans: 1, exp: 'Tách biệt Physical và Analytical giúp kỹ sư kết cấu tự do căn chỉnh nút tính toán mà không làm méo mô hình 3D thi công.' },
                            { q: 'Nguyên tắc quan trọng nhất khi chuẩn bị mô hình phân tích (Analytical Model) từ mô hình BIM LOD 350 là gì?', opts: ['Đẩy toàn bộ lan can, phễu thoát nước, ốc vít vào lưới FEM', 'Đơn giản hóa chỉ giữ kết cấu chịu lực chính, đảm bảo kín nút và quy đổi lan can/nhựa đường thành tải trọng tĩnh tải', 'Xóa hết cột trụ', 'Tắt gối tựa'], ans: 1, exp: 'Các cấu kiện phi kết cấu không tham gia chịu lực phải quy về tĩnh tải (Superimposed Dead Load) để tránh làm hỏng lưới phần tử hữu hạn.' }
                        ],
                        qaqc: ['Mô hình Analytical kiểm tra kín 100% nút (0 Disconnected Nodes)', 'Xuất thử thành công định dạng .MCT (Midas) hoặc .EXR (CSiXRevit)', 'Đồng bộ được độ vồng Camber và diện tích thép As từ kết quả tính toán'],
                        video: [
                            { t: '1. Analytical Automation trong Revit 2023–2026', d: 'Sinh tự động Analytical Members & Panels sạch nút.' },
                            { t: '2. Xuất mô hình sang Midas Civil bằng file .MCT', d: 'Tự động hóa nút *NODE và phần tử *ELEMENT từ Dynamo.' },
                            { t: '3. Đồng bộ Building 2 chiều qua CSiXRevit (ETABS)', d: 'Liên thông lưới trục, vách lõi và kiểm soát sai lệch.' },
                            { t: '4. Đọc ngược Camber & As_req về Revit LOD 400', d: 'Khép kín vòng lặp Thiết kế – Phân tích – Triển khai BIM.' }
                        ],
                        yt: [{ t: 'Revit Structural Analytical Model Automation & Midas Civil Link', url: 'https://www.youtube.com/results?search_query=Revit+2024+analytical+automation+Midas+Civil+ETABS+workflow', src: 'Structural FEM BIM' }],
                        inputs: [
                            { name: 'Bridge_Sample_Export_6_3.mct', type: 'Midas Civil (.MCT)', content: '*UNIT\nKN, M, J, C\n*NODE\n1, 0, 0, 12.500\n2, 16.5, 0, 12.912\n3, 33.0, 0, 13.325\n*ELEMENT\n1, BEAM, 1, 1, 1, 2, 0\n2, BEAM, 1, 1, 2, 3, 0\n', mime: 'text/plain', bom: false },
                            { name: 'starter_analytical_6_3.txt', type: 'Khung bài làm', content: '# TODO: Nêu sự khác biệt Analytical Model từ Revit 2023+, định dạng .MCT (Midas) / CSiXRevit và nguyên tắc đơn giản hóa FEM\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu cơ chế `Analytical Member/Panel` độc lập (`Analytical Automation`).', 'Nêu định dạng `.MCT` (cho Midas Civil) hoặc `CSiXRevit` (cho ETABS).', 'Nêu nguyên tắc đơn giản hóa mô hình FEM (kín nút, quy đổi cấu kiện phụ thành tải trọng).'],
                        starter: `# Luồng liên kết Mô hình BIM ↔ Phân tích Kết cấu:\n`,
                        buggy: `Đẩy nguyên toàn bộ phễu thoát nước, lan can và bu-lông vào mô hình tính toán FEM.`,
                        perfect: `1. Sử dụng Analytical Member/Panel độc lập và Analytical Automation (Revit 2023+) đảm bảo kín nút 100%.\n2. Đơn giản hóa mô hình FEM (chỉ giữ kết cấu chịu lực chính, quy đổi lan can/lớp phủ thành tĩnh tải).\n3. Xuất sang Midas Civil qua định dạng .MCT (hoặc ETABS qua CSiXRevit) rồi đọc ngược Camber và As_req về Revit bố trí thép LOD 400.`,
                        rubric: [
                            { l: 'Analytical Automation / Độc lập vật lý', w: 35, fn: c => /Analytical/i.test(c) && /(độc lập|Automation|nút)/i.test(c), h: 'Nêu Analytical Member/Panel độc lập và kín nút' },
                            { l: 'Định dạng .MCT (Midas) / CSiXRevit', w: 35, fn: c => /(\.MCT|MCT|CSiXRevit|Midas)/i.test(c), h: 'Dùng .MCT cho Midas Civil hoặc CSiXRevit cho ETABS' },
                            { l: 'Nguyên tắc đơn giản hóa FEM', w: 30, fn: c => /(đơn giản|tĩnh tải|chịu lực|Camber|As)/i.test(c), h: 'Chỉ giữ kết cấu chịu lực chính và quy đổi cấu kiện phụ thành tĩnh tải' }
                        ]
                    },
                    {
                        id: '6.4',
                        title: 'SOFiSTiK Bridge + Infrastructure Modeler (SBIM) trong Revit — Chuẩn Châu Âu cho Cầu Cong',
                        subtitle: 'Khám phá công cụ chuyên dụng mạnh nhất thế giới tích hợp trực tiếp vào Revit cho cầu đường phức tạp: điều khiển trục Axis 3D, tiết diện biến thiên bằng biến bảng Variables, cáp DƯL 3D tự động và triển khai bản vẽ trải phẳng (Unrolled Elevation).',
                        manual: 'Dựng cầu cong xoắn nhiều biến số bằng Revit thuần tốn nhiều công sức chỉnh Adaptive và không trải phẳng (unroll) được mặt cắt dọc cầu cong trên bản vẽ.',
                        pro: 'Dùng SOFiSTiK Bridge + Infrastructure Modeler (SBIM) ngay bên trong Revit: nhập trục LandXML, định nghĩa bảng Variables parabol/siêu cao, quét Superstructure + PT Tendons và tự động tạo bản vẽ Cắt dọc trải phẳng.',
                        svg: 'analytical_midas',
                        svgCap: 'Hệ sinh thái SOFiSTiK Bridge + Infrastructure Modeler (SBIM) tích hợp trực tiếp trong Revit',
                        shortcuts: ['SBIM → Axis (Import LandXML)', 'Variables (Parabol/Super)', 'Create Longitudinal Section (Unrolled)'],
                        theory: `<p><strong>1. Tại sao các tập đoàn tư vấn cầu đường quốc tế (ARUP, AECOM, WSP, SYSTRA, TEDI) chuộng SOFiSTiK SBIM trên nền Revit?</strong> Bởi vì SBIM bổ sung đúng những công cụ mà Revit gốc còn thiếu cho cầu lớn:</p>
                        <ul class="list-disc pl-5 space-y-1.5 text-xs mt-2">
                            <li><strong>Axis &amp; Placement theo lý trình thật:</strong> Nhập trực tiếp <code>LandXML</code> từ Civil 3D tạo trục 3D (<code>Axis</code>) kèm mốc lý trình <code>Station</code> (M1, T1, T2, M2) và góc xiên từng trụ.</li>
                            <li><strong>Variable Cross-Section cực mạnh:</strong> Chỉ cần 1 file <code>Generic Model Profile</code> duy nhất kết nối với bảng <strong>Variables</strong> (quy luật tuyến tính / parabol / bảng Excel) để quét dầm hộp đúc hẫng biến thiên cả chiều cao đáy, chiều dày bản đáy lẫn bề rộng cánh!</li>
                            <li><strong>Bản vẽ Cắt dọc Trải phẳng (Developed / Unrolled Longitudinal View):</strong> Tính năng "ăn tiền" nhất của SBIM — tự động trải phẳng trục cầu cong thành mặt cắt dọc thẳng đúng chuẩn bản vẽ cầu đường quốc tế &amp; TCVN!</li>
                            <li><strong>Cáp DƯL 3D &amp; Cốt thép bám trục cong:</strong> Dựng ống gen PT theo khoảng cách lý trình và rải Rebar dọc trục cầu cong mượt mà, đồng bộ trực tiếp sang bộ giải FEM SOFiSTiK.</li>
                        </ul>`,
                        pitfall: 'Dù dùng SBIM hay Dynamo, hãy luôn kiểm soát Category và Shared Parameters của các đối tượng sinh ra (Bridge Framing / Bridge Piers) để đảm bảo file vẫn đọc được bằng Revit thuần khi gửi cho Chủ đầu tư không cài plugin SBIM!',
                        snippetTitle: 'sofistik_sbim_workflow_summary.txt',
                        snippet: `LUỒNG LÀM VIỆC CHUẨN SOFISTIK SBIM TRONG REVIT:\n1. Axis: Import LandXML (Civil 3D) -> Đặt Placements tại lý trình Mố/Trụ + Góc Skew\n2. Variables: Khai báo biến biến thiên dọc cầu (H_Box Parabol, t_Bot, Super_Left/Right)\n3. Superstructure / Substructure: Quét tiết diện Profile dọc Axis (tự tạo Native Revit Geometry)\n4. Tendons & Rebar: Bố trí cáp DƯL 3D & cốt thép dọc theo trục cong\n5. Documentation: Tự động cắt Mặt cắt ngang theo Station & Trải phẳng Cắt dọc (Unrolled View)!`,
                        quiz: { q: 'Tính năng triển khai bản vẽ đặc biệt nào của SOFiSTiK SBIM giải quyết điểm yếu lớn nhất của Revit gốc trên cầu cong?', opts: ['Vẽ cửa sổ kính', 'Tạo Mặt cắt dọc Trải phẳng (Developed / Unrolled Longitudinal Elevation) dọc theo tim cầu cong', 'Chỉnh sửa ảnh JPG', 'Tạo phòng ngủ'], ans: 1, exp: 'Revit gốc chỉ cắt được mặt phẳng thẳng; SBIM cho phép trải phẳng cầu cong thành mặt cắt dọc chuẩn xác.' },
                        quizzes: [
                            { q: 'Tính năng nổi bật nhất của SOFiSTiK SBIM về mặt triển khai bản vẽ cho cầu cong là gì?', opts: ['Render hoạt hình', 'Tạo Mặt cắt dọc Trải phẳng (Unrolled Longitudinal Elevation) dọc tim cầu cong', 'Tạo tường gạch', 'Đếm số ghế'], ans: 1, exp: 'Mặt cắt dọc trải phẳng là yêu cầu bắt buộc của hồ sơ cầu cong mà Revit gốc không có sẵn.' },
                            { q: 'Định dạng trung gian mở phổ biến nhất để nhập tim tuyến & trắc dọc từ Civil 3D vào trục Axis của SOFiSTiK SBIM là gì?', opts: ['LandXML (.xml)', 'MP3', 'ZIP', 'BMP'], ans: 0, exp: 'LandXML là định dạng chuẩn mở chứa đầy đủ Alignment, Profile và Superelevation chuyển trực tiếp từ Civil 3D sang SBIM.' },
                            { q: 'Khi bàn giao file Revit tạo bởi SOFiSTiK SBIM cho Chủ đầu tư không cài plugin SBIM, điều gì giúp họ vẫn xem và bóc tách BOQ bình thường?', opts: ['Phải mua thêm 100 bản quyền SBIM', 'Đối tượng tạo ra là hình học Revit Native nằm đúng Bridge Categories và gắn đầy đủ Shared Parameters', 'Xuất ảnh chụp màn hình', 'Gửi file PowerPoint'], ans: 1, exp: 'SBIM sinh ra đối tượng chuẩn Revit nên bất kỳ ai mở file bằng Revit thuần hoặc xuất IFC vẫn đọc đủ hình học và BOQ.' }
                        ],
                        qaqc: ['Hiểu rõ 5 bước luồng SBIM: Axis → Variables → Superstructure → Tendons → Unrolled View', 'Biết cách nhập LandXML từ Civil 3D vào trục Axis', 'Đảm bảo khả năng tương thích ngược với Revit thuần & IFC 4.3'],
                        video: [
                            { t: '1. Nhập trục Axis LandXML từ Civil 3D', d: 'Thiết lập lý trình Placements và góc Skew từng trụ.' },
                            { t: '2. Bảng Variables điều khiển tiết diện biến thiên', d: 'Gắn quy luật Parabol và Siêu cao vào 1 Profile duy nhất.' },
                            { t: '3. Dựng Cáp DƯL 3D & Rải thép bám trục cong', d: 'Tối ưu tốc độ gấp 5 lần so với dựng tay.' },
                            { t: '4. Xuất Mặt cắt dọc trải phẳng (Unrolled View)', d: 'Chuẩn hóa bộ bản vẽ cầu cong phức tạp.' }
                        ],
                        yt: [{ t: 'SOFiSTiK Bridge + Infrastructure Modeler (SBIM) Revit Official Workflow', url: 'https://www.youtube.com/results?search_query=SOFiSTiK+Bridge+Infrastructure+Modeler+Revit+tutorial+axis+variables', src: 'SOFiSTiK Official' }],
                        inputs: [
                            { name: 'SBIM_Variables_Table_6_4.csv', type: 'CSV Bảng Variables', content: 'Station_m,H_Box_m,t_BotSlab_m,Super_Pct,Interpolation\n0.0,5.50,0.90,4.0,Parabolic\n20.0,3.25,0.45,4.0,Parabolic\n40.0,2.50,0.30,2.5,Linear\n', mime: 'text/csv', bom: true },
                            { name: 'starter_sbim_6_4.txt', type: 'Khung bài làm', content: '# TODO: Trình bày 5 bước quy trình SOFiSTiK SBIM trên nền Revit và ưu điểm Mặt cắt dọc trải phẳng (Unrolled)\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu đủ luồng `LandXML → Axis → Variables → Superstructure`.', 'Giải thích lợi ích của `Unrolled Longitudinal View` (cắt dọc trải phẳng cầu cong).', 'Nêu lưu ý quản lý `Bridge Categories` & `Shared Parameters` để mở tốt trên Revit thuần.'],
                        starter: `# Quy trình SOFiSTiK SBIM cho Cầu Cong Phức Tạp:\n`,
                        buggy: `Cắt cầu cong bằng 1 mặt cắt phẳng duy nhất làm méo toàn bộ chiều dài nhịp.`,
                        perfect: `1. Nhập tim tuyến Civil 3D qua LandXML tạo trục Axis và các mốc Placements theo Station/Skew.\n2. Khai báo bảng Variables (H_Box parabol, siêu cao) liên kết với Profile để quét Superstructure và Tendons 3D.\n3. Dùng tính năng Unrolled Longitudinal View tạo mặt cắt dọc trải phẳng chuẩn xác và chuẩn hóa Bridge Categories/Shared Parameters để mở tương thích trên Revit thuần.`,
                        rubric: [
                            { l: 'Luồng LandXML → Axis → Variables', w: 35, fn: c => /LandXML/i.test(c) && /Axis/i.test(c) && /Variable/i.test(c), h: 'Nêu LandXML, Axis và bảng Variables' },
                            { l: 'Mặt cắt dọc trải phẳng (Unrolled)', w: 40, fn: c => /(Unroll|trải phẳng|Developed)/i.test(c), h: 'Giải thích ưu điểm Mặt cắt dọc trải phẳng (Unrolled View)' },
                            { l: 'Tương thích Revit thuần (Category/Shared Param)', w: 25, fn: c => /(Native|Category|Shared|Revit thuần)/i.test(c), h: 'Đảm bảo đúng Category & Shared Parameter để mở bằng Revit thuần' }
                        ]
                    },
                    {
                        id: '6.5',
                        title: 'Kết Cấu Tạm & Biện Pháp Thi Công Cầu (Temporary Works BIM & 4D Lao Lắp)',
                        subtitle: 'Chuyển từ BIM Thiết kế sang BIM Nhà Thầu Thi Công: dựng mô hình 3D Hệ cọc ván thép vòng vây (Cofferdam), Hệ chống Strut, Trụ tạm, Đà giáo, Xe đúc hẫng (Form Traveller) & Giá lao dầm kiểm tra va chạm 4D.',
                        manual: 'Chỉ lập biện pháp thi công bằng hình vẽ 2D sơ sài — ra công trường khi hạ cần cẩu 250 tấn hoặc lắp xe đúc hẫng mới phát hiện vướng trụ tạm, đụng đường dây điện 22kV hoặc hẹp bán kính quay cần cẩu!',
                        pro: 'Tách Workset/File riêng `06_Temporary_Works.rvt`, dựng đủ Vòng vây cọc ván thép Larsen IV, Hệ chống H350/H400, Giá lao dầm (Launching Gantry) và chạy kiểm tra Clash 4D theo từng tuần thi công.',
                        svg: 'temp_works_4d',
                        svgCap: 'BIM Nhà Thầu: Vòng vây Cọc ván thép Cofferdam, Hệ chống Strut & Xe đúc hẫng Form Traveller',
                        shortcuts: ['Workset: 06_Temp_Works', 'Navisworks Timeliner 4D', 'Clearance Clash Check'],
                        theory: `<p><strong>1. Tại sao Nhà thầu lớn (Đèo Cả, Cienco4, Vinaconex, Trung Nam, Sumitomo) trả lương rất cao cho Kỹ sư BIM Biện pháp Thi công (Temporary Works BIM)?</strong> Vì sai sót 1 lần ở biện pháp thi công (vỡ vòng vây hố móng, kẹt giá lao dầm, đổ cần cẩu) gây thiệt hại hàng chục tỷ đồng và chậm tiến độ nhiều tháng!</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
                            <div class="font-extrabold text-amber-900">4 Hạng mục Temporary Works trọng yếu cần dựng 3D &amp; Kiểm soát:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>Vòng vây Cọc ván thép (Sheet Pile Cofferdam Larsen IV):</strong> Dựng tường cọc ván bao quanh bệ mố/trụ (rộng hơn mép bệ tối thiểu <code>1.0–1.5m</code> để lắp ván khuôn + rãnh bơm nước), hệ khung văng chống (Waler &amp; Strut H350/H400) và kiểm tra <strong>không bị vướng cao độ ống thép đầu cọc khoan nhồi hoặc cốt thép chờ thân trụ</strong>!</li>
                                <li><strong>Hệ Đà giáo &amp; Trụ tạm (Falsework &amp; Temp Piers):</strong> Dựng chân trụ tạm H400, dầm chữ I gánh, kích thủy lực hạ đà giáo và kiểm tra tĩnh không thông thuyền/thông xe tạm bên dưới.</li>
                                <li><strong>Xe Đúc Hẫng (Form Traveller) &amp; Giá Lao Dầm (Launching Gantry):</strong> Dựng khối bao không gian 3D (Envelope) của xe đúc/giá lao dầm, kiểm tra vị trí lỗ ty neo xuyên qua bản mặt cầu <strong>tránh 100% đụng ống gen cáp DƯL</strong>!</li>
                                <li><strong>Mặt bằng Công trường &amp; Cần cẩu (Crane Reach &amp; Swing 4D):</strong> Dựng Family Cần cẩu bánh xích có vòng bán kính tầm với (Boom Radius) để kiểm tra vị trí đứng cẩu lao lắp 16 dầm I33 Cầu Hố Voi (nặng ~68 tấn/dầm) đảm bảo không đụng mố/đường dây điện.</li>
                            </ol>
                        </div>`,
                        pitfall: 'Lỗi cực kỳ nguy hiểm trên cầu đúc hẫng: quên dựng 3D hệ lỗ ty neo xe đúc hẫng (Form Traveller Tie-down Bars) trên bản nắp dầm hộp → khi khoan/đặt ống chờ bị đụng thẳng vào bó cáp DƯL trên bản nắp!',
                        snippetTitle: 'temporary_works_bim_checklist.txt',
                        snippet: `CHECKLIST BIM BIỆN PHÁP THI CÔNG CẦU (TEMPORARY WORKS):\n1. Tách file riêng: PRJ-CON-TemporaryWorks.rvt (không trộn vào BOQ kết cấu vĩnh cửu!)\n2. Cofferdam (Larsen IV): Mở rộng >= 1.2m ngoài mép bệ + Kiểm tra hệ chống Strut không cấn thép chờ trụ\n3. Xe đúc hẫng (Form Traveller): Kiểm tra vị trí lỗ ty neo tránh 100% ống gen cáp PT bản nắp\n4. Lao lắp dầm I33 (~68 tấn): Kiểm tra vị trí đứng cẩu, tầm với Boom Radius & tĩnh không giao thông 4D!`,
                        quiz: { q: 'Vì sao mô hình Kết cấu tạm (Cọc ván thép, Đà giáo, Xe đúc hẫng) bắt buộc phải tách riêng file hoặc Workset độc lập với Kết cấu vĩnh cửu?', opts: ['Cho đẹp', 'Để không bị cộng nhầm hàng nghìn tấn thép kết cấu tạm vào bảng BOQ thanh toán kết cấu vĩnh cửu và dễ bật/tắt theo giai đoạn 4D', 'Revit không cho vẽ chung', 'Vì kết cấu tạm không có vật liệu'], ans: 1, exp: 'Tách riêng Temporary Works tránh trộn lẫn BOQ thanh toán và giúp kiểm soát bật/tắt lắp dựng – tháo dỡ cực sạch trong mô phỏng 4D.' },
                        quizzes: [
                            { q: 'Lý do bắt buộc tách riêng file/Workset cho Kết cấu tạm (Temporary Works) so với Kết cấu vĩnh cửu là gì?', opts: ['Giảm màu sắc', 'Tránh cộng nhầm vào BOQ kết cấu vĩnh cửu và dễ quản lý lắp dựng – tháo dỡ trong mô phỏng 4D', 'Revit báo lỗi', 'Không cần thiết'], ans: 1, exp: 'Kết cấu tạm được thanh toán/thuê riêng và xuất hiện – biến mất theo từng tuần thi công 4D.' },
                            { q: 'Khi kiểm tra va chạm 3D cho Xe đúc hẫng (Form Traveller) trên cầu đúc hẫng cân bằng, xung đột nguy hiểm nhất cần phát hiện sớm là gì?', opts: ['Màu sơn xe đúc', 'Lỗ ty neo giữ xe đúc xuyên bản nắp đâm trúng ống gen cáp DƯL hoặc thép chủ bản nắp', 'Trọng lượng ván khuôn gỗ', 'Số lượng đèn pha'], ans: 1, exp: 'Lỗ ty neo xe đúc xuyên qua bản nắp dầm hộp rất dễ đụng bó cáp DƯL dày đặc trên bản nắp nếu không phối hợp 3D.' },
                            { q: 'Khi bố trí vòng vây cọc ván thép Larsen quanh bệ mố/trụ cầu, khoảng hở tối thiểu từ mép trong tường vây đến mép ngoài bệ móng nên chừa bao nhiêu?', opts: ['50 mm', '1.0 – 1.5 m (đủ không gian lắp dựng ván khuôn, chống đỡ, hố thu bơm nước và thi công an toàn)', '10 m', 'Sát khít 0 mm'], ans: 1, exp: 'Chừa 1.0–1.5m cho phép lắp ván khuôn bệ, đi lại thao tác và bố trí rãnh thu bơm nước hố móng.' }
                        ],
                        qaqc: ['Tách riêng file/Workset 06_Temporary_Works không trộn BOQ vĩnh cửu', 'Kiểm tra hệ chống Strut hố móng không đụng thép chờ thân trụ', 'Kiểm tra tầm với cần cẩu lao dầm và lỗ ty neo xe đúc không đụng cáp PT'],
                        video: [
                            { t: '1. Dựng Vòng vây Cọc ván thép Larsen & Strut', d: 'Chừa khoảng hở thi công 1.2m và kiểm soát thanh chống.' },
                            { t: '2. Mô hình Xe đúc hẫng & Lỗ ty neo tránh cáp PT', d: 'Chạy Interference Check bảo vệ bó cáp DƯL bản nắp.' },
                            { t: '3. Kiểm tra vị trí đứng cẩu & Tầm với lao dầm I33', d: 'Mô phỏng trực quan trên mặt bằng công trường 05.TCTC Cầu Hố Voi.' },
                            { t: '4. Liên kết 4D Timeliner: Lắp dựng → Đổ BT → Tháo dỡ', d: 'Trình diễn phương án thi công thuyết phục Chủ đầu tư.' }
                        ],
                        yt: [{ t: 'Temporary Works BIM Cofferdam Sheet Pile & Bridge Launching 4D', url: 'https://www.youtube.com/results?search_query=Revit+Navisworks+4D+bridge+temporary+works+cofferdam+launching+gantry', src: 'Contractor BIM' }],
                        inputs: [
                            { name: 'TempWorks_4D_Sequence_6_5.csv', type: 'CSV Trình tự 4D Tạm', content: 'Task_ID,Element_WBS,Action_4D,Start_Week,End_Week\nTW01,COFFERDAM-M1,Construct,W01,W03\nTW02,STRUT-M1,Construct,W03,W04\nPM01,FOOTING-M1,Construct,W05,W07\nTW03,COFFERDAM-M1,Demolish,W10,W11\n', mime: 'text/csv', bom: true },
                            { name: 'starter_tempworks_6_5.txt', type: 'Khung bài làm', content: '# TODO: Nêu 4 hạng mục kết cấu tạm chính, lý do tách file riêng và 2 va chạm nguy hiểm cần check 3D\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu lý do tách file/Workset `Temporary Works` khỏi kết cấu vĩnh cửu.', 'Nêu các hạng mục: `Cofferdam (Cọc ván thép + Strut)`, `Xe đúc hẫng (Form Traveller)` / `Giá lao dầm` và `Cần cẩu`.', 'Nêu kiểm tra va chạm 3D giữa `lỗ ty neo xe đúc` với `cáp PT` và `Strut` với thép chờ trụ.'],
                        starter: `# Chiến lược BIM Kết cấu tạm & Thi công 4D:\n`,
                        buggy: `Vẽ cọc ván thép chung Workset với bệ mố để cộng chung khối lượng thép thanh toán.`,
                        perfect: `1. Tách riêng file/Workset 06_Temporary_Works để không trộn BOQ kết cấu vĩnh cửu và dễ quản lý lắp dựng/tháo dỡ 4D.\n2. Dựng 3D Vòng vây cọc ván thép Cofferdam (chừa 1.0-1.5m quanh bệ) + Hệ chống Strut, Xe đúc hẫng (Form Traveller), Giá lao dầm và Cần cẩu.\n3. Check Clash 3D: hệ chống Strut không cấn thép chờ trụ, lỗ ty neo xe đúc không đâm ống gen cáp PT bản nắp.`,
                        rubric: [
                            { l: 'Tách riêng Temporary Works khỏi BOQ vĩnh cửu', w: 30, fn: c => /(tách|Workset|file riêng)/i.test(c) && /(BOQ|4D|vĩnh cửu)/i.test(c), h: 'Tách riêng Temporary Works để sạch BOQ và chạy 4D' },
                            { l: 'Đủ Cofferdam, Strut, Xe đúc / Giá lao dầm', w: 35, fn: c => /(Cofferdam|cọc ván|Larsen)/i.test(c) && /(Strut|chống)/i.test(c) && /(xe đúc|Form\s*Traveller|lao dầm|cẩu)/i.test(c), h: 'Nêu đủ Cofferdam, Strut và Xe đúc/Giá lao dầm' },
                            { l: 'Check Clash ty neo vs PT & Strut vs thép trụ', w: 35, fn: c => /(Clash|va chạm|đụng|cấn)/i.test(c) && /(PT|cáp|thép)/i.test(c), h: 'Kiểm tra va chạm lỗ ty neo với cáp PT và Strut với thép chờ' }
                        ]
                    },
                    {
                        id: '6.6',
                        title: 'Cốt Thép Phức Tạp LOD 400 (Free-Form Rebar & Rebar Constraints): Đốt K0 & Nút Giao Mố Xiên',
                        subtitle: 'Đỉnh cao tay nghề triển khai cốt thép 3D cầu đường: xử lý đốt K0 đỉnh trụ có mật độ thép 260–320 kg/m³, khóa Rebar Constraints bám mặt bê tông vát 2 phương và kiểm soát hành lang đầm dùi (Vibrator Clearance).',
                        manual: 'Đặt từng thanh thép đơn lẻ cho khối bê tông vát 2 phương ở đốt K0 mất cả tuần; khi chỉnh góc vát 1 chút là toàn bộ thanh thép bung hết ra ngoài bê tông.',
                        pro: 'Dùng Free-Form Rebar (Aligned & Surface Distribution) kết hợp Edit Constraints khóa chặt đầu thanh thép theo lớp bảo vệ bê tông và kiểm tra khoảng hở thông thủy đầm dùi ≥ 75mm.',
                        svg: 'rebar_k0_lod400',
                        svgCap: 'Cốt thép LOD 400 Đốt K0: Kiểm soát Clear Spacing, Hành lang đầm dùi & Ống gen PT',
                        shortcuts: ['Free-Form Rebar (Surface / Aligned)', 'Edit Constraints', 'Show Unobscured in 3D'],
                        theory: `<p><strong>1. Đốt K0 — "Bãi chiến trường" cốt thép dày đặc nhất của công trình cầu:</strong> Tại đốt K0 trên đỉnh trụ cầu đúc hẫng, có tới <strong>6 hệ kết cấu giao cắt cùng 1 chỗ</strong>: (1) Thép chủ D32–D40 từ thân trụ đâm lên, (2) Thép chủ bản nắp &amp; bản đáy dầm hộp, (3) 20–30 ống gen cáp DƯL Ø100mm, (4) Vách ngăn đặc + lỗ thăm người chui, (5) Ụ kích nâng tạm &amp; Gối chậu, (6) Lỗ ty neo khóa cứng tạm đỉnh trụ!</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2 text-xs">
                            <div class="font-extrabold text-rose-900">Quy trình 4 bước xử lý Cốt thép LOD 400 Đốt K0 &amp; Nút giao phức tạp:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>Ưu tiên thứ tự bố trí từ "Lớn → Nhỏ" (Priority Order):</strong> (1) Đặt cố định Ống gen cáp PT + Hốc neo + Lỗ ty neo trước → (2) Đặt thép chủ đường kính lớn D32–D40 (nối Coupler) → (3) Đặt thép vách ngăn &amp; thép xoắn chống nứt cục bộ → (4) Cuối cùng mới rải thép đai &amp; thép phụ tránh cấn!</li>
                                <li><strong>Kỹ thuật <code>Free-Form Rebar → Surface / Aligned</code>:</strong> Với sườn dầm vát cong 2 phương và tường cánh mố xiên, dùng <code>Aligned</code> chọn bề mặt nghiêng và đường dẫn 3D để Revit tự tính chiều dài biến thiên từng thanh và gom nhóm <code>Varying Rebar Set</code> gọn sạch trên bảng BBS!</li>
                                <li><strong>Khóa <code>Edit Constraints</code> chuẩn xác:</strong> Khóa mặt đầu thanh thép vào mặt Cover bê tông hoặc vào thanh thép lớp ngoài (<code>To Another Bar</code>) để khi thay đổi đường kính thép từ D25 lên D32, lớp thép bên trong tự động dịch vào không bị đâm xuyên nhau.</li>
                                <li><strong>Kiểm tra Hành lang Ống Đầm Dùi (<code>Clear Spacing &amp; Vibrator Pocket</code>):</strong> Đảm bảo khe hở thông thủy giữa các thanh thép <code>S_clear ≥ max(1.5d, 1.5·D_max đá, 40mm)</code> và chừa các khe thả vòi đầm dùi Ø60–Ø75mm (<code>75–100mm</code>) cách nhau mỗi <code>0.8–1.0m</code> — dựng 1 khối trụ ảo Ø80mm kiểm tra thả lọt từ đỉnh xuống đáy đốt K0!</li>
                            </ol>
                        </div>`,
                        pitfall: 'Nếu không kiểm tra khoảng hở đầm dùi 3D ở đốt K0 và bầu đầu dầm, bê tông mác cao C50 khi đổ sẽ bị rỗ tổ ong (Honeycombing) bên dưới các bó ống gen PT — một lỗi cực kỳ nghiêm trọng có thể phải đục bỏ hoặc bơm keo Epoxy gia cường toàn bộ đỉnh trụ!',
                        snippetTitle: 'lod400_k0_rebar_priority_rules.txt',
                        snippet: `THỨ TỰ ƯU TIÊN BỐ TRÍ LOD 400 VÙNG NÚT GIAO DÀY ĐẶC (ĐỐT K0 / XÀ MŨ):\n1. Cố định trước: Ống gen cáp PT (Ø85-115mm) + Hốc neo + Lỗ ty neo tạm\n2. Thép chủ lớn:  D32-D40 (Dùng Coupler so le 50%, khóa Rebar Constraints To Bar)\n3. Thép cục bộ:   Bursting Spiral sau neo + Lưới thép trên gối chậu\n4. Thép đai/phụ:  Free-Form Rebar (Aligned/Surface) tạo Varying Rebar Set\n5. QA/QC Đầm dùi: S_clear >= max(1.5*d, 1.5*D_agg, 40mm) | Khe đầm dùi >= 75-100mm!`,
                        quiz: { q: 'Trong quy trình bố trí LOD 400 cho vùng nút giao dày đặc như Đốt K0, thứ tự ưu tiên đặt đối tượng nào là đúng chuẩn nhất?', opts: ['Đặt thép đai D10 trước rồi mới đặt ống gen cáp PT', 'Cố định Ống gen cáp PT & Hốc neo trước → Thép chủ D32–D40 → Thép cục bộ sau neo → Thép đai/phụ sau cùng', 'Đặt ngẫu nhiên miễn đủ số lượng', 'Không cần dựng ống gen PT'], ans: 1, exp: 'Ống gen cáp PT có bán kính cong nghiêm ngặt không thể uốn né tùy tiện nên bắt buộc cố định đầu tiên, sau đó đến thép chủ lớn rồi mới đến thép đai.' },
                        quizzes: [
                            { q: 'Thứ tự ưu tiên bố trí đúng chuẩn tại vùng nút giao dày đặc Đốt K0 là gì?', opts: ['Thép đai → Thép chủ → Cáp PT', 'Ống gen PT & Hốc neo → Thép chủ D32–D40 → Thép cục bộ vùng neo → Thép đai/phụ', 'Thép phụ → Cáp PT', 'Bất kỳ thứ tự nào'], ans: 1, exp: 'Cố định đối tượng có quỹ đạo cứng và kích thước lớn nhất (Ống gen PT) trước giúp tránh hàng loạt xung đột dây chuyền.' },
                            { q: 'Công thức kiểm tra khoảng hở thông thủy tối thiểu (Clear Spacing) giữa các thanh thép chịu lực đảm bảo bê tông chui lọt không rỗ tổ ong là gì?', opts: ['S_clear ≥ 5 mm', 'S_clear ≥ max(1.5d, 1.5·D_max cốt liệu, 40mm)', 'S_clear ≥ 10 mm', 'Không có giới hạn'], ans: 1, exp: 'Theo TCVN 11823 / AASHTO LRFD, khe hở thông thủy phải đủ lớn để đá dăm lớn nhất (D_max) và vữa bê tông chảy lọt hoàn toàn.' },
                            { q: 'Lợi ích của việc khóa Rebar Constraint kiểu "To Another Bar" giữa lớp thép lớp 2 với lớp thép lớp 1 là gì?', opts: ['Đổi màu thép', 'Khi thay đổi đường kính lớp thép ngoài (vd D25→D32), lớp thép trong tự động dịch chuyển không bao giờ bị đâm trùng vào nhau', 'Xóa thép thừa', 'Giảm trọng lượng thép'], ans: 1, exp: 'Constraint To Another Bar giữ tiếp xúc/khoảng hở chính xác giữa các lớp thép khi thiết kế thay đổi đường kính.' }
                        ],
                        qaqc: ['Tuân thủ thứ tự ưu tiên: PT Ducts → Thép chủ → Thép neo → Thép đai', 'Dùng Free-Form Varying Rebar Set cho bề mặt vát cong 2 phương', 'Kiểm tra đạt chuẩn Clear Spacing và chừa khe đầm dùi Ø75–100mm sạch 0 Clash'],
                        video: [
                            { t: '1. Giải phẫu 6 lớp đối tượng giao nhau tại Đốt K0', d: 'Sắp xếp thứ tự ưu tiên từ ống gen PT đến thép đai.' },
                            { t: '2. Free-Form Rebar (Aligned & Surface) biến thiên', d: 'Tự động gom nhóm Varying Rebar Set lên bảng BBS.' },
                            { t: '3. Khóa Edit Constraints (Cover & To Another Bar)', d: 'Chống đâm xuyên khi cập nhật đường kính thép.' },
                            { t: '4. Thả khối trụ ảo Ø80mm kiểm tra hành lang đầm dùi', d: 'Nghiệm thu khả năng thi công đổ bê tông thực tế không rỗ.' }
                        ],
                        yt: [{ t: 'Revit Free-Form Rebar Aligned Surface & Constraints Bridge Pier', url: 'https://www.youtube.com/results?search_query=Revit+Free+Form+Rebar+Aligned+Surface+Constraints+bridge+tutorial', src: 'Rebar LOD 400' }],
                        inputs: [
                            { name: 'K0_ClearSpacing_Check_6_6.csv', type: 'CSV Kiểm soát Đầm dùi', content: 'Zone,Bar_Dia_mm,Dmax_Agg_mm,Min_Clear_mm,Actual_Clear_mm,Vibrator_Pocket_mm\nTopSlab_K0,32,20,48,68,90 (OK)\nWeb_AnchorZone,25,20,40,55,80 (OK)\nPier_Cap_Junction,36,20,54,60,85 (OK)\n', mime: 'text/csv', bom: true },
                            { name: 'starter_k0_rebar_6_6.txt', type: 'Khung bài làm', content: '# TODO: Nêu thứ tự ưu tiên bố trí LOD 400 đốt K0, kỹ thuật Free-Form Rebar/Constraints và công thức Clear Spacing\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu đúng thứ tự ưu tiên: `PT Ducts` → `Thép chủ` → `Thép cục bộ neo` → `Thép đai`.', 'Nêu kỹ thuật `Free-Form Rebar` (`Aligned`/`Surface`) và `Edit Constraints`.', 'Nêu kiểm tra khoảng hở thông thủy `Clear Spacing` & khe đầm dùi (`>= 75mm`).'],
                        starter: `# Quy trình Cốt thép LOD 400 Đốt K0:\n`,
                        buggy: `Đặt thép đai trước rồi nhồi ống gen cáp PT đè lên, không cần chừa khe thả vòi đầm dùi.`,
                        perfect: `1. Thứ tự ưu tiên: Ống gen cáp PT + Hốc neo -> Thép chủ D32-D40 -> Thép xoắn cục bộ sau neo -> Thép đai/phụ.\n2. Dùng Free-Form Rebar (Aligned/Surface) tạo Varying Rebar Set và khóa Edit Constraints (To Cover / To Another Bar).\n3. Kiểm tra khoảng hở thông thủy Clear Spacing >= max(1.5d, 1.5*D_max, 40mm) và chừa hành lang thả vòi đầm dùi >= 75-100mm.`,
                        rubric: [
                            { l: 'Thứ tự ưu tiên PT Ducts → Thép chủ → Thép đai', w: 35, fn: c => /(PT|ống gen)/i.test(c) && /(Thép chủ|D32)/i.test(c) && /(thép đai|đai)/i.test(c), h: 'Cố định Ống gen PT trước, sau đó thép chủ và cuối cùng thép đai' },
                            { l: 'Free-Form Rebar & Edit Constraints', w: 35, fn: c => /Free-Form/i.test(c) && /Constraint/i.test(c), h: 'Dùng Free-Form Rebar và Edit Constraints' },
                            { l: 'Clear Spacing & Khe đầm dùi >= 75mm', w: 30, fn: c => /(Clear\s*Spacing|thông thủy|1\.5)/i.test(c) && /(đầm dùi|75|80|100)/i.test(c), h: 'Kiểm soát Clear Spacing và hành lang đầm dùi >= 75-100mm' }
                        ]
                    }
                ]
            },
            {
                name: 'Module 3: OpenBIM Hạ Tầng IFC 4.3 (buildingSMART) & Đồ Án Tổng Hợp',
                lessons: [
                    {
                        id: '6.7',
                        title: 'OpenBIM Hạ Tầng với IFC 4.3 (IfcBridge, IfcRoad, IfcAlignment) & Mapping Property Sets',
                        subtitle: 'Chạm chuẩn mực quốc tế buildingSMART IFC 4.3 ADD2 (ISO 16739-1:2024): thực hành kiểm toán trên file mẫu thật quốc tế (Viadotto Acerno & Chesapeake Bay Bridge-Tunnel), cấu hình Revit IFC 4.3 Export Mapping và IfcProjectedCRS VN-2000.',
                        manual: 'Xuất file IFC 2x3 cũ khiến toàn bộ Mố, Trụ, Dầm cầu, Gối cầu bị gom chung vào 1 đống IfcBuildingElementProxy vô nghĩa, mất sạch mã WBS và sai lệch tọa độ VN-2000.',
                        pro: 'Cấu hình bảng ánh xạ Revit → IFC 4.3 (`IfcBridge`, `IfcBridgePart`, `IfcBearing`, `IfcAlignment`), xuất kèm User-Defined Property Sets (`Pset_BridgeCommon`) và xác thực Schema bằng buildingSMART Validation Service / BIMvision.',
                        svg: 'ifc43_schema',
                        svgCap: 'Cây phân cấp OpenBIM IFC 4.3 Hạ tầng: IfcBridge · IfcAlignment · IfcRoad · IfcProjectedCRS',
                        shortcuts: ['File → Export → IFC (IFC 4.3)', 'IfcExportAs Parameter', 'Export User-Defined Psets'],
                        theory: `<p><strong>1. Cuộc cách mạng OpenBIM IFC 4.3 (ISO 16739-1:2024) cho Cầu Đường:</strong> Trước năm 2024, IFC 2x3 và IFC 4 chỉ được thiết kế cho nhà dân dụng (<code>IfcBuilding</code>). <strong>IFC 4.3 ADD2</strong> là chuẩn quốc tế đầu tiên hỗ trợ bản địa cho hạ tầng giao thông với các thực thể: <code>IfcBridge</code>, <code>IfcBridgePart</code> (<code>ABUTMENT</code>, <code>PIER</code>, <code>SUPERSTRUCTURE</code>, <code>DECK</code>), <code>IfcRoad</code>, <code>IfcAlignment</code> và <code>IfcGeotechnicalStratum</code>.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
                            <div class="font-extrabold text-teal-900">Quy trình 5 bước Xuất &amp; Kiểm toán IFC 4.3 từ Revit chuẩn buildingSMART:</div>
                            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>Cài đặt Revit IFC Exporter mới nhất (Revit 2024–2026):</strong> Chọn schema <code>IFC4.3.2.0 (IFC4X3_ADD2)</code> trong <code>File → Export → IFC → Modify Setup</code>.</li>
                                <li><strong>Ánh xạ thực thể chuẩn bằng Shared Parameter <code>IfcExportAs</code>:</strong> Thay vì để xuất ra <code>IfcBuildingElementProxy</code>, gắn rõ giá trị <code>IfcBridgePart.ABUTMENT</code> (Mố), <code>IfcBridgePart.PIER</code> (Trụ), <code>IfcBeam.GIRDER_SEGMENT</code> (Dầm I33/Hộp), <code>IfcBearing</code> (Gối cầu), <code>IfcPile.BORED</code> (Cọc khoan nhồi).</li>
                                <li><strong>Ánh xạ Property Sets (User-Defined Psets):</strong> Tạo file text <code>Pset_InfraBIM_Bridge.txt</code> ánh xạ toàn bộ Shared Parameters của dự án (<code>WBS_Pour_Sequence</code>, <code>Uniclass_Ss_Code</code>, <code>Concrete_Grade</code>) sang nhóm thuộc tính IFC chuẩn.</li>
                                <li><strong>Bảo toàn Hệ Tọa Độ VN-2000 (<code>IfcProjectedCRS</code>):</strong> Trong tab <em>General → Coordinate Base</em> chọn <code>Survey Point</code> (và điền thông tin Geo-referencing) để khi mở file IFC chung với dữ liệu GIS / Civil 3D sẽ khớp 0.0mm.</li>
                                <li><strong>Kiểm toán (Validation) trên hồ sơ mẫu quốc tế:</strong> Tải bộ mẫu mở chính thức <strong>Viadotto Acerno</strong> &amp; <strong>Chesapeake Bay Bridge-Tunnel</strong> từ GitHub buildingSMART (có link trực tiếp trong tab <em>Hồ sơ dự án chuẩn</em>) để so sánh cấu trúc cây IFC 4.3 trên BIMvision / Solibri / IDS!</li>
                            </ol>
                        </div>`,
                        pitfall: 'Sai lầm lớn nhất khi bàn giao file IFC: chỉ bấm Export IFC rồi gửi thẳng cho Chủ đầu tư mà KHÔNG mở lại bằng trình xem IFC độc lập (BIMvision / Solibri / BlenderBIM)! 90% trường hợp xuất lần đầu đều bị mất Shared Parameters hoặc sai hướng True North do quên tick Export User Defined Property Sets.',
                        snippetTitle: 'Pset_InfraBIM_IFC43_Mapping.txt',
                        snippet: `# FILE ÁNH XẠ USER-DEFINED PROPERTY SETS CHO REVIT -> IFC 4.3:\nPropertySet: Pset_InfraBIM_BridgeCommon  I  IfcBridgePart,IfcBeam,IfcPile,IfcBearing\n  WBS_Pour_Sequence    Text    WBS_Pour_Sequence\n  Uniclass_Ss_Code     Text    Uniclass_Ss_Code\n  Concrete_Grade       Text    Concrete_Grade\n  Design_Standard      Text    TCVN_11823_2017\n# GÁN THAM BIẾN IfcExportAs TRONG REVIT:\n# Mố -> IfcBridgePart.ABUTMENT | Trụ -> IfcBridgePart.PIER | Cọc -> IfcPile.BORED`,
                        quiz: { q: 'Trong chuẩn OpenBIM IFC 4.3, thực thể nào được sử dụng để mô tả chính xác phân bộ Mố cầu và Trụ cầu thay cho IfcBuildingElementProxy cũ?', opts: ['IfcDoor / IfcWindow', 'IfcBridgePart (ABUTMENT / PIER)', 'IfcFurniture', 'IfcRoof'], ans: 1, exp: 'IFC 4.3 bổ sung thực thể IfcBridge và IfcBridgePart với các PredefinedType như ABUTMENT, PIER, SUPERSTRUCTURE, DECK.' },
                        quizzes: [
                            { q: 'Thực thể chuẩn trong IFC 4.3 đại diện cho các bộ phận Mố cầu / Trụ cầu / Kết cấu phần trên là gì?', opts: ['IfcWall', 'IfcBridgePart (ABUTMENT, PIER, SUPERSTRUCTURE)', 'IfcSpace', 'IfcStair'], ans: 1, exp: 'IfcBridgePart phân cấp chính xác không gian và kết cấu cầu trong chuẩn ISO 16739-1:2024 (IFC 4.3).' },
                            { q: 'Tham biến đặc biệt nào trong Revit cho phép ép chính xác một Family bất kỳ xuất sang đúng loại thực thể IFC 4.3 mong muốn (vd IfcPile.BORED)?', opts: ['Comments', 'IfcExportAs (kèm IfcExportType)', 'Phase Created', 'Workset'], ans: 1, exp: 'Revit IFC Exporter đọc trực tiếp giá trị trong Shared Parameter IfcExportAs để ánh xạ thực thể IFC chuẩn xác.' },
                            { q: 'Bước kiểm toán bắt buộc ngay sau khi xuất file .IFC từ Revit trước khi gửi lên CDE là gì?', opts: ['Đổi đuôi thành .zip', 'Mở kiểm tra trực tiếp file .IFC trên phần mềm đọc độc lập (BIMvision / Solibri / Bonsai) để xác minh hình học, tọa độ IfcProjectedCRS và 100% Property Sets', 'Xóa file .rvt gốc', 'Đổi tên không cần mở'], ans: 1, exp: 'Kiểm tra chéo trên viewer độc lập đảm bảo file IFC sạch 0 Proxy thừa, đúng tọa độ và giữ đủ thuộc tính Psets.' }
                        ],
                        qaqc: ['Xuất đúng Schema IFC 4.3 với 0% cấu kiện cầu bị rơi vào IfcBuildingElementProxy', 'Đã ánh xạ 100% WBS, Uniclass, Concrete_Grade vào User-Defined Property Sets', 'Đã kiểm toán ngược file .IFC bằng BIMvision / Solibri khớp tọa độ Survey Point'],
                        video: [
                            { t: '1. Soi cây cấu trúc IFC 4.3 Viadotto Acerno thật', d: 'Mở file mẫu buildingSMART phân tích IfcBridge & IfcAlignment.' },
                            { t: '2. Gắn tham biến IfcExportAs cho Cầu Hố Voi', d: 'Loại bỏ hoàn toàn lỗi IfcBuildingElementProxy.' },
                            { t: '3. Tạo file Pset Mapping & Cấu hình Survey Point', d: 'Giữ nguyên 100% Shared Parameters và tọa độ VN-2000.' },
                            { t: '4. Kiểm toán chéo trên BIMvision / IDS', d: 'Xác thực bàn giao OpenBIM đạt chuẩn quốc tế.' }
                        ],
                        yt: [{ t: 'buildingSMART Official: IFC 4.3 for Bridges & Roads Explained', url: 'https://www.youtube.com/results?search_query=buildingSMART+IFC+4.3+bridge+road+Revit+export+mapping', src: 'buildingSMART' }],
                        inputs: [
                            { name: 'Pset_Bridge_IFC43_Mapping_6_7.txt', type: 'TXT Mapping IFC 4.3', content: 'PropertySet:\tPset_InfraBIM_Bridge\tI\tIfcBridgePart,IfcBeam,IfcPile,IfcBearing\n\tWBS_Pour_Sequence\tText\tWBS_Pour_Sequence\n\tUniclass_Ss_Code\tText\tUniclass_Ss_Code\n\tConcrete_Grade\tText\tConcrete_Grade\n', mime: 'text/plain', bom: false },
                            { name: 'starter_ifc43_6_7.txt', type: 'Khung bài làm', content: '# TODO: Trình bày cấu hình xuất IFC 4.3 từ Revit (IfcExportAs, User-Defined Psets, Survey Point & Kiểm toán chéo)\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu ánh xạ `IfcExportAs` sang các thực thể `IFC 4.3` (`IfcBridgePart`, `IfcPile`, `IfcBearing`).', 'Nêu tạo file ánh xạ `User-Defined Property Sets` và chọn `Survey Point` giữ tọa độ VN-2000.', 'Nêu bước kiểm toán chéo trên phần mềm đọc IFC độc lập (`BIMvision` / `Solibri`).'],
                        starter: `# Quy trình Xuất & Kiểm toán OpenBIM IFC 4.3:\n`,
                        buggy: `Xuất mặc định IFC 2x3 để tất cả thành IfcBuildingElementProxy rồi gửi ngay không cần mở kiểm tra.`,
                        perfect: `1. Chọn Schema IFC 4.3 và gắn tham biến IfcExportAs (IfcBridgePart.ABUTMENT, IfcBridgePart.PIER, IfcPile.BORED, IfcBearing) tránh lỗi Proxy.\n2. Tạo file ánh xạ User-Defined Property Sets đưa WBS, Uniclass, Concrete_Grade sang Pset và đặt Coordinate Base = Survey Point (VN-2000).\n3. Kiểm toán chéo file .IFC trên BIMvision/Solibri xác nhận sạch hình học và đủ 100% thuộc tính.`,
                        rubric: [
                            { l: 'IfcExportAs & Thực thể IFC 4.3 (IfcBridgePart)', w: 40, fn: c => /IfcExportAs/i.test(c) && /IfcBridge/i.test(c), h: 'Dùng IfcExportAs ánh xạ sang IfcBridge / IfcBridgePart' },
                            { l: 'User-Defined Psets & Survey Point VN-2000', w: 35, fn: c => /(Pset|Property\s*Set)/i.test(c) && /Survey\s*Point/i.test(c), h: 'Xuất User-Defined Property Sets và giữ tọa độ Survey Point' },
                            { l: 'Kiểm toán chéo BIMvision / Solibri', w: 25, fn: c => /(BIMvision|Solibri|Bonsai|kiểm toán|kiểm tra)/i.test(c), h: 'Mở kiểm toán lại file IFC trên phần mềm độc lập' }
                        ]
                    },
                    {
                        id: '6.8',
                        title: 'Đồ Án Tổng Hợp Cuối Khóa (Capstone): Triển Khai Trọn Gói Dự Án Cầu Vượt Từ A→Z Chuẩn Quốc Tế',
                        subtitle: 'Tổng hợp toàn bộ 6 khóa học vào 1 dự án hoàn chỉnh: từ Đọc EIR/BEP → Dựng Cầu từ Civil 3D/Revit/Dynamo → Cốt thép LOD 400 & Coupler → Clash Navisworks & 4D → Đối soát BOQ < 2% → Phát hành Bản vẽ TCVN & Bàn giao IFC 4.3.',
                        manual: 'Học rời rạc từng lệnh lẻ tẻ nhưng không kết nối được thành 1 quy trình khép kín để tự tin nhận vai trò BIM Lead / BIM Coordinator trên dự án thật.',
                        pro: 'Thực hiện trọn bộ 8 Cổng Nghiệm Thu (Quality Gates G1→G8) chuẩn quốc tế trên Hồ sơ Cầu Hố Voi / Cầu Suối Chợ N2 hoặc Cầu Dầm Thép FHWA — tạo ra Portfolio năng lực thuyết phục mọi nhà tuyển dụng & Chủ đầu tư.',
                        svg: 'ifc43_schema',
                        svgCap: '8 Cổng Nghiệm Thu (Quality Gates G1–G8) hoàn thiện Đồ án Capstone BIM Cầu Đường',
                        shortcuts: ['Portfolio BIM PDF', 'ISO 19650 [A2][C01]', 'IFC 4.3 + BOQ + 4D'],
                        theory: `<p><strong>Chúc mừng bạn đã đi tới bài tổng hợp cuối cùng của hệ sinh thái InfraBIM Pro Academy!</strong> Để chứng minh năng lực tương đương <strong>Senior Structural/Bridge BIM Engineer</strong>, đồ án tốt nghiệp của bạn cần vượt qua đủ <strong>8 Cổng Nghiệm Thu (Quality Gates)</strong>:</p>
                        <table class="eng-table">
                            <thead><tr><th>Cổng</th><th>Hạng mục Bàn giao (Deliverable)</th><th>Tiêu chí Đạt chuẩn (Acceptance Criteria)</th></tr></thead>
                            <tbody>
                                <tr><td><strong>G1</strong></td><td>BEP, MIDP &amp; Bridge Template (.rte)</td><td>Đủ 5 Worksets, đặt tên ISO 19650, khóa 1 file SharedParameters.txt</td></tr>
                                <tr><td><strong>G2</strong></td><td>Tọa độ VN-2000 &amp; Federated Model</td><td>Bán kính &lt; 33km Internal Origin, tách Sub/Super/Rebar mỗi file &lt; 300MB</td></tr>
                                <tr><td><strong>G3</strong></td><td>Mô hình LOD 350 (Mố/Trụ/Đá kê/Dầm/Phụ kiện)</td><td>Đúng cao độ đá kê gối (H ≥ 150mm), bám siêu cao &amp; địa tầng mũi cọc</td></tr>
                                <tr><td><strong>G4</strong></td><td>Cốt thép LOD 400, Coupler &amp; PT Ducts</td><td>Đúng Shape Code BS 8666/TCVN, Lookup Table Coupler, 0 Clash PT/Thép</td></tr>
                                <tr><td><strong>G5</strong></td><td>Tự động hóa Dynamo / pyRevit</td><td>Tối thiểu 1 Graph Dynamo Player hoặc Script pyRevit rải cấu kiện/gán WBS</td></tr>
                                <tr><td><strong>G6</strong></td><td>Phối hợp Clash Detection &amp; 4D Timeliner</td><td>0 lỗi P1 (Hard Clash / Tĩnh không), mô phỏng 4D đúng 05.TCTC</td></tr>
                                <tr><td><strong>G7</strong></td><td>Bộ Bản vẽ TCVN (GA + Shop BBS) &amp; BOQ 5D</td><td>Xuất DWG Shared Coordinates, sai số BOQ so với 06.THKL &lt; 2.0%</td></tr>
                                <tr><td><strong>G8</strong></td><td>Bàn giao OpenBIM IFC 4.3 &amp; Model Health</td><td>0 Imported CAD, &lt; 100 Warnings, 0% ô WBS/Uniclass trống, sạch Proxy IFC</td></tr>
                            </tbody>
                        </table>`,
                        pitfall: 'Đừng chờ hoàn hảo mới bắt đầu làm Portfolio! Hãy chụp lại 6 hình ảnh sắc nét nhất của mô hình bạn tự dựng (3D Color-by-Grade, 3D Exploded Rebar + Coupler, Clash Report, 4D Sequence, Bảng đối soát BOQ < 2% và Bản vẽ A1 PDF) đóng thành 1 file PDF 10 trang — đó là tấm hộ chiếu sự nghiệp giá trị nhất của một kỹ sư BIM!',
                        snippetTitle: 'capstone_8_quality_gates_checklist.txt',
                        snippet: `HỒ SƠ BÀN GIAO ĐỒ ÁN CAPSTONE BIM CẦU ĐƯỜNG (G1 -> G8):\n- G1: BEP + MIDP + Bridge_Template.rte + SharedParameters.txt\n- G2: Master_VN2000 + Substructure.rvt + Superstructure.rvt + Rebar.rvt (<300MB/file)\n- G3: Mô hình LOD 350 khớp tọa độ, cao độ đá kê gối & địa tầng\n- G4: Cốt thép LOD 400 + Coupler + PT Ducts (0 Clash, đủ khe đầm dùi)\n- G5: 01 Công cụ Dynamo Player hoặc pyRevit tự động hóa WBS/Cọc/Dầm\n- G6: Báo cáo Clash Navisworks (0 P1) + Video 4D tiến độ thi công\n- G7: Bộ bản vẽ PDF/DWG (Shared Coords) + Bảng đối soát BOQ sai số < 2%\n- G8: File OpenBIM IFC 4.3 (0 Proxy, đủ Psets) + Audit Health >= 90/100`,
                        quiz: { q: 'Trong 8 Cổng Nghiệm Thu (Quality Gates) bàn giao dự án BIM Cầu Đường chuẩn quốc tế, mức sai số đối soát BOQ giữa mô hình Revit và hồ sơ TKKT gốc phải đạt ngưỡng nào?', opts: ['Dưới 20%', 'Dưới 2.0%', 'Dưới 50%', 'Không cần đối soát'], ans: 1, exp: 'Ngưỡng sai số QA/QC chuẩn quốc tế và thực chiến dự án cầu đường cho BOQ bê tông/thép từ mô hình LOD 350–400 là < 2.0%.' },
                        quizzes: [
                            { q: 'Ngưỡng sai số đối soát BOQ giữa mô hình Revit LOD 350–400 và hồ sơ 06.THKL gốc đạt chuẩn QA/QC là bao nhiêu?', opts: ['< 15%', '< 2.0%', '< 30%', 'Bất kỳ'], ans: 1, exp: 'Sai số < 2.0% chứng minh mô hình dựng chính xác hình học, không bị trùng lặp hay thiếu cấu kiện.' },
                            { q: 'Tiêu chí nào sau đây BẮT BUỘC phải bằng 0 trước khi phát hành hồ sơ thi công trạng thái [A2][C01]?', opts: ['Số lượng Sheet', 'Số lượng Va chạm nghiêm trọng P1 (Hard Clash / Tĩnh không) và số file Imported CAD rác', 'Số lượng Family', 'Số lượng thanh thép'], ans: 1, exp: 'Mô hình phát hành thi công phải đạt 0 lỗi P1 và 0 Imported CAD để đảm bảo sức khỏe file và an toàn hiện trường.' },
                            { q: 'Gói bàn giao chuẩn mực nhất khẳng định năng lực Senior BIM Bridge Engineer khi ứng tuyển dự án trong nước & quốc tế gồm những gì?', opts: ['Chỉ 1 ảnh render mặt cầu', 'Portfolio kỹ thuật gồm: Federated Model + 3D Rebar/Coupler/PT + Tool Dynamo/pyRevit + Clash/4D + BOQ <2% + File IFC 4.3 sạch', 'Chỉ bảng Excel', 'Chỉ file CAD 2D'], ans: 1, exp: 'Một Portfolio thể hiện đầy đủ quy trình kỹ thuật khép kín từ dựng hình, tự động hóa đến phối hợp và bàn giao OpenBIM tạo lợi thế tuyệt đối.' }
                        ],
                        qaqc: ['Hoàn thành đủ 8 Cổng Nghiệm Thu G1 → G8 trên ít nhất 1 dự án cầu thật', 'Đạt 0 lỗi Clash P1, 0 Imported CAD và sai số BOQ < 2.0%', 'Xuất hoàn chỉnh Portfolio PDF + File OpenBIM IFC 4.3'],
                        video: [
                            { t: '1. Tổng quan 8 Cổng Nghiệm Thu (G1 → G8)', d: 'Liên kết toàn bộ kiến thức từ Khóa 1 đến Khóa 6.' },
                            { t: '2. Kiểm toán chéo Mô hình, BOQ & IFC 4.3', d: 'Chạy checklist toàn diện trước khi đóng gói bàn giao.' },
                            { t: '3. Cách trình bày Portfolio BIM thu hút nhà tuyển dụng', d: 'Chọn 6 góc nhìn kỹ thuật giá trị nhất thay vì ảnh render sáo rỗng.' },
                            { t: '4. Nộp Đồ án & Nhận Chứng chỉ Hoàn thành', d: 'Nộp link Google Drive hồ sơ Capstone và in Chứng chỉ Academy.' }
                        ],
                        yt: [{ t: 'Infrastructure BIM Portfolio & ISO 19650 Bridge Delivery Case Study', url: 'https://www.youtube.com/results?search_query=Bridge+BIM+case+study+ISO+19650+IFC+4.3+4D+5D+Revit', src: 'BIM Capstone' }],
                        inputs: [
                            { name: 'Capstone_8_Quality_Gates_Checklist.csv', type: 'CSV Checklist G1-G8', content: 'Gate,Deliverable,Target_KPI,Status\nG1,BEP + Template .rte,100% ISO 19650,Pending\nG2,Federated VN-2000,<300MB/file,Pending\nG4,Rebar + Coupler + PT,0 Clash & Clear Spacing OK,Pending\nG7,BOQ vs 06.THKL,Sai so < 2.0%,Pending\nG8,OpenBIM IFC 4.3,0 Proxy & 0 CAD Import,Pending\n', mime: 'text/csv', bom: true },
                            { name: 'starter_capstone_6_8.txt', type: 'Khung bài làm', content: '# TODO: Trình bày kế hoạch bàn giao 8 Cổng Nghiệm Thu (G1-G8) cho đồ án Capstone Cầu Đường của bạn\n', mime: 'text/plain', bom: false }
                        ],
                        reqs: ['Nêu đủ các mốc chính: `BEP/Template`, `Federated VN-2000`, `LOD 400 (Rebar/Coupler/PT)`, `Tự động hóa Dynamo/pyRevit`.', 'Nêu tiêu chí nghiệm thu `0 Clash P1`, `BOQ sai số < 2%` và `Bản vẽ DWG Shared Coordinates`.', 'Nêu gói bàn giao cuối cùng `OpenBIM IFC 4.3` sạch `Proxy` & `0 Imported CAD`.'],
                        starter: `# Kế hoạch Bàn giao Đồ án Capstone (8 Cổng G1 -> G8):\n`,
                        buggy: `Dựng 1 khối cầu đơn giản không có cốt thép, không đối soát BOQ và không xuất IFC.`,
                        perfect: `1. G1-G2: Lập BEP, Bridge Template .rte, khóa VN-2000 & tách Federated Model < 300MB/file.\n2. G3-G5: Hoàn thiện LOD 350/400 (Mố/Trụ/Đá kê/Dầm/Rebar/Coupler/PT) kết hợp công cụ tự động hóa Dynamo/pyRevit.\n3. G6-G8: Chạy Navisworks đạt 0 Clash P1 & mô phỏng 4D, đối soát BOQ sai số < 2%, xuất DWG Shared Coordinates và bàn giao OpenBIM IFC 4.3 (0 Proxy, 0 Imported CAD).`,
                        rubric: [
                            { l: 'BEP, Federated VN-2000 & LOD 400 + Tự động hóa', w: 35, fn: c => /(BEP|Template)/i.test(c) && /(VN-2000|Federated)/i.test(c) && /(Dynamo|pyRevit)/i.test(c), h: 'Có BEP/Template, Federated VN-2000 và công cụ Dynamo/pyRevit' },
                            { l: '0 Clash P1, 4D & BOQ sai số < 2%', w: 35, fn: c => /(Clash|P1)/i.test(c) && /(2%|2\.0%)/i.test(c), h: 'Đạt 0 Clash P1 và sai số BOQ < 2%' },
                            { l: 'Bàn giao OpenBIM IFC 4.3 sạch Proxy & CAD', w: 30, fn: c => /IFC\s*4\.3/i.test(c) && /(Proxy|CAD)/i.test(c), h: 'Xuất OpenBIM IFC 4.3 sạch Proxy và 0 Imported CAD' }
                        ]
                    }
                ]
            }
        ]
    };

    COURSES.push(courseDynamo, courseAdvancedInfra);
})();
