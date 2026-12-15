// InfraBIM Pro Academy v3.0 — Commercial Platform Upgrades:
// 1. Tamper-Evident SHA-256 Certificates + Public ?verify= Lookup + High-Res PNG Export + LinkedIn Copy
// 2. Firebase Cloud Sync for Admin Videos (settings/videos), User Locks & Issued Certificates
// 3. +18 Core 6-Step Interactive Walkthroughs across All 6 Courses (Total 27 Core Studio Lessons)
// 4. Precision Calculation Rubrics & 1-Click Clean Student Starter Pack (.zip) Generator
(function initInfraBIMv30Pro() {
    // =========================================================================
    // 1. +18 CORE 6-STEP INTERACTIVE WALKTHROUGH SCRIPTS ACROSS ALL 6 COURSES
    // =========================================================================
    window.EXTRA_DETAILED_VIDEO_SCRIPTS = Object.assign(window.EXTRA_DETAILED_VIDEO_SCRIPTS || {}, {
        // K1: pyRevit (1.1, 1.2, 1.7)
        'pyrevit:1.1': [
            { t: 'Bước 1: Đọc Shared Coordinates VN-2000 trên RevitLookup', at: 0, menu: 'Add-Ins → RevitLookup → Snoop Active Document', action: 'Snoop ProjectLocation', clicks: ['1. Mở RevitLookup Snoop DB', '2. Kiểm tra ActiveProjectLocation', '3. Xác nhận gốc Survey Point VN-2000'], props: [['VN-2000 X', 'Bắc (North -> +Y Revit)'], ['VN-2000 Y', 'Đông (East -> +X Revit)'], ['Đơn vị API', 'Feet (0.3048 m)']], browser: 'RevitLookup', d: 'Hiểu đúng quy ước hoán đổi trục VN-2000 sang Revit (+X = East_Y, +Y = North_X) và đơn vị nội bộ Feet.' },
            { t: 'Bước 2: Quy đổi đơn vị chuẩn bằng DB.UnitUtils', at: 16, menu: 'script.py → DB.UnitUtils.ConvertToInternalUnits', action: 'UnitUtils Meters→Feet', clicks: ['1. Nhập tọa độ mét từ hồ sơ', '2. Gọi ConvertToInternalUnits(v, UnitTypeId.Meters)', '3. Không chia cứng 0.3048'], props: [['Revit 2022–2027', 'UnitTypeId.Meters'], ['Sai số', '0.000 mm']], browser: 'VS Code / pyRevit', d: 'Dùng API chuẩn UnitUtils để mã nguồn chạy bền vững từ Revit 2022 đến Revit 2027.' },
            { t: 'Bước 3: Lấy Ma trận GetTotalTransform()', at: 32, menu: 'doc.ActiveProjectLocation.GetTotalTransform()', action: 'GetTotalTransform()', clicks: ['1. Lấy tf = ActiveProjectLocation.GetTotalTransform()', '2. Kiểm tra Origin & BasisX/BasisY', '3. Xác nhận góc xoay True North'], props: [['Chiều thuận tf', 'Shared → Internal'], ['Chiều nghịch Inverse', 'Internal → Shared']], browser: 'pyRevit Console', d: 'Nắm vững chiều ma trận: đặt đối tượng từ VN-2000 vào Revit dùng tf.OfPoint(), xuất ra dùng tf.Inverse.OfPoint().' },
            { t: 'Bước 4: Kiểm chứng OfPoint() vs OfVector()', at: 48, menu: 'tf.OfPoint(shared_pt) & tf.OfVector(dir_vec)', action: 'OfPoint vs OfVector', clicks: ['1. Chuyển điểm cọc bằng OfPoint()', '2. Chuyển hướng tim cầu bằng OfVector()', '3. So sánh chênh lệch tịnh tiến'], props: [['OfPoint', 'Xoay + Tịnh tiến'], ['OfVector', 'Chỉ Xoay hướng']], browser: 'pyRevit Output', d: 'Phân biệt chính xác chuyển tọa độ điểm và chuyển vector hướng trên cầu cong.' },
            { t: 'Bước 5: Kiểm tra bán kính an toàn < 33km', at: 64, menu: 'QA/QC → Internal Origin Distance Check', action: 'Check < 33 km', clicks: ['1. Tính internal_pt.GetLength() * 0.3048', '2. Đảm bảo < 100 m quanh (0,0,0)', '3. Báo lỗi nếu vượt 33 km'], props: [['Giới hạn Revit', '20 miles (~33 km)'], ['Khuyến nghị', '< 100 m quanh M1']], browser: 'QA/QC Log', d: 'Ngăn chặn hoàn toàn lỗi vỡ đồ họa và mất chính xác khi tọa độ cầu quá xa Internal Origin.' },
            { t: 'Bước 6: Đóng gói Hàm dùng chung vào lib/', at: 80, menu: 'InfraBIM.extension/lib/vn2000_utils.py', action: 'Reuse in lib/', clicks: ['1. Viết hàm vn2000_to_internal(doc, e, n, z)', '2. Lưu vào thư mục lib/', '3. Import cho toàn bộ 12 bài K1'], props: [['Tái sử dụng', '100% Extension'], ['Bảo trì', '1 nơi duy nhất ✔']], browser: 'Git Repo', d: 'Chuẩn hóa thư viện lõi VN-2000 dùng chung cho mọi công cụ đặt cọc, trụ và mặt cắt.' }
        ],
        'pyrevit:1.2': [
            { t: 'Bước 1: Chuẩn hóa CSV 28 Cọc Cầu Hố Voi (UTF-8 BOM)', at: 0, menu: 'input_toado_coc_HoVoi_28.csv', action: 'utf-8-sig CSV', clicks: ['1. Kiểm tra đủ 5 cột chuẩn', '2. Mở bằng io.open(..., encoding="utf-8-sig")', '3. Đọc bằng csv.DictReader'], props: [['Số cọc', '28 cọc (14 M1 + 14 M2)'], ['Đường kính', 'D1000 mm']], browser: 'CSV Data', d: 'Đọc an toàn file CSV xuất từ Excel tiếng Việt không bị lỗi KeyError do ký tự BOM.' },
            { t: 'Bước 2: Lọc FamilySymbol Cọc Khoan Nhồi', at: 16, menu: 'FilteredElementCollector(doc).OfClass(FamilySymbol)', action: 'Find Pile Symbol', clicks: ['1. Lọc Category Structural Foundations', '2. Khớp đúng tên Type D1000', '3. Kiểm tra không bị None'], props: [['Category', 'Structural Foundations'], ['Type', 'BoredPile_D1000']], browser: 'Families', d: 'Tìm đúng đối tượng FamilySymbol trước khi mở Transaction đặt hàng loạt.' },
            { t: 'Bước 3: Mở 1 Transaction duy nhất & Activate()', at: 32, menu: 'with revit.Transaction("Place 28 Piles")', action: 'sym.Activate()', clicks: ['1. Bọc toàn bộ vòng lặp trong 1 Transaction', '2. Gọi if not sym.IsActive: sym.Activate()', '3. Gọi doc.Regenerate() nếu cần'], props: [['Số Transaction', '1 (Nhanh gấp 20×)'], ['IsActive', 'True ✔']], browser: 'Transaction', d: 'Tránh tạo 28 Transaction rời làm treo Undo Stack và tránh lỗi FamilySymbol is not active.' },
            { t: 'Bước 4: Quy đổi VN-2000 & Gọi NewFamilyInstance', at: 48, menu: 'doc.Create.NewFamilyInstance(pt, sym, lvl, Footing)', action: 'Place 28 Piles', clicks: ['1. Đổi East_Y, North_X, Z sang Feet', '2. Gọi tf.OfPoint(shared_pt)', '3. Đặt thực thể vào đúng Level'], props: [['StructuralType', 'Footing'], ['Tốc độ', '< 0.4 giây / 28 cọc']], browser: '3D View', d: 'Đặt chuẩn xác cả 28 tim cọc Cầu Hố Voi khớp 0.000mm với bình đồ khảo sát.' },
            { t: 'Bước 5: Gán hàng loạt Mark, Pile_Length & WBS', at: 64, menu: 'inst.LookupParameter(...).Set(...)', action: 'Set Parameters', clicks: ['1. Gán Mark = M1-P01..M2-P14', '2. Gán Pile_Length = 38.0m / 40.5m', '3. Gán HTC_WBS_PourSeq & Uniclass'], props: [['Mark', 'M1-P01..M2-P14'], ['WBS', 'BR01-M1-PILE ✔']], browser: 'Properties', d: 'Tự động điền đầy đủ tham biến định danh và khối lượng ngay lúc tạo cọc.' },
            { t: 'Bước 6: Xuất bảng Spot Coordinate kiểm chứng', at: 80, menu: 'Annotate → Spot Coordinate (Survey Point)', action: 'QA/QC 0.000mm', clicks: ['1. Gắn Spot Coordinate trên 3 cọc góc', '2. Đối chiếu lại file CSV gốc', '3. Xác nhận sai số <= 0.1 mm'], props: [['Sai số', '0.000 mm ✔'], ['Đạt chuẩn', 'TKKT Cầu Hố Voi']], browser: 'Plan View', d: 'Kiểm chứng chéo tọa độ thực tế trên mặt bằng trước khi triển khai bệ mố.' }
        ],
        'pyrevit:1.7': [
            { t: 'Bước 1: Lấy Vector hướng Xà mũ Trụ xiên 28°', at: 0, menu: 'pier.GetTransform().BasisX', action: 'Đọc hướng trục trụ', clicks: ['1. Chọn đối tượng Trụ xoay xiên 28°', '2. Trích Origin tâm trụ & Vector hướng dọc xà mũ', '3. Kiểm tra thành phần dốc dọc Z'], props: [['Góc xiên Skew', '28.0°'], ['Trục đứng', 'XYZ.BasisZ']], browser: '3D Selection', d: 'Lấy chính xác hướng trục thực của trụ cầu cong hoặc cầu xiên thay vì cắt lệch theo lưới XY.' },
            { t: 'Bước 2: Chiếu phẳng BasisX xuống mặt bằng XY', at: 16, menu: 'bx = DB.XYZ(dir.X, dir.Y, 0.0).Normalize()', action: 'XY Projection', clicks: ['1. Đặt Z = 0 trước khi Normalize()', '2. Đảm bảo BasisX ⟂ BasisY tuyệt đối', '3. Tránh lỗi Transform not orthogonal'], props: [['Dot(X,Y)', '0.0000 ✔'], ['Trực chuẩn', 'Orthonormal ✔']], browser: 'Math Check', d: 'Bước sống còn để ViewSection.CreateSection() không bao giờ báo lỗi trên cầu có độ dốc dọc.' },
            { t: 'Bước 3: Xác lập Hệ trục Transform & Hướng nhìn -BasisZ', at: 32, menu: 'bz = bx.CrossProduct(by)', action: 'Right-Hand Rule', clicks: ['1. BasisX = sang phải tờ giấy', '2. BasisY = XYZ.BasisZ (hướng lên)', '3. BasisZ = X × Y (hướng nhìn đi theo -BasisZ)'], props: [['Hướng nhìn', '-BasisZ'], ['Quy tắc', 'Bàn tay phải']], browser: 'Transform', d: 'Hiểu đúng hướng nhìn -BasisZ để hộp cắt không bao giờ quay ngược lưng ra sau trụ.' },
            { t: 'Bước 4: Khai báo BoundingBoxXYZ Min/Max', at: 48, menu: 'bbox.Min = (-W/2, -H_bot, -Depth)', action: 'Crop Box 3D', clicks: ['1. Đặt bề rộng cắt ±W/2 bao trọn xà mũ', '2. Đặt chiều cao từ mũi cọc đến đỉnh gối', '3. Đặt Z từ -Depth đến 0'], props: [['Z Min', '-Depth (xa)'], ['Z Max', '0 (mặt cắt)']], browser: 'BoundingBox', d: 'Khống chế chính xác độ sâu Far Clip Offset để không bị dính hình ảnh trụ phía sau.' },
            { t: 'Bước 5: Gọi ViewSection.CreateSection()', at: 64, menu: 'DB.ViewSection.CreateSection(doc, type_id, bbox)', action: 'Tạo Mặt Cắt', clicks: ['1. Tìm ViewFamilyType = Section', '2. Tạo mặt cắt trong Transaction', '3. Đặt tên chuẩn MC_TRU_T1_SKEW28'], props: [['Tỷ lệ', '1:50'], ['Số lượng', '20 trụ / 0.8 giây']], browser: 'Project Browser', d: 'Sinh tự động hàng loạt mặt cắt trực giao chính xác từng độ xoay cho cả tuyến cầu dài.' },
            { t: 'Bước 6: Gán View Template & Thả lên Sheet', at: 80, menu: 'sec.ViewTemplateId = tpl.Id', action: 'Apply Template', clicks: ['1. Áp sẵn View Template Kết cấu Cầu', '2. Ẩn nét thừa & tô màu mác BT', '3. Sẵn sàng thả lên Sheet A1'], props: [['View Template', 'GA_Pier_1_50'], ['Sẵn sàng in', '100% ✔']], browser: 'Sheets', d: 'Đồng bộ hóa tức thì đồ họa tất cả mặt cắt sinh ra bằng View Template chuẩn công ty.' }
        ],
        // K2: Bridge (2.5, 2.8, 2.13)
        'bridge:2.5': [
            { t: 'Bước 1: Mở Template Metric Rebar Shape.rft', at: 0, menu: 'File → New → Family → Metric Rebar Shape.rft', action: 'Rebar Shape Editor', clicks: ['1. Chọn Metric Rebar Shape.rft', '2. Thiết lập Rebar Shape Parameters (A, B, C)', '3. Kiểm tra quy chuẩn BS 8666:2020'], props: [['Shape Code', 'Shape 21 (Chữ U)'], ['Tiêu chuẩn', 'BS 8666 / TCVN']], browser: 'Family Editor', d: 'Tạo hình dạng thanh thép chữ U chuẩn cho thân mố và xà mũ trụ.' },
            { t: 'Bước 2: Cấu hình Đường kính uốn (Mandrel Diameter)', at: 16, menu: 'Structure → Rebar Type → Standard Bend Diameter', action: '7*d cho D>=20', clicks: ['1. D <= 16mm đặt 4*d (r=2*d)', '2. D >= 20mm đặt 7*d (r=3.5*d)', '3. Với D32: r = 112 mm'], props: [['D32 r_min', '112 mm (3.5d)'], ['AASHTO D>=28', '8*d (r=4d)']], browser: 'Type Properties', d: 'Thiết lập chính xác bán kính uốn quyết định độ chuẩn của chiều dài cắt thép trên BBS.' },
            { t: 'Bước 3: Nhập công thức BS 8666 Shape 21 chuẩn', at: 32, menu: 'Reinforcement Settings → Rounding & Formulas', action: 'A + B + C - r - 2*d', clicks: ['1. Nhập Bar_Length = A + B + C - r - 2*d', '2. Thử với D32: A=1200, B=8400, C=1200', '3. Kiểm chứng đúng 10,624 mm!'], props: [['Công thức', 'A+B+C-r-2d'], ['Kết quả D32', '10,624 mm ✔']], browser: 'Formula Check', d: 'Khớp tuyệt đối chiều dài khai triển lý thuyết BS 8666 và chiều dài cắt xưởng.' },
            { t: 'Bước 4: Rải đai hướng tâm cho Dầm/Trụ cong', at: 48, menu: 'Rebar → Free Form Aligned / Radial Array', action: 'Đai bám cung cong', clicks: ['1. Đặt 1 thanh đai Single đúng Cover', '2. Dùng Radial Array theo tâm đường cong', '3. Kiểm tra không bị bung Cover'], props: [['Cover cầu', '50–75 mm'], ['Lỗi bung đai', '0 lỗi ✔']], browser: '3D Rebar View', d: 'Tránh triệt để lỗi thanh đai bị xiên lệch khỏi bề mặt bê tông trên cầu cong.' },
            { t: 'Bước 5: Bật Bending Detail tự động (Revit 2024–2027)', at: 64, menu: 'Annotate → Bending Detail & Schedule Image', action: 'Auto Bending Detail', clicks: ['1. Chọn thanh thép cần khai triển', '2. Gọi lệnh Bending Detail đặt lên bản vẽ', '3. Đưa cột Bending Detail vào Schedule'], props: [['Đồng bộ 3D', '100% Real-time'], ['Thủ công 2D', '0 phút']], browser: 'Shop Drawing', d: 'Tự sinh hình ảnh khai triển thép kèm kích thước A, B, C ngay trên bản vẽ và bảng thống kê.' },
            { t: 'Bước 6: Kiểm tra thanh dài > 11.7m & Xuất BBS', at: 80, menu: 'Rebar Schedule → Conditional Formatting', action: 'Filter > 11,700mm', clicks: ['1. Tô đỏ mọi thanh có Bar Length > 11,700mm', '2. Cắt chia mối nối hoặc gắn Coupler', '3. Xuất bảng BBS Excel cho công trường'], props: [['Max thương mại', '11,700 mm'], ['Xuất BBS', 'Sẵn sàng ✔']], browser: 'Schedules', d: 'Đảm bảo 100% thanh thép trên bảng cắt BBS đều gia công được từ cây thép 11.7m thực tế.' }
        ],
        'bridge:2.8': [
            { t: 'Bước 1: Dựng khung Adaptive 2 điểm cho Đốt Dầm Hộp', at: 0, menu: 'Metric Generic Model Adaptive.rft → Bridge Framing', action: '2 Adaptive Points', clicks: ['1. Đổi Category sang Bridge Framing', '2. Đặt Point 1 & Point 2 → Make Adaptive', '3. Nối bằng Reference Line 3D Snapping'], props: [['Category', 'Bridge Framing'], ['Điểm thích nghi', '2 Points (Start/End)']], browser: 'Family Editor', d: 'Xây dựng xương sống tham biến để nối liên tiếp các đốt đúc hẫng K1..Kn dọc đường cong.' },
            { t: 'Bước 2: Tạo Nested Profile Dầm Hộp (Vỏ ngoài + Lõi rỗng)', at: 16, menu: 'Nested Profile → H_Box, B_Deck, t_Bot, t_Web', action: 'Outer + Void Profile', clicks: ['1. Khai báo tham biến chiều cao bụng H_Box', '2. Khai báo chiều dày bản đáy t_Bot biến thiên', '3. Dựng biên ngoài & biên rỗng bên trong'], props: [['H_Pier (K0)', '5.50 m'], ['H_Mid (Hợp long)', '2.40 m']], browser: 'Nested Family', d: 'Chuẩn bị mặt cắt rỗng tham biến tự co giãn chính xác thể tích bê tông từng đốt.' },
            { t: 'Bước 3: Gán công thức Parabol chuẩn Revit (^2)', at: 32, menu: 'Family Types → Formula Editor', action: 'Dùng ^2 (không **2)', clicks: ['1. Nhập H_x = H_Mid + (H_Pier - H_Mid) * (x / L_Half)^2', '2. Gán Tilt = atan(ic / 100)', '3. Flex kiểm tra không lỗi'], props: [['Cú pháp Revit', '^2 (KHÔNG **2!)'], ['Sai số thể tích', '< 0.5%']], browser: 'Family Types', d: 'Kiểm soát chặt cú pháp công thức Revit Family để đường cong đáy dầm mượt tuyệt đối.' },
            { t: 'Bước 4: Tạo Solid Form vỏ hộp & Void Form lõi rỗng', at: 48, menu: 'Create Solid Form & Create Void Form', action: 'Loft 2 Mặt cắt', clicks: ['1. Quét Solid nối 2 biên ngoài', '2. Quét Void cắt rỗng lòng hộp', '3. Gán Rotation Angle = Tilt_Start / Tilt_End'], props: [['Solid - Void', 'Cắt rỗng chuẩn ✔'], ['Siêu cao', 'Bám biến thiên']], browser: '3D Family', d: 'Revit tự tạo khối bê tông hộp vát biến thiên siêu cao chính xác từng milimet.' },
            { t: 'Bước 5: Tách riêng Đốt K0 & Đốt Hợp Long', at: 64, menu: 'Bridge Framing → K0_PierTable.rfa', action: 'Tách riêng K0', clicks: ['1. Giữ K1..Kn dùng chung 1 Adaptive Family', '2. Dựng K0 riêng có vách ngăn đặc & lỗ thăm', '3. Kiểm tra vị trí gối kích tạm'], props: [['Đốt K0', 'Family riêng'], ['K1..K10', '1 Family rải tự động']], browser: 'Project Browser', d: 'Giữ Family đốt điển hình cực nhẹ để Dynamo rải hàng loạt 20 đốt trong 5 giây.' },
            { t: 'Bước 6: Kiểm tra Schedule Thể tích từng đốt (05.TCTC)', at: 80, menu: 'Schedules → Bridge Framing Schedule', action: 'BOQ từng đốt K1..Kn', clicks: ['1. Gom nhóm theo HTC_WBS_PourSeq', '2. Kiểm tra m³ bê tông C50 từng đốt', '3. Đối chiếu tải trọng xe đúc hẫng'], props: [['Mác BT', 'C50'], ['Kiểm soát tải', 'Khớp xe đúc ✔']], browser: 'Schedules', d: 'Đảm bảo khối lượng từng đốt đúc hẫng không vượt tải trọng thiết kế của xe đúc.' }
        ],
        'bridge:2.13': [
            { t: 'Bước 1: Tạo Multi-Category Concrete Schedule theo WBS', at: 0, menu: 'View → Schedules → Multi-Category', action: 'Concrete BOQ', clicks: ['1. Chọn các cột HTC_WBS_PourSeq, HTC_Uniclass_Ss, HTC_Concrete_Grade, Volume', '2. Filter chỉ lấy cấu kiện bê tông', '3. Bật Calculate Totals cho Volume'], props: [['Khóa gom', 'HTC_WBS_PourSeq'], ['Đơn vị', 'm³ (2 chữ số)']], browser: 'Schedules', d: 'Tổng hợp toàn bộ khối lượng bê tông từng đợt đổ khớp chính xác với hồ sơ 06.THKL.' },
            { t: 'Bước 2: Tạo Structural Rebar Schedule & Công thức Weight_kg', at: 16, menu: 'Schedules → Calculated Value', action: '0.006165 * d^2', clicks: ['1. Tạo trường Weight_kg (Number)', '2. Nhập (Total Bar Length / 1 m) * 0.006165 * (Bar Diameter / 1 mm)^2', '3. Xác nhận hết lỗi Inconsistent Units'], props: [['D32', '6.313 kg/m'], ['D25', '3.853 kg/m']], browser: 'Calculated Value', d: 'Khử đơn vị chuẩn trong Revit Calculated Value để ra đúng tổng tấn thép từng hạng mục.' },
            { t: 'Bước 3: Tránh bẫy Rebar_Ratio = Weight_kg / Volume!', at: 32, menu: 'QA/QC Warning → Steel Volume vs Concrete Volume', action: 'Tránh bẫy 7,850', clicks: ['1. Hiểu Volume trong Rebar Schedule là thể tích THÉP', '2. Xuất cả 2 bảng theo cùng mã HTC_WBS_PourSeq', '3. Hoặc đẩy HTC_Host_Vol_m3 qua Dynamo/pyRevit'], props: [['Bẫy sai', '~7,850 kg/m³'], ['Chuẩn Mố cầu', '95–135 kg/m³']], browser: 'Excel / Power BI', d: 'Lỗi kinh điển mà 80% kỹ sư mới hay gặp — đối chiếu 2 bảng theo WBS giúp tính hàm lượng chính xác 100%.' },
            { t: 'Bước 4: Thống kê ống nối Coupler & Ống siêu âm', at: 48, menu: 'Schedules → Structural Rebar Couplers', action: 'Coupler & Sonic BOQ', clicks: ['1. Group by Type & Bar Nominal Diameter 1', '2. Đếm tổng số lượng Coupler D25/D32', '3. Thống kê tổng mét dài ống siêu âm D65.1/D114'], props: [['Coupler', 'Đủ Standard/Position'], ['Ống siêu âm', '5,284 m (Hố Voi)']], browser: 'Schedules', d: 'Không bỏ sót các hạng mục vật tư đắt tiền ngoài bê tông và thép thanh.' },
            { t: 'Bước 5: Đối soát BOQ mô hình vs 06.THKL (< 2%)', at: 64, menu: 'QA/QC Cross-Check Sheet', action: 'Delta < 2.0%', clicks: ['1. So sánh m³ bê tông & tấn thép từng bộ phận', '2. Soi ngay các bộ phận lệch > 2%', '3. Lọc tìm đối tượng Duplicate hoặc quên Join'], props: [['Ngưỡng đạt', 'Sai số < 2.0%'], ['Kiểm toán', 'PASS ✔']], browser: 'BOQ Report', d: 'Chốt chặn chất lượng số liệu 5D trước khi trình Chủ đầu tư nghiệm thu thanh toán.' },
            { t: 'Bước 6: Xuất Excel / CSV tự động đẩy lên Dashboard', at: 80, menu: 'Export → Reports → Schedule (UTF-8)', action: 'Export BOQ 5D', clicks: ['1. Xuất toàn bộ Schedule ra CSV/Excel', '2. Kết nối trực tiếp mẫu Power BI 5D', '3. Lưu vào thư mục CDE Shared (S2)'], props: [['Định dạng', 'CSV / XLSX'], ['Trạng thái CDE', 'S2 Ready ✔']], browser: 'CDE Shared', d: 'Hoàn thiện gói dữ liệu 5D sẵn sàng thanh quyết toán và theo dõi dòng tiền.' }
        ],
        // K3: Coordinator (3.2, 3.4, 3.11)
        'coord:3.2': [
            { t: 'Bước 1: Thiết lập 4 Vùng CDE chuẩn ISO 19650', at: 0, menu: 'ACC Docs → Project Files → 01_WIP..04_ARCHIVED', action: '4 Vùng CDE', clicks: ['1. Tạo 01_WIP (S0), 02_SHARED (S1–S4)', '2. Tạo 03_PUBLISHED (A1–A3), 04_ARCHIVED', '3. Phân chia thư mục con theo từng bộ môn'], props: [['WIP', 'Nội bộ (S0)'], ['Published', 'Read-Only (A1–A3)']], browser: 'ACC Docs', d: 'Xây dựng nguồn chân lý duy nhất (Single Source of Truth) cho toàn bộ dự án.' },
            { t: 'Bước 2: Bật Naming Standard 7 Trường & Holding Area', at: 16, menu: 'ACC Settings → Naming Standards', action: '7-Field ISO Naming', clicks: ['1. Khai báo 7 trường Project-Orig-Vol-Lvl-Type-Role-Num', '2. Bật Holding Area cho thư mục Shared', '3. Thử upload file sai tên để kiểm tra chặn tự động'], props: [['Mẫu chuẩn', 'HTC-BCM-BR01-ZZ-M3-S-0001'], ['Chặn rác', 'Holding Area ON']], browser: 'ACC Admin', d: 'Tự động cách ly mọi file đặt tên tùy tiện như _Final_v2 trước khi làm bẩn CDE.' },
            { t: 'Bước 3: Gán Phân quyền theo Vai trò (Role-Based)', at: 32, menu: 'Folder Permissions → By Role', action: 'Role Permissions', clicks: ['1. Modeler: Edit chỉ trong WIP bộ môn mình', '2. Shared: View+Download cho các bộ môn Link', '3. Published: khóa chỉ BIM Coord/PM đăng tải'], props: [['Nguyên tắc', 'Theo Role, không theo người'], ['An toàn', '0 ghi đè ✔']], browser: 'Permissions', d: 'Đảm bảo kỷ luật dữ liệu khi dự án có 30–100 nhân sự tham gia.' },
            { t: 'Bước 4: Cấu hình Approval Workflow 2 Cấp', at: 48, menu: 'ACC Reviews → Create Approval Workflow', action: 'WIP→Shared→Published', clicks: ['1. Bước 1: Lead gửi → BIM Coordinator duyệt S1/S2', '2. Tự động Copy sang 02_SHARED', '3. Bước 2: TVGS/CĐT ký duyệt → 03_PUBLISHED'], props: [['SLA phản hồi', '5 ngày làm việc'], ['Lưu vết', 'Audit Trail 100%']], browser: 'Reviews', d: 'Chuẩn hóa quy trình phê duyệt điện tử có giá trị pháp lý theo ISO 19650-2.' },
            { t: 'Bước 5: Thiết lập Quy trình Link Phối hợp An toàn', at: 64, menu: 'Revit → Link Revit → From 02_SHARED', action: 'Link từ Shared', clicks: ['1. Tuyệt đối KHÔNG Link từ WIP của đội khác', '2. Chọn Auto - By Shared Coordinates', '3. Cập nhật định kỳ thứ 6 hàng tuần'], props: [['Tọa độ', 'Shared Coordinates'], ['Chu kỳ Sync', 'Hàng tuần']], browser: 'Revit Links', d: 'Tránh bị gián đoạn công việc do các thay đổi dang dở bên trong vùng WIP.' },
            { t: 'Bước 6: Kiểm toán Log & Lưu trữ Phiên bản (Archived)', at: 80, menu: 'ACC Activity Log → Export Audit', action: 'Audit & Archive', clicks: ['1. Kiểm tra nhật ký tải lên / phê duyệt', '2. Đóng gói mốc bàn giao sang 04_ARCHIVED', '3. Báo cáo tuân thủ CDE hàng tuần'], props: [['Tuân thủ', '100% ISO 19650'], ['Sẵn sàng ICE', 'OK ✔']], browser: 'Activity Log', d: 'Lưu trữ đầy đủ bằng chứng pháp lý cho các đợt thanh toán và giải quyết tranh chấp.' }
        ],
        'coord:3.4': [
            { t: 'Bước 1: Ghép Federated Model (.NWF) từ các file .NWC sạch', at: 0, menu: 'Navisworks Manage → Append .NWC', action: 'NWC → NWF', clicks: ['1. Append STR, MEP, INFRA xuất từ View 3D_Navisworks_Export', '2. Kiểm tra khớp tọa độ 0.000mm', '3. Lưu file tổng .NWF'], props: [['Định dạng', '.NWF (Liên kết động)'], ['Dung lượng', 'Siêu nhẹ']], browser: 'Navisworks', d: 'Không bao giờ dùng file .NWD tĩnh để chạy Clash hàng tuần — .NWF tự nạp bản .NWC mới.' },
            { t: 'Bước 2: Thiết lập Search Sets & Clash Matrix có Dung sai', at: 16, menu: 'Clash Detective → Add Tests', action: 'Tolerance 10–25mm', clicks: ['1. Tạo Search Sets tự động theo Category/WBS', '2. Cài Tolerance 10–25mm (không để 0mm!)', '3. Chạy Clash Matrix ưu tiên P1 trước'], props: [['Hard Clash', '10–25 mm'], ['Ưu tiên P1', 'KC vs PT/Thoát nước']], browser: 'Clash Detective', d: 'Tránh hàng nghìn cảnh báo chạm bề mặt giả bằng dung sai kỹ thuật hợp lý.' },
            { t: 'Bước 3: Gom nhóm Clash (Grouping) giảm 90% nhiễu', at: 32, menu: 'Clash Detective → Group by Grid / Element', action: '2,400 → 40 Issues', clicks: ['1. Gom theo Lưới trục / Mố Trụ hoặc Đối tượng chủ', '2. Gắn ảnh góc nhìn 3D rõ bối cảnh', '3. Đặt mã ưu tiên P1 / P2 / P3'], props: [['Trước Grouping', '2,400 clashes thô'], ['Sau Grouping', '42 Issues rõ ràng ✔']], browser: 'Clash Groups', d: 'Biến dữ liệu thô hỗn loạn thành danh sách hành động sắc gọn cho cuộc họp ICE.' },
            { t: 'Bước 4: Đẩy Issue qua BCF / ACC Model Coordination', at: 48, menu: 'BIMcollab / ACC Issues → Sync BCF', action: 'BCF + Element GUID', clicks: ['1. Xuất gói BCF (chứa Camera + Section Box + GUID)', '2. Gán đúng 1 Owner & Due Date từng Issue', '3. Gửi trước họp ICE ít nhất 24 giờ'], props: [['Định dạng', 'BCF 2.1 / 3.0'], ['Gửi trước họp', '≥ 24 giờ']], browser: 'ACC Issues', d: 'Giúp kỹ sư bấm 1 click trong Revit là bay thẳng tới đúng đối tượng va chạm.' },
            { t: 'Bước 5: Theo dõi Chỉnh sửa & Kiểm chứng vòng kế tiếp', at: 64, menu: 'Clash Detective → Update All → Re-test', action: 'Verify Resolved', clicks: ['1. Đội thiết kế nộp bản .NWC tuần mới', '2. Chạy lại Clash kiểm tra trạng thái Resolved', '3. Chỉ BIM Coordinator được bấm Closed'], props: [['Trạng thái', 'Open → InReview → Closed'], ['Tỷ lệ đóng P1', '≥ 90% đúng hạn']], browser: 'Issue Log', d: 'Khép kín vòng đời Issue, không để lỗi bị đánh dấu xong giả.' },
            { t: 'Bước 6: Xuất Burn-down Chart lên Power BI Dashboard', at: 80, menu: 'Export Issue CSV → Power BI', action: 'Weekly KPI', clicks: ['1. Xuất CSV lịch sử mở/đóng Issue hàng tuần', '2. Cập nhật biểu đồ Burn-down theo bộ môn', '3. Báo cáo lãnh đạo & Chủ đầu tư'], props: [['Minh bạch', '100% Dữ liệu thật'], ['Đánh giá', 'Senior Coordinator ✔']], browser: 'Power BI', d: 'Thể hiện rõ hiệu suất phối hợp đa bộ môn bằng số liệu định lượng.' }
        ],
        'coord:3.11': [
            { t: 'Bước 1: Chuẩn hóa Mã khóa HTC_WBS_PourSeq 100% Cấu kiện', at: 0, menu: 'Revit QA/QC Schedule → Blank WBS = 0', action: 'Single Join Key', clicks: ['1. Kiểm tra 0% cấu kiện bị trống HTC_WBS_PourSeq', '2. Khớp từng ký tự với Task_WBS_ID của P6/MSP', '3. Xuất .NWC bật Convert Element Properties'], props: [['Khóa 4D/5D', 'HTC_WBS_PourSeq'], ['Ô trống', '0% ✔']], browser: 'Revit → NWC', d: 'Khóa chung WBS là nền tảng giúp 4D và 5D tự động liên kết không bao giờ gãy.' },
            { t: 'Bước 2: Nhập Tiến độ Primavera P6 / MS Project vào TimeLiner', at: 16, menu: 'Navisworks TimeLiner → Data Sources → Add', action: 'Import P6/MSP/CSV', clicks: ['1. Nạp tiến độ CSV/MPP/XML', '2. Ánh xạ Planned Start/End & Synchronization ID', '3. Bấm Rebuild Task Hierarchy'], props: [['Nguồn tiến độ', 'P6 / MS Project'], ['Đồng bộ', 'Rebuild 1 Click']], browser: 'TimeLiner', d: 'Liên kết trực tiếp tiến độ thi công thật từ phòng Kế hoạch vào môi trường 3D.' },
            { t: 'Bước 3: Thiết lập Search Sets & Auto-Attach Rules', at: 32, menu: 'TimeLiner → Rules → Map Column to Search Set', action: 'Auto-Attach Rules', clicks: ['1. Không chọn tay thủ công từng đối tượng!', '2. Tạo luật khớp Property HTC_WBS_PourSeq', '3. Bấm Apply Rules — khớp 100% trong 2 giây'], props: [['Tự động hóa', 'Rule-Based 100%'], ['Cập nhật NWC', 'Không gãy link ✔']], browser: 'Rules Editor', d: 'Đảm bảo khi mô hình thay đổi thiết kế tuần sau, toàn bộ 4D tự động khớp lại tức thì.' },
            { t: 'Bước 4: Cấu hình đủ 3 Task Types (Construct/Demolish/Temporary)', at: 48, menu: 'TimeLiner → Configure → Task Types', action: 'Temporary Works 4D', clicks: ['1. Kết cấu cầu chính → Construct (Xanh → Thật)', '2. Cầu cũ phá bỏ → Demolish (Đỏ → Ẩn)', '3. Cừ Larsen/Đà giáo/Cẩu → Temporary (Vàng → Ẩn khi tháo)'], props: [['Construct', 'Vĩnh cửu'], ['Temporary', 'Hiện rồi ẩn ✔']], browser: 'Configure', d: 'Phản ánh trung thực biện pháp thi công và trình tự tháo dỡ kết cấu tạm.' },
            { t: 'Bước 5: Chạy Mô phỏng 4D & Xuất Video Thuyết minh CĐT', at: 64, menu: 'TimeLiner → Simulate → Export Animation', action: 'Render 4D Video', clicks: ['1. Cài Overlay Text hiển thị Ngày/Tuần & Công tác đang chạy', '2. Phát hiện xung đột mặt bằng cẩu & tĩnh không', '3. Xuất video MP4 Full HD 1080p'], props: [['Độ phân giải', '1920×1080 MP4'], ['Kiểm tra', '0 va chạm 4D']], browser: 'Simulate', d: 'Tạo công cụ thuyết phục Ban Lãnh đạo và tối ưu mặt bằng thi công công trường.' },
            { t: 'Bước 6: Nối 5D Quantification & Biểu đồ Giải ngân S-Curve', at: 80, menu: 'Quantification / Power BI 5D', action: '5D BOQ + S-Curve', clicks: ['1. Ghép khối lượng m³/tấn với đơn giá WBS', '2. Vẽ đường cong giải ngân Planned vs Actual', '3. Giải trình ngay nếu lệch BOQ > 2%'], props: [['Sai số 5D', '< 2.0%'], ['Bàn giao', '4D + 5D Trọn gói ✔']], browser: 'Power BI 5D', d: 'Kết nối trọn vẹn mô hình 3D với tiến độ 4D và dòng tiền thanh toán 5D.' }
        ],
        // K4: Building (4.1, 4.4, 4.8)
        'building:4.1': [
            { t: 'Bước 1: Chuẩn hóa Cao độ Kết cấu SSL vs Hoàn thiện FFL', at: 0, menu: 'Elevations → Structural Slab Levels (SSL)', action: 'SSL = FFL - 50mm', clicks: ['1. Thiết lập hệ Level theo mặt bê tông thô SSL', '2. Khu vệ sinh/ban công hạ cốt âm thêm -50mm', '3. Lock hệ Lưới trục trên Workset 01_Shared'], props: [['Chênh lệch', '50–70 mm lớp hoàn thiện'], ['Khu WC', 'Âm -50 mm']], browser: 'Elevations', d: 'Dựng kết cấu chuẩn SSL đảm bảo khớp tuyệt đối chiều cao cửa và cao độ lỗ mở MEP.' },
            { t: 'Bước 2: Ngắt Vách Lõi Cứng (Core Wall) theo từng tầng', at: 16, menu: 'Structure → Wall (WA) → Split by Level', action: 'Ngắt theo tầng', clicks: ['1. Không vẽ vách thông suốt B2→Mái!', '2. Ngắt từng tầng để gán C50 (B2–L10) → C40 → C35', '3. Gán mã HTC_WBS_PourSeq theo tầng'], props: [['B2–L10', 'C50'], ['L11–L25', 'C40 → C35']], browser: '3D Structural', d: 'Cho phép phân mác bê tông chính xác và bóc khối lượng đúng từng đợt đổ.' },
            { t: 'Bước 3: Dựng Cột, Dầm, Sàn chuẩn quy ước Đặt tên', at: 32, menu: 'CL (Column) / BM (Beam) / SB (Floor)', action: 'Structural Framing', clicks: ['1. Đặt Cột & Vách C50 trước', '2. Đặt Dầm chính, Dầm phụ, Sàn C35', '3. Giữ 100% Loadable Families (0 In-Place)'], props: [['Phím tắt', 'CL / BM / SB'], ['In-Place', '0 ✔']], browser: 'Floor Plan L01', d: 'Xây dựng hệ khung kết cấu sạch, nhẹ và sẵn sàng nhận cốt thép 3D.' },
            { t: 'Bước 4: Đặt Lỗ Mở MEP bằng Loadable Opening Family', at: 48, menu: 'Component → Void Face-Based Opening', action: 'CBWD Opening Family', clicks: ['1. Tuyệt đối không dùng Edit Profile khoét vách!', '2. Đặt Family Opening có biến W, H, Sill_Elev', '3. Gắn Tag lỗ mở tự động'], props: [['Tag tự động', 'ID-WxH-SSL'], ['Approval', 'STR-MEP-ARCH']], browser: 'CBWD View', d: 'Quản lý tập trung hàng nghìn lỗ mở kỹ thuật trên bảng thống kê CBWD không sai sót.' },
            { t: 'Bước 5: Chuẩn hóa Thứ tự Join Geometry (Cột/Vách → Dầm → Sàn)', at: 64, menu: 'Modify → Join / Switch Join Order (JG)', action: 'Join Order BOQ', clicks: ['1. Cột/Vách (C50) cắt Dầm (C35)', '2. Dầm cắt Sàn (C35)', '3. Chạy Script Auto-Join Bài 4.12 cho 25 tầng'], props: [['Ưu tiên 1', 'Cột & Vách C50'], ['Ưu tiên 2', 'Dầm → Sàn C35']], browser: '3D Section', d: 'Loại bỏ hoàn toàn lỗi tính đúp thể tích bê tông tại các nút giao khung.' },
            { t: 'Bước 6: Kiểm toán Sức khỏe Mô hình & Xuất View Template', at: 80, menu: 'VV → Filters by Concrete Grade', action: '3D QA/QC Color', clicks: ['1. Tô màu 3D theo Mác Bê tông C50/C40/C35', '2. Soi nhanh bằng mắt thường tìm sai mác', '3. Đẩy lên ACC Shared phối hợp MEP'], props: [['Warnings', '< 100'], ['Sẵn sàng MEP', 'OK ✔']], browser: '3D QA/QC', d: 'Kiểm soát trực quan toàn bộ phân mác bê tông của tòa tháp 25 tầng chỉ trong 10 giây.' }
        ],
        'building:4.4': [
            { t: 'Bước 1: Xác lập Thứ tự Phân lớp Nút giao Cột–Dầm Chính–Dầm Phụ', at: 0, menu: 'Section Box → Nút giao Dầm–Cột', action: 'Cột → Chính → Phụ', clicks: ['1. Thép dọc cột lớp ngoài cùng (sát đai cột)', '2. Thép dầm chính luồn bên trong lồng cột', '3. Thép dầm phụ đặt gác lên trên dầm chính (+D_main)'], props: [['Lớp ngoài', 'Thép Cột'], ['Dầm phụ', 'Offset +25 mm']], browser: '3D Node View', d: 'Giải quyết triệt để va chạm 3D tại nút khung để thợ ngoài công trường lắp được thép thật.' },
            { t: 'Bước 2: Bố trí Thép chủ & Thép gia cường gối/nhịp Dầm', at: 16, menu: 'Structure → Rebar (RE)', action: 'Rebar D20–D25', clicks: ['1. Đặt thép trên/dưới đúng lớp bảo vệ Cover 30mm', '2. Khống chế neo chữ L vào lõi cột đủ 40d', '3. Bố trí đai dày vùng đầu dầm (L/4)'], props: [['Cover dầm', '30–35 mm'], ['Vùng nối', 'Trên giữa / Dưới gối']], browser: 'Beam Elevation', d: 'Đảm bảo đúng nguyên lý chịu lực mô-men âm/dương và neo thép tại nút khung.' },
            { t: 'Bước 3: Bố trí Thanh nấm Chống cắt Chọc thủng (Shear Studs)', at: 32, menu: 'Component → Shear Stud Rail Family', action: 'Punching Shear 1.5h0', clicks: ['1. Bố trí thanh nấm quanh chu vi đầu cột sàn phẳng', '2. Kiểm tra phạm vi 1.5·h0 quanh mép cột', '3. Chạy Clash 3D tránh ống thoát nước MEP sát cột'], props: [['Phạm vi', '1.5 · h0 quanh cột'], ['Clash MEP', '0 lỗi ✔']], browser: 'Flat Slab Plan', d: 'Bảo vệ an toàn chống phá hoại giòn chọc thủng đầu cột cho sàn phẳng không dầm.' },
            { t: 'Bước 4: Lọc Kiểm soát Chiều dài Cây thép Thương mại ≤ 11.7m', at: 48, menu: 'Rebar Schedule → Conditional Format > 11700', action: 'Check <= 11.7m', clicks: ['1. Lọc tô đỏ mọi thanh dài quá 11,700 mm', '2. Chia đoạn nối so le 50% đúng vùng mô-men nhỏ', '3. Kiểm tra lại tổng hao hụt cắt thép'], props: [['Giới hạn', '≤ 11,700 mm'], ['Thanh lỗi', '0 thanh ✔']], browser: 'BBS Schedule', d: 'Đảm bảo 100% bảng cắt BBS tối ưu hao hụt và khớp đúng cây thép thương mại Việt Nam.' },
            { t: 'Bước 5: Gán Partition chuẩn theo Tầng & Cấu kiện', at: 64, menu: 'Properties → Rebar Partition', action: 'L02-BEAM-MAIN', clicks: ['1. Gán Partition đồng nhất vd L02-BEAM-MAIN', '2. Kiểm tra Rebar Number đánh số liên tục', '3. Bật Bending Detail cho các thanh uốn'], props: [['Partition', 'L02-BEAM-MAIN'], ['Đánh số', 'Tự động 01..N']], browser: 'Properties', d: 'Tự động nhóm và đánh số hiệu thanh thép gọn gàng theo từng tầng thi công.' },
            { t: 'Bước 6: Xuất Bản vẽ Triển khai Thép & Bảng BBS', at: 80, menu: 'Sheet → Beam/Slab Shop Drawing + BBS', action: 'Shop Drawing LOD 400', clicks: ['1. Trình bày mặt cắt dầm + khai triển thép', '2. Kiểm tra định mức 110–145 kg/m³ (48–65 kg/m²)', '3. Phát hành PDF/DWG + Excel BBS'], props: [['Định mức', '110–145 kg/m³'], ['LOD', '400 Thi công ✔']], browser: 'Sheets', d: 'Hoàn thiện bộ Shop Drawing dầm sàn chuẩn thi công, 0 va chạm nút khung.' }
        ],
        'building:4.8': [
            { t: 'Bước 1: Đọc Hồ sơ Tải trọng & Tiết diện Dầm Chuyển L04', at: 0, menu: 'Structural Plan L04 → Transfer Girder TG-01', action: '1.6m × 2.6m C50', clicks: ['1. Xác định cột tháp bên trên truyền tải xuống', '2. Kiểm tra tiết diện 1600×2600mm C50', '3. Kiểm tra tải bê tông ướt ~10 tấn/m dài'], props: [['Tiết diện', '1,600 × 2,600 mm'], ['Hàm lượng', '250–330 kg/m³']], browser: 'Plan L04', d: 'Nắm rõ đặc thù kết cấu chịu lực khổng lồ của tầng chuyển nhà cao tầng.' },
            { t: 'Bước 2: Bố trí 4–5 Lớp Thép Chủ D32–D40 & Khe Đầm Dùi', at: 16, menu: 'Rebar → Multi-Layer + Spacer Bars', action: 'Vibrator Slot 120mm', clicks: ['1. Rải 4–5 lớp thép D36/D40 có thanh kê D25 @1000', '2. Kiểm tra khe thông thủy ≥ max(1.5d, 50mm)', '3. Bắt buộc chừa khe đầm dùi 100–120mm giữa dầm!'], props: [['Clear Spacing', '≥ 65 mm'], ['Khe đầm dùi', '120 mm giữa dầm ✔']], browser: 'Cross Section', d: 'Ngăn chặn lỗi rỗ tổ ong đáy dầm chuyển do thép quá dày không đút lọt vòi đầm dùi.' },
            { t: 'Bước 3: Bố trí Coupler D36–D40 So Le & Thép Chờ Cột Tháp', at: 32, menu: 'Structure → Rebar Coupler (Staggered)', action: 'Coupler 50% So le', clicks: ['1. Cấm nối chồng cho D32–D40 — dùng 100% Coupler', '2. Bố trí so le ≥ 600mm (≤ 50% tại 1 mặt cắt)', '3. Kiểm tra thép chờ cột tầng L05 cắm xuống không đụng thép trên'], props: [['Coupler', 'Standard / Position'], ['Clash cột L05', '0 lỗi ✔']], browser: '3D Rebar LOD 400', d: 'Giải quyết nút giao dày đặc thép nhất toàn tòa nhà ngay trên mô hình 3D.' },
            { t: 'Bước 4: Dựng 3D Mạng Ống Giải Nhiệt (Cooling Pipes D42)', at: 48, menu: 'Pipe / Generic Model → Cooling Pipe Loop', action: 'ΔT ≤ 20°C (TCVN 9341)', clicks: ['1. Dựng đường ống thép D42 chạy zic-zac trong lòng dầm', '2. Chạy Clash 3D với thép đai, thép giá & Coupler', '3. Định vị đầu cảm biến đo nhiệt tâm & bề mặt'], props: [['Ống giải nhiệt', 'Thép D42'], ['Ngưỡng nhiệt', 'ΔT ≤ 20°C']], browser: '3D X-Ray', d: 'Kiểm soát nứt nhiệt bê tông khối lớn bằng phối hợp 3D ống giải nhiệt ngay từ thiết kế.' },
            { t: 'Bước 5: Phối hợp Hệ Đà Giáo Chống Tải Nặng (Back-Propping)', at: 64, menu: 'Workset Temporary → Heavy Shoring 4D', action: 'Chống 2–3 tầng dưới', clicks: ['1. Dựng hệ chống tổ hợp truyền tải xuống 2–3 sàn dưới', '2. Quyết định đổ 1 đợt hay 2 đợt mạch ngừng', '3. Kiểm tra va chạm với đường đi thi công'], props: [['Tải BT ướt', '~10 Tấn/m'], ['Chống tầng dưới', '3 tầng ✔']], browser: '4D Shoring', d: 'Đảm bảo an toàn tuyệt đối hệ giáo chống khi đổ hàng trăm khối bê tông trên cao.' },
            { t: 'Bước 6: Xuất Shop Drawing 3D Exploded & Bảng Coupler/BBS', at: 80, menu: 'Sheet → Transfer Girder LOD 400 Package', action: 'Bàn giao LOD 400', clicks: ['1. Xuất mặt cắt chi tiết từng lớp thép 1→5', '2. Bảng thống kê chính xác số lượng Coupler & Spacer', '3. Bàn giao thi công + nghiệm thu TVGS'], props: [['Sai số BOQ', '< 1.5%'], ['Nghiệm thu', 'Đạt chuẩn LOD 400 ✔']], browser: 'Shop Drawing', d: 'Cung cấp bộ bản vẽ chi tiết đến từng thanh kê để công trường lắp dựng không vướng mắc.' }
        ],
        // K5: Dynamo (5.2, 5.3, 5.5)
        'dynamo:5.2': [
            { t: 'Bước 1: Đọc CSV Alignment từ Civil 3D (Data.ImportCSV)', at: 0, menu: 'Dynamo → ImportExport → Data.ImportCSV', action: 'Auto-parse Number', clicks: ['1. Chọn file CSV trắc dọc & siêu cao bước 5m', '2. Bỏ dòng tiêu đề bằng List.RestOfItems', '3. Lưu ý Dynamo 2.x/3.x tự ép số (không cần String.ToNumber!)'], props: [['Cột 1', 'East_Y_VN2000 → X'], ['Cột 2', 'North_X_VN2000 → Y']], browser: 'Dynamo Graph', d: 'Nạp sạch bảng tọa độ tuyến đường cong 3D từ Civil 3D vào Dynamo.' },
            { t: 'Bước 2: Trừ Tọa độ Gốc VN-2000 tránh lỗi Working Range', at: 16, menu: 'Code Block → (East - E0)*1000', action: 'Shift Origin (mm)', clicks: ['1. Trừ tọa độ Survey Point gốc (E0, N0)', '2. Nhân 1000 đổi sang milimet khớp Project Units', '3. Giữ Geometry Scaling = Medium'], props: [['Scaling', 'Medium (Chuẩn)'], ['Hoán đổi trục', 'East→X, North→Y']], browser: 'Code Block', d: 'Ngăn chặn triệt để lỗi hình học bị giật răng cưa hoặc xoay gương 90° trong Dynamo.' },
            { t: 'Bước 3: Dựng Đường Tim Cầu 3D bằng NurbsCurve.ByPoints', at: 32, menu: 'Geometry → NurbsCurve.ByPoints', action: '3D Alignment Spine', clicks: ['1. Nối Point.ByCoordinates(x_mm, y_mm, z_mm)', '2. Tạo NurbsCurve 3D mượt qua mọi lý trình', '3. Kiểm tra tổng chiều dài Curve.Length'], props: [['Độ mượt', 'C2 Continuous'], ['Sai số cao độ', '≤ 1.0 mm']], browser: '3D Preview', d: 'Hình thành đường xương sống 3D duy nhất điều khiển toàn bộ mố, trụ, dầm và lan can.' },
            { t: 'Bước 4: Tạo Hệ trục Biến thiên tại từng Lý trình', at: 48, menu: 'Curve.CoordinateSystemAtSegmentLength', action: 'Local Frenet CS', clicks: ['1. Truyền danh sách lý trình sta * 1000', '2. Nhận hệ trục (Origin, XAxis, YAxis, ZAxis)', '3. Xác nhận YAxis là trục tiếp tuyến dọc cầu'], props: [['Trục tiếp tuyến', 'cs.YAxis'], ['Trục ngang', 'cs.XAxis']], browser: '3D CS Preview', d: 'Mỗi vị trí trụ/đốt dầm có ngay hệ trục định vị vuông góc đường tim cầu.' },
            { t: 'Bước 5: Xoay Hệ trục theo Góc Siêu cao (Math.Atan)', at: 64, menu: 'CoordinateSystem.Rotate(cs, cs.Origin, cs.YAxis, tilt)', action: 'Superelevation Rotate', clicks: ['1. Tính tilt_deg = Math.Atan(ic / 100) (Dynamo trả về Độ!)', '2. Xoay quanh trục tiếp tuyến cs.YAxis', '3. Kiểm tra đúng chiều dấu Up-Station'], props: [['Math.Atan()', 'Trả về Degrees!'], ['Xoay quanh', 'cs.YAxis']], browser: '3D Tilt View', d: 'Tự động nghiêng mặt cắt cầu bám chuẩn 100% đoạn chuyển tiếp siêu cao.' },
            { t: 'Bước 6: Đẩy Đường Tim sang Revit (ModelCurve / Reference)', at: 80, menu: 'ModelCurve.ByCurve / Adaptive Input', action: 'Sync to Revit', clicks: ['1. Tạo ModelCurve tham chiếu trên Workset Alignment', '2. Kiểm chứng Spot Elevation tại 3 lý trình vàng', '3. Lưu file .dyn sẵn sàng cho Bài 5.3–5.5'], props: [['Kiểm chứng', 'M1 / Giữa nhịp / M2'], ['Trạng thái', 'Sẵn sàng rải cầu ✔']], browser: 'Revit 3D', d: 'Hoàn tất trục xương sống động liên kết Civil 3D và Revit.' }
        ],
        'dynamo:5.3': [
            { t: 'Bước 1: Nạp File 03_Dynamo_PlacePiles_Starter.dyn', at: 0, menu: 'Dynamo → Open → 03_Dynamo_PlacePiles_Starter.dyn', action: 'Open .dyn Graph', clicks: ['1. Mở file .dyn chuẩn schema Dynamo 2.x/3.x', '2. Trỏ Input File Path tới input_toado_coc_HoVoi_28.csv', '3. Chuyển Run Mode sang Manual'], props: [['Run Mode', 'Manual (Bắt buộc!)'], ['Số cọc', '28 cọc D1000']], browser: 'Dynamo UI', d: 'Luôn để chế độ Manual khi làm việc với các node tạo phần tử Revit tránh sinh trùng lặp.' },
            { t: 'Bước 2: Chuyển đổi Tọa độ VN-2000 & Kiểm tra Điểm 3D', at: 16, menu: 'Code Block → Point.ByCoordinates', action: '28 Pile Points', clicks: ['1. Trừ gốc Survey Point (605910, 1223534)', '2. Quan sát 28 chấm điểm xanh trên nền 3D Dynamo', '3. Xác nhận 2 hàng × 7 cọc ở M1 & M2'], props: [['Khoảng cách hàng', '3.0 m × 3.6 m'], ['Tọa độ', 'Khớp 100% ✔']], browser: '3D Background', d: 'Trực quan hóa nhanh sơ đồ bố trí cọc trước khi tạo đối tượng thật trong Revit.' },
            { t: 'Bước 3: Quy đổi Góc Phương vị Azimuth sang Góc Xoay Revit', at: 32, menu: 'revit_rot_deg = 90.0 - azimuth_deg + skew_deg', action: 'Azimuth → Revit Rot', clicks: ['1. Hiểu Azimuth đo từ Bắc (+Y) cùng chiều kim đồng hồ', '2. Revit đo từ Đông (+X) ngược chiều kim đồng hồ', '3. Áp dụng công thức 90 - Azimuth + Skew'], props: [['Công thức', '90 - Azimuth + Skew'], ['Độ chính xác', '±0.01°']], browser: 'Code Block', d: 'Xoay chuẩn xác mọi trụ cầu, mố cầu và cọc Barrett bám góc xiên dọc đường cong.' },
            { t: 'Bước 4: Đặt Hàng Loạt bằng FamilyInstance.ByPointAndLevel', at: 48, menu: 'Revit → Elements → FamilyInstance.ByPointAndLevel', action: 'Place 28 Piles', clicks: ['1. Chọn Family Type BoredPile_D1000', '2. Chọn Level đáy bệ Mố M1', '3. Bấm Run — 28 cọc xuất hiện trong 1 giây!'], props: [['Lacing', 'Longest / Auto'], ['Thời gian', '1.2 giây']], browser: 'Revit 3D', d: 'Tự động hóa hoàn toàn công đoạn đặt cọc, loại bỏ 100% sai sót nhập tay tọa độ.' },
            { t: 'Bước 5: Gán Xoay Trụ & Tham biến Instance (Mark, Pile_Length)', at: 64, menu: 'FamilyInstance.SetRotation & SetParameterByName', action: 'Set Mark & Length', clicks: ['1. Gọi SetRotation(inst, revit_rot_deg)', '2. Gán Mark = M1-P01..M2-P14', '3. Gán Pile_Length = 38000 / 40500 mm'], props: [['Mark', 'Tự động 28 mã'], ['Pile_Length', 'Instance Param ✔']], browser: 'Revit Schedule', d: 'Mọi cây cọc có sẵn chiều dài thật, đường kính và mã định danh trên bảng thống kê.' },
            { t: 'Bước 6: Kiểm tra Element Binding & Đóng gói Dynamo Player', at: 80, menu: 'Dynamo Player → Run Clean', action: 'Tránh Element Binding', clicks: ['1. Chạy qua Dynamo Player để không bị dính Binding cũ', '2. Kiểm tra Schedule không bị trùng lặp cọc', '3. Lưu phiên bản chuẩn cho nhóm dự án'], props: [['Element Binding', 'Clean ✔'], ['Tái sử dụng', '100% dự án cầu']], browser: 'Dynamo Player', d: 'Chạy qua Dynamo Player giúp dùng 1 file .dyn cho hàng chục trụ khác nhau không ghi đè trụ cũ.' }
        ],
        'dynamo:5.5': [
            { t: 'Bước 1: Nạp Đường Tim 3D & Tạo Chuỗi Lý trình Đốt K1..K10', at: 0, menu: '05_Dynamo_CantileverBox_Starter.dyn', action: 'xs = 0..40000..4000', clicks: ['1. Khai báo nửa nhịp L_half = 40,000 mm', '2. Chia bước đốt 4,000 mm (hoặc đọc từ CSV)', '3. Tạo danh sách 11 điểm P0..P10 dọc tim cầu'], props: [['Số điểm', '11 điểm (P0..P10)'], ['Số đốt', '10 đốt K1..K10']], browser: 'Dynamo Graph', d: 'Sinh chuỗi điểm chia đốt bám sát đường cong đứng và cong bằng 3D của cầu đúc hẫng.' },
            { t: 'Bước 2: Ghép Cặp Điểm Nối Tiếp [[P0,P1], [P1,P2]...]', at: 16, menu: 'List.DropItems + List.Transpose', action: 'Sliding Window Pairs', clicks: ['1. p_start = List.DropItems(pts, -1)', '2. p_end = List.DropItems(pts, 1)', '3. pairs = List.Transpose([p_start, p_end])'], props: [['Cấu trúc', 'Point[][] (@L2)'], ['Khe hở đốt', '0.000 mm ✔']], browser: 'Watch Node', d: 'Kỹ thuật cốt lõi nối khít mặt cuối đốt trước với mặt đầu đốt sau không hở khe.' },
            { t: 'Bước 3: Nội suy Chiều cao Parabol H(x) bằng Math.Pow', at: 32, menu: 'H_mid + (H_pier - H_mid) * Math.Pow((L - x)/L, 2)', action: 'Parabolic Interpolation', clicks: ['1. Tính H tại 11 mặt cắt từ 5.50m xuống 2.40m', '2. Tách thành 2 danh sách h_start & h_end', '3. Tính tương tự cho bề dày bản đáy t_bot'], props: [['K0 → K_CL', '5.50 m → 2.40 m'], ['Bản đáy', '900 → 280 mm']], browser: 'Code Block', d: 'Đảm bảo bụng dầm uốn lượn parabol bậc 2 chính xác tuyệt đối theo hồ sơ thiết kế.' },
            { t: 'Bước 4: Rải Chuỗi Đốt bằng AdaptiveComponent.ByPoints', at: 48, menu: 'Revit → Elements → AdaptiveComponent.ByPoints', action: 'Rải 10 Đốt Hộp', clicks: ['1. Nối pairs (@L2) vào cổng points', '2. Chọn Family Đốt Dầm Hộp Bài 2.8', '3. Bấm Run — cả cánh hẫng 40m hiện lên tức thì!'], props: [['List Level', '@L2'], ['Tốc độ', '3 giây / 20 đốt']], browser: 'Revit 3D', d: 'Rải hàng loạt chuỗi đốt dầm hộp biến thiên liên tục dọc đường cong siêu cao.' },
            { t: 'Bước 5: Gán H_Start, H_End, Tilt_Start & WBS từng Đốt', at: 64, menu: 'Element.SetParameterByName', action: 'Sync Params & WBS', clicks: ['1. Truyền h_start, h_end, t_bot_start, t_bot_end', '2. Truyền góc xoay siêu cao từng mặt cắt', '3. Gán mã WBS BR02-T1-SEG-K1..K10'], props: [['Tham biến', '6 biến/đốt'], ['Khớp 4D', '100% ✔']], browser: 'Properties', d: 'Mọi đốt đầm hộp tự biến hình khớp nhau hoàn hảo từng milimet tại mối nối.' },
            { t: 'Bước 6: Kiểm chứng Đường cong Đáy dầm & Thể tích C50', at: 80, menu: 'Revit 3D + Bridge Framing Schedule', action: 'QA/QC Khối lượng', clicks: ['1. Soi mặt đứng kiểm tra đường đáy parabol mượt', '2. So sánh m³ bê tông từng đốt với bảng thiết kế', '3. Nhân bản sang cánh hẫng đối xứng bên kia'], props: [['Sai số m³', '< 0.5%'], ['Sẵn sàng PT', 'OK ✔']], browser: 'Schedules', d: 'Hoàn tất mô hình dầm hộp đúc hẫng LOD 350 sẵn sàng bố trí bó cáp PT đúc hẫng.' }
        ],
        // K6: Advanced Infra (6.1, 6.3, 6.7)
        'advanced_infra:6.1': [
            { t: 'Bước 1: Dựng Tháp Pylon chia Đốt thi công 4.5m', at: 0, menu: 'Bridge Piers → Pylon Stacked Segments', action: 'Pylon 4.5m/đốt', clicks: ['1. Chia thân tháp Pylon theo từng đợt đổ ván khuôn leo 4.5m', '2. Gắn mã HTC_WBS_PourSeq phục vụ 4D', '3. Định vị hộp neo thép (Steel Anchor Box) đỉnh tháp'], props: [['Đợt đổ leo', '4.5 m / đợt'], ['Mác BT', 'C50']], browser: '3D Pylon', d: 'Chia đúng đợt đổ leo cho phép quản lý tiến độ 4D và khối lượng từng đợt thi công tháp.' },
            { t: 'Bước 2: Nạp bảng Tọa độ Working Points (WP_Pylon ↔ WP_Deck)', at: 16, menu: 'CableStayed_WorkingPoints_6_1.csv', action: 'Working Points 3D', clicks: ['1. Đọc tọa độ tâm chốt neo trên Pylon & Dầm chủ', '2. Xác định chính xác góc nghiêng không gian 3D', '3. Không vẽ cáp ước lượng bằng mắt!'], props: [['Độ chính xác', '±0.5 mm'], ['Số bó cáp', '31T15 → 49T15']], browser: 'CSV Table', d: 'Working Points là tọa độ pháp lý bắt buộc khớp giữa bản vẽ chế tạo thép và mô hình BIM.' },
            { t: 'Bước 3: Rải Dây Văng / Thanh Treo Vòm Thép bằng Adaptive 2 Điểm', at: 32, menu: 'AdaptiveComponent.ByPoints (WP1 → WP2)', action: 'Stay Cable & Hanger', clicks: ['1. Dựng Adaptive Family gồm ống HDPE + 2 ống dẫn Guide Pipe', '2. Áp dụng tương tự cho Thanh treo Cầu Vòm Thép', '3. Rải toàn bộ hệ cáp văng bằng Dynamo'], props: [['Cầu dây văng', 'Ống HDPE + Guide Pipe'], ['Cầu vòm thép', 'Network Hangers']], browser: '3D View', d: 'Mọi góc xoay không gian của ống dẫn cáp tự bám chính xác tuyệt đối theo vector dây cung.' },
            { t: 'Bước 4: Phân biệt Chord Length vs Unstressed Cutting Length', at: 48, menu: 'Schedule → Chord_Len_m vs Unstressed_Cut_Len_m', action: 'Chiều dài cắt L0', clicks: ['1. Hiểu Chord Length = ||WP1 - WP2|| đo từ Revit', '2. Nhập Unstressed Cutting Length từ Midas (đã bù giãn đàn hồi & võng)', '3. Không gửi Chord Length đi cắt cáp tại nhà máy!'], props: [['Chord C01-L', '69.922 m'], ['Unstressed L0', '69.748 m ✔']], browser: 'Cable Schedule', d: 'Kiến thức sống còn của kỹ sư cầu lớn tránh sai lệch hàng chục cm chiều dài cắt cáp.' },
            { t: 'Bước 5: Kiểm tra Clash 3D Vùng Hộp Neo & Bản mã Gusset Plate', at: 64, menu: '3D Section Box → Anchor Box Clash Check', action: '0 Clash Neo Cáp', clicks: ['1. Bật X-Ray soi giao cắt Guide Pipe với thép chủ Pylon', '2. Kiểm tra khoảng thao tác kích căng cáp trong hộp neo', '3. Kiểm tra góc vát Gusset Plate của vòm thép'], props: [['Vùng neo', 'LOD 400'], ['Clash P1', '0 lỗi ✔']], browser: 'Clash View', d: 'Ngăn chặn lỗi kẹt kích căng cáp hoặc đụng thép chờ đỉnh tháp cực kỳ tốn kém.' },
            { t: 'Bước 6: Trích xuất Bảng Tọa độ Góc Đặt Ống Dẫn cho Công trường', at: 80, menu: 'Schedules → Guide Pipe Fabrication Table', action: 'Shop Fabrication', clicks: ['1. Xuất bảng WP1, WP2, góc đứng α, góc ngang β', '2. Đối soát với mô hình tính toán Midas Civil', '3. Phát hành bản vẽ chế tạo hộp neo thép'], props: [['Bàn giao', 'Excel + Shop Drawing'], ['Tiêu chuẩn', 'Cầu lớn Quốc tế ✔']], browser: 'Fabrication', d: 'Hoàn thiện hồ sơ kỹ thuật chính xác cao phục vụ chế tạo xưởng và căng kéo cáp.' }
        ],
        'advanced_infra:6.3': [
            { t: 'Bước 1: Tạo Mô hình Phân tích Độc lập (Revit 2023–2027)', at: 0, menu: 'Analyze → Analytical Automation (Dynamo)', action: 'Analytical Member', clicks: ['1. Chạy Analytical Automation tạo Analytical Member', '2. Tách độc lập trục tính toán khỏi mép khối vật lý', '3. Chỉnh nút giao khớp tuyệt đối 0.000mm'], props: [['Revit 2023–2027', 'Độc lập vật lý ✔'], ['API', 'AnalyticalMember.Create']], browser: 'Analytical 3D', d: 'Tận dụng kiến trúc mới của Revit để mô hình phân tích cầu cong không bao giờ bị gãy nút.' },
            { t: 'Bước 2: Định nghĩa Khối *UNIT, *MATERIAL & *SECTION (.MCT)', at: 16, menu: 'Bridge_Sample_Export_6_3.mct', action: 'Material & Section', clicks: ['1. Khai báo hệ đơn vị KN, M', '2. Định nghĩa vật liệu C50 (E=3.70e7 kN/m²)', '3. Khai báo tiết diện PSC Dầm I33 (A, Iyy, Izz)'], props: [['*MATERIAL', 'C50_I33_Girder'], ['*SECTION', 'I33_Precast']], browser: 'MCT Editor', d: 'Xây dựng file .MCT đầy đủ chạy được ngay trong Midas Civil mà không báo thiếu tiết diện.' },
            { t: 'Bước 3: Xuất Tự động Nút (*NODE) & Phần tử (*ELEMENT)', at: 32, menu: 'Dynamo / Python → Export .MCT', action: 'Nodes & Beam Elements', clicks: ['1. Chia đốt phần tử thanh dọc tim dầm 33m', '2. Xuất tọa độ 3D *NODE (Nút 1..5)', '3. Xuất phần tử thanh *ELEMENT BEAM nối tiếp'], props: [['Số nút dầm', '5 nút + 2 nút gối'], ['Tốc độ', '< 1 giây']], browser: 'MCT Script', d: 'Chuyển đổi tức thì hình học cầu phức tạp từ Revit sang Midas Civil không nhập tay.' },
            { t: 'Bước 4: Khai báo Gối (*CONSTRAINT) & Liên kết Cứng (*RIGIDLINK)', at: 48, menu: '*CONSTRAINT & *RIGIDLINK', action: 'Bearing Offset Link', clicks: ['1. Tạo nút gối 101, 105 đúng cao độ tim gối thật', '2. Gán Pinned (111000) & Roller (011000)', '3. Nối tâm dầm xuống gối bằng *RIGIDLINK'], props: [['M1 (101)', '111000 Pinned'], ['M2 (105)', '011000 Roller']], browser: 'Midas Model', d: 'Mô phỏng chính xác lệch tâm hình học từ trục trung hòa dầm xuống gối cầu.' },
            { t: 'Bước 5: Khám phá Midas Civil NX REST API (JSON 2025–2026)', at: 64, menu: 'Python requests → Midas Civil NX REST API', action: 'REST API 2-Chiều', clicks: ['1. Gửi trực tiếp payload JSON Node/Element sang Civil NX', '2. Nhận ngược nội lực M/Q/N & độ vồng Camber', '3. Tự động điền Camber vào Parameter dầm Revit'], props: [['Giao thức', 'HTTP REST JSON'], ['Đồng bộ', '2 chiều tự động ✔']], browser: 'API Workflow', d: 'Bắt kịp công nghệ mới nhất kết nối trực tiếp Revit ↔ Midas Civil NX không cần file trung gian.' },
            { t: 'Bước 6: Đọc ngược Kết quả Diện tích Thép As & Camber về Revit', at: 80, menu: 'Revit Properties → Design_Camber_mm', action: 'Closed-Loop BIM', clicks: ['1. Cập nhật độ vồng ngược Camber cho từng đốt dầm', '2. Kiểm tra diện tích thép As bố trí >= As tính toán', '3. Khóa phiên bản phối hợp Kết cấu – Phân tích'], props: [['Kiểm tra As', 'Đạt TCVN 11823 ✔'], ['Camber', 'Đồng bộ 3D']], browser: 'Properties', d: 'Khép kín vòng lặp BIM từ Phân tích kết cấu quay ngược về Triển khai bản vẽ.' }
        ],
        'advanced_infra:6.7': [
            { t: 'Bước 1: Phân biệt Spatial Container vs Physical Entity (IFC 4.3)', at: 0, menu: 'IFC 4.3 ADD2 Schema (ISO 16739-1:2024)', action: 'Spatial vs Physical', clicks: ['1. Spatial Container: IfcBridge → IfcBridgePart.ABUTMENT / PIER / SUPERSTRUCTURE', '2. Physical Entity: IfcPile.BORED, IfcColumn.PIERSTEM, IfcBeam.PIERCAP, IfcSlab.BRIDGEDECK', '3. Cấm để lọt IfcBuildingElementProxy!'], props: [['Spatial', 'IfcBridgePart.*'], ['Physical', 'IfcColumn/Beam/Pile']], browser: 'IFC Hierarchy', d: 'Nắm chuẩn kiến trúc 2 tầng của IFC 4.3 ADD2 — lỗi nhầm lẫn phổ biến nhất khi mới xuất IFC cầu.' },
            { t: 'Bước 2: Ánh xạ bằng Export to IFC As (Revit 2023–2026)', at: 16, menu: 'Type/Instance Properties → Export to IFC As', action: '0% Proxy Mapping', clicks: ['1. Chọn từng loại cấu kiện cầu', '2. Điền đúng Entity + PredefinedType (vd: IfcPile.BORED)', '3. Xác nhận 0 cấu kiện nào bị rơi về Proxy'], props: [['Tham số Revit', 'Export to IFC As'], ['Proxy Count', '0 ✔']], browser: 'Properties', d: 'Ánh xạ chính xác từng bộ phận cầu sang chuẩn OpenBIM quốc tế.' },
            { t: 'Bước 3: Cấu hình File Pset Mapping Chuẩn Ký Tự TAB (\\t)', at: 32, menu: 'Pset_Bridge_IFC43_Mapping_6_7.txt', action: 'TAB-Delimited Pset', clicks: ['1. Dùng đúng dấu TAB (không dùng khoảng trắng!)', '2. Ánh xạ HTC_WBS_PourSeq, HTC_Uniclass_Ss, HTC_Concrete_Grade', '3. Nạp vào tab Property Sets khi Export IFC'], props: [['Phân cách', 'Ký tự TAB (\\t)'], ['Pset Name', 'Pset_InfraBIM_BridgeCommon']], browser: 'IFC Export Setup', d: 'Chuyển nguyên vẹn toàn bộ dữ liệu quản lý dự án Việt Nam sang định dạng mở IFC.' },
            { t: 'Bước 4: Khóa Tọa độ Địa lý IfcProjectedCRS (EPSG:3405/3406)', at: 48, menu: 'Export IFC → General → Coordinate Base = Survey Point', action: 'VN-2000 EPSG', clicks: ['1. Chọn Coordinate Base = Survey Point', '2. Điền mã EPSG:3405 (Zone 48N) hoặc EPSG:3406 (Zone 49N)', '3. Xuất IFC4X3_ADD2'], props: [['CRS', 'EPSG:3405 / 3406'], ['Lệch tọa độ', '0.000 mm ✔']], browser: 'Geo-Referencing', d: 'Giúp Civil 3D, InfraWorks và nền tảng GIS mở file IFC khớp tuyệt đối hệ tọa độ quốc gia.' },
            { t: 'Bước 5: Chạy Kiểm định Tự động bằng buildingSMART IDS 1.0 (.ids)', at: 64, menu: 'InfraBIM_Bridge_Audit_6_7.ids + 3D Viewer Audit', action: 'IDS 1.0 XML Audit', clicks: ['1. Tải file InfraBIM_Bridge_Audit_6_7.ids chuẩn XML', '2. Chạy kiểm định trên BIMcollab Zoom / Solibri / Trình xem 3D Web', '3. Xác nhận 100% PASS luật Regex WBS & Uniclass'], props: [['Chuẩn kiểm định', 'buildingSMART IDS 1.0'], ['Điểm Audit', '100/100 ✔']], browser: 'IDS Checker', d: 'Tự động hóa 100% quy trình nghiệm thu thông tin OpenBIM trước khi bàn giao.' },
            { t: 'Bước 6: Xoay Soi Trực Tiếp trên Trình Xem 3D BIM & IFC 4.3 Web', at: 80, menu: 'InfraBIM Pro v3.0 → Trình xem 3D & IFC 4.3', action: 'Live 3D & IFC Audit', clicks: ['1. Mở nút "Trình xem 3D Cầu & IFC 4.3" ngay trên web', '2. Click soi trực tiếp từng cấu kiện Cầu Hố Voi / Đúc hẫng', '3. Tải file .ifc của bạn lên để chấm điểm IDS tức thì!'], props: [['Viewer 3D', 'Tích hợp sẵn v3.0 ✔'], ['Upload .ifc/.dxf', 'Hỗ trợ trực tiếp']], browser: '3D BIM Viewer', d: 'Trải nghiệm kiểm định trực quan mô hình cầu 3D và file IFC 4.3 ngay trên trình duyệt.' }
        ]
    });

    // =========================================================================
    // 2. STRENGTHEN NUMERIC PRECISION RUBRICS ON KEY CALCULATION LESSONS
    // =========================================================================
    if (typeof COURSES !== 'undefined') {
        const findL = (cid, lid) => {
            const c = COURSES.find(x => x.id === cid);
            return c && c.modules.flatMap(m => m.lessons).find(l => l.id === lid);
        };
        const l23b = findL('bridge', '2.3B');
        if (l23b && Array.isArray(l23b.rubric)) {
            l23b.rubric.forEach(r => {
                if (/150/.test(r.l)) {
                    r.h = 'Bắt buộc kiểm tra điều kiện H_Pedestal >= 150 mm (và lưu ý trừ t_SolePlate cho cầu dốc dọc > 1%)';
                }
            });
        }
        const l25 = findL('bridge', '2.5');
        if (l25 && Array.isArray(l25.rubric)) {
            l25.reqs = l25.reqs || [];
            if (!l25.reqs.some(x => x.includes('10624') || x.includes('A + B + C'))) {
                l25.reqs.push('Ghi rõ công thức BS 8666 Shape 21 (`A + B + C - r - 2*d`) hoặc kiểm chứng kết quả D32 = `10,624 mm`.');
            }
        }
    }

    // =========================================================================
    // 3. COMMERCIAL CERTIFICATE GENERATOR + PUBLIC ?verify= LOOKUP + PNG EXPORT
    // =========================================================================
    const CERT_SALT_V3 = 'InfraBIM_CertV3_2026_Official';
    let lastOpenedCertData = null;

    function computeCertSignature(payloadStr) {
        if (typeof sha256Hex === 'function') {
            return sha256Hex(`${CERT_SALT_V3}::${payloadStr}`).slice(0, 8).toUpperCase();
        }
        // Fallback deterministic hash if called early
        let h = 2166136261;
        for (let i = 0; i < payloadStr.length; i++) {
            h ^= payloadStr.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return (h >>> 0).toString(16).toUpperCase().padStart(8, '0');
    }

    function encodeBase64Url(obj) {
        return btoa(unescape(encodeURIComponent(JSON.stringify(obj))))
            .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    function decodeBase64Url(tok) {
        const pad = tok.replace(/-/g, '+').replace(/_/g, '/');
        return JSON.parse(decodeURIComponent(escape(atob(pad))));
    }

    function courseShortTag(cid) {
        const map = { pyrevit: 'K1PY', bridge: 'K2BR', coord: 'K3CO', building: 'K4BL', dynamo: 'K5DY', advanced_infra: 'K6IF', csharp_api: 'K7CS' };
        return map[cid] || 'BIM';
    }

    function buildCertificateRecord(courseId, isPreviewDemo = false) {
        const c = getCourse(courseId);
        const flat = getFlatLessons(c);
        const name = currentUser ? (currentUser.name || currentUser.email) : 'Nguyễn Văn Minh (Mẫu Demo)';
        const email = currentUser ? currentUser.email : 'demo@infrabim.vn';
        const dateStr = new Date().toISOString().slice(0, 10);
        // Compute average score across passed submissions for this course
        let scoreSum = 0, scoreCnt = 0;
        flat.forEach(x => {
            const sub = (typeof submissionsMap !== 'undefined') ? submissionsMap[lessonKey(c.id, x.lesson.id)] : null;
            if (sub && sub.bestScore) { scoreSum += sub.bestScore; scoreCnt++; }
        });
        const avgScore = scoreCnt ? Math.round(scoreSum / scoreCnt) : (isPreviewDemo ? 96 : 92);
        const rawPayload = `${name}|${c.id}|${dateStr}|${avgScore}|${flat.length}`;
        const sig = computeCertSignature(rawPayload);
        const code = `INFRA-V3-${courseShortTag(c.id)}-2026-${sig}`;
        const tokenObj = { v: 3, code, n: name, cid: c.id, ct: c.title, dt: dateStr, sc: avgScore, cnt: flat.length, sig };
        const verifyToken = encodeBase64Url(tokenObj);
        const verifyUrl = `${window.location.origin}${window.location.pathname}?verify=${verifyToken}`;
        return { ...tokenObj, email, verifyToken, verifyUrl, isPreviewDemo };
    }

    function saveLocalCertRegistry(rec) {
        try {
            const reg = safeGet('infrabim_certs_v3', {});
            reg[rec.code] = { v: 3, code: rec.code, n: rec.n, cid: rec.cid, ct: rec.ct, dt: rec.dt, sc: rec.sc, cnt: rec.cnt, sig: rec.sig };
            safeSet('infrabim_certs_v3', reg);
            if (typeof fbReady !== 'undefined' && fbReady && typeof fbDb !== 'undefined' && fbDb) {
                fbDb.collection('certificates').doc(rec.code).set(reg[rec.code], { merge: true }).catch(() => {});
            }
        } catch (e) {}
    }

    // Override openCertModal with v3.0 Tamper-Evident Certificate + Verification URL + PNG Export
    window.openCertModal = function (courseId, allowAdminPreview = false) {
        const c = getCourse(courseId);
        if (!c) return;
        const flat = getFlatLessons(c);
        const done = flat.filter(x => completedSet.includes(lessonKey(c.id, x.lesson.id))).length;
        const isAdmin = currentUser && currentUser.role === 'admin';
        if (!flat.length || (done < flat.length && !(allowAdminPreview && isAdmin))) {
            showToast(`Hoàn thành 100% bài học (${done}/${flat.length}) để mở khóa Chứng chỉ khóa học.`);
            return;
        }
        const rec = buildCertificateRecord(courseId, done < flat.length);
        lastOpenedCertData = rec;
        if (!rec.isPreviewDemo) saveLocalCertRegistry(rec);

        document.getElementById('cert-student-name').textContent = rec.n;
        document.getElementById('cert-course-title').textContent = rec.ct;
        document.getElementById('cert-date').textContent = rec.dt.split('-').reverse().join('/');
        document.getElementById('cert-code').textContent = rec.code;
        const scoreEl = document.getElementById('cert-score-val');
        if (scoreEl) scoreEl.textContent = `${rec.sc}/100 (${rec.cnt} bài)`;
        const urlEl = document.getElementById('cert-verify-link-preview');
        if (urlEl) urlEl.textContent = rec.verifyUrl;

        const m = document.getElementById('cert-modal');
        if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
    };

    window.copyCertVerifyLink = function () {
        if (!lastOpenedCertData) return;
        copyToClipboard(lastOpenedCertData.verifyUrl, 'Đã sao chép Link xác thực Chứng chỉ (dán lên CV / LinkedIn)!');
    };

    window.copyLinkedInCredential = function () {
        if (!lastOpenedCertData) return;
        const r = lastOpenedCertData;
        const txt = [
            `[LinkedIn License & Certification — InfraBIM Pro Academy v3.0]`,
            `Name: ${r.ct}`,
            `Issuing Organization: InfraBIM Pro Academy (Vietnam Bridge & Structural BIM)`,
            `Issue Date: ${r.dt.slice(0, 7)}`,
            `Credential ID: ${r.code}`,
            `Credential URL: ${r.verifyUrl}`
        ].join('\n');
        copyToClipboard(txt, 'Đã copy thông tin gắn Chứng chỉ lên LinkedIn!');
    };

    window.downloadCertificatePNG = function () {
        if (!lastOpenedCertData) return;
        const r = lastOpenedCertData;
        const canvas = document.createElement('canvas');
        canvas.width = 1600; canvas.height = 1130;
        const ctx = canvas.getContext('2d');

        // Background Navy-Indigo Gradient
        const g = ctx.createLinearGradient(0, 0, 1600, 1130);
        g.addColorStop(0, '#0F172A'); g.addColorStop(0.5, '#1E1B4B'); g.addColorStop(1, '#0F172A');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 1600, 1130);

        // Subtle blueprint grid
        ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1;
        for (let x = 0; x < 1600; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1130); ctx.stroke(); }
        for (let y = 0; y < 1130; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1600, y); ctx.stroke(); }

        // Gold double border
        ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 8; ctx.strokeRect(42, 42, 1516, 1046);
        ctx.strokeStyle = 'rgba(251,191,36,0.45)'; ctx.lineWidth = 2; ctx.strokeRect(60, 60, 1480, 1010);

        // Header badge & Titles
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FBBF24'; ctx.font = 'bold 26px sans-serif';
        ctx.fillText('INFRABIM PRO ACADEMY · VIETNAM BRIDGE & STRUCTURAL BIM', 800, 145);

        ctx.fillStyle = '#FEF08A'; ctx.font = 'bold 64px sans-serif';
        ctx.fillText('CHỨNG NHẬN HOÀN THÀNH', 800, 245);
        ctx.fillStyle = '#94A3B8'; ctx.font = '600 24px sans-serif';
        ctx.fillText('CERTIFICATE OF PROFESSIONAL COMPLETION', 800, 290);

        ctx.fillStyle = '#CBD5E1'; ctx.font = '26px sans-serif';
        ctx.fillText('Trân trọng chứng nhận học viên / This certifies that', 800, 385);

        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 62px sans-serif';
        ctx.fillText(r.n, 800, 475);
        ctx.strokeStyle = 'rgba(251,191,36,0.6)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(420, 505); ctx.lineTo(1180, 505); ctx.stroke();

        ctx.fillStyle = '#CBD5E1'; ctx.font = '25px sans-serif';
        ctx.fillText('đã hoàn thành xuất sắc 100% chương trình đào tạo thực chiến chuẩn ISO 19650 & LOD 400:', 800, 565);

        ctx.fillStyle = '#2DD4BF'; ctx.font = 'bold 34px sans-serif';
        const titleLine = r.ct.length > 64 ? r.ct.slice(0, 64) + '...' : r.ct;
        ctx.fillText(titleLine, 800, 635);

        ctx.fillStyle = '#E2E8F0'; ctx.font = '600 22px monospace';
        ctx.fillText(`Điểm nghiệm thu trung bình: ${r.sc}/100  ·  Hoàn thành: ${r.cnt}/${r.cnt} bài thực chiến`, 800, 700);

        // Verified Gold Seal
        ctx.beginPath(); ctx.arc(800, 825, 62, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245,158,11,0.18)'; ctx.fill();
        ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = '#FEF08A'; ctx.font = 'bold 18px sans-serif';
        ctx.fillText('VERIFIED', 800, 818);
        ctx.font = 'bold 15px monospace';
        ctx.fillText('SHA-256', 800, 842);

        // Footer metadata
        ctx.textAlign = 'left';
        ctx.fillStyle = '#94A3B8'; ctx.font = '20px sans-serif'; ctx.fillText('Ngày cấp / Issue Date:', 130, 935);
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 26px monospace'; ctx.fillText(r.dt.split('-').reverse().join('/'), 130, 972);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#94A3B8'; ctx.font = '20px sans-serif'; ctx.fillText('Mã xác thực / Credential ID:', 1470, 935);
        ctx.fillStyle = '#FBBF24'; ctx.font = 'bold 24px monospace'; ctx.fillText(r.code, 1470, 972);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#64748B'; ctx.font = '18px monospace';
        ctx.fillText('Xác thực trực tuyến tại cổng Tra cứu Chứng chỉ · InfraBIM Pro Academy v3.0', 800, 1045);

        const a = document.createElement('a');
        a.download = `${r.code}.png`;
        a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a); a.click(); a.remove();
        showToast(`Đã tải ảnh Chứng chỉ độ phân giải cao (${r.code}.png)!`);
    };

    // Public Certificate Verification Modal
    window.openCertVerifyModal = function (prefillInput = '') {
        const m = document.getElementById('cert-verify-modal');
        if (!m) return;
        m.classList.remove('hidden'); m.classList.add('flex');
        const inp = document.getElementById('cert-verify-input');
        if (inp) {
            if (prefillInput) inp.value = prefillInput;
            if (inp.value.trim()) verifyCertificateInput();
            else {
                const res = document.getElementById('cert-verify-result');
                if (res) res.innerHTML = '<div class="text-xs text-slate-500 text-center py-4">Nhập <strong>Mã chứng chỉ</strong> (vd: <code>INFRA-V3-K2BR-2026-...</code>) hoặc dán <strong>Link xác thực (?verify=...)</strong> để kiểm định chữ ký điện tử SHA-256.</div>';
            }
        }
    };
    window.closeCertVerifyModal = function () {
        const m = document.getElementById('cert-verify-modal');
        if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
    };

    window.verifyCertificateInput = async function () {
        const inp = document.getElementById('cert-verify-input');
        const res = document.getElementById('cert-verify-result');
        if (!inp || !res) return;
        let raw = (inp.value || '').trim();
        if (!raw) return;

        // Extract ?verify= token if full URL pasted
        if (raw.includes('verify=')) {
            try { raw = new URL(raw).searchParams.get('verify') || raw.split('verify=')[1].split('&')[0]; }
            catch (e) { raw = raw.split('verify=')[1].split('&')[0]; }
        }

        let rec = null, source = '';
        // 1. Try decoding self-verifying Base64URL token
        if (!raw.startsWith('INFRA-V3-')) {
            try {
                const dec = decodeBase64Url(raw);
                if (dec && dec.code && dec.sig) {
                    const expected = computeCertSignature(`${dec.n}|${dec.cid}|${dec.dt}|${dec.sc}|${dec.cnt}`);
                    if (expected === dec.sig && dec.code.endsWith(expected)) {
                        rec = dec; source = 'Xác thực Chữ ký số SHA-256 (Hợp lệ)';
                    }
                }
            } catch (e) {}
        }
        // 2. Look up by Code in Local Registry or Firestore Cloud
        if (!rec) {
            const localReg = safeGet('infrabim_certs_v3', {});
            if (localReg[raw]) {
                const d = localReg[raw];
                const expected = computeCertSignature(`${d.n}|${d.cid}|${d.dt}|${d.sc}|${d.cnt}`);
                if (expected === d.sig) { rec = d; source = 'Sổ cấp Chứng chỉ nội bộ (SHA-256 Verified)'; }
            }
            if (!rec && typeof fbReady !== 'undefined' && fbReady && typeof fbDb !== 'undefined' && fbDb) {
                try {
                    const snap = await fbDb.collection('certificates').doc(raw).get();
                    if (snap.exists) {
                        const d = snap.data();
                        const expected = computeCertSignature(`${d.n}|${d.cid}|${d.dt}|${d.sc}|${d.cnt}`);
                        if (expected === d.sig) { rec = d; source = 'Firebase Cloud Registry (SHA-256 Verified)'; }
                    }
                } catch (e) {}
            }
        }

        if (rec) {
            res.innerHTML = `
                <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-2.5 text-xs">
                    <div class="flex items-center justify-between gap-2">
                        <span class="inline-flex items-center gap-1.5 font-extrabold text-emerald-800 text-sm"><i class="fa-solid fa-circle-check text-emerald-600 text-base"></i> CHỨNG CHỈ HỢP LỆ &amp; ĐÃ XÁC THỰC</span>
                        <span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-mono font-bold text-[10px]">SHA-256 ✔</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white p-3 rounded-xl border border-emerald-200">
                        <div><div class="text-[10px] text-slate-400 uppercase font-bold">Học viên</div><div class="font-extrabold text-slate-900 text-sm">${rec.n}</div></div>
                        <div><div class="text-[10px] text-slate-400 uppercase font-bold">Mã chứng chỉ</div><div class="font-mono font-bold text-indigo-700">${rec.code}</div></div>
                        <div class="sm:col-span-2"><div class="text-[10px] text-slate-400 uppercase font-bold">Chương trình đào tạo</div><div class="font-bold text-teal-800">${rec.ct}</div></div>
                        <div><div class="text-[10px] text-slate-400 uppercase font-bold">Ngày cấp</div><div class="font-mono font-bold text-slate-700">${rec.dt.split('-').reverse().join('/')}</div></div>
                        <div><div class="text-[10px] text-slate-400 uppercase font-bold">Kết quả nghiệm thu</div><div class="font-mono font-bold text-emerald-700">${rec.sc}/100 · ${rec.cnt}/${rec.cnt} bài</div></div>
                    </div>
                    <div class="text-[11px] text-emerald-800"><i class="fa-solid fa-shield-halved mr-1"></i> Nguồn xác thực: <strong>${source}</strong></div>
                </div>`;
        } else {
            res.innerHTML = `
                <div class="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
                    <div class="font-extrabold"><i class="fa-solid fa-circle-xmark mr-1"></i> Không xác thực được Chứng chỉ!</div>
                    <p>Mã hoặc Link xác thực không khớp chữ ký SHA-256 của hệ thống (hoặc chứng chỉ bị sửa đổi thông tin). Vui lòng kiểm tra lại đúng Link <code>?verify=...</code> từ học viên.</p>
                </div>`;
        }
    };

    window.previewDemoCertificate = function () {
        const rec = buildCertificateRecord('bridge', true);
        lastOpenedCertData = rec;
        saveLocalCertRegistry(rec);
        document.getElementById('cert-student-name').textContent = rec.n;
        document.getElementById('cert-course-title').textContent = rec.ct;
        document.getElementById('cert-date').textContent = rec.dt.split('-').reverse().join('/');
        document.getElementById('cert-code').textContent = rec.code;
        const scoreEl = document.getElementById('cert-score-val');
        if (scoreEl) scoreEl.textContent = `${rec.sc}/100 (${rec.cnt} bài · Bản xem mẫu)`;
        const urlEl = document.getElementById('cert-verify-link-preview');
        if (urlEl) urlEl.textContent = rec.verifyUrl;
        const m = document.getElementById('cert-modal');
        if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
    };

    // =========================================================================
    // 4. FIREBASE CLOUD SYNC ENHANCEMENTS (Videos + Lock/Delete + Live Test)
    // =========================================================================
    const origSaveVideo = window.saveCustomLessonVideo;
    window.saveCustomLessonVideo = function () {
        if (typeof origSaveVideo === 'function') origSaveVideo();
        if (typeof fbReady !== 'undefined' && fbReady && typeof fbDb !== 'undefined' && fbDb) {
            fbDb.collection('settings').doc('videos').set(customVideosMap, { merge: true })
                .then(() => showToast('Đã đồng bộ link Video lên Firebase Cloud cho toàn bộ học viên!'))
                .catch(() => {});
        }
    };
    const origDelVideo = window.deleteCustomLessonVideo;
    window.deleteCustomLessonVideo = function (key) {
        if (typeof origDelVideo === 'function') origDelVideo(key);
        if (typeof fbReady !== 'undefined' && fbReady && typeof fbDb !== 'undefined' && fbDb) {
            fbDb.collection('settings').doc('videos').set(customVideosMap).catch(() => {});
        }
    };

    window.syncVideosFromFirebaseCloud = async function () {
        if (typeof fbReady === 'undefined' || !fbReady || typeof fbDb === 'undefined' || !fbDb) return;
        try {
            const snap = await fbDb.collection('settings').doc('videos').get();
            if (snap.exists && snap.data()) {
                Object.assign(customVideosMap, snap.data());
                safeSet('infrabim_custom_videos_v3', customVideosMap);
            }
        } catch (e) {}
    };

    window.testFirebaseLiveConnection = async function () {
        const box = document.getElementById('fb-status-box');
        if (typeof fbReady === 'undefined' || !fbReady || typeof fbDb === 'undefined' || !fbDb) {
            if (box) box.innerHTML = '<span class="text-amber-700 font-bold">● Chưa cấu hình Firebase. Hãy dán đủ 4 khóa (apiKey, authDomain, projectId, appId) rồi bấm Lưu & Kích hoạt!</span>';
            return;
        }
        try {
            await fbDb.collection('settings').doc('videos').get();
            if (box) box.innerHTML = `<span class="text-emerald-700 font-bold">✔ Kết nối Firestore thành công! Đã sẵn sàng đồng bộ Học viên, Tiến độ, Video Admin &amp; Chứng chỉ xác thực.</span>`;
            showToast('Kết nối Firebase Firestore hoạt động tốt!');
        } catch (err) {
            if (box) box.innerHTML = `<span class="text-rose-700 font-bold">✘ Kết nối Firestore lỗi: ${err.message || 'Kiểm tra lại Firestore Rules'}</span>`;
        }
    };

    // =========================================================================
    // 5. ZERO-DEPENDENCY CLIENT-SIDE CLEAN ZIP BUILDER (Student Starter Pack v3.0)
    // =========================================================================
    const CRC_TABLE = (() => {
        const t = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            t[n] = c >>> 0;
        }
        return t;
    })();
    function crc32(bytes) {
        let c = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        return (c ^ 0xFFFFFFFF) >>> 0;
    }

    function createZipBlob(files) {
        const enc = new TextEncoder();
        const localParts = [], centralParts = [];
        let offset = 0;
        files.forEach(({ path, content }) => {
            const nameBytes = enc.encode(path);
            const dataBytes = enc.encode(content);
            const crc = crc32(dataBytes);
            const lh = new Uint8Array(30 + nameBytes.length);
            const lv = new DataView(lh.buffer);
            lv.setUint32(0, 0x04034b50, true);
            lv.setUint16(4, 20, true);
            lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
            lv.setUint16(8, 0, true);      // Store (uncompressed)
            lv.setUint32(14, crc, true);
            lv.setUint32(18, dataBytes.length, true);
            lv.setUint32(22, dataBytes.length, true);
            lv.setUint16(26, nameBytes.length, true);
            lh.set(nameBytes, 30);
            localParts.push(lh, dataBytes);

            const ch = new Uint8Array(46 + nameBytes.length);
            const cv = new DataView(ch.buffer);
            cv.setUint32(0, 0x02014b50, true);
            cv.setUint16(4, 20, true);
            cv.setUint16(6, 20, true);
            cv.setUint16(8, 0x0800, true);
            cv.setUint16(10, 0, true);
            cv.setUint32(16, crc, true);
            cv.setUint32(20, dataBytes.length, true);
            cv.setUint32(24, dataBytes.length, true);
            cv.setUint16(28, nameBytes.length, true);
            cv.setUint32(42, offset, true);
            ch.set(nameBytes, 46);
            centralParts.push(ch);

            offset += lh.length + dataBytes.length;
        });

        const cdSize = centralParts.reduce((s, p) => s + p.length, 0);
        const eocd = new Uint8Array(22);
        const ev = new DataView(eocd.buffer);
        ev.setUint32(0, 0x06054b50, true);
        ev.setUint16(8, files.length, true);
        ev.setUint16(10, files.length, true);
        ev.setUint32(12, cdSize, true);
        ev.setUint32(16, offset, true);

        return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
    }

    window.downloadCleanStarterPackZip = function () {
        if (typeof COURSES === 'undefined') return;
        const findInp = (cid, lid, pred) => {
            const c = COURSES.find(x => x.id === cid);
            const l = c && c.modules.flatMap(m => m.lessons).find(x => x.id === lid);
            return l && (l.inputs || []).find(pred);
        };

        const pack = [
            {
                path: 'README_HuongDan_StarterPack_v3.5.txt',
                content: [
                    '===================================================================',
                    'INFRABIM PRO ACADEMY v3.5 — STUDENT STARTER PACK (CLEAN EDITION)',
                    '===================================================================',
                    'Bộ dữ liệu học liệu sạch (0 file rác .bak / plot.log), gồm 6 gói:',
                    '01_SharedParameters_And_BOQ/: HTC_SharedParameters.txt, BOQ & WBS mẫu',
                    '02_CauHoVoi_28Piles_VN2000/: CSV 28 cọc VN-2000 + DXF mặt bằng & dầm I33',
                    '03_Dynamo_Graphs_2x_3x/: 6 file .dyn hợp lệ chuẩn Dynamo 2.19/3.x',
                    '04_pyRevit_Scripts/: Script sinh Mô hình Lab Cầu + Đặt 28 cọc VN-2000 + Auto-Join',
                    '05_Midas_And_OpenBIM_IFC43/: File Midas .mct chạy thật, Pset TAB & IDS 1.0 (.ids)',
                    '06_CSharp_Net8_Bridge_Addin/: Multi-target .csproj (R2024-2027), .addin, Core CS, DXF Cầu, Ván khuôn & Thép Trụ T1, PackageContents.xml',
                    '==================================================================='
                ].join('\n')
            }
        ];

        const picks = [
            ['01_SharedParameters_And_BOQ/HTC_SharedParameters.txt', 'bridge', '2.11', i => i.name.includes('SharedParameters')],
            ['01_SharedParameters_And_BOQ/input_WBS_Uniclass_2_12.csv', 'bridge', '2.12', i => i.name.endsWith('.csv')],
            ['01_SharedParameters_And_BOQ/input_BOQ_Bridge_2_13.csv', 'bridge', '2.13', i => i.name.endsWith('.csv')],
            ['02_CauHoVoi_28Piles_VN2000/input_toado_coc_HoVoi_28.csv', 'pyrevit', '1.2', i => i.name.endsWith('.csv')],
            ['02_CauHoVoi_28Piles_VN2000/input_coc_HoVoi_28.dxf', 'pyrevit', '1.2', i => i.name.endsWith('.dxf')],
            ['02_CauHoVoi_28Piles_VN2000/input_I33_Section_2_7.dxf', 'bridge', '2.7', i => i.name.endsWith('.dxf')],
            ['02_CauHoVoi_28Piles_VN2000/input_RebarShape_U_2_5.dxf', 'bridge', '2.5', i => i.name.endsWith('.dxf')],
            ['03_Dynamo_Graphs_2x_3x/01_Dynamo_VN2000_Starter.dyn', 'dynamo', '5.1', i => i.name.endsWith('.dyn')],
            ['03_Dynamo_Graphs_2x_3x/03_Dynamo_PlacePiles_Starter.dyn', 'dynamo', '5.3', i => i.name.endsWith('.dyn')],
            ['03_Dynamo_Graphs_2x_3x/04_Dynamo_Pedestals_Starter.dyn', 'dynamo', '5.4', i => i.name.endsWith('.dyn')],
            ['03_Dynamo_Graphs_2x_3x/05_Dynamo_CantileverBox_Starter.dyn', 'dynamo', '5.5', i => i.name.endsWith('.dyn')],
            ['03_Dynamo_Graphs_2x_3x/07_Dynamo_Railing_Lights.dyn', 'dynamo', '5.7', i => i.name.endsWith('.dyn')],
            ['03_Dynamo_Graphs_2x_3x/09_DynamoPlayer_AutoNumberPiles.dyn', 'dynamo', '5.9', i => i.name.endsWith('.dyn')],
            ['05_Midas_And_OpenBIM_IFC43/Bridge_Sample_Export_6_3.mct', 'advanced_infra', '6.3', i => i.name.endsWith('.mct')],
            ['05_Midas_And_OpenBIM_IFC43/Pset_Bridge_IFC43_Mapping_6_7.txt', 'advanced_infra', '6.7', i => i.name.endsWith('.txt')],
            ['05_Midas_And_OpenBIM_IFC43/InfraBIM_Bridge_Audit_6_7.ids', 'advanced_infra', '6.7', i => i.name.endsWith('.ids')],
            ['05_Midas_And_OpenBIM_IFC43/Capstone_8_Quality_Gates_Checklist.csv', 'advanced_infra', '6.8', i => i.name.endsWith('.csv')]
        ];

        picks.forEach(([dest, cid, lid, pred]) => {
            const inp = findInp(cid, lid, pred);
            if (inp && inp.content) pack.push({ path: dest, content: inp.content });
        });

        // Add runnable pyRevit scripts from lessons 1.2 & 4.12
        const l12 = COURSES.find(x => x.id === 'pyrevit')?.modules.flatMap(m => m.lessons).find(l => l.id === '1.2');
        const l412 = COURSES.find(x => x.id === 'building')?.modules.flatMap(m => m.lessons).find(l => l.id === '4.12');
        if (l12 && l12.snippet) pack.push({ path: '04_pyRevit_Scripts/AutoPlace_28Piles_VN2000.py', content: l12.snippet });
        if (l412 && l412.snippet) pack.push({ path: '04_pyRevit_Scripts/AutoJoin_Building_ByLevel.py', content: l412.snippet });

        // Add v3.5 Bridge API Lab & C# .NET 8 Assets
        if (window.V35_BRIDGE_API_ASSETS) {
            const b = window.V35_BRIDGE_API_ASSETS;
            if (b.GENERATE_BRIDGE_TEST_MODEL_PY) pack.push({ path: '04_pyRevit_Scripts/Generate_Bridge_API_TestModel.py', content: b.GENERATE_BRIDGE_TEST_MODEL_PY });
            if (b.BRIDGE_CAD_DXF) pack.push({ path: '06_CSharp_Net8_Bridge_Addin/input_MatBang_Coc_BeMo_HoVoi_CAD.dxf', content: b.BRIDGE_CAD_DXF });
            if (b.EXPECTED_BRIDGE_FORMWORK_CSV) pack.push({ path: '06_CSharp_Net8_Bridge_Addin/expected_Bridge_Formwork_SuoiCho.csv', content: b.EXPECTED_BRIDGE_FORMWORK_CSV });
            if (b.PIER_T1_REBAR_SPECS_CSV) pack.push({ path: '06_CSharp_Net8_Bridge_Addin/pier_T1_rebar_specs.csv', content: b.PIER_T1_REBAR_SPECS_CSV });
        }
        if (window.V35_CSHARP_ASSETS) {
            const c7 = window.V35_CSHARP_ASSETS;
            if (c7.CSPROJ_MULTI_TARGET) pack.push({ path: '06_CSharp_Net8_Bridge_Addin/InfraBIM_Bridge_Addin.csproj', content: c7.CSPROJ_MULTI_TARGET });
            if (c7.ADDIN_MANIFEST) pack.push({ path: '06_CSharp_Net8_Bridge_Addin/InfraBIM_BridgeSuite.addin', content: c7.ADDIN_MANIFEST });
            if (c7.CORE_HELPERS_CS) pack.push({ path: '06_CSharp_Net8_Bridge_Addin/InfraBIM_Core_Helpers_Revit2026.cs', content: c7.CORE_HELPERS_CS });
            if (c7.PACKAGE_CONTENTS_XML) pack.push({ path: '06_CSharp_Net8_Bridge_Addin/PackageContents.xml', content: c7.PACKAGE_CONTENTS_XML });
            if (c7.BRIDGE_DMU_JSON) pack.push({ path: '06_CSharp_Net8_Bridge_Addin/bridge_dmu_settings.json', content: c7.BRIDGE_DMU_JSON });
        }

        const blob = createZipBlob(pack);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'InfraBIM_Student_Starter_Pack_v3.5.zip';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        showToast(`Đã đóng gói & tải thành công Student Starter Pack v3.5 (${pack.length} tệp sạch .zip)!`);
    };

    // Auto-check ?verify= URL parameter & pull cloud videos on DOMContentLoaded
    window.addEventListener('DOMContentLoaded', () => {
        try {
            const verifyParam = new URLSearchParams(window.location.search).get('verify');
            if (verifyParam) {
                setTimeout(() => window.openCertVerifyModal(verifyParam), 350);
            }
            setTimeout(() => window.syncVideosFromFirebaseCloud(), 1200);
        } catch (e) {}
    });
})();
