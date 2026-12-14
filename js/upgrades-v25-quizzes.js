// InfraBIM Pro Academy v2.5 — 66 Bespoke Engineering Quizzes (Eliminating 100% Template Clones)
// + Deterministic A/B/C/D Answer Balancer across All 228 Quizzes (Step 4)
(function applyV25QuizUpgrades() {
    if (typeof COURSES === 'undefined') return;

    function findLesson(courseId, lessonId) {
        const c = COURSES.find(x => x.id === courseId);
        if (!c) return null;
        for (const m of c.modules) {
            const l = m.lessons.find(x => x.id === lessonId);
            if (l) return l;
        }
        return null;
    }

    // 66 bespoke Q2 & Q3 questions for the 33 lessons across K1 (12), K3 (12), K4 (9)
    const BESPOKE_QUIZZES_V25 = {
        // ==================== K1: pyRevit (12 lessons x 2 = 24 Qs) ====================
        'pyrevit:1.1': [
            {
                q: 'Trong Revit API, gọi tf = doc.ActiveProjectLocation.GetTotalTransform(). Để chuyển tọa độ 1 điểm cọc từ hệ VN-2000 (Shared) vào hệ tọa độ nội bộ Revit (Internal Origin), câu lệnh nào ĐÚNG?',
                opts: ['internal_pt = tf.OfPoint(shared_pt)', 'internal_pt = tf.Inverse.OfPoint(shared_pt)', 'internal_pt = tf.OfVector(shared_pt)', 'internal_pt = shared_pt.Normalize()'],
                ans: 0,
                exp: 'GetTotalTransform() ánh xạ Shared (VN-2000) → Internal Origin; do đó đặt cọc vào Revit dùng tf.OfPoint(shared_pt), còn xuất tọa độ ra VN-2000 dùng tf.Inverse.OfPoint(internal_pt).'
            },
            {
                q: 'Khi nạp tọa độ trắc đạc VN-2000 (X = Bắc, Y = Đông) vào hàm DB.XYZ(x, y, z) của Revit API, thứ tự đối số nào chính xác để công trình không bị xoay gương 90°?',
                opts: ['DB.XYZ(north_X_ft, east_Y_ft, elev_Z_ft)', 'DB.XYZ(east_Y_ft, north_X_ft, elev_Z_ft)', 'DB.XYZ(elev_Z_ft, east_Y_ft, north_X_ft)', 'DB.XYZ(north_X_ft, elev_Z_ft, east_Y_ft)'],
                ans: 1,
                exp: 'Trong Revit, trục +X hướng Đông (East) và trục +Y hướng Bắc (North) — ngược với ký hiệu trắc đạc VN-2000 (X=Bắc, Y=Đông).'
            }
        ],
        'pyrevit:1.2': [
            {
                q: 'Nếu quên gọi if not sym.IsActive: sym.Activate() trước khi chạy doc.Create.NewFamilyInstance() đặt 28 cọc từ CSV, điều gì sẽ xảy ra?',
                opts: ['Revit tự động kích hoạt FamilySymbol', 'Revit ném lỗi FamilySymbol is not active và dừng script (nếu chưa từng đặt cọc loại này trong dự án)', 'Cọc bị đặt ngược lên trời', 'File CSV bị xóa'],
                ans: 1,
                exp: 'Mọi FamilySymbol chưa được sử dụng trong Project đều ở trạng thái chưa nạp hình học (IsActive = False); bắt buộc gọi sym.Activate() trong Transaction.'
            },
            {
                q: 'Vì sao khi đọc file CSV tọa độ cọc xuất từ Excel tiếng Việt bằng Python, ta nên mở file với encoding="utf-8-sig"?',
                opts: ['Để nén dung lượng file', 'Để tự động loại bỏ ký tự BOM (\\ufeff) ở đầu file tránh lỗi KeyError khi truy cập tên cột đầu tiên bằng csv.DictReader', 'Để tự động đổi mét sang feet', 'Để chuyển CSV thành Excel .xlsx'],
                ans: 1,
                exp: 'Excel lưu UTF-8 CSV kèm 3 byte BOM (\\ufeff); nếu đọc bằng utf-8 thường, tên cột đầu tiên sẽ bị dính ký tự ẩn gây KeyError.'
            }
        ],
        'pyrevit:1.3': [
            {
                q: 'Cho vector tiếp tuyến tim cầu đã chuẩn hóa T (nằm ngang trên mặt bằng XY). Phép toán nào tạo ra vector pháp tuyến ngang cầu N vuông góc với T?',
                opts: ['T.DotProduct(DB.XYZ.BasisZ)', 'DB.XYZ.BasisZ.CrossProduct(T).Normalize()', 'T.Add(DB.XYZ.BasisZ)', 'T.Multiply(90)'],
                ans: 1,
                exp: 'Tích có hướng (CrossProduct) giữa trục đứng BasisZ và tiếp tuyến T tạo ra vector ngang cầu N vuông góc cả hai.'
            },
            {
                q: 'Khi chỉ cần xoay hướng tiếp tuyến cầu từ Shared Coordinates sang Internal Origin mà KHÔNG cộng dịch chuyển gốc (Origin), phương thức nào của Transform phải dùng?',
                opts: ['tf.OfPoint(vec)', 'tf.OfVector(vec)', 'tf.ScaleBasis(1.0)', 'tf.Origin'],
                ans: 1,
                exp: 'OfVector() chỉ áp dụng ma trận xoay (Rotation) mà không cộng vector tịnh tiến (Translation) như OfPoint().'
            }
        ],
        'pyrevit:1.4': [
            {
                q: 'Phương thức curve.ComputeDerivatives(t, True) trong Revit API yêu cầu tham số t thuộc khoảng giá trị nào?',
                opts: ['Chiều dài thực tế tính bằng milimet', 'Tham số chuẩn hóa (Normalized Parameter) từ 0.0 (đầu đường cong) đến 1.0 (cuối đường cong)', 'Góc độ từ 0° đến 360°', 'Số thứ tự của trụ cầu'],
                ans: 1,
                exp: 'Đối số thứ hai = True bật chế độ Normalized, giúp t ∈ [0.0, 1.0] bất kể chiều dài đường cong dài hay ngắn.'
            },
            {
                q: 'Khi đặt trụ cầu thẳng đứng theo phương trọng lực dọc đường cong 3D có dốc dọc 3%, cần xử lý vector tiếp tuyến tangent = deriv.BasisX như thế nào trước khi tính góc xoay mặt bằng?',
                opts: ['Giữ nguyên cả thành phần Z để xoay nghiêng trụ', 'Chiếu phẳng xuống mặt bằng XY: DB.XYZ(tangent.X, tangent.Y, 0).Normalize() rồi tính math.atan2(Y, X)', 'Đặt tangent.X = 0', 'Nhân tangent với 0.3048'],
                ans: 1,
                exp: 'Trụ cầu luôn dựng thẳng đứng theo trọng lực nên góc xoay mặt bằng chỉ tính từ hình chiếu XY của vector tiếp tuyến.'
            }
        ],
        'pyrevit:1.5': [
            {
                q: 'Sau khi tạo 1 thực thể Adaptive Component bằng CreateAdaptiveComponentInstance(), làm sao di chuyển chính xác Điểm thích nghi số 2 tới tọa độ target_xyz?',
                opts: ['Gán trực tiếp ref_pt.Position = target_xyz', 'Lấy ReferencePoint từ GetInstancePlacementPointElementRefIds(), tính delta = target_xyz - ref_pt.Position rồi gọi ElementTransformUtils.MoveElement()', 'Xóa điểm số 2 và vẽ điểm mới', 'Dùng lệnh MirrorElement'],
                ans: 1,
                exp: 'Thuộc tính Position của ReferencePoint chỉ đọc; phải dùng ElementTransformUtils.MoveElement(doc, pt_id, delta) để kéo khít điểm Adaptive.'
            },
            {
                q: 'Sau khi cập nhật đồng loạt H_Start, H_End, Tilt_Start cho đốt dầm hộp Adaptive và cần đọc ngay thể tích bê tông mới tính toán trong cùng Transaction, bạn phải gọi lệnh gì?',
                opts: ['doc.Save()', 'doc.Regenerate()', 'doc.Close()', 'sym.Activate()'],
                ans: 1,
                exp: 'doc.Regenerate() buộc Revit tính toán lại hình học 3D của đốt dầm hộp trước khi truy vấn Parameter Volume mới.'
            }
        ],
        'pyrevit:1.6': [
            {
                q: 'Khi chuyển script pyRevit tạo Rebar.CreateFreeForm() từ IronPython 2.7 sang CPython 3 (#! python3 trên Revit 2025–2027 .NET 8), điểm khác biệt cú pháp quan trọng nhất là gì?',
                opts: ['Không khác gì nhau', 'CPython 3 không dùng clr.Reference cho tham số out mà trả về tuple (rebar, err) và truy cập hình học bằng elem.Geometry[opt] thay vì elem.get_Geometry(opt)', 'CPython 3 không chạy được trên Revit 2025+', 'CPython 3 không cần Transaction'],
                ans: 1,
                exp: 'Python.NET trong CPython 3 xử lý out-parameter thành giá trị trả về dạng tuple và truy cập indexed property bằng dấu ngoặc vuông [...].'
            },
            {
                q: 'Để phát hiện chính xác va chạm giữa 1 thanh thép D32 và 1 ống gen cáp PT bằng Solid Boolean trong Revit API, điều kiện nào xác nhận có giao cắt thực sự?',
                opts: ['BooleanOperationsUtils.ExecuteBooleanOperation(s1, s2, Intersect) trả về Solid có Volume > 1e-6', 'Hai đối tượng nằm trên cùng 1 Level', 'BoundingBox của hai đối tượng trùng màu', 'Tên Family giống nhau'],
                ans: 0,
                exp: 'Phép giao Solid (Intersect) kiểm tra chính xác hình học 3D thật (không báo giả như BoundingBox); nếu Volume > 1e-6 ft³ tức là có va chạm thật.'
            }
        ],
        'pyrevit:1.7': [
            {
                q: 'Vì sao trước khi gán Transform cho BoundingBoxXYZ của ViewSection.CreateSection() trên cầu có dốc dọc, ta BẮT BUỘC chiếu phẳng BasisX xuống mặt bằng XY (Z = 0)?',
                opts: ['Cho mặt cắt ngắn lại', 'Vì BasisY = XYZ.BasisZ (thẳng đứng); nếu BasisX còn thành phần Z thì 2 trục không vuông góc tuyệt đối và API sẽ ném lỗi Transform is not orthogonal', 'Vì Revit không hỗ trợ tọa độ Z âm', 'Để xoay bản vẽ nằm ngang'],
                ans: 1,
                exp: 'Hệ trục Transform của ViewSection bắt buộc trực chuẩn (orthonormal: BasisX ⟂ BasisY ⟂ BasisZ).'
            },
            {
                q: 'Trong hệ tọa độ cục bộ Transform của ViewSection (BasisX sang phải, BasisY hướng lên), hướng nhìn cắt sâu vào đối tượng đi theo trục nào và khoảng Z của BoundingBoxXYZ nên đặt thế nào?',
                opts: ['Hướng nhìn theo +BasisZ; Z từ 0 đến +Depth', 'Hướng nhìn theo -BasisZ; Z từ -Depth (xa nhất) đến 0 (mặt phẳng cắt)', 'Hướng nhìn theo +BasisX', 'Hướng nhìn theo +BasisY'],
                ans: 1,
                exp: 'ViewSection trong Revit nhìn dọc theo -BasisZ, nên vùng hiển thị phía trước mặt phẳng cắt nằm trong khoảng Z ∈ [-Depth, 0].'
            }
        ],
        'pyrevit:1.8': [
            {
                q: 'Sau khi viết xong class WarningSwallower kế thừa DB.IFailuresPreprocessor, bước bắt buộc nào để Revit thực sự kích hoạt bộ lọc chặn cảnh báo vàng đó?',
                opts: ['Chỉ cần khai báo class là Revit tự chạy', 'Lấy opts = t.GetFailureHandlingOptions() → gọi opts.SetFailuresPreprocessor(WarningSwallower()) → t.SetFailureHandlingOptions(opts) trước t.Commit()', 'Gọi WarningSwallower().ShowDialog()', 'Lưu vào file bundle.yaml'],
                ans: 1,
                exp: 'IFailuresPreprocessor phải được gắn tường minh vào FailureHandlingOptions của từng Transaction trước khi Commit.'
            },
            {
                q: 'Trong pyRevit, vì sao nên nạp file giao diện WPF XAML bằng script.get_bundle_file("ui.xaml") thay vì truyền chuỗi tương đối "ui.xaml"?',
                opts: ['Để đổi màu nút bấm', 'Vì thư mục làm việc hiện hành (CWD) của Revit không phải là thư mục .pushbutton, nên chuỗi tương đối sẽ báo FileNotFoundException', 'Để biên dịch sang C#', 'Không có sự khác biệt'],
                ans: 1,
                exp: 'script.get_bundle_file() tự động phân giải đường dẫn tuyệt đối nằm trong đúng thư mục .pushbutton hiện tại.'
            }
        ],
        'pyrevit:1.9': [
            {
                q: 'Từ Revit 2022–2027, ưu điểm của overload mới DB.IndependentTag.Create(doc, tagSymbolId, viewId, ref, ...) so với overload cũ dùng TagMode.TM_ADDBY_CATEGORY là gì?',
                opts: ['Không cần tạo Sheet', 'Chỉ định trực tiếp chính xác FamilySymbol của loại Tag mong muốn ngay lúc tạo mà không bị phụ thuộc Tag mặc định của Category (và không bị Deprecated)', 'Tự động in ra máy in giấy', 'Chỉ dùng cho cửa đi'],
                ans: 1,
                exp: 'Overload mới cho phép chỉ định chính xác tagSymbolId (vd: Tag Cọc kèm tọa độ VN-2000) và hoàn toàn tương thích Revit 2022–2027.'
            },
            {
                q: 'Để xuất hàng loạt 40 tờ bản vẽ sang 1 file PDF duy nhất bằng API gốc từ Revit 2022–2027 (không cần máy in ảo PDFCreator), lớp cấu hình nào được sử dụng?',
                opts: ['PrintManager + GhostScript', 'DB.PDFExportOptions (với Combine = True, HideCropBoundaries = True) kết hợp doc.Export(folder, sheetIds, opts)', 'DB.ImageExportOptions', 'DB.NavisworksExportOptions'],
                ans: 1,
                exp: 'PDFExportOptions là API xuất PDF vector gốc cực nhanh và ổn định từ Revit 2022 trở đi.'
            }
        ],
        'pyrevit:1.10': [
            {
                q: 'Trên Revit 2024–2027 (64-bit ElementId), tại sao đoạn code cũ DB.ElementId(int(row["ElementId"])) có thể gây lỗi hoặc không tương thích và cách giải quyết bền vững nhất là gì?',
                opts: ['Vì Revit bỏ hết ElementId', 'Vì từ Revit 2024 ElementId dùng kiểu 64-bit (System.Int64 / el.Id.Value); giải pháp bền vững nhất là dùng el.UniqueId (GUID) hoặc DB.ElementId(Int64(val))', 'Vì CSV không lưu được số nguyên', 'Vì phải đổi sang milimet'],
                ans: 1,
                exp: 'UniqueId bất biến ngay cả sau khi Sync Worksharing, và Int64 đảm bảo tương thích hoàn toàn 64-bit ElementId trên Revit 2024–2027.'
            },
            {
                q: 'Trong kịch bản đồng bộ ngược CSV → Revit trên file Central có nhiều kỹ sư cùng làm việc, mẹo tối ưu nào giúp tránh chiếm quyền (Borrow) hàng nghìn cấu kiện không cần thiết?',
                opts: ['Mở 1,000 Transaction liên tiếp', 'Kiểm tra if p and not p.IsReadOnly and p.AsString() != new_val — chỉ gọi p.Set() khi giá trị mới thực sự khác giá trị cũ', 'Xóa cấu kiện cũ rồi tạo lại', 'Tắt Worksharing'],
                ans: 1,
                exp: 'Ghi kiểu Idempotent (chỉ ghi khi giá trị thực sự thay đổi) giúp hạn chế tối đa xung đột quyền sở hữu Workset trên Central Model.'
            }
        ],
        'pyrevit:1.11': [
            {
                q: 'Tại sao TUYỆT ĐỐI KHÔNG ĐƯỢC mở Transaction để tự động sửa/xóa cấu kiện bên trong pyRevit Event Hook doc-saving.py hoặc doc-synced.py?',
                opts: ['Vì Python không hỗ trợ Transaction', 'Vì trong các sự kiện DocumentSaving / DocumentSynced, tài liệu Revit đang ở trạng thái chỉ đọc (Read-Only) — mở Transaction sẽ văng lỗi InvalidOperationException', 'Vì sẽ làm mất file icon.png', 'Vì chỉ chạy được vào cuối tuần'],
                ans: 1,
                exp: 'Các Event Hook doc-saving và doc-synced là ngữ cảnh chỉ đọc: chỉ dùng để kiểm toán, ghi log CSV hoặc cảnh báo/hủy lệnh (Cancel = True).'
            },
            {
                q: 'Để chặn đứng hành vi kỹ sư bấm nhầm nút Import CAD làm rác mô hình Revit ngay tại thời điểm click lệnh, tên file Hook nào trong thư mục hooks/ cần tạo?',
                opts: ['doc-opened.py', 'command-before-exec[ID_FILE_IMPORT].py (kèm EXEC_PARAMS.event_args.Cancel = True)', 'view-activated.py', 'app-init.py'],
                ans: 1,
                exp: 'command-before-exec[ID_FILE_IMPORT].py đón chặn đúng Command ID của lệnh Import CAD và hủy thao tác trước khi hộp thoại mở ra.'
            }
        ],
        'pyrevit:1.12': [
            {
                q: 'Trong file bundle.yaml của một nút bấm pyRevit .pushbutton, cách viết title 2 dòng nào đúng chuẩn YAML để không bị lỗi cú pháp khi nạp Ribbon?',
                opts: ['title: "Đặt Cọc\n(xuống dòng thật giữa 2 dấu ngoặc kép)"', 'title: "Đặt Cọc\\nVN-2000" (dùng ký tự escape \\n trong chuỗi ngoặc kép)', 'title = Đặt Cọc + VN-2000', 'title: [Đặt Cọc, VN-2000]'],
                ans: 1,
                exp: 'YAML dùng \\n bên trong dấu ngoặc kép (hoặc block scalar) để xuống dòng nhãn nút trên thanh Ribbon pyRevit.'
            },
            {
                q: 'Khi phát triển 15 công cụ pyRevit cùng dùng chung hàm quy đổi tọa độ VN-2000 và đọc CSV UTF-8 BOM, nên đặt hàm dùng chung đó ở đâu trong cấu trúc Extension?',
                opts: ['Copy dán lại vào cả 15 file script.py', 'Đặt thành module Python trong thư mục <YourExt>.extension/lib/ để mọi nút bấm đều import được trực tiếp', 'Lưu lên Desktop từng máy', 'Viết vào file README.txt'],
                ans: 1,
                exp: 'pyRevit tự động thêm thư mục lib/ của Extension vào sys.path, giúp tái sử dụng mã nguồn sạch và bảo trì tại 1 điểm duy nhất.'
            }
        ],

        // ==================== K3: BIM Coordinator (12 lessons x 2 = 24 Qs) ====================
        'coord:3.1': [
            {
                q: 'Trong chuỗi hồ sơ pháp lý ISO 19650-2, mối quan hệ đúng giữa EIR, Pre-Appointment BEP và MIDP là gì?',
                opts: ['Nhà thầu viết EIR rồi gửi Chủ đầu tư duyệt', 'Chủ đầu tư phát hành EIR (đề bài) → Nhà thầu lập BEP (lời giải & năng lực) → Các nhóm lập TIDP gom thành MIDP (kế hoạch giao nộp tổng)', 'MIDP được lập sau khi công trình đã khánh thành', 'BEP chỉ cần cho bộ môn Kiến trúc'],
                ans: 1,
                exp: 'EIR là yêu cầu đầu bài của Bên mời thầu (Appointing Party), BEP là phương án triển khai của Nhà thầu, và MIDP tổng hợp toàn bộ TIDP.'
            },
            {
                q: 'Khái niệm LOIN (Level of Information Need — ISO 7817 / BS EN 17412-1) vượt trội hơn cách ghi chung chung "LOD 350" ở điểm nào?',
                opts: ['Không cần dựng hình 3D', 'Quy định rõ ràng 3 trụ cột cho từng hạng mục tại từng mốc giao nộp: Hình học (Geometry), Thông tin phi hình học (Alphanumerical) và Hồ sơ đi kèm (Documentation)', 'Chỉ dùng cho dự án dưới 10 tỷ', 'Cho phép bỏ qua bảng BOQ'],
                ans: 1,
                exp: 'LOIN tránh tình trạng "Over-modeling" (dựng thừa chi tiết tốn công) hoặc thiếu thuộc tính WBS/Uniclass cần thiết cho 4D/5D.'
            }
        ],
        'coord:3.2': [
            {
                q: 'Trong quy chuẩn đặt tên file 7 trường ISO 19650 (Project-Originator-Volume-Level-Type-Role-Number), mã "HTC-BCM-BR01-ZZ-M3-S-0001.rvt" thể hiện thông tin gì ở các trường ZZ, M3 và S?',
                opts: ['ZZ = Tầng hầm, M3 = Mét khối, S = Steel', 'ZZ = Nhiều cao độ/Toàn công trình (Multiple Levels), M3 = Mô hình 3D (3D Model), S = Bộ môn Kết cấu (Structural)', 'ZZ = Bản nháp, M3 = Tháng 3, S = Shared', 'ZZ = Tên kỹ sư, M3 = Máy 3, S = Save'],
                ans: 1,
                exp: 'ZZ đại diện cho cấu kiện trải qua nhiều cao độ (như cầu hoặc thân tháp), M3 là mô hình 3D và S là vai trò Kết cấu (Structural).'
            },
            {
                q: 'Theo luồng 4 trạng thái CDE ISO 19650, tệp tin chỉ được phép chuyển từ vùng WIP (S0) sang vùng SHARED (S1–S4) sau khi thực hiện bước nào?',
                opts: ['Kỹ sư dựng xong bấm kéo thả ngay', 'Vượt qua kiểm duyệt nội bộ (Check/Review/Approve) của Task Team về tọa độ, Naming, Model Health và gắn đúng mã Suitability (S1/S2/S3)', 'Đã gửi qua email cho Chủ đầu tư', 'Đã in xong bản giấy'],
                ans: 1,
                exp: 'Vùng SHARED chỉ chứa thông tin đã qua kiểm soát chất lượng nội bộ để các bộ môn khác link tham chiếu an toàn.'
            }
        ],
        'coord:3.3': [
            {
                q: 'Khi xuất file .NWC từ Revit sang Navisworks để ghép mô hình tổng (.NWF), vì sao bắt buộc tạo riêng 1 View tên 3D_Navisworks_Export?',
                opts: ['Để tăng dung lượng file lên gấp đôi', 'Để tắt toàn bộ Link lặp, lưới 2D, đường nét tạm, chỉ giữ đúng cấu kiện của bộ môn mình và bật Convert Element Properties phục vụ lọc Clash/4D', 'Vì Navisworks không đọc được màu xám', 'Để khóa mật khẩu file'],
                ans: 1,
                exp: 'View xuất chuyên dụng ngăn lỗi nhân đôi hình học từ file Link và giữ mô hình tổng .NWF siêu nhẹ, đủ dữ liệu thuộc tính.'
            },
            {
                q: 'Trong thứ tự ưu tiên nhường đường (Priority Hierarchy) khi phối hợp đa bộ môn công trình nhà cao tầng, hệ thống nào thường có quyền ưu tiên cao nhất sau Kết cấu chịu lực?',
                opts: ['Ống cấp nước nhỏ D25', 'Hệ thống ống thoát nước trọng lực có độ dốc bắt buộc (Gravity Drainage) và trục ống gió chính kích thước lớn', 'Đèn chiếu sáng hành lang', 'Dây mạng LAN'],
                ans: 1,
                exp: 'Ống thoát nước tự chảy bắt buộc duy trì độ dốc liên tục không thể uốn lên xuống như ống cấp nước áp lực hay dây điện.'
            }
        ],
        'coord:3.4': [
            {
                q: 'Lợi ích cốt lõi của kỹ thuật Clash Grouping (gom nhóm va chạm theo Lưới trục/Mố Trụ hoặc Đối tượng chủ) trước khi xuất báo cáo cho đội thiết kế là gì?',
                opts: ['Che giấu bớt số lượng lỗi', 'Biến hàng nghìn clash đơn lẻ (vd: 1 ống xuyên 1 dầm có 20 thanh thép = 21 clash) thành các Issue hành động rõ ràng, gắn đúng 1 Owner xử lý gốc', 'Tự động sửa luôn mô hình Revit', 'Xóa các đối tượng MEP'],
                ans: 1,
                exp: 'Grouping giảm 80–90% nhiễu báo cáo, giúp cuộc họp ICE tập trung giải quyết nguyên nhân gốc thay vì đọc từng cặp va chạm lẻ.'
            },
            {
                q: 'Tại sao chuẩn BCF (BIM Collaboration Format) vượt trội hơn việc gửi ảnh chụp màn hình qua Excel/Word để giao lỗi va chạm?',
                opts: ['File BCF chứa toàn bộ hình học 3D nặng hàng trăm MB', 'File BCF siêu nhẹ (vài KB) lưu tọa độ Camera 3D, Mặt cắt Section Box, Element GUID và Owner/Due Date — kỹ sư bấm 1 click trong Revit là bay thẳng tới đúng đối tượng lỗi', 'BCF chỉ mở được trên điện thoại', 'BCF không cần Internet'],
                ans: 1,
                exp: 'BCF truyền siêu dữ liệu định vị (Camera + GUID) thay vì gửi lại mô hình, giúp đồng bộ mượt giữa Navisworks, ACC Issues, Solibri và Revit.'
            }
        ],
        'coord:3.5': [
            {
                q: 'Theo bảng ngưỡng Model Health KPI thống nhất của dự án, một file Revit nặng 420 MB, có 650 Warnings và nhúng 4 file Imported CAD thuộc trạng thái nào và cần xử lý gì đầu tiên?',
                opts: ['Đạt chuẩn Xanh, tiếp tục vẽ', 'Báo động Đỏ (>350 MB, >250 Warnings, >=2 Imported CAD) — phải gỡ sạch Imported CAD, Audit/Purge, xử lý Warnings trùng lặp và tách Federated Model', 'Chỉ cần đổi tên file', 'Tăng RAM máy tính là hết lỗi'],
                ans: 1,
                exp: 'File vượt cả 3 ngưỡng Đỏ có nguy cơ treo Sync, hỏng file Central và sai lệch nghiêm trọng khối lượng BOQ.'
            },
            {
                q: 'Vì sao việc sử dụng quá nhiều Model In-Place Families (>15 cái) lại bị trừ điểm nặng trong quy trình Model Health Check?',
                opts: ['Vì chúng có màu xấu', 'Vì mỗi bản sao Model In-Place tạo ra 1 định nghĩa hình học độc lập làm phình dung lượng file, giảm FPS 3D và không kiểm soát được Type/BOQ chuẩn như Loadable Family', 'Vì Revit không hiển thị được Model In-Place trên mặt bằng', 'Vì chúng không gán được vật liệu'],
                ans: 1,
                exp: 'Loadable Family tái sử dụng 1 định nghĩa hình học duy nhất cho hàng nghìn đối tượng và hỗ trợ đầy đủ Shared Parameters.'
            }
        ],
        'coord:3.6': [
            {
                q: 'Trên Dashboard Power BI báo cáo hàng tuần cho Ban Lãnh đạo / Chủ đầu tư, biểu đồ Burn-down Chart thể hiện trực quan thông số nào?',
                opts: ['Tốc độ mạng Internet công trường', 'Xu hướng mở mới và đóng dần các Issue/Clash P1 theo từng tuần so với mốc deadline bàn giao bản vẽ thi công', 'Số giờ nhân viên online', 'Dung lượng ổ cứng máy chủ'],
                ans: 1,
                exp: 'Burn-down Chart giúp lãnh đạo nhìn ra ngay nút thắt cổ chai xem đội nào đang đóng Issue chậm so với tiến độ phát hành hồ sơ.'
            },
            {
                q: 'Công cụ Autodesk Model Checker for Revit (Interoperability Tools) giúp BIM Coordinator tự động hóa bước QA/QC bằng cách nào?',
                opts: ['Tự vẽ lại toàn bộ cây cầu', 'Chạy bộ luật kiểm tra XML định sẵn để chấm điểm tự động Naming, tọa độ, tỷ lệ trống mã WBS/Uniclass, Imported CAD và xuất báo cáo HTML/Excel', 'Thay thế phần mềm tính kết cấu Midas', 'Tự động ký duyệt bản vẽ thay Chủ đầu tư'],
                ans: 1,
                exp: 'Bộ luật XML giúp kiểm toán nhất quán hàng chục file mô hình chỉ trong vài phút và lưu lịch sử điểm số theo tuần.'
            }
        ],
        'coord:3.7': [
            {
                q: 'Trong cuộc họp ICE (45 phút chuẩn / tối đa 60 phút), khi hai chủ trì bộ môn tranh luận kỹ thuật quá 3 phút về 1 Issue phức tạp chưa chốt được ngay, BIM Coordinator phải xử lý thế nào?',
                opts: ['Để tranh luận thêm 40 phút cho xong', 'Đưa vấn đề vào danh mục Parking Lot (tách nhóm nhỏ họp riêng sau ICE) để không làm lãng phí thời gian của 10 kỹ sư bộ môn khác, và chuyển ngay sang Issue P1 kế tiếp', 'Hủy bỏ cuộc họp', 'Tự quyết định bỏ qua lỗi va chạm đó'],
                ans: 1,
                exp: 'Kỹ thuật Parking Lot bảo vệ khung thời gian 45–60 phút sắc gọn của cuộc họp ICE đa bộ môn.'
            },
            {
                q: 'Trong vòng tối đa bao lâu sau khi kết thúc cuộc họp ICE, BIM Coordinator cần phát hành biên bản Action Log 1 trang và cập nhật lên ACC Issues?',
                opts: ['Sau 1 tuần', 'Trong vòng 4 giờ làm việc để các bên lập tức triển khai chỉnh sửa khi thông tin quyết định còn nóng hổi', 'Cuối tháng gộp 1 lần', 'Không cần gửi biên bản'],
                ans: 1,
                exp: 'Phát hành Action Log trong vòng 4 giờ giúp khóa trách nhiệm (Owner + Due Date) rõ ràng ngay sau cuộc họp.'
            }
        ],
        'coord:3.8': [
            {
                q: 'Trong Ma trận phân quyền RACI cho từng hạng mục bàn giao trên MIDP, quy tắc bất biến cho chữ cái "A" (Accountable — Người chịu trách nhiệm duyệt cuối) là gì?',
                opts: ['Có thể để trống không cần ai làm A', 'Mỗi hạng mục chỉ được có DUY NHẤT 1 người giữ vai trò A để đảm bảo rõ đầu mối chịu trách nhiệm cuối cùng', 'Tất cả mọi người trong nhóm đều là A', 'Khách hàng luôn là R còn Modeler là A'],
                ans: 1,
                exp: 'Nguyên tắc vàng RACI: có thể có nhiều người thực thi (R), nhưng chỉ có duy nhất 1 người chịu trách nhiệm cuối cùng (A).'
            },
            {
                q: 'Để phát triển từ BIM Coordinator lên vị trí BIM Manager, kỹ năng cốt lõi nào cần bổ sung ngoài năng lực kỹ thuật phối hợp mô hình?',
                opts: ['Vẽ CAD 2D nhanh hơn', 'Quản trị ROI/chi phí áp dụng BIM, đàm phán điều khoản pháp lý EIR/BEP, xây dựng tiêu chuẩn thư viện doanh nghiệp và đào tạo đội ngũ', 'Chỉ cần học thêm phần mềm render ảnh', 'Tự tay dựng toàn bộ cốt thép cho cả công ty'],
                ans: 1,
                exp: 'BIM Manager tập trung vào chiến lược doanh nghiệp, hợp đồng pháp lý, tối ưu chi phí-lợi ích (ROI) và quản trị hệ thống chuẩn hóa.'
            }
        ],
        'coord:3.9': [
            {
                q: 'Khi kiểm toán hồ sơ mời thầu EIR phát hiện câu chữ mơ hồ "Yêu cầu mô hình toàn dự án đạt LOD 400", hành động chuyên nghiệp nhất của BIM Coordinator khi lập Post-Contract BEP là gì?',
                opts: ['Ký nhận bừa rồi sau này không làm nổi', 'Làm rõ phạm vi bằng Ma trận LOIN chi tiết từng hạng mục (chỉ LOD 400 cho vùng cốt thép/nút giao trọng yếu, LOD 300–350 cho hạng mục phụ) và thống nhất biên bản với Chủ đầu tư', 'Từ chối áp dụng BIM', 'Chỉ nộp file CAD 2D'],
                ans: 1,
                exp: 'Ma trận LOIN bảo vệ nhà thầu khỏi rủi ro chi phí vô hạn do yêu cầu "LOD 400 toàn dự án" thiếu thực tế.'
            },
            {
                q: 'Khi tổng hợp lịch bàn giao TIDP của các bộ môn thành MIDP tổng dự án, lỗi lập kế hoạch nguy hiểm nhất cần phát hiện là gì?',
                opts: ['Font chữ khác nhau', 'Xung đột phụ thuộc chéo (Cross-Discipline Dependency), ví dụ đội Cầu có lịch chốt Mố Trụ TRƯỚC ngày đội Đường Civil 3D phát hành Alignment S3', 'Số lượng dòng chẵn hay lẻ', 'Tên file dùng chữ in hoa'],
                ans: 1,
                exp: 'Kiểm soát phụ thuộc đầu vào–đầu ra giữa Đường, Cầu, Địa chất và MEP là giá trị thực sự của việc hợp nhất TIDP thành MIDP.'
            }
        ],
        'coord:3.10': [
            {
                q: 'Tính năng Holding Area kết hợp Naming Standard Enforcement trên ACC Docs có tác dụng gì trong quản trị CDE?',
                opts: ['Xóa vĩnh viễn file của kỹ sư', 'Tự động giữ lại mọi tệp tải lên sai quy chuẩn đặt tên 7 trường ISO 19650 tại khu vực cách ly chờ đổi tên đúng, giữ sạch 100% thư mục dự án', 'Nén file .rvt thành .zip', 'Tự động dịch tên file sang tiếng Anh'],
                ans: 1,
                exp: 'Holding Area ngăn chặn triệt để các file đặt tên tùy tiện như "_Final_v2" lọt vào luồng phối hợp Shared/Published.'
            },
            {
                q: 'Khi cấu hình phân quyền thư mục trên ACC Docs cho dự án 50 nhân sự, nguyên tắc quản trị chuẩn để tránh rò rỉ hoặc ghi đè hồ sơ là gì?',
                opts: ['Cấp quyền Manage cho tất cả mọi người cho tiện', 'Phân quyền theo Vai trò (Role-Based Permissions): Modeler chỉ Edit trong WIP bộ môn mình, Read-only tại Shared/Published; chỉ BIM Coordinator/PM mới duyệt chuyển trạng thái', 'Cấp quyền riêng lẻ cho từng email cá nhân', 'Mở link công khai cho ai cũng sửa được'],
                ans: 1,
                exp: 'Role-Based Permissions giúp nhân sự mới vào/rời dự án được cập nhật quyền tự động và khóa chặt thư mục Published.'
            }
        ],
        'coord:3.11': [
            {
                q: 'Trong Navisworks TimeLiner 4D, vì sao các hạng mục Vòng vây cừ Larsen, Đà giáo và Xe đúc hẫng phải gán Task Type = Temporary thay vì Construct?',
                opts: ['Để tính giá tiền cao hơn', 'Để trong video mô phỏng 4D, kết cấu tạm tự động hiện lên trong thời gian thi công và biến mất hoàn toàn khi tháo dỡ (tránh đè che cầu hoàn thiện)', 'Vì Navisworks không hỗ trợ Construct cho thép', 'Để đổi sang màu đen'],
                ans: 1,
                exp: 'Phân biệt Construct / Demolish / Temporary phản ánh trung thực biện pháp thi công và kiểm tra tĩnh không tạm theo từng tuần.'
            },
            {
                q: 'Để mô hình 4D/5D tự động cập nhật trong 2 giây mỗi khi bộ môn xuất phiên bản .NWC mới mà không phải gắn lại từng cấu kiện bằng tay, kỹ thuật nào bắt buộc sử dụng?',
                opts: ['Chọn tay từng đối tượng trên màn hình 3D rồi bấm Attach Current Selection', 'Dùng Search Sets kết hợp Auto-Attach Rules ánh xạ theo mã khóa chung HTC_WBS_PourSeq khớp cột Task_WBS_ID của P6/MS Project', 'Xóa toàn bộ tiến độ làm lại từ đầu', 'Chụp ảnh tĩnh ghép thành PowerPoint'],
                ans: 1,
                exp: 'Search Sets + Rules chạy theo thuộc tính WBS nên luôn tự bắt lại đúng đối tượng khi mô hình cập nhật phiên bản mới.'
            }
        ],
        'coord:3.12': [
            {
                q: 'Mục tiêu chính của việc chuyển giao mô hình PIM (Project Information Model) sang AIM (Asset Information Model) kèm dữ liệu COBie ở giai đoạn nghiệm thu bàn giao là gì?',
                opts: ['Để cất lưu trữ cho đẹp tủ hồ sơ', 'Cung cấp dữ liệu chuẩn hóa (Type, Component, Serial, Bảo hành, Tài liệu bảo trì) nạp trực tiếp vào phần mềm quản lý vận hành FM/CMMS suốt vòng đời công trình', 'Để giảm số lượng tờ bản vẽ PDF', 'Để tiếp tục thiết kế cơ sở'],
                ans: 1,
                exp: 'COBie cấu trúc hóa thông tin thiết bị/tài sản giúp Ban quản lý tòa nhà hoặc đơn vị bảo trì cầu tra cứu lịch bảo dưỡng tức thì.'
            },
            {
                q: 'Sau khi xuất file .ifc 4.3 từ Revit để bàn giao Chủ đầu tư, bước kiểm toán chéo bắt buộc trước khi gửi đi là gì?',
                opts: ['Đổi đuôi .ifc sang .txt xem dung lượng', 'Mở kiểm tra trên phần mềm độc lập (BIMcollab Zoom / Solibri / Bonsai) kết hợp file luật IDS để xác nhận 0 Proxy, đúng tọa độ VN-2000 và đủ Psets', 'Chỉ cần mở lại bằng chính Revit là đủ', 'Gửi thẳng file chưa kiểm tra'],
                ans: 1,
                exp: 'Kiểm định Vendor-Neutral bằng công cụ đọc IFC độc lập phát hiện ngay các lỗi mất thuộc tính Pset hoặc lệch hệ tọa độ.'
            }
        ],

        // ==================== K4: Building (9 lessons x 2 = 18 Qs) ====================
        'building:4.1': [
            {
                q: 'Tại sao khi dựng Vách lõi cứng (Core Wall) cho tòa tháp 25 tầng, kỹ sư kết cấu KHÔNG ĐƯỢC vẽ 1 vách liền mạch từ Hầm B2 lên thẳng Mái?',
                opts: ['Vì Revit giới hạn chiều cao vách tối đa 5m', 'Vì mác bê tông và chiều dày vách thay đổi giảm dần theo tầng (C50 → C40 → C35) và cần ngắt từng tầng để bóc chính xác khối lượng BOQ theo từng đợt đổ', 'Vì vách cao sẽ không đặt được cửa sổ', 'Vì không bật được bóng đổ 3D'],
                ans: 1,
                exp: 'Ngắt vách lõi theo từng cao độ tầng (SSL) là bắt buộc cho cả phân mác bê tông, quản lý WBS 4D và bóc tách BOQ chính xác.'
            },
            {
                q: 'Sự khác biệt cốt lõi giữa cao độ SSL (Structural Slab Level) và FFL (Finished Floor Level) trong mô hình Revit Kết cấu Building là gì?',
                opts: ['SSL luôn cao hơn FFL 100mm', 'SSL là cao độ mặt bê tông thô kết cấu, thường thấp hơn cao độ hoàn thiện kiến trúc FFL đúng chiều dày lớp vữa lát (50–70mm; khu WC hạ cốt thêm -50mm)', 'SSL và FFL luôn bằng nhau ở mọi vị trí', 'SSL chỉ dùng cho mái tôn'],
                ans: 1,
                exp: 'Dựng kết cấu đúng theo SSL tránh sai lệch toàn bộ chiều cao thông thủy cửa, cao độ lỗ mở MEP và cao độ giật cấp sàn WC/ban công.'
            }
        ],
        'building:4.2': [
            {
                q: 'Tại sao khi mô hình hóa Tường vây (Diaphragm Wall dày 800–1000mm), kỹ sư phải chia tách từng tấm đào Primary / Secondary Panel dài 3–6m thay vì vẽ 1 bức tường bao liên tục?',
                opts: ['Cho nhiều nét vẽ hơn', 'Để phản ánh đúng trình tự đào gầu ngoạm, vị trí gioăng chống thấm Waterstop ở khe nối tấm, lồng thép từng Panel và vị trí hộp chờ Coupler Box nối sàn hầm', 'Vì tường vây không thể vẽ dài quá 6m trong Revit', 'Để giảm chiều sâu chôn tường'],
                ans: 1,
                exp: 'Chia Panel Primary/Secondary bám sát công nghệ thi công tường vây, phục vụ cả thiết kế lồng thép, quản lý 4D và định vị Coupler Box.'
            },
            {
                q: 'Hệ chống tạm tầng hầm (Kingpost H400 & Shoring Struts) nên được tổ chức trên Workset nào trong mô hình phần ngầm để không làm sai lệch bảng BOQ bê tông/thép vĩnh cửu?',
                opts: ['Đặt chung vào Workset cột tầng điển hình', 'Đặt riêng trên Workset tạm (vd: 06_Temporary_Shoring) và lọc loại trừ khỏi bảng BOQ kết cấu vĩnh cửu', 'Vẽ bằng Detail Line 2D', 'Xóa đi trước khi kiểm tra va chạm'],
                ans: 1,
                exp: 'Tách Workset riêng giúp bật lên kiểm tra va chạm 3D với dầm sàn hầm, đồng thời tắt gọn khi xuất bản vẽ & BOQ phần vĩnh cửu.'
            }
        ],
        'building:4.3': [
            {
                q: 'Theo quy định chống động đất & nối thép cột nhà cao tầng (TCVN 5574 / 9386), tỷ lệ thanh nối trên cùng 1 mặt cắt và khoảng cách giữa hai mặt cắt nối so le tối thiểu là bao nhiêu?',
                opts: ['Cho phép nối 100% số thanh ngay chân cột', 'Không nối quá 50% số thanh trên cùng 1 mặt cắt và khoảng cách giữa hai mặt cắt nối so le ≥ 600mm (hoặc ≥ 1.3·L_lap)', 'Nối cách nhau 100mm là đủ', 'Chỉ cần nối so le với thép đai D8'],
                ans: 1,
                exp: 'Nối so le ≤ 50% và tránh vùng chân cột (khớp dẻo) đảm bảo khả năng chịu uốn-cắt khi công trình chịu tải trọng gió lớn hoặc động đất.'
            },
            {
                q: 'Khi tiết diện cột thu nhỏ ở tầng trên, độ dốc bẻ cổ chai thanh thép dọc cột tối đa cho phép là bao nhiêu trước khi bắt buộc phải cấy thép chờ độc lập?',
                opts: ['1:2', '1:6 (nếu độ lệch giật cấp lớn hơn tỷ lệ 1:6 phải cắt dừng thanh dưới và đặt thép chờ độc lập cho tầng trên)', '1:1', 'Không giới hạn độ dốc'],
                ans: 1,
                exp: 'Độ dốc bẻ cổ chai vượt quá 1:6 tạo lực đẩy ngang rất lớn dễ làm bung lớp bê tông bảo vệ tại nút khung.'
            }
        ],
        'building:4.4': [
            {
                q: 'Thứ tự phân lớp cao độ cốt thép CHUẨN THI CÔNG tại nút giao Cột – Dầm Chính – Dầm Phụ để 0 va chạm 3D là gì?',
                opts: ['Thép dầm phụ ngoài cùng → Dầm chính → Thép cột trong cùng', 'Thép dọc cột nằm lớp ngoài cùng (sát đai cột) → Thép dầm chính luồn bên trong lồng thép cột → Thép dầm phụ đặt gác lên trên lớp thép dầm chính (+1 đường kính thanh dầm chính)', 'Đặt cả 3 lớp thép trùng đúng 1 cao độ cho dễ tính h0', 'Cắt bỏ toàn bộ thép đai trong nút khung'],
                ans: 1,
                exp: 'Quy ước Cột (ngoài) → Dầm chính (luồn trong cột) → Dầm phụ (gác trên dầm chính) là nguyên tắc bất biến trên công trường để thợ lắp được thép thật.'
            },
            {
                q: 'Trong sàn phẳng không dầm (Flat Slab), thanh nấm chống cắt chọc thủng (Shear Stud Rails) bố trí tại vị trí nào và cần phối hợp tránh xung đột với hạng mục nào nhất?',
                opts: ['Giữa nhịp sàn — tránh gạch lát nền', 'Xung quanh đầu cột trong phạm vi chu vi 1.5·h0 — phải kiểm tra Clash 3D tránh tuyệt đối lỗ mở ống thoát nước đứng MEP đặt sát cột!', 'Ngoài ban công — tránh lan can kính', 'Dưới đáy đài móng — tránh bê tông lót'],
                ans: 1,
                exp: 'Lỗ mở MEP đặt sát cột làm giảm mạnh chu vi chống cắt chọc thủng và đâm thẳng vào vùng đặt Shear Stud Rails.'
            }
        ],
        'building:4.5': [
            {
                q: 'Khi kỹ sư kết cấu thẩm định yêu cầu đục lỗ tròn xuyên dầm bê tông từ đội MEP trên bản vẽ CBWD, tiêu chuẩn an toàn kết cấu điển hình cần kiểm tra là gì?',
                opts: ['Đục sát ngay đầu cột và đường kính bằng 80% chiều cao dầm', 'Tránh vùng lực cắt lớn sát đầu cột (< 2h), đường kính lỗ ≤ H/3 và khoảng cách từ mép lỗ tới mép trên/dưới dầm tối thiểu ≥ 150mm', 'Chỉ cần né thép đai, được cắt thép chủ', 'Không cần phê duyệt kết cấu'],
                ans: 1,
                exp: 'Vùng gần gối (< 2h) chịu lực cắt cực đại; khống chế đường kính ≤ H/3 và cách mép ≥ 150mm giữ an toàn chịu lực và đủ chỗ đặt thép gia cường.'
            },
            {
                q: 'Vì sao mọi lỗ mở kỹ thuật trên bản vẽ CBWD bắt buộc phải dựng bằng Loadable Family Opening (có biến W, H, Sill_Elev, Approval_Status) thay vì dùng lệnh Edit Profile khoét vách?',
                opts: ['Vì Edit Profile không cắt được vách', 'Vì Loadable Family cho phép tự động Tag kích thước & cao độ đáy lỗ mở, thống kê Schedule kiểm soát duyệt 3 bên (STR–MEP–ARCH) và không làm hỏng mối nối Join của vách', 'Vì Edit Profile tốn thêm dung lượng ổ cứng', 'Vì Revit không cho dùng Edit Profile trên tầng trên'],
                ans: 1,
                exp: 'Edit Profile không thể Tag/Schedule tự động được trạng thái phê duyệt CBWD và rất dễ gây lỗi hình học khi sửa đổi thiết kế.'
            }
        ],
        'building:4.6': [
            {
                q: 'Theo bảng định mức hàm lượng thép kinh tế (Rule of Thumb) cho nhà cao tầng 25 tầng, khoảng định mức hợp lý của Dầm–Sàn điển hình và Dầm chuyển (Transfer Girder) lần lượt là bao nhiêu?',
                opts: ['Dầm–Sàn: 300 kg/m³ | Dầm chuyển: 50 kg/m³', 'Dầm–Sàn điển hình: 110–145 kg/m³ (48–65 kg/m²) | Dầm chuyển: 240–330 kg/m³', 'Cả hai đều cố định 80 kg/m³', 'Dầm–Sàn: 500 kg/m³ | Dầm chuyển: 600 kg/m³'],
                ans: 1,
                exp: 'Đối chiếu hàm lượng kg/m³ và kg/m² là chốt chặn QA/QC nhanh nhất phát hiện lỗi trùng thép hoặc thiếu nhóm thép trước khi phát hành BOQ.'
            },
            {
                q: 'Trong bộ bản vẽ thi công Building LOD 400, lỗi nào gây sai số khối lượng bê tông (m³) nghiêm trọng nhất giữa mô hình Revit và bảng dự toán thầu?',
                opts: ['Sai kiểu nét chữ tiêu đề', 'Quên chuẩn hóa thứ tự Join Geometry (Cột/Vách C50 cắt Dầm C35, Dầm cắt Sàn C35) khiến bê tông tại hàng nghìn nút giao bị tính đúp 2 lần', 'Thiếu bóng đổ trên phối cảnh', 'Đổi màu nét cắt thép sang màu xanh'],
                ans: 1,
                exp: 'Chưa Join hoặc sai thứ tự Join làm tính trùng thể tích nút giao và đẩy nhầm bê tông mác cao (C50) của cột sang mác thấp (C35) của dầm/sàn.'
            }
        ],
        'building:4.7': [
            {
                q: 'Trên mặt bằng sàn phẳng cáp dự ứng lực (PT Slab), lý do bắt buộc phải mô hình hóa 3D không gian dự phòng tối thiểu 1.2m phía sau Đầu Kéo (Live End Anchor) là gì?',
                opts: ['Để trang trí mặt tiền', 'Để đảm bảo đủ không gian lắp đặt kích thủy lực căng cáp và thao tác an toàn cho công nhân tại biên sàn/vách giếng thang', 'Để chứa nước mưa', 'Để lắp điều hòa'],
                ans: 1,
                exp: 'Nếu đầu kéo Live End đâm sát vách tòa nhà bên cạnh hoặc cột biên không đủ 1.2m, công trường hoàn toàn không thể đưa kích vào kéo cáp!'
            },
            {
                q: 'Khi phát sinh lỗ mở MEP trên sàn PT Slab đã thiết kế, nguyên tắc xử lý quỹ đạo cáp và vùng cấm khoan (No-Drill Zone) nào đúng?',
                opts: ['Cắt đứt 1 bó cáp rồi đổ vữa bù', 'Chốt lỗ mở trước khi đổ bê tông, uốn né bó cáp êm (bán kính cong ngang R ≥ 3.0m, độ dốc ≤ 1:6) và phát hành bản vẽ vùng cấm khoan ±150mm dọc tim cáp cho đội MEP', 'Khoan tự do sau khi căng cáp xong', 'Hạ cao độ tất cả cáp xuống đáy sàn'],
                ans: 1,
                exp: 'Uốn né êm tránh lực xé ngang cục bộ khi căng cáp, và bản vẽ No-Drill Zone ngăn tai nạn khoan cắt đứt cáp đang chịu ứng suất cực lớn.'
            }
        ],
        'building:4.8': [
            {
                q: 'Với Dầm chuyển (Transfer Girder cao 2.4–2.8m) bố trí 4–5 lớp thép D32–D40 dày đặc, chi tiết bắt buộc phải kiểm tra 3D ở mức LOD 400 để bê tông C50 không bị rỗ đáy là gì?',
                opts: ['Bỏ bớt thép đai cho thoáng', 'Đảm bảo khe thông thủy giữa các lớp thép ≥ max(1.5·d, 50mm), có thanh kê Spacer Bar và chừa khe đầm dùi tập trung rộng 100–120mm chạy dọc giữa dầm', 'Đổ thêm nhiều nước vào bê tông', 'Chuyển toàn bộ thép D36 sang D12'],
                ans: 1,
                exp: 'Khe đầm dùi 100–120mm và kiểm tra Clear Spacing giúp đầu vòi đầm dùi xuyên xuống tận lớp thép đáy 2.8m, đảm bảo bê tông đặc chắc.'
            },
            {
                q: 'Vì sao mô hình BIM LOD 400 của Dầm chuyển dày > 1.5m cần dựng thêm hệ Ống Giải Nhiệt (Cooling Pipes D34/D42) bên trong lồng thép?',
                opts: ['Để làm ống cấp nước sinh hoạt sau này', 'Để tuần hoàn nước làm mát khống chế chênh lệch nhiệt độ tâm–bề mặt bê tông khối lớn ΔT ≤ 20°C (chống nứt nhiệt TCVN 9341) và kiểm tra 0 Clash với thép đai/Coupler', 'Để giảm trọng lượng dầm', 'Để luồn dây điện chiếu sáng'],
                ans: 1,
                exp: 'Bê tông khối lớn mác cao tỏa nhiệt thủy hóa rất mạnh; mô hình hóa Cooling Pipe giúp lắp đặt trơn tru giữa rừng thép D32–D40.'
            }
        ],
        'building:4.9': [
            {
                q: 'Trong công nghệ thi công tầng hầm sâu Top-Down dùng Cọc Barrett kết hợp Cột chống tạm Kingpost (H400), kiểm tra va chạm 3D quan trọng nhất cần làm trước khi hạ lồng thép là gì?',
                opts: ['Kiểm tra màu sơn chống rỉ của thép H400', 'Kiểm tra đoạn ngàm thép Kingpost sâu 2.5–3.5m vào đỉnh lồng thép Cọc Barrett đảm bảo cánh H400 không đâm trúng thép chủ D32 và các ống siêu âm kiểm tra cọc', 'Kiểm tra khoảng cách đến mái tòa nhà', 'Kiểm tra kích thước cửa sổ tầng 1'],
                ans: 1,
                exp: 'Cắm trượt hoặc đụng lồng thép Barrett ngoài công trường khi đang đổ bê tông dưới dung dịch Bentonite là sự cố cực kỳ nghiêm trọng.'
            },
            {
                q: 'Lỗ mở Glory Hole (ví dụ 8m × 12m) trên sàn hầm B0/B1 trong mô phỏng 4D Top-Down có vai trò gì và cần lưu ý gì về kết cấu?',
                opts: ['Là lỗ thông gió vĩnh viễn cho bãi xe', 'Là lỗ mở tạm để gầu ngoạm máy đào (Clamshell) móc đất từ tầng hầm sâu bên dưới lên — cần dầm bo tăng cường, thép chờ bịt lỗ và kiểm tra không gian vươn gầu không đụng Kingpost', 'Là hố thang máy chính', 'Là bể nước cứu hỏa'],
                ans: 1,
                exp: 'Glory Hole quyết định năng suất đào đất của phương pháp Top-Down và phải được thiết kế mạch ngừng + thép chờ để bịt kín ở Phase cuối.'
            }
        ]
    };

    // Apply all 66 bespoke Q2 & Q3 questions cleanly
    Object.keys(BESPOKE_QUIZZES_V25).forEach(key => {
        const [cid, lid] = key.split(':');
        const l = findLesson(cid, lid);
        if (!l) return;
        const baseQ = (l.quizzes && l.quizzes[0]) ? l.quizzes[0] : l.quiz;
        if (baseQ) {
            l.quizzes = [baseQ, BESPOKE_QUIZZES_V25[key][0], BESPOKE_QUIZZES_V25[key][1]];
        }
    });

    // =========================================================================
    // DETERMINISTIC A/B/C/D ANSWER BALANCER ACROSS ALL 228 QUIZZES
    // Ensures ~25% A, ~25% B, ~25% C, ~25% D globally & per course while keeping
    // opts[ans] 100% identical to the verified correct option!
    // =========================================================================
    const POSITIONAL_REGEX = /(tất cả.*đáp án|tất cả.*trên|cả\s*[a-d]\s*và\s*[a-d]|đáp án\s*[a-d]\s*và\s*[a-d]|cả\s*3\s*đáp\s*án|all of the above)/i;

    let globalIdx = 0;
    COURSES.forEach((course, cIdx) => {
        course.modules.forEach(mod => {
            mod.lessons.forEach(lesson => {
                if (!Array.isArray(lesson.quizzes)) return;
                lesson.quizzes.forEach((q, qIdx) => {
                    if (!q || !Array.isArray(q.opts) || q.opts.length !== 4) return;
                    if (typeof q.ans !== 'number' || q.ans < 0 || q.ans > 3) return;
                    // Skip reordering if any option references option positions ("Cả A và B", "Tất cả đáp án trên")
                    if (q.opts.some(o => POSITIONAL_REGEX.test(o))) {
                        globalIdx++;
                        return;
                    }
                    const correctText = q.opts[q.ans];
                    const distractors = q.opts.filter((_, i) => i !== q.ans);
                    // Deterministic target slot 0, 1, 2, 3 evenly distributed across courses & questions
                    const targetAns = (globalIdx + cIdx) % 4;
                    // Deterministic rotation of the 3 distractors so patterns aren't predictable
                    const rot = (globalIdx * 7 + qIdx * 3) % 3;
                    const rotDistractors = [
                        distractors[rot],
                        distractors[(rot + 1) % 3],
                        distractors[(rot + 2) % 3]
                    ];
                    const newOpts = [];
                    let dPtr = 0;
                    for (let slot = 0; slot < 4; slot++) {
                        if (slot === targetAns) {
                            newOpts.push(correctText);
                        } else {
                            newOpts.push(rotDistractors[dPtr++]);
                        }
                    }
                    q.opts = newOpts;
                    q.ans = targetAns;
                    globalIdx++;
                });
                // Sync lesson.quiz with lesson.quizzes[0] for backward compatibility
                if (lesson.quizzes.length > 0) {
                    lesson.quiz = lesson.quizzes[0];
                }
            });
        });
    });
})();
