// InfraBIM Pro Academy v2.0 — 8 New Core Bridge Lessons (2.0..2.13B) + 3 New Building Lessons (4.10..4.12)
(function injectBridgeAndBuildingAdditions() {
    if (typeof COURSES === 'undefined') return;

    const bridge = COURSES.find(c => c.id === 'bridge');
    const building = COURSES.find(c => c.id === 'building');

    const newBridgeLessons = {
        '2.0': {
            id: '2.0',
            freePreview: true,
            title: 'Đọc hiểu Bản vẽ TKKT Cầu Đường, QĐ 258 & Thiết lập Revit Bridge Template (.rte)',
            subtitle: 'Khởi đầu đúng chuẩn 20 năm kinh nghiệm: đọc sơ đồ nhịp, hệ cao độ Quốc gia Hòn Dấu, Bridge Categories Revit 2021–2026 và tạo file Template Cầu (.rte) dùng cho mọi dự án.',
            manual: 'Mở file Default Architectural/Structural Template của nhà dân dụng để dựng cầu khiến thiếu sạch Bridge Categories, sai đơn vị cao độ m/mm, nét in loang lổ và phải làm lại từ đầu ở dự án sau.',
            pro: 'Xây dựng 1 file Master Bridge Template (.rte) chuẩn hóa sẵn Units (mm/m), Survey Point VN-2000, Bridge Categories, View Templates, Object Styles theo TCVN và bộ Schedule đối soát BOQ.',
            svg: 'bridge_template_rte',
            svgCap: 'Kiến trúc 4 trụ cột của Revit Bridge Template (.rte) chuẩn TCVN & QĐ 258/QĐ-TTg',
            shortcuts: ['UN (Project Units)', 'VG / VV (Visibility)', 'TL (Thin Lines)', 'WT (Tile Windows)', 'RP (Ref Plane)'],
            theory: `<p><strong>1. Tiêu chuẩn &amp; Bối cảnh áp dụng:</strong> Tại Việt Nam, theo <strong>Quyết định 258/QĐ-TTg</strong> về lộ trình áp dụng BIM, từ 2025 các công trình giao thông cấp II trở lên bắt buộc áp dụng BIM. Trước khi vẽ khối 3D đầu tiên, kỹ sư cầu đường phải đọc thông 4 bản vẽ gốc của hồ sơ TKKT: <em>Bố trí chung cầu (GA)</em>, <em>Bình đồ định vị cọc/mố/trụ (VN-2000)</em>, <em>Trắc dọc đường đỏ &amp; mực nước thiết kế (Hòn Dấu)</em> và <em>Tổng hợp khối lượng (06.THKL)</em>.</p>
            <div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
                <div class="font-extrabold text-teal-900"><i class="fa-solid fa-list-check mr-1"></i> Quy trình 6 bước thiết lập Bridge Template (.rte) chuẩn quốc tế &amp; TCVN:</div>
                <ol class="list-decimal pl-4 space-y-1.5 text-slate-700 leading-relaxed">
                    <li><strong>Chọn nền Template sạch:</strong> Khởi tạo từ <code>Structural Analysis-DefaultMetric.rte</code> → bấm <code>UN (Project Units)</code> đặt <code>Length = Millimeters (0 dec)</code> cho kích thước cấu kiện, nhưng riêng <strong>Spot Elevation &amp; Level</strong> đặt đơn vị <code>Meters (3 dec, vd +12.540 m)</code> theo hệ cao độ Quốc gia Hòn Dấu.</li>
                    <li><strong>Kích hoạt Bộ Bridge Categories (Revit 2021–2026):</strong> Vào <code>Manage → Object Styles</code>, mở rộng nhóm <code>Infrastructure</code> (tick bộ lọc Filter List = Infrastructure) để cấu hình độ dày nét cắt/nét thấy cho <code>Bridge Abutments</code>, <code>Bridge Piers</code>, <code>Bridge Framing</code>, <code>Bridge Decks</code>, <code>Bridge Bearings</code>, <code>Expansion Joints</code>.</li>
                    <li><strong>Thiết lập Mác Vật liệu Cầu chuẩn TCVN 11823:</strong> Tạo sẵn bộ Material chuẩn gồm <code>BT_C10_Lot</code>, <code>BT_C25_LanCan_BQD</code>, <code>BT_C30_MoTruCoc</code>, <code>BT_C35_BMC_DamNgang</code>, <code>BT_C50_DamI33_DamHop</code>, gắn đúng Hatch mặt cắt bê tông và màu sắc phân biệt nhanh trên 3D.</li>
                    <li><strong>Tạo View Filters &amp; View Templates:</strong> Lập bộ Filter tô màu theo Mác bê tông và theo Đường kính thép (<code>D10–D40</code>), lưu thành các View Template: <code>STR_3D_Bridge_ColorByGrade</code>, <code>STR_GA_Plan_1-200</code>, <code>STR_Rebar_Shop_1-25</code>.</li>
                    <li><strong>Nạp sẵn Shared Parameters &amp; Working Schedules:</strong> Gắn file <code>HTC_SharedParameters.txt</code> chứa <code>Uniclass_Ss_Code</code>, <code>WBS_Pour_Sequence</code>, <code>Concrete_Grade</code> và tạo sẵn 4 bảng thống kê: Bê tông theo hạng mục, Rebar BBS, Coupler Schedule và bảng QA/QC kiểm tra ô dữ liệu trống.</li>
                    <li><strong>Lưu dưới dạng Template:</strong> <code>File → Save As → Template (.rte)</code> đặt tên <code>InfraBIM_Bridge_TCVN_2026.rte</code> và gắn vào <code>File → Options → File Locations</code> để khởi tạo mọi dự án cầu trong 5 giây.</li>
                </ol>
            </div>`,
            pitfall: 'Lỗi kinh điển của người mới: dùng Level làm cao độ mặt đường đỏ (Z_road) cho cầu dốc dọc 3–4%! Với cầu có độ dốc dọc, cao độ thay đổi liên tục theo từng mét lý trình — chỉ nên tạo 1 Level gốc 0.000 (mực nước chuẩn Hòn Dấu) và vài Level tham chiếu chính (Đáy bệ M1, Đỉnh bệ M1, Đỉnh xà mũ T1/T2), còn cao độ mặt cầu phải điều khiển bằng tọa độ 3D/Adaptive Points.',
            snippetTitle: 'bridge_template_rte_checklist.txt',
            snippet: `CHECKLIST REVIT BRIDGE TEMPLATE (.RTE) CHUẨN TCVN / QĐ 258:\n1. Units: Length = mm (0 dec) | Spot Elevation & Level = m (3 dec, Hệ Hòn Dấu)\n2. Filter List: Bật Infrastructure Categories (Bridge Abutments/Piers/Framing/Decks/Bearings)\n3. Materials: C10 (Lót), C25 (BQD/Lan can), C30 (Cọc/Mố/Trụ), C35 (BMC/Dầm ngang), C50 (Dầm I/Hộp)\n4. View Templates: GA_1:200, Section_1:50, Shop_Rebar_1:25, 3D_QAQC_ByGrade\n5. Pre-loaded Schedules: Concrete_BOQ, Rebar_BBS, Coupler_BOQ, QAQC_Blank_Check`,
            quiz: { q: 'Trong Revit Bridge Template chuẩn Việt Nam, đơn vị hiển thị nào là hợp lý nhất giữa kích thước cấu kiện và cao độ (Spot Elevation / Level)?', opts: ['Tất cả đều dùng mét (m)', 'Kích thước dùng mm, riêng Cao độ (Level/Spot Elevation) dùng mét (3 chữ số thập phân)', 'Tất cả dùng Feet/Inches', 'Kích thước dùng cm, cao độ dùng mm'], ans: 1, exp: 'Theo chuẩn bản vẽ cầu đường TCVN, kích thước chi tiết cấu kiện ghi bằng mm (hoặc cm), còn cao độ đỉnh mố/trụ/đường đỏ luôn ghi bằng mét (3 số thập phân, hệ Hòn Dấu).' },
            quizzes: [
                { q: 'Trong Revit Bridge Template chuẩn Việt Nam, đơn vị hiển thị nào là hợp lý nhất giữa kích thước cấu kiện và cao độ?', opts: ['Tất cả đều dùng mét (m)', 'Kích thước dùng mm, riêng Cao độ (Level/Spot Elevation) dùng mét (3 chữ số thập phân)', 'Tất cả dùng Feet/Inches', 'Kích thước dùng cm, cao độ dùng mm'], ans: 1, exp: 'Theo chuẩn bản vẽ cầu đường TCVN, kích thước cấu kiện ghi mm, còn cao độ (Elevation) ghi mét với 3 chữ số thập phân theo hệ Hòn Dấu.' },
                { q: 'Vì sao trong dự án cầu có độ dốc dọc 3.5% KHÔNG nên tạo hàng chục Level cho từng đỉnh dầm?', opts: ['Revit chỉ cho tạo tối đa 5 Level', 'Cao độ mặt cầu thay đổi liên tục theo lý trình, tạo quá nhiều Level làm rối mặt cắt và dễ đặt nhầm Host', 'Level không hiển thị được số thập phân', 'Không thể đổi tên Level'], ans: 1, exp: 'Cầu dốc dọc biến thiên cao độ liên tục; chỉ nên giữ Level gốc +0.000 và các mốc bệ/xà mũ chính, còn phần trên định vị bằng tọa độ 3D / Adaptive.' },
                { q: 'Khi vào Manage → Object Styles mà không thấy nhóm Bridge Piers / Bridge Framing, nguyên nhân là gì?', opts: ['Chưa cài Navisworks', 'Chưa tick bộ lọc Infrastructure trong mục Filter List của hộp thoại Object Styles / Visibility Graphics', 'Lỗi bản quyền Windows', 'Chưa vẽ lưới trục'], ans: 1, exp: 'Từ Revit 2021 trở đi, các Bridge Categories nằm trong bộ lọc Filter List = Infrastructure.' }
            ],
            qaqc: ['Đã thiết lập Length (mm) và Spot Elevation (m, 3 số lẻ)', 'Đã bật Filter List = Infrastructure kiểm tra đủ Bridge Categories', 'Đã tạo đủ 5 vật liệu bê tông C10–C50 và lưu thành file .rte'],
            video: [
                { t: '1. Đọc 4 bản vẽ gốc hồ sơ TKKT Cầu', d: 'Nắm nhanh Bố trí chung, Tọa độ VN-2000, Trắc dọc Hòn Dấu và 06.THKL.' },
                { t: '2. Thiết lập Project Units & Hệ cao độ Hòn Dấu', d: 'Phân tách rõ mm cho cấu kiện và m (3 số lẻ) cho cao độ mặt cầu/móng.' },
                { t: '3. Cấu hình Infrastructure Bridge Categories', d: 'Chuẩn hóa Object Styles, nét cắt bê tông và màu phân biệt mác C30/C35/C50.' },
                { t: '4. Đóng gói Bridge Template (.rte)', d: 'Gắn sẵn Shared Parameters, View Templates và Schedule mẫu dùng cho mọi dự án.' }
            ],
            yt: [
                { t: 'Autodesk Official: Bridge Design & Infrastructure Categories in Revit', url: 'https://www.youtube.com/results?search_query=Revit+bridge+categories+template+setup+infrastructure', src: 'Autodesk Infra' }
            ],
            inputs: [
                { name: 'Template_Bridge_Materials_2_0.csv', type: 'CSV Vật liệu Cầu', content: 'Material_Name,Grade,Density_kgm3,Bridge_Component,Color_HEX\nBT_C10_Lot,C10,2300,Be tong lot mong,#94A3B8\nBT_C25_PhuTro,C25,2400,Ban qua do 8m / Lan can,#38BDF8\nBT_C30_KCPD,C30,2450,Coc khoan nhoi / Mo / Tru,#10B981\nBT_C35_BMC,C35,2450,Ban mat cau / Dam ngang,#F59E0B\nBT_C50_KCPT,C50,2500,Dam I33 / Super-T / Dam hop,#6366F1\n', mime: 'text/csv', bom: true },
                { name: 'starter_template_2_0.txt', type: 'Khung bài làm', content: '# TODO: Liệt kê 5 hạng mục bắt buộc cần cấu hình trong file Revit Bridge Template (.rte)\n', mime: 'text/plain', bom: false }
            ],
            reqs: ['Nêu rõ quy ước đơn vị `mm` cho kích thước và `m` (Hòn Dấu) cho cao độ.', 'Chỉ ra nhóm `Bridge Categories` (Infrastructure) và phân loại mác bê tông `C30/C35/C50`.', 'Nêu việc lưu định dạng `.rte` kèm `Shared Parameters` và `View Template`.'],
            starter: `# Kế hoạch thiết lập Revit Bridge Template (.rte):\n`,
            buggy: `Dùng luôn template kiến trúc nhà phố mặc định, để đơn vị toàn bộ là mét và vẽ bằng Generic Model.`,
            perfect: `1. Thiết lập Project Units: Length = mm, Level/Spot Elevation = m (3 số thập phân theo cao độ Hòn Dấu).\n2. Bật Infrastructure Filter List cấu hình Bridge Categories (Bridge Abutments, Piers, Framing, Decks, Bearings).\n3. Tạo sẵn vật liệu bê tông C10, C25, C30, C35, C50 và View Template / View Filter theo mác bê tông.\n4. Nạp sẵn Shared Parameters (.txt) và bảng Schedule mẫu rồi lưu thành file .rte.`,
            rubric: [
                { l: 'Đơn vị mm & Cao độ m (Hòn Dấu)', w: 35, fn: c => /mm/i.test(c) && /(Hòn Dấu|Hon Dau|Elevation|cao độ)/i.test(c), h: 'Nêu rõ Length = mm và Cao độ = m (hệ Hòn Dấu)' },
                { l: 'Kích hoạt Bridge Categories & Mác C30/C35/C50', w: 35, fn: c => /Bridge/i.test(c) && /(C30|C35|C50)/i.test(c), h: 'Bật Infrastructure Bridge Categories và chuẩn vật liệu C30/C35/C50' },
                { l: 'Shared Parameters, View Template & lưu .rte', w: 30, fn: c => /\.rte/i.test(c) && /(Shared|View\s*Template)/i.test(c), h: 'Nạp Shared Parameters/View Template và lưu định dạng .rte' }
            ]
        },
        '2.2B': {
            id: '2.2B',
            title: 'Luồng Autodesk AEC Collection: Civil 3D → InfraWorks → Revit (Send to Revit)',
            subtitle: 'Quy trình chuẩn quốc tế cho cầu cong, cầu vượt nút giao siêu cao biến thiên: xuất IMX từ Civil 3D, dựng cầu tham biến trong InfraWorks và đẩy thẳng sang Revit dưới dạng Native Bridge Families.',
            manual: 'Vẽ lại từng mặt cắt cong bằng tay trong Revit mỗi khi đội thiết kế đường (Civil 3D) điều chỉnh bán kính cong hoặc đường đỏ — mất 3–5 ngày chỉnh sửa lại toàn bộ cầu.',
            pro: 'Dùng luồng liên thông Autodesk AEC Collection (Civil 3D Corridor IMX → InfraWorks Parametric Bridge → Publish Civil Structures → Revit Import & Update) giữ liên kết động 2 chiều.',
            svg: 'infraworks_flow',
            svgCap: 'Luồng dữ liệu liên thông Civil 3D → InfraWorks → Revit (Send to Revit / IMX)',
            shortcuts: ['IMX (Civil 3D Export)', 'Publish Civil Structures', 'Update Bridge (Revit Add-ins)'],
            theory: `<p><strong>1. Khi nào dùng luồng InfraWorks → Revit, khi nào dùng Adaptive/Dynamo thuần?</strong> Với cầu cong bán kính nhỏ, cầu vượt nút giao nhiều nhánh Ramp có siêu cao chuyển tiếp liên tục và cần cập nhật nhanh khi tim tuyến thay đổi, <strong>Civil 3D → InfraWorks → Revit</strong> là luồng nhanh nhất của hệ sinh thái Autodesk AEC Collection.</p>
            <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
                <div class="font-extrabold text-indigo-900"><i class="fa-solid fa-diagram-project mr-1"></i> Quy trình 5 bước triển khai thực chiến Civil 3D → InfraWorks → Revit:</div>
                <ol class="list-decimal pl-4 space-y-1.5 text-slate-700 leading-relaxed">
                    <li><strong>Bước 1 — Chuẩn hóa tại Civil 3D:</strong> Khóa hệ tọa độ VN-2000 (hoặc UTM WGS84), hoàn thiện <code>Alignment</code>, <code>Design Profile</code>, <code>Superelevation</code> và <code>Corridor</code>. Dùng lệnh <code>Output → Export IMX</code> (hoặc lưu thẳng lên ACC/Desktop Connector).</li>
                    <li><strong>Bước 2 — Dựng cầu tham biến trong InfraWorks:</strong> Import file <code>.IMX</code> tạo <code>Component Road</code>. Chọn đường → chuột phải <code>Add Structure → Bridge</code>, nhập lý trình đầu/cuối cầu (<code>Start/End Station</code>), chọn loại dầm (Precast I-Girder, Steel Composite hoặc Concrete Box), số trụ, góc xiên <code>Skew</code> và cao độ đỉnh bệ móng.</li>
                    <li><strong>Bước 3 — Tùy biến Tiết diện Cầu Việt Nam bằng Inventor (Part Editor):</strong> Thay vì dùng dầm AASHTO Mỹ mặc định, tạo tiết diện dầm I33 / Super-T / Trụ chữ T Việt Nam trong <em>Autodesk Inventor / Infrastructure Parts Editor</em> rồi nạp vào InfraWorks Style Palette.</li>
                    <li><strong>Bước 4 — Publish Civil Structures sang Revit:</strong> Chọn toàn bộ cầu trong InfraWorks → chuột phải <code>Publish Civil Structures → Create New</code> xuất gói dữ liệu <code>.IMX</code> (kèm ánh xạ Category). Sang Revit (đã cài Add-in <em>Autodesk Civil Structures</em>) → <code>Add-Ins → Import Civil Structures</code> → chọn file Bridge Template <code>.rte</code> của dự án.</li>
                    <li><strong>Bước 5 — Hoàn thiện LOD 350–400 &amp; Đồng bộ thay đổi:</strong> Revit tự sinh ra các đối tượng Native thuộc đúng Category (<code>Bridge Piers</code>, <code>Bridge Framing</code>, <code>Bridge Decks</code> — bật sẵn <code>Can Host Rebar</code>!). Khi đội Đường sửa đường đỏ, chỉ cần bấm <code>Update</code> trong InfraWorks và <code>Update Civil Structures</code> trong Revit — toàn bộ cốt thép đã gắn Rebar Constraints sẽ tự dịch chuyển theo!</li>
                </ol>
            </div>`,
            pitfall: 'Nếu không cấu hình ánh xạ Category & Material Mapping trước khi bấm Import Civil Structures vào Revit, toàn bộ Mố/Trụ/Dầm có thể bị gán vật liệu mặc định (Default) hoặc sai hệ tọa độ so với file Survey Point VN-2000. Luôn kiểm tra điểm mốc Shared Coordinates ngay sau lần Import đầu tiên!',
            snippetTitle: 'aec_collection_bridge_workflow.txt',
            snippet: `LUỒNG CHUẨN AUTODESK AEC COLLECTION (CẦU CONG / NÚT GIAO):\n1. Civil 3D: Alignment + Profile + Superelevation -> Export .IMX\n2. InfraWorks: Import .IMX -> Component Road -> Add Bridge (Start/End Station, Skew)\n3. Custom Parts: Dầm I33 / Super-T / Trụ T (Infrastructure Parts Editor / Inventor)\n4. InfraWorks -> Publish Civil Structures (.IMX) -> Revit Import Civil Structures\n5. Revit: Nhận Native Bridge Categories -> Bố trí Rebar LOD 400 -> Update động khi đổi tuyến`,
            quiz: { q: 'Định dạng trung gian chính thức dùng để chuyển dữ liệu tim tuyến & mô hình cầu tham biến giữa Civil 3D, InfraWorks và Revit là gì?', opts: ['.OBJ', '.IMX (Publish Civil Structures)', '.JPG', '.MP4'], ans: 1, exp: 'Định dạng .IMX kết hợp tính năng Publish/Import Civil Structures bảo toàn tham biến cầu và hỗ trợ Update động khi tuyến thay đổi.' },
            quizzes: [
                { q: 'Định dạng trung gian chính thức dùng để chuyển dữ liệu cầu tham biến giữa Civil 3D, InfraWorks và Revit là gì?', opts: ['.OBJ', '.IMX (Publish Civil Structures)', '.STL', '.3DS'], ans: 1, exp: 'File .IMX (Civil Structures) giữ đầy đủ thông tin tim tuyến, trụ, dầm, gối và cho phép Update động trong Revit.' },
                { q: 'Để sử dụng tiết diện dầm Super-T hoặc trụ chữ T Việt Nam trong InfraWorks thay cho mẫu Mỹ mặc định, kỹ sư dùng công cụ nào?', opts: ['Paint', 'Autodesk Inventor / Infrastructure Parts Editor', 'AutoCAD LT', 'Word'], ans: 1, exp: 'Infrastructure Parts Editor (kết hợp Autodesk Inventor) cho phép tạo Parametric Bridge Parts tùy biến nạp vào InfraWorks.' },
                { q: 'Lợi ích lớn nhất khi cập nhật (Update Civil Structures) trong Revit sau khi đội Civil 3D đổi đường đỏ là gì?', opts: ['Tự động tính giá thầu', 'Hình học cầu cập nhật và cốt thép đã gán Rebar Constraints tự co giãn bám theo bê tông', 'Tự động gửi email cho Chủ đầu tư', 'Xóa toàn bộ bản vẽ cũ'], ans: 1, exp: 'Vì Revit nhập về dưới dạng Native Bridge Families, các thanh thép gắn Rebar Constraints sẽ tự cập nhật khi bê tông thay đổi cao độ/vị trí.' }
            ],
            qaqc: ['Hệ tọa độ Civil 3D, InfraWorks và Revit khớp chung 1 hệ VN-2000', 'Đối tượng cầu sau Import nằm đúng Bridge Categories và bật Can Host Rebar', 'Đã kiểm thử quy trình Update Civil Structures khi thay đổi cao độ đường đỏ'],
            video: [
                { t: '1. Xuất gói IMX từ Civil 3D', d: 'Đóng gói Alignment, Profile, Superelevation và bề mặt địa hình.' },
                { t: '2. Dựng cầu tham biến trên InfraWorks', d: 'Gán nhịp, trụ, mố, dầm và kiểm tra tĩnh không trực quan 3D.' },
                { t: '3. Publish Civil Structures sang Revit', d: 'Chuyển đổi sang Native Bridge Families kèm Mapping Category.' },
                { t: '4. Thử nghiệm Update 2 chiều khi đổi tuyến', d: 'Chứng minh sức mạnh liên thông AEC Collection giảm 70% công chỉnh sửa.' }
            ],
            yt: [
                { t: 'Autodesk Official: Bridge Design Workflow — Civil 3D, InfraWorks & Revit', url: 'https://www.youtube.com/results?search_query=Autodesk+Civil+3D+InfraWorks+Revit+bridge+design+workflow', src: 'Autodesk Official' }
            ],
            inputs: [
                { name: 'AEC_Bridge_Mapping_2_2B.csv', type: 'CSV Mapping Category', content: 'InfraWorks_Part,Revit_Category,Material_TCVN,Can_Host_Rebar\nBridge_Deck,Bridge Decks,BT_C35_BMC,Yes\nPrecast_Girder,Bridge Framing,BT_C50_KCPT,Yes\nPier_Cap_Column,Bridge Piers,BT_C30_KCPD,Yes\nAbutment_Wall,Bridge Abutments,BT_C30_KCPD,Yes\nElastomeric_Bearing,Bridge Bearings,CaoSuBanThep,No\n', mime: 'text/csv', bom: true },
                { name: 'starter_infraworks_2_2B.txt', type: 'Khung bài làm', content: '# TODO: Trình bày luồng 4 bước Civil 3D -> InfraWorks -> Revit và định dạng file trung gian\n', mime: 'text/plain', bom: false }
            ],
            reqs: ['Nêu rõ chuỗi phần mềm `Civil 3D → InfraWorks → Revit`.', 'Chỉ đúng định dạng trung gian `.IMX` và lệnh `Publish/Import Civil Structures`.', 'Giải thích cách cập nhật động (`Update`) và vai trò của `Native Bridge Categories`.'],
            starter: `# Quy trình liên thông Autodesk AEC Collection cho Cầu Đường:\n`,
            buggy: `Xuất file 3D Mesh (.OBJ) từ Civil 3D ném thẳng vào Revit rồi vẽ lại toàn bộ bằng Extrusion.`,
            perfect: `1. Từ Civil 3D (Alignment, Profile, Superelevation) xuất file .IMX.\n2. Nạp vào InfraWorks tạo Component Road và Add Bridge tham biến (có thể tùy biến Part bằng Inventor).\n3. Dùng Publish Civil Structures xuất sang Revit (Import Civil Structures) nhận Native Bridge Categories bật sẵn Can Host Rebar.\n4. Khi tim tuyến đổi, bấm Update Civil Structures để đồng bộ hình học và cốt thép.`,
            rubric: [
                { l: 'Chuỗi Civil 3D → InfraWorks → Revit', w: 35, fn: c => /Civil\s*3D/i.test(c) && /InfraWorks/i.test(c) && /Revit/i.test(c), h: 'Nêu đủ 3 phần mềm Civil 3D, InfraWorks và Revit' },
                { l: 'Định dạng .IMX & Publish Civil Structures', w: 35, fn: c => /IMX|Civil\s*Structures/i.test(c), h: 'Dùng định dạng .IMX và Publish/Import Civil Structures' },
                { l: 'Native Bridge Categories & Update động', w: 30, fn: c => /(Update|cập nhật|Native|Category)/i.test(c), h: 'Nêu ưu điểm nhận Native Bridge Categories và Update khi đổi tuyến' }
            ]
        },
        '2.3B': {
            id: '2.3B',
            title: 'Thiết kế & Tính Cao độ Đá Kê Gối (Bearing Pedestal), Gối Chậu & Bù Siêu Cao / Camber',
            subtitle: 'Bài toán sống còn ngoài hiện trường: tính chính xác từng milimet cao độ đỉnh đá kê gối cho từng vị trí dầm G1–Gn, cấu tạo gối chậu (Pot Bearing), bản đệm vát và lớp vữa không co ngót.',
            manual: 'Đặt tất cả đá kê gối bằng nhau trên mặt xà mũ nằm ngang — đến khi lao lắp dầm mới phát hiện dầm biên bị hẫng hoặc đội cao độ bản mặt cầu lên 8–12 cm!',
            pro: 'Dựng Family Đá kê gối + Gối cầu (Shared = Yes) có biến Instance H_Pedestal điều khiển theo công thức bù Siêu cao ic(%), Lớp phủ, Bản mặt cầu, Chiều cao dầm, Gối và Vữa đệm.',
            svg: 'bearing_pedestal',
            svgCap: 'Chuỗi tính cao độ đỉnh Đá kê gối Z_pedestal bù Siêu cao ic(%), Lớp vữa và Camber',
            shortcuts: ['EL (Spot Elevation)', 'DI (Aligned Dim)', 'AL (Align & Lock)'],
            theory: `<p><strong>1. Công thức vàng tính cao độ đỉnh Đá kê gối (TCVN 11823 / AASHTO LRFD):</strong> Trên cầu có dốc ngang 2% hoặc siêu cao <code>ic = 4–6%</code>, mỗi dầm <code>Gi</code> cách tim cầu một khoảng <code>yi</code> sẽ có cao độ mặt đường đỏ khác nhau. Cao độ đỉnh đá kê gối được tính chính xác đến <code>1 mm</code> theo chuỗi:</p>
            <p class="font-mono text-xs bg-slate-100 p-2.5 rounded-lg"><code>Z_pedestal(i) = Z_road_CL + (y_i × i_c / 100) - h_asphalt - h_deck - h_haunch - H_girder - H_bearing - h_grout</code></p>
            <table class="eng-table">
                <thead><tr><th>Thành phần</th><th>Giá trị điển hình (Cầu Hố Voi / Cao tốc)</th><th>Lưu ý thực chiến 20+ năm</th></tr></thead>
                <tbody>
                    <tr><td>Lớp phủ BT nhựa (<code>h_asphalt</code>)</td><td>70 – 100 mm (kèm lớp phòng nước 5mm)</td><td>Phải kiểm tra xem cao độ đường đỏ là mặt BT nhựa hay mặt bê tông bản mặt cầu!</td></tr>
                    <tr><td>Bản mặt cầu + Vát bù (<code>h_deck + h_haunch</code>)</td><td>200–220 mm + vát bù 30–60 mm</td><td>Lớp vát bù (Haunch) hấp thụ độ vồng ngược Camber của dầm I33 / Super-T.</td></tr>
                    <tr><td>Gối cao su / Gối chậu (<code>H_bearing</code>)</td><td>Gối cao su: 52–78 mm · Gối chậu: 120–240 mm</td><td>Nếu cầu dốc dọc &gt; 1% phải thêm <strong>Bản thép vát (Tapered Sole Plate)</strong> để mặt gối luôn nằm ngang!</td></tr>
                    <tr><td>Vữa không co ngót (<code>h_grout</code>)</td><td>20 – 30 mm (SikaGrout 214-11)</td><td>Kiểm soát chiều cao đá kê tối thiểu <code>H_ped ≥ 150 mm</code> để bố trí đủ lưới thép chống nứt cục bộ.</td></tr>
                </tbody>
            </table>
            <div class="mt-3 p-3 rounded-xl bg-teal-50/70 border border-teal-200 text-xs space-y-1">
                <div class="font-extrabold text-teal-900">Quy trình dựng trong Revit:</div>
                <ol class="list-decimal pl-4 space-y-1 text-slate-700">
                    <li>Tạo Family <code>Bearing_Pedestal_And_PotBearing.rfa</code> (Category: <code>Bridge Bearings</code>, tick <code>Shared = Yes</code>) với tham biến Instance: <code>H_Pedestal</code>, <code>Bearing_Type</code> (Fixed / Guided / Free), <code>Grout_Thick = 25mm</code>, <code>Z_Top_Pedestal</code>.</li>
                    <li>Đặt mặt phẳng tham chiếu đáy gối tại cao độ đỉnh xà mũ (đã cắt vát 2% thoát nước) và nạp bảng cao độ từng vị trí <code>G1..G16</code> bằng Schedule hoặc Dynamo.</li>
                    <li>Dùng <code>Spot Elevation</code> gắn trực tiếp trên bản vẽ Mặt bằng bố trí gối &amp; Xuất bảng <strong>Bearing Elevation Schedule</strong> gửi trắc đạc ngoài công trường.</li>
                </ol>
            </div>`,
            pitfall: '2 sai lầm cực kỳ tốn kém ngoài công trường: (1) Quên đặt bản thép vát (Wedge/Sole Plate) khi cầu dốc dọc 3–4% làm gối cao su bị nén lệch tâm và trượt gối; (2) Để chiều cao đá kê gối quá mỏng (<100mm) ở dầm biên thấp khiến bê tông đá kê bị vỡ nứt khi chịu phản lực gối 800–1,500 kN.',
            snippetTitle: 'bearing_pedestal_elevation_formula.txt',
            snippet: `// CÔNG THỨC TÍNH CAO ĐỘ ĐỈNH ĐÁ KÊ GỐI TẠI DẦM THỨ i:\nZ_Road_i    = Z_Road_CL + (Offset_y_i * Superelevation_Pct / 100)\nZ_Pedestal  = Z_Road_i - h_Asphalt - h_Deck - h_Haunch - H_Girder - H_Bearing - h_Grout\nH_Pedestal  = Z_Pedestal - Z_PierCap_Top_At_i\n// KIỂM TRA AN TOÀN THI CÔNG:\nCheck_Min_H = if(H_Pedestal < 150 mm, "CANH BAO: HA CAO DO XA MU!", "DAT CHUAN")`,
            quiz: { q: 'Khi chiều cao đá kê gối tính ra tại dầm biên thấp nhất chỉ còn 60mm, kỹ sư BIM cần xử lý như thế nào?', opts: ['Giữ nguyên 60mm vẫn đổ bê tông bình thường', 'Cảnh báo hạ cao độ đỉnh xà mũ / bệ mố để đảm bảo chiều cao đá kê gối tối thiểu ≥ 150mm bố trí đủ lưới thép chịu nén cục bộ', 'Bỏ luôn đá kê gối đặt trực tiếp lên xà mũ', 'Giảm chiều dày bản mặt cầu đi 100mm'], ans: 1, exp: 'Đá kê gối quá mỏng (<150mm) dễ vỡ nứt dưới phản lực gối lớn và không đủ chiều cao đặt lưới thép chống nứt cục bộ.' },
            quizzes: [
                { q: 'Khi chiều cao đá kê gối tính ra tại dầm biên thấp nhất chỉ còn 60mm, giải pháp kỹ thuật đúng là gì?', opts: ['Giữ nguyên 60mm', 'Cảnh báo hạ cao độ đỉnh xà mũ / bệ mố để đảm bảo H_pedestal ≥ 150mm', 'Bỏ đá kê gối', 'Cắt bớt chiều cao dầm'], ans: 1, exp: 'Chiều cao tối thiểu đá kê gối thường ≥ 150mm (tốt nhất 200–450mm) để đặt đủ lưới thép cục bộ và kích nâng thay gối sau này.' },
                { q: 'Với cầu có độ dốc dọc 3.5% dùng dầm I33 đặt trên gối cao su bản thép, chi tiết nào bắt buộc bổ sung giữa đáy dầm và mặt gối?', opts: ['Lớp cát san nền', 'Bản thép vát (Tapered Sole Plate / Wedge Plate) bù dốc dọc 3.5% để mặt gối luôn nằm ngang', 'Sơn chống rỉ', 'Ống siêu âm'], ans: 1, exp: 'Mặt gối cao su/gối chậu phải nằm ngang theo phương trọng lực; bản thép vát hấp thụ độ dốc dọc của đáy dầm.' },
                { q: 'Tại tim cầu Z_road = +15.000m, siêu cao ic = +4.0% nâng phía phải. Tại dầm cách tim cầu y = +5.0m về bên phải, cao độ mặt đường Z_road_i bằng bao nhiêu?', opts: ['+15.020 m', '+15.200 m', '+14.800 m', '+17.000 m'], ans: 1, exp: 'ΔZ = 5.0 × 4.0% = +0.200 m → Z_road_i = 15.000 + 0.200 = +15.200 m.' }
            ],
            qaqc: ['100% đá kê gối có chiều cao H_pedestal ≥ 150mm và ≤ 600mm', 'Đã tính đủ chuỗi trừ: Lớp phủ + BMC + Vát bù + Dầm + Gối + Vữa đệm', 'Xuất được bảng Bearing Elevation Schedule có tọa độ X, Y và cao độ Z_pedestal'],
            video: [
                { t: '1. Chuỗi trừ cao độ từ đường đỏ xuống đá kê', d: 'Phân tích từng lớp vật liệu: BT nhựa, BMC, Haunch, Dầm, Gối, Vữa không co ngót.' },
                { t: '2. Xử lý siêu cao & Bản thép vát', d: 'Giữ mặt gối nằm ngang trên cầu có độ dốc dọc và siêu cao lớn.' },
                { t: '3. Dựng Nested Family Gối chậu & Đá kê', d: 'Gán biến Instance H_Pedestal và Shared = Yes để lên Schedule.' },
                { t: '4. Thực hành tính nhanh trên Mini Lab', d: 'Kiểm chứng cao độ 16 gối Cầu Hố Voi và xuất bảng bàn giao trắc đạc.' }
            ],
            yt: [{ t: 'Revit Bridge Bearing Pedestal & Elevation Schedule', url: 'https://www.youtube.com/results?search_query=Revit+bridge+bearing+pedestal+elevation+schedule', src: 'Bridge BIM Ref' }],
            inputs: [
                { name: 'Bearing_Pedestal_Calc_2_3B.csv', type: 'CSV Bảng tính Đá kê gối', content: 'Girder,Offset_y_m,Z_Road_m,h_AC_m,h_Deck_m,h_Haunch_m,H_Girder_m,H_Bearing_m,h_Grout_m,Z_Pedestal_m\nG1,-9.0,14.640,0.070,0.220,0.040,1.650,0.078,0.025,12.557\nG8,0.0,15.000,0.070,0.220,0.040,1.650,0.078,0.025,12.917\nG16,9.0,15.360,0.070,0.220,0.040,1.650,0.078,0.025,13.277\n', mime: 'text/csv', bom: true },
                { name: 'starter_pedestal_2_3B.txt', type: 'Khung bài làm', content: '# TODO: Viết công thức tính Z_Pedestal, nêu ngưỡng chiều cao tối thiểu đá kê và vai trò bản thép vát\n', mime: 'text/plain', bom: false }
            ],
            reqs: ['Viết đủ công thức tính `Z_Pedestal` trừ các lớp `asphalt/lớp phủ`, `deck/BMC`, `girder/dầm`, `bearing/gối`, `grout/vữa`.', 'Nêu ngưỡng chiều cao tối thiểu đá kê gối (`>= 150mm`).', 'Nêu giải pháp `bản thép vát` (Sole Plate) khi cầu có độ dốc dọc.'],
            starter: `# Công thức & Quy chuẩn Đá kê gối Cầu Đường:\n`,
            buggy: `Z_Pedestal = Z_Road - H_Girder và đặt tất cả đá kê gối cao bằng nhau 50mm.`,
            perfect: `1. Z_Pedestal = Z_Road_CL + y*(ic/100) - h_asphalt - h_deck - h_haunch - H_girder - H_bearing - h_grout.\n2. Chiều cao đá kê gối tối thiểu H_pedestal >= 150mm để bố trí đủ lưới thép chống nứt cục bộ.\n3. Với cầu dốc dọc phải dùng bản thép vát (Tapered Sole Plate) để mặt gối luôn nằm ngang.`,
            rubric: [
                { l: 'Đủ chuỗi trừ cao độ (Đường đỏ → Gối → Vữa)', w: 45, fn: c => /(Z_Pedestal|Pedestal|đá kê)/i.test(c) && /(girder|dầm)/i.test(c) && /(bearing|gối)/i.test(c) && /(grout|vữa)/i.test(c), h: 'Trừ đủ lớp phủ, bản mặt cầu, dầm, gối và lớp vữa không co ngót' },
                { l: 'Chiều cao tối thiểu >= 150mm', w: 30, fn: c => /150/i.test(c), h: 'Kiểm soát chiều cao tối thiểu đá kê gối >= 150mm' },
                { l: 'Bản thép vát (Sole Plate) bù dốc dọc', w: 25, fn: c => /(vát|Sole\s*Plate|Wedge)/i.test(c), h: 'Bổ sung bản thép vát khi cầu có độ dốc dọc' }
            ]
        },
        '2.4B': {
            id: '2.4B',
            title: 'Mô hình hóa Cáp Dự Ứng Lực 3D (PT Tendon Profile), Hốc Neo & Thép Chống Nứt Cục Bộ',
            subtitle: 'Dựng quỹ đạo bó cáp DƯL căng sau 3D (Parabol / Không gian 2 phương) cho Xà mũ, Dầm hộp và Dầm Super-T; dựng hốc neo (Anchor Block), thép xoắn Bursting Rebar và kiểm tra bán kính uốn tối thiểu.',
            manual: 'Chỉ thể hiện cáp DƯL bằng đường cong 2D trên bản vẽ mặt đứng — ra công trường khi luồn ống gen D90–D110 mới phát hiện đụng thép chủ xà mũ hoặc gãy khúc vượt bán kính uốn cho phép.',
            pro: 'Dựng 3D PT Ducts chuẩn quỹ đạo tọa độ (X, Y, Z) bằng Adaptive Spline / Sweep, lồng Family Neo VSL/Freyssinet (Shared = Yes) + Thép xoắn chống nứt sau neo và kiểm soát va chạm 3D.',
            svg: 'pt_tendon_3d',
            svgCap: 'Quỹ đạo Cáp Dự ứng lực 3D, Vùng neo Live/Dead End và Thép xoắn chống nứt Bursting Rebar',
            shortcuts: ['SW (Sweep)', 'CS (Create Similar)', 'BX (Selection Box 3D)'],
            theory: `<p><strong>1. Tại sao Cáp DƯL 3D là "bài test trình độ" của Kỹ sư BIM Cầu Đường?</strong> Trong dầm hộp đúc hẫng, dầm chữ I căng sau và xà mũ trụ cầu vượt nhịp lớn, mỗi bó cáp 12–19 tao D15.2mm có ống gen đường kính ngoài <code>Ø85–Ø115 mm</code>. Nếu dựng sai quỹ đạo hoặc bỏ sót vùng neo, toàn bộ cốt thép thường xung quanh sẽ không thể thi công.</p>
            <div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
                <div class="font-extrabold text-amber-900"><i class="fa-solid fa-bezier-curve mr-1"></i> Quy trình 5 bước dựng Cáp DƯL 3D &amp; Vùng neo chuẩn AASHTO / TCVN 11823:</div>
                <ol class="list-decimal pl-4 space-y-1.5 text-slate-700 leading-relaxed">
                    <li><strong>Nhập bảng tọa độ điểm uốn quỹ đạo (Profile Table):</strong> Từ thuyết minh tính toán Midas Civil, lấy bảng <code>(Station_X, Eccentricity_Y, Elevation_Z)</code> theo từng mốc <code>0.1L</code> kèm đoạn thẳng tối thiểu <code>600–1,000 mm</code> vuông góc mặt bản neo ở hai đầu để kích thủy lực kéo không bị cọ ống loa.</li>
                    <li><strong>Dựng đường cong không gian 3D (Spline Through Points):</strong> Trong <code>Metric Generic Model Adaptive.rft</code> (đổi Category sang <code>Bridge Framing</code> hoặc <code>Structural Rebar</code>/Subcategory <code>PT_Ducts</code>), đặt các điểm thích nghi hoặc đọc bảng tọa độ qua Dynamo tạo <code>Spline Through Points</code>.</li>
                    <li><strong>Quét ống gen (Sweep) &amp; Kiểm tra bán kính cong tối thiểu:</strong> Quét tiết diện tròn đường kính ngoài ống gen <code>D_duct</code>. Kiểm soát bán kính cong tối thiểu <code>R_min ≥ 6.0 m</code> (với bó 12T15) và <code>R_min ≥ 8.0–10.0 m</code> (với bó 19T15–27T15) tránh rách ống gen và tổn hao ma sát quá lớn.</li>
                    <li><strong>Lồng Family Neo (Anchorage) &amp; Ống bơm vữa (Grout Vent):</strong> Dựng Family <em>Anchor Head + Trumpet (Ống loa) + Anchor Pocket (Void cắt hốc neo)</em> theo catalogue VSL / Freyssinet / OVM, tick <code>Shared = Yes</code> để thống kê chính xác số bộ neo cố định (Dead End) và neo căng kéo (Live End).</li>
                    <li><strong>Bố trí Thép xoắn chống nứt cục bộ (Bursting Spiral Rebar) &amp; Check Clash:</strong> Đặt lò xo thép xoắn (Shape 77) + lưới thép chống tách nứt ngay sau bản đệm neo, chạy <code>Interference Check</code> đảm bảo khoảng hở thông thủy đầm dùi <code>≥ 50 mm</code> giữa ống gen PT và thép chủ.</li>
                </ol>
            </div>`,
            pitfall: 'Lỗi cực kỳ nguy hiểm: quên chừa khoảng không gian đặt kích thủy lực (Jacking Clearance 1.2–1.8m) phía sau đầu neo Live End — đặc biệt ở xà mũ cầu nằm sát công trình hiện hữu hoặc đầu dầm sát tường đỉnh mố!',
            snippetTitle: 'pt_tendon_3d_specs.txt',
            snippet: `THÔNG SỐ KỸ THUẬT CÁP DỰ ỨNG LỰC CẦU ĐƯỜNG (15.2mm — 1860 MPa):\n- Bó 12T15.2: Ống gen tôn mạ Ø85mm  | R_min >= 6.0m | L_thẳng đầu neo >= 600mm\n- Bó 19T15.2: Ống gen tôn mạ Ø100mm | R_min >= 8.0m | L_thẳng đầu neo >= 800mm\n- Bó 27T15.2: Ống gen tôn mạ Ø115mm | R_min >= 10.0m| L_thẳng đầu neo >= 1000mm\n- Khối lượng 1 tao D15.2mm: 1.101 kg/m (Hệ số hao hụt đoạn kích căng kéo +1.2m/đầu Live End)\n- QA/QC: Interference Check 0 va chạm giữa PT Ducts, Bursting Spiral & Thép chủ!`,
            quiz: { q: 'Vì sao quỹ đạo ống gen cáp DƯL gần mặt bản neo bắt buộc phải có một đoạn thẳng tối thiểu 600–1,000 mm?', opts: ['Để vẽ cho đẹp', 'Để bó cáp đi vuông góc qua ống loa (Trumpet) và kích thủy lực không bị gãy gập/kẹt nêm khi căng kéo', 'Để tiết kiệm bê tông', 'Vì Revit không vẽ được đường cong sát mép'], ans: 1, exp: 'Đoạn thẳng vuông góc bản neo giúp lực căng phân bố đều, không làm rách ống loa và đảm bảo kích thủy lực lắp đúng trục.' },
            quizzes: [
                { q: 'Vì sao quỹ đạo ống gen cáp DƯL sát bản neo bắt buộc phải có đoạn thẳng tối thiểu 600–1,000 mm?', opts: ['Cho dễ vẽ 2D', 'Để bó cáp đi vuông góc qua ống loa (Trumpet) và kích thủy lực không bị cọ/gãy gập khi căng kéo', 'Giảm trọng lượng bê tông', 'Bắt buộc do lỗi phần mềm'], ans: 1, exp: 'Đoạn thẳng đầu neo đảm bảo trục kéo thẳng hàng với ống loa và đầu kích thủy lực.' },
                { q: 'Khối lượng riêng danh nghĩa của 1 tao cáp dự ứng lực 7 sợi đường kính 15.2mm (ASTM A416 Grade 270) là bao nhiêu?', opts: ['0.775 kg/m', '1.101 kg/m', '2.466 kg/m', '6.165 kg/m'], ans: 1, exp: 'Tao 12.7mm ≈ 0.775 kg/m; tao 15.2mm ≈ 1.101 kg/m — con số bắt buộc thuộc lòng khi đối soát BOQ cáp DƯL!' },
                { q: 'Thép xoắn lò xo (Bursting Spiral Rebar) đặt ngay phía sau bản đệm neo cáp DƯL có tác dụng gì?', opts: ['Chống mỏi mặt đường', 'Chịu ứng suất kéo ngang cục bộ chống tách nứt bê tông vùng neo dưới lực căng hàng nghìn kN', 'Giữ ống thoát nước', 'Thay thế thép đai giữa nhịp'], ans: 1, exp: 'Lực tập trung cực lớn tại neo gây ứng suất kéo ngang (bursting stress) làm nứt tách bê tông nếu thiếu thép xoắn cục bộ.' }
            ],
            qaqc: ['Quỹ đạo cáp 3D có đoạn thẳng đầu neo ≥ 600mm và R_min đạt chuẩn', 'Family Neo (Anchorage) bật Shared = Yes lên Schedule đủ số bộ Live/Dead End', 'Chạy Interference Check 0 va chạm giữa Ống gen PT, Thép xoắn neo và Thép chủ'],
            video: [
                { t: '1. Đọc bảng tọa độ quỹ đạo cáp PT từ Midas', d: 'Chuyển bảng (X, Y, Z) và kiểm tra đoạn thẳng đầu neo & bán kính cong R_min.' },
                { t: '2. Dựng ống gen 3D bằng Adaptive Spline', d: 'Quét đường kính ống gen Ø85–Ø115mm kèm ống thông hơi bơm vữa.' },
                { t: '3. Gắn Family Neo + Void Hốc neo + Thép xoắn', d: 'Tự động cắt hốc neo và bố trí Bursting Spiral Rebar.' },
                { t: '4. Kiểm tra va chạm 3D & Xuất BOQ Cáp DƯL', d: 'Tính trọng lượng cáp (có cộng đoạn căng kéo kích) và số bộ neo.' }
            ],
            yt: [{ t: 'Revit Post-Tensioning Tendon 3D & Anchorage Zone Modeling', url: 'https://www.youtube.com/results?search_query=Revit+post+tensioning+tendon+bridge+duct+modeling', src: 'Bridge PT BIM' }],
            inputs: [
                { name: 'PT_Tendon_19T15_Coords_2_4B.csv', type: 'CSV Quỹ đạo 19T15', content: 'Point,X_m,Y_m,Z_m,Note\nP0,0.00,0.22,1.15,Mat neo Live End\nP1,0.80,0.22,1.15,Het doan thang 800mm\nP2,6.00,0.18,0.68,Diem uon cong\nP3,16.50,0.18,0.22,Giua nhip (Day dam)\nP4,27.00,0.18,0.68,Doi xung\nP5,32.20,0.22,1.15,Bat dau doan thang\nP6,33.00,0.22,1.15,Mat neo Live End 2\n', mime: 'text/csv', bom: true },
                { name: 'starter_pt_2_4B.txt', type: 'Khung bài làm', content: '# TODO: Nêu quy trình dựng PT Duct 3D, yêu cầu đoạn thẳng đầu neo, Bursting Rebar và tính khối lượng cáp 15.2mm\n', mime: 'text/plain', bom: false }
            ],
            reqs: ['Nêu quy trình dựng ống gen 3D (`Spline`/`Sweep`) kèm kiểm soát `R_min` và đoạn thẳng đầu neo (`600-1000mm`).', 'Nêu đủ cấu tạo vùng neo (`Anchorage`/`Hốc neo`) và thép chống nứt cục bộ (`Bursting Rebar`).', 'Nêu cách kiểm tra va chạm 3D (`Interference Check`) và cộng chiều dài đoạn căng kéo khi bóc BOQ.'],
            starter: `# Quy chuẩn mô hình Cáp Dự ứng lực 3D (PT Tendons):\n`,
            buggy: `Vẽ cáp PT bằng nét cong 2D trên mặt đứng và không cần kiểm tra thép vùng neo.`,
            perfect: `1. Dựng quỹ đạo 3D từ bảng tọa độ (X,Y,Z) bằng Spline + Sweep ống gen Ø85-Ø115mm, đảm bảo bán kính cong R_min >= 6-10m và đoạn thẳng đầu neo 600-1000mm.\n2. Gắn Nested Family Neo (Shared=Yes), Void cắt Hốc neo và bố trí thép xoắn chống nứt cục bộ (Bursting Rebar).\n3. Chạy Interference Check đảm bảo 0 va chạm, chừa khoảng đặt kích 1.2-1.8m và cộng đoạn căng kéo khi xuất BOQ cáp (1.101 kg/m cho tao 15.2mm).`,
            rubric: [
                { l: 'Ống gen 3D, R_min & đoạn thẳng đầu neo', w: 35, fn: c => /(Sweep|Spline|PT)/i.test(c) && /(R_min|bán kính|600|800|1000|đoạn thẳng)/i.test(c), h: 'Kiểm soát R_min và đoạn thẳng đầu neo 600-1000mm' },
                { l: 'Vùng neo (Anchorage) & Bursting Rebar', w: 35, fn: c => /(Neo|Anchor)/i.test(c) && /(Bursting|xoắn|chống nứt)/i.test(c), h: 'Gắn Family Neo và thép xoắn chống nứt cục bộ Bursting Rebar' },
                { l: 'Interference Check & BOQ đoạn căng kéo', w: 30, fn: c => /(Clash|Interference|va chạm)/i.test(c) && /(kích|BOQ|1\.101|khối lượng)/i.test(c), h: 'Kiểm tra va chạm 3D và tính đúng khối lượng cáp có đoạn căng kéo' }
            ]
        },
        '2.8B': {
            id: '2.8B',
            title: 'Cầu Dầm Thép Liên Hợp (Composite Steel I / Box Girder): Sườn Tăng Cứng, Bu-lông & Đinh Neo Stud',
            subtitle: 'Áp dụng dự án thật FHWA-IF-12-052 (3 nhịp 42.67 + 53.34 + 42.67m): dựng dầm thép chữ I tổ hợp bản mặt cầu BTCT, liên kết ngang K-Frame, mối nối bu-lông cường độ cao (Splice) và đinh neo Shear Studs.',
            manual: 'Vẽ dầm thép bằng Extrusion bê tông đổi màu xám — không thống kê được từng bản mã, sườn tăng cứng, số lượng bu-lông M24/M27 và đinh neo chống cắt.',
            pro: 'Dùng bộ công cụ chuyên sâu tab Steel của Revit (Plates, Stiffeners, Bolts, Welds, Shear Studs) kết hợp Family dầm thép tổ hợp có biến độ vồng chế tạo (Fabrication Camber) và xuất bảng thép kết cấu (tonnage).',
            svg: 'steel_composite_bridge',
            svgCap: 'Mặt cắt Cầu Dầm Thép Liên Hợp (FHWA 3-Span: 4 Dầm I thép + K-Frame + Shear Studs + BMC)',
            shortcuts: ['BM (Beam)', 'BR (Brace / Cross-Frame)', 'Steel → Plate / Bolts / Cuts'],
            theory: `<p><strong>1. Hồ sơ tham chiếu quốc tế thật (FHWA-IF-12-052 Vol. 20 — Design Example 1):</strong> Cầu dầm thép liên hợp 3 nhịp liên tục <code>42.67m + 53.34m + 42.67m</code> (<code>140'-175'-140'</code>), rộng <code>13.41m</code>, 4 dầm chữ I thép hàn tổ hợp cách nhau <code>3.66m</code>, bản mặt cầu BTCT dày <code>215mm</code>. Mô hình này rất sát với các cầu vượt thép nút giao đô thị tại TP.HCM và Hà Nội.</p>
            <div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
                <div class="font-extrabold text-sky-900"><i class="fa-solid fa-industry mr-1"></i> Quy trình 5 bước triển khai Cầu Dầm Thép Liên Hợp LOD 350–400 trong Revit:</div>
                <ol class="list-decimal pl-4 space-y-1.5 text-slate-700 leading-relaxed">
                    <li><strong>Tạo Family Dầm I thép tổ hợp thay đổi chiều dày bản cánh:</strong> Trên cầu 3 nhịp liên tục, vùng mô-men âm trên đỉnh trụ có bản cánh dày hơn (vd <code>t_f = 50mm</code>) so với giữa nhịp (<code>t_f = 28mm</code>). Tách thành các phân đoạn lắp ghép (Field Sections dài 12–18m) nối nhau tại điểm uốn mô-men (<code>0.2L</code>) bằng mối nối bu-lông (<code>Bolted Field Splice</code>).</li>
                    <li><strong>Dựng Sườn tăng cứng (Transverse &amp; Bearing Stiffeners):</strong> Dùng <code>Steel → Plate</code> hoặc Nested Family trong dầm tạo sườn tăng cứng gối dày <code>25–30mm</code> và sườn trung gian cách nhau <code>1.8–2.5m</code>; lưu ý vát góc hàn (<code>Cope / Snipe 40×40mm</code>) tránh chồng đường hàn sườn–cánh.</li>
                    <li><strong>Bố trí Hệ liên kết ngang (Cross-Frame chữ K / X):</strong> Dùng <code>Structural Framing / Brace</code> (thép góc L100×100×10 hoặc chữ C) liên kết vào bản mã hàn trên sườn tăng cứng — kiểm soát cao độ để không đụng ống thoát nước hay đường ống tiện ích dưới gầm cầu.</li>
                    <li><strong>Đinh neo chống cắt (Shear Studs D22×150mm):</strong> Tạo Line-Based Family rải cụm 3–4 đinh neo/hàng theo bước thay đổi (dày hơn ở gần gối <code>@150–200mm</code>, thưa hơn ở giữa nhịp <code>@300–450mm</code>), bật <code>Shared = Yes</code> để đếm chính xác hàng chục nghìn đinh neo.</li>
                    <li><strong>Xuất Bảng Thống Kê Thép Kết Cấu &amp; Phối hợp Tekla/Advance Steel:</strong> Dùng <code>Steel Fabrication</code> / <code>Structural Framing Schedule</code> tính tổng khối lượng thép (<code>γ = 7,850 kg/m³</code>, cộng hệ số phụ kiện hàn/bu-lông 3–5%), hoặc xuất qua định dạng <code>.SMLX</code> sang Advance Steel / IFC sang Tekla Structures cho xưởng chế tạo CNC.</li>
                </ol>
            </div>`,
            pitfall: 'Lỗi hay gặp nhất trên cầu dầm thép liên hợp: quên kiểm tra xung đột giữa cụm đinh neo Shear Studs D22 trên cánh dầm thép với lớp thép đáy của bản mặt cầu (hoặc bu-lông mối nối Splice bản cánh trên đâm vào lớp thép dưới bản mặt cầu)!',
            snippetTitle: 'steel_composite_bridge_boq.txt',
            snippet: `THÔNG SỐ CẦU DẦM THÉP LIÊN HỢP (FHWA 3-SPAN BENCHMARK):\n- Sơ đồ nhịp: 42.67m + 53.34m + 42.67m (Tổng L = 138.68m, Rộng 13.41m)\n- Dầm chủ: 4 Dầm I hàn tổ hợp (Web H=1750x14mm; Flange B=450-550mm, t=25-55mm)\n- Liên kết: Bolted Field Splice (Bu-lông cường độ cao M24/M27 cấp 10.9)\n- Liên kết ngang: Cross-Frame chữ K @6.0m + Sườn tăng cứng gối/trung gian\n- Đinh neo chống cắt: Shear Studs Ø22x150mm (3 đinh/hàng @150-350mm)\n- Tỷ trọng thống kê thép: 7,850 kg/m³ | Định mức thép cầu vượt thép: 220–320 kg/m² mặt cầu`,
            quiz: { q: 'Trên cầu dầm thép liên hợp 3 nhịp liên tục, vị trí tối ưu để đặt mối nối lắp ghép bu-lông ngoài công trường (Bolted Field Splice) là ở đâu?', opts: ['Ngay chính giữa nhịp nơi mô-men dương lớn nhất', 'Ngay trên đỉnh trụ nơi mô-men âm lớn nhất', 'Gần điểm uốn mô-men (khoảng 0.2L tính từ trụ) nơi mô-men uốn nhỏ nhất', 'Bất kỳ đâu miễn chẵn 10m'], ans: 2, exp: 'Đặt Field Splice tại vùng điểm uốn mô-men (~0.2L từ trụ) giúp giảm tối đa số lượng bu-lông và chiều dày bản ghép.' },
            quizzes: [
                { q: 'Vị trí tối ưu để đặt mối nối bu-lông công trường (Bolted Field Splice) trên cầu dầm thép liên tục là ở đâu?', opts: ['Giữa nhịp', 'Ngay đỉnh trụ', 'Gần điểm uốn mô-men (~0.2L tính từ trụ)', 'Đầu mố'], ans: 2, exp: 'Tại vùng điểm uốn (~0.2L), nội lực mô-men uốn nhỏ nhất nên mối nối kinh tế và an toàn nhất.' },
                { q: 'Đinh neo chống cắt (Shear Studs) hàn trên cánh trên dầm thép có chức năng kết cấu gì?', opts: ['Trang trí mặt dầm', 'Truyền lực cắt ngang tạo làm việc liên hợp đồng thời giữa dầm thép và bản mặt cầu BTCT', 'Treo ống thoát nước', 'Chống gỉ bản cánh'], ans: 1, exp: 'Shear Studs khóa trượt ngang giữa bản BTCT và cánh trên dầm thép để hai vật liệu làm việc như 1 tiết diện liên hợp.' },
                { q: 'Khi chạy Clash Detection giữa kết cấu thép và cốt thép bản mặt cầu, cặp đối tượng nào dễ va chạm nhất ngoài công trường?', opts: ['Lan can và cọc khoan nhồi', 'Bản ghép mối nối Splice cánh trên / Shear Studs với lớp thép đáy bản mặt cầu', 'Gối cầu và lớp nhựa mặt đường', 'Đèn chiếu sáng và bệ mố'], ans: 1, exp: 'Bản ghép Splice + đầu bu-lông nhô cao 40–60mm trên cánh trên rất hay cấn lớp thép đáy bản mặt cầu nếu không dựng 3D kiểm tra.' }
            ],
            qaqc: ['Đã tách các đoạn dầm thép (Field Sections) và đặt Splice gần vùng 0.2L', 'Đã dựng đủ sườn tăng cứng, Cross-Frame và Shear Studs (Shared = Yes)', 'Kiểm tra 0 va chạm giữa Splice/Shear Studs với thép đáy bản mặt cầu'],
            video: [
                { t: '1. Phân tích hồ sơ FHWA Composite Steel Bridge', d: 'Sơ đồ 3 nhịp 42.67+53.34+42.67m và cấu tạo 4 dầm I tổ hợp.' },
                { t: '2. Dựng Dầm I thay đổi chiều dày bản cánh & Sườn', d: 'Dùng tab Steel trong Revit dựng Plates, Stiffeners và vát góc hàn.' },
                { t: '3. Lắp ghép Cross-Frame & Bolted Field Splice', d: 'Kiểm soát bu-lông cường độ cao và cụm đinh neo Shear Studs.' },
                { t: '4. Xuất bảng khối lượng thép (7,850 kg/m³) & SMLX', d: 'Kết nối sang xưởng chế tạo CNC Advance Steel / Tekla.' }
            ],
            yt: [{ t: 'Revit Steel Bridge Modeling & Fabrication Connections', url: 'https://www.youtube.com/results?search_query=Revit+steel+composite+bridge+modeling+stiffeners+shear+studs', src: 'Steel Bridge BIM' }],
            inputs: [
                { name: 'FHWA_SteelBridge_3Span_2_8B.csv', type: 'CSV Hồ sơ FHWA', content: 'Section_Zone,Length_m,Web_mm,TopFlange_mm,BotFlange_mm,Stud_Spacing_mm\nSpan1_Pos,32.0,1750x14,450x25,500x35,300\nPier1_Neg,21.3,1750x16,550x50,550x55,150\nSpan2_Pos,32.0,1750x14,450x28,500x38,250\n', mime: 'text/csv', bom: true },
                { name: 'starter_steel_bridge_2_8B.txt', type: 'Khung bài làm', content: '# TODO: Nêu cấu tạo chính cầu dầm thép liên hợp trong Revit Steel, vị trí Field Splice và vai trò Shear Studs\n', mime: 'text/plain', bom: false }
            ],
            reqs: ['Nêu đủ bộ phận cầu thép liên hợp: `Dầm I tổ hợp`, `Sườn tăng cứng (Stiffener)`, `Cross-Frame` và `Shear Studs`.', 'Chỉ rõ vị trí đặt mối nối `Field Splice` (~0.2L) và kiểm tra va chạm với thép bản mặt cầu.', 'Nêu tỷ trọng thép `7850 kg/m³` khi xuất BOQ.'],
            starter: `# Quy trình mô hình Cầu Dầm Thép Liên Hợp trong Revit:\n`,
            buggy: `Dựng 1 khối dầm thép nguyên dài 138m không có mối nối và không dựng đinh neo chống cắt.`,
            perfect: `1. Tách dầm I tổ hợp thành các Field Sections nối bằng Bolted Field Splice gần điểm uốn mô-men (~0.2L).\n2. Dựng Sườn tăng cứng (Stiffeners), hệ liên kết ngang Cross-Frame chữ K và rải Shear Studs D22 (Shared=Yes) trên cánh trên.\n3. Chạy Clash giữa Splice/Shear Studs với thép đáy bản mặt cầu và xuất BOQ thép kết cấu (7850 kg/m³).`,
            rubric: [
                { l: 'Đủ Stiffener, Cross-Frame & Shear Studs', w: 40, fn: c => /(Stiffener|sườn)/i.test(c) && /(Cross-Frame|liên kết ngang)/i.test(c) && /(Stud|đinh neo)/i.test(c), h: 'Nêu đủ sườn tăng cứng, Cross-Frame và đinh neo Shear Studs' },
                { l: 'Vị trí Field Splice (~0.2L) & Check Clash', w: 35, fn: c => /(Splice|mối nối)/i.test(c) && /(0\.2|điểm uốn|Clash|va chạm)/i.test(c), h: 'Đặt Field Splice gần 0.2L và check va chạm với thép bản mặt cầu' },
                { l: 'BOQ thép kết cấu (7850 kg/m³)', w: 25, fn: c => /7850|7,850/i.test(c), h: 'Tính khối lượng thép theo tỷ trọng 7850 kg/m³' }
            ]
        },
        '2.8C': {
            id: '2.8C',
            title: 'Cầu Cạn Đô Thị & Metro: Dầm Hộp Đúc Sẵn Lắp Ghép (Precast Segmental Box Girder & Shear Keys)',
            subtitle: 'Làm chủ công nghệ cầu cạn đường sắt đô thị và cao tốc trên cao: dựng đốt dầm hộp đúc sẵn (Match-Cast Segments), khóa chống cắt Shear Keys, khối chuyển hướng cáp ngoài (Deviator) và kiểm soát hình học bãi đúc.',
            manual: 'Mô hình cả nhịp cầu cạn thành 1 khối Extrusion dài 35m — không thể quản lý từng đốt đúc sẵn, không gán được trình tự lắp ghép 4D và không kiểm soát được trọng lượng cẩu từng đốt (45–65 tấn).',
            pro: 'Tách 3 dòng Adaptive Family chuẩn (Đốt đỉnh trụ S0, Đốt điển hình S1–Sn, Đốt chuyển hướng Deviator), dựng rõ Shear Keys, lỗ thông cáp DƯL ngoài và gán mã WBS từng đốt phục vụ bãi đúc (Casting Yard).',
            svg: 'segmental_box',
            svgCap: 'Cấu tạo đốt Dầm Hộp Đúc Sẵn Lắp Ghép (Shear Keys, Cáp DƯL ngoài & Chuỗi Match-Cast)',
            shortcuts: ['Create Form (Solid/Void)', 'Cut Geometry', 'Assembly / Part WBS'],
            theory: `<p><strong>1. Đặc thù của Cầu Cạn Metro &amp; Cao tốc trên cao (Precast Segmental Balanced Cantilever / Span-by-Span):</strong> Các dự án Metro (tuyến số 1 Bến Thành – Suối Tiên, Nhổn – Ga Hà Nội) và cầu cạn Vành đai 3 TP.HCM sử dụng hàng nghìn đốt dầm hộp đúc sẵn theo phương pháp đúc tiếp hợp (<strong>Match-Cast</strong>), chiều dài mỗi đốt <code>2.5–3.2m</code>, trọng lượng khống chế <code>45–65 tấn</code> theo sức nâng giá lao dầm (Launching Gantry).</p>
            <div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
                <div class="font-extrabold text-teal-900"><i class="fa-solid fa-cubes mr-1"></i> Quy trình 4 bước triển khai BIM Cầu Đốt Đúc Sẵn (Segmental Bridge):</div>
                <ol class="list-decimal pl-4 space-y-1.5 text-slate-700 leading-relaxed">
                    <li><strong>Phân loại 3 Family Đốt chủ đạo:</strong> (1) <em>Pier Segment (S0)</em> có vách ngăn dày <code>1.2–1.5m</code>, lỗ người chui, hốc neo cáp DƯL ngoài và bệ kích tạm; (2) <em>Deviator Segment</em> có dầm sườn chuyển hướng cáp DƯL ngoài; (3) <em>Typical Segment</em> có vát nách hộp, gờ cáp và rãnh dán keo Epoxy dày <code>1–2mm</code>.</li>
                    <li><strong>Dựng Khóa chống cắt (Multi-Key Shear Keys):</strong> Tạo Nested Void/Solid Family hình thang lồi (mặt đực) và lõm (mặt cái) rải dọc hai sườn dầm và bản đáy để truyền lực cắt giữa các đốt khi lắp ghép trước khi keo Epoxy đóng rắn.</li>
                    <li><strong>Quản lý Mã hóa Bãi Đúc &amp; Trọng lượng Từng Đốt (Casting Yard Control):</strong> Gắn Shared Parameter <code>SEG_ID</code> (vd <code>P05-S01L</code>), <code>SEG_Weight_Ton = Volume * 2.55</code> (tính cả cốt thép ~2.55 t/m³) để kiểm soát không đốt nào vượt sức nâng của cần trục/giá lao dầm.</li>
                    <li><strong>Hồ sơ Bản vẽ Đốt &amp; Tọa độ 4 Chốt Kiểm Soát Hình Học (Geometry Control):</strong> Mỗi đốt trên bản vẽ chế tạo có 4 điểm mốc trắc đạc trên mặt bản nắp để đo kiểm độ cong thực tế tại bãi đúc (Short-line / Long-line Casting Cell).</li>
                </ol>
            </div>`,
            pitfall: 'Trên cầu cong, các đốt dầm đúc sẵn không có hai mặt đầu song song mà tạo thành hình nêm (wedge shape) theo bán kính cong R và góc siêu cao! Nếu dùng Family mặt cắt thẳng thay vì Adaptive 2 mặt phẳng đầu–cuối xoay theo pháp tuyến đường cong, các khe nối đốt sẽ bị hở hoặc chồng lấn hàng chục milimet.',
            snippetTitle: 'segmental_box_girder_control.txt',
            snippet: `QUY CHUẨN QUẢN LÝ ĐỐT DẦM HỘP ĐÚC SẴN (PRECAST SEGMENTAL):\n- Chiều dài mỗi đốt: 2.5m – 3.2m | Bê tông C50–C60\n- Trọng lượng đốt kiểm soát: Weight_Ton = Volume_m3 * 2.55 <= 65 tấn (Giới hạn cẩu/gantry)\n- 3 loại đốt: Pier Segment (S0), Deviator Segment (Chuyển hướng cáp ngoài), Typical Segment\n- Chi tiết bắt buộc LOD 350: Shear Keys (Khóa chống cắt sườn & đáy) + Ống lồng cáp PT trong/ngoài\n- Mã WBS theo dõi từ bãi đúc đến công trường: VIADUCT-SPAN05-SEG04`,
            quiz: { q: 'Khóa chống cắt hình thang (Shear Keys) trên mặt tiếp giáp giữa hai đốt dầm hộp đúc sẵn có tác dụng chính là gì?', opts: ['Làm đẹp bề mặt bê tông', 'Định vị chính xác khi ghép đốt và truyền lực cắt giữa các đốt dầm', 'Giảm lượng bê tông tiêu thụ', 'Làm lỗ thoát nước mưa'], ans: 1, exp: 'Shear Keys giúp căn chỉnh khớp tuyệt đối khi lắp ghép Match-Cast và truyền lực cắt qua mối nối đốt.' },
            quizzes: [
                { q: 'Khóa chống cắt (Shear Keys) trên sườn đốt dầm hộp đúc sẵn có tác dụng gì?', opts: ['Trang trí', 'Định vị lắp ghép Match-Cast và truyền lực cắt giữa các đốt', 'Treo dây cáp điện', 'Giảm trọng lượng đốt'], ans: 1, exp: 'Shear Keys đóng vai trò chốt định vị cơ học và truyền lực cắt cực kỳ quan trọng tại mối nối đốt.' },
                { q: 'Vì sao trong Schedule đốt dầm hộp đúc sẵn bắt buộc phải thêm cột Calculated Value tính trọng lượng từng đốt (`Volume * 2.55 tấn/m³`)?', opts: ['Để tính tiền sơn', 'Kiểm soát trọng lượng từng đốt không vượt quá sức nâng của xe cẩu vận chuyển và giá lao dầm (Launching Gantry)', 'Để tính diện tích ván khuôn', 'Không cần thiết'], ans: 1, exp: 'Giá lao dầm và cẩu bãi đúc có giới hạn tải trọng nghiêm ngặt (thường 50–70 tấn/đốt).' },
                { q: 'Đốt Deviator Segment trong cầu cạn lắp ghép khác gì so với đốt Typical Segment?', opts: ['Không có bản nắp', 'Có khối bê tông sườn chuyển hướng (Deviator Block) và ống thép uốn đổi góc quỹ đạo bó cáp DƯL ngoài', 'Dài gấp 5 lần', 'Đúc bằng bê tông C15'], ans: 1, exp: 'Deviator Segment chứa các khối chuyển hướng cáp DƯL ngoài (External Tendons) nằm bên trong lòng hộp.' }
            ],
            qaqc: ['Tách đủ 3 loại đốt: Pier (S0), Deviator và Typical với Adaptive 2 mặt phẳng đầu–cuối', 'Có đầy đủ Shear Keys, lỗ thông cáp DƯL ngoài và mã SEG_ID', 'Bảng Schedule kiểm soát Weight_Ton <= sức nâng thiết bị thi công'],
            video: [
                { t: '1. Phân loại 3 đốt Pier / Deviator / Typical', d: 'Hiểu rõ cấu tạo đốt dầm hộp đúc sẵn cầu cạn Metro.' },
                { t: '2. Dựng Adaptive Segmental + Shear Keys', d: 'Tạo mặt cắt hình nêm khớp tuyệt đối trên đường cong bán kính nhỏ.' },
                { t: '3. Gán mã WBS & Kiểm soát Trọng lượng cẩu', d: 'Tự động tính Weight_Ton và xuất bản vẽ bãi đúc Match-Cast.' },
                { t: '4. Ứng dụng mô phỏng 4D Launching Gantry', d: 'Liên kết mã SEG_ID với trình tự cẩu lắp từng đốt trên Navisworks.' }
            ],
            yt: [{ t: 'Precast Segmental Box Girder Bridge BIM Modeling in Revit', url: 'https://www.youtube.com/results?search_query=Revit+precast+segmental+box+girder+bridge+adaptive', src: 'Segmental BIM' }],
            inputs: [
                { name: 'Metro_Segmental_Schedule_2_8C.csv', type: 'CSV Bãi đúc đốt', content: 'SEG_ID,Type,Length_m,Vol_m3,Weight_Ton,Cast_Status\nSP01-S01,Pier_S0,2.40,24.8,63.2,Ready\nSP01-S02,Typical,3.00,19.4,49.5,Ready\nSP01-S03,Deviator,3.00,22.6,57.6,Casting\nSP01-S04,Typical,3.00,19.4,49.5,Planned\n', mime: 'text/csv', bom: true },
                { name: 'starter_segmental_2_8C.txt', type: 'Khung bài làm', content: '# TODO: Nêu 3 loại đốt dầm hộp đúc sẵn, vai trò Shear Keys và công thức kiểm soát trọng lượng cẩu\n', mime: 'text/plain', bom: false }
            ],
            reqs: ['Phân biệt đủ 3 loại đốt: `Pier (S0)`, `Deviator` và `Typical`.', 'Nêu vai trò `Shear Keys` và lý do dùng `Adaptive` 2 mặt cắt đầu–cuối trên cầu cong.', 'Nêu cách kiểm soát trọng lượng đốt (`Weight = Volume * 2.55`) theo sức nâng thiết bị.'],
            starter: `# Quy chuẩn mô hình Cầu Cạn Đốt Đúc Sẵn (Precast Segmental):\n`,
            buggy: `Vẽ nguyên nhịp 35m thành 1 khối duy nhất rồi chia nét 2D trên bản vẽ.`,
            perfect: `1. Tách 3 loại đốt: Pier Segment (S0), Deviator Segment (chuyển hướng cáp DƯL ngoài) và Typical Segment.\n2. Dựng bằng Adaptive 2 mặt phẳng đầu-cuối (khớp hình nêm trên cầu cong) kèm khóa chống cắt Shear Keys.\n3. Gán mã WBS SEG_ID và tính Weight_Ton = Volume * 2.55 để kiểm soát không vượt sức nâng Launching Gantry.`,
            rubric: [
                { l: 'Đủ 3 loại đốt S0 / Deviator / Typical', w: 40, fn: c => /(Pier|S0)/i.test(c) && /Deviator/i.test(c) && /Typical/i.test(c), h: 'Phân biệt Pier (S0), Deviator và Typical Segment' },
                { l: 'Shear Keys & Adaptive cầu cong', w: 30, fn: c => /Shear\s*Key/i.test(c) && /Adaptive/i.test(c), h: 'Dựng Shear Keys và dùng Adaptive cho đường cong' },
                { l: 'Kiểm soát trọng lượng cẩu & WBS', w: 30, fn: c => /(2\.5|trọng lượng|Weight|Gantry|cẩu)/i.test(c), h: 'Tính kiểm soát trọng lượng từng đốt theo sức nâng thiết bị' }
            ]
        },
        '2.9B': {
            id: '2.9B',
            title: 'Công Trình Trên Tuyến: Family Cống Hộp 1–3 Cửa, Hầm Chui Dân Sinh & Tường Chắn Đất BTCT',
            subtitle: 'Làm chủ mảng việc chiếm 50% khối lượng BIM dự án đường cao tốc: tạo Family Cống hộp tham biến (bám góc xiên Skew & độ dốc lòng cống), tường đầu/tường cánh, Hầm chui dân sinh và Tường chắn đất chữ L.',
            manual: 'Mỗi vị trí cống hộp trên tuyến cao tốc dài 50km có chiều dài, độ dốc lòng cống và góc xiên khác nhau — dựng thủ công bằng Model In-Place mất cả tháng và không thể sửa đồng loạt.',
            pro: 'Xây dựng bộ 3 Parametric Family tái sử dụng vĩnh viễn: Box Culvert (1–3 cửa, nách vát, băng cản nước), Wingwall/Headwall (xoay góc Skew) và Retaining Wall chữ L bám cao độ địa hình.',
            svg: 'box_culvert_wall',
            svgCap: 'Cống hộp BTCT 2 cửa (Nách vát + Băng cản nước) & Tường chắn đất chữ L tham biến',
            shortcuts: ['RP (Ref Plane)', 'EQ (Equal Constraint)', 'Sweep / Swept Blend'],
            theory: `<p><strong>1. Thực tế dự án Cao tốc tại Việt Nam:</strong> Trên 10 km cao tốc thường chỉ có 2–4 cây cầu nhưng có tới <strong>15–30 cống hộp thoát nước, hầm chui dân sinh và hàng nghìn mét tường chắn đất đường đầu cầu</strong>. Ai làm chủ bộ thư viện Family Công trình trên tuyến sẽ rút ngắn thời gian triển khai BIM hạ tầng xuống còn 1/5!</p>
            <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
                <div class="font-extrabold text-indigo-900"><i class="fa-solid fa-road mr-1"></i> Quy trình dựng 3 Family Công trình trên tuyến đạt chuẩn LOD 350:</div>
                <ol class="list-decimal pl-4 space-y-1.5 text-slate-700 leading-relaxed">
                    <li><strong>Family Thân Cống Hộp 1–3 Cửa (Box Culvert Segment):</strong> Mở <code>Metric Generic Model Adaptive.rft</code> (hoặc Line-Based), đặt biến <code>B_Clear</code> (khẩu độ 1 cửa: 2.0–4.0m), <code>H_Clear</code> (chiều cao thông thủy), <code>t_Wall</code>, <code>t_Top</code>, <code>t_Bot</code>, kích thước <strong>nách vát góc <code>Haunch = 250×250mm</code></strong> và khe biến dạng giữa các đốt cống (<code>L_seg = 2.0m</code> đúc sẵn hoặc <code>8–10m</code> đổ tại chỗ có băng cản nước PVC).</li>
                    <li><strong>Tường đầu – Tường cánh Cống (Headwall &amp; Wingwall) bám góc Skew:</strong> Dùng công thức khóa góc xòe tường cánh <code>α = 30°</code> và vát đỉnh tường theo mái taluy nền đường (<code>1:1.5</code> hoặc <code>1:1.75</code>), kèm sân cống, tường chân khay chống xói và tấm đá hộc gia cố hạ lưu.</li>
                    <li><strong>Hầm Chui Dân Sinh (Underpass):</strong> Tương tự cống hộp khẩu độ lớn (<code>4.5×3.5m</code> đến <code>8.0×4.75m</code>) nhưng bắt buộc thêm gờ bộ hành, rãnh thoát nước mặt đường hầm, hệ chiếu sáng và <strong>kiểm soát tĩnh không thông xe</strong> dọc theo đường cong đứng.</li>
                    <li><strong>Tường Chắn Đất BTCT chữ L / chữ T (Retaining Wall):</strong> Tạo Adaptive 2 điểm (điểm đầu – điểm cuối mỗi phân đoạn <code>L = 6–10m</code>) với chiều cao <code>H_Start</code> và <code>H_End</code> biến thiên mượt theo trắc dọc đường đầu cầu, lồng sẵn <strong>lỗ thoát nước Weep Holes Ø100 @2.0m</strong> (Void Extrusion) và lớp đá dăm lọc sau tường.</li>
                </ol>
            </div>`,
            pitfall: 'Lỗi hay gặp nhất khi dựng cống hộp xiên (Skew Culvert): chỉ xoay thân cống theo góc Skew mà quên cắt xiên hai đầu tường đầu song song với mép đường cao tốc, khiến tường đầu thò ra khỏi mái taluy hoặc bị đất đắp phủ lấp miệng cống!',
            snippetTitle: 'box_culvert_retaining_wall_params.txt',
            snippet: `BỘ THAM BIẾN CHUẨN FAMILY CỐNG HỘP & TƯỜNG CHẮN:\n1. Box Culvert (Can Host Rebar = Yes):\n   - Type: B_Clear, H_Clear, Num_Cells (1/2/3), t_Top, t_Bot, t_Wall, Haunch_Size\n   - Instance: L_Culvert, Slope_Invert (%), Skew_Angle (°), Z_Invert_In, Z_Invert_Out\n   - Auto-check: Z_Invert_Out = Z_Invert_In - L_Culvert * (Slope_Invert / 100)\n2. Retaining Wall (Adaptive 2 điểm, phân đoạn 6–10m):\n   - Instance: H_Start, H_End, B_Footing, Toe_Len, Heel_Len, WeepHole_Spacing = 2000mm`,
            quiz: { q: 'Trong Family Cống hộp thoát nước đặt xuyên qua nền đường cao tốc, vì sao cần tạo các nách vát góc (Haunch 200–300mm) ở 4 góc bên trong lòng cống?', opts: ['Để tăng tốc độ chảy của nước', 'Giảm tập trung ứng suất mô-men góc khung cứng, tăng khả năng chịu cắt và dễ thi công cốt thép góc', 'Cho đẹp mắt khi render', 'Để giảm chiều dài cống'], ans: 1, exp: 'Nách vát (Haunch) giảm mô-men cục bộ tại nút khung chữ nhật, tăng sức kháng cắt và tạo không gian đặt thép gia cường góc.' },
            quizzes: [
                { q: 'Tác dụng kết cấu của nách vát (Haunch) tại 4 góc bên trong thân cống hộp BTCT là gì?', opts: ['Làm đẹp', 'Giảm ứng suất tập trung, tăng khả năng chịu cắt tại góc khung và dễ bố trí thép góc', 'Tiết kiệm bê tông', 'Giảm độ dốc lòng cống'], ans: 1, exp: 'Haunch tăng chiều dày hiệu dụng tại vùng mô-men và lực cắt cực đại ở góc khung cống.' },
                { q: 'Với Cống hộp dài L = 40m, cao độ đáy cửa vào Z_in = +8.500m, độ dốc lòng cống i = 1.0%, cao độ đáy cửa ra Z_out bằng bao nhiêu?', opts: ['+8.100 m', '+8.460 m', '+8.900 m', '+4.500 m'], ans: 0, exp: 'ΔZ = 40 × 1.0% = 0.400 m → Z_out = 8.500 - 0.400 = +8.100 m.' },
                { q: 'Chi tiết nhỏ nhưng bắt buộc có trong Family Tường chắn đất BTCT chữ L để tránh áp lực nước ngầm đẩy lật tường là gì?', opts: ['Gối cao su', 'Lỗ thoát nước thân tường (Weep Holes Ø90–Ø110 @1.5–2.0m) và khe biến dạng mỗi 6–10m', 'Ống siêu âm D114', 'Đinh neo Shear Stud'], ans: 1, exp: 'Thiếu lỗ thoát nước Weep Holes làm nước tích tụ sau lưng tường gây tăng áp lực thủy tĩnh dẫn đến lật hoặc trượt tường chắn.' }
            ],
            qaqc: ['Family Cống hộp bật Can Host Rebar = Yes, có đủ nách vát và biến độ dốc lòng cống', 'Tường đầu/tường cánh vát khớp mái taluy 1:1.5 và góc Skew tuyến đường', 'Tường chắn đất tách phân đoạn 6–10m, có khe lún và lỗ thoát nước Weep Holes'],
            video: [
                { t: '1. Cấu tạo tham biến Cống hộp 1–3 cửa', d: 'Khóa Reference Planes, nách vát góc và băng cản nước giữa các đốt.' },
                { t: '2. Dựng Tường đầu & Tường cánh bám mái taluy', d: 'Cắt vát theo góc Skew tuyến và dốc taluy nền đường 1:1.5.' },
                { t: '3. Family Tường chắn đất chữ L Adaptive', d: 'Biến thiên chiều cao H_Start → H_End và tự rải lỗ Weep Holes.' },
                { t: '4. Xuất Schedule tổng hợp Cống & Tường chắn toàn tuyến', d: 'Bóc tách bê tông, bê tông lót, đá hộc gia cố và thép đồng loạt.' }
            ],
            yt: [{ t: 'Revit Parametric Box Culvert & Retaining Wall Family', url: 'https://www.youtube.com/results?search_query=Revit+parametric+box+culvert+retaining+wall+adaptive+family', src: 'Infra Family BIM' }],
            inputs: [
                { name: 'Highway_BoxCulverts_List_2_9B.csv', type: 'CSV Danh mục Cống', content: 'Culvert_ID,Station,Cells,B_m,H_m,L_m,Skew_deg,Slope_pct,Z_In_m\nCH-01,Km12+420,2,3.0,2.5,38.5,15,1.0,8.500\nCH-02,Km13+110,1,2.0,2.0,34.0,0,1.2,9.240\nHC-01,Km14+050,1,6.0,4.5,36.0,10,0.5,10.100\n', mime: 'text/csv', bom: true },
                { name: 'starter_culvert_2_9B.txt', type: 'Khung bài làm', content: '# TODO: Trình bày bộ tham biến Family Cống hộp (Haunch, Skew, Slope) và Tường chắn đất chữ L (Weep Holes)\n', mime: 'text/plain', bom: false }
            ],
            reqs: ['Khai báo bộ tham biến Cống hộp (`B_Clear`, `H_Clear`, `Haunch`, `Skew`, `Slope_Invert`).', 'Viết công thức tính `Z_Invert_Out` từ `Z_Invert_In`, chiều dài và độ dốc.', 'Nêu chi tiết bắt buộc cho Tường chắn đất (`H_Start`/`H_End`, phân đoạn `6–10m`, `Weep Holes`).'],
            starter: `# Thiết lập Family Cống Hộp & Tường Chắn Đất:\n`,
            buggy: `Vẽ cống hộp bằng tường thẳng không có nách vát, đặt nằm ngang 0% và không chừa lỗ thoát nước tường chắn.`,
            perfect: `1. Family Cống hộp: Tham biến B_Clear, H_Clear, Haunch (250mm), Skew_Angle, Slope_Invert (%) và bật Can Host Rebar = Yes.\n2. Cao độ đáy ra: Z_Invert_Out = Z_Invert_In - L_Culvert * (Slope_Invert / 100).\n3. Family Tường chắn chữ L: Adaptive 2 điểm biến thiên H_Start -> H_End, chia phân đoạn 6-10m có khe lún và lỗ thoát nước Weep Holes Ø100 @2.0m.`,
            rubric: [
                { l: 'Tham biến Cống hộp & Nách vát (Haunch)', w: 35, fn: c => /(Haunch|nách vát)/i.test(c) && /Skew/i.test(c) && /(Slope|độ dốc)/i.test(c), h: 'Có Haunch, góc Skew và độ dốc lòng cống Slope_Invert' },
                { l: 'Công thức cao độ cửa ra Z_Invert_Out', w: 30, fn: c => /(Z_Invert|Z_out)/i.test(c) && /100/i.test(c), h: 'Z_Invert_Out = Z_Invert_In - L * (Slope / 100)' },
                { l: 'Tường chắn chữ L, phân đoạn & Weep Holes', w: 35, fn: c => /(Tường chắn|Retaining)/i.test(c) && /(Weep|lỗ thoát nước)/i.test(c), h: 'Có phân đoạn khe lún 6-10m và lỗ thoát nước Weep Holes' }
            ]
        },
        '2.13B': {
            id: '2.13B',
            title: 'Triển Khai Bộ Bản Vẽ Cầu Đường Chuẩn TCVN (Bố Trí Chung, Bảng Tọa Độ & Xuất DWG Sạch Layer)',
            subtitle: 'Hoàn thiện hồ sơ phát hành TKKT/BVTC trực tiếp từ Revit: Bản vẽ Bố trí chung (GA), Bình đồ định vị tọa độ VN-2000, Cắt dọc – Cắt ngang cầu, quản lý Sheet List và chuẩn hóa Layer khi xuất AutoCAD (.dwg) theo yêu cầu Chủ đầu tư Việt Nam.',
            manual: 'Dựng xong mô hình 3D Revit nhưng lại xuất hình cắt thô sang AutoCAD vẽ đè nét, nhập lại tọa độ bằng tay — vừa tốn gấp đôi nhân công vừa đứt gãy liên kết BIM khi có điều chỉnh.',
            pro: 'Dùng View Templates + Scope Box + Spot Coordinates (VN-2000) + Key Schedules tạo trọn bộ bản vẽ Bố trí chung, Bản vẽ Mố/Trụ/Dầm trực tiếp trên Revit và cấu hình Export DWG Layer Mapping chuẩn TCVN.',
            svg: 'ga_drawing_tcvn',
            svgCap: 'Bố cục Bản vẽ Bố trí chung Cầu (GA Drawing A1) & Cấu hình Xuất CAD DWG Sạch Layer',
            shortcuts: ['EL (Spot Elev)', 'Spot Coordinate (VN-2000)', 'File → Export → CAD Formats (DWG)'],
            theory: `<p><strong>1. Thực tế nghiệm thu tại Việt Nam:</strong> Chủ đầu tư và Tư vấn thẩm tra luôn yêu cầu bàn giao song song <strong>Mô hình Revit/IFC + Bộ bản vẽ PDF/DWG chuẩn TCVN</strong>. Nếu xuất DWG mà không thiết lập bảng ánh xạ Layer (<code>Export Layers DWG</code>), file CAD sẽ bị loạn hàng trăm layer mặc định tên tiếng Anh và sai độ dày nét in.</p>
            <div class="mt-3 p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-2 text-xs">
                <div class="font-extrabold text-emerald-900"><i class="fa-solid fa-file-signature mr-1"></i> Quy trình 5 bước dàn bộ Hồ sơ Bản vẽ Cầu Đường chuẩn TCVN:</div>
                <ol class="list-decimal pl-4 space-y-1.5 text-slate-700 leading-relaxed">
                    <li><strong>Tạo hệ thống View đúng tỷ lệ:</strong> Bố trí chung Cắt dọc &amp; Bình đồ (<code>1:200</code> hoặc <code>1:250</code>), Cắt ngang cầu (<code>1:50</code>), Hình học Mố/Trụ (<code>1:50</code>), Cốt thép chi tiết (<code>1:20 / 1:25</code>). Khóa toàn bộ hiển thị bằng <strong>View Templates</strong>.</li>
                    <li><strong>Ghi Cao độ &amp; Tọa độ VN-2000 tự động:</strong> Chọn <code>Annotate → Spot Coordinate</code> (đặt <code>Coordinate Origin = Survey Point</code>) để bấm thẳng vào tâm Mố M1/M2, Trụ T1/T2 và 28 cọc khoan nhồi → hiện ngay tọa độ thật <code>X = 1,223,541.340 / Y = 605,926.814</code> (không bao giờ gõ tay!).</li>
                    <li><strong>Tạo Bảng Tọa độ &amp; Tóm tắt Khối lượng trên Sheet:</strong> Dùng Schedule (lọc theo <code>Structural Foundations</code> / <code>Bridge Piers</code> có Shared Parameter <code>VN2000_X, VN2000_Y, CutOff_Elev</code>) kéo thẳng lên bản vẽ Định vị Cọc.</li>
                    <li><strong>Cấu hình DWG Export Setup chuẩn TCVN (<code>Export Layers</code>):</strong> Vào <code>File → Export → Options → Export Setups DWG/DXF</code>: đặt <code>Units &amp; Coordinates = Millimeter + Shared Coordinates</code> (để mở CAD lên đúng vị trí VN-2000!), ánh xạ Layer (vd <code>Bridge Piers → STR-BRIDGE-PIER (Color 7)</code>, <code>Structural Rebar → STR-REBAR (Color 1/Red)</code>), tick chọn <em>Export views on sheets and links as external references = OFF</em> nếu cần gửi 1 file DWG độc lập.</li>
                    <li><strong>Kiểm tra Nét in &amp; Phát hành hàng loạt:</strong> Dùng <code>Sheet List</code> quản lý Revision (<code>R0</code>, <code>R1</code>, <code>IFC</code>), kiểm tra 0 dòng text đè nhau và xuất PDF/DWG hàng loạt đúng tên chuẩn ISO 19650.</li>
                </ol>
            </div>`,
            pitfall: 'Lỗi cực phổ biến khi xuất DWG cho đội thi công: để mặc định Coordinate System Basis = Project Internal thay vì Shared! Kết quả là khi kỹ sư trắc đạc mở file DWG lên để trút tọa độ vào máy toàn đạc điện tử, toàn bộ cọc bị lệch về gốc (0,0) sai hoàn toàn tọa độ VN-2000!',
            snippetTitle: 'dwg_export_setup_tcvn.txt',
            snippet: `CẤU HÌNH BẮT BUỘC KHI XUẤT DWG TỪ REVIT CẦU ĐƯỜNG:\n1. Units & Coordinates:\n   - One DWG unit is: Millimeter (hoặc Meter cho Bình đồ tổng mặt bằng)\n   - Coordinate system basis: Shared (BẮT BUỘC để giữ nguyên VN-2000!)\n2. Layer Mapping chuẩn:\n   - Bridge Abutments / Piers  -> STR-KCPD-CONC (Cut: Color 7, Proj: Color 8)\n   - Bridge Framing / Decks    -> STR-KCPT-CONC (Cut: Color 4, Proj: Color 8)\n   - Structural Rebar          -> STR-REBAR-MAIN (Color 1 - Đỏ)\n   - Dimensions & Annotations  -> STR-ANNO-DIM (Color 3 - Xanh lá)\n3. Spot Coordinate & Spot Elevation: Coordinate Origin = Survey Point (Hòn Dấu)`,
            quiz: { q: 'Trong hộp thoại DWG Export Setup của Revit, mục Coordinate system basis phải chọn giá trị nào để bản vẽ bình đồ xuất sang AutoCAD giữ nguyên tọa độ VN-2000?', opts: ['Project Internal', 'Shared', 'Origin to Origin', 'Center to Center'], ans: 1, exp: 'Chọn Shared giúp file DWG xuất ra giữ đúng tọa độ quốc gia VN-2000 đã thiết lập trong Survey Point.' },
            quizzes: [
                { q: 'Để file DWG xuất từ Revit giữ nguyên tọa độ VN-2000 cho kỹ sư trắc đạc, mục Coordinate system basis phải chọn gì?', opts: ['Project Internal', 'Shared', 'Manual Center', 'Random'], ans: 1, exp: 'Coordinate system basis = Shared xuất chính xác theo Survey Point VN-2000.' },
                { q: 'Trong công cụ Spot Coordinate để ghi tọa độ tâm cọc đúng VN-2000 trên mặt bằng Revit, tham số Type Property nào phải đặt là Survey Point?', opts: ['Text Size', 'Coordinate Origin', 'Leader Arrowhead', 'Color'], ans: 1, exp: 'Coordinate Origin = Survey Point (thay vì Project Base Point) hiển thị tọa độ thật VN-2000.' },
                { q: 'Khi tạo bản vẽ Bố trí chung cầu (GA Drawing), tỷ lệ chuẩn phổ biến cho Cắt dọc / Bình đồ và Cắt ngang cầu lần lượt là bao nhiêu?', opts: ['1:5 và 1:2', '1:200 (hoặc 1:250) cho Cắt dọc/Bình đồ và 1:50 cho Cắt ngang cầu', '1:5000 và 1:1000', '1:1 cho tất cả'], ans: 1, exp: 'Theo TCVN bản vẽ cầu đường, Bố trí chung cắt dọc/bình đồ dùng 1:200–1:250, mặt cắt ngang dùng 1:50.' }
            ],
            qaqc: ['Spot Coordinate & Spot Elevation lấy đúng gốc Survey Point (VN-2000 & Hòn Dấu)', 'DWG Export Setup đã cấu hình Coordinate Basis = Shared và Layer Mapping sạch', 'Bộ Sheet List có đầy đủ Revision, Khung tên TCVN và 0 lỗi đè chữ'],
            video: [
                { t: '1. Tổ chức bộ View Templates GA & Chi tiết', d: 'Chuẩn hóa tỷ lệ 1:200, 1:50, 1:25 và khóa hiển thị thống nhất.' },
                { t: '2. Gắn Spot Coordinate VN-2000 & Spot Elevation', d: 'Tự động lấy tọa độ cọc, mố, trụ không cần nhập tay.' },
                { t: '3. Cấu hình DWG Export Layer Mapping', d: 'Xuất file CAD chuẩn Layer, đúng màu in CTB và giữ tọa độ Shared.' },
                { t: '4. Đóng gói phát hành PDF/DWG theo Sheet List', d: 'Kiểm soát Revision và đặt tên file bản vẽ chuẩn ISO 19650.' }
            ],
            yt: [{ t: 'Revit to AutoCAD DWG Export Setup & Shared Coordinates', url: 'https://www.youtube.com/results?search_query=Revit+export+DWG+layer+mapping+shared+coordinates+tutorial', src: 'BIM Documentation' }],
            inputs: [
                { name: 'Revit_DWG_LayerMapping_TCVN_2_13B.txt', type: 'TXT Export Layer', content: '# Revit Category\tLayer_Projection\tColor_Proj\tLayer_Cut\tColor_Cut\nBridge Abutments\tSTR-KCPD-PROJ\t8\tSTR-KCPD-CUT\t7\nBridge Piers\tSTR-KCPD-PROJ\t8\tSTR-KCPD-CUT\t7\nBridge Framing\tSTR-KCPT-PROJ\t8\tSTR-KCPT-CUT\t4\nStructural Rebar\tSTR-REBAR\t1\tSTR-REBAR\t1\n', mime: 'text/plain', bom: false },
                { name: 'starter_ga_dwg_2_13B.txt', type: 'Khung bài làm', content: '# TODO: Nêu cấu hình Spot Coordinate VN-2000 và 3 thiết lập bắt buộc trong DWG Export Setup\n', mime: 'text/plain', bom: false }
            ],
            reqs: ['Nêu đúng `Coordinate Origin = Survey Point` cho `Spot Coordinate` / `Spot Elevation`.', 'Nêu bắt buộc chọn `Coordinate system basis = Shared` trong `DWG Export Setup`.', 'Nêu việc thiết lập `Layer Mapping` và `View Template` thống nhất tỷ lệ bản vẽ cầu.'],
            starter: `# Quy chuẩn xuất Bộ Bản vẽ Cầu Đường & DWG từ Revit:\n`,
            buggy: `Để Coordinate basis = Project Internal, gõ tay tọa độ cọc bằng Text và xuất DWG mặc định không map layer.`,
            perfect: `1. Khóa hiển thị bản vẽ Bố trí chung (1:200) và Cắt ngang (1:50) bằng View Template.\n2. Gắn Spot Coordinate và Spot Elevation đặt Coordinate Origin = Survey Point để tự lấy tọa độ VN-2000 & cao độ Hòn Dấu.\n3. Trong DWG Export Setup, đặt Coordinate system basis = Shared và cấu hình Layer Mapping chuẩn TCVN trước khi phát hành hàng loạt.`,
            rubric: [
                { l: 'Spot Coordinate gốc Survey Point (VN-2000)', w: 35, fn: c => /(Spot\s*Coordinate|Survey\s*Point)/i.test(c), h: 'Đặt Coordinate Origin = Survey Point cho Spot Coordinate' },
                { l: 'DWG Export Coordinate basis = Shared', w: 35, fn: c => /Shared/i.test(c) && /DWG/i.test(c), h: 'Bắt buộc chọn Coordinate system basis = Shared khi xuất DWG' },
                { l: 'Layer Mapping & View Template', w: 30, fn: c => /Layer/i.test(c) && /(View\s*Template|tỷ lệ)/i.test(c), h: 'Cấu hình Layer Mapping và View Template thống nhất' }
            ]
        }
    };

    if (bridge) {
        // Rename modules cleanly to reflect the complete 22-lesson structure
        bridge.modules[0].name = 'Module 1: Bridge Template, Tọa độ VN-2000 & Civil 3D – InfraWorks – Revit';
        bridge.modules[1].name = 'Module 2: Family Phần Dưới, Đá Kê Gối & Cáp Dự Ứng Lực 3D';
        bridge.modules[2].name = 'Module 3: Rebar Shape Family & Coupler Family (TCVN / BS 8666)';
        bridge.modules[3].name = 'Module 4: Dầm I/Hộp, Cầu Thép, Cầu Cạn Metro & Công Trình Trên Tuyến';
        bridge.modules[4].name = 'Module 5: Shop Drawing, Bản Vẽ GA TCVN, Quản Trị Parameter & BOQ';

        // Insert 2.0 at start of Mod 1, 2.2B at end of Mod 1
        bridge.modules[0].lessons.unshift(newBridgeLessons['2.0']);
        bridge.modules[0].lessons.push(newBridgeLessons['2.2B']);

        // Insert 2.3B after 2.3, 2.4B after 2.4 in Mod 2
        const m2 = bridge.modules[1].lessons;
        const idx23 = m2.findIndex(l => l.id === '2.3');
        m2.splice(idx23 + 1, 0, newBridgeLessons['2.3B']);
        m2.push(newBridgeLessons['2.4B']);

        // Insert 2.8B & 2.8C after 2.8, 2.9B after 2.9 in Mod 4
        const m4 = bridge.modules[3].lessons;
        const idx28 = m4.findIndex(l => l.id === '2.8');
        m4.splice(idx28 + 1, 0, newBridgeLessons['2.8B'], newBridgeLessons['2.8C']);
        m4.push(newBridgeLessons['2.9B']);

        // Insert 2.13B after 2.13 in Mod 5
        const m5 = bridge.modules[4].lessons;
        const idx213 = m5.findIndex(l => l.id === '2.13');
        m5.splice(idx213 + 1, 0, newBridgeLessons['2.13B']);

        // Mark 2.1 and 2.5 as freePreview as well (3 signature Free Preview lessons!)
        bridge.modules[0].lessons.forEach(l => { if (l.id === '2.1') l.freePreview = true; });
        bridge.modules[2].lessons.forEach(l => { if (l.id === '2.5') l.freePreview = true; });

        // Update tags & description
        bridge.tags = ['Bridge Template .rte', 'Civil 3D–InfraWorks–Revit', 'Đá kê gối & PT 3D', 'Rebar & Coupler', 'Cầu Thép & Segmental', 'Cống hộp & BOQ'];
        bridge.desc = 'Chương trình thực chiến toàn diện nhất về Revit Cầu Đường ({lessonCount} bài) trên 2 Hồ sơ TKKT thật (Cầu Hố Voi & Cầu Suối Chợ N2) kết hợp FHWA Cầu Thép: từ Template, InfraWorks, Mố/Trụ/Đá kê gối, Cáp DƯL 3D, Rebar/Coupler đến Cống hộp, Tường chắn & Bộ bản vẽ TCVN.';
        bridge.reference.push(
            { name: 'Z_Pedestal = Z_Road ± y·ic - Σh', desc: 'Công thức chuẩn tính cao độ đỉnh đá kê gối bù siêu cao, lớp phủ, BMC, dầm, gối và lớp vữa đệm.', snippet: 'Z_Ped = Z_CL + y*(ic/100) - h_AC - h_Deck - h_Haunch - H_G - H_B - h_Grout' },
            { name: 'Civil 3D → InfraWorks → Revit (.IMX)', desc: 'Luồng đồng bộ cầu cong tham biến của Autodesk AEC Collection hỗ trợ Update động.', snippet: 'Publish Civil Structures (.IMX) -> Revit Import Civil Structures' },
            { name: 'DWG Export Basis = Shared', desc: 'Bắt buộc chọn Shared khi xuất CAD DWG để giữ nguyên hệ tọa độ VN-2000 cho trắc đạc.', snippet: 'Export DWG -> Units & Coordinates -> Coordinate system basis: Shared' }
        );
    }

    // 3 NEW ADVANCED BUILDING LESSONS (4.10, 4.11, 4.12) => Total 12 lessons in Course 4
    if (building) {
        building.modules.push({
            name: 'Module 5: Nhà Công Nghiệp Thép, Cải Tạo Scan-to-BIM & Tự Động Hóa Building',
            lessons: [
                {
                    id: '4.10',
                    title: 'Nhà Công Nghiệp Kết Cấu Thép: Khung Zamil, Dầm Cầu Trục & Steel Connections LOD 400',
                    subtitle: 'Thiết kế khung thép tiền chế tiết diện thay đổi (Tapered Portal Frame), vai cột & dầm cầu trục (Crane Runway), hệ giằng mái/xà gồ Z-C và liên kết bu-lông tự động trong Revit Steel.',
                    manual: 'Dựng khung thép vát bằng Extrusion Generic Model khiến không chạy được liên kết bu-lông tự động và sai lệch hoàn toàn bảng thống kê trọng lượng thép tiền chế.',
                    pro: 'Dựng Family Cột/Kèo tiết diện vát chuẩn Structural Framing, áp dụng bộ Steel Connections (Base Plate, Knee Bolted Haunch, Apex Haunch) và xuất bảng thép/bu-lông + file SMLX sang Advance Steel.',
                    svg: 'industrial_steel_zamil',
                    svgCap: 'Khung thép tiền chế Zamil, Dầm cầu trục & Liên kết Steel Connections LOD 400',
                    shortcuts: ['BM (Beam)', 'BS (Beam System / Xà gồ)', 'Steel → Connection'],
                    theory: `<p><strong>1. Đặc trưng kết cấu nhà xưởng công nghiệp (PEB / Zamil):</strong> Cột và kèo mái là tiết diện chữ I tổ hợp hàn vát chiều cao (<em>Tapered Web</em>) để tối ưu vật liệu theo biểu đồ mô-men, đi kèm vai cột đỡ <strong>Dầm cầu trục (5T–50T)</strong>, hệ xà gồ chữ Z/C cán nguội và giằng cáp/thép tròn.</p>
                    <div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
                        <div class="font-extrabold text-sky-900">Quy trình 4 bước triển khai Nhà Công Nghiệp Thép LOD 400 trong Revit:</div>
                        <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                            <li><strong>Nạp thư viện Structural Connection Settings:</strong> Vào <code>Structure → Connection (mũi tên nhỏ)</code> nạp các mẫu chuẩn <code>Base Plate</code> (chân cột + bu-lông neo L/J), <code>Knee of frame bolted with haunch</code> (nách khung), <code>Apex haunch</code> (đỉnh kèo), <code>Clip angle</code> và <code>Splice joint</code>.</li>
                            <li><strong>Dựng Khung vát &amp; Hệ Cầu trục:</strong> Dùng Family <code>Tapered I-Beam</code> có tham biến <code>H_Start / H_End / t_Web / B_Flange / t_Flange</code>; bố trí vai cột, dầm cầu trục chữ H/I tổ hợp kèm ray cầu trục và kiểm tra tĩnh không khoảng chạy móc cẩu.</li>
                            <li><strong>Hệ Xà gồ &amp; Giằng (Purlins &amp; Bracing):</strong> Dùng <code>Beam System</code> rải xà gồ Z200–Z250 @1.2–1.5m trên mặt phẳng nghiêng mái (<code>Set Work Plane = Top of Rafter</code>), gắn ti giằng xà gồ (Sag Rods) và giằng chữ X cột/mái.</li>
                            <li><strong>Xuất BOQ Thép &amp; Chế tạo Xưởng:</strong> Thống kê riêng Thép tổ hợp chính (SS400/Q345B), Xà gồ mạ kẽm, Bu-lông neo và Bu-lông cường độ cao cấp 8.8/10.9; xuất <code>.SMLX</code> cho đội gia công xưởng.</li>
                        </ol>
                    </div>`,
                    pitfall: 'Lỗi hay gặp ở khung thép có cầu trục: quên kiểm tra va chạm giữa hệ giằng chữ X cột biên với lối đi xe nâng/cửa cuốn nhà xưởng và quên cộng hệ số bản mã/đường hàn (+5–8%) khi lập dự toán thép!',
                    snippetTitle: 'peb_steel_connections_checklist.txt',
                    snippet: `CHECKLIST NHÀ XƯỞNG THÉP LOD 400 (REVIT STEEL):\n1. Chân cột: Base Plate + Sườn gia cường + Bu-lông neo (Anchor Bolts L/J cấp 5.6/8.8)\n2. Nách khung & Đỉnh kèo: Knee Bolted Haunch + Apex Haunch (Bu-lông 10.9)\n3. Cầu trục: Vai cột + Dầm cầu trục + Ray + Kiểm tra tĩnh không móc cẩu\n4. Xà gồ Z/C: Beam System bám Work Plane mái + Ti giằng (Sag Rods)\n5. Xuất BOQ: Thép chính (7850 kg/m³) + Bản mã/Bu-lông (+5-8%)`,
                    quiz: { q: 'Trong Revit, để rải tự động hàng loạt xà gồ chữ Z bám chính xác theo độ dốc mái 10% của khung Zamil, thao tác chuẩn là gì?', opts: ['Copy từng thanh rồi xoay thủ công', 'Dùng Set Work Plane chọn mặt trên kèo mái rồi dùng công cụ Beam System', 'Vẽ bằng Model Line', 'Dùng Floor làm mái'], ans: 1, exp: 'Đặt Work Plane theo mặt nghiêng kèo mái và dùng Beam System giúp rải toàn bộ xà gồ chính xác và tự cập nhật khi đổi độ dốc mái.' },
                    quizzes: [
                        { q: 'Để rải xà gồ chữ Z bám chuẩn độ dốc mái nhà xưởng trong Revit, cách nhanh và chuẩn nhất là gì?', opts: ['Copy từng cây thủ công', 'Set Work Plane theo mặt trên kèo mái rồi dùng Beam System', 'Dùng Wall', 'Vẽ Detail Line'], ans: 1, exp: 'Beam System trên Work Plane mặt mái tự động xoay và căn khoảng cách toàn bộ xà gồ.' },
                        { q: 'Công cụ Revit nào cho phép tạo tự động bản đế chân cột (Base Plate), bu-lông neo và liên kết nách khung có sườn gia cường?', opts: ['Architecture → Door', 'Structure / Steel → Connection (Structural Connection Settings)', 'Massing & Site', 'Insert → Decal'], ans: 1, exp: 'Tab Steel / Structural Connections cung cấp hơn 130 mẫu liên kết thép tham biến LOD 400.' },
                        { q: 'Khi kiểm toán khối lượng thép kết cấu tiền chế từ mô hình LOD 300 (chưa dựng hết bản mã nhỏ/đường hàn), kỹ sư thường cộng dự phòng bao nhiêu %?', opts: ['0%', '5% – 8% cho bản mã, bu-lông và đường hàn', '50%', '80%'], ans: 1, exp: 'Ở mức LOD 300 chưa có đủ plate/bolt chi tiết, định mức kinh nghiệm cộng 5–8% (nếu lên LOD 400 đủ Steel Connections thì bóc trực tiếp).' }
                    ],
                    qaqc: ['Đã nạp và gán đúng Base Plate, Knee Haunch, Apex Haunch', 'Kiểm tra tĩnh không cầu trục & cửa xưởng không đụng giằng X', 'Tách riêng Schedule Thép tổ hợp, Xà gồ và Bu-lông cường độ cao'],
                    video: [
                        { t: '1. Dựng Khung vát Tapered Frame', d: 'Khóa kích thước đầu–cuối cột kèo và vai cột cầu trục.' },
                        { t: '2. Áp dụng Steel Connections LOD 400', d: 'Cấu hình Base Plate, Knee Haunch và Bu-lông cường độ cao.' },
                        { t: '3. Rải Xà gồ & Hệ giằng mái/cột', d: 'Dùng Beam System bám Work Plane mái dốc.' },
                        { t: '4. Xuất bảng khối lượng thép & SMLX', d: 'Bóc tách chính xác tấn thép và kết nối xưởng chế tạo.' }
                    ],
                    yt: [{ t: 'Revit Steel Portal Frame & Structural Connections LOD 400', url: 'https://www.youtube.com/results?search_query=Revit+steel+portal+frame+connections+purlins+tutorial', src: 'Steel BIM' }],
                    inputs: [
                        { name: 'PEB_Factory_Specs_4_10.csv', type: 'CSV Khung xưởng', content: 'Component,Profile,Steel_Grade,Unit_Weight_kgm\nMain_Column,H(400-700)x250x8x12,Q345B,92.4\nRafter_Beam,H(350-650)x220x6x10,Q345B,68.5\nCrane_Girder,H600x300x12x20,Q345B,148.0\nPurlin_Z,Z200x72x20x2.0,G450,5.8\n', mime: 'text/csv', bom: true },
                        { name: 'starter_peb_4_10.txt', type: 'Khung bài làm', content: '# TODO: Nêu quy trình dựng khung Zamil, Steel Connections và rải xà gồ Beam System trong Revit\n', mime: 'text/plain', bom: false }
                    ],
                    reqs: ['Nêu đủ các liên kết `Base Plate`, `Knee Haunch`, `Apex Haunch` trong `Steel Connections`.', 'Nêu cách rải xà gồ bằng `Work Plane` + `Beam System`.', 'Nêu cách kiểm soát va chạm giằng/cầu trục và bóc BOQ thép.'],
                    starter: `# Quy trình dựng Nhà xưởng kết cấu thép LOD 400:\n`,
                    buggy: `Dựng cột kèo bằng Extrusion và bỏ qua toàn bộ bản mã, bu-lông.`,
                    perfect: `1. Dựng khung vát Tapered Frame + dầm cầu trục đúng Structural Framing.\n2. Gán Steel Connections LOD 400: Base Plate (bu-lông neo), Knee Bolted Haunch, Apex Haunch.\n3. Đặt Work Plane theo mái dốc dùng Beam System rải xà gồ Z/C, kiểm tra tĩnh không cầu trục và xuất BOQ thép (7850 kg/m³).`,
                    rubric: [
                        { l: 'Steel Connections (Base Plate / Haunch)', w: 40, fn: c => /(Base\s*Plate|Steel\s*Connection)/i.test(c) && /Haunch/i.test(c), h: 'Dùng Steel Connections cho Base Plate và Knee/Apex Haunch' },
                        { l: 'Rải xà gồ bằng Work Plane + Beam System', w: 30, fn: c => /Beam\s*System/i.test(c) && /Work\s*Plane/i.test(c), h: 'Đặt Work Plane mặt mái và dùng Beam System' },
                        { l: 'Cầu trục & BOQ thép 7850 kg/m³', w: 30, fn: c => /(cầu trục|Crane)/i.test(c) && /(BOQ|7850|tấn)/i.test(c), h: 'Kiểm soát tĩnh không cầu trục và xuất BOQ thép' }
                    ]
                },
                {
                    id: '4.11',
                    title: 'Cải Tạo, Gia Cường & Kiểm Định Kết Cấu Hiện Trạng (Phasing + Scan-to-BIM Point Cloud)',
                    subtitle: 'Quy trình thực chiến cho dự án cải tạo nhà/cầu hiện hữu: xử lý đám mây điểm Laser Scan (.RCP/.RCS), dựng hiện trạng As-Built, quản lý Phasing (Existing / Demolished / New Construction) và tách riêng BOQ phá dỡ – gia cường.',
                    manual: 'Đo đạc hiện trạng bằng thước tay sai số 3–5cm, sau đó dựng đè kết cấu mới lên kết cấu cũ trong cùng 1 giai đoạn khiến không bóc tách được khối lượng đập phá và gia cường.',
                    pro: 'Link Point Cloud (.rcp) từ Autodesk ReCap theo Shared Coordinates, thiết lập 3 giai đoạn Phasing (Existing → Demolished → New Construction) và tạo Schedule riêng cho Phá dỡ & Gia cường.',
                    svg: 'building_frame',
                    svgCap: 'Luồng Scan-to-BIM Point Cloud (.RCP) → Revit Phasing (Existing / Demo / New) → BOQ Cải tạo',
                    shortcuts: ['Insert → Point Cloud', 'Manage → Phases', 'Phase Filter (Show Demo + New)'],
                    theory: `<p><strong>1. Nhu cầu thực tế của mảng Cải tạo &amp; Gia cường (Retrofit / Strengthening):</strong> Rất nhiều công trình hiện hữu (nhà xưởng, cao ốc, cầu cũ) bị mất hồ sơ hoàn công hoặc có sai lệch thi công lớn. Công nghệ <strong>Laser Scanning → ReCap (.rcp) → Revit Scan-to-BIM</strong> kết hợp quản lý <strong>Phasing</strong> là chuẩn mực bắt buộc ở cả thị trường quốc tế và Việt Nam.</p>
                    <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
                        <div class="font-extrabold text-indigo-900">Quy trình 4 bước Scan-to-BIM &amp; Phasing chuẩn xác:</div>
                        <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                            <li><strong>Xử lý Point Cloud trong ReCap Pro:</strong> Ghép trạm quét (Registration), lọc nhiễu xe cộ/người, khống chế tọa độ chuẩn rồi lưu định dạng <code>.RCP</code>. Vào Revit chọn <code>Insert → Point Cloud</code> (Positioning: <code>Auto - By Shared Coordinates</code>) và <strong>Pin</strong> khóa ngay vị trí.</li>
                            <li><strong>Dựng mô hình Hiện trạng (Phase Created = Existing):</strong> Bật <code>Section Box</code> cắt từng lát mỏng <code>300–500mm</code> qua đám mây điểm để đo đúng tiết diện cột/dầm/sàn thực tế và ghi nhận độ võng, độ nghiêng hiện hữu (sai số cho phép <code>±5–10 mm</code>).</li>
                            <li><strong>Đánh dấu hạng mục Phá dỡ &amp; Gia cường:</strong> Chuyển View sang <code>Phase = New Construction</code>. Dùng công cụ <strong>Demolish (Cây búa — Modify Tab)</strong> chọn các mảng sàn/vách cắt bỏ (<code>Phase Demolished = New Construction</code>); dựng dầm thép gia cường / mở rộng tiết diện bọc cột bê tông ở <code>Phase Created = New Construction</code>.</li>
                            <li><strong>Xuất 3 Bộ Bản vẽ &amp; 3 Bảng BOQ tách bạch:</strong> Nhờ <code>Phase Filter</code>, 1 mô hình duy nhất xuất ra đồng thời: (1) Bản vẽ Hiện trạng (nét xám), (2) Bản vẽ Phá dỡ (nét đứt đỏ + BOQ khối lượng đục phá m³), (3) Bản vẽ Gia cường mới (nét đậm xanh + BOQ vật liệu mới).</li>
                        </ol>
                    </div>`,
                    pitfall: 'Không bao giờ xóa (Delete) cấu kiện hiện trạng bị đập bỏ trong dự án cải tạo! Nếu Delete, bạn mất sạch lịch sử hiện trạng và không thể xuất bảng khối lượng phá dỡ — luôn dùng công cụ Demolish gắn Phase Demolished.',
                    snippetTitle: 'scan_to_bim_phasing_rules.txt',
                    snippet: `QUY TẮC QUẢN LÝ PHASING TRONG DỰ ÁN CẢI TẠO / GIA CƯỜNG:\n1. Point Cloud (.rcp): Insert by Shared Coordinates -> Pin cố định -> Section Box lát cắt 300-500mm\n2. Cấu kiện hiện hữu giữ lại: Phase Created = Existing | Phase Demolished = None\n3. Cấu kiện phá dỡ:           Phase Created = Existing | Phase Demolished = New Construction\n4. Cấu kiện gia cường mới:    Phase Created = New Construction | Phase Demolished = None\n5. BOQ: Tạo 2 Schedule riêng lọc theo Phase (1. Khối lượng Phá dỡ m³ | 2. Khối lượng Gia cường mới)`,
                    quiz: { q: 'Trong dự án cải tạo kết cấu trên Revit, thao tác đúng để xử lý một đoạn sàn hiện trạng cần đập bỏ mà vẫn thống kê được khối lượng phá dỡ là gì?', opts: ['Chọn sàn và bấm phím Delete', 'Ẩn tạm bằng Hide in View', 'Dùng công cụ Demolish để gán Phase Demolished = New Construction', 'Đổi màu sàn sang màu trắng'], ans: 2, exp: 'Gán Phase Demolished giữ lại đối tượng ở giai đoạn Existing và cho phép lập bản vẽ/bảng khối lượng phá dỡ chính xác.' },
                    quizzes: [
                        { q: 'Để xử lý cấu kiện hiện trạng bị đập bỏ mà vẫn xuất được bảng khối lượng phá dỡ trong Revit, bạn phải làm gì?', opts: ['Bấm phím Delete', 'Dùng công cụ Demolish (gán Phase Demolished = New Construction)', 'Hide in View', 'Xóa file Link'], ans: 1, exp: 'Chỉ cấu kiện được Demolish đúng Phase mới xuất hiện ở bản vẽ Phá dỡ và Schedule phá dỡ.' },
                        { q: 'Định dạng file đám mây điểm (Point Cloud) chuẩn của Autodesk ReCap để Link vào Revit là gì?', opts: ['.MP3', '.RCP / .RCS', '.DOCX', '.XLSX'], ans: 1, exp: 'Revit đọc trực tiếp định dạng .RCP (Project) và .RCS (Scan) xuất từ Autodesk ReCap Pro.' },
                        { q: 'Khi dựng lại cột/dầm từ đám mây điểm Point Cloud, kỹ thuật nào giúp nhìn rõ biên dạng thật mà không bị hàng triệu điểm che khuất?', opts: ['Tắt màn hình', 'Dùng Section Box / View Range cắt thành các lát mỏng 300–500mm qua đám mây điểm', 'Xóa 90% điểm', 'Chuyển sang chế độ Realistic'], ans: 1, exp: 'Cắt lát mỏng 300–500mm cho thấy đường biên sắc nét của mặt cột, đáy dầm và cao độ sàn thực tế.' }
                    ],
                    qaqc: ['Point Cloud .rcp đã khóa Pin theo đúng Shared Coordinates', '100% cấu kiện phân đúng 3 trạng thái Existing / Demolished / New', 'Tách riêng được 2 bảng Schedule Phá dỡ và Gia cường mới'],
                    video: [
                        { t: '1. Nhập Point Cloud (.rcp) & Cắt lát Section Box', d: 'Kiểm tra độ lệch và đo tiết diện hiện trạng từ đám mây điểm.' },
                        { t: '2. Thiết lập Phases & Phase Filters', d: 'Cấu hình hiển thị nét xám (Hiện trạng), nét đứt đỏ (Phá dỡ), nét đậm (Mới).' },
                        { t: '3. Dùng lệnh Demolish & Dựng kết cấu gia cường', d: 'Bọc cột, cấy dầm thép và mở lỗ sàn không làm mất dữ liệu cũ.' },
                        { t: '4. Tách BOQ Phá dỡ vs Gia cường', d: 'Xuất 2 bảng khối lượng tự động phục vụ dự toán cải tạo.' }
                    ],
                    yt: [{ t: 'Revit Scan-to-BIM Point Cloud & Phasing Renovation Workflow', url: 'https://www.youtube.com/results?search_query=Revit+Scan+to+BIM+point+cloud+phasing+demolish+tutorial', src: 'Scan-to-BIM' }],
                    inputs: [
                        { name: 'Phasing_Matrix_4_11.csv', type: 'CSV Ma trận Phasing', content: 'Element,Phase_Created,Phase_Demolished,Graphic_Override,BOQ_Group\nExisting_Col_C1,Existing,None,Gray Halftone,Giu nguyen\nOld_Slab_Opening,Existing,New Construction,Red Dashed,BOQ Pha do\nSteel_Jacket_C1,New Construction,None,Blue Solid,BOQ Gia cuong\n', mime: 'text/csv', bom: true },
                        { name: 'starter_phasing_4_11.txt', type: 'Khung bài làm', content: '# TODO: Trình bày luồng Point Cloud (.rcp) -> Phasing (Existing/Demolished/New) và lý do không Delete cấu kiện cũ\n', mime: 'text/plain', bom: false }
                    ],
                    reqs: ['Nêu định dạng Point Cloud `.RCP`/`.RCS` và kỹ thuật cắt lát `Section Box`.', 'Phân biệt đúng 3 trạng thái `Existing`, `Demolished` (dùng lệnh Demolish, không Delete) và `New Construction`.', 'Nêu cách dùng `Phase Filter` để xuất riêng bản vẽ & BOQ phá dỡ/gia cường.'],
                    starter: `# Quy trình Scan-to-BIM & Quản lý Phasing Cải tạo:\n`,
                    buggy: `Xóa thẳng các dầm sàn cũ bằng Delete rồi vẽ đè dầm mới lên cùng 1 Phase.`,
                    perfect: `1. Link Point Cloud (.rcp) theo Shared Coordinates, Pin cố định và dùng Section Box cắt lát 300-500mm dựng hiện trạng ở Phase = Existing.\n2. Dùng công cụ Demolish (không Delete) gán Phase Demolished = New Construction cho phần phá dỡ; dựng phần gia cường ở Phase Created = New Construction.\n3. Dùng Phase Filter xuất đồng thời 3 bộ bản vẽ và tách riêng Schedule BOQ Phá dỡ và Gia cường.`,
                    rubric: [
                        { l: 'Point Cloud (.rcp) & Section Box', w: 30, fn: c => /(RCP|Point\s*Cloud)/i.test(c) && /Section\s*Box/i.test(c), h: 'Dùng Point Cloud .rcp và Section Box cắt lát' },
                        { l: 'Phasing Existing / Demolished / New (Không Delete)', w: 40, fn: c => /Existing/i.test(c) && /Demolish/i.test(c) && /New\s*Construction/i.test(c), h: 'Phân rõ Existing, Demolished (lệnh Demolish) và New Construction' },
                        { l: 'Phase Filter & Tách BOQ Phá dỡ / Gia cường', w: 30, fn: c => /Phase\s*Filter/i.test(c) && /(BOQ|Schedule|khối lượng)/i.test(c), h: 'Dùng Phase Filter tách bản vẽ và BOQ phá dỡ/gia cường' }
                    ]
                },
                {
                    id: '4.12',
                    title: 'Tự Động Hóa Shop Drawing, Join Geometry & Kiểm Soát BOQ Building với Dynamo / pyRevit',
                    subtitle: 'Tăng năng suất gấp 5 lần cho đội Kết cấu Nhà cao tầng: tự động cắt Join Geometry chuẩn thứ tự (Cột/Vách → Dầm → Sàn), đánh số tự động Mark/Partition theo tầng, tạo Sheet mặt bằng kết cấu hàng loạt và kiểm tra hàm lượng thép kg/m².',
                    manual: 'Bấm lệnh Join Geometry thủ công từng nút giao cho tòa tháp 25 tầng (hơn 8,000 nút giao dầm–cột–sàn!) mất 4 ngày công và cực dễ bỏ sót làm trùng lặp khối lượng bê tông.',
                    pro: 'Chạy 1 bộ Script Auto-Join theo thứ tự ưu tiên kết cấu, Auto-Numbering Mark theo tầng/trục, Auto-Create Structural Floor Plans & Sheets và xuất báo cáo QA/QC hàm lượng thép kg/m² tự động.',
                    svg: 'auto_sheet_tag',
                    svgCap: 'Tự động hóa Auto-Join Geometry, Auto-Mark, Auto-Sheet & Báo cáo BOQ Building',
                    shortcuts: ['Dynamo Player', 'pyRevit Custom Toolbar', 'Schedule Export CSV'],
                    theory: `<p><strong>1. Bài toán khối lượng lặp khổng lồ ở Nhà cao tầng:</strong> Tháp <code>VNC-TW01</code> (25 tầng + 2 hầm) có hơn 1,200 cột, 4,500 dầm và 800 vách lõi. Nếu xử lý thủ công các bước Join trừ giao bê tông, gán mã tầng/đợt đổ và tạo 120 bản vẽ thi công thì vừa chậm vừa dễ sai lệch thanh toán.</p>
                    <div class="mt-3 p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-2 text-xs">
                        <div class="font-extrabold text-emerald-900">Bộ 4 Script "Bắt buộc có" cho phòng BIM Kết cấu Building:</div>
                        <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                            <li><strong>Script 1 — Auto Join &amp; Switch Join Order chuẩn BOQ:</strong> Tự động duyệt mọi cặp giao cắt và ép thứ tự ưu tiên: <code>Columns &amp; Core Walls (C50)</code> cắt <code>Beams (C35)</code> → <code>Beams</code> cắt <code>Slabs (C35)</code>. Chặn 100% lỗi tính đúp khối lượng bê tông nút giao!</li>
                            <li><strong>Script 2 — Auto-Mark &amp; Rebar Partition theo Tầng + Lưới trục:</strong> Đọc vị trí lưới trục gần nhất (vd <code>A-3</code>) và Level (<code>L05</code>) tự điền <code>Mark = C-L05-A3</code> và gán <code>Partition = L05-COL</code> cho toàn bộ cốt thép bên trong cột đó.</li>
                            <li><strong>Script 3 — Auto-Duplicate Views, Scope Box &amp; Place on Sheets:</strong> Từ danh sách Excel 27 tầng, tự tạo mặt bằng Định vị cột, Mặt bằng Dầm–Sàn, áp View Template tương ứng và đặt đúng tọa độ (<code>Viewport.Create</code>) lên 54 Sheet A1 trong 10 giây.</li>
                            <li><strong>Script 4 — Dashboard Kiểm soát Hàm lượng Thép Kinh tế (kg/m³ &amp; kg/m²):</strong> Tự động tổng hợp <code>Tổng tấn thép / Tổng diện tích sàn (m²)</code> theo từng tầng — báo động đỏ nếu tầng điển hình vượt ngưỡng kinh tế <code>50–65 kg/m²</code> (dấu hiệu đặt trùng nhóm thép hoặc quên cắt trừ vùng giao).</li>
                        </ol>
                    </div>`,
                    pitfall: 'Khi chạy Script Auto-Join trên toàn bộ tòa nhà 25 tầng trong 1 Transaction duy nhất, Revit có thể bị treo RAM do phải tính lại hàng nghìn Solid cùng lúc. Kinh nghiệm thực chiến: luôn lọc chạy theo từng tầng (Level by Level) và chỉ Join các đối tượng có BoundingBox giao nhau!',
                    snippetTitle: 'building_auto_join_and_boq.py',
                    snippet: `# LOGIC AUTO-JOIN ĐÚNG THỨ TỰ BOQ BUILDING (CỘT/VÁCH -> DẦM -> SÀN):\n# 1. Lọc theo từng Level để tránh treo RAM\n# 2. Tìm cặp giao nhau bằng BoundingBoxIntersectsFilter (Siêu nhanh)\n# 3. Nếu chưa Join -> JoinGeometryUtils.JoinGeometry(doc, cutter, cuttee)\n# 4. Nếu sai thứ tự (IsCuttingElementInJoin == False) -> SwitchJoinOrder(doc, cutter, cuttee)\n# Thứ tự bất biến: [Columns/Walls C50] CẮT [Framing C35] CẮT [Floors C35]`,
                    quiz: { q: 'Thứ tự ưu tiên Join Geometry chuẩn mực để tính đúng khối lượng bê tông (Cột/Vách mác cao C50, Dầm/Sàn mác C35) ở nhà cao tầng là gì?', opts: ['Sàn cắt Dầm → Dầm cắt Cột', 'Cột & Vách lõi (C50) cắt Dầm → Dầm cắt Sàn', 'Không cần Join để tính đúp cho dư dự toán', 'Dầm cắt Cột → Sàn cắt Vách'], ans: 1, exp: 'Bê tông mác cao của Cột/Vách phải đi suốt nút giao; Dầm tính từ mép cột đến mép cột và cắt phần giao với Sàn.' },
                    quizzes: [
                        { q: 'Thứ tự ưu tiên Join Geometry chuẩn BOQ cho nhà cao tầng (Cột/Vách C50, Dầm/Sàn C35) là gì?', opts: ['Sàn cắt Dầm cắt Cột', 'Cột & Vách (C50) cắt Dầm → Dầm cắt Sàn', 'Không cần Join', 'Tùy từng tầng'], ans: 1, exp: 'Cột/Vách mác cao đi suốt nút giao để tính chính xác m³ bê tông C50 và không tính đúp với dầm/sàn C35.' },
                        { q: 'Khi viết Script Auto-Join cho tháp 25 tầng, kỹ thuật nào giúp script chạy trong 15 giây thay vì treo máy?', opts: ['So sánh từng phần tử với toàn bộ dự án O(N²)', 'Lọc chạy theo từng Level kết hợp BoundingBoxIntersectsFilter để chỉ Join các cặp thực sự chạm nhau', 'Tắt card đồ họa', 'Xóa hết thép trước'], ans: 1, exp: 'BoundingBoxIntersectsFilter thu hẹp cực nhanh các phần tử giao nhau và tách theo Level giúp giải phóng bộ nhớ.' },
                        { q: 'Ngưỡng hàm lượng cốt thép kinh tế tham khảo cho tầng điển hình nhà cao tầng 25–35 tầng thường nằm trong khoảng nào?', opts: ['10 – 15 kg/m² sàn', '48 – 65 kg/m² sàn', '200 – 300 kg/m² sàn', '500 kg/m² sàn'], ans: 1, exp: 'Tầng điển hình nhà cao tầng thường dao động 48–65 kg/m² (riêng tầng chuyển và móng hầm có thể lên 90–140 kg/m²).' }
                    ],
                    qaqc: ['Đã kiểm tra 100% nút giao đúng thứ tự Cột/Vách → Dầm → Sàn', 'Toàn bộ cấu kiện có Mark chuẩn theo Level + Grid và Partition cho Rebar', 'Hàm lượng thép tầng điển hình nằm trong ngưỡng QA/QC 48–65 kg/m²'],
                    video: [
                        { t: '1. Bài toán trùng lặp BOQ nút giao 25 tầng', d: 'Phân tích sai số hàng trăm m³ bê tông nếu sai thứ tự Join.' },
                        { t: '2. Chạy Script Auto-Join theo Level', d: 'Ứng dụng BoundingBoxIntersectsFilter + SwitchJoinOrder.' },
                        { t: '3. Tự động hóa Auto-Mark & Auto-Sheet', d: 'Tạo đồng loạt 54 bản vẽ mặt bằng kết cấu đặt đúng vị trí.' },
                        { t: '4. Dashboard kiểm soát hàm lượng thép kg/m²', d: 'Đối soát chỉ số kinh tế toàn Tháp VNC-TW01.' }
                    ],
                    yt: [{ t: 'Revit Dynamo Auto Join Geometry Columns Beams Floors', url: 'https://www.youtube.com/results?search_query=Revit+Dynamo+auto+join+geometry+switch+join+order+structural', src: 'Building Automation' }],
                    inputs: [
                        { name: 'VNC_TW01_SteelRatio_Check_4_12.csv', type: 'CSV Kiểm soát BOQ', content: 'Floor_Group,Area_m2,Concrete_m3,Rebar_Ton,Ratio_kg_m2,Status\nBasement_B2-B1,4800,3120,456.0,95.0,OK (Ham sau)\nTransfer_L04,2400,1980,318.0,132.5,OK (Tang chuyen)\nTypical_L05-L25,42000,13440,2394.0,57.0,DAT CHUAN (48-65)\n', mime: 'text/csv', bom: true },
                        { name: 'starter_bld_auto_4_12.txt', type: 'Khung bài làm', content: '# TODO: Nêu thứ tự Auto-Join Geometry, kỹ thuật lọc tránh treo máy và chỉ số kiểm tra hàm lượng thép kg/m²\n', mime: 'text/plain', bom: false }
                    ],
                    reqs: ['Nêu đúng thứ tự `Cột/Vách → Dầm → Sàn` và hàm `SwitchJoinOrder`.', 'Nêu kỹ thuật lọc theo `Level` + `BoundingBoxIntersectsFilter` tránh treo máy.', 'Nêu ngưỡng kiểm soát hàm lượng thép điển hình (`48–65 kg/m²`).'],
                    starter: `# Chiến lược Tự động hóa Kết cấu Building (VNC-TW01):\n`,
                    buggy: `Join hết toàn bộ tòa nhà 1 lần theo thứ tự Sàn cắt Cột và không kiểm tra kg/m².`,
                    perfect: `1. Chạy Auto-Join + SwitchJoinOrder theo thứ tự bất biến: Cột/Vách (C50) cắt Dầm (C35) -> Dầm cắt Sàn (C35).\n2. Lọc chạy từng Level kết hợp BoundingBoxIntersectsFilter để tối ưu tốc độ và tránh tràn RAM.\n3. Tự động gán Mark/Partition, xuất Sheet hàng loạt và đối soát hàm lượng thép tầng điển hình trong ngưỡng 48-65 kg/m².`,
                    rubric: [
                        { l: 'Thứ tự Cột/Vách → Dầm → Sàn & SwitchJoinOrder', w: 40, fn: c => /(Cột|Column)/i.test(c) && /(Dầm|Beam)/i.test(c) && /(Sàn|Floor|Slab)/i.test(c) && /(SwitchJoinOrder|Join)/i.test(c), h: 'Ép thứ tự Cột/Vách cắt Dầm cắt Sàn bằng SwitchJoinOrder' },
                        { l: 'Tối ưu Level + BoundingBoxIntersectsFilter', w: 30, fn: c => /(BoundingBox|Level)/i.test(c), h: 'Lọc theo Level và BoundingBoxIntersectsFilter tránh treo máy' },
                        { l: 'Kiểm soát hàm lượng thép 48–65 kg/m²', w: 30, fn: c => /(48|50|65|kg\/m)/i.test(c), h: 'Đối soát định mức hàm lượng thép tầng điển hình (48–65 kg/m²)' }
                    ]
                }
            ]
        });
        building.tags = ['Lõi cứng & Tầng hầm', 'PT Slab & Dầm chuyển', 'Coupler D32 & CBWD', 'Nhà xưởng Zamil', 'Scan-to-BIM', 'Auto-Join BOQ'];
        building.desc = 'Triển khai trọn gói Kết cấu Dân dụng, Nhà cao tầng & Nhà công nghiệp ({lessonCount} bài) trên Case Study Tháp VNC-TW01 (25 Tầng + 2 Hầm) & Autodesk Snowdon Towers: từ Tường vây Top-Down, PT Slab, Dầm chuyển, Khung thép Zamil, Scan-to-BIM đến Tự động hóa Auto-Join & BOQ.';
    }
})();
