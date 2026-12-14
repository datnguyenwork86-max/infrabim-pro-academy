// Extracted base generators & 4 core courses (47 lessons)
        // ---------------------------------------------------------------------
        // 3. BỘ SINH FILE INPUT THẬT
        // ---------------------------------------------------------------------
        function makeDXF(tag) {
            return `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\nTIM_CAU\n10\n0.0\n20\n0.0\n30\n0.0\n11\n120.0\n21\n32.0\n31\n0.0\n0\nCIRCLE\n8\nCOC_TRU\n10\n30.0\n20\n8.0\n30\n0.0\n40\n0.75\n0\nCIRCLE\n8\nCOC_TRU\n10\n90.0\n20\n24.0\n30\n0.0\n40\n0.75\n0\nTEXT\n8\nGHI_CHU\n10\n32.0\n20\n10.0\n30\n0.0\n40\n1.5\n1\nINFRABIM_${tag}\n0\nENDSEC\n0\nEOF\n`;
        }
        function makeSharedParamsTxt() {
            return `# This is a Revit shared parameter file.\n*META\tVERSION\tMINVERSION\nMETA\t2\t1\n*GROUP\tID\tNAME\nGROUP\t1\t01_ISO19650_Classification\nGROUP\t2\t02_Bridge_WBS_BOQ\n*PARAM\tGUID\tNAME\tDATATYPE\tDATACATEGORY\tGROUP\tVISIBLE\tDESCRIPTION\tUSERMODIFIABLE\nPARAM\t8a1f2c3d-4e5f-6a7b-8c9d-0e1f2a3b4c5d\tUniclass_Ss_Code\tTEXT\t\t1\t1\tUniclass 2015 System Code\t1\nPARAM\t9b2e3d4c-5f6a-7b8c-9d0e-1f2a3b4c5d6e\tWBS_Pour_Sequence\tTEXT\t\t2\t1\tDot do be tong theo WBS\t1\nPARAM\t7c3d4e5f-6a7b-8c9d-0e1f-2a3b4c5d6e7f\tConcrete_Grade\tTEXT\t\t2\t1\tMac be tong (C40/C50)\t1\n`;
        }
        function makeCouplerLookupCsv() {
            return `,Bar_Dia##LENGTH##MILLIMETERS,Coupler_OD##LENGTH##MILLIMETERS,Coupler_Len##LENGTH##MILLIMETERS,Thread_Depth##LENGTH##MILLIMETERS,Gap_Center##LENGTH##MILLIMETERS\nD20,20,30,60,28,4\nD22,22,32,66,31,4\nD25,25,36,74,35,4\nD28,28,40,82,39,4\nD32,32,46,92,44,4\nD36,36,52,102,49,4\nD40,40,58,114,55,4\n`;
        }

        // ---------------------------------------------------------------------
        // 4. CƠ SỞ DỮ LIỆU 4 KHÓA HỌC (34 BÀI HỌC ĐẦY ĐỦ)
        // ---------------------------------------------------------------------
        const COURSES = [
            // KHÓA 1: PYREVIT HẠ TẦNG (8 BÀI)
            {
                id: 'pyrevit',
                badge: 'KHÓA 1 · TỰ ĐỘNG HÓA',
                title: 'pyRevit & Revit API chuyên sâu Hạ tầng (Cầu, Mố, Trụ)',
                shortTitle: 'pyRevit Hạ tầng',
                level: 'Người mới code → BIM Specialist',
                theme: 'indigo',
                icon: 'fa-bridge',
                desc: 'Làm chủ Python & Revit API cho bài toán cầu đường phức tạp: hệ tọa độ VN-2000, tim tuyến cầu cong 3D, Free-Form Rebar, mặt cắt trụ xiên và giao diện WPF.',
                tags: ['VN-2000 & Transform', 'CSV → Cọc/Trụ', 'Free-Form Rebar', 'ViewSection Xiên', 'WPF XAML'],
                sandboxSub: 'Mô phỏng Tọa độ, Cầu cong & Rebar',
                refSub: '10 Class Revit API Hạ tầng',
                reference: [
                    { name: 'ActiveProjectLocation.GetTotalTransform()', desc: 'Ma trận chuyển đổi Shared Coordinates (VN-2000) → Internal Origin.', snippet: 'tf = doc.ActiveProjectLocation.GetTotalTransform()' },
                    { name: 'Transform.OfPoint() / OfVector()', desc: 'OfPoint chuyển tọa độ điểm; OfVector xoay hướng bù trừ True North.', snippet: 'pt_int = tf.OfPoint(pt_shared)' },
                    { name: 'XYZ.CrossProduct() / Normalize()', desc: 'Tìm vector pháp tuyến vuông góc tim cầu và chuẩn hóa về độ dài 1.', snippet: 'n = DB.XYZ.BasisZ.CrossProduct(t).Normalize()' },
                    { name: 'Curve.ComputeDerivatives(t, True)', desc: 'Lấy đồng thời điểm Origin và tiếp tuyến BasisX dọc tim cầu 3D.', snippet: 'd = curve.ComputeDerivatives(0.5, True)' },
                    { name: 'BooleanOperationsUtils', desc: 'Tính giao cắt (Intersect) hai khối Solid để kiểm tra va chạm cục bộ.', snippet: 'DB.BooleanOperationsUtils.ExecuteBooleanOperation(s1, s2, DB.BooleanOperationsType.Intersect)' },
                    { name: 'AdaptiveComponentInstanceUtils', desc: 'Đặt đốt dầm hộp/tường cánh thích ứng và di chuyển điểm Placement Points.', snippet: 'DB.AdaptiveComponentInstanceUtils.CreateAdaptiveComponentInstance(doc, sym)' },
                    { name: 'Rebar.CreateFreeForm()', desc: 'Tạo dải cốt thép tự do 3D biến thiên chiều dài liên tục cho trụ vát.', snippet: 'DB.Structure.Rebar.CreateFreeForm(doc, bar_type, host, curve_sets, err)' },
                    { name: 'BoundingBoxXYZ & ViewSection', desc: 'Xoay hộp giới hạn theo góc trụ xiên để tạo mặt cắt không bị méo.', snippet: 'DB.ViewSection.CreateSection(doc, sec_type_id, bbox)' },
                    { name: 'IFailuresPreprocessor', desc: 'Chặn và tự động bỏ qua cảnh báo màu vàng (Warning) khi chạy hàng loạt.', snippet: 'opt.SetFailuresPreprocessor(WarningSwallower())' },
                    { name: 'pyrevit.forms.WPFWindow', desc: 'Tạo cửa sổ giao diện XAML chuyên nghiệp cho đội ngũ kỹ sư.', snippet: 'class BridgeUI(forms.WPFWindow): ...' }
                ],
                modules: [
                    {
                        name: 'Module 1: Hệ Tọa Độ & Dữ Liệu Ngoài',
                        lessons: [
                            {
                                id: '1.1', title: 'Hệ tọa độ VN-2000, Shared Coordinates & Ma trận GetTotalTransform()',
                                subtitle: 'Vượt qua giới hạn bán kính 33km của Revit và chuyển đổi chuẩn xác tọa độ VN-2000 về gốc Internal Origin.',
                                manual: 'Import trực tiếp file CAD VN-2000 (X=500km) làm mô hình Revit vỡ nét, rung giật khi xoay 3D.',
                                pro: 'Giữ mô hình gần Internal Origin (0,0,0) và dùng doc.ActiveProjectLocation.GetTotalTransform().OfPoint() để quy đổi.',
                                svg: 'vn2000', svgCap: 'VN-2000 (Shared) → GetTotalTransform() → Internal Origin',
                                theory: `<p>Revit chỉ đảm bảo độ chính xác hình học trong bán kính <strong>33 km</strong> quanh <code>Internal Origin</code>. Khi làm dự án cầu đường dùng tọa độ VN-2000, bạn luôn phải đổi tọa độ từ Mét sang Feet (<code>1.0 / 0.3048</code>) rồi gọi <code>tf.OfPoint(shared_pt)</code>.</p>`,
                                pitfall: 'Lỗi hay gặp nhất ngoài dự án là dùng nhầm tf.OfVector() thay vì tf.OfPoint() cho tọa độ điểm — OfVector chỉ xoay hướng chứ không tịnh tiến gốc tọa độ nên cọc bị văng ra cách gốc 500km.',
                                snippetTitle: 'bai_1_1_vn2000_transform.py',
                                snippet: `from pyrevit import revit, DB\ndoc = revit.doc\nM2F = 1.0 / 0.3048\ntf = doc.ActiveProjectLocation.GetTotalTransform()\nshared_pt = DB.XYZ(1223541.34 * M2F, 605926.814 * M2F, -2.5 * M2F)\ninternal_pt = tf.OfPoint(shared_pt)\nprint("Internal XYZ:", internal_pt)`,
                                quiz: { q: 'Để chuyển một điểm tọa độ VN-2000 sang Internal Origin của Revit, hàm nào bắt buộc phải dùng?', opts: ['tf.OfVector(pt)', 'tf.OfPoint(pt)', 'pt.Normalize()', 'doc.ProjectElevation'], ans: 1, exp: 'OfPoint() thực hiện cả tịnh tiến gốc lẫn xoay góc True North; OfVector() chỉ xoay hướng.' },
                                qaqc: ['Đã quy đổi tọa độ từ Mét sang Feet (chia 0.3048)', 'Mô hình nằm trong bán kính an toàn < 33km quanh Internal Origin', 'Kiểm tra Spot Coordinate khớp tọa độ VN-2000 trắc đạc'],
                                video: [
                                    { t: '1. Giới hạn 33km của Revit', d: 'Vẽ cách gốc quá 33km gây sai số dấu phẩy động và hỏng hình khối 3D.' },
                                    { t: '2. Ma trận GetTotalTransform()', d: 'Tự động trừ tọa độ VN-2000 và bù trừ góc xoay True North.' },
                                    { t: '3. Quy đổi Mét → Feet', d: 'Mọi API trong Revit đều tính bằng Feet (1 ft = 0.3048 m).' },
                                    { t: '4. Áp dụng .OfPoint()', d: 'Đưa điểm trắc đạc về đúng vị trí trong không gian làm việc an toàn.' }
                                ],
                                yt: [{ t: 'Revit API Shared Coordinates & Transform', q: 'Revit API ActiveProjectLocation GetTotalTransform python' }],
                                inputs: [
                                    { name: 'input_VN2000_bai_1_1.csv', type: 'CSV (UTF-8 BOM)', content: 'Name,East_X_m,North_Y_m,Elev_Z_m\nM1,1223541.34,605926.814,-2.5\nP1,1223575.89,605911.644,-3.1\n', mime: 'text/csv', bom: true },
                                    { name: 'input_matbang_bai_1_1.dxf', type: 'CAD DXF thật', content: makeDXF('1_1'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_bai_1_1.py', type: 'Starter Python', content: 'from pyrevit import revit, DB\ndoc = revit.doc\n# TODO: Doi met sang feet (0.3048), lay GetTotalTransform() va goi OfPoint()\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Quy đổi đơn vị từ Mét sang Feet (`0.3048` hoặc `UnitUtils`).', 'Lấy ma trận bằng `ActiveProjectLocation.GetTotalTransform()`.', 'Tạo điểm `DB.XYZ(...)` và gọi `.OfPoint(...)`.'],
                                starter: `from pyrevit import revit, DB\ndoc = revit.doc\n# TODO: Viết code chuyển đổi điểm VN-2000 (1223541.34, 605926.814, -2.5)\n`,
                                buggy: `from pyrevit import revit, DB\ntf = revit.doc.ActiveProjectLocation.GetTotalTransform()\npt = tf.OfVector(DB.XYZ(1223541.34, 605926.814, -2.5))`,
                                perfect: `from pyrevit import revit, DB\ndoc = revit.doc\nM2F = 1.0 / 0.3048\ntf = doc.ActiveProjectLocation.GetTotalTransform()\nshared_pt = DB.XYZ(1223541.34*M2F, 605926.814*M2F, -2.5*M2F)\ninternal_pt = tf.OfPoint(shared_pt)\nprint(internal_pt)`,
                                rubric: [
                                    { l: 'Quy đổi đơn vị Mét → Feet (0.3048 / UnitUtils)', w: 35, fn: c => /0\.3048|UnitUtils/.test(c), h: 'Nhân tọa độ mét với 1.0 / 0.3048' },
                                    { l: 'Lấy ma trận GetTotalTransform()', w: 35, fn: c => /GetTotalTransform\s*\(\s*\)/.test(c), h: 'doc.ActiveProjectLocation.GetTotalTransform()' },
                                    { l: 'Biến đổi tọa độ điểm bằng .OfPoint()', w: 30, fn: c => /\.OfPoint\s*\(/.test(c), h: 'Dùng tf.OfPoint(shared_pt), không dùng OfVector' }
                                ]
                            },
                            {
                                id: '1.2', title: 'Đọc CSV & Đặt hàng loạt Cọc/Trụ cầu tự động',
                                subtitle: 'Đọc CSV tọa độ VN-2000, kích hoạt FamilySymbol, đặt cọc trong Transaction và xoay bù góc lệch True North.',
                                manual: 'Đặt từng cọc và xoay tay theo bảng tọa độ dễ nhầm góc lệch giữa Project North và True North.',
                                pro: 'Dùng csv.DictReader, bật symbol.Activate(), gọi NewFamilyInstance() và xoay qua tf.OfVector() + RotateElement().',
                                svg: 'vn2000', svgCap: 'CSV → NewFamilyInstance → OfVector + RotateElement',
                                theory: `<p>Luôn bọc vòng lặp tạo cấu kiện trong <strong>1 Transaction duy nhất</strong>, kiểm tra <code>if not sym.IsActive: sym.Activate()</code> và dùng <code>tf.OfVector()</code> để bù trừ góc lệch True North trước khi xoay bằng <code>ElementTransformUtils.RotateElement()</code>.</p>`,
                                pitfall: 'Không bao giờ đặt Transaction bên trong vòng lặp for cho 500 cọc — nó tạo 500 lịch sử Undo làm Revit chậm gấp 10 lần và dễ crash bộ nhớ.',
                                snippetTitle: 'bai_1_2_dat_coc_csv.py',
                                snippet: `with revit.Transaction("Dat coc tu CSV"):\n    if not sym.IsActive: sym.Activate()\n    for row in csv.DictReader(f):\n        pt = tf.OfPoint(DB.XYZ(float(row['X'])*M2F, float(row['Y'])*M2F, float(row['Z'])*M2F))\n        inst = doc.Create.NewFamilyInstance(pt, sym, lvl, DB.Structure.StructuralType.Footing)\n        v_int = tf.OfVector(DB.XYZ(math.cos(rad), math.sin(rad), 0))\n        DB.ElementTransformUtils.RotateElement(doc, inst.Id, axis, math.atan2(v_int.Y, v_int.X))`,
                                quiz: { q: 'Vì sao cần kiểm tra if not sym.IsActive: sym.Activate() trước khi gọi NewFamilyInstance()?', opts: ['Để tăng tốc độ CPU', 'FamilySymbol chưa từng đặt trong dự án chưa nạp hình học, gọi trực tiếp sẽ báo lỗi Exception', 'Để tự động xoay theo True North', 'Để lưu file Revit'], ans: 1, exp: 'Revit chỉ nạp hình học của FamilySymbol khi được kích hoạt (Activate) trong Transaction.' },
                                qaqc: ['Chỉ dùng 1 Transaction cho toàn bộ vòng lặp', 'Đã kiểm tra sym.Activate()', 'Cọc xoay đúng góc bù True North bằng OfVector()'],
                                video: [
                                    { t: '1. Đọc CSV bằng DictReader', d: 'Tự động ánh xạ tên cột East_X_m, North_Y_m, Angle_Deg.' },
                                    { t: '2. Mở Transaction & Activate()', d: 'Tránh lỗi FamilySymbol is not active khi đặt lần đầu.' },
                                    { t: '3. Ép cao độ Z', d: 'Tính offset_z = internal_pt.Z - ref_level.Elevation.' },
                                    { t: '4. Xoay bù True North', d: 'Dùng OfVector() + math.atan2() để xoay đúng góc trắc đạc.' }
                                ],
                                yt: [{ t: 'pyRevit Place Families from CSV', q: 'pyRevit place family from CSV coordinates' }],
                                inputs: [
                                    { name: 'input_coc_VN2000_bai_1_2.csv', type: 'CSV (UTF-8 BOM)', content: 'Name,East_X_m,North_Y_m,Elev_Z_m,Angle_Deg\nP1-C1,1223541.34,605926.814,-2.5,30.0\nP1-C2,500124.5,605926.814,-2.5,30.0\n', mime: 'text/csv', bom: true },
                                    { name: 'input_coc_bai_1_2.dxf', type: 'CAD DXF thật', content: makeDXF('1_2'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_bai_1_2.py', type: 'Starter Python', content: 'import csv, math\nfrom pyrevit import revit, DB\n# TODO: Transaction, Activate, NewFamilyInstance, OfVector, RotateElement\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Bọc trong `Transaction`.', 'Kích hoạt Family bằng `.Activate()`.', 'Gọi `NewFamilyInstance(...)` với tọa độ đã quy đổi.', 'Xoay cấu kiện có bù hướng Bắc bằng `OfVector()` và `RotateElement()`.'],
                                starter: `import csv, math\nfrom pyrevit import revit, DB\n# TODO: Viết vòng lặp đọc CSV và đặt cọc\n`,
                                buggy: `for row in csv.DictReader(f):\n    inst = doc.Create.NewFamilyInstance(pt, sym, lvl, DB.Structure.StructuralType.Footing)`,
                                perfect: `import csv, math\nfrom pyrevit import revit, DB\nwith revit.Transaction("Dat coc"):\n    if not sym.IsActive: sym.Activate()\n    for row in csv.DictReader(f):\n        pt = tf.OfPoint(DB.XYZ(float(row['East_X_m'])/0.3048, float(row['North_Y_m'])/0.3048, 0))\n        inst = doc.Create.NewFamilyInstance(pt, sym, lvl, DB.Structure.StructuralType.Footing)\n        v = tf.OfVector(DB.XYZ(math.cos(rad), math.sin(rad), 0))\n        DB.ElementTransformUtils.RotateElement(doc, inst.Id, axis, math.atan2(v.Y, v.X))`,
                                rubric: [
                                    { l: 'Mở Transaction & gọi .Activate()', w: 30, fn: c => /Transaction/.test(c) && /\.Activate\s*\(/.test(c), h: 'Thêm with revit.Transaction(...) và sym.Activate()' },
                                    { l: 'Gọi NewFamilyInstance()', w: 35, fn: c => /NewFamilyInstance\s*\(/.test(c), h: 'doc.Create.NewFamilyInstance(...)' },
                                    { l: 'Xoay bù hướng Bắc (OfVector + RotateElement)', w: 35, fn: c => /\.OfVector\s*\(/.test(c) && /RotateElement\s*\(/.test(c), h: 'Dùng tf.OfVector() và ElementTransformUtils.RotateElement()' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 2: Hình Học 3D & Tim Tuyến Cầu Cong',
                        lessons: [
                            {
                                id: '1.3', title: 'Vector XYZ, CrossProduct/DotProduct & Hệ trục Tiếp tuyến',
                                subtitle: 'Tính toán vector chỉ phương, pháp tuyến vuông góc tim cầu và kiểm tra góc bằng DotProduct.',
                                manual: 'Kẻ đường phụ 2D đo góc thủ công từng nhịp trên mặt bằng cầu cong.',
                                pro: 'Dùng Normalize(), CrossProduct() với BasisZ và math.radians() để tính góc xiên chính xác.',
                                svg: 'curve_vector', svgCap: 'Hệ vector trực giao BasisX, BasisY & Góc xiên Skew',
                                theory: `<p>Để tìm phương xà mũ trụ vuông góc tim cầu, dùng tích có hướng: <code>normal = DB.XYZ.BasisZ.CrossProduct(tangent).Normalize()</code>. Kiểm tra vuông góc bằng <code>tangent.DotProduct(normal) == 0</code>.</p>`,
                                pitfall: 'Nếu truyền góc độ (ví dụ 18.0) trực tiếp vào Revit API thay vì math.radians(18.0), trụ cầu sẽ bị xoay loạn 18 radian (~1031 độ)!',
                                snippetTitle: 'bai_2_1_vector_xyz.py',
                                snippet: `import math\nfrom pyrevit import DB\ntangent = (p2 - p1).Normalize()\nnormal = DB.XYZ.BasisZ.CrossProduct(tangent).Normalize()\nskew_rad = math.radians(18.0)`,
                                quiz: { q: 'Hai vector vuông góc với nhau có kết quả DotProduct() bằng bao nhiêu?', opts: ['1.0', '0.0', '-1.0', '90.0'], ans: 1, exp: 'Tích vô hướng (DotProduct) của hai vector vuông góc luôn bằng 0.' },
                                qaqc: ['Vector tiếp tuyến đã được .Normalize()', 'Kiểm tra vuông góc bằng DotProduct() ≈ 0', 'Tất cả góc truyền vào API đều ở đơn vị Radian'],
                                video: [
                                    { t: '1. Chuẩn hóa Vector', d: 'Luôn gọi .Normalize() đưa độ dài vector về 1.0.' },
                                    { t: '2. CrossProduct tìm pháp tuyến', d: 'BasisZ.CrossProduct(tangent) cho ngay hướng vuông góc tim cầu.' },
                                    { t: '3. DotProduct kiểm tra góc', d: 'Hai vector vuông góc có tích vô hướng bằng 0.' },
                                    { t: '4. Đơn vị góc Radian', d: 'Luôn dùng math.radians() trước khi truyền vào Revit API.' }
                                ],
                                yt: [{ t: 'Revit API XYZ Vector Math', q: 'Revit API XYZ CrossProduct DotProduct python' }],
                                inputs: [
                                    { name: 'input_vector_bai_2_1.csv', type: 'CSV', content: 'Pier,X1,Y1,X2,Y2,Skew\nP1,0,0,30,15,18\n', mime: 'text/csv', bom: true },
                                    { name: 'input_timcau_bai_2_1.dxf', type: 'CAD DXF', content: makeDXF('2_1'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_bai_2_1.py', type: 'Starter Python', content: 'import math\nfrom pyrevit import DB\n# TODO: Normalize, CrossProduct, DotProduct, math.radians\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Chuẩn hóa vector bằng `.Normalize()`.', 'Tìm vector vuông góc bằng `.CrossProduct()`.', 'Đổi góc Skew sang radian bằng `math.radians()`.'],
                                starter: `import math\nfrom pyrevit import DB\n# TODO: Tính tangent, normal và skew_rad\n`,
                                buggy: `tangent = p2 - p1\nskew = 18.0`,
                                perfect: `import math\nfrom pyrevit import DB\ntangent = (p2 - p1).Normalize()\nnormal = DB.XYZ.BasisZ.CrossProduct(tangent).Normalize()\ncheck = tangent.DotProduct(normal)\nskew_rad = math.radians(18.0)`,
                                rubric: [
                                    { l: 'Chuẩn hóa .Normalize()', w: 30, fn: c => /\.Normalize\s*\(/.test(c), h: 'Gọi (p2 - p1).Normalize()' },
                                    { l: 'Tìm pháp tuyến .CrossProduct()', w: 40, fn: c => /\.CrossProduct\s*\(/.test(c), h: 'DB.XYZ.BasisZ.CrossProduct(tangent)' },
                                    { l: 'Đổi sang radian math.radians()', w: 30, fn: c => /math\.radians\s*\(/.test(c), h: 'Dùng math.radians(18.0)' }
                                ]
                            },
                            {
                                id: '1.4', title: 'Rải Trụ Cầu & Gối Cầu dọc Đường Cong 3D (ComputeDerivatives)',
                                subtitle: 'Trích xuất đồng thời tọa độ và hướng tiếp tuyến dọc tim cầu cong bằng ComputeDerivatives(t, True).',
                                manual: 'Chia đoạn thủ công trên cung tròn và xoay từng trụ cầu theo mắt thường.',
                                pro: 'Gọi curve.ComputeDerivatives(ratio, True) để lấy Origin + BasisX rồi cộng góc Skew.',
                                svg: 'curve_vector', svgCap: 'Rải trụ cầu dọc tim cong bằng ComputeDerivatives()',
                                theory: `<p><code>deriv = curve.ComputeDerivatives(ratio, True)</code> nhận tỷ lệ chuẩn hóa <code>0.0 → 1.0</code>, trả về <code>Transform</code> chứa <code>deriv.Origin</code> và <code>deriv.BasisX</code>.</p>`,
                                pitfall: 'Chú ý trong Python 2.7 (IronPython trên pyRevit), phép chia i / (count - 1) giữa 2 số nguyên sẽ ra 0! Luôn ép kiểu float(i) / (count - 1).',
                                snippetTitle: 'bai_2_2_rai_tru_cong.py',
                                snippet: `for i in range(pier_count):\n    ratio = float(i) / (pier_count - 1)\n    deriv = curve.ComputeDerivatives(ratio, True)\n    pt = deriv.Origin\n    angle = math.atan2(deriv.BasisX.Y, deriv.BasisX.X) + math.radians(skew_deg)`,
                                quiz: { q: 'Tham số True thứ 2 trong curve.ComputeDerivatives(ratio, True) có ý nghĩa gì?', opts: ['Xoay ngược chiều kim đồng hồ', 'Dùng tham số chuẩn hóa (Normalized) trong đoạn [0.0, 1.0]', 'Tự động làm tròn tọa độ', 'Chuyển đổi sang mét'], ans: 1, exp: 'normalized=True cho phép truyền tỷ lệ 0.0 (đầu đường) đến 1.0 (cuối đường) bất kể độ dài đường cong.' },
                                qaqc: ['Ép kiểu float(i) tránh lỗi chia số nguyên', 'Truyền True vào tham số thứ 2 của ComputeDerivatives', 'Đã cộng đúng góc Skew theo radian'],
                                video: [
                                    { t: '1. Chia lý trình 0.0 → 1.0', d: 'Tính ratio = float(i) / (count - 1).' },
                                    { t: '2. ComputeDerivatives(ratio, True)', d: 'Tham số True bật chế độ tỷ lệ chuẩn hóa an toàn.' },
                                    { t: '3. Lấy Origin & BasisX', d: 'Origin là tâm trụ, BasisX là hướng tiếp tuyến tim cầu.' },
                                    { t: '4. Cộng góc xiên Skew', d: 'Tính góc xoay tổng bằng math.atan2() + math.radians(skew).' }
                                ],
                                yt: [{ t: 'Revit API Curve ComputeDerivatives', q: 'Revit API Curve ComputeDerivatives python' }],
                                inputs: [
                                    { name: 'input_lytrinh_bai_2_2.csv', type: 'CSV', content: 'Ratio,Pier,Skew\n0.0,M1,15\n0.5,P1,15\n1.0,M2,15\n', mime: 'text/csv', bom: true },
                                    { name: 'input_cong_bai_2_2.dxf', type: 'CAD DXF', content: makeDXF('2_2'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_bai_2_2.py', type: 'Starter Python', content: 'import math\n# TODO: ComputeDerivatives(ratio, True), Origin, BasisX, atan2\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Gọi `ComputeDerivatives(ratio, True)`.', 'Lấy `.Origin` và `.BasisX`.', 'Tính góc bằng `math.atan2()` và `math.radians()`.'],
                                starter: `import math\nfor i in range(5):\n    # TODO: Tính ratio và gọi ComputeDerivatives\n    pass\n`,
                                buggy: `pt = curve.Evaluate(i, False)`,
                                perfect: `import math\nfor i in range(5):\n    ratio = float(i) / 4.0\n    deriv = curve.ComputeDerivatives(ratio, True)\n    pt = deriv.Origin\n    ang = math.atan2(deriv.BasisX.Y, deriv.BasisX.X) + math.radians(15.0)`,
                                rubric: [
                                    { l: 'Gọi ComputeDerivatives(..., True)', w: 40, fn: c => /ComputeDerivatives\s*\([^,]+,\s*True\s*\)/.test(c), h: 'Truyền True ở tham số thứ 2' },
                                    { l: 'Lấy .Origin và .BasisX', w: 30, fn: c => /\.Origin/.test(c) && /\.BasisX/.test(c), h: 'deriv.Origin và deriv.BasisX' },
                                    { l: 'Tính góc bằng math.atan2() & math.radians()', w: 30, fn: c => /math\.atan2/.test(c) && /math\.radians/.test(c), h: 'math.atan2(Y, X) + math.radians(skew)' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 3: Kết Cấu Biến Thiên & Free-Form Rebar',
                        lessons: [
                            {
                                id: '1.5', title: 'Điều khiển Adaptive Component dựng Dầm Hộp & Tường Cánh',
                                subtitle: 'Dùng AdaptiveComponentInstanceUtils đặt đốt dầm hộp biến thiên và gán tọa độ 3D cho từng Placement Point.',
                                manual: 'Tạo hàng chục Family riêng cho từng đốt đúc hẫng có chiều cao thay đổi.',
                                pro: 'Dùng 1 Adaptive Family duy nhất, gọi CreateAdaptiveComponentInstance() và gán .Position cho từng điểm.',
                                svg: 'freeform', svgCap: 'Điều khiển 4 điểm Adaptive bằng API',
                                theory: `<p>Dùng <code>AdaptiveComponentInstanceUtils.CreateAdaptiveComponentInstance(doc, sym)</code> rồi lấy danh sách điểm bằng <code>GetInstancePlacementPointElementRefIds(inst)</code> để gán <code>doc.GetElement(pid).Position = xyz</code>.</p>`,
                                pitfall: 'Thứ tự danh sách điểm pts phải khớp tuyệt đối thứ tự đánh số Adaptive Point (1 → 2 → 3 → 4) trong Family, nếu ngược sẽ làm khối dầm hộp bị xoắn vỏ đỗ (self-intersecting solid).',
                                snippetTitle: 'bai_3_1_adaptive_api.py',
                                snippet: `with revit.Transaction("Dat Adaptive"):\n    if not sym.IsActive: sym.Activate()\n    inst = DB.AdaptiveComponentInstanceUtils.CreateAdaptiveComponentInstance(doc, sym)\n    ids = DB.AdaptiveComponentInstanceUtils.GetInstancePlacementPointElementRefIds(inst)\n    for pid, xyz in zip(ids, pts): doc.GetElement(pid).Position = xyz`,
                                quiz: { q: 'Để đặt một Adaptive Family bằng Revit API, cần gọi phương thức nào?', opts: ['doc.Create.NewFamilyInstance()', 'AdaptiveComponentInstanceUtils.CreateAdaptiveComponentInstance()', 'DB.Family.Create()', 'DB.DirectShape.CreateElement()'], ans: 1, exp: 'Adaptive Family bắt buộc khởi tạo qua AdaptiveComponentInstanceUtils.' },
                                qaqc: ['Khởi tạo qua AdaptiveComponentInstanceUtils', 'Thứ tự điểm khớp Placement Points 1..N', 'Không bị lỗi khối xoắn (Self-intersecting form)'],
                                video: [
                                    { t: '1. Nguyên lý Adaptive Component', d: '1 Family tự biến hình theo chuỗi tọa độ 3D.' },
                                    { t: '2. CreateAdaptiveComponentInstance', d: 'Không dùng NewFamilyInstance cho Adaptive Family.' },
                                    { t: '3. Lấy ID điểm thích ứng', d: 'Gọi GetInstancePlacementPointElementRefIds(inst).' },
                                    { t: '4. Gán .Position = xyz', d: 'Di chuyển từng điểm về đúng tọa độ đốt dầm hộp.' }
                                ],
                                yt: [{ t: 'AdaptiveComponentInstanceUtils Revit API', q: 'Revit API AdaptiveComponentInstanceUtils python' }],
                                inputs: [
                                    { name: 'input_adaptive_bai_3_1.csv', type: 'CSV', content: 'Pt,X,Y,Z\n1,0,-6,10\n2,0,6,10\n3,4,6,10.1\n4,4,-6,10.1\n', mime: 'text/csv', bom: true },
                                    { name: 'input_damhop_bai_3_1.dxf', type: 'CAD DXF', content: makeDXF('3_1'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_bai_3_1.py', type: 'Starter Python', content: 'from pyrevit import revit, DB\n# TODO: CreateAdaptiveComponentInstance, GetInstancePlacementPointElementRefIds, .Position\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Mở `Transaction` và gọi `.Activate()`.', 'Tạo đối tượng bằng `CreateAdaptiveComponentInstance`.', 'Lấy điểm bằng `GetInstancePlacementPointElementRefIds` và gán `.Position`.'],
                                starter: `from pyrevit import revit, DB\n# TODO: Đặt đốt dầm hộp Adaptive\n`,
                                buggy: `inst = doc.Create.NewFamilyInstance(pts[0], sym, DB.Structure.StructuralType.NonStructural)`,
                                perfect: `from pyrevit import revit, DB\nwith revit.Transaction("Adaptive"):\n    if not sym.IsActive: sym.Activate()\n    inst = DB.AdaptiveComponentInstanceUtils.CreateAdaptiveComponentInstance(doc, sym)\n    ids = DB.AdaptiveComponentInstanceUtils.GetInstancePlacementPointElementRefIds(inst)\n    for pid, xyz in zip(ids, pts): doc.GetElement(pid).Position = xyz`,
                                rubric: [
                                    { l: 'Transaction & Activate()', w: 30, fn: c => /Transaction/.test(c) && /\.Activate/.test(c), h: 'Bọc trong Transaction và gọi sym.Activate()' },
                                    { l: 'CreateAdaptiveComponentInstance()', w: 35, fn: c => /CreateAdaptiveComponentInstance/.test(c), h: 'Dùng AdaptiveComponentInstanceUtils.CreateAdaptiveComponentInstance' },
                                    { l: 'GetInstancePlacementPointElementRefIds & .Position', w: 35, fn: c => /GetInstancePlacementPointElementRefIds/.test(c) && /\.Position\s*=/.test(c), h: 'Lấy ID điểm và gán .Position = xyz' }
                                ]
                            },
                            {
                                id: '1.6', title: 'Cốt thép tự do Rebar.CreateFreeForm() & Va chạm Solid Boolean',
                                subtitle: 'Sinh dải thép biến thiên cho trụ vát bằng Rebar.CreateFreeForm() và kiểm tra va chạm ống gen PT.',
                                manual: 'Tách từng thanh thép đơn lẻ và kiểm tra va chạm ống gen bằng mắt trên mặt cắt 2D.',
                                pro: 'Đóng gói List[IList[DB.Curve]], gọi Rebar.CreateFreeForm() và kiểm tra giao cắt bằng BooleanOperationsUtils (Intersect).',
                                svg: 'freeform', svgCap: 'Free-Form Rebar & Kiểm tra va chạm Solid Intersect',
                                theory: `<p>Truyền <code>List[IList[DB.Curve]]()</code> và biến <code>clr.Reference[DB.Structure.RebarFreeFormValidationResult]()</code> vào <code>DB.Structure.Rebar.CreateFreeForm()</code>.</p>`,
                                pitfall: 'Host Family (như Adaptive Pier) bắt buộc phải bật Can Host Rebar = Yes, nếu không Rebar.CreateFreeForm() sẽ báo lỗi ArgumentException ngay lập tức.',
                                snippetTitle: 'bai_3_2_freeform_rebar.py',
                                snippet: `import clr\nfrom System.Collections.Generic import List, IList\nwith revit.Transaction("FreeForm Rebar"):\n    sets = List[IList[DB.Curve]]()\n    for c in curves: sets.Add(List[DB.Curve]([c]))\n    err = clr.Reference[DB.Structure.RebarFreeFormValidationResult]()\n    DB.Structure.Rebar.CreateFreeForm(doc, bar_type, host, sets, err)`,
                                quiz: { q: 'Kiểu dữ liệu tập hợp nào bắt buộc phải truyền vào tham số curves của Rebar.CreateFreeForm()?', opts: ['Python list thông thường', 'System.Collections.Generic.List[IList[DB.Curve]]', 'Tuple of XYZ', 'Dictionary'], ans: 1, exp: 'Revit API trên .NET yêu cầu IList<IList<Curve>> chứ không nhận trực tiếp list lồng nhau của Python.' },
                                qaqc: ['Host đã bật Can Host Rebar = Yes', 'Đóng gói đúng List[IList[DB.Curve]]', 'Kiểm tra kết quả err == Success sau khi tạo'],
                                video: [
                                    { t: '1. Thép trụ vát & mố xiên', d: 'Chiều dài thanh thép thay đổi liên tục theo mặt vát.' },
                                    { t: '2. Đóng gói List[IList[DB.Curve]]', d: 'Dùng .NET Generic List thay cho Python list thường.' },
                                    { t: '3. Biến out clr.Reference', d: 'Nhận mã kiểm tra hợp lệ từ Revit API.' },
                                    { t: '4. Solid Intersect', d: 'Phát hiện va chạm giữa thép chủ và ống gen dự ứng lực.' }
                                ],
                                yt: [{ t: 'Revit API Rebar CreateFreeForm', q: 'Revit API Rebar CreateFreeForm python' }],
                                inputs: [
                                    { name: 'input_thep_bai_3_2.csv', type: 'CSV', content: 'Bar,X1,X2,Z\n1,-1.45,1.45,0.5\n2,-1.35,1.35,1.5\n', mime: 'text/csv', bom: true },
                                    { name: 'input_truvat_bai_3_2.dxf', type: 'CAD DXF', content: makeDXF('3_2'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_bai_3_2.py', type: 'Starter Python', content: 'import clr\nfrom System.Collections.Generic import List, IList\n# TODO: List[IList[DB.Curve]], clr.Reference, Rebar.CreateFreeForm\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Import `clr` và `List, IList`.', 'Đóng gói `List[IList[DB.Curve]]()`.', 'Khai báo `clr.Reference` và gọi `Rebar.CreateFreeForm()` trong `Transaction`.'],
                                starter: `import clr\nfrom System.Collections.Generic import List, IList\n# TODO: Tạo Free-Form Rebar\n`,
                                buggy: `rebar = DB.Structure.Rebar.CreateFreeForm(doc, bar_type, host, [curves])`,
                                perfect: `import clr\nfrom System.Collections.Generic import List, IList\nwith revit.Transaction("Rebar"):\n    sets = List[IList[DB.Curve]]()\n    for c in curves: sets.Add(List[DB.Curve]([c]))\n    err = clr.Reference[DB.Structure.RebarFreeFormValidationResult]()\n    rebar = DB.Structure.Rebar.CreateFreeForm(doc, bar_type, host, sets, err)`,
                                rubric: [
                                    { l: 'Đóng gói List[IList[DB.Curve]]', w: 35, fn: c => /List\s*\[\s*IList\s*\[\s*DB\.Curve\s*\]\s*\]/.test(c), h: 'Dùng List[IList[DB.Curve]]()' },
                                    { l: 'Biến clr.Reference & Transaction', w: 30, fn: c => /clr\.Reference/.test(c) && /Transaction/.test(c), h: 'Bọc Transaction và khai báo err = clr.Reference[...]()' },
                                    { l: 'Gọi Rebar.CreateFreeForm()', w: 35, fn: c => /Rebar\.CreateFreeForm\s*\(/.test(c), h: 'DB.Structure.Rebar.CreateFreeForm(...)' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 4: Tự Động Hóa Hồ Sơ & Giao Diện WPF',
                        lessons: [
                            {
                                id: '1.7', title: 'Tự động Tạo Mặt Cắt ViewSection vuông góc Trụ Xoay Xiên',
                                subtitle: 'Dựng hệ trục Transform (BasisX, BasisY, BasisZ) cho BoundingBoxXYZ để sinh mặt cắt trụ xiên chuẩn 100%.',
                                manual: 'Kẻ mặt cắt bằng tay qua trụ xoay 28° làm kích thước trên bản vẽ bị méo.',
                                pro: 'Thiết lập Transform cho BoundingBoxXYZ tuân thủ quy tắc bàn tay phải rồi gọi ViewSection.CreateSection().',
                                svg: 'section_skew', svgCap: 'BoundingBoxXYZ xoay đồng bộ theo Trụ xiên 28°',
                                theory: `<p>Gán <code>t.BasisX = dir.Normalize()</code>, <code>t.BasisY = DB.XYZ.BasisZ</code> và <code>t.BasisZ = t.BasisX.CrossProduct(t.BasisY)</code> vào <code>bbox.Transform = t</code>.</p>`,
                                pitfall: 'Nếu BasisX, BasisY, BasisZ không tạo thành hệ trục trực chuẩn theo quy tắc bàn tay phải (Determinant = +1), Revit sẽ báo lỗi Transform is not orthonormal.',
                                snippetTitle: 'bai_4_1_viewsection_xien.py',
                                snippet: `t = DB.Transform.Identity; t.Origin = center\nt.BasisX = dir.Normalize(); t.BasisY = DB.XYZ.BasisZ\nt.BasisZ = t.BasisX.CrossProduct(t.BasisY)\nbbox = DB.BoundingBoxXYZ(); bbox.Transform = t\nbbox.Min = DB.XYZ(-w/2, -h/2, -d/2); bbox.Max = DB.XYZ(w/2, h/2, d/2)\nwith revit.Transaction("Section"): DB.ViewSection.CreateSection(doc, sec_type_id, bbox)`,
                                quiz: { q: 'Trong Transform của ViewSection, trục nào hướng thẳng đứng lên trên màn hình bản vẽ mặt cắt?', opts: ['BasisX', 'BasisY (= DB.XYZ.BasisZ)', 'BasisZ', 'Origin'], ans: 1, exp: 'Trong hệ tọa độ ViewSection: BasisX là phương ngang, BasisY là phương đứng lên trên, BasisZ là hướng nhìn.' },
                                qaqc: ['Hệ trục Transform tuân thủ quy tắc bàn tay phải', 'Đã thiết lập đủ bbox.Min và bbox.Max (tính bằng Feet)', 'Mặt cắt sinh ra song song tuyệt đối với cạnh trụ xiên'],
                                video: [
                                    { t: '1. Lỗi méo hình trên trụ xiên', d: 'Mặt cắt không vuông góc tim trụ làm sai lệch kích thước Dim.' },
                                    { t: '2. Dựng Transform 3 trục', d: 'BasisX chạy ngang trụ, BasisY hướng lên trời (BasisZ).' },
                                    { t: '3. Quy tắc bàn tay phải', d: 'BasisZ = BasisX.CrossProduct(BasisY).' },
                                    { t: '4. Gọi CreateSection()', d: 'Đặt Min/Max cho BoundingBoxXYZ và tạo mặt cắt trong Transaction.' }
                                ],
                                yt: [{ t: 'Revit API Create ViewSection', q: 'Revit API ViewSection CreateSection BoundingBoxXYZ python' }],
                                inputs: [
                                    { name: 'input_matcat_bai_4_1.csv', type: 'CSV', content: 'Pier,W,H,D,Skew\nP1,14,12,6,28\n', mime: 'text/csv', bom: true },
                                    { name: 'input_truxien_bai_4_1.dxf', type: 'CAD DXF', content: makeDXF('4_1'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_bai_4_1.py', type: 'Starter Python', content: 'from pyrevit import revit, DB\n# TODO: Transform, BoundingBoxXYZ, ViewSection.CreateSection\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Thiết lập `BasisX`, `BasisY`, `CrossProduct` cho `Transform`.', 'Gán `.Transform`, `.Min`, `.Max` cho `BoundingBoxXYZ`.', 'Gọi `ViewSection.CreateSection()` trong `Transaction`.'],
                                starter: `from pyrevit import revit, DB\n# TODO: Tạo ViewSection vuông góc trụ xiên\n`,
                                buggy: `bbox = DB.BoundingBoxXYZ()\nDB.ViewSection.CreateSection(doc, sec_id, bbox)`,
                                perfect: `from pyrevit import revit, DB\nt = DB.Transform.Identity; t.Origin = center\nt.BasisX = dir.Normalize(); t.BasisY = DB.XYZ.BasisZ\nt.BasisZ = t.BasisX.CrossProduct(t.BasisY)\nbbox = DB.BoundingBoxXYZ(); bbox.Transform = t\nbbox.Min = DB.XYZ(-5,-5,-3); bbox.Max = DB.XYZ(5,5,3)\nwith revit.Transaction("Sec"): DB.ViewSection.CreateSection(doc, sec_id, bbox)`,
                                rubric: [
                                    { l: 'Hệ trục Transform + CrossProduct', w: 35, fn: c => /BasisX/.test(c) && /CrossProduct/.test(c), h: 't.BasisZ = t.BasisX.CrossProduct(t.BasisY)' },
                                    { l: 'Cấu hình BoundingBoxXYZ (Transform, Min, Max)', w: 30, fn: c => /BoundingBoxXYZ/.test(c) && /\.Min/.test(c) && /\.Max/.test(c), h: 'Gán bbox.Transform, bbox.Min và bbox.Max' },
                                    { l: 'Transaction & ViewSection.CreateSection()', w: 35, fn: c => /Transaction/.test(c) && /ViewSection\.CreateSection/.test(c), h: 'Gọi DB.ViewSection.CreateSection() trong Transaction' }
                                ]
                            },
                            {
                                id: '1.8', title: 'IFailuresPreprocessor & Giao diện WPF (XAML) cho cả Team',
                                subtitle: 'Chặn bảng cảnh báo vàng khi chạy hàng loạt và đóng gói cửa sổ giao diện WPF chuyên nghiệp.',
                                manual: 'Bấm OK thủ công hàng trăm bảng Warning vàng và bắt đồng nghiệp tự sửa file code.',
                                pro: 'Viết lớp IFailuresPreprocessor bỏ qua Warning và tạo giao diện thân thiện bằng pyrevit.forms.WPFWindow.',
                                svg: 'wpf_failures', svgCap: 'IFailuresPreprocessor + WPFWindow (ui.xaml)',
                                theory: `<p>Kế thừa <code>DB.IFailuresPreprocessor</code> để lọc <code>FailureSeverity.Warning</code> và gọi <code>DeleteWarning(f)</code>. Kết hợp <code>forms.WPFWindow</code> + <code>ShowDialog()</code> để cả team không biết code vẫn dùng được tool.</p>`,
                                pitfall: 'Chỉ xóa cảnh báo mức Warning, tuyệt đối không nuốt lỗi đỏ (Error) vì sẽ gây mất đối tượng ngầm mà người dùng không hề hay biết.',
                                snippetTitle: 'bai_4_2_failures_wpf.py',
                                snippet: `class WarningSwallower(DB.IFailuresPreprocessor):\n    def PreprocessFailures(self, fa):\n        for f in fa.GetFailureMessages():\n            if f.GetSeverity() == DB.FailureSeverity.Warning: fa.DeleteWarning(f)\n        return DB.FailureProcessingResult.Continue\n\nclass BridgeUI(forms.WPFWindow):\n    def __init__(self, xaml): forms.WPFWindow.__init__(self, xaml)\nBridgeUI("ui.xaml").ShowDialog()`,
                                quiz: { q: 'Trong IFailuresPreprocessor, giá trị nào cần return để Revit tiếp tục hoàn tất Transaction?', opts: ['None', 'True', 'DB.FailureProcessingResult.Continue', 'DB.Result.Succeeded'], ans: 2, exp: 'PreprocessFailures bắt buộc trả về enum DB.FailureProcessingResult.Continue.' },
                                qaqc: ['Chỉ xóa FailureSeverity.Warning, giữ nguyên Error', 'Trả về DB.FailureProcessingResult.Continue', 'Đóng gói file ui.xaml cùng thư mục .pushbutton'],
                                video: [
                                    { t: '1. Chặn Warning ngầm', d: 'Gắn IFailuresPreprocessor vào Transaction.GetFailureHandlingOptions().' },
                                    { t: '2. Không che giấu lỗi đỏ', d: 'Chỉ DeleteWarning() cho mức FailureSeverity.Warning.' },
                                    { t: '3. Giao diện WPF XAML', d: 'Kế thừa forms.WPFWindow và nạp file ui.xaml.' },
                                    { t: '4. Đóng gói .pushbutton', d: 'Chia sẻ qua Git/Server công ty để cả phòng bấm Reload dùng ngay.' }
                                ],
                                yt: [{ t: 'pyRevit WPFWindow & IFailuresPreprocessor', q: 'pyRevit WPFWindow XAML tutorial' }],
                                inputs: [
                                    { name: 'ui_mau_bai_4_2.xaml', type: 'WPF XAML', content: '<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation" Title="Bridge Tool" Height="200" Width="340"><StackPanel Margin="12"><TextBox Name="txt_skew" Text="15"/><Button Content="Run" Click="btn_run"/></StackPanel></Window>', mime: 'application/xml', bom: false },
                                    { name: 'input_log_bai_4_2.csv', type: 'CSV', content: 'Warning,Severity\nDuplicate,Warning\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_bai_4_2.py', type: 'Starter Python', content: 'from pyrevit import DB, forms\n# TODO: IFailuresPreprocessor, FailureProcessingResult.Continue, WPFWindow, ShowDialog\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Kế thừa `IFailuresPreprocessor`, gọi `DeleteWarning` và trả về `FailureProcessingResult.Continue`.', 'Kế thừa `forms.WPFWindow` và hiển thị bằng `.ShowDialog()`.'],
                                starter: `from pyrevit import DB, forms\n# TODO: Viết WarningSwallower và BridgeUI\n`,
                                buggy: `class WarningSwallower(DB.IFailuresPreprocessor):\n    def PreprocessFailures(self, fa): pass`,
                                perfect: `from pyrevit import DB, forms\nclass WarningSwallower(DB.IFailuresPreprocessor):\n    def PreprocessFailures(self, fa):\n        for f in fa.GetFailureMessages():\n            if f.GetSeverity() == DB.FailureSeverity.Warning: fa.DeleteWarning(f)\n        return DB.FailureProcessingResult.Continue\nclass BridgeUI(forms.WPFWindow):\n    def __init__(self, x): forms.WPFWindow.__init__(self, x)\nBridgeUI("ui.xaml").ShowDialog()`,
                                rubric: [
                                    { l: 'IFailuresPreprocessor + DeleteWarning + Continue', w: 50, fn: c => /IFailuresPreprocessor/.test(c) && /DeleteWarning/.test(c) && /Continue/.test(c), h: 'Bắt buộc return DB.FailureProcessingResult.Continue' },
                                    { l: 'WPFWindow + ShowDialog()', w: 50, fn: c => /WPFWindow/.test(c) && /ShowDialog/.test(c), h: 'Kế thừa forms.WPFWindow và gọi .ShowDialog()' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 5: Bản vẽ Tự động, Đồng bộ Excel, Event Hooks & Triển khai Công ty',
                        lessons: [
                            {
                                id: '1.9', title: 'Tự động Tạo Sheet, Đặt Viewport, Auto-Tag & Xuất PDF/DWG hàng loạt',
                                subtitle: 'Tự động hóa 90% công đoạn dàn trang Shop Drawing cầu/nhà cao tầng và đặt tên file xuất chuẩn ISO 19650.',
                                manual: 'Tạo tay 80 bản vẽ Sheet, kéo từng View vào khung tên, gõ Tag thủ công và đổi tên từng file PDF khi phát hành.',
                                pro: 'Dùng ViewSheet.Create(), Viewport.Create(), IndependentTag.Create() và doc.Export() xuất hàng loạt PDF/DWG chuẩn mã ISO 19650 trong 15 giây.',
                                svg: 'auto_sheet_tag', svgCap: 'Auto-Sheet → Viewport Placement → IndependentTag → Batch Export PDF/DWG',
                                theory: `<p>Giai đoạn triển khai bản vẽ (Documentation) chiếm tới 40% giờ công của kỹ sư BIM. Với Revit API, bạn có thể tự động hóa trọn gói: <code>DB.ViewSheet.Create(doc, titleblock_id)</code> để tạo khung tên theo danh mục bản vẽ, <code>DB.Viewport.Create(doc, sheet.Id, view.Id, pt)</code> để đặt đúng tâm khung tên, <code>DB.IndependentTag.Create(...)</code> để gắn Tag tự động cho 28 cọc D1000 / 16 dầm I33, và xuất PDF/DWG theo quy tắc <code>HTC-BCM-BR-KM13+593-DR-S-0001.pdf</code>.</p>`,
                                pitfall: 'Viewport.Create() sẽ báo lỗi nếu View đó đã được đặt trên một Sheet khác. Luôn kiểm tra DB.Viewport.CanAddViewToSheet(doc, sheet.Id, view.Id) trước khi đặt.',
                                snippetTitle: 'bai_5_1_autosheet_tag_export.py',
                                snippet: `from pyrevit import revit, DB\ndoc = revit.doc\nwith revit.Transaction("Auto Sheet & Viewport"):\n    sheet = DB.ViewSheet.Create(doc, tb_id)\n    sheet.SheetNumber = "BR-S-001"\n    sheet.Name = "MAT BANG COC MO M1 - CAU HO VOI"\n    if DB.Viewport.CanAddViewToSheet(doc, sheet.Id, view.Id):\n        DB.Viewport.Create(doc, sheet.Id, view.Id, DB.XYZ(1.2, 0.8, 0))\n    DB.IndependentTag.Create(doc, view.Id, DB.Reference(elem), False, DB.TagMode.TM_ADDBY_CATEGORY, DB.TagOrientation.Horizontal, pt)`,
                                quiz: { q: 'Phương thức nào giúp kiểm tra an toàn xem một View có thể đặt lên Sheet mà không gây crash hay không?', opts: ['View.IsPlaced()', 'DB.Viewport.CanAddViewToSheet(doc, sheetId, viewId)', 'Sheet.CheckView()', 'doc.CanPlaceViewport()'], ans: 1, exp: 'DB.Viewport.CanAddViewToSheet() kiểm tra trực tiếp xem View chưa nằm trên Sheet khác và hợp lệ để đặt.' },
                                qaqc: ['Kiểm tra Viewport.CanAddViewToSheet() trước khi đặt View', 'Gán SheetNumber & SheetName đúng danh mục MIDP/ISO 19650', 'Bọc toàn bộ bước tạo Sheet & Tag trong Transaction'],
                                video: [
                                    { t: '1. Tạo Sheet hàng loạt từ danh mục', d: 'Dùng ViewSheet.Create() đọc số hiệu & tên bản vẽ từ CSV/Excel.' },
                                    { t: '2. Đặt Viewport chính giữa khung tên', d: 'Kiểm tra CanAddViewToSheet() rồi tính tọa độ tâm TitleBlock.' },
                                    { t: '3. Auto-Tag cấu kiện cầu', d: 'Dùng IndependentTag.Create() gắn nhãn 28 cọc & 16 dầm I33 tự động.' },
                                    { t: '4. Xuất PDF/DWG chuẩn ISO 19650', d: 'Xuất hàng loạt với PDFExportOptions / DWGExportOptions.' }
                                ],
                                yt: [{ t: 'pyRevit Auto Create Sheets & Viewports', q: 'pyRevit ViewSheet Create Viewport IndependentTag tutorial' }],
                                inputs: [
                                    { name: 'danh_muc_ban_ve_1_9.csv', type: 'CSV Danh mục Sheet', content: 'SheetNumber,SheetName,ViewName\nBR-S-001,MAT BANG COC MO M1,Plan_M1_Piles\nBR-S-002,MAT CAT DOC CAU HO VOI,Sec_Longitudinal\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_bai_1_9.py', type: 'Starter Python', content: 'from pyrevit import revit, DB\n# TODO: ViewSheet.Create, CanAddViewToSheet, Viewport.Create, IndependentTag.Create\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Tạo Sheet mới bằng `DB.ViewSheet.Create` trong `Transaction`.', 'Kiểm tra `CanAddViewToSheet` rồi đặt View bằng `DB.Viewport.Create`.', 'Gắn Tag tự động bằng `DB.IndependentTag.Create`.'],
                                starter: `from pyrevit import revit, DB\n# TODO: Tạo Sheet, kiểm tra CanAddViewToSheet, đặt Viewport và gắn IndependentTag\n`,
                                buggy: `sheet = DB.ViewSheet.Create(doc, tb_id)\nDB.Viewport.Create(doc, sheet.Id, view.Id, pt)`,
                                perfect: `from pyrevit import revit, DB\ndoc = revit.doc\nwith revit.Transaction("Auto Sheet & Tag"):\n    sheet = DB.ViewSheet.Create(doc, tb_id)\n    if DB.Viewport.CanAddViewToSheet(doc, sheet.Id, view.Id):\n        DB.Viewport.Create(doc, sheet.Id, view.Id, DB.XYZ(1.0, 0.7, 0))\n    DB.IndependentTag.Create(doc, view.Id, DB.Reference(el), False, DB.TagMode.TM_ADDBY_CATEGORY, DB.TagOrientation.Horizontal, pt)`,
                                rubric: [
                                    { l: 'Transaction + ViewSheet.Create', w: 35, fn: c => /Transaction/.test(c) && /ViewSheet\.Create/.test(c), h: 'Bọc DB.ViewSheet.Create() trong Transaction' },
                                    { l: 'CanAddViewToSheet + Viewport.Create', w: 35, fn: c => /CanAddViewToSheet/.test(c) && /Viewport\.Create/.test(c), h: 'Kiểm tra CanAddViewToSheet trước khi gọi Viewport.Create' },
                                    { l: 'Gắn Tag bằng IndependentTag.Create', w: 30, fn: c => /IndependentTag\.Create/.test(c), h: 'Sử dụng DB.IndependentTag.Create() để gắn Tag tự động' }
                                ]
                            },
                            {
                                id: '1.10', title: 'Đồng bộ Dữ liệu 2 Chiều Revit ↔ Excel/CSV cho BOQ & Shared Parameters',
                                subtitle: 'Đẩy dữ liệu từ bảng Excel 06.THKL / WBS vào hàng ngàn cấu kiện Revit và xuất ngược BOQ đối soát trong 3 giây.',
                                manual: 'Ngồi gõ tay mã đợt đổ HTC_WBS_PourSeq, Uniclass và mác bê tông cho 2,000 cấu kiện dẫn tới sai sót và bỏ trống dữ liệu.',
                                pro: 'Đọc file CSV/Excel bằng module csv/openpyxl, tìm cấu kiện theo ElementId/Mark và cập nhật hàng loạt bằng LookupParameter().Set() trong 1 Transaction.',
                                svg: 'revit_excel_sync', svgCap: 'Revit ElementId / Mark ↔ CSV/Excel BOQ & WBS Bidirectional Sync',
                                theory: `<p>Trong dự án thật, kỹ sư QS và BIM Coordinator thường xử lý dữ liệu WBS, mã dự toán và đợt đổ trên Excel. Script đồng bộ 2 chiều giúp: <strong>(1) Export</strong> toàn bộ <code>ElementId</code>, <code>Mark</code>, <code>Volume</code> (quy đổi <code>* 0.0283168</code> từ ft³ sang m³) ra CSV/Excel; <strong>(2) Import</strong> ngược lại cột <code>HTC_WBS_PourSeq</code> &amp; <code>HTC_ISO_Uniclass_Ss</code> bằng <code>el.LookupParameter(name).Set(val)</code> sau khi kiểm tra <code>param and not param.IsReadOnly</code>.</p>`,
                                pitfall: 'Không bao giờ gọi .Set() thẳng lên LookupParameter() mà không kiểm tra param is not None và not param.IsReadOnly — chỉ cần 1 cấu kiện thiếu biến là cả Transaction sẽ bị hủy.',
                                snippetTitle: 'bai_5_2_revit_excel_sync.py',
                                snippet: `import csv\nfrom pyrevit import revit, DB\ndoc = revit.doc\nwith open("wbs_sync.csv", "r") as f:\n    rows = list(csv.DictReader(f))\nwith revit.Transaction("Sync WBS from CSV"):\n    for r in rows:\n        el = doc.GetElement(DB.ElementId(int(r["ElementId"])))\n        if not el: continue\n        p = el.LookupParameter("HTC_WBS_PourSeq")\n        if p and not p.IsReadOnly:\n            p.Set(r["WBS_Pour"])`,
                                quiz: { q: 'Hệ số quy đổi thể tích nội bộ Revit (cubic feet) sang mét khối (m³) khi xuất BOQ ra Excel là bao nhiêu?', opts: ['0.3048', '0.092903', '0.0283168', '3.28084'], ans: 2, exp: '1 ft³ = 0.3048³ = 0.0283168 m³ (hoặc dùng DB.UnitUtils.ConvertFromInternalUnits với UnitTypeId.CubicMeters).' },
                                qaqc: ['Kiểm tra p is not None và not p.IsReadOnly trước khi Set()', 'Quy đổi chuẩn ft³ → m³ (0.0283168 hoặc UnitUtils)', 'Ghi log những ElementId không tìm thấy thay vì để crash'],
                                video: [
                                    { t: '1. Xuất bảng dữ liệu từ Revit ra CSV', d: 'Lấy ElementId, Category, Volume (m³) của toàn bộ cầu.' },
                                    { t: '2. Kỹ sư QS điền WBS & Uniclass trên Excel', d: 'Phân đợt đổ 05.TCTC cho M1, T1, T2, M2 cực nhanh trên Excel.' },
                                    { t: '3. Đọc ngược CSV bằng csv.DictReader', d: 'Tra cứu đối tượng bằng doc.GetElement(ElementId).' },
                                    { t: '4. Gán Parameter an toàn trong Transaction', d: 'Kiểm tra IsReadOnly rồi gọi p.Set(val) cho 1,000+ cấu kiện.' }
                                ],
                                yt: [{ t: 'pyRevit Read Write Excel CSV Parameters', q: 'pyRevit import export CSV Excel parameters tutorial' }],
                                inputs: [
                                    { name: 'wbs_sync_cau_suoi_cho.csv', type: 'CSV WBS Sync', content: 'ElementId,Zone,WBS_Pour,ConcreteGrade\n401201,T1-BeTru,DOT-01-T1,C30\n401202,T1-ThanTru,DOT-02-T1,C30\n401203,T1-XaMu,DOT-03-T1,C30\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_bai_1_10.py', type: 'Starter Python', content: 'import csv\nfrom pyrevit import revit, DB\n# TODO: csv.DictReader, GetElement, LookupParameter, IsReadOnly, .Set()\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Đọc dữ liệu bằng `csv.DictReader` (hoặc `csv.reader`).', 'Truy xuất cấu kiện bằng `doc.GetElement` và lấy tham biến bằng `LookupParameter`.', 'Kiểm tra `IsReadOnly` trước khi gọi `.Set()` bên trong `Transaction`.'],
                                starter: `import csv\nfrom pyrevit import revit, DB\n# TODO: Đọc CSV và cập nhật Shared Parameter hàng loạt an toàn\n`,
                                buggy: `for r in rows:\n    doc.GetElement(r["id"]).LookupParameter("WBS").Set(r["val"])`,
                                perfect: `import csv\nfrom pyrevit import revit, DB\ndoc = revit.doc\nwith open("wbs_sync.csv") as f:\n    rows = list(csv.DictReader(f))\nwith revit.Transaction("Sync CSV"):\n    for r in rows:\n        el = doc.GetElement(DB.ElementId(int(r["ElementId"])))\n        p = el.LookupParameter("HTC_WBS_PourSeq") if el else None\n        if p and not p.IsReadOnly:\n            p.Set(r["WBS_Pour"])`,
                                rubric: [
                                    { l: 'Đọc CSV bằng csv.DictReader / csv.reader', w: 25, fn: c => /csv\.(DictReader|reader)/.test(c), h: 'Dùng module csv.DictReader để đọc dữ liệu bảng' },
                                    { l: 'doc.GetElement + LookupParameter', w: 35, fn: c => /GetElement/.test(c) && /LookupParameter/.test(c), h: 'Lấy phần tử bằng doc.GetElement và gọi LookupParameter()' },
                                    { l: 'Kiểm tra IsReadOnly + .Set() trong Transaction', w: 40, fn: c => /Transaction/.test(c) && /IsReadOnly/.test(c) && /\.Set\(/.test(c), h: 'Bắt buộc kiểm tra not p.IsReadOnly trước khi gọi p.Set() trong Transaction' }
                                ]
                            },
                            {
                                id: '1.11', title: 'Event Hooks (doc-saving, doc-synced) & Kiểm soát QA/QC Tự động',
                                subtitle: 'Tạo "người gác cổng tự động" chặn lỗi Import CAD, sai Workset ngay thời điểm kỹ sư bấm Save hoặc Sync.',
                                manual: 'Đợi đến cuối tuần BIM Coordinator mở file lên Audit mới phát hiện Modeler đã Import 15 file CAD rác và vẽ sai Workset.',
                                pro: 'Đặt file hook doc-saving.py / doc-synced.py trong thư mục hooks/ của Extension để tự động cảnh báo hoặc ghi log QA/QC mỗi lần đồng bộ.',
                                svg: 'pyrevit_hooks', svgCap: 'pyRevit Event Hooks (hooks/doc-saving.py) → Real-Time QA/QC Guardrail',
                                theory: `<p><strong>pyRevit Hooks</strong> là vũ khí bí mật của các BIM Manager hàng đầu: chỉ cần tạo thư mục <code>hooks/</code> bên trong Extension và đặt file đúng tên sự kiện (như <code>doc-saving.py</code>, <code>doc-synced.py</code>, <code>command-before-exec[ID_FILE_IMPORT].py</code>). Khi kỹ sư bấm Import CAD, bạn có thể dùng <code>EXEC_PARAMS.event_args.Cancel = True</code> kèm hộp thoại <code>forms.alert()</code> nhắc nhở dùng <strong>Link CAD</strong> thay vì Import CAD!</p>`,
                                pitfall: 'Không bao giờ viết code chạy quá 1–2 giây trong hook doc-saving hoặc view-activated vì sẽ làm Revit bị giật lag liên tục khiến cả team tắt bỏ Extension.',
                                snippetTitle: 'hooks/command-before-exec[ID_FILE_IMPORT].py',
                                snippet: `from pyrevit import EXEC_PARAMS, forms\n# Chan tu dong lenh Import CAD de bao ve suc khoe mo hinh\nforms.alert(\n    "QUY DINH BIM: Cam dung Import CAD! Vui long su dung Link CAD.",\n    title="InfraBIM QA/QC Guardrail"\n)\nEXEC_PARAMS.event_args.Cancel = True`,
                                quiz: { q: 'Để hủy (chặn) một lệnh cấm như Import CAD trong hook command-before-exec của pyRevit, ta gán thuộc tính nào?', opts: ['doc.StopCommand()', 'EXEC_PARAMS.event_args.Cancel = True', 'return False', 'sys.exit(1)'], ans: 1, exp: 'Gán EXEC_PARAMS.event_args.Cancel = True sẽ hủy thực thi lệnh Revit ngay lập tức.' },
                                qaqc: ['Đặt đúng tên file hook trong thư mục hooks/', 'Thời gian thực thi hook < 0.5 giây để không gây lag', 'Thông báo rõ lý do và giải pháp thay thế cho Modeler'],
                                video: [
                                    { t: '1. Cơ chế thư mục hooks/ trong pyRevit', d: 'Tìm hiểu doc-saving, doc-synced và command-before-exec.' },
                                    { t: '2. Chặn lệnh Import CAD tự động', d: 'Dùng EXEC_PARAMS.event_args.Cancel = True.' },
                                    { t: '3. Tự động kiểm tra CAD & Warnings khi Sync', d: 'Đếm số lượng ImportInstance và ghi log lên server nội bộ.' },
                                    { t: '4. Nguyên tắc hiệu năng cho Hooks', d: 'Giữ hook siêu nhẹ dưới 0.5s để team yêu thích thay vì tắt đi.' }
                                ],
                                yt: [{ t: 'pyRevit Hooks Tutorial Block Import CAD', q: 'pyRevit hooks doc-saving command-before-exec tutorial' }],
                                inputs: [
                                    { name: 'starter_hook_1_11.py', type: 'Starter Hook', content: 'from pyrevit import EXEC_PARAMS, forms\n# TODO: Hien thi forms.alert() va gan EXEC_PARAMS.event_args.Cancel = True\n', mime: 'text/x-python', bom: false }
                                ],
                                reqs: ['Import `EXEC_PARAMS` và `forms` từ `pyrevit`.', 'Hiển thị thông báo hướng dẫn dùng `Link CAD` bằng `forms.alert()`.', 'Chặn lệnh bằng `EXEC_PARAMS.event_args.Cancel = True`.'],
                                starter: `from pyrevit import EXEC_PARAMS, forms\n# TODO: Viết hook chặn lệnh Import CAD và thông báo cho Modeler\n`,
                                buggy: `print("Khong duoc import CAD")`,
                                perfect: `from pyrevit import EXEC_PARAMS, forms\nforms.alert("Vui long dung Link CAD thay vi Import CAD!", title="QA/QC Guardrail")\nEXEC_PARAMS.event_args.Cancel = True`,
                                rubric: [
                                    { l: 'Import EXEC_PARAMS & forms từ pyrevit', w: 30, fn: c => /EXEC_PARAMS/.test(c) && /forms/.test(c), h: 'Cần import EXEC_PARAMS và forms từ pyrevit' },
                                    { l: 'Cảnh báo rõ ràng bằng forms.alert()', w: 30, fn: c => /forms\.alert/.test(c), h: 'Dùng forms.alert() thông báo cho người dùng' },
                                    { l: 'Chặn lệnh bằng event_args.Cancel = True', w: 40, fn: c => /event_args\.Cancel\s*=\s*True/.test(c), h: 'Gán EXEC_PARAMS.event_args.Cancel = True để hủy lệnh' }
                                ]
                            },
                            {
                                id: '1.12', title: 'Đóng gói Extension (.extension), Git Version & Triển khai Toàn Công ty',
                                subtitle: 'Biến các script lẻ thành bộ Toolbar mang thương hiệu công ty, tự động cập nhật qua Git cho 50+ kỹ sư.',
                                manual: 'Copy từng file .py qua Zalo/USB cho đồng nghiệp, mỗi lần sửa bug lại phải đi cài lại từng máy.',
                                pro: 'Tổ chức chuẩn .extension/.tab/.panel/.pushbutton + bundle.yaml, đẩy lên Git nội bộ và triển khai 1 dòng lệnh pyrevit extend cho toàn công ty.',
                                svg: 'pyrevit_git_deploy', svgCap: 'MyCompany.extension → Git Repo → pyrevit extend (Auto-Update 50+ Kỹ sư)',
                                theory: `<p>Để bộ tool sống bền trong doanh nghiệp, bạn cần cấu trúc chuẩn: <code>InfraBIM.extension/InfraBIM.tab/01_Bridge.panel/PlacePiles.pushbutton/</code> chứa <code>script.py</code>, <code>icon.png</code> (96×96px) và <code>bundle.yaml</code> (khai báo <code>title</code>, <code>tooltip</code>, <code>author</code>, <code>engine</code>). Khi đẩy lên GitLab/GitHub nội bộ, IT chỉ cần chạy 1 lệnh <code>pyrevit extend ui InfraBIM &lt;git_url&gt;</code> — mỗi sáng kỹ sư bấm <strong>Reload</strong> (hoặc bật Auto-Update) là toàn công ty có ngay phiên bản mới nhất.</p>`,
                                pitfall: 'Đừng trộn lẫn thư viện CPython (pandas/numpy) vào script mặc định IronPython mà quên khai báo #! python3 ở dòng đầu tiên — máy đồng nghiệp sẽ báo lỗi ImportError ngay lập tức.',
                                snippetTitle: 'bundle.yaml & pyrevit_deploy.bat',
                                snippet: `# bundle.yaml\ntitle: "Đặt Cọc\nVN-2000"\ntooltip: "Đặt tự động 28 cọc D1000 từ file CSV tọa độ VN-2000."\nauthor: "InfraBIM Team"\n\n# Lệnh triển khai cho toàn công ty (CLI):\npyrevit extend ui InfraBIM https://git.company.vn/bim/infrabim.extension.git\npyrevit extensions update InfraBIM`,
                                quiz: { q: 'Để chạy một script pyRevit sử dụng engine CPython 3 (hỗ trợ numpy/pandas/openpyxl) thay vì IronPython mặc định, ta thêm dòng nào lên đầu file script.py?', opts: ['# use python3', '#! python3', 'import cpython3', 'engine = 3'], ans: 1, exp: 'Thêm shebang #! python3 ở dòng đầu tiên sẽ kích hoạt CPython 3 engine tích hợp sẵn trong pyRevit.' },
                                qaqc: ['Đúng hậu tố thư mục .extension → .tab → .panel → .pushbutton', 'Có đủ script.py, bundle.yaml và icon.png (96x96)', 'Quản lý mã nguồn bằng Git và có file CHANGELOG phiên bản'],
                                video: [
                                    { t: '1. Cấu trúc thư mục chuẩn pyRevit', d: '.extension → .tab → .panel → .pushbutton.' },
                                    { t: '2. Khai báo metadata bằng bundle.yaml', d: 'Tùy biến tiêu đề 2 dòng, tooltip hướng dẫn và thứ tự nút bấm.' },
                                    { t: '3. Chọn IronPython vs CPython (#! python3)', d: 'Khi nào dùng IronPython (WPF/API nhanh) vs CPython (Excel/Data).' },
                                    { t: '4. Triển khai hàng loạt qua Git CLI', d: 'Dùng pyrevit extend ui để cài và cập nhật tự động cho 50+ máy.' }
                                ],
                                yt: [{ t: 'pyRevit Extension Structure & Deployment', q: 'pyRevit create extension bundle.yaml deploy git tutorial' }],
                                inputs: [
                                    { name: 'mau_bundle_1_12.yaml', type: 'YAML Config', content: 'title: "Auto\nBridge"\ntooltip: "Cong cu tu dong hoa cau duong"\nauthor: "InfraBIM"\n', mime: 'text/yaml', bom: false },
                                    { name: 'starter_deploy_1_12.txt', type: 'Khung bài làm', content: '# TODO: Viet duong dan thu muc .extension/.tab/.panel/.pushbutton, bundle.yaml va lenh pyrevit extend\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Viết đúng cấu trúc phân cấp 4 tầng: `.extension` → `.tab` → `.panel` → `.pushbutton`.', 'Khai báo nội dung cơ bản của `bundle.yaml` (`title`, `tooltip`, `author`).', 'Viết lệnh CLI `pyrevit extend` để cài đặt/cập nhật cho cả team từ Git.'],
                                starter: `# Cấu trúc Extension, bundle.yaml và lệnh triển khai pyRevit CLI:\n`,
                                buggy: `Copy file script.py vao Desktop roi gui qua Zalo cho moi nguoi.`,
                                perfect: `1. Cau truc: InfraBIM.extension/InfraBIM.tab/Bridge.panel/PlacePiles.pushbutton/ (chua script.py, icon.png, bundle.yaml)\n2. bundle.yaml:\ntitle: "Place Piles"\ntooltip: "Tu dong dat coc VN-2000"\nauthor: "InfraBIM"\n3. Trien khai CLI:\npyrevit extend ui InfraBIM https://git.company.vn/infrabim.extension.git`,
                                rubric: [
                                    { l: 'Đủ 4 cấp thư mục .extension/.tab/.panel/.pushbutton', w: 40, fn: c => /\.extension/i.test(c) && /\.tab/i.test(c) && /\.panel/i.test(c) && /\.pushbutton/i.test(c), h: 'Phải đủ 4 hậu tố: .extension, .tab, .panel, .pushbutton' },
                                    { l: 'Khai báo bundle.yaml (title & tooltip)', w: 30, fn: c => /bundle\.yaml/i.test(c) && /title/i.test(c) && /tooltip/i.test(c), h: 'Cần có bundle.yaml với title và tooltip' },
                                    { l: 'Lệnh triển khai pyrevit extend', w: 30, fn: c => /pyrevit\s+extend/i.test(c), h: 'Dùng lệnh CLI pyrevit extend để triển khai qua Git' }
                                ]
                            }
                        ]
                    }
                ]
            },

            // KHÓA 2: REVIT CHUYÊN SÂU CHO KỸ SƯ CẦU ĐƯỜNG (5 MODULE — 12 BÀI)
            {
                id: 'bridge',
                badge: 'KHÓA 2 · CẦU ĐƯỜNG CHUYÊN SÂU',
                title: 'Revit chuyên sâu cho Kỹ sư Cầu Đường (Bridge Family & Chuẩn BIM)',
                shortTitle: 'Revit Cầu Đường',
                level: 'Kỹ sư Cầu Đường → BIM Bridge Specialist',
                theme: 'teal',
                icon: 'fa-archway',
                desc: 'Trọn bộ {lessonCount} bài thực chiến trực tiếp trên Hồ sơ TKKT Cầu Hố Voi (Km13+593.52 · 1×33m, B=25m, 16 dầm I33, 28 cọc D1000): đầy đủ 7 thư mục Drive (01.TONG QUAN → 07.PDF), Rebar & Coupler Family, Quản trị Parameter, Shop Drawing & đối soát BOQ 06.THKL.',
                tags: ['Cầu Hố Voi (1×33m · Thật)', '7 Thư mục HS TKKT', 'Rebar & Coupler Family', 'Quản trị Parameter', 'Đối soát 06.THKL'],
                sandboxSub: 'Dầm Hộp/I33 + Rebar & Coupler Calc',
                refSub: 'Công thức Family, Rebar/Coupler & Uniclass',
                reference: [
                    { name: 'Bán kính uốn cốt thép (TCVN 5574 / BS 8666)', desc: 'Đường kính trục uốn tối thiểu cho cốt thép gân CB400-V / B500B trong kết cấu cầu.', snippet: 'D <= 16mm: 4d | D >= 20mm: 7d (AASHTO LRFD: 6d với D<=25, 8d với D>=28)' },
                    { name: 'Công thức Lookup Table cho Coupler Family', desc: 'Tự động tra đường kính ngoài (OD) và chiều dài ống nối theo đường kính thanh thép trong Revit.', snippet: 'Coupler_OD = size_lookup(Lookup_Table, "Coupler_OD", 46 mm, Bar_Dia)' },
                    { name: 'Chiều dài cắt thanh thép có lắp Coupler', desc: 'Điều chỉnh chiều dài cắt khi đặt ống nối ren có khe hở tâm (Gap_Center).', snippet: 'Bar_Cut_Adj = -0.5 * Gap_Center (Ren song song) | Kiểm tra End Treatment' },
                    { name: 'Công thức Chiều cao Đúc Hẫng Parabol', desc: 'Tính chiều cao đáy dầm hộp biến thiên từ giữa nhịp đến đỉnh trụ.', snippet: 'h(x) = H_mid + (H_pier - H_mid) * (x / L)^2' },
                    { name: 'Công thức Góc nghiêng Siêu cao (Superelevation)', desc: 'Quy đổi độ dốc ngang ic (%) sang góc xoay Rotation Angle cho Adaptive Profile.', snippet: 'Angle_Tilt = atan(Superelevation_Pct / 100)' },
                    { name: 'Công thức Chiều cao Tường cánh vát (Wingwall)', desc: 'Tự động tính cao độ đuôi tường cánh theo chiều dài và độ dốc ta-luy.', snippet: 'H_End = H_Start - L_Wing * tan(Slope_Angle)' },
                    { name: 'Revit Bridge Categories (Revit 2023+)', desc: 'Các Category gốc dành riêng cho cầu: Abutments, Piers, Bridge Framing, Bridge Decks, Bearings.', snippet: 'OST_BridgeAbutments | OST_BridgePiers | OST_BridgeFraming' },
                    { name: '4 Loại Parameter Revit (HTC-CAUHOVOI)', desc: 'Family (hình học nội bộ) | Project (lọc 1 file) | Shared (Tag & BOQ đa Link, GUID) | Global (khóa khe hở chung).', snippet: 'WBS_Pour -> Shared (Instance) | ExpJoint_Gap=40mm -> Global' },
                    { name: 'Uniclass 2015 — Cầu Đường (ISO 19650)', desc: 'Hệ thống mã phân loại quốc tế cho phần dưới, phần trên và cốt thép/coupler.', snippet: 'Ss_20_10 (Piles) | Ss_20_30 (Piers) | Ss_30_10 (Girders) | Pr_20_76 (Rebar/Coupler)' }
                ],
                modules: [
                    {
                        name: 'Module 1: Tổ chức Dự án & Civil 3D – Revit',
                        lessons: [
                            {
                                id: '2.1', title: 'Shared Coordinates (VN-2000), Worksets & Chiến lược Chia nhỏ Mô hình Cầu dài',
                                subtitle: 'Thiết lập tọa độ chung và chiến lược Model Breakdown (Substructure / Superstructure / Reinforcement) tránh nặng file.',
                                manual: 'Dựng toàn bộ cầu dài 1.5km kèm 100% cốt thép vào 1 file Revit duy nhất nặng 1.2GB gây treo máy.',
                                pro: 'Tách mô hình theo chiến lược Liên kết (Federated Model): Substructure.rvt, Superstructure.rvt, Rebar_Pier.rvt dùng chung Shared Coordinates.',
                                svg: 'wbs_iso', svgCap: 'Chiến lược chia nhỏ mô hình cầu dài (Model Breakdown)',
                                theory: `<p>Với cầu dài trên 300m, giữ dung lượng mỗi file Revit dưới <strong>250–350 MB</strong> bằng cách chia nhỏ thành: <strong>File Phối hợp (Master)</strong>, <strong>Kết cấu phần dưới (Mố/Trụ)</strong>, <strong>Kết cấu phần trên (Dầm/Bản mặt cầu)</strong> và <strong>File Cốt thép riêng theo từng trụ</strong>.</p>`,
                                pitfall: 'Không bao giờ đặt cốt thép 3D của hơn 5 trụ cầu lớn (có cọc khoan nhồi D1500–D2000) trong cùng 1 file Revit — chỉ riêng thanh thép xoắn và thép đai đã làm file vượt ngưỡng 400MB.',
                                snippetTitle: 'workset_and_breakdown_standard.txt',
                                snippet: `01_Shared_Levels_Grids (Workset gốc)\n02_Bridge_Substructure (Cọc, Bệ, Mố, Trụ)\n03_Bridge_Superstructure (Dầm I33/Hộp, Bản mặt cầu)\n04_Bridge_Bearings_Expansion (Gối cầu, Khe co giãn)\n05_Bridge_Reinforcement_PT (Cốt thép, Coupler & Ống gen PT)`,
                                quiz: { q: 'Ngưỡng dung lượng an toàn khuyến nghị cho mỗi file Revit cầu đường là bao nhiêu?', opts: ['Dưới 250–350 MB', '800 MB – 1.2 GB', 'Không giới hạn', 'Dưới 10 MB'], ans: 0, exp: 'Giữ mỗi file tách dưới 250–350 MB giúp mở, Sync Central và xuất bản vẽ ổn định.' },
                                qaqc: ['Đã tách riêng Substructure, Superstructure và Rebar', 'Tất cả file Link dùng chung Shared Coordinates VN-2000', 'Dung lượng mỗi file con dưới 300MB'],
                                video: [
                                    { t: '1. Tại sao phải chia file cầu dài?', d: 'Cốt thép 3D của 20 trụ cầu có thể chiếm hơn 80% dung lượng file.' },
                                    { t: '2. Master Coordinates File', d: 'Tạo 1 file gốc chứa Survey Point VN-2000 rồi Publish Coordinates.' },
                                    { t: '3. Phân chia Worksets chuẩn', d: 'Tách rõ phần dưới, phần trên, gối cầu và cốt thép.' },
                                    { t: '4. Link Revit by Shared Coordinates', d: 'Lắp ghép toàn cầu chính xác từng milimet.' }
                                ],
                                yt: [{ t: 'Revit Bridge Model Breakdown & Shared Coordinates', q: 'Revit bridge modeling workflow Civil 3D shared coordinates' }],
                                inputs: [
                                    { name: 'input_Workset_Bridge_2_1.csv', type: 'CSV Mẫu', content: 'WorksetName,Discipline,EditableByDefault\n01_Shared_Levels_Grids,BIM_Coord,No\n02_Bridge_Substructure,STR_Sub,Yes\n03_Bridge_Superstructure,STR_Super,Yes\n', mime: 'text/csv', bom: true },
                                    { name: 'input_tongmatbang_cau_2_1.dxf', type: 'CAD DXF', content: makeDXF('B2_1'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_breakdown_2_1.txt', type: 'Khung bài làm', content: '# TODO: Liệt kê 4 file tách mô hình và 4 Workset chuẩn cho cầu dài 800m\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Tách rõ ít nhất 3 nhóm file: `Substructure`, `Superstructure` và `Reinforcement`.', 'Khai báo cơ chế đồng bộ tọa độ `Shared Coordinates` (VN-2000).', 'Đề xuất phân chia `Workset` hợp lý.'],
                                starter: `# Đề xuất cấu trúc chia file cho cầu dài 800m:\n# TODO 1: Danh sách file tách (Substructure, Superstructure, Reinforcement)\n# TODO 2: Cách đồng bộ tọa độ\n`,
                                buggy: `Dựng hết tất cả cọc, mố, trụ, dầm và cốt thép vào chung 1 file Bridge_All.rvt duy nhất.`,
                                perfect: `1. Tách mô hình theo Federated Strategy:\n- PRJ-STR-Substructure.rvt (Cọc, Mố, Trụ)\n- PRJ-STR-Superstructure.rvt (Dầm, Bản mặt cầu)\n- PRJ-STR-Reinforcement.rvt (Cốt thép & Ống gen PT)\n2. Đồng bộ bằng Shared Coordinates (VN-2000) từ file Master.\n3. Phân chia Workset: 01_Levels_Grids, 02_Substructure, 03_Superstructure, 04_Rebar.`,
                                rubric: [
                                    { l: 'Tách Substructure / Superstructure / Reinforcement', w: 40, fn: c => /Substructure/i.test(c) && /Superstructure/i.test(c) && /(Rebar|Reinforcement)/i.test(c), h: 'Phải tách riêng Substructure, Superstructure và Reinforcement' },
                                    { l: 'Sử dụng Shared Coordinates (VN-2000)', w: 30, fn: c => /Shared\s*Coordinates|VN-2000/i.test(c), h: 'Nêu rõ dùng Shared Coordinates (VN-2000)' },
                                    { l: 'Cấu trúc Workset rõ ràng', w: 30, fn: c => /Workset/i.test(c), h: 'Đề xuất danh sách Workset quản lý' }
                                ]
                            },
                            {
                                id: '2.2', title: 'Đồng bộ Tim tuyến (Alignment), Trắc dọc & Siêu cao từ Civil 3D sang Revit',
                                subtitle: 'Xuất bảng tọa độ lý trình (Station, E, N, Z, Superelevation %) từ Civil 3D để dẫn hướng Family cầu trong Revit.',
                                manual: 'Đọc bản vẽ trắc dọc PDF rồi nhập tay từng cao độ đỉnh dầm vào Revit rất dễ sai sót.',
                                pro: 'Xuất bảng CSV (Station, East, North, Elev, Left_Slope, Right_Slope) từ Civil 3D và nạp trực tiếp vào Revit/Dynamo/pyRevit.',
                                svg: 'civil3d_flow', svgCap: 'Luồng dữ liệu Civil 3D (Alignment + Profile + Superelevation) → CSV → Revit',
                                theory: `<p>Revit không có công cụ thiết kế tim tuyến mạnh như Civil 3D. Quy trình chuẩn quốc tế là xuất <strong>Bảng tọa độ 3D theo bước lý trình (ví dụ mỗi 5m hoặc tại từng đốt đúc hẫng)</strong> kèm độ dốc siêu cao trái/phải <code>ic (%)</code>.</p>`,
                                pitfall: 'Đoạn chuyển tiếp siêu cao (Superelevation Transition) thường bị sai dấu (+/-) giữa lề trái và lề phải. Luôn kiểm tra hướng nhìn tăng lý trình (Up-station) trước khi nhập góc xoay vào Revit.',
                                snippetTitle: 'civil3d_alignment_export_schema.csv',
                                snippet: `Station_m,East_X_m,North_Y_m,Design_Z_m,Grade_Pct,Super_Left_Pct,Super_Right_Pct\n0.000,1223534.000,605910.000,12.500,2.50,-2.00,-2.00\n20.000,500119.500,1190204.200,13.000,2.50,3.50,-3.50`,
                                quiz: { q: 'Khi độ dốc siêu cao ic = 4%, công thức tính góc xoay Rotation Angle đúng trong Revit Family là gì?', opts: ['atan(4)', 'atan(4 / 100)', '4 * 3.14', 'sin(4)'], ans: 1, exp: 'Độ dốc 4% tương đương tan(α) = 0.04, nên α = atan(ic / 100) ≈ 2.29°.' },
                                qaqc: ['File CSV có đủ Station, East, North, Elevation, Superelevation', 'Kiểm tra cao độ mặt cầu tại 3 lý trình khớp trắc dọc Civil 3D', 'Góc xoay siêu cao đúng chiều dốc thoát nước'],
                                video: [
                                    { t: '1. Xuất Alignment & Profile', d: 'Dùng Toolbox Report trong Civil 3D xuất tọa độ 3D theo Station.' },
                                    { t: '2. Bảng Siêu cao (Superelevation)', d: 'Ghi nhận độ dốc ngang trái/phải chuyển từ mái 2% sang dốc 1 chiều 4–6%.' },
                                    { t: '3. Nạp vào Revit', d: 'Dựng đường cong 3D tham chiếu (Reference Spline) làm xương sống cho Adaptive Family.' },
                                    { t: '4. Kiểm tra sai số cao độ', d: 'Đối chiếu cao độ mặt cầu Revit với trắc dọc thiết kế Civil 3D.' }
                                ],
                                yt: [{ t: 'Civil 3D to Revit Bridge Alignment Workflow', q: 'Civil 3D to Revit bridge alignment superelevation' }],
                                inputs: [
                                    { name: 'input_Civil3D_Superelevation_2_2.csv', type: 'CSV Civil 3D', content: 'Station_m,East_X_m,North_Y_m,Design_Z_m,Super_Pct\n0,1223534,605910,12.5,-2.0\n25,500124,1190206,13.1,4.0\n50,500148,1190215,13.7,4.0\n', mime: 'text/csv', bom: true },
                                    { name: 'input_timtuyen_2_2.dxf', type: 'CAD DXF', content: makeDXF('B2_2'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_super_2_2.txt', type: 'Khung công thức', content: '# TODO: Viết công thức tính góc xoay Tilt_Angle từ độ dốc siêu cao Super_Pct (%)\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Xác định đủ 5 cột dữ liệu bắt buộc từ Civil 3D (`Station`, `East/X`, `North/Y`, `Elevation/Z`, `Superelevation`).', 'Viết công thức quy đổi độ dốc siêu cao `%` sang góc nghiêng bằng hàm `atan(...)`.'],
                                starter: `# TODO 1: Liệt kê các cột dữ liệu xuất từ Civil 3D\n# TODO 2: Công thức góc nghiêng siêu cao Angle = atan(...)\n`,
                                buggy: `Angle = Super_Pct * 100`,
                                perfect: `1. Các cột bắt buộc từ Civil 3D: Station, East (X), North (Y), Elevation (Z), Superelevation (%).\n2. Công thức góc xoay mặt cắt cầu trong Revit Family:\nAngle_Tilt = atan(Super_Pct / 100)`,
                                rubric: [
                                    { l: 'Đủ cột Station, X/Y/Z và Superelevation', w: 50, fn: c => /Station/i.test(c) && /Super/i.test(c) && /(Elev|Z)/i.test(c), h: 'Cần có Station, X, Y, Elevation (Z) và Superelevation' },
                                    { l: 'Công thức góc nghiêng atan(Super_Pct / 100)', w: 50, fn: c => /atan\s*\(.*100/i.test(c), h: 'Dùng hàm lượng giác atan(Super_Pct / 100)' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 2: Family Phần Dưới & Kết Cấu Móng Cầu',
                        lessons: [
                            {
                                id: '2.3', title: 'Family Mố Cầu (Abutment), Tường Cánh Vát & Nested Family Gối Cầu',
                                subtitle: 'Thiết lập khung Reference Planes, công thức góc vát tường cánh và lồng Nested Family Đá kê gối – Gối cầu.',
                                manual: 'Dựng mố cầu bằng Model In-Place không thể tái sử dụng và không thống kê được số lượng gối cầu.',
                                pro: 'Tạo Loadable Family (Category: Bridge Abutments) dùng công thức lượng giác tan() và lồng Nested Family gối cầu (Shared = Yes).',
                                svg: 'abutment', svgCap: 'Mố cầu tham biến, Tường cánh vát & Nested Family Gối cầu',
                                theory: `<p>Khi tạo Nested Family cho <strong>Gối cầu (Bearing)</strong> và <strong>Đá kê gối (Pedestal)</strong>, bắt buộc tick chọn thuộc tính <strong>Shared = Yes</strong> trong Family con để bảng thống kê (Schedule) của dự án tự động đếm được số lượng gối cầu.</p><div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
                                    <div class="font-extrabold text-teal-900 flex items-center gap-1.5"><i class="fa-solid fa-list-check"></i> Quy trình thao tác chuẩn Revit (Đúc kết thực chiến Mố cầu):</div>
                                    <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                        <li><strong>Kiểm tra đơn vị CAD thực tế trước khi lấy biên dạng:</strong> Không tin thông số Dimension Style trong CAD (dễ bị scale); dùng lệnh đo <code>Line</code> trực tiếp để xác nhận đúng <code>mm</code> hay <code>cm</code>, chọn <code>Origin to Origin</code> rồi <strong>xóa sạch file CAD</strong> trước khi Load vào Project.</li>
                                        <li><strong>Tạo vát dốc ngang 2% thoát nước trên đỉnh bệ/xà mũ mố:</strong> Chuyển sang mặt đứng <code>Back</code>, dựng <code>Void Extrusion</code> theo độ dốc 2% rồi dùng <code>Cut Geometry</code> cắt vát mặt trên; dựng Đá kê gối từ mặt đứng <code>Back</code> để bám chính xác bậc cao độ dốc 2% (tránh đặt phẳng trên mặt bằng gây lệch chiều cao gối).</li>
                                        <li><strong>Bê tông lót 100mm &amp; Join Geometry:</strong> Dùng <code>Set Work Plane</code> chọn đáy bệ móng, <code>Extrusion</code> mở rộng mỗi cạnh 100mm, dày 100mm (để <code>-100</code> đi xuống); sau đó bấm <code>Join Geometry</code> giữa thân mố và tường cánh để xóa đường nét phân cách giả trên mặt cắt.</li>
                                    </ol>
                                </div>`,
                                pitfall: 'Nếu quên bật Shared = Yes cho Nested Family Gối cầu trước khi load vào Mố cầu, bảng thống kê gối cầu toàn dự án sẽ trả về 0 và không Tag riêng được từng gối.',
                                snippetTitle: 'abutment_wingwall_formulas.txt',
                                snippet: `// Công thức chiều cao đuôi tường cánh vát:\nH_Wing_End = H_Wing_Start - L_Wing * tan(Slope_Angle)\n// Kiểm soát góc xiên bệ mố an toàn:\nSkew_Safe = if(Skew_Angle > 45°, 45°, Skew_Angle)`,
                                quiz: { q: 'Thuộc tính nào trong Family con (Gối cầu) giúp bảng Schedule dự án tự động thống kê được số lượng khi lồng vào Mố cầu?', opts: ['Always Vertical', 'Shared = Yes', 'Work Plane-Based', 'Room Calculation Point'], ans: 1, exp: 'Bật Shared = Yes cho phép Revit nhận diện và thống kê/Tag riêng lẻ đối tượng Nested Family.' },
                                qaqc: ['Flex thử 3 bộ thông số góc vát tường cánh không báo lỗi', 'Nested Family Gối cầu đã bật Shared = Yes', 'Category đặt đúng Bridge Abutments'],
                                video: [
                                    { t: '1. Khung Reference Planes', d: 'Dựng và khóa kích thước tim mố, bề rộng bệ, tường đỉnh trước khi tạo khối.' },
                                    { t: '2. Công thức Tường cánh vát', d: 'Dùng H_End = H_Start - L_Wing * tan(Slope_Angle) để không bao giờ lỗi hình.' },
                                    { t: '3. Nested Family Gối cầu', d: 'Tick Shared = Yes để thống kê riêng từng loại gối cao su bản thép / gối chậu.' },
                                    { t: '4. Flexing kiểm tra lỗi', d: 'Thử thay đổi tham số chiều cao, góc xiên trước khi load vào dự án.' }
                                ],
                                yt: [
                                    { t: 'Step 2: Dựng Mố 2 Đầu Cầu, Vát dốc 2% & Đá kê gối', url: 'https://www.youtube.com/watch?v=g5JP6wZ3sQ8', src: 'DeepBim (36p)' },
                                    { t: 'Buổi 5: Tạo Family Mố Cầu (Generic Model)', url: 'https://www.youtube.com/watch?v=DFfy1EcNzyY', src: 'AutoBIMer K02 (19p)' }
                                ],
                                inputs: [
                                    { name: 'input_thongso_MoCau_2_3.csv', type: 'CSV Thông số Mố', content: 'Param,Value,Unit\nH_Wing_Start,6500,mm\nL_Wing,4200,mm\nSlope_Angle,22,deg\n', mime: 'text/csv', bom: true },
                                    { name: 'input_mocau_2_3.dxf', type: 'CAD DXF', content: makeDXF('B2_3'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_formula_2_3.txt', type: 'Khung công thức', content: '// TODO: Viết công thức tính H_Wing_End và cách bật Shared cho Nested Family Gối cầu\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Viết công thức tính `H_Wing_End` dùng hàm `tan(...)`.', 'Viết điều kiện kiểm soát an toàn bằng hàm `if(...)`.', 'Nêu rõ thuộc tính `Shared = Yes` cho Nested Family Gối cầu để lên Schedule.'],
                                starter: `// TODO 1: H_Wing_End = ...\n// TODO 2: Kiểm soát if(...)\n// TODO 3: Thuộc tính bắt buộc của Nested Family\n`,
                                buggy: `H_Wing_End = H_Wing_Start + L_Wing`,
                                perfect: `H_Wing_End = H_Wing_Start - L_Wing * tan(Slope_Angle)\nSkew_Safe = if(Skew_Angle > 45°, 45°, Skew_Angle)\nNested Family Gối cầu bắt buộc bật Shared = Yes để lên bảng Schedule.`,
                                rubric: [
                                    { l: 'Công thức tường cánh dùng tan()', w: 40, fn: c => /tan\s*\(/i.test(c) && /-/.test(c), h: 'H_Wing_End = H_Wing_Start - L_Wing * tan(Slope_Angle)' },
                                    { l: 'Hàm điều kiện if() kiểm soát giới hạn', w: 30, fn: c => /if\s*\(/i.test(c), h: 'Thêm hàm if() giới hạn thông số tránh lỗi hình học' },
                                    { l: 'Thuộc tính Shared = Yes cho Nested Family', w: 30, fn: c => /Shared/i.test(c), h: 'Bật Shared = Yes trong Family con Gối cầu' }
                                ]
                            },
                            {
                                id: '2.4', title: 'Family Trụ Cầu (Pier), Xà Mũ, Cốt Thép & Ống Gen Dự Ứng Lực (PT Ducts)',
                                subtitle: 'Dựng trụ cầu chữ T/chữ H tham biến, tạo Family Neo dự ứng lực và ống gen PT 3D kiểm tra va chạm với thép xà mũ.',
                                manual: 'Vẽ ống gen dự ứng lực bằng đường nét 2D nên khi thi công ngoài công trường bị đụng cốt thép chủ xà mũ.',
                                pro: 'Dựng 3D PT Ducts bằng Sweep theo đường cong cáp, gắn Family Neo (Anchorage) & Coupler để kiểm tra va chạm 3D.',
                                svg: 'pier_pt', svgCap: 'Mặt cắt Trụ cầu, Xà mũ, Ống gen PT, Hốc neo & Coupler so le',
                                theory: `<p>Trong Revit, để bố trí cốt thép bên trong Family Trụ cầu hoặc Xà mũ, bắt buộc tick chọn tham số <strong>Can Host Rebar = Yes</strong> và đặt <strong>Material for Model Behavior = Concrete</strong>.</p><div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
                                    <div class="font-extrabold text-teal-900 flex items-center gap-1.5"><i class="fa-solid fa-list-check"></i> Mở rộng nâng cao: Quy trình 4 bước dựng Trụ cầu cong 2 phương (Adaptive / Mass):</div>
                                    <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                        <li><strong>Vì sao <code>Blend</code> thất bại?</strong> Lệnh <code>Blend</code> chỉ nối đường thẳng giữa 2 tiết diện, không tạo được đường cong vuốt 2 phương mượt từ thân trụ lên xà mũ.</li>
                                        <li><strong>Tạo tiết diện rời bằng <code>Metric Mass.rft</code>:</strong> Vào thư mục <code>Conceptual Mass</code> tạo từng file mặt cắt (<code>MCA1</code> chân trụ → <code>MCA2</code> thân → <code>MCA3</code> chuyển tiếp → <code>MCA4</code> đỉnh xà mũ).</li>
                                        <li><strong>Định vị theo cao độ trên mặt đứng:</strong> Load vào <code>Metric Generic Model Adaptive.rft</code>, kẻ <code>Reference Planes</code> trên mặt đứng <code>Front</code> rồi <code>Move</code> từng mặt cắt lên đúng cao độ (tránh đặt trực tiếp trên 3D rất dễ lệch tâm).</li>
                                        <li><strong><code>Create Solid Form</code> từng đoạn &amp; <code>Make Adaptive</code>:</strong> Tuyệt đối <strong>không</strong> chọn cả 4 mặt cắt cùng lúc (sẽ bị phình sai hình) — Loft đoạn thẳng bằng 2 mặt cắt, đoạn vuốt cong bằng 3 mặt cắt, rồi đặt 1 điểm <code>Make Adaptive</code> tại tâm chân trụ <code>(0,0)</code> để Load vào Project.</li>
                                    </ol>
                                </div>`,
                                pitfall: 'Vùng nút giao đỉnh thân trụ và xà mũ thường có mật độ thép lên tới 220–280 kg/m³ kèm 6–12 bó cáp PT. Luôn dựng đủ hốc neo (Anchor Pocket) và thép xoắn cục bộ sau neo (Bursting Reinforcement) để phát hiện đụng thép ngay trên mô hình 3D.',
                                snippetTitle: 'pier_rebar_host_checklist.txt',
                                snippet: `1. Family Category: Bridge Piers (hoặc Structural Columns)\n2. Material for Model Behavior: Concrete\n3. Can Host Rebar: Checked (Yes)\n4. PT Ducts: Sweep 3D theo quỹ đạo parabol + Nested Family Neo dự ứng lực`,
                                quiz: { q: 'Hai thiết lập bắt buộc trong Family Trụ cầu để có thể đặt cốt thép 3D là gì?', opts: ['Always Vertical & Shared', 'Material for Model Behavior = Concrete & Can Host Rebar = Yes', 'Work Plane-Based & Cut with Voids', 'Room Bounding & Analytical Model'], ans: 1, exp: 'Revit chỉ cho phép đặt Rebar bên trong Family có Material Behavior là Concrete và bật Can Host Rebar.' },
                                qaqc: ['Đã bật Can Host Rebar = Yes và Concrete', 'Ống gen PT dựng 3D đúng bán kính cong tối thiểu', 'Kiểm tra không có xung đột giữa hốc neo PT và thép chủ thân trụ'],
                                video: [
                                    { t: '1. Kích hoạt Can Host Rebar', d: 'Không bật tính năng này thì Revit sẽ không cho phép đặt thép 3D vào trụ.' },
                                    { t: '2. Dựng Xà mũ vát', d: 'Dùng Swept Blend hoặc Extrusion khóa vào Reference Planes.' },
                                    { t: '3. Ống gen dự ứng lực (PT Ducts)', d: 'Tạo Sweep theo đường cong cáp kèm hốc neo (Anchor Block).' },
                                    { t: '4. Kiểm tra xung đột 3D', d: 'Soi khoảng hở đầm dùi bê tông tối thiểu giữa cáp PT và thép chủ.' }
                                ],
                                yt: [
                                    { t: 'Buổi 9: Tạo Trụ Cầu Cong 2 Phương (Adaptive - Mass)', url: 'https://www.youtube.com/watch?v=3QGc_KfdH7E', src: 'AutoBIMer K02 (19p)' },
                                    { t: 'Buổi 4: Tạo Family Trụ Cầu (Generic Model)', url: 'https://www.youtube.com/watch?v=RTPVdhtLI_g', src: 'AutoBIMer K02 (26p)' },
                                    { t: 'REVIT BECAMEX: Trụ Cong & Đốt K0 Thực tế', url: 'https://www.youtube.com/watch?v=yDsl9Z0-LxQ', src: 'Revit Structure Bridge A-Z' }
                                ],
                                inputs: [
                                    { name: 'input_PT_Duct_2_4.csv', type: 'CSV Quỹ đạo cáp', content: 'Point,X_m,Z_m\n1,-6.0,0.45\n2,0.0,1.25\n3,6.0,0.45\n', mime: 'text/csv', bom: true },
                                    { name: 'input_trucau_2_4.dxf', type: 'CAD DXF', content: makeDXF('B2_4'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_pier_2_4.txt', type: 'Checklist', content: '# TODO: Nêu 3 thiết lập bắt buộc để Family Trụ cầu chứa được thép 3D và ống gen PT\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Chỉ rõ thuộc tính `Can Host Rebar`.', 'Chỉ rõ `Material for Model Behavior = Concrete`.', 'Nêu phương pháp dựng ống gen dự ứng lực (`Sweep` / `PT Ducts`).'],
                                starter: `# Thiết lập Family Trụ cầu chứa cốt thép & ống gen PT:\n`,
                                buggy: `Đặt Material for Model Behavior = Other và vẽ ống gen bằng Detail Line 2D.`,
                                perfect: `1. Bật Material for Model Behavior = Concrete.\n2. Tick chọn Can Host Rebar = Yes để đặt được thép 3D.\n3. Dựng 3D PT Ducts bằng Sweep theo quỹ đạo cáp kèm Family Neo dự ứng lực để kiểm tra va chạm.`,
                                rubric: [
                                    { l: 'Thuộc tính Can Host Rebar', w: 40, fn: c => /Can\s*Host\s*Rebar/i.test(c), h: 'Bắt buộc tick Can Host Rebar' },
                                    { l: 'Material for Model Behavior = Concrete', w: 30, fn: c => /Concrete/i.test(c), h: 'Đặt Material for Model Behavior = Concrete' },
                                    { l: 'Dựng 3D PT Ducts (Sweep)', w: 30, fn: c => /Sweep|PT\s*Duct/i.test(c), h: 'Dựng 3D PT Ducts bằng Sweep' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 3: Rebar Shape Family & Coupler Family (MỚI)',
                        lessons: [
                            {
                                id: '2.5', title: 'Tạo Rebar Shape Family chuẩn Cầu Đường (TCVN / BS 8666 / AASHTO)',
                                subtitle: 'Làm chủ template Metric Rebar Shape.rft: dựng thép đai xoắn cọc khoan nhồi, thép chữ U/L bản mặt cầu, khóa tham số A–G và đồng bộ Shape Code xuất BBS.',
                                manual: 'Dùng bộ Rebar Shape mặc định của Revit (hệ Mỹ ACI) khiến mã Shape Code và chiều dài khai triển lệch chuẩn TCVN/BS 8666, phải vẽ lại hình dạng thép bằng CAD trên bảng thống kê.',
                                pro: 'Tạo bộ thư viện Rebar Shape Family chuẩn dự án từ Metric Rebar Shape.rft, gán đúng Shared Parameter (A, B, C...) và cấu hình Standard Bend Diameter theo đường kính thanh thép.',
                                svg: 'rebar_family', svgCap: 'Quy trình tạo Rebar Shape Family chuẩn hóa cho BBS Cầu Đường',
                                theory: `<p><strong>Quy trình 5 bước tạo Rebar Shape Family thực chiến:</strong></p>
                                <ol class="list-decimal pl-5 space-y-1.5">
                                    <li>Mở template <code>Metric Rebar Shape.rft</code> (chú ý đặt <em>Shape Definition</em> là <strong>Multi-Planar</strong> nếu tạo đai xoắn cọc khoan nhồi hoặc thép 3D).</li>
                                    <li>Dựng hệ <strong>Reference Planes</strong> và gán kích thước bằng <strong>Shared Parameter chuẩn của Revit</strong> (<code>A, B, C, D, E, G...</code> — lấy từ file Shared Parameters gốc của Revit để lên đúng cột bảng BBS).</li>
                                    <li>Vẽ đường tâm thanh thép bằng công cụ <code>Rebar Line</code>, khóa chặt vào các Reference Planes và kích hoạt <strong>Major Segment</strong> cho cạnh định hướng chính.</li>
                                    <li>Thiết lập <strong>Standard Bend Diameter</strong> và <strong>Hook Lengths</strong> trong <em>Rebar Bar Type</em> theo tiêu chuẩn dự án: <strong>TCVN 5574 / BS 8666</strong> (<code>4d</code> với D≤16; <code>7d</code> với D≥20) hoặc <strong>AASHTO LRFD</strong> (<code>6d–8d</code>).</li>
                                    <li>Gán ảnh đại diện <code>Shape Image</code> (hoặc dùng <strong>Bending Detail</strong> trên Revit 2024+) và đặt tên theo mã <strong>Shape Code</strong> thống nhất (<code>00, 11, 21, 51, 77...</code>).</li>
                                </ol><div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
                                    <div class="font-extrabold text-amber-900 flex items-center gap-1.5"><i class="fa-solid fa-list-check"></i> Kỹ thuật thực chiến: Bố trí Cốt thép Dầm cong &amp; Cánh Xà mũ vát xiên (Revit 2024+):</div>
                                    <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                        <li><strong>Thép dọc chủ cho dầm cong:</strong> Dùng <code>Free Form Rebar → Surface</code> (chọn lần lượt <code>Host Surface</code>, <code>Start Surface</code>, <code>End Surface</code>, <code>Fixed Number</code>) để thanh thép uốn bám chuẩn trong biên dạng cong.</li>
                                        <li><strong>Chặn lỗi bung thép đai trên dầm cong:</strong> Không dùng <code>Maximum Spacing</code> kéo dọc dầm cong vì đai sẽ bị xiên và bung ra khỏi bê tông. Thay vào đó, đặt 1 đai <code>Layout: Single</code> trên mặt cắt lùi đúng Cover (40mm) rồi dùng <code>Array (AR) → Radial</code> theo tâm cung tròn (<strong>bỏ tick <code>Group and Associate</code></strong> để dễ chỉnh sửa sau này).</li>
                                        <li><strong>Tô màu kiểm soát 3D &amp; xuất hình dạng thép:</strong> Vào <code>VV → Filters → Structural Rebar → Bar Diameter equals 25 / 16 / 10</code> gán màu riêng từng đường kính; trong Schedule (Revit 2024+) thêm cột <code>Bending Detail</code> để xuất tự động hình dạng uốn kèm <code>Partition</code>, <code>Mark</code> và <code>Bar Length</code>.</li>
                                    </ol>
                                </div>`,
                                pitfall: 'Tuyệt đối KHÔNG tự tạo Family Parameter tên "A", "B", "C" bằng tay — phải nạp từ Shared Parameter chuẩn của Revit, nếu không khi xuất Rebar Schedule các cột A, B, C sẽ trống trơn hoặc bị tách làm 2 cột trùng tên!',
                                snippetTitle: 'rebar_shape_standard_rules.txt',
                                snippet: `1. Template: Metric Rebar Shape.rft\n2. Tham số kích thước: Nạp Shared Parameter chuẩn (A, B, C, D, R)\n3. Đường kính uốn tối thiểu (Standard Bend Diameter):\n   - TCVN 5574 / BS 8666: D <= 16mm -> 4*d | D >= 20mm -> 7*d\n   - AASHTO LRFD (Cầu):   D <= 25mm -> 6*d | D >= 28mm -> 8*d\n4. Công thức chiều dài khai triển (BS 8666 Shape 21 - Chữ U):\n   Bar_Length = A + B + C - 2 * (r + d)\n5. Kiểm tra: Load vào dự án -> Đặt thép -> Kiểm tra cột A, B, C & Total Bar Length trong Schedule.`,
                                quiz: { q: 'Khi tạo tham số chiều dài đoạn thẳng A, B, C trong Rebar Shape Family để hiển thị được trong Rebar Schedule, bạn phải làm gì?', opts: ['Tạo Family Parameter mới tên A, B, C', 'Nạp từ Shared Parameter chuẩn của Revit', 'Gõ trực tiếp vào Comments', 'Dùng Project Parameter'], ans: 1, exp: 'Chỉ Shared Parameter có cùng GUID mới gom được dữ liệu từ nhiều Rebar Shape Family vào chung cột A, B, C của Schedule.' },
                                qaqc: ['Tạo từ template Metric Rebar Shape.rft', 'Tham số A, B, C nạp từ Shared Parameter (không dùng Family Parameter)', 'Đã cấu hình Standard Bend Diameter theo TCVN/BS 8666/AASHTO', 'Kiểm tra hiển thị đúng A, B, C và Bar Length trong Rebar Schedule'],
                                video: [
                                    { t: '1. Template Metric Rebar Shape.rft', d: 'Khởi tạo đúng template Rebar Shape và chọn Planar hoặc Multi-Planar.' },
                                    { t: '2. Khóa Reference Planes & Shared Params', d: 'Gán đúng tham số A, B, C dùng chung để đồng bộ cột BBS.' },
                                    { t: '3. Chuẩn hóa Bán kính uốn & Móc neo', d: 'Thiết lập 4d/7d (TCVN, BS 8666) hoặc 6d/8d (AASHTO) trong Bar Type.' },
                                    { t: '4. Kiểm tra trên Bảng BBS', d: 'Load vào trụ cầu, test kéo giãn thanh thép và đối chiếu Bar Length.' }
                                ],
                                yt: [
                                    { t: 'Buổi 8: Cốt thép Dầm Cong & Dầm Vát Xiên (Cánh Xà Mũ)', url: 'https://www.youtube.com/watch?v=hQZa14zHtaM', src: 'AutoBIMer K02 (27p)' },
                                    { t: 'B038 BECAMEX: Bố trí Thép thường theo Bề mặt phức tạp', url: 'https://www.youtube.com/watch?v=hhHm7CKWOvU', src: 'Revit Structure Bridge A-Z' }
                                ],
                                inputs: [
                                    { name: 'input_Rebar_ShapeCode_BS8666_2_5.csv', type: 'CSV Bảng mã Shape Code', content: 'ShapeCode,Description,Segments,Formula_BS8666\n00,Thanh thang,A,L = A\n11,Chu L (90 deg),A;B,L = A + B - 0.5*r - d\n21,Chu U (2 goc 90),A;B;C,L = A + B + C - r - 2*d\n51,Dai kin moc 135,A;B;C;D,L = 2*(A + B) + 2*Hook\n77,Dai xoan coc khoan nhoi,A;Pitch;Turns,L = Turns * sqrt((pi*A)^2 + Pitch^2)\n', mime: 'text/csv', bom: true },
                                    { name: 'input_RebarShape_U_2_5.dxf', type: 'CAD DXF Shape 21', content: makeDXF('REBAR_2_5'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_rebar_shape_2_5.txt', type: 'Khung bài làm', content: '# TODO: Trình bày quy trình tạo Rebar Shape Family chuẩn BBS (Template, Shared Parameter, Bend Diameter)\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Chỉ rõ template `Metric Rebar Shape.rft`.', 'Nêu bắt buộc dùng `Shared Parameter` cho các đoạn `A, B, C`.', 'Nêu thông số bán kính/đường kính uốn (`Bend Diameter`: `4d`/`7d` hoặc `6d`/`8d`) theo tiêu chuẩn `TCVN`/`BS 8666`/`AASHTO`.'],
                                starter: `# Quy trình tạo Rebar Shape Family chuẩn Cầu Đường:\n`,
                                buggy: `Tạo Generic Model vẽ khối Extrusion hình chữ U rồi gõ tay chiều dài vào Comments.`,
                                perfect: `1. Dùng template Metric Rebar Shape.rft và vẽ bằng Rebar Line.\n2. Khóa Reference Planes và gán Shared Parameter (A, B, C) để lên bảng thống kê BBS.\n3. Thiết lập Standard Bend Diameter theo TCVN 5574 / BS 8666 (4d cho D<=16, 7d cho D>=20) hoặc AASHTO (6d-8d) trong Rebar Bar Type.`,
                                rubric: [
                                    { l: 'Đúng template Metric Rebar Shape.rft', w: 30, fn: c => /Rebar\s*Shape/i.test(c), h: 'Bắt buộc dùng Metric Rebar Shape.rft' },
                                    { l: 'Dùng Shared Parameter cho A, B, C', w: 35, fn: c => /Shared\s*Parameter/i.test(c) && /A.*B/i.test(c), h: 'Nạp A, B, C từ Shared Parameter để lên BBS' },
                                    { l: 'Chuẩn Bend Diameter (4d/7d hoặc 6d/8d)', w: 35, fn: c => /(Bend|uốn)/i.test(c) && /(4d|7d|6d|8d|BS\s*8666|TCVN|AASHTO)/i.test(c), h: 'Nêu rõ đường kính uốn 4d/7d (TCVN/BS 8666) hoặc 6d/8d (AASHTO)' }
                                ]
                            },
                            {
                                id: '2.6', title: 'Tạo Rebar Coupler Family (Ống nối ren cơ khí) & End Treatment',
                                subtitle: 'Dựng Family ống nối ren từ Metric Structural Rebar Coupler.rft theo catalogue Dextra/Lenton, gắn Lookup Table tự đổi kích thước D20–D40 và kiểm soát trừ chiều dài cắt thanh thép.',
                                manual: 'Mô phỏng ống nối ren bằng khối trụ Generic Model đặt rời rạc — không gắn kết với thanh thép, không trừ chiều dài cắt thanh và không xuất được Coupler Schedule.',
                                pro: 'Dựng đúng template Metric Structural Rebar Coupler.rft, nạp Lookup Table CSV tự động tra OD/Chiều dài theo đường kính thép, cấu hình End Treatment và thống kê Coupler Schedule tự động.',
                                svg: 'coupler_family', svgCap: 'Cấu tạo Rebar Coupler Family, Lookup Table & End Treatment',
                                theory: `<p>Trong kết cấu trụ cầu, cọc khoan nhồi và dầm hộp, thép chủ đường kính lớn (<strong>D25–D40</strong>) bắt buộc nối bằng <strong>Coupler (ống nối ren cơ khí)</strong> thay vì nối chồng (vừa tốn thép vừa gây tắc bê tông). <strong>Quy trình 5 bước dựng Coupler Family chuẩn BIM:</strong></p>
                                <ol class="list-decimal pl-5 space-y-1.5">
                                    <li>Mở template <code>Metric Structural Rebar Coupler.rft</code> — template này có sẵn 2 trục tham chiếu đầu thanh thép và tham biến liên kết <code>Bar Size 1</code>, <code>Bar Size 2</code>.</li>
                                    <li>Dựng hình khối ống nối bằng <strong>Revolve</strong> hoặc <strong>Extrusion</strong> (gồm vát mép 2 đầu và phân biệt màu sắc/hình dạng cho <em>Standard Coupler</em>, <em>Position Coupler</em> và <em>Transition Coupler</em> nối 2 đường kính khác nhau).</li>
                                    <li>Tạo file <strong>Lookup Table (.csv)</strong> theo catalogue nhà sản xuất (Dextra Bartec / Lenton / Tokyo Tekko) chứa <code>Bar_Dia, Coupler_OD, Coupler_Len, Thread_Depth, Gap_Center</code> và nạp vào Family bằng hàm <code>size_lookup()</code>.</li>
                                    <li>Trong dự án, cấu hình <strong>End Treatment</strong> (Ren song song / Ren côn) gắn vào <em>Rebar Coupler Type</em> và thiết lập giá trị trừ/cộng chiều dài thanh thép (<code>Bar Engagement / Gap</code>) để bảng BBS ra đúng chiều dài cắt thép thực tế ngoài xưởng.</li>
                                    <li>Đặt mối nối so le theo tiêu chuẩn thi công (khoảng cách giữa 2 mặt cắt nối so le tối thiểu <code>600–800mm</code> hoặc theo <code>TCVN 11823 / AASHTO</code>), kiểm tra va chạm 3D và xuất <code>Structural Rebar Coupler Schedule</code>.</li>
                                </ol>`,
                                pitfall: 'Lỗi chết người hay gặp ngoài xưởng gia công: quên khai báo khe hở tâm ống nối (Gap_Center) hoặc chiều sâu vặn ren trong End Treatment khiến thanh thép cắt thừa/thiếu 20–40mm khi lắp dựng hàng loạt trên thân trụ!',
                                snippetTitle: 'coupler_lookup_and_schedule.txt',
                                snippet: `// 1. Template: Metric Structural Rebar Coupler.rft\n// 2. Công thức tra bảng tự động theo đường kính thanh thép:\nCoupler_OD  = size_lookup(Lookup_Table, "Coupler_OD", 46 mm, Bar_Dia)\nCoupler_Len = size_lookup(Lookup_Table, "Coupler_Len", 92 mm, Bar_Dia)\n\n// 3. Phân loại Type chuẩn dự án:\n- Type A: Standard Coupler (Nối 2 thanh cùng D20-D40)\n- Type B: Position Coupler (Nối thanh cố định không xoay được)\n- Type C: Transition Coupler (Nối chuyển tiếp vd D32 -> D25)\n\n// 4. Kiểm soát BBS: Gắn End Treatment (Parallel Thread) + xuất Coupler Schedule`,
                                quiz: { q: 'Hàm nào trong Revit Family Editor cho phép Coupler tự động tra Đường kính ngoài (OD) và Chiều dài (L) từ file bảng CSV catalogue?', opts: ['if()', 'size_lookup()', 'atan()', 'roundup()'], ans: 1, exp: 'Hàm size_lookup(Lookup_Table, "Column", Default, Key) đọc trực tiếp file CSV catalogue đã nạp vào Family.' },
                                qaqc: ['Tạo từ Metric Structural Rebar Coupler.rft', 'Đã nạp Lookup Table CSV chuẩn D20–D40 bằng size_lookup()', 'Đã cấu hình End Treatment cho đầu thanh thép', 'Kiểm tra khoảng hở giữa các Coupler so le và xuất Coupler Schedule'],
                                video: [
                                    { t: '1. Template Structural Rebar Coupler.rft', d: 'Tận dụng sẵn liên kết tự động với đầu thanh Rebar trong Revit.' },
                                    { t: '2. Nạp Lookup Table Catalogue', d: 'Dùng size_lookup() để 1 Family duy nhất tự đổi kích thước từ D20 đến D40.' },
                                    { t: '3. Gắn End Treatment & Kiểm tra Bar Length', d: 'Đảm bảo chiều dài cắt thanh thép trên BBS khớp thực tế gia công ren.' },
                                    { t: '4. Xuất Coupler Schedule & Clash Check', d: 'Bóc tách số lượng theo từng đường kính và kiểm tra khoảng hở đầm bê tông.' }
                                ],
                                yt: [
                                    { t: 'Create Custom Rebar Coupler Family in Revit', q: 'Revit create custom rebar coupler family tutorial lookup table' },
                                    { t: 'Revit Rebar Coupler & End Treatment Schedule', q: 'Revit rebar coupler end treatment schedule tutorial' }
                                ],
                                inputs: [
                                    { name: 'Coupler_Catalogue_Lookup_2_6.csv', type: 'Revit Lookup Table (.csv)', content: makeCouplerLookupCsv(), mime: 'text/csv', bom: false },
                                    { name: 'input_Coupler_Detail_2_6.dxf', type: 'CAD DXF Coupler D32', content: makeDXF('COUPLER_2_6'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_coupler_2_6.txt', type: 'Khung công thức', content: '// TODO: Viết công thức size_lookup(), nêu template Coupler và vai trò của End Treatment\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Chỉ rõ template `Metric Structural Rebar Coupler.rft`.', 'Viết công thức tra catalogue bằng hàm `size_lookup(...)` với `Lookup Table`.', 'Nêu rõ việc gắn `End Treatment` và xuất `Coupler Schedule`.'],
                                starter: `// Quy trình tạo Rebar Coupler Family:\n// TODO 1: Template\n// TODO 2: Công thức size_lookup(...)\n// TODO 3: End Treatment & Coupler Schedule\n`,
                                buggy: `Vẽ khối trụ Generic Model đặt đè lên 2 thanh thép rồi đếm thủ công.`,
                                perfect: `1. Mở template Metric Structural Rebar Coupler.rft.\n2. Nạp file CSV Lookup Table và dùng công thức: Coupler_OD = size_lookup(Lookup_Table, "Coupler_OD", 46 mm, Bar_Dia).\n3. Cấu hình End Treatment (Ren song song) để trừ/cộng chuẩn chiều dài cắt thanh thép và xuất Coupler Schedule theo WBS.`,
                                rubric: [
                                    { l: 'Đúng template Structural Rebar Coupler.rft', w: 30, fn: c => /Rebar\s*Coupler/i.test(c), h: 'Dùng Metric Structural Rebar Coupler.rft' },
                                    { l: 'Dùng size_lookup() + Lookup Table', w: 35, fn: c => /size_lookup/i.test(c) && /Lookup/i.test(c), h: 'Dùng size_lookup(Lookup_Table, ...)' },
                                    { l: 'Cấu hình End Treatment & Coupler Schedule', w: 35, fn: c => /End\s*Treatment/i.test(c) && /Schedule/i.test(c), h: 'Gắn End Treatment và xuất Coupler Schedule' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 4: Adaptive Family Phần Trên & Phụ Kiện Mặt Cầu',
                        lessons: [
                            {
                                id: '2.7', title: 'Adaptive Family Dầm I33 / Super-T bám Độ Dốc Dọc & Góc Xiên (Skew)',
                                subtitle: 'Làm chủ Placement Points, Hosted Points và biến góc xoay trong Generic Model Adaptive để dựng dầm I33 chuẩn xác.',
                                manual: 'Dùng Family dầm Structural Framing thông thường khiến đầu dầm I33 bị cắt vuông góc thay vì thẳng đứng theo phương trọng lực khi cầu có độ dốc dọc.',
                                pro: 'Dựng Adaptive Family 2 điểm (Điểm đầu – Điểm cuối), đặt tiết diện I33 trên mặt phẳng thẳng đứng (Always Vertical) và cắt vát đầu dầm theo góc Skew.',
                                svg: 'i33_skew', svgCap: 'Adaptive Family Dầm I33 bám độ dốc dọc (Always Vertical) & Góc xiên Skew',
                                theory: `<p>Dầm I33 / Super-T trên cầu dốc dọc có yêu cầu kỹ thuật quan trọng: <strong>tiết diện đầu dầm phải thẳng đứng theo phương trọng lực (Vertical)</strong> chứ không vuông góc tim dầm. Dùng <strong>Adaptive Component 2 điểm</strong> kết hợp <em>Hosted Point</em> giúp kiểm soát chính xác góc nghiêng và độ vồng ngược (Camber).</p><div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
                                    <div class="font-extrabold text-indigo-900 flex items-center gap-1.5"><i class="fa-solid fa-list-check"></i> Mở rộng: Dầm Bản Rỗng (12–24m), Biến Ẩn/Hiện Visibility &amp; Quy tắc Vật liệu Family:</div>
                                    <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                        <li><strong>Khóa đối xứng <code>EQ</code> &amp; Void lỗ rỗng:</strong> Với cầu nhịp nhỏ dùng Dầm bản rỗng, khóa <code>EQ</code> qua tim dầm cho chiều dài <code>L</code> và khóa kích thước từ đầu dầm tới <code>Void Extrusion</code> lỗ rỗng vào <code>Reference Planes</code> để khi đổi nhịp <code>15m → 21m</code> hình học co giãn không báo lỗi.</li>
                                        <li><strong>Biến <code>Visibility (Yes/No)</code> dạng Instance:</strong> Gán tham biến bật/tắt riêng cho lớp <strong>bê tông chèn khe nối dầm</strong> — giúp dầm giữa bật đủ 2 bên, dầm biên tắt 1 bên hoặc tắt nhanh khi xuất bản vẽ chế tạo dầm đúc sẵn.</li>
                                        <li><strong>Gán Vật liệu qua Parameter thay vì gán cứng:</strong> Luôn bấm nút Associate tạo <code>Material Parameter</code> trong Family để kiểm soát tập trung trong Project, tránh xung đột/đè tên vật liệu khi nạp nhiều Family.</li>
                                    </ol>
                                </div>`,
                                pitfall: 'Nếu không cắt vát đầu dầm bằng Void theo góc Skew trên cầu xiên, khoảng hở khe co giãn tại tường đỉnh mố sẽ bị sai lệch, dẫn đến đụng dầm khi lắp đặt ngoài công trường.',
                                snippetTitle: 'adaptive_i33_setup.txt',
                                snippet: `1. Template: Metric Generic Model Adaptive.rft (đổi Category -> Bridge Framing)\n2. Đặt 2 điểm -> Make Adaptive (Point 1, Point 2) -> Nối bằng Reference Line\n3. Đặt Hosted Point trên Reference Line -> Gán Profile I33\n4. Bật Always Vertical cho Profile đầu dầm & Tham biến Skew_Angle`,
                                quiz: { q: 'Trên cầu có độ dốc dọc 3%, đầu dầm I33 / Super-T phải được đặt theo phương nào?', opts: ['Vuông góc tim dầm', 'Thẳng đứng theo phương trọng lực (Always Vertical)', 'Nghiêng 45 độ', 'Tùy ý'], ans: 1, exp: 'Đầu dầm đúc sẵn đặt trên gối cầu luôn thẳng đứng theo phương trọng lực (Always Vertical).' },
                                qaqc: ['Category chuyển sang Bridge Framing', 'Đầu dầm bật Always Vertical', 'Kiểm tra khoảng hở giữa đầu dầm và tường đỉnh mố đúng thiết kế'],
                                video: [
                                    { t: '1. Tạo 2 Adaptive Points', d: 'Point 1 (Đầu dầm trên mố/trụ A) và Point 2 (Cuối dầm trên trụ B).' },
                                    { t: '2. Nối Reference Line', d: 'Bật 3D Snapping để đường dẫn tự co giãn theo độ dốc dọc.' },
                                    { t: '3. Gắn Profile I33', d: 'Đặt tiết diện I33 tại 2 đầu và 2 điểm chuyển tiếp bầu dầm rồi Create Form.' },
                                    { t: '4. Rải hàng loạt trên mặt bằng', d: 'Bắt điểm vào đá kê gối đã xoay theo siêu cao.' }
                                ],
                                yt: [
                                    { t: 'Step 3: Dựng Dầm Bản Rỗng, Khóa Lỗ Rỗng RP & Biến Visibility', url: 'https://www.youtube.com/watch?v=gIuzCieQc3I', src: 'DeepBim (55p)' },
                                    { t: 'Buổi 2: Mô hình Dầm I33 bằng khối Sweep Blend', url: 'https://www.youtube.com/watch?v=seMaiq9lW90', src: 'AutoBIMer K01 (19p)' },
                                    { t: 'Buổi 6: Load Family vào Project & Rải Dầm Cầu Giản Đơn', url: 'https://www.youtube.com/watch?v=z6REokF_OZA', src: 'AutoBIMer K02 (32p)' }
                                ],
                                inputs: [
                                    { name: 'input_I33_Geometry_2_7.csv', type: 'CSV Tiết diện I33', content: 'Param,Value_mm\nLength,33000\nHeight,1650\nTopFlange_W,600\nBotFlange_W,700\nWeb_T,200\n', mime: 'text/csv', bom: true },
                                    { name: 'input_I33_Section_2_7.dxf', type: 'CAD DXF I33', content: makeDXF('I33_2_7'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_i33_2_7.txt', type: 'Quy trình', content: '# TODO: Mô tả 4 bước tạo Adaptive Family Dầm I33 bám độ dốc dọc\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Chọn đúng template `Generic Model Adaptive`.', 'Tạo 2 `Adaptive Points` nối bằng `Reference Line`.', 'Đặt `Hosted Point` / Profile tiết diện I33 và tạo khối bằng `Create Form`.'],
                                starter: `# Quy trình dựng Adaptive Family Dầm I33:\n`,
                                buggy: `Dùng template Metric Structural Framing thông thường rồi vẽ Extrusion thẳng.`,
                                perfect: `1. Mở template Metric Generic Model Adaptive (đổi Category sang Bridge Framing).\n2. Tạo 2 Adaptive Points nối bằng Reference Line (3D Snapping).\n3. Đặt Hosted Point mang Profile I33 và kiểm soát Always Vertical + Skew.\n4. Chọn các Profile và bấm Create Form để tạo khối dầm I33.`,
                                rubric: [
                                    { l: 'Template Generic Model Adaptive', w: 30, fn: c => /Adaptive/i.test(c), h: 'Bắt buộc dùng Generic Model Adaptive' },
                                    { l: 'Adaptive Points + Reference Line', w: 35, fn: c => /Reference\s*Line/i.test(c) && /Point/i.test(c), h: 'Nối 2 Adaptive Points bằng Reference Line' },
                                    { l: 'Profile + Create Form', w: 35, fn: c => /Create\s*Form|Loft/i.test(c) && /Profile|Hosted/i.test(c), h: 'Gắn Profile vào Hosted Point và dùng Create Form' }
                                ]
                            },
                            {
                                id: '2.8', title: 'Adaptive Family Dầm Hộp & Dầm Đúc Hẫng Cân Bằng bám Siêu Cao',
                                subtitle: 'Tạo đốt dầm hộp biến thiên chiều cao theo đường cong parabol h(x) và xoay nghiêng theo độ dốc siêu cao ic (%).',
                                manual: 'Dựng thủ công từng đốt đúc hẫng bằng Blend không thể xoay nghiêng mượt mà khi siêu cao biến thiên trên đường cong chuyển tiếp.',
                                pro: 'Dùng Adaptive Profile 2 tiết diện (Start/End), liên kết biến Rotation Angle = atan(ic/100) và công thức parabol h(x).',
                                svg: 'box_girder', svgCap: 'Dầm Hộp Đúc Hẫng Parabol h(x) & Rotation = atan(ic/100)',
                                theory: `<p>Chiều cao đáy dầm hộp đúc hẫng cân bằng biến thiên theo công thức parabol bậc 2: <code>h(x) = H_mid + (H_pier - H_mid) * (x / L)^2</code> (với <code>x</code> tính từ giữa nhịp). Góc xoay siêu cao tại mỗi đốt được gán trực tiếp vào tham biến <strong>Rotation Angle</strong> của Hosted Point.</p>`,
                                pitfall: 'Đốt K0 trên đỉnh trụ thường có vách ngăn dày và lỗ thăm kỹ thuật, trong khi các đốt K1–Kn thay đổi cả chiều cao đáy lẫn chiều dày bản đáy. Hãy tách Family riêng cho đốt K0 và dùng chung 1 Adaptive Family cho toàn bộ chuỗi đốt K1–Kn.',
                                snippetTitle: 'cantilever_box_girder_formulas.txt',
                                snippet: `// Chiều cao dầm hộp tại vị trí x (tính từ giữa nhịp):\nH_Section = H_Mid + (H_Pier - H_Mid) * (X_Dist / L_Half)^2\n// Góc nghiêng siêu cao:\nTilt_Angle = atan(Superelevation_Pct / 100)`,
                                quiz: { q: 'Với H_pier = 5.5m, H_mid = 2.5m, tại vị trí giữa nửa nhịp (x/L = 0.5), chiều cao đốt dầm hộp h(0.5L) bằng bao nhiêu?', opts: ['4.00 m', '3.25 m', '3.50 m', '2.75 m'], ans: 1, exp: 'h(0.5L) = 2.5 + (5.5 - 2.5) * (0.5)^2 = 2.5 + 3.0 * 0.25 = 3.25 m.' },
                                qaqc: ['Công thức parabol dùng đúng lũy thừa bậc 2 (^2)', 'Rotation Angle dùng atan(ic / 100)', 'Khớp mặt tiếp giáp giữa 2 đốt K(i) và K(i+1) không bị hở khe'],
                                video: [
                                    { t: '1. Quy luật Parabol đáy dầm', d: 'Chiều cao lớn nhất tại đỉnh trụ (vd 5.5m) và nhỏ nhất tại đốt hợp long (vd 2.5m).' },
                                    { t: '2. Hai tiết diện Start & End', d: 'Mỗi đốt đúc hẫng dài 3.5–4.0m có chiều cao H_Start và H_End khác nhau.' },
                                    { t: '3. Xoay theo Siêu cao', d: 'Gán Tilt_Start và Tilt_End vào Rotation Angle của 2 mặt cắt.' },
                                    { t: '4. Loft bằng Create Form', d: 'Revit tự động nội suy bề mặt xoắn siêu cao mượt mà tuyệt đối.' }
                                ],
                                yt: [{ t: 'Revit Balanced Cantilever Box Girder Adaptive', q: 'Revit adaptive box girder balanced cantilever superelevation' }],
                                inputs: [
                                    { name: 'input_DotDucHang_2_8.csv', type: 'CSV Đốt Đúc Hẫng', content: 'Seg,X_m,H_Start_m,H_End_m,Super_Pct\nK1,40,5.50,5.12,4.0\nK2,36,5.12,4.78,4.0\nK3,32,4.78,4.48,3.5\n', mime: 'text/csv', bom: true },
                                    { name: 'input_DamHop_2_8.dxf', type: 'CAD DXF Dầm Hộp', content: makeDXF('BOX_2_8'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_box_2_8.txt', type: 'Khung công thức', content: '// TODO: Viết công thức parabol H_Section và góc xoay siêu cao Tilt_Angle\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Viết chính xác công thức chiều cao parabol bậc 2 `H_Mid + (H_Pier - H_Mid) * (x / L)^2`.', 'Viết công thức góc xoay siêu cao `atan(Super_Pct / 100)` gắn vào `Rotation Angle`.'],
                                starter: `// TODO 1: Công thức parabol h(x)\n// TODO 2: Công thức Rotation Angle theo siêu cao\n`,
                                buggy: `H_Section = H_Mid + (H_Pier - H_Mid) * (x / L)`,
                                perfect: `H_Section = H_Mid + (H_Pier - H_Mid) * (X_Dist / L_Half)^2\nTilt_Angle = atan(Superelevation_Pct / 100)\nGán Tilt_Angle vào Rotation Angle của Hosted Point đầu/cuối đốt dầm.`,
                                rubric: [
                                    { l: 'Công thức Parabol bậc 2 (^2)', w: 50, fn: c => /(\^2|\*\*2)/.test(c) && /(H_Mid|H_mid)/.test(c) && /(H_Pier|H_pier)/.test(c), h: 'Phải có lũy thừa bậc 2: (x / L)^2' },
                                    { l: 'Góc xoay siêu cao atan() & Rotation Angle', w: 50, fn: c => /atan\s*\(/i.test(c) && /Rotation/i.test(c), h: 'Dùng atan(Super/100) gán vào Rotation Angle' }
                                ]
                            },
                            {
                                id: '2.9', title: 'Family Cọc Khoan Nhồi, Bệ Cọc, Khe Co Giãn & Lan Can Cầu (MỚI)',
                                subtitle: 'Hoàn thiện toàn bộ cấu kiện LOD 350: cọc khoan nhồi tích hợp ống siêu âm, khe co giãn theo góc Skew, lan can Jersey và phễu thoát nước mặt cầu.',
                                manual: 'Bỏ qua ống siêu âm trong cọc khoan nhồi hoặc vẽ lan can bằng thanh ngang đơn giản khiến khối lượng dự toán bị thiếu hụt lớn.',
                                pro: 'Tạo Family Cọc khoan nhồi tham biến (lồng thép + ống siêu âm D60/D114), khe co giãn xoay góc Skew và lan can Adaptive bám trắc dọc.',
                                svg: 'bridge_accessories', svgCap: 'Cọc khoan nhồi (ống siêu âm), Khe co giãn & Lan can mặt cầu',
                                theory: `<p>Để đạt <strong>LOD 350</strong> cho hồ sơ thi công cầu đường, các cấu kiện phụ bắt buộc phải mô hình hóa chính xác: <strong>Cọc khoan nhồi</strong> (gắn tham biến số lượng ống siêu âm 3–4 ống theo đường kính cọc D1000–D2000), <strong>Khe co giãn</strong> (răng lược / ray mô-đun bám góc Skew), <strong>Lan can gờ chắn bánh Jersey</strong> và <strong>Phễu thoát nước</strong> tránh đụng sườn dầm.</p>`,
                                pitfall: 'Phễu thoát nước mặt cầu rất hay bị đặt trùng vị trí với sườn dầm I33 hoặc hộp neo cáp PT! Dựng 3D phễu + ống xả giúp kiểm tra va chạm tức thì trước khi đổ bản mặt cầu.',
                                snippetTitle: 'bored_pile_sonic_tube_rules.txt',
                                snippet: `// Quy tắc bố trí ống siêu âm cọc khoan nhồi (TCVN 9395):\n- Cọc D <= 1000mm: 3 ống thép D60 (cách đều 120°)\n- Cọc D = 1200–1500mm: 4 ống (3 ống D60 + 1 ống D114 khoan kiểm tra mũi)\n- Cọc D >= 1800mm: 4–6 ống\n// Tham biến Family: Pile_Dia, Pile_Len, Cutoff_Elev, Sonic_Tube_Count (Shared = Yes)`,
                                quiz: { q: 'Theo thực tế thi công cọc khoan nhồi D1500mm, thường bố trí bao nhiêu ống kiểm tra siêu âm/khoan lõi?', opts: ['1 ống ở tâm', '4 ống buộc dọc lồng thép', '10 ống', 'Không cần ống'], ans: 1, exp: 'Cọc D1200–D1500mm thường bố trí 4 ống (3 ống siêu âm D60 + 1 ống D114) gắn dọc lồng thép chủ.' },
                                qaqc: ['Family cọc khoan nhồi có tham biến chiều dài & số ống siêu âm', 'Khe co giãn xoay đúng góc Skew tại mố/trụ', 'Phễu thoát nước không đụng sườn dầm'],
                                video: [
                                    { t: '1. Cọc khoan nhồi & Ống siêu âm', d: 'Dựng cọc tham biến kèm Nested ống siêu âm (Shared = Yes) để bóc chiều dài ống thép.' },
                                    { t: '2. Khe co giãn (Expansion Joint)', d: 'Cấu hình biến Skew_Angle và bề rộng khe co giãn theo chiều dài nhịp nhiệt.' },
                                    { t: '3. Lan can Jersey bám trắc dọc', d: 'Dùng Adaptive Profile 2 điểm chạy dọc mép bản mặt cầu cong.' },
                                    { t: '4. Phễu thoát nước cầu', d: 'Kiểm tra khoảng cách bố trí và tránh xung đột với dầm biên.' }
                                ],
                                yt: [{ t: 'Revit Bridge Expansion Joint & Barrier Family', q: 'Revit bridge railing barrier expansion joint adaptive family' }],
                                inputs: [
                                    { name: 'input_CocKhoanNhoi_2_9.csv', type: 'CSV Thông số Cọc', content: 'Pier,Pile_Dia_mm,Pile_Len_m,Sonic_Tubes\nP1,1500,42.5,4\nP2,1500,46.0,4\n', mime: 'text/csv', bom: true },
                                    { name: 'input_LanCan_KheCoGian_2_9.dxf', type: 'CAD DXF', content: makeDXF('ACC_2_9'), mime: 'application/dxf', bom: false },
                                    { name: 'starter_accessories_2_9.txt', type: 'Khung bài làm', content: '# TODO: Nêu các tham biến cần có của Family Cọc khoan nhồi và Khe co giãn cầu\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu tham biến `Pile_Dia`, `Pile_Len` và `Sonic_Tube` (ống siêu âm) cho cọc khoan nhồi.', 'Nêu cách kiểm soát góc `Skew` cho Khe co giãn và kiểm tra va chạm Phễu thoát nước.'],
                                starter: `# Thiết lập Family Cọc khoan nhồi & Phụ kiện mặt cầu:\n`,
                                buggy: `Chỉ vẽ trụ tròn làm cọc và bỏ qua ống siêu âm, khe co giãn.`,
                                perfect: `1. Cọc khoan nhồi: Tham biến Pile_Dia, Pile_Len, số lượng Sonic_Tube (3-4 ống, Shared = Yes để thống kê m dài).\n2. Khe co giãn (Expansion Joint): Xoay theo biến Skew_Angle.\n3. Phễu thoát nước & Lan can: Dựng 3D kiểm tra va chạm với sườn dầm biên.`,
                                rubric: [
                                    { l: 'Tham biến Cọc khoan nhồi & Ống siêu âm', w: 50, fn: c => /(Pile|Cọc)/i.test(c) && /(Sonic|siêu âm)/i.test(c), h: 'Nêu Pile_Dia, Pile_Len và Sonic_Tube (ống siêu âm)' },
                                    { l: 'Khe co giãn (Skew) & Phễu thoát nước', w: 50, fn: c => /(Skew|Khe co|Expansion)/i.test(c) && /(thoát nước|dầm|Lan can)/i.test(c), h: 'Nêu Khe co giãn theo Skew và kiểm tra va chạm phễu/dầm' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 5: Shop Drawing, BBS & Quản lý Schedule / BOQ',
                        lessons: [
                            {
                                id: '2.10', title: 'Triển khai Bản vẽ Shop Drawing Cốt thép & Xuất BBS Cầu Đường (MỚI)',
                                subtitle: 'Quản lý Partition & Rebar Numbering, gắn Multi-Rebar Annotation, Bending Detail (Revit 2024+) và xuất bảng thống kê cốt thép + Coupler không trùng lặp.',
                                manual: 'Đánh số hiệu thanh thép bằng tay trên AutoCAD dễ bị sót thanh hoặc sai tổng trọng lượng khi chỉnh sửa thiết kế.',
                                pro: 'Dùng Partition theo từng đợt đổ bê tông (WBS), tự động đánh số Rebar Number, gắn Bending Detail và xuất bảng BBS + Coupler đồng bộ 100% với mô hình 3D.',
                                svg: 'shop_bbs', svgCap: 'Luồng triển khai Shop Drawing Cốt thép & BBS Cầu Đường',
                                theory: `<p><strong>3 chìa khóa để bản vẽ Shop Drawing cốt thép Revit đạt chuẩn thi công:</strong></p>
                                <ul class="list-disc pl-5 space-y-1">
                                    <li><strong>Partition (Phân vùng đánh số):</strong> Gán mã đợt đổ (vd <code>P1-FOOTING</code>, <code>M1-PILE</code>, <code>M1-ABUT</code>) vào thuộc tính <code>Partition</code> để mỗi cấu kiện đánh số thanh độc lập từ <code>01, 02...</code> không bị nhảy số khi sửa trụ khác.</li>
                                    <li><strong>Bending Detail & Multi-Rebar Annotation:</strong> Tự động hiển thị hình dạng uốn thật kèm kích thước đoạn thẳng <code>A, B, C</code> ngay trên bản vẽ chi tiết mà không cần vẽ lại nét 2D.</li>
                                    <li><strong>Kiểm soát số lượng Coupler:</strong> Lọc bảng <code>Rebar Coupler Schedule</code> theo đúng <code>Partition</code> để tổ đội thi công đặt hàng chính xác từng đợt đổ.</li>
                                </ul><div class="mt-3 p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-2 text-xs">
                                    <div class="font-extrabold text-emerald-900 flex items-center gap-1.5"><i class="fa-solid fa-list-check"></i> Bộ 3 kỹ thuật trình bày Bản vẽ Chuẩn Việt Nam (TitleBlock · Exploded 3D · Nét in):</div>
                                    <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                        <li><strong>Khung bản vẽ tự động (<code>TitleBlock + Label Text</code>):</strong> Mở <code>A3/A1 Metric.rft</code>, phân tách chữ cố định (<code>Text</code>, nền <code>Transparent</code>, <code>Width Factor = 0.9</code>) và chữ tự cập nhật bằng <code>Create → Label</code> (<code>Project Name</code>, <code>Sheet Number</code>, <code>Sheet Name</code> căn <code>Middle/Center</code>); chèn Logo &amp; mã <strong>QR Code</strong> dẫn tới mô hình CDE bằng <code>Insert → Import Image</code>.</li>
                                        <li><strong>Hình chiếu 3D tách lớp Bê tông – Thép (<code>Divide Parts + Displace Elements</code>):</strong> Chọn khối bê tông → <code>Create Parts → Divide Parts → Edit Sketch</code> vẽ đường cắt kín dạng Spline lượn sóng → chọn mảng bê tông bấm <code>Displace Elements</code> kéo tách lộ lồng thép → bấm <code>Path</code> tạo đường gióng nét đứt → <code>Lock 3D View</code>, gắn Tag/Text rồi kéo lên Sheet!</li>
                                        <li><strong>Chuẩn hóa Dimension &amp; Nét in:</strong> Duplicate Dimension đổi Tick Mark sang mũi tên <code>Arrowhead 20°</code>, nền <code>Transparent</code>; quản lý độ dày nét cắt/nét thấy thống nhất qua <code>Manage → Line Weights / Object Styles</code>.</li>
                                    </ol>
                                </div>`,
                                pitfall: 'Nếu để trống Partition cho toàn bộ cầu, chỉ cần sửa 1 thanh thép ở Mố M1 là toàn bộ số hiệu thanh thép của Trụ P1–P10 bị đảo lộn hàng loạt trên bản vẽ đã in!',
                                snippetTitle: 'shop_drawing_bbs_workflow.txt',
                                snippet: `1. Gán Partition = WBS_Pour_Sequence (vd: M1-ABUT-01)\n2. Kiểm tra Reinforcement -> Numbering -> Matching Rules\n3. Gắn Tag: Multi-Rebar Annotation (Hiển thị: Số hiệu - SL - D - @a)\n4. Chèn Bending Detail (Revit 2024+) & Callout chi tiết nối Coupler\n5. Đặt 2 bảng Schedule lên Sheet: Rebar BBS + Coupler Schedule (Filter by Partition)`,
                                quiz: { q: 'Thuộc tính nào của Rebar giúp đánh số hiệu thanh thép độc lập theo từng đợt đổ/cấu kiện mà không làm nhảy số các trụ khác?', opts: ['Comments', 'Partition', 'Mark', 'Phase Created'], ans: 1, exp: 'Revit quản lý bộ đếm Rebar Number riêng biệt cho từng giá trị Partition.' },
                                qaqc: ['100% thanh thép đã được gán Partition theo WBS', 'Không có thanh thép trùng số hiệu nhưng khác hình dạng', 'Bảng BBS và Coupler Schedule lọc khớp đúng cấu kiện trên Sheet'],
                                video: [
                                    { t: '1. Phân vùng Partition chuẩn WBS', d: 'Chốt số hiệu thanh thép riêng cho từng bệ, thân trụ và xà mũ.' },
                                    { t: '2. Multi-Rebar Annotation', d: 'Ghi chú nhanh khoảng cách rải @a, đường kính và số hiệu thanh.' },
                                    { t: '3. Bending Detail tự động', d: 'Trích xuất hình dạng uốn thật của thanh thép đặt ngay cạnh mặt cắt.' },
                                    { t: '4. Xuất Sheet BBS + Coupler', d: 'Hoàn thiện bản vẽ thi công PDF/DWG khớp tuyệt đối khối lượng.' }
                                ],
                                yt: [
                                    { t: 'Buổi 7: Tạo Khung Bản Vẽ (TitleBlock + Label) & Section View', url: 'https://www.youtube.com/watch?v=axe7NpfbSvA', src: 'AutoBIMer K02 (30p)' },
                                    { t: 'Buổi 10: Tách Phần Tử Bê Tông & Thép (Divide Parts + Displace 3D)', url: 'https://www.youtube.com/watch?v=13F4ViXdS2k', src: 'AutoBIMer K02 (10p)' },
                                    { t: 'REVIT 047: Chuẩn hóa Nét In trong Revit giống AutoCAD', url: 'https://www.youtube.com/watch?v=2wDJxJUSHNo', src: 'Revit Structure Bridge A-Z' }
                                ],
                                inputs: [
                                    { name: 'template_BBS_Bridge_2_10.csv', type: 'CSV Bảng BBS Mẫu', content: 'Partition,RebarNo,ShapeCode,Dia_mm,Qty,A_mm,B_mm,C_mm,BarLen_mm,Weight_kg\nM1-ABUT,01,21,32,48,1200,8400,1200,10480,3175.4\nM1-ABUT,02,51,16,96,1800,2400,180,8760,1327.8\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_shop_2_10.txt', type: 'Khung bài làm', content: '# TODO: Nêu vai trò của Partition, Bending Detail và cách lọc BBS + Coupler Schedule lên bản vẽ\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Giải thích vai trò của thuộc tính `Partition` trong `Rebar Numbering`.', 'Nêu công cụ gắn ghi chú (`Multi-Rebar Annotation` / `Bending Detail`) và cách lọc `BBS` + `Coupler Schedule`.'],
                                starter: `# Quy trình triển khai Shop Drawing & BBS:\n`,
                                buggy: `Để trống Partition và đánh số thanh thép bằng Text 2D thủ công.`,
                                perfect: `1. Gán thuộc tính Partition theo mã WBS từng đợt đổ để quản lý Rebar Numbering độc lập.\n2. Dùng Multi-Rebar Annotation và Bending Detail để thể hiện hình dạng uốn tự động.\n3. Lọc Rebar BBS và Coupler Schedule theo Partition đưa lên Sheet thi công.`,
                                rubric: [
                                    { l: 'Sử dụng Partition cho Rebar Numbering', w: 40, fn: c => /Partition/i.test(c) && /Number/i.test(c), h: 'Gán Partition theo WBS để quản lý Rebar Numbering' },
                                    { l: 'Multi-Rebar Annotation / Bending Detail', w: 30, fn: c => /(Multi-Rebar|Bending\s*Detail)/i.test(c), h: 'Dùng Multi-Rebar Annotation và Bending Detail' },
                                    { l: 'Lọc BBS & Coupler Schedule theo Partition', w: 30, fn: c => /BBS|Schedule/i.test(c) && /Coupler/i.test(c), h: 'Đặt cả bảng BBS và Coupler Schedule lên Sheet' }
                                ]
                            },
                            {
                                id: '2.11', title: 'Quản trị Parameter Toàn Vòng Đời Dự Án (Project, Family, Shared & Global)',
                                subtitle: 'Cách chọn đúng loại Parameter, quy tắc đặt tên & quản lý GUID, phân biệt Type vs Instance và kiểm soát dữ liệu tham biến từ giai đoạn BEP đến vận hành (IFC/COBie) trên cầu HTC-CAUHOVOI.',
                                manual: 'Mỗi kỹ sư tự tạo một file Shared Parameter riêng trên máy cá nhân làm sinh ra hàng chục biến trùng tên nhưng khác GUID (vd 3 cột "Concrete_Grade" khác nhau trong Schedule).',
                                pro: 'Quản trị tập trung 1 file Master Shared Parameters (Read-only) theo quy tắc đặt tên chuẩn, dùng đúng 4 loại Parameter và kiểm tra tự động qua Working Schedule / ACC Parameter Service.',
                                svg: 'param_lifecycle', svgCap: 'Quản trị 4 loại Parameter xuyên suốt 4 giai đoạn vòng đời dự án HTC-CAUHOVOI',
                                theory: `<p><strong>1. Phân biệt 4 loại Parameter cốt lõi trong Revit:</strong></p>
                                <ul class="list-disc pl-5 space-y-1">
                                    <li><strong>Family Parameter:</strong> Chỉ tồn tại bên trong 1 Family (dùng điều khiển hình học như <code>L_Wing</code>, <code>Skew_Angle</code>) — <em>không Tag được, không lên Schedule dự án</em>.</li>
                                    <li><strong>Project Parameter:</strong> Gắn cho Category trong 1 file dự án (dùng lọc View Filter, nhóm bảng Working Schedule nội bộ) — <em>lên được Schedule nhưng không Tag được và không gộp được qua file Link</em>.</li>
                                    <li><strong>Shared Parameter:</strong> Lưu trong file <code>.txt</code> ngoài có mã <strong>GUID duy nhất</strong> — <em>bắt buộc dùng cho mọi tham biến cần Tag, gộp Schedule đa file Link (như <code>VNC_WBS_Pour</code>, <code>VNC_Concrete_Grade</code>) và xuất IFC/COBie</em>.</li>
                                    <li><strong>Global Parameter:</strong> Biến cấp dự án giúp khóa đồng bộ 1 giá trị cho nhiều cấu kiện khác nhau (ví dụ khóa đồng bộ khe hở khe co giãn <code>40mm</code> tại cả Mố M1 và Mố M2 của cầu <code>HTC-CAUHOVOI</code>).</li>
                                </ul>
                                <p><strong>2. Quản lý suốt vòng đời dự án (Lifecycle Governance):</strong> Đặt file <code>HTC-CAUHOVOI_SharedParameters.txt</code> ở chế độ <strong>Read-only</strong> trên CDE (chỉ BIM Coordinator được thêm biến); quy ước tiền tố rõ ràng (<code>VNC_STR_</code>, <code>VNC_ISO_</code>); chọn đúng <strong>Instance</strong> (biến đổi theo từng cấu kiện như <code>WBS_Pour_Sequence</code>) hay <strong>Type</strong> (dùng chung cho cả loại như <code>Manufacturer</code>); và dùng <em>Working Schedule</em> lọc giá trị trống trước mỗi kỳ bàn giao.</p>`,
                                pitfall: 'Sai lầm nghiêm trọng nhất vòng đời dự án là xóa 1 Shared Parameter rồi tạo lại cùng tên: dù tên giống hệt nhưng GUID mới hoàn toàn, làm toàn bộ Tag trên hàng trăm bản vẽ và công thức Schedule bị mất dữ liệu tức thì!',
                                snippetTitle: 'HTC-CAUHOVOI_parameter_governance.txt',
                                snippet: `// QUY TẮC QUẢN TRỊ PARAMETER DỰ ÁN HTC-CAUHOVOI:\n1. Nguồn duy nhất: HTC-CAUHOVOI_SharedParameters.txt (Read-only trên CDE / ACC Parameter Service)\n2. Phân loại chọn đúng:\n   - Hình học nội bộ Family (L_Wing, H_Pier) -> Family Parameter\n   - Cần Tag & Gộp BOQ đa file Link          -> Shared Parameter (GUID duy nhất)\n   - Lọc nội bộ 1 file (QAQC_Status)         -> Project Parameter\n   - Khống chế khe hở chung toàn cầu (40mm)  -> Global Parameter\n3. Phân biệt Type vs Instance:\n   - WBS_Pour_Sequence, Rebar_Partition      -> Instance Parameter\n   - Bearing_Model, Coupler_Standard         -> Type Parameter`,
                                quiz: { q: 'Trên cầu HTC-CAUHOVOI, tham biến WBS_Pour_Sequence (mã đợt đổ bê tông cần gắn Tag và gộp BOQ giữa file Mố/Trụ và file Dầm) phải tạo bằng loại nào?', opts: ['Family Parameter (Type)', 'Project Parameter (Instance)', 'Shared Parameter (Instance)', 'Global Parameter'], ans: 2, exp: 'Cần Tag và gộp Schedule xuyên suốt nhiều file Link nên bắt buộc là Shared Parameter; mỗi cấu kiện thuộc 1 đợt đổ khác nhau nên phải là Instance.' },
                                qaqc: ['Toàn dự án HTC-CAUHOVOI dùng chung 1 file SharedParameters.txt (Read-only)', 'Phân biệt đúng Type vs Instance cho từng tham biến', 'Không có tham biến trùng tên khác GUID trong Schedule', 'Đã lọc Working Schedule kiểm tra 0% ô dữ liệu bị bỏ trống trước khi phát hành'],
                                video: [
                                    { t: '1. Chọn đúng 4 loại Parameter', d: 'Hiểu ranh giới giữa Family, Project, Shared và Global Parameter.' },
                                    { t: '2. Kiểm soát GUID & Đặt tên chuẩn', d: '1 file Shared Parameters duy nhất đặt Read-only trên CDE để tránh trùng GUID.' },
                                    { t: '3. Phân biệt Type vs Instance', d: 'Tránh lỗi sửa WBS của Trụ P1 làm nhảy luôn WBS của Mố M1.' },
                                    { t: '4. QA/QC & Map IFC/COBie bàn giao', d: 'Dùng Working Schedule rà soát dữ liệu trống và xuất Pset vận hành LOD 500.' }
                                ],
                                yt: [{ t: 'Revit Parameter Management Best Practices', q: 'Revit shared project family global parameters management best practices' }],
                                inputs: [
                                    { name: 'HTC-CAUHOVOI_Master_Parameter_Matrix.csv', type: 'CSV Ma trận Parameter', content: 'ParamName,ParamType,Binding,Group,Stage,Usage\nVNC_WBS_Pour,Shared,Instance,04_WBS_BOQ,Design-Const,Gan dot do M1/P1/M2 & gom BOQ\nVNC_Concrete_Grade,Shared,Instance,02_Material,Design-BOQ,Mac be tong C35/C40/C45/C50\nVNC_Uniclass_Ss,Shared,Type,01_ISO19650,Design-FM,Ma phan loai ISO 19650 & IFC\nVNC_ExpJoint_Gap,Global,Project,02_Geometry,Design,Khoa dong bo khe co gian 40mm\nL_Wing,Family,Instance,Dimensions,Family,Bien hinh hoc noi bo Mo M1\n', mime: 'text/csv', bom: true },
                                    { name: 'HTC-CAUHOVOI_SharedParameters_Master.txt', type: 'Shared Params (.txt)', content: makeSharedParamsTxt(), mime: 'text/plain', bom: false },
                                    { name: 'starter_param_lifecycle_2_11.txt', type: 'Khung bài làm', content: '// TODO: Phân loại 4 loại Parameter (Family/Project/Shared/Global), giải thích GUID & Type vs Instance cho dự án HTC-CAUHOVOI\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Phân biệt đúng công dụng của 4 loại: `Family`, `Project`, `Shared` và `Global Parameter`.', 'Nêu rõ cơ chế quản lý 1 file `Shared Parameter` (`GUID` duy nhất, `Read-only`).', 'Phân biệt chính xác `Instance` (như `WBS_Pour_Sequence`) và `Type` parameter.'],
                                starter: `// Kế hoạch quản trị Parameter vòng đời dự án HTC-CAUHOVOI:\n`,
                                buggy: `Cho mỗi kỹ sư tự tạo Shared Parameter trên máy cá nhân và đặt WBS_Pour làm Type Parameter.`,
                                perfect: `1. Phân loại: Family Parameter (hình học nội bộ), Project Parameter (lọc nội bộ 1 file), Shared Parameter (có GUID duy nhất để Tag & gộp Schedule đa file Link), Global Parameter (khóa đồng bộ kích thước/khe hở toàn dự án).\n2. Quản trị vòng đời: Dùng duy nhất 1 file SharedParameters.txt đặt Read-only trên CDE; đặt WBS_Pour_Sequence là Instance Parameter và Uniclass/Manufacturer là Type Parameter; kiểm tra bằng Working Schedule trước khi xuất IFC.`,
                                rubric: [
                                    { l: 'Phân biệt đủ 4 loại Family / Project / Shared / Global', w: 40, fn: c => /Family/i.test(c) && /Project/i.test(c) && /Shared/i.test(c) && /Global/i.test(c), h: 'Nêu đủ 4 loại: Family, Project, Shared và Global Parameter' },
                                    { l: 'Quản trị 1 file Shared Parameter (GUID / Read-only)', w: 30, fn: c => /GUID|Read-only|duy nhất/i.test(c), h: 'Quản lý tập trung 1 file SharedParameters.txt (Read-only, GUID duy nhất)' },
                                    { l: 'Phân biệt đúng Instance vs Type Parameter', w: 30, fn: c => /Instance/i.test(c) && /Type/i.test(c), h: 'WBS_Pour_Sequence là Instance; Manufacturer/Uniclass là Type' }
                                ]
                            },
                            {
                                id: '2.12', title: 'Shared Parameters, Phân loại ISO 19650 / Uniclass 2015 & Mã hóa WBS',
                                subtitle: 'Thiết lập file Shared Parameters chuẩn để gắn mã Uniclass 2015 và mã đợt đổ bê tông (WBS) cho mọi cấu kiện cầu.',
                                manual: 'Tạo Project Parameter rời rạc ở từng file khiến không thể gộp bảng thống kê khi Link nhiều mô hình cầu.',
                                pro: 'Dùng duy nhất 1 file Shared Parameters (.txt) toàn dự án chứa Uniclass_Ss_Code, WBS_Pour_Sequence và Concrete_Grade.',
                                svg: 'wbs_iso', svgCap: 'Cây phân loại WBS & Uniclass 2015 cho Công trình Cầu',
                                theory: `<p>Mọi tham biến dùng để <strong>Tag</strong> hoặc lên <strong>Schedule đa mô hình</strong> bắt buộc phải là <strong>Shared Parameter</strong> (có mã GUID duy nhất). Phân loại chuẩn quốc tế dùng <code>Uniclass 2015</code> (ví dụ <code>Ss_20_30</code> cho Trụ cầu, <code>Ss_30_10</code> cho Dầm cầu).</p>`,
                                pitfall: 'Không bao giờ xóa rồi tạo lại Shared Parameter cùng tên — GUID sẽ thay đổi làm toàn bộ Schedule và Tag ở các file Link mất dữ liệu.',
                                snippetTitle: 'uniclass_wbs_mapping.csv',
                                snippet: `Element,Uniclass_Ss_Code,WBS_Pour_Sequence,Concrete_Grade\nBệ trụ P1,Ss_20_20,P1-POUR-01,C40\nThân trụ P1,Ss_20_30,P1-POUR-02,C45\nĐốt dầm K1,Ss_30_10,P1-SEG-K1,C50`,
                                quiz: { q: 'Vì sao bắt buộc dùng chung 1 file Shared Parameters (.txt) cho toàn dự án thay vì Project Parameter?', opts: ['File nhẹ hơn', 'Có mã GUID duy nhất giúp gom Schedule và Tag xuyên suốt nhiều file Link', 'Revit không có Project Parameter', 'Tự động dịch sang tiếng Anh'], ans: 1, exp: 'GUID thống nhất cho phép Multi-Category Schedule đọc dữ liệu từ nhiều file Revit Link.' },
                                qaqc: ['Toàn dự án dùng chung 1 file Shared Parameters .txt', '100% cấu kiện có mã Uniclass_Ss_Code', 'Đã gắn mã WBS_Pour_Sequence cho mọi đợt đổ'],
                                video: [
                                    { t: '1. Tại sao phải dùng Shared Parameter?', d: 'GUID đồng nhất giúp Schedule gom dữ liệu từ 10 file Revit Link khác nhau.' },
                                    { t: '2. Mã phân loại Uniclass 2015', d: 'Chuẩn phân loại hệ thống (Ss) và sản phẩm (Pr) theo ISO 19650.' },
                                    { t: '3. Mã hóa đợt đổ bê tông WBS', d: 'Liên kết trực tiếp mô hình 3D với tiến độ 4D và thanh toán 5D.' },
                                    { t: '4. Kiểm tra bằng Revit Schedule', d: 'Lọc các cấu kiện bị trống mã Uniclass để hoàn thiện 100%.' }
                                ],
                                yt: [{ t: 'Revit Shared Parameters & Uniclass 2015', q: 'Revit shared parameters Uniclass 2015 ISO 19650' }],
                                inputs: [
                                    { name: 'InfraBIM_SharedParameters_2_11.txt', type: 'Revit Shared Params (.txt)', content: makeSharedParamsTxt(), mime: 'text/plain', bom: false },
                                    { name: 'input_WBS_Uniclass_2_11.csv', type: 'CSV Bảng mã', content: 'Component,Uniclass_Ss_Code,WBS_Pour\nPile,Ss_20_10,P1-PILE\nPier,Ss_20_30,M1-PILE\nGirder,Ss_30_10,SPAN1-G1\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_wbs_2_11.txt', type: 'Khung bài làm', content: '# TODO: Khai báo 3 Shared Parameters chuẩn cho dự án cầu và ví dụ mã Uniclass 2015\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Sử dụng `Shared Parameter` (có `GUID`) thay vì Project Parameter.', 'Khai báo các biến `Uniclass_Ss_Code`, `WBS_Pour_Sequence`, `Concrete_Grade`.', 'Gán đúng ví dụ mã Uniclass nhóm `Ss_20` (Phần dưới) và `Ss_30` (Phần trên).'],
                                starter: `# Cấu hình Shared Parameters & WBS:\n`,
                                buggy: `Tạo Project Parameter tên "GhiChu" gõ tay tự do.`,
                                perfect: `1. Dùng 1 file Shared Parameters (.txt có GUID duy nhất) cho toàn dự án.\n2. Khai báo: Uniclass_Ss_Code, WBS_Pour_Sequence, Concrete_Grade.\n3. Ví dụ: Trụ cầu (Ss_20_30, C45), Dầm hộp (Ss_30_10, C50).`,
                                rubric: [
                                    { l: 'Dùng Shared Parameter (GUID)', w: 35, fn: c => /Shared\s*Parameter/i.test(c), h: 'Bắt buộc dùng Shared Parameter' },
                                    { l: 'Đủ tham biến Uniclass, WBS, Concrete_Grade', w: 35, fn: c => /Uniclass/i.test(c) && /WBS/i.test(c) && /Concrete/i.test(c), h: 'Khai báo Uniclass_Ss_Code, WBS_Pour_Sequence, Concrete_Grade' },
                                    { l: 'Mã Uniclass Ss_20 & Ss_30', w: 30, fn: c => /Ss_20/.test(c) && /Ss_30/.test(c), h: 'Nêu ví dụ mã Ss_20 (Phần dưới) và Ss_30 (Phần trên)' }
                                ]
                            },
                            {
                                id: '2.13', title: 'Thiết lập Schedule Bê tông, Cốt thép, Coupler, Dự ứng lực & Xuất BOQ',
                                subtitle: 'Tạo Multi-Category Schedule có Calculated Value (tính khối lượng thép kg, mật độ thép kg/m³), tổng hợp Coupler và kiểm soát sai số BOQ.',
                                manual: 'Xuất từng bảng rời rạc rồi gõ tay công thức nhân tỷ trọng thép 7850 kg/m³ trong Excel.',
                                pro: 'Dùng Calculated Value ngay trong Revit Schedule để tự động tính khối lượng thép (kg), bật Calculate Totals và lọc theo WBS.',
                                svg: 'schedule_boq', svgCap: 'Luồng Shared Parameters → Calculated Value → Multi-Category Schedule → BOQ',
                                theory: `<p>Trong Revit Rebar Schedule, tạo <strong>Calculated Value</strong> tính khối lượng thép: <code>Weight_kg = (Total Bar Length / 1 m) * 0.006165 * (Bar Diameter / 1 mm)^2</code>, sau đó bật <strong>Calculate Totals</strong> ở tab Formatting và đối chiếu chỉ số hàm lượng thép (<code>kg/m³</code>) để phát hiện sớm lỗi đặt trùng thép.</p><div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
                                    <div class="font-extrabold text-teal-900 flex items-center gap-1.5"><i class="fa-solid fa-list-check"></i> Nguyên tắc Phân chia Family theo Dự toán &amp; Bóc Ván khuôn (Formwork):</div>
                                    <p class="text-slate-700 leading-relaxed">Để bảng Schedule khớp 1-1 với định mức dự toán Việt Nam (<code>06.THKL</code>), cần tách riêng các phần tử có <strong>đơn giá khác nhau</strong> ngay từ lúc dựng (ví dụ: Bệ móng C30 riêng, Thân trụ C30 riêng, Xà mũ C30 riêng, Đá kê gối riêng) và dùng <code>Material Takeoff</code> hoặc <code>Paint / Face Area</code> (loại trừ mặt đáy tiếp đất &amp; mặt trên tự do) để bóc chính xác diện tích <strong>m² ván khuôn</strong> từng đợt đổ.</p>
                                </div>`,
                                pitfall: 'Luôn kiểm tra chỉ số hàm lượng thép (kg/m³) theo kinh nghiệm: Cọc khoan nhồi ~90–130 kg/m³, Thân trụ ~130–180 kg/m³, Xà mũ/Dầm hộp ~160–240 kg/m³. Nếu thấy số nhảy lên 350 kg/m³, chắc chắn có thanh thép bị copy chồng lên nhau!',
                                snippetTitle: 'revit_schedule_boq_formulas.txt',
                                snippet: `// Khối lượng thép (kg) trong Revit Calculated Value:\nWeight_kg = (Total Bar Length / 1 m) * (0.006165 * (Bar Diameter / 1 mm)^2)\n// Mật độ cốt thép (kg/m3):\nRebar_Ratio = Weight_kg / (Volume / 1 m3)\n// Tổng hợp Coupler: Group by Type & Bar Size -> Count`,
                                quiz: { q: 'Khi kiểm tra BOQ thân trụ cầu thấy mật độ cốt thép đạt 380 kg/m³ (bất thường), nguyên nhân khả dĩ nhất là gì?', opts: ['Sai tỷ trọng bê tông', 'Có nhóm thanh thép bị đặt trùng (Duplicate) hoặc sai đơn vị Calculated Value', 'Thiếu mã Uniclass', 'Chưa bật Dark Mode'], ans: 1, exp: 'Đối soát mật độ thép kg/m³ là mẹo QA/QC nhanh nhất để phát hiện lỗi trùng thép hoặc sai công thức đơn vị.' },
                                qaqc: ['Công thức Calculated Value chia đơn vị chuẩn (/ 1 m, / 1 mm)', 'Đã bật Calculate Totals ở tab Formatting', 'Đối soát hàm lượng thép kg/m³ nằm trong ngưỡng hợp lý'],
                                video: [
                                    { t: '1. Multi-Category Schedule', d: 'Gom toàn bộ Mố, Trụ, Dầm theo mã WBS_Pour_Sequence.' },
                                    { t: '2. Calculated Value cho Thép', d: 'Dùng công thức 0.006165 * D^2 * L để tính kg ngay trong Revit.' },
                                    { t: '3. Sorting & Grouping', d: 'Nhóm theo Concrete_Grade và WBS, bỏ tick Itemize every instance để tổng hợp.' },
                                    { t: '4. Đối soát sai số BOQ', d: 'Kiểm tra mật độ thép (kg/m³) phát hiện lỗi đặt trùng thanh thép.' }
                                ],
                                yt: [
                                    { t: '043 Revit: Cách phân chia Family theo Dự toán & Kiểm soát Khối lượng', url: 'https://www.youtube.com/watch?v=cLQuoOb3S0U', src: 'Revit Structure Bridge A-Z' },
                                    { t: 'Revit Rebar Weight Schedule Calculated Value', q: 'Revit rebar schedule weight kg calculated value formula' }
                                ],
                                inputs: [
                                    { name: 'input_BOQ_Bridge_2_12.csv', type: 'CSV BOQ Mẫu', content: 'WBS,Concrete_m3,Rebar_kg,Couplers_ea,Ratio_kg_m3\nM1-ABUT,125.4,15675,96,125.0\nM1-PILE,86.2,13792,64,160.0\n', mime: 'text/csv', bom: true },
                                    { name: 'InfraBIM_SharedParameters_2_12.txt', type: 'Shared Params (.txt)', content: makeSharedParamsTxt(), mime: 'text/plain', bom: false },
                                    { name: 'starter_boq_2_12.txt', type: 'Khung công thức', content: '// TODO: Viết công thức Calculated Value tính Weight_kg và thiết lập Calculate Totals\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Viết công thức `Calculated Value` tính khối lượng thép (`0.006165` hoặc `7850`).', 'Nêu rõ bước bật `Calculate Totals` và nhóm theo `WBS` / `Concrete_Grade`.'],
                                starter: `// Công thức Schedule BOQ:\n`,
                                buggy: `Đếm số thanh thép rồi ước lượng 100kg/m3.`,
                                perfect: `1. Calculated Value: Weight_kg = (Total Bar Length / 1 m) * 0.006165 * (Bar Diameter / 1 mm)^2\n2. Tab Sorting/Grouping: Group by WBS_Pour_Sequence và Concrete_Grade.\n3. Tab Formatting: Bật Calculate Totals cho Volume và Weight_kg.`,
                                rubric: [
                                    { l: 'Công thức Calculated Value tính kg thép', w: 50, fn: c => /0\.006165|7850/.test(c), h: 'Dùng hằng số 0.006165 * D^2 hoặc tỷ trọng 7850 kg/m3' },
                                    { l: 'Calculate Totals & Group by WBS', w: 50, fn: c => /Calculate\s*Totals/i.test(c) && /WBS/i.test(c), h: 'Bật Calculate Totals và nhóm theo WBS' }
                                ]
                            },
                            {
                                id: '2.14', title: 'Mô hình Địa chất Hố khoan, Profile 2D Mặt cầu & Hạ tầng Phụ trợ (Hố ga, Cống, Hào)',
                                subtitle: 'Hoàn thiện hệ sinh thái BIM Hạ tầng quanh cầu: đối chiếu mũi cọc với địa tầng, quét Profile 2D mặt cầu/lan can và dựng thư viện thoát nước tham biến.',
                                manual: 'Chỉ dựng mỗi kết cấu cầu trơ trọi, tách rời địa chất hố khoan và bỏ sót toàn bộ hố ga, cống tròn, hào kỹ thuật dẫn tới xung đột khi thi công đường đầu cầu.',
                                pro: 'Dựng mô hình địa tầng kiểm tra ngàm mũi 28/20 cọc khoan nhồi, dùng Metric Profile.rft quét Sweep bản mặt cầu/gờ lan can và tạo thư viện Hố ga/Cống tròn tham biến.',
                                svg: 'infra_geology_profile', svgCap: 'Địa chất Hố khoan · Profile 2D Mặt cầu & Gờ lan can · Hố ga/Cống/Hào kỹ thuật',
                                theory: `<p>Một mô hình BIM Cầu Đường chuyên nghiệp trên dự án đường cao tốc (như <strong>Cao tốc TP.HCM – Chơn Thành</strong>) không dừng ở Mố–Trụ–Dầm mà cần khép kín 3 hạng mục hạ tầng liên quan mật thiết:</p>
                                <div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
                                    <div class="font-extrabold text-indigo-900 flex items-center gap-1.5"><i class="fa-solid fa-layer-group"></i> Quy trình 3 bước khép kín Hạ tầng &amp; Địa chất:</div>
                                    <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                                        <li><strong>Mô hình Địa chất Hố khoan (Borehole Geology):</strong> Nhập cao độ các lớp đất (Đất đắp → Sét dẻo → Đá/Sét cứng) từ bảng khảo sát địa chất để kiểm tra trực quan chiều dài ngàm mũi cọc khoan nhồi (28 cọc D1000 Cầu Hố Voi &amp; 20 cọc Cầu Suối Chợ N2) vào tầng chịu lực.</li>
                                        <li><strong>Profile 2D (<code>Metric Profile.rft</code>) cho Bản mặt cầu &amp; Gờ lan can:</strong> Vẽ tiết diện chuẩn 2D có dốc ngang 2%, Load vào dự án rồi dùng lệnh <code>Sweep (Pick Path)</code> dọc theo tim tuyến 3D để dựng đồng bộ Bản mặt cầu, Lớp phủ bê tông nhựa và Gờ chắn bánh/Lan can C25.</li>
                                        <li><strong>Thư viện Hạ tầng Phụ trợ Tham biến:</strong> Tạo Family <strong>Hố ga thoát nước</strong> (khóa chiều sâu theo biến Instance tự động bám cao độ đáy cống), <strong>Cống tròn ly tâm</strong> và <strong>Hào kỹ thuật</strong> để phối hợp Clash hoàn chỉnh khu vực đường đầu cầu và tứ nón.</li>
                                    </ol>
                                </div>`,
                                pitfall: 'Không bao giờ dùng kích thước cứng cho chiều sâu Hố ga hoặc chiều dài Cọc khoan nhồi — bắt buộc đặt thành Instance Parameter để mỗi vị trí tự co giãn theo cao độ địa tầng và độ dốc thoát nước thực tế.',
                                snippetTitle: 'infra_geology_profile_checklist.txt',
                                snippet: `CHECKLIST HẠ TẦNG & ĐỊA CHẤT CẦU ĐƯỜNG:\n1. Địa chất 3D: Khớp cao độ hố khoan -> Kiểm tra chiều sâu ngàm mũi cọc vào tầng chịu lực.\n2. Profile 2D (Metric Profile.rft): Quét Sweep dọc tim tuyến cho Bản mặt cầu & Gờ lan can C25.\n3. Hố ga / Cống tròn / Hào kỹ thuật: Biến chiều sâu H_Depth = Instance, khớp cao độ đáy cống & tránh va chạm bản quá độ 8m.`,
                                quiz: { q: 'Trong quy trình dựng Bản mặt cầu và Gờ lan can chạy dọc theo đường cong/dốc dọc tim tuyến, loại Family Template nào dùng để vẽ tiết diện 2D nạp vào lệnh Sweep?', opts: ['Metric Furniture.rft', 'Metric Profile.rft', 'Metric Detail Item.rft', 'Metric Titleblock.rft'], ans: 1, exp: 'Metric Profile.rft là mẫu chuẩn để vẽ biên dạng mặt cắt 2D kín, sau đó nạp vào Sweep / Swept Blend chạy dọc đường dẫn tim cầu.' },
                                qaqc: ['Có mô hình địa tầng đối chiếu cao độ mũi cọc khoan nhồi', 'Bản mặt cầu & Gờ lan can dùng Profile 2D bám đúng dốc ngang 2%', 'Hố ga/Cống tròn dùng biến chiều sâu Instance và không va chạm Bản quá độ 8m'],
                                video: [
                                    { t: '1. Nhập lớp Địa chất Hố khoan', d: 'Dựng bề mặt phân lớp địa tầng kiểm tra chiều dài ngàm cọc.' },
                                    { t: '2. Tạo Profile 2D Bản mặt cầu & Lan can', d: 'Dùng Metric Profile.rft vẽ mặt cắt có dốc 2% rồi quét Sweep.' },
                                    { t: '3. Dựng Hố ga & Cống tròn tham biến', d: 'Gán biến Instance chiều sâu bám cao độ đáy cống thực tế.' },
                                    { t: '4. Phối hợp tổng thể khu vực đường đầu cầu', d: 'Check Clash giữa Hào kỹ thuật, Hố ga với Bản quá độ 8m & Tứ nón.' }
                                ],
                                yt: [
                                    { t: '032 Revit: Thêm thông tin Địa chất vào Mô hình Cầu', url: 'https://www.youtube.com/watch?v=OhGswOd76wM', src: 'Revit Structure Bridge A-Z' },
                                    { t: 'B013 Revit: Profile 2D vẽ Bản mặt cầu & Gờ lan can', url: 'https://www.youtube.com/watch?v=JgCzG-TqFMY', src: 'Revit Structure Bridge A-Z' },
                                    { t: 'B011 Revit: Dựng Hố ga thoát nước sử dụng Tham số', url: 'https://www.youtube.com/watch?v=3DnCMGeBc58', src: 'Revit Structure Bridge A-Z' }
                                ],
                                inputs: [
                                    { name: 'dia_chat_ho_khoan_2_14.csv', type: 'CSV Địa chất Hố khoan', content: 'Layer,Soil_Type,Top_Elev_m,Bottom_Elev_m,SPT_N\nL1,Dat dap cat pha,24.5,20.0,8\nL2,Set deo mem,20.0,5.5,14\nL3,Set cung / Da phong hoa,5.5,-18.0,45\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_infra_2_14.txt', type: 'Khung bài làm', content: '# TODO: Trinh bay quy trinh doi chieu Dia chat mui coc, dung Profile 2D (Sweep) va bien Instance cho Ho ga/Cong tron\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu mục đích dựng mô hình `Địa chất` hố khoan để kiểm tra cao độ ngàm mũi cọc.', 'Nêu cách dùng `Metric Profile` (`Profile 2D`) + `Sweep` dựng Bản mặt cầu/Lan can và biến `Instance` cho `Hố ga` / `Cống tròn`.'],
                                starter: `# Quy trình Địa chất, Profile 2D & Hạ tầng Phụ trợ Cầu Đường:\n`,
                                buggy: `Ve ho ga kich thuoc cung cho tat ca vi tri va khong can kiem tra dia chat mui coc.`,
                                perfect: `1. Dung mo hinh Dia chat ho khoan doi chieu truc quan cao do ngam mui coc khoan nhoi vao tang chiu luc.\n2. Dung Metric Profile (Profile 2D) quet Sweep doc tim cau cho Ban mat cau va Go lan can.\n3. Dung thu vien Ho ga, Cong tron, Hao ky thuat voi bien chieu sau dang Instance de tu co gian theo cao do day cong va tranh va cham Ban qua do 8m.`,
                                rubric: [
                                    { l: 'Mô hình Địa chất đối chiếu ngàm mũi cọc', w: 35, fn: c => /(địa chất|dia chat|địa tầng|dia tang)/i.test(c) && /(cọc|coc)/i.test(c), h: 'Nêu đối chiếu mô hình địa chất với cao độ ngàm mũi cọc' },
                                    { l: 'Profile 2D (Metric Profile) + Sweep cho Mặt cầu/Lan can', w: 35, fn: c => /Profile/i.test(c) && /Sweep/i.test(c), h: 'Dùng Metric Profile (Profile 2D) kết hợp lệnh Sweep' },
                                    { l: 'Hố ga / Cống tròn dùng biến Instance', w: 30, fn: c => /(Hố ga|Ho ga|Cống|Cong)/i.test(c) && /Instance/i.test(c), h: 'Gán biến chiều sâu Hố ga/Cống tròn dạng Instance' }
                                ]
                            }
                        ]
                    }
                ]
            },

            // KHÓA 3: BIM COORDINATOR (8 BÀI)
            {
                id: 'coord',
                badge: 'KHÓA 3 · QUẢN LÝ & ĐIỀU PHỐI',
                title: 'Từ BIM Senior thăng tiến lên BIM Coordinator (Mastery)',
                shortTitle: 'BIM Coordinator',
                level: 'BIM Senior → BIM Coordinator',
                theme: 'amber',
                icon: 'fa-sitemap',
                desc: 'Chuyển dịch tư duy từ dựng hình sang điều phối dự án: ISO 19650 (EIR/BEP/MIDP), quản trị CDE, Ma trận Va chạm, Model Health Audit và nghệ thuật điều hành họp ICE.',
                tags: ['ISO 19650 & BEP', 'Quản trị CDE', 'Clash Matrix & BCF', 'Model Health Audit', 'Họp ICE & KPI'],
                sandboxSub: 'Command Center: Naming, Clash & Audit',
                refSub: 'Thuật ngữ ISO 19650 & Ngưỡng Audit',
                reference: [
                    { name: 'OIR / AIR / EIR (ISO 19650)', desc: 'Hệ thống yêu cầu thông tin từ cấp Tổ chức (OIR), Tài sản (AIR) đến Hợp đồng trao đổi (EIR).', snippet: 'OIR → AIR → EIR (Chủ đầu tư ban hành)' },
                    { name: 'BEP (Pre-contract & Post-contract)', desc: 'Kế hoạch thực hiện BIM của Nhà thầu/Tư vấn để đáp ứng EIR của Chủ đầu tư.', snippet: 'Pre-BEP (Đấu thầu) → Post-BEP (Triển khai)' },
                    { name: 'TIDP & MIDP', desc: 'TIDP: Lịch bàn giao của từng bộ môn; MIDP: Lịch bàn giao tổng hợp toàn dự án.', snippet: 'TIDP (ARC + STR + MEP) → MIDP (Master)' },
                    { name: 'CDE 4 Trạng thái (ISO 19650-2)', desc: 'WIP (Nội bộ) → Shared (Phối hợp) → Published (Thi công) → Archived (Lưu trữ).', snippet: 'S0 (WIP) → S1-S3 (Shared) → A1-A4 (Published)' },
                    { name: 'Quy tắc đặt tên file ISO 19650', desc: '7 trường chuẩn phân cách bằng dấu gạch ngang.', snippet: 'Project-Originator-Volume-Level-Type-Role-Number' },
                    { name: 'Ngưỡng Model Health Audit', desc: 'File < 300MB, Warnings < 200, Imported CAD = 0, In-Place Families < 10.', snippet: 'Grade A: Score >= 85/100' }
                ],
                modules: [
                    {
                        name: 'Module 1: Tư duy Quản lý & ISO 19650 – CDE',
                        lessons: [
                            {
                                id: '3.1', title: 'Chuyển dịch Tư duy lên BIM Coordinator & Hệ sinh thái ISO 19650 (EIR, BEP, MIDP)',
                                subtitle: 'Hiểu rõ vai trò BIM Coordinator và mối liên kết giữa OIR, AIR, EIR, BEP, TIDP và MIDP trong dự án thực tế.',
                                manual: 'BIM Senior chỉ tập trung dựng đẹp mô hình bộ môn mình, thiếu cái nhìn tổng thể về tiến độ bàn giao liên bộ môn.',
                                pro: 'BIM Coordinator quản trị luồng thông tin theo ISO 19650: đọc hiểu EIR, lập Post-BEP, tổng hợp TIDP thành MIDP.',
                                svg: 'cde_iso', svgCap: 'Hệ sinh thái tài liệu ISO 19650 & Vai trò BIM Coordinator',
                                theory: `<p>Sự khác biệt cốt lõi: <strong>BIM Senior</strong> giải quyết bài toán <em>"Dựng mô hình này như thế nào cho đúng?"</em>, còn <strong>BIM Coordinator</strong> giải quyết bài toán <em>"Làm sao để 5 bộ môn (ARC-STR-MEP-INFRA) khớp nhau 100% đúng hạn bàn giao MIDP?"</em>.</p>`,
                                pitfall: 'Rất nhiều dự án bị tranh chấp thanh toán BIM vì BEP viết chung chung không bám sát EIR và không có MIDP gắn mốc ngày bàn giao cụ thể cho từng bộ môn.',
                                snippetTitle: 'iso19650_document_flow.txt',
                                snippet: `1. Chủ đầu tư (Appointing Party) ban hành: EIR (Exchange Information Requirements)\n2. Đơn vị tư vấn/Nhà thầu lập: BEP (BIM Execution Plan)\n3. Từng nhóm bộ môn lập: TIDP (Task Information Delivery Plan)\n4. BIM Coordinator tổng hợp thành: MIDP (Master Information Delivery Plan)`,
                                quiz: { q: 'Tài liệu nào do Chủ đầu tư (Appointing Party) ban hành để quy định yêu cầu thông tin BIM của dự án?', opts: ['BEP', 'EIR', 'TIDP', 'BCF'], ans: 1, exp: 'EIR (Exchange Information Requirements) do Chủ đầu tư ban hành; Nhà thầu/Tư vấn phản hồi bằng BEP.' },
                                qaqc: ['Đã đối chiếu đủ yêu cầu LOD/LOI trong EIR', 'Post-BEP có ma trận trách nhiệm RACI', 'MIDP tổng hợp đủ lịch nộp từ các TIDP'],
                                video: [
                                    { t: '1. Tư duy Senior vs Coordinator', d: 'Chuyển từ sản xuất mô hình sang quản trị chất lượng & xung đột.' },
                                    { t: '2. Đọc hiểu EIR', d: 'Xác định rõ LOD/LOI, định dạng bàn giao và mốc thời gian của Chủ đầu tư.' },
                                    { t: '3. Lập Post-contract BEP', d: 'Chốt quy tắc tọa độ, phần mềm, ma trận trách nhiệm RACI.' },
                                    { t: '4. Tổng hợp TIDP → MIDP', d: 'Kiểm soát lịch phát hành mô hình hàng tuần của toàn dự án.' }
                                ],
                                yt: [{ t: 'ISO 19650 Explained: EIR, BEP, TIDP, MIDP', q: 'ISO 19650 EIR BEP TIDP MIDP explained' }],
                                inputs: [
                                    { name: 'template_MIDP_TIDP_3_1.csv', type: 'CSV MIDP Mẫu', content: 'DocCode,Discipline,LOD,Status,DueDate\nHTC-BCM-BR01-ZZ-M3-S-0001,STR,350,S2,2026-12-20\nHTC-BCM-BR01-ZZ-M3-M-0001,MEP,350,S2,2026-12-20\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_bep_3_1.txt', type: 'Khung bài làm', content: '# TODO: Giải thích vai trò của EIR, BEP, TIDP và MIDP trong dự án\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Phân biệt chính xác `EIR` (Chủ đầu tư) và `BEP` (Nhà thầu/Tư vấn).', 'Giải thích mối quan hệ giữa `TIDP` và `MIDP`.'],
                                starter: `# Hệ sinh thái tài liệu ISO 19650:\n`,
                                buggy: `BEP là do Chủ đầu tư viết để yêu cầu nhà thầu, còn EIR là lịch nộp file.`,
                                perfect: `1. EIR (Exchange Information Requirements): Do Chủ đầu tư ban hành nêu rõ yêu cầu thông tin.\n2. BEP (BIM Execution Plan): Do Nhà thầu/Tư vấn lập để đáp ứng EIR.\n3. TIDP: Lịch bàn giao của từng bộ môn; BIM Coordinator tổng hợp tất cả TIDP thành MIDP toàn dự án.`,
                                rubric: [
                                    { l: 'Phân biệt đúng EIR và BEP', w: 50, fn: c => /EIR/.test(c) && /BEP/.test(c) && /(Chủ đầu tư|Appointing)/i.test(c), h: 'EIR do Chủ đầu tư ban hành; BEP do Nhà thầu/Tư vấn lập' },
                                    { l: 'Mối quan hệ TIDP → MIDP', w: 50, fn: c => /TIDP/.test(c) && /MIDP/.test(c), h: 'Tổng hợp các TIDP của từng bộ môn thành MIDP' }
                                ]
                            },
                            {
                                id: '3.2', title: 'Quản trị CDE (ACC / BIM 360), Luồng 4 Trạng thái & Đặt tên ISO 19650',
                                subtitle: 'Kiểm soát luồng duyệt WIP → Shared → Published → Archived và quy tắc đặt tên file 7 trường chuẩn ISO 19650.',
                                manual: 'Gửi file qua Zalo/Google Drive đặt tên "MoHinh_Final_SuaLan3_MoiNhat.rvt" gây nhầm lẫn phiên bản thi công.',
                                pro: 'Quản trị tập trung trên CDE theo 4 vùng trạng thái và quy ước đặt tên 7 trường chuẩn hóa.',
                                svg: 'cde_iso', svgCap: 'Luồng 4 trạng thái CDE: WIP → Shared → Published → Archived',
                                theory: `<p>Quy tắc đặt tên chuẩn ISO 19650 gồm 7 trường phân cách bằng dấu gạch ngang: <code>Project-Originator-Volume-Level-Type-Role-Number</code> (Ví dụ: <code>HTC-BCM-BR01-ZZ-M3-S-0001.rvt</code>).</p>`,
                                pitfall: 'Không bao giờ gắn số phiên bản (v1, v2, Final) vào tên file trên CDE — hệ thống CDE tự quản lý lịch sử Revision, đổi tên file sẽ làm gãy toàn bộ đường dẫn Revit Link và lịch sử Clash!',
                                snippetTitle: 'iso19650_naming_convention.txt',
                                snippet: `Cấu trúc: [Project]-[Originator]-[Volume]-[Level]-[Type]-[Role]-[Number]\nVí dụ:    HTC-BCM-BR01-ZZ-M3-S-0001.rvt\n- M3: Mô hình 3D | S: Structural (Kết cấu) | ZZ: Nhiều tầng/Toàn cầu`,
                                quiz: { q: 'Trạng thái nào trên CDE dùng để các bộ môn khác tham chiếu Link và chạy kiểm tra va chạm (Clash)?', opts: ['WIP (S0)', 'SHARED (S1–S3)', 'ARCHIVED', 'Trash'], ans: 1, exp: 'Mô hình sau khi QA/QC sạch lỗi ở WIP sẽ được đẩy sang SHARED để các bộ môn phối hợp.' },
                                qaqc: ['Tên file đúng đủ 7 trường ISO 19650', 'Không chứa dấu cách, tiếng Việt có dấu hay hậu tố Final/v2', 'Phân quyền đúng 4 thư mục WIP/Shared/Published/Archived'],
                                video: [
                                    { t: '1. Vùng WIP (S0)', d: 'Không gian làm việc nội bộ của từng bộ môn, người khác chưa thấy.' },
                                    { t: '2. Vùng SHARED (S1-S3)', d: 'Chỉ đẩy sang Shared sau khi đã QA/QC sạch lỗi để phối hợp Clash.' },
                                    { t: '3. Vùng PUBLISHED (A1-A4)', d: 'Đã được Chủ đầu tư phê duyệt chính thức để thi công.' },
                                    { t: '4. Quy tắc đặt tên 7 trường', d: 'Tuyệt đối không dùng dấu cách, tiếng Việt có dấu hay chữ "Final".' }
                                ],
                                yt: [{ t: 'ISO 19650 CDE Workflow & File Naming', q: 'ISO 19650 CDE WIP Shared Published file naming' }],
                                inputs: [
                                    { name: 'input_Naming_Test_3_2.csv', type: 'CSV Kiểm tra Tên File', content: 'RawFileName,Status\nCau_MoiNhat_Final.rvt,INVALID\nHTC-BCM-BR01-ZZ-M3-S-0001.rvt,VALID\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_naming_3_2.txt', type: 'Khung bài làm', content: '# TODO: Đặt lại tên chuẩn ISO 19650 (7 trường) cho mô hình 3D Kết cấu Cầu 01 và nêu 4 trạng thái CDE\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Viết ít nhất 1 tên file đúng chuẩn 7 trường dạng `HTC-BCM-BR01-ZZ-M3-S-0001.rvt`.', 'Nêu đủ 4 trạng thái CDE: `WIP`, `Shared`, `Published`, `Archived`.'],
                                starter: `# Tên file chuẩn ISO 19650:\n# 4 trạng thái CDE:\n`,
                                buggy: `Cau_Vuot_Final_v2.rvt\nTrạng thái: Nháp, Gửi sếp, Xong.`,
                                perfect: `Tên file chuẩn: HTC-BCM-BR01-ZZ-M3-S-0001.rvt\n4 trạng thái CDE: WIP -> Shared -> Published -> Archived.`,
                                rubric: [
                                    { l: 'Tên file đúng định dạng 7 trường ISO 19650', w: 50, fn: c => /[A-Z0-9]{2,6}-[A-Z0-9]{2,5}-[A-Z0-9]{2,4}-[A-Z0-9]{2}-[A-Z0-9]{2}-[A-Z]{1,2}-\d{4}/.test(c), h: 'Ví dụ chuẩn: HTC-BCM-BR01-ZZ-M3-S-0001.rvt' },
                                    { l: 'Đủ 4 trạng thái CDE (WIP, Shared, Published, Archived)', w: 50, fn: c => /WIP/i.test(c) && /Shared/i.test(c) && /Published/i.test(c) && /Archived/i.test(c), h: 'Phải có đủ WIP, Shared, Published, Archived' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 2: Phối hợp Đa bộ môn & Clash Detection',
                        lessons: [
                            {
                                id: '3.3', title: 'Chiến lược Federation & Thiết lập Ma trận Va chạm (Clash Matrix)',
                                subtitle: 'Phân loại Hard Clash, Soft Clash, Clearance Clash và xây dựng Ma trận Va chạm theo mức độ ưu tiên P1/P2/P3.',
                                manual: 'Chạy Clash tất cả mọi thứ với nhau tạo ra 15.000 va chạm rác không ai xử lý nổi.',
                                pro: 'Xây dựng Clash Matrix có chủ đích (STR vs MEP, Rebar vs PT Duct) với Tolerance và Priority P1/P2/P3 rõ ràng.',
                                svg: 'clash_ice', svgCap: 'Ma trận Va chạm (Clash Matrix) & Phân loại Ưu tiên',
                                theory: `<p>3 loại va chạm cốt lõi: <strong>Hard Clash</strong> (2 vật thể đâm xuyên nhau như ống thoát nước đâm qua dầm), <strong>Soft/Clearance Clash</strong> (vi phạm khoảng hở bảo trì/lớp bảo vệ thép), và <strong>4D/Workflow Clash</strong> (xung đột trình tự thi công).</p>`,
                                pitfall: 'Chạy Clash với Tolerance = 0mm sẽ báo hàng nghìn lỗi ảo tại các mặt tiếp xúc hợp lệ (như đáy dầm chạm mặt gối cầu). Luôn đặt Tolerance 10–25mm tùy cặp bộ môn.',
                                snippetTitle: 'clash_matrix_standard.csv',
                                snippet: `Test_ID,Model_A,Model_B,Type,Tolerance_mm,Priority\nCL-01,STR_Pier,MEP_Drainage,Hard,10,P1-Critical\nCL-02,STR_Rebar,STR_PT_Duct,Hard,25,P1-Critical\nCL-03,ARC_Finish,MEP_Tray,Soft,50,P2-Major`,
                                quiz: { q: 'Ống thoát nước cầu đâm xuyên qua dầm chủ bê tông dự ứng lực thuộc loại va chạm nào?', opts: ['Soft Clash', 'Hard Clash (P1 Critical)', '4D Clash', 'Duplicate Clash'], ans: 1, exp: 'Hai vật thể rắn giao cắt vật lý trực tiếp là Hard Clash, ảnh hưởng kết cấu chính nên xếp mức P1 Critical.' },
                                qaqc: ['Search Sets phân tách rõ ràng theo hệ thống', 'Đã cài đặt Tolerance hợp lý (10–25mm) tránh va chạm ảo', 'Phân mức ưu tiên P1/P2/P3 cho từng cặp Test'],
                                video: [
                                    { t: '1. Nguyên tắc Federation', d: 'Liên kết tất cả bộ môn về chung 1 gốc tọa độ trong Navisworks / ACC.' },
                                    { t: '2. Phân loại Hard vs Soft Clash', d: 'Hard Clash giải quyết ngay; Soft Clash kiểm tra không gian bảo trì.' },
                                    { t: '3. Thiết lập Tolerance', d: 'Dùng dung sai 10–25mm để loại bỏ các va chạm tiếp xúc bề mặt.' },
                                    { t: '4. Gán mức độ ưu tiên P1/P2/P3', d: 'Tập trung 80% nguồn lực xử lý các lỗi P1 Critical trước.' }
                                ],
                                yt: [{ t: 'BIM Clash Matrix & Navisworks Federation', q: 'BIM clash detection matrix Navisworks hard soft clash' }],
                                inputs: [
                                    { name: 'template_Clash_Matrix_3_3.csv', type: 'CSV Clash Matrix', content: 'TestID,SetA,SetB,ClashType,Tolerance_mm,Priority\nCL01,STR_Beams,MEP_Pipes,Hard,10,P1\nCL02,STR_Rebar,PT_Ducts,Hard,25,P1\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_clash_3_3.txt', type: 'Khung bài làm', content: '# TODO: Phân biệt Hard Clash, Soft Clash và viết 2 dòng Ma trận Va chạm có Tolerance & Priority\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Phân biệt rõ `Hard Clash` và `Soft Clash` (hoặc `Clearance`).', 'Xây dựng ít nhất 2 cặp kiểm tra có `Tolerance (mm)` và mức ưu tiên `P1`/`P2`.'],
                                starter: `# Ma trận va chạm:\n`,
                                buggy: `Chạy toàn bộ file A đụng toàn bộ file B với Tolerance = 0mm.`,
                                perfect: `1. Hard Clash: 2 cấu kiện giao cắt vật lý; Soft/Clearance Clash: vi phạm khoảng hở bảo trì.\n2. CL-01: STR_Pier vs MEP_Drainage | Hard | Tolerance 10mm | Priority P1.\n3. CL-02: STR_Rebar vs PT_Duct | Hard | Tolerance 25mm | Priority P1.`,
                                rubric: [
                                    { l: 'Phân biệt Hard Clash & Soft/Clearance Clash', w: 50, fn: c => /Hard/i.test(c) && /(Soft|Clearance)/i.test(c), h: 'Nêu rõ cả Hard Clash và Soft/Clearance Clash' },
                                    { l: 'Có Tolerance (mm) và Priority (P1/P2)', w: 50, fn: c => /Tolerance|mm/i.test(c) && /P1|P2|Critical/i.test(c), h: 'Chỉ rõ Tolerance (mm) và mức ưu tiên P1/P2' }
                                ]
                            },
                            {
                                id: '3.4', title: 'Chạy Clash Navisworks / ACC, Gom nhóm (Grouping) & Quản lý Issue qua BCF',
                                subtitle: 'Kỹ thuật gom 500 va chạm lẻ thành 15 nhóm Issue có thể xử lý được và trao đổi mượt mà qua định dạng mở BCF.',
                                manual: 'Xuất báo cáo HTML dài 800 trang chứa 1.200 va chạm rời rạc gửi qua email khiến kỹ sư thiết kế bỏ qua.',
                                pro: 'Gom nhóm Clash theo Level/Grid/Hệ thống (Grouping) và phát hành Issue dưới dạng BCF gắn trực tiếp vào Revit.',
                                svg: 'clash_ice', svgCap: 'Clash Grouping → Phát hành BCF Issue → Đóng Issue',
                                theory: `<p><strong>BCF (BIM Collaboration Format)</strong> là định dạng mở chỉ lưu tọa độ góc nhìn Camera 3D, ID cấu kiện lỗi, bình luận và người chịu trách nhiệm (dung lượng chỉ vài KB), giúp mở trực tiếp vị trí va chạm trong Revit chỉ với 1 click.</p>`,
                                pitfall: 'Không bao giờ gán 2 bộ môn cùng làm Owner cho 1 BCF Issue — khi có 2 người chịu trách nhiệm thì cuối tuần sẽ không ai sửa. Luôn chỉ định 1 Owner duy nhất!',
                                snippetTitle: 'clash_grouping_bcf_workflow.txt',
                                snippet: `1. Grouping by Level + Grid + Element (Giảm 500 clash -> 15 nhóm)\n2. Gán Owner (Ai sửa?) & Due Date (Hạn chót)\n3. Xuất BCF / Đồng bộ ACC Issues trực tiếp vào Revit\n4. Re-run Clash tuần sau -> Chuyển trạng thái Resolved -> Closed`,
                                quiz: { q: 'Ưu điểm lớn nhất của định dạng mở BCF khi phối hợp đa phần mềm (Revit, Navisworks, Tekla) là gì?', opts: ['Chứa toàn bộ file hình học 3D nặng hàng trăm MB', 'Rất nhẹ, lưu góc nhìn camera + Element ID + bình luận để nhảy thẳng tới lỗi trong Revit', 'Thay thế hoàn toàn file Revit', 'Tự động sửa ống MEP'], ans: 1, exp: 'BCF chỉ trao đổi dữ liệu vị trí/ID/comment nên cực nhẹ và mở thẳng tới đối tượng bị lỗi.' },
                                qaqc: ['Đã gom nhóm Clash theo Level/Grid/Element', 'Mỗi BCF Issue có đúng 1 Owner và 1 Due Date', 'Cập nhật vòng đời Open → Resolved → Closed hàng tuần'],
                                video: [
                                    { t: '1. Kỹ thuật Clash Grouping', d: '1 ống gió đâm qua 10 thanh thép chỉ tính là 1 nhóm Issue duy nhất.' },
                                    { t: '2. Định dạng mở BCF', d: 'Nhẹ, chuẩn quốc tế, tương thích giữa Navisworks, Revit, Solibri, Tekla.' },
                                    { t: '3. Gán trách nhiệm rõ ràng', d: 'Mỗi Issue bắt buộc có 1 Owner duy nhất và hạn hoàn thành.' },
                                    { t: '4. Vòng đời Issue', d: 'Open → In Progress → Resolved → Verified/Closed.' }
                                ],
                                yt: [{ t: 'Navisworks Clash Grouping & BCF Workflow', q: 'Navisworks clash grouping BCF workflow Revit' }],
                                inputs: [
                                    { name: 'template_BCF_Issue_Log_3_4.csv', type: 'CSV Issue Log', content: 'IssueID,Group,Owner,Priority,Status,DueDate\nISS-01,Grid A-B Duct vs Beam,MEP_Lead,P1,Open,2026-12-12\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_bcf_3_4.txt', type: 'Khung bài làm', content: '# TODO: Giải thích kỹ thuật Grouping và lợi ích của định dạng BCF\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu rõ cách gom nhóm (`Grouping` theo Level/Grid/Element).', 'Giải thích lợi ích của định dạng `BCF` và vòng đời Issue (`Open` → `Closed`).'],
                                starter: `# Quy trình Grouping & BCF:\n`,
                                buggy: `Chụp ảnh màn hình từng lỗi dán vào file Word gửi nhóm chat.`,
                                perfect: `1. Dùng kỹ thuật Clash Grouping theo Level, Grid và cấu kiện để gom hàng trăm va chạm lẻ thành các nhóm Issue.\n2. Sử dụng định dạng BCF để lưu tọa độ camera + Element ID mở trực tiếp trong Revit.\n3. Theo dõi vòng đời Issue: Open -> Resolved -> Closed sau khi kiểm tra lại.`,
                                rubric: [
                                    { l: 'Kỹ thuật Clash Grouping', w: 50, fn: c => /Group/i.test(c) && /(Level|Grid|nhóm)/i.test(c), h: 'Gom nhóm theo Level/Grid/Cấu kiện' },
                                    { l: 'Định dạng BCF & Vòng đời Issue', w: 50, fn: c => /BCF/i.test(c) && /(Open|Closed|Resolved)/i.test(c), h: 'Nêu rõ định dạng BCF và trạng thái Open/Resolved/Closed' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 3: Kiểm soát Chất lượng (Model Auditing & QA/QC)',
                        lessons: [
                            {
                                id: '3.5', title: 'Quy trình Audit Sức khỏe Mô hình Revit (Model Health Check)',
                                subtitle: 'Đánh giá 6 chỉ số sức khỏe cốt lõi: Dung lượng file, Warnings, Imported CAD, In-Place Families, Views rác và Tọa độ.',
                                manual: 'Chỉ phát hiện file Revit bị hỏng khi sắp đến hạn nộp hồ sơ và không thể đồng bộ (Sync) được nữa.',
                                pro: 'Thực hiện Model Health Audit định kỳ hàng tuần với bảng ngưỡng chuẩn (Warnings < 200, Imported CAD = 0).',
                                svg: 'model_health', svgCap: '6 Chỉ số Vàng trong Model Health Audit',
                                theory: `<p>6 chỉ số bắt buộc kiểm tra khi Audit file Revit: <strong>1) File Size (&lt; 300MB)</strong>, <strong>2) Warnings (&lt; 200)</strong>, <strong>3) Imported CAD (= 0, chỉ dùng Link CAD)</strong>, <strong>4) In-Place Families (&lt; 10)</strong>, <strong>5) Unplaced Views (&lt; 30%)</strong>, <strong>6) Shared Coordinates &amp; LOD/LOI</strong>.</p>`,
                                pitfall: 'Chỉ cần 1 kỹ sư bấm Explode một file CAD Imported trong Revit là hàng nghìn Line Styles rác sẽ phát sinh, làm hỏng toàn bộ bảng cài đặt in ấn của cả nhóm.',
                                snippetTitle: 'model_health_thresholds.csv',
                                snippet: `Metric,Green_Pass,Yellow_Warn,Red_Fail\nFile_Size_MB,< 250,250 - 400,> 400\nWarnings,< 200,200 - 500,> 500\nImported_CAD,0,1 - 3,> 3\nInPlace_Families,< 10,10 - 25,> 25`,
                                quiz: { q: 'Chỉ số nào dưới đây bắt buộc phải bằng 0 trong một file Revit đạt chuẩn Model Health?', opts: ['Warnings', 'Imported CAD', 'Views on Sheets', 'Worksets'], ans: 1, exp: 'Tuyệt đối không Import CAD trực tiếp vào mô hình dự án; chỉ dùng Link CAD.' },
                                qaqc: ['Imported CAD = 0', 'Warnings < 200', 'Đã chạy Purge Unused & Compact Central định kỳ'],
                                video: [
                                    { t: '1. Kẻ thù số 1: Imported CAD', d: 'Import CAD mang theo hàng nghìn nét rác làm phình dung lượng file.' },
                                    { t: '2. Kiểm soát Warnings', d: 'Trên 500 cảnh báo làm tốc độ mở và Sync file chậm gấp 3 lần.' },
                                    { t: '3. Hạn chế Model In-Place', d: 'Thay thế bằng Loadable Family để dễ quản lý và tái sử dụng.' },
                                    { t: '4. Purge & Compact Central', d: 'Dọn rác định kỳ mỗi cuối tuần trước khi phát hành Shared.' }
                                ],
                                yt: [{ t: 'Revit Model Health Check & Auditing', q: 'Revit model health check audit best practices' }],
                                inputs: [
                                    { name: 'checklist_Model_Audit_3_5.csv', type: 'CSV Audit Checklist', content: 'Metric,CurrentValue,Threshold,Status\nFileSize_MB,480,300,FAIL\nWarnings,720,200,FAIL\nImported_CAD,6,0,FAIL\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_audit_3_5.txt', type: 'Khung chẩn đoán', content: '# TODO: Đề xuất giải pháp xử lý cho file Revit nặng 480MB, 720 Warnings và 6 file Imported CAD\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Chỉ ra cách xử lý `Imported CAD` (Xóa bỏ, chuyển sang `Link CAD`).', 'Đề xuất cách giảm `Warnings` và dung lượng (`Purge Unused`, `Compact Central`).'],
                                starter: `# Kế hoạch xử lý Model Health:\n`,
                                buggy: `Kệ các cảnh báo vàng vì không ảnh hưởng đến việc in bản vẽ PDF.`,
                                perfect: `1. Xóa toàn bộ 6 file Imported CAD, thay bằng Link CAD.\n2. Rà soát và xử lý 720 Warnings xuống dưới 200.\n3. Xóa Views rác không đặt trên Sheet, chạy Purge Unused và Compact Central để đưa file dưới 300MB.`,
                                rubric: [
                                    { l: 'Xóa Imported CAD → Link CAD', w: 40, fn: c => /Link\s*CAD/i.test(c) && /Import/i.test(c), h: 'Xóa Imported CAD và thay bằng Link CAD' },
                                    { l: 'Xử lý Warnings & Purge / Compact Central', w: 60, fn: c => /Warning/i.test(c) && /(Purge|Compact)/i.test(c), h: 'Xử lý Warnings và chạy Purge Unused / Compact Central' }
                                ]
                            },
                            {
                                id: '3.6', title: 'Tự động hóa QA/QC & Dashboard Báo cáo Tiến độ cho Chủ Đầu Tư',
                                subtitle: 'Ứng dụng Autodesk Model Checker / pyRevit Preflight và trực quan hóa chỉ số BIM lên Power BI Dashboard.',
                                manual: 'Mất cả ngày thứ Sáu để đếm thủ công số lỗi của từng bộ môn rồi gõ vào báo cáo Word.',
                                pro: 'Chạy bộ kiểm tra tự động (Model Checker / pyRevit Preflight) xuất CSV/Excel tự động cập nhật Dashboard KPI.',
                                svg: 'qaqc_dashboard', svgCap: 'Tự động hóa QA/QC → Power BI / Executive Dashboard',
                                theory: `<p>Ban Giám Đốc và Chủ đầu tư không xem file Revit. Họ cần <strong>Dashboard 1 trang</strong> thể hiện: <em>% Hoàn thành MIDP</em>, <em>Biểu đồ xu hướng đóng Clash theo tuần</em>, và <em>Điểm sức khỏe mô hình (A/B/C)</em> của từng nhà thầu.</p>`,
                                pitfall: 'Dashboard quá nhiều biểu đồ rối mắt sẽ bị sếp bỏ qua — chỉ giữ đúng 3–4 KPI giúp ra quyết định hành động ngay lập tức.',
                                snippetTitle: 'qaqc_automation_kpi.txt',
                                snippet: `1. Công cụ kiểm tra tự động: Autodesk Model Checker / pyRevit Preflight Checks\n2. Dữ liệu xuất: CSV/Excel chuẩn hóa theo tuần\n3. KPI Dashboard: Clash Closure Rate (%), Model Health Score, MIDP On-time (%)`,
                                quiz: { q: 'Chỉ số nào phản ánh tốc độ giải quyết xung đột phối hợp của đội ngũ thiết kế qua từng tuần?', opts: ['File Size', 'Clash Closure Rate (%)', 'Số lượng Sheet', 'Số màu View Template'], ans: 1, exp: 'Clash Closure Rate (%) đo tỷ lệ xung đột đã được xử lý và đóng lại so với tổng số xung đột phát sinh.' },
                                qaqc: ['Thiết lập bộ Checkset tự động (Model Checker / Preflight)', 'Chuẩn hóa cấu trúc file CSV xuất định kỳ hàng tuần', 'Dashboard hiển thị rõ 3 KPI cốt lõi'],
                                video: [
                                    { t: '1. Tự động hóa kiểm tra tiêu chuẩn', d: 'Dùng pyRevit Preflight hoặc Model Checker quét toàn bộ mô hình trong 10 giây.' },
                                    { t: '2. Chuẩn hóa dữ liệu đầu ra', d: 'Xuất kết quả ra bảng CSV thống nhất cấu trúc mỗi tuần.' },
                                    { t: '3. Trực quan hóa KPI', d: 'Hiển thị tỷ lệ đóng Clash (Closure Rate) và điểm sức khỏe từng bộ môn.' },
                                    { t: '4. Báo cáo minh bạch', d: 'Giúp Chủ đầu tư ra quyết định nhanh dựa trên số liệu thực tế.' }
                                ],
                                yt: [{ t: 'BIM QA/QC Automation & Power BI Dashboard', q: 'BIM coordinator Power BI dashboard model health clash' }],
                                inputs: [
                                    { name: 'template_Weekly_KPI_3_6.csv', type: 'CSV KPI Tuần', content: 'Week,TotalClash,ClosedClash,HealthScore\nW01,180,45,72\nW02,140,95,84\nW03,65,58,92\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_kpi_3_6.txt', type: 'Khung bài làm', content: '# TODO: Nêu công cụ tự động hóa QA/QC và 3 chỉ số KPI cốt lõi trên Dashboard\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu tên công cụ tự động hóa (`Model Checker` hoặc `pyRevit Preflight`).', 'Đề xuất ít nhất 3 chỉ số KPI quản trị (`Clash Closure Rate`, `Health Score`, `MIDP`).'],
                                starter: `# Hệ thống QA/QC & Dashboard:\n`,
                                buggy: `Chỉ chụp ảnh 3D đẹp gửi báo cáo hàng tuần.`,
                                perfect: `1. Dùng Autodesk Model Checker hoặc pyRevit Preflight Checks để tự động hóa QA/QC.\n2. Đưa 3 chỉ số KPI lên Dashboard: Clash Closure Rate (%), Model Health Score và tiến độ bàn giao MIDP đúng hạn.`,
                                rubric: [
                                    { l: 'Công cụ tự động hóa QA/QC', w: 40, fn: c => /(Model\s*Checker|Preflight|pyRevit)/i.test(c), h: 'Nêu Autodesk Model Checker hoặc pyRevit Preflight' },
                                    { l: '3 chỉ số KPI Dashboard (Clash, Health, MIDP)', w: 60, fn: c => /Clash/i.test(c) && /Health/i.test(c) && /MIDP/i.test(c), h: 'Gồm Clash Closure Rate, Model Health Score và MIDP' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 4: Điều hành Họp ICE & Lãnh đạo Kỹ thuật',
                        lessons: [
                            {
                                id: '3.7', title: 'Nghệ thuật Điều hành Cuộc họp Phối hợp BIM (ICE Meeting)',
                                subtitle: 'Quy trình 5 bước tổ chức họp ICE hiệu quả: Agenda trước 24h, kiểm soát thời gian, ghi Action Log và đàm phán kỹ thuật.',
                                manual: 'Họp phối hợp kéo dài 3 tiếng tranh cãi lan man, mở file chậm và kết thúc không ai nhớ mình phải sửa gì.',
                                pro: 'Họp ICE tối đa 60 phút, chỉ mở các nhóm Clash P1/P2 đã gửi trước 24h và chốt ngay Action Log (Ai – Làm gì – Hạn chót).',
                                svg: 'clash_ice', svgCap: 'Quy trình 5 bước điều hành Cuộc họp Phối hợp ICE',
                                theory: `<p>Nguyên tắc vàng của <strong>ICE Meeting (Integrated Concurrent Engineering)</strong>: <em>"Không bao giờ tìm lỗi mới trong buổi họp — buổi họp chỉ dùng để ra quyết định giải pháp cho các lỗi đã gửi trước 24h"</em>.</p>`,
                                pitfall: 'Đừng bao giờ mở file Revit nặng để tìm lỗi trực tiếp trong phòng họp. Chuẩn bị sẵn file Navisworks NWD nhẹ với Viewpoints đã lưu sẵn để chuyển góc nhìn trong 2 giây.',
                                snippetTitle: 'ice_meeting_action_log.txt',
                                snippet: `AGENDA HỌP ICE (60 PHÚT):\n- 00-05p: Rà soát Action Log tuần trước\n- 05-45p: Giải quyết Clash P1 Critical & P2 Major\n- 45-55p: Chốt thay đổi thiết kế & Phê duyệt phương án\n- 55-60p: Xác nhận Action Log (Owner + Due Date)`,
                                quiz: { q: 'Nguyên tắc quan trọng nhất khi gửi Agenda và danh sách BCF cho cuộc họp ICE là gì?', opts: ['Gửi trước ít nhất 24 giờ để các bộ môn xem trước', 'Gửi ngay lúc bắt đầu họp', 'Không cần gửi trước', 'Chỉ gửi cho Chủ đầu tư'], ans: 0, exp: 'Gửi trước 24h giúp các kỹ sư chuẩn bị sẵn phương án xử lý, rút gọn thời gian họp xuống 60 phút.' },
                                qaqc: ['Gửi Agenda + BCF trước họp tối thiểu 24h', 'Kiểm soát thời lượng họp <= 60 phút', 'Phát hành Action Log đủ Owner & Due Date trong 24h sau họp'],
                                video: [
                                    { t: '1. Chuẩn bị trước 24h', d: 'Gửi Agenda và danh sách BCF Issue để các bộ môn tự xem trước.' },
                                    { t: '2. Kiểm soát 60 phút', d: 'Ưu tiên P1 trước; vấn đề quá sâu tách ra họp riêng (Parking Lot).' },
                                    { t: '3. Trung lập & Dựa trên dữ liệu', d: 'Coordinator không đổ lỗi mà điều phối tìm giải pháp ít tốn kém nhất.' },
                                    { t: '4. Phát hành Action Log ngay', d: 'Gửi biên bản trong vòng 24h sau họp gồm: Issue, Solution, Owner, Due Date.' }
                                ],
                                yt: [{ t: 'How to Run Effective BIM Coordination ICE Meetings', q: 'BIM coordination ICE meeting best practices' }],
                                inputs: [
                                    { name: 'template_ICE_Minutes_3_7.txt', type: 'Biên bản ICE (.txt)', content: 'ICE MEETING MINUTES\nDate: 2026-12-04\n1. Issue: CL-01\n2. Decision:\n3. Owner:\n4. Due Date:\n', mime: 'text/plain', bom: false },
                                    { name: 'starter_ice_3_7.txt', type: 'Khung bài làm', content: '# TODO: Lập Agenda họp ICE 60 phút và 4 cột bắt buộc của Action Log\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Thiết kế Agenda kiểm soát thời gian (`60 phút`, gửi trước `24h`).', 'Nêu đủ 4 thành phần bắt buộc của `Action Log` (`Issue`, `Giải pháp`, `Owner`, `Due Date`).'],
                                starter: `# Kế hoạch điều hành họp ICE:\n`,
                                buggy: `Họp không giới hạn thời gian, mở Navisworks chạy Clash trực tiếp trong phòng họp.`,
                                perfect: `1. Gửi Agenda và BCF trước 24h. Thời lượng họp ICE tối đa 60 phút, chỉ tập trung Clash P1/P2.\n2. Action Log bắt buộc có 4 cột: Issue ID, Giải pháp thống nhất, Người chịu trách nhiệm (Owner) và Hạn chót (Due Date).`,
                                rubric: [
                                    { l: 'Gửi trước 24h & giới hạn 60 phút', w: 45, fn: c => /24h|24\s*giờ/i.test(c) && /60/.test(c), h: 'Gửi tài liệu trước 24h và giới hạn họp 60 phút' },
                                    { l: 'Action Log đủ Owner & Due Date', w: 55, fn: c => /Action\s*Log/i.test(c) && /Owner/i.test(c) && /(Due\s*Date|Hạn)/i.test(c), h: 'Action Log phải có Owner và Due Date' }
                                ]
                            },
                            {
                                id: '3.8', title: 'Quản trị Rủi ro BIM, Kèm cặp Đội ngũ, KPI & Lộ trình lên BIM Manager',
                                subtitle: 'Xây dựng Ma trận RACI, đào tạo nội bộ đội ngũ Modeler/Senior và chuẩn bị năng lực chiến lược lên BIM Manager.',
                                manual: 'Ôm hết việc sửa lỗi mô hình vào người khiến Coordinator quá tải còn đội ngũ Modeler không tiến bộ.',
                                pro: 'Phân quyền rõ qua Ma trận RACI, tổ chức buổi đào tạo 30p/tuần cho team và đo lường hiệu suất bằng KPI minh bạch.',
                                svg: 'raci_roadmap', svgCap: 'Ma trận RACI & Lộ trình từ BIM Coordinator lên BIM Manager',
                                theory: `<p>Để bước tiếp từ <strong>BIM Coordinator</strong> lên <strong>BIM Manager</strong>, bạn cần mở rộng từ phạm vi <em>1 dự án</em> sang <em>toàn công ty</em>: xây dựng Bộ tiêu chuẩn BIM doanh nghiệp, tính toán ROI đầu tư phần mềm/tự động hóa và quản trị rủi ro hợp đồng.</p>`,
                                pitfall: 'Bẫy phổ biến của BIM Senior mới lên Coordinator là "tự nhảy vào sửa hộ mô hình" cho nhanh — làm vậy bạn sẽ kiệt sức và không bao giờ phát triển được năng lực quản lý.',
                                snippetTitle: 'raci_and_career_roadmap.txt',
                                snippet: `MA TRẬN RACI TRONG DỰ ÁN BIM:\n- R (Responsible): Modeler / BIM Senior trực tiếp sửa mô hình\n- A (Accountable): BIM Coordinator / Chủ trì bộ môn chịu trách nhiệm cuối\n- C (Consulted): Kỹ sư thiết kế / Giám sát công trường\n- I (Informed): Ban Giám Đốc / Chủ đầu tư`,
                                quiz: { q: 'Trong ma trận RACI, chữ cái A (Accountable) đại diện cho ai?', opts: ['Người trực tiếp gõ phím dựng hình', 'Người chịu trách nhiệm cuối cùng và phê duyệt kết quả (chỉ có 1 người/hạng mục)', 'Người chỉ nhận email báo cáo', 'Nhà cung cấp phần mềm'], ans: 1, exp: 'Mỗi hạng mục công việc chỉ có duy nhất 1 người giữ vai trò Accountable (chịu trách nhiệm cuối cùng).' },
                                qaqc: ['Ma trận RACI rõ ràng cho từng đầu việc', 'Có lịch Coaching ngắn hàng tuần cho team Modeler', 'Theo dõi chỉ số rủi ro tiến độ TIDP'],
                                video: [
                                    { t: '1. Phân quyền bằng RACI', d: 'Tránh tình trạng Coordinator đi làm thay việc của Modeler.' },
                                    { t: '2. Coaching đội ngũ', d: 'Biến các lỗi lặp lại trong Audit thành bài hướng dẫn ngắn cho cả team.' },
                                    { t: '3. Quản trị rủi ro tiến độ', d: 'Cảnh báo sớm khi bộ môn trễ hạn TIDP trên 3 ngày.' },
                                    { t: '4. Lộ trình lên BIM Manager', d: 'Tập trung vào chiến lược chuẩn hóa công ty, chi phí ROI và hợp đồng.' }
                                ],
                                yt: [{ t: 'BIM Coordinator to BIM Manager Career Path', q: 'BIM coordinator to BIM manager career path skills RACI' }],
                                inputs: [
                                    { name: 'template_RACI_Matrix_3_8.csv', type: 'CSV Ma trận RACI', content: 'Task,Modeler,Coordinator,BIM_Manager,Client\nModeling,R,A,I,I\nClash_Coordination,C,R,A,I\nBEP_Approval,I,C,R,A\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_raci_3_8.txt', type: 'Khung bài làm', content: '# TODO: Giải thích 4 chữ cái R-A-C-I và 2 kỹ năng để lên BIM Manager\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Giải thích chính xác 4 vai trò trong ma trận `RACI` (`Responsible`, `Accountable`, `Consulted`, `Informed`).', 'Nêu ít nhất 2 kỹ năng chiến lược để phát triển từ `BIM Coordinator` lên `BIM Manager`.'],
                                starter: `# Ma trận RACI & Lộ trình BIM Manager:\n`,
                                buggy: `Coordinator tự đi sửa hết lỗi của tất cả Modeler cho nhanh.`,
                                perfect: `1. RACI: R (Responsible - người làm), A (Accountable - chịu trách nhiệm cuối), C (Consulted - tham vấn), I (Informed - được thông báo).\n2. Kỹ năng lên BIM Manager: Xây dựng tiêu chuẩn BIM cấp công ty, quản trị rủi ro hợp đồng và tính toán ROI đầu tư công nghệ.`,
                                rubric: [
                                    { l: 'Giải thích đủ RACI (Responsible, Accountable, Consulted, Informed)', w: 60, fn: c => /Responsible/i.test(c) && /Accountable/i.test(c) && /Consulted/i.test(c) && /Informed/i.test(c), h: 'Giải thích đủ 4 từ: Responsible, Accountable, Consulted, Informed' },
                                    { l: 'Tư duy chiến lược BIM Manager (Tiêu chuẩn / ROI / Hợp đồng)', w: 40, fn: c => /(ROI|tiêu chuẩn|hợp đồng|Manager)/i.test(c), h: 'Nêu kỹ năng cấp công ty: Tiêu chuẩn, ROI, Hợp đồng' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 5: Thực chiến Dự án: BEP/EIR, Quản trị CDE, 4D/5D & Bàn giao IFC 4.3/COBie',
                        lessons: [
                            {
                                id: '3.9', title: 'Đọc EIR & Soạn thảo BEP Thực chiến, Ma trận LOIN, TIDP & MIDP (ISO 19650-2)',
                                subtitle: 'Nắm trọn bộ tài liệu pháp lý BIM cốt lõi để bước vào bất kỳ dự án đấu thầu hay thi công nào ngay ngày đầu tiên.',
                                manual: 'Copy-paste 1 file BEP mẫu 60 trang dài dòng nhưng không có ma trận trách nhiệm, không rõ ai dựng gì đến LOD/LOIN nào và ngày nào nộp.',
                                pro: 'Giải mã yêu cầu EIR của Chủ đầu tư, viết Post-Contract BEP sắc gọn kèm Ma trận LOIN và gom TIDP từng bộ môn thành MIDP kiểm soát tiến độ.',
                                svg: 'eir_bep_midp', svgCap: 'EIR (Chủ đầu tư) → Pre/Post-Contract BEP → LOIN Matrix → TIDP → MIDP',
                                theory: `<p>Theo <strong>ISO 19650-2</strong>, mọi dự án BIM thực chiến vận hành theo trục tài liệu: <strong>EIR</strong> (Exchange Information Requirements — Chủ đầu tư yêu cầu gì) → <strong>BEP</strong> (BIM Execution Plan — Nhà thầu/Tư vấn cam kết làm thế nào) → <strong>Ma trận LOIN</strong> (Level of Information Need — quy định rõ hình học + thông tin + tài liệu từng cấu kiện theo giai đoạn) → <strong>TIDP</strong> (kế hoạch giao nộp từng bộ môn) gom thành <strong>MIDP</strong> (kế hoạch giao nộp tổng toàn dự án).</p>`,
                                pitfall: 'Rất nhiều dự án sa lầy tranh cãi vì BEP chỉ ghi chung chung "LOD 350" mà không liệt kê rõ danh sách Parameter bắt buộc và ai là người dựng cấu kiện giao thoa (ví dụ: lỗ mở MEP trên dầm kết cấu).',
                                snippetTitle: 'khung_BEP_LOIN_MIDP_ISO19650.txt',
                                snippet: `CẤU TRÚC BEP THỰC CHIẾN (ISO 19650-2):\n1. Thông tin dự án & Mục tiêu BIM (BIM Uses: Coordination, BOQ, 4D)\n2. Hệ tọa độ chung (VN-2000) & Chiến lược chia Federated Model\n3. Ma trận LOIN (Geometry + Alphanumeric Params + Documentation)\n4. Quy chuẩn đặt tên File & Mã trạng thái CDE (WIP/Shared/Published)\n5. Lịch giao nộp TIDP (từng bộ môn) -> Tổng hợp MIDP toàn dự án`,
                                quiz: { q: 'Trong quy trình ISO 19650-2, bảng kế hoạch giao nộp thông tin tổng hợp của toàn bộ các bộ môn trong dự án gọi là gì?', opts: ['EIR', 'TIDP', 'MIDP', 'AIR'], ans: 2, exp: 'Mỗi bộ môn lập 1 TIDP (Task Information Delivery Plan), sau đó BIM Coordinator/Manager tổng hợp tất cả TIDP thành 1 MIDP (Master Information Delivery Plan) chung.' },
                                qaqc: ['BEP phản hồi đủ 100% đầu mục trong EIR của Chủ đầu tư', 'Ma trận LOIN ghi rõ người chịu trách nhiệm cấu kiện giao thoa', 'MIDP có đầy đủ ngày giao nộp, mã file ISO và người kiểm duyệt'],
                                video: [
                                    { t: '1. Giải mã EIR của Chủ đầu tư', d: 'Tách rõ yêu cầu bắt buộc (pháp lý/nghiệm thu) vs khuyến nghị.' },
                                    { t: '2. Viết BEP ngắn gọn, dùng được ngay', d: 'Tập trung tọa độ, phần mềm, chia file và quy trình Clash.' },
                                    { t: '3. Lập Ma trận LOIN chống đùn đẩy', d: 'Chốt rõ ai dựng gối cầu, khe co giãn, lỗ mở MEP & mốc LOD.' },
                                    { t: '4. Gom TIDP thành MIDP kiểm soát tiến độ', d: 'Theo dõi % giao nộp đúng hạn hàng tuần.' }
                                ],
                                yt: [{ t: 'ISO 19650 EIR BEP TIDP MIDP Explained', q: 'ISO 19650 EIR BEP TIDP MIDP LOIN explained' }],
                                inputs: [
                                    { name: 'template_MIDP_3_9.csv', type: 'CSV Mẫu MIDP', content: 'Doc_Code,Discipline,LOIN,Owner,Due_Date,Status\nHTC-BCM-BR-M3-S-0001,Bridge_Sub,LOD350,Team_Sub,2025-05-15,S2\nHTC-BCM-BR-M3-S-0002,Bridge_Sup,LOD350,Team_Sup,2025-05-22,S1\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_bep_3_9.txt', type: 'Khung bài làm', content: '# TODO: Trinh bay luong EIR -> BEP -> LOIN -> TIDP -> MIDP theo ISO 19650-2\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Trình bày đúng vai trò của `EIR` và `BEP` theo ISO 19650-2.', 'Giải thích ý nghĩa của `LOIN` và mối quan hệ giữa `TIDP` với `MIDP`.'],
                                starter: `# Quy trình tài liệu ISO 19650-2 (EIR, BEP, LOIN, TIDP, MIDP):\n`,
                                buggy: `Chi can dung file BEP mau cua du an cu la du, khong can lap MIDP.`,
                                perfect: `1. EIR la yeu cau thong tin tu Chu dau tu; BEP la ke hoach thuc hien BIM cua nha thau/tu van dap ung EIR.\n2. Ma tran LOIN quy dinh muc do hinh hoc + tham bien + tai lieu theo tung giai doan.\n3. Moi bo mon lap ke hoach giao nop TIDP, sau do tong hop thanh ke hoach tong MIDP toan du an.`,
                                rubric: [
                                    { l: 'Phân biệt đúng EIR & BEP', w: 40, fn: c => /EIR/i.test(c) && /BEP/i.test(c), h: 'Nêu rõ EIR (Chủ đầu tư) và BEP (Kế hoạch thực hiện)' },
                                    { l: 'Giải thích LOIN', w: 25, fn: c => /LOIN/i.test(c), h: 'Đề cập Ma trận LOIN (Level of Information Need)' },
                                    { l: 'Mối quan hệ TIDP → MIDP', w: 35, fn: c => /TIDP/i.test(c) && /MIDP/i.test(c), h: 'Giải thích TIDP từng bộ môn tổng hợp thành MIDP toàn dự án' }
                                ]
                            },
                            {
                                id: '3.10', title: 'Quản trị CDE (ACC / BIM 360), Luồng Review/Approval & Issue Tracking',
                                subtitle: 'Thiết lập cây thư mục 4 vùng chuẩn ISO 19650, phân quyền chặt chẽ và kiểm soát toàn bộ Issue không thất lạc qua Zalo.',
                                manual: 'Gửi file qua Zalo/Email, ai cũng sửa đè lên thư mục chung, không biết bản nào mới nhất và Issue va chạm bị trôi mất sau 3 ngày.',
                                pro: 'Vận hành CDE (ACC / Trimble Connect) đúng 4 vùng WIP → Shared → Published → Archived, gắn mã trạng thái S0–S4/A1–A3 và theo dõi Issue đến khi Closed.',
                                svg: 'cde_4zones', svgCap: 'CDE 4 Vùng ISO 19650: WIP (S0) → Shared (S1–S4) → Published (A1–A3) → Archived',
                                theory: `<p>Môi trường dữ liệu chung <strong>CDE</strong> hoạt động qua 4 vùng chứa với cổng kiểm duyệt (Approval Gate) nghiêm ngặt: <strong>1. WIP (S0)</strong>: nội bộ từng bộ môn đang dựng; <strong>2. Shared (S1–S4)</strong>: đã qua QA/QC nội bộ, chia sẻ để bộ môn khác Link phối hợp (S1: Coordination, S2: Information, S3: Review); <strong>3. Published (A1–A3)</strong>: Chủ đầu tư/Tư vấn giám sát đã duyệt phát hành thi công (như trạng thái <code>[A2][C01]</code> của Cầu Hố Voi); <strong>4. Archived</strong>: lưu lịch sử phiên bản phục vụ đối chứng pháp lý.</p>`,
                                pitfall: 'Sai lầm chết người khi cấu hình ACC/BIM 360 là cấp quyền Edit/Delete thư mục Shared và Published cho Modeler — chỉ cho phép View + Download ở Shared/Published, chỉ BIM Coordinator mới có quyền Publish.',
                                snippetTitle: 'cde_status_codes_iso19650.txt',
                                snippet: `MÃ TRẠNG THÁI & PHÂN QUYỀN CDE (ISO 19650):\n- WIP [S0]: Bộ môn tự Edit, bộ môn khác KHÔNG thấy.\n- SHARED [S1/S2/S3]: Đã check QA/QC, các bộ môn khác chỉ View/Link.\n- PUBLISHED [A1/A2/A3]: Chủ đầu tư đã duyệt (vd: [A2][C01] Thi công).\n- ISSUE WORKFLOW: Open -> Answered -> Ready to Inspect -> Closed (Không gửi qua Zalo!).`,
                                quiz: { q: 'Trên CDE theo ISO 19650, các bộ môn khác (ví dụ MEP hoặc Cầu) nên Link mô hình của bộ môn Kết cấu từ thư mục nào?', opts: ['WIP (S0)', 'Shared (S1/S2)', 'Archived', 'Desktop cá nhân'], ans: 1, exp: 'Mô hình trong WIP đang thay đổi liên tục; các bộ môn chỉ Link bản đã qua QA/QC nằm ở vùng Shared (S1/S2).' },
                                qaqc: ['Phân quyền chặt 4 vùng WIP/Shared/Published/Archived', 'Chỉ BIM Coordinator mới có quyền chuyển file sang Shared/Published', '100% Issue va chạm có Owner, Due Date và trạng thái Closed trên CDE'],
                                video: [
                                    { t: '1. Thiết lập 4 vùng thư mục trên ACC', d: 'Cấu trúc WIP, Shared, Published, Archived và phân quyền View/Edit.' },
                                    { t: '2. Ý nghĩa mã trạng thái S0–S4 & A1–A3', d: 'Liên hệ thực tế mã [A2][C01] trên file Cầu Hố Voi.' },
                                    { t: '3. Luồng Approval & Transmittal', d: 'Gửi gói hồ sơ phê duyệt chính thức có dấu vết thời gian.' },
                                    { t: '4. Quản lý Issue từ Open đến Closed', d: 'Gắn ghim trực tiếp lên mô hình 3D thay vì chụp ảnh gửi Zalo.' }
                                ],
                                yt: [{ t: 'Autodesk Construction Cloud CDE ISO 19650 Setup', q: 'Autodesk Construction Cloud ACC CDE ISO 19650 folder permissions workflow' }],
                                inputs: [
                                    { name: 'cde_permission_matrix_3_10.csv', type: 'CSV Phân quyền CDE', content: 'Folder,Modeler,BIM_Coordinator,Client\n01_WIP,Edit,Full,No_Access\n02_Shared,View_Download,Full,View\n03_Published,View_Download,Publish,Approve\n04_Archived,View,Full,View\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_cde_3_10.txt', type: 'Khung bài làm', content: '# TODO: Liet ke 4 vung CDE ISO 19650, ma trang thai S0/S1/A2 va nguyen tac phan quyen\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu đủ 4 vùng chứa dữ liệu CDE chuẩn ISO 19650 (`WIP`, `Shared`, `Published`, `Archived`).', 'Giải thích quy tắc phân quyền tối thiểu ở vùng `Shared`/`Published` và ý nghĩa mã trạng thái `S0`/`S1`/`A2`.'],
                                starter: `# Cấu trúc 4 vùng CDE & Phân quyền theo ISO 19650:\n`,
                                buggy: `Cap quyen Full Edit cho tat ca moi nguoi tren 1 thu muc duy nhat de tien sua file.`,
                                perfect: `1. 4 vung CDE: WIP (S0 - dang dung noi bo), Shared (S1/S2 - phoi hop da bo mon), Published (A1/A2/A3 - da duyet phat hanh thi cong), Archived (luu vet lich su).\n2. Phan quyen: Modeler chi co quyen View/Download tai Shared va Published; chi BIM Coordinator duoc duyet chuyen file giua cac vung.`,
                                rubric: [
                                    { l: 'Đủ 4 vùng WIP, Shared, Published, Archived', w: 45, fn: c => /WIP/i.test(c) && /Shared/i.test(c) && /Published/i.test(c) && /Archived/i.test(c), h: 'Liệt kê đủ 4 vùng: WIP, Shared, Published, Archived' },
                                    { l: 'Mã trạng thái S0/S1/A2 & Phân quyền View/Download', w: 55, fn: c => /(S0|S1|A2)/i.test(c) && /(View|phân quyền|phan quyen|Coordinator)/i.test(c), h: 'Nêu mã trạng thái (S0/S1/A2) và nguyên tắc phân quyền chặt' }
                                ]
                            },
                            {
                                id: '3.11', title: '4D Tiến độ (Navisworks Timeliner / Synchro) & 5D Khối lượng Liên kết BOQ',
                                subtitle: 'Gắn mô hình 3D với tiến độ thi công 05.TCTC (P6/MS Project) và kiểm soát sai số khối lượng 5D < 2%.',
                                manual: 'Lập tiến độ Gantt trên Excel/MS Project rời rạc không nhìn thấy xung đột mặt bằng cẩu lắp dầm I, bóc khối lượng thủ công chậm khi thiết kế thay đổi.',
                                pro: 'Gắn tham biến HTC_WBS_PourSeq làm khóa liên kết (Rule-based Mapping) giữa 3D Revit ↔ Tiến độ 4D (Timeliner/Synchro) và bảng BOQ 5D tự động cập nhật.',
                                svg: 'bim_4d_5d', svgCap: '3D Model (HTC_WBS_PourSeq) + Tiến độ P6/MSP (4D) + Đơn giá BOQ (5D)',
                                theory: `<p>Sức mạnh thực chiến của BIM Coordinator trên công trường nằm ở <strong>4D &amp; 5D</strong>: dùng chung 1 mã khóa <code>HTC_WBS_PourSeq</code> (trích từ hồ sơ <code>05. TCTC</code> — Trình tự thi công Cầu Hố Voi / Cầu Suối Chợ N2) để thiết lập <strong>Auto-Attach Rules</strong> trong Navisworks Timeliner hoặc Synchro 4D. Khi mô hình cập nhật phiên bản mới, video mô phỏng lao lắp 16 dầm I33 / 21 dầm Suối Chợ và bảng khối lượng bê tông/thép 5D tự động đồng bộ, giúp phát hiện sớm xung đột vị trí đứng cẩu và kiểm soát sai số BOQ dưới 2%.</p>`,
                                pitfall: 'Không bao giờ gắn (Attach) từng đối tượng 3D bằng tay vào dòng tiến độ 4D — chỉ cần cập nhật file NWC mới là mất hết liên kết. Bắt buộc dùng Search Sets + Auto-Attach Rules theo mã WBS!',
                                snippetTitle: 'wbs_4d_5d_mapping_rules.txt',
                                snippet: `QUY TẮC ÁNH XẠ 4D/5D TỰ ĐỘNG (AUTO-ATTACH RULES):\n- Khóa chung (Join Key): Revit [HTC_WBS_PourSeq] == P6/MSP [Task_WBS_ID]\n- Ví dụ Cầu Suối Chợ N2:\n  * DOT-01-CKN -> 20 Cọc khoan nhồi (804.42 m³ C30)\n  * DOT-02-T1T2 -> 2 Trụ T1-T2 (279.55 m³ C30)\n  * DOT-03-I24 -> Lao lắp 21 Dầm I C50 (131.09 m³)\n  * DOT-04-BMC -> Đổ BMC & Bản liên tục nhiệt C35`,
                                quiz: { q: 'Để liên kết 4D không bị gãy mỗi khi cập nhật phiên bản mô hình NWC mới trong Navisworks Timeliner, cách làm chuẩn là gì?', opts: ['Chọn tay từng cấu kiện rồi Attach Selection', 'Dùng Search Sets + Auto-Attach Rules theo mã tham biến WBS (HTC_WBS_PourSeq)', 'Gộp tất cả cấu kiện thành 1 khối duy nhất', 'Chuyển mô hình sang file ảnh'], ans: 1, exp: 'Search Sets kết hợp Auto-Attach Rules theo mã WBS giúp Navisworks tự động ánh xạ lại 100% sau mỗi lần Refresh file NWC.' },
                                qaqc: ['100% cấu kiện 3D đã điền mã HTC_WBS_PourSeq khớp tiến độ P6/MSP', 'Sử dụng Search Sets + Auto-Attach Rules (không Attach thủ công)', 'Đối soát tổng thể tích 5D khớp mốc 06.THKL sai số < 2%'],
                                video: [
                                    { t: '1. Chuẩn hóa mã khóa WBS từ 05.TCTC', d: 'Đồng bộ mã đợt đổ giữa Revit và tiến độ Primavera P6 / MS Project.' },
                                    { t: '2. Tạo Search Sets & Auto-Attach Rules', d: 'Tự động ghép 3D vào Timeliner không sợ vỡ link khi Update mô hình.' },
                                    { t: '3. Mô phỏng 4D lao lắp dầm & kiểm tra cẩu', d: 'Phát hiện xung đột không gian thi công trên mặt bằng cầu.' },
                                    { t: '4. Kiểm soát 5D BOQ đối chiếu 06.THKL', d: 'Theo dõi biến động khối lượng theo từng tuần thi công.' }
                                ],
                                yt: [{ t: 'Navisworks Timeliner 4D Auto Attach Rules', q: 'Navisworks Timeliner 4D simulation search sets rules tutorial' }],
                                inputs: [
                                    { name: 'lich_4d_cau_suoi_cho_3_11.csv', type: 'CSV Tiến độ 4D', content: 'Task_WBS_ID,Task_Name,Start,End,Vol_m3\nDOT-01-CKN,Thi cong 20 coc khoan nhoi,2025-06-01,2025-07-15,804.42\nDOT-02-T1T2,Do BT 2 Tru T1-T2,2025-07-16,2025-08-30,279.55\nDOT-03-I24,Lao lap 21 dam I C50,2025-09-01,2025-09-20,131.09\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_4d5d_3_11.txt', type: 'Khung bài làm', content: '# TODO: Trinh bay cach anh xa tu dong 4D (Search Sets + Rules theo WBS) va kiem soat 5D BOQ\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Giải thích cơ chế dùng khóa `WBS` (`HTC_WBS_PourSeq`) kết hợp `Search Sets` & `Auto-Attach Rules` cho 4D.', 'Nêu cách kiểm soát sai số khối lượng `5D` / `BOQ` (ngưỡng `< 2%`) khi mô hình thay đổi.'],
                                starter: `# Quy trình liên kết 4D Tiến độ & 5D Khối lượng:\n`,
                                buggy: `Chon tay tung dam trong Navisworks roi keo vao dong tien do MS Project.`,
                                perfect: `1. 4D: Dung ma khoa chung WBS (HTC_WBS_PourSeq) khop giua Revit va P6/MS Project, tao Search Sets + Auto-Attach Rules trong Navisworks Timeliner de tu dong cap nhat khi thay file NWC.\n2. 5D BOQ: Xuat khoi luong theo dot do WBS, doi soat voi ho so 06.THKL dam bao sai so < 2%.`,
                                rubric: [
                                    { l: 'Khóa WBS + Search Sets / Auto-Attach Rules (4D)', w: 60, fn: c => /WBS/i.test(c) && /(Search\s*Set|Rule|Auto-Attach)/i.test(c), h: 'Bắt buộc dùng mã WBS kết hợp Search Sets / Auto-Attach Rules' },
                                    { l: 'Đối soát khối lượng 5D / BOQ (< 2%)', w: 40, fn: c => /(5D|BOQ|06\.THKL)/i.test(c) && /(2%|sai số|sai so)/i.test(c), h: 'Nêu kiểm soát 5D BOQ với ngưỡng sai số < 2%' }
                                ]
                            },
                            {
                                id: '3.12', title: 'Nghiệm thu Bàn giao As-Built, Xuất IFC 4.3 / COBie & Bảo trì Vận hành (AIM)',
                                subtitle: 'Hoàn tất quy trình bàn giao mô hình hoàn công (LOD 500) đạt chuẩn kiểm toán Chủ đầu tư và vận hành công trình.',
                                manual: 'Nộp thẳng file Revit nặng 500MB đầy view rác, thiếu tham biến tài sản và lỗi tọa độ khi xuất IFC khiến Chủ đầu tư từ chối nghiệm thu.',
                                pro: 'Thực hiện Checklist thanh lọc As-Built, ánh xạ Property Sets xuất IFC 4.3 (Bridge/Building) & bảng COBie phục vụ quản lý tài sản (AIM).',
                                svg: 'ifc43_cobie', svgCap: 'As-Built Cleanup → IFC 4.3 Mapping (Pset) → COBie Handover → Asset Info Model (AIM)',
                                theory: `<p>Bàn giao cuối dự án là thước đo đẳng cấp của một BIM Coordinator chuyên nghiệp. Trước khi phát hành gói <strong>As-Built (LOD 500)</strong>, bạn phải: <strong>(1) Thanh lọc mô hình</strong> (xóa Working Views, Purge Unused, gỡ file CAD Link tạm, đóng 100% Warnings P1); <strong>(2) Ánh xạ IFC 4.3</strong> (bật <em>Export user defined property sets</em> để giữ nguyên <code>HTC_ISO_Uniclass_Ss</code>, <code>HTC_STR_ConcreteGrade</code>, mã gối cầu/khe co giãn); <strong>(3) Xuất bảng COBie</strong> (Facility, Floor/Zone, Space, Type, Component) bàn giao cho đơn vị khai thác bảo trì (AIM).</p>`,
                                pitfall: 'Không bao giờ xuất IFC mà quên kiểm tra lại bằng phần mềm đọc độc lập (BIMcollab Zoom / Solibri / FreeCAD) — rất nhiều lỗi mất hình học hoặc lệch tọa độ VN-2000 chỉ lộ ra khi mở file .ifc độc lập.',
                                snippetTitle: 'asbuilt_ifc43_handover_checklist.txt',
                                snippet: `CHECKLIST NGHIỆM THU BÀN GIAO AS-BUILT (LOD 500):\n1. Cleanup: Xóa View nháp, Purge Unused, 0 Import CAD, 0 Link lỗi.\n2. Coordinates: Xác nhận Shared Coordinates VN-2000 khớp bản vẽ hoàn công.\n3. IFC 4.3 Export: Ánh xạ User Defined Property Sets (Pset_BridgeCommon).\n4. COBie / AIM: Đủ mã tài sản Gối cầu, Khe co giãn, Đèn, Thiết bị bảo trì.\n5. QA Verify: Mở kiểm tra chéo file .ifc trên BIMcollab Zoom / Solibri trước khi nộp.`,
                                quiz: { q: 'Để toàn bộ Shared Parameters tự tạo của dự án (như HTC_ISO_Uniclass_Ss, HTC_WBS_PourSeq) không bị mất khi xuất sang file IFC, ta cần bật tùy chọn nào trong Revit IFC Export Setup?', opts: ['Split Walls by Level', 'Export user defined property sets (hoặc Export Revit property sets)', 'Export 2D plan view elements', 'Triangulate all geometry'], ans: 1, exp: 'Cần cấu hình ánh xạ trong Export user defined property sets (file Pset mapping .txt) để đẩy đầy đủ Shared Parameters sang IFC.' },
                                qaqc: ['Đã thanh lọc View nháp, Purge Unused và 0 lỗi Link/CAD', 'Kiểm tra chéo file .ifc trên trình xem độc lập (Solibri/BIMcollab)', 'Đầy đủ bảng COBie / dữ liệu tài sản bảo trì cho AIM'],
                                video: [
                                    { t: '1. Thanh lọc mô hình As-Built trước bàn giao', d: 'Audit, Purge Unused, xóa Working Views và khóa tọa độ.' },
                                    { t: '2. Cấu hình ánh xạ Pset xuất IFC 4.3', d: 'Bảo toàn 100% Shared Parameters từ Bài 2.11 sang IFC.' },
                                    { t: '3. Kiểm tra chéo file .ifc bằng Viewer độc lập', d: 'Soi hình học, tọa độ VN-2000 và thuộc tính trên Solibri/BIMcollab.' },
                                    { t: '4. Xuất dữ liệu COBie cho vận hành (AIM)', d: 'Gắn thông tin bảo trì định kỳ cho gối cầu, khe co giãn, thiết bị MEP.' }
                                ],
                                yt: [{ t: 'Revit IFC 4.3 Export Property Sets & COBie', q: 'Revit export IFC user defined property sets COBie handover tutorial' }],
                                inputs: [
                                    { name: 'Pset_Bridge_IFC_Mapping_3_12.txt', type: 'IFC Pset Mapping', content: 'PropertySet:\tPset_HTC_BridgeCommon\tI\tIfcBridgePart,IfcBeam,IfcColumn,IfcFooting\n\tHTC_BR_BridgeCode\tText\n\tHTC_ISO_Uniclass_Ss\tText\n\tHTC_STR_ConcreteGrade\tText\n\tHTC_WBS_PourSeq\tText\n', mime: 'text/plain', bom: false },
                                    { name: 'starter_handover_3_12.txt', type: 'Khung bài làm', content: '# TODO: Liet ke 4 buoc nghiem thu ban giao As-Built, xuat IFC 4.3 (Property Sets) va COBie/AIM\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu các bước thanh lọc mô hình `As-Built` (`Purge`, xóa View nháp, kiểm tra tọa độ).', 'Giải thích cách giữ tham biến khi xuất `IFC` (`Property Sets`) và vai trò của `COBie` / `AIM` trong vận hành.'],
                                starter: `# Quy trình nghiệm thu bàn giao As-Built, IFC 4.3 & COBie:\n`,
                                buggy: `Gui thang file Revit dang lam do cho Chu dau tu ma khong can kiem tra IFC.`,
                                perfect: `1. Thanh loc As-Built: Xoa Working Views, Purge Unused, sach Import CAD va khoa toa do VN-2000.\n2. Xuat IFC 4.3: Cau hinh Export user defined Property Sets (Pset) de giu nguyen Shared Parameters, sau do kiem tra cheo tren Solibri/BIMcollab.\n3. Ban giao COBie: Chuan hoa danh muc tai san bao tri (goi cau, khe co gian, thiet bi) phuc vu mo hinh van hanh AIM.`,
                                rubric: [
                                    { l: 'Thanh lọc As-Built (Purge / Cleanup / Tọa độ)', w: 35, fn: c => /(As-Built|Purge|thanh lọc|thanh loc)/i.test(c), h: 'Nêu bước dọn dẹp As-Built (Purge Unused, xóa View nháp)' },
                                    { l: 'Xuất IFC + Property Sets (Pset) & Kiểm tra chéo', w: 35, fn: c => /IFC/i.test(c) && /(Property\s*Set|Pset)/i.test(c), h: 'Nêu ánh xạ Property Sets (Pset) khi xuất IFC' },
                                    { l: 'Dữ liệu COBie / AIM cho vận hành bảo trì', w: 30, fn: c => /(COBie|AIM)/i.test(c), h: 'Đề cập bàn giao dữ liệu COBie phục vụ vận hành AIM' }
                                ]
                            }
                        ]
                    }
                ]
            },

            // KHÓA 4 (MỚI - GÓI C): REVIT KẾT CẤU NHÀ CAO TẦNG & DÂN DỤNG (BUILDING LOD 350-400)
            {
                id: 'building',
                badge: 'KHÓA 4 · KẾT CẤU BUILDING (MỚI)',
                title: 'Revit Kết cấu Nhà Cao Tầng & Dân Dụng (Building LOD 350–400)',
                shortTitle: 'Kết cấu Building',
                level: 'Kỹ sư Kết cấu → Senior BIM Building',
                theme: 'sky',
                icon: 'fa-building',
                desc: 'Làm chủ quy trình BIM kết cấu công trình dân dụng & nhà cao tầng: lõi cứng, dầm sàn chuyển, tường vây tầng hầm, nối thép cột/vách bằng Coupler, thép chống chọc thủng, phối hợp lỗ mở MEP và xuất Shop Drawing LOD 400.',
                tags: ['Dầm Sàn Chuyển', 'Tường Vây & Đài Móng', 'Coupler Cột/Vách', 'Chọc Thủng & BBS', 'Opening MEP'],
                sandboxSub: 'Tối ưu Nối Chồng vs Coupler Cột/Vách',
                refSub: 'Chuẩn Thép Building, Coupler & Opening MEP',
                reference: [
                    { name: 'Nối thép cột/vách cao tầng (TCVN 5574)', desc: 'Với thép D25–D32, nối Coupler giúp tránh tắc bê tông tại chân cột/vách so với nối chồng 40d–50d.', snippet: 'Lap Splice ≈ 45*d (D32 -> 1440mm) vs Coupler (~92mm)' },
                    { name: 'Chống cắt chọc thủng (Punching Shear)', desc: 'Bố trí thanh chống cắt Shear Studs / thép đai chữ C quanh chu vi đầu cột sàn phẳng.', snippet: 'Vùng nguy hiểm: 0.5*h0 đến 2.0*h0 từ mép cột' },
                    { name: 'Quy tắc Lỗ mở MEP trên Dầm/Vách', desc: 'Tạo Family Opening có tham biến Clearance, tránh đặt lỗ mở tại vùng cắt lớn gần gối dầm (< L/4).', snippet: 'Vị trí an toàn lỗ mở dầm: Giữa nhịp (L/3 - 2L/3), trục trung hòa' },
                    { name: 'Join Order chuẩn Kết cấu Building', desc: 'Thứ tự ưu tiên trừ khối bê tông khi tính BOQ: Cột/Vách > Dầm > Sàn.', snippet: 'Volume chính xác: Column/Wall cuts Beam -> Beam cuts Slab' }
                ],
                modules: [
                    {
                        name: 'Module 1: Hệ Kết Cấu Nhà Cao Tầng & Tầng Hầm',
                        lessons: [
                            {
                                id: '4.1', title: 'Mô hình hóa Lõi cứng (Core Wall), Vách, Dầm Sàn Chuyển & Lỗ mở MEP',
                                subtitle: 'Thiết lập thứ tự Join chuẩn BOQ, dựng dầm sàn chuyển chịu tải trọng lớn và quản lý Family lỗ mở kỹ thuật MEP.',
                                manual: 'Đục lỗ mở bằng Edit Profile trực tiếp lên vách/sàn khiến không thể thống kê tọa độ/kích thước lỗ mở gửi sang bộ môn MEP.',
                                pro: 'Dùng Loadable Family Structural Opening (chứa Shared Parameter MEP_System, Elevation) và thiết lập Join Order chuẩn (Cột/Vách cắt Dầm, Dầm cắt Sàn).',
                                svg: 'building_frame', svgCap: 'Hệ Lõi cứng, Dầm chuyển (Transfer Beam) & Opening MEP',
                                theory: `<p>Trong nhà cao tầng, tầng chuyển (<strong>Transfer Floor</strong>) có dầm cao 1.8–2.5m và sàn dày 300–500mm. Thiết lập đúng thứ tự <strong>Join Geometry</strong> (Cột/Vách ưu tiên cao nhất vì mác bê tông cao hơn Dầm/Sàn) giúp bóc tách chính xác thể tích bê tông theo từng mác (C50 cho cột/vách, C35 cho dầm/sàn).</p>`,
                                pitfall: 'Không bao giờ dùng Edit Profile để đục hàng trăm lỗ mở xuyên vách lõi thang máy — khi kiến trúc dịch vị trí cửa hoặc MEP đổi ống, bạn không thể kiểm soát hay xuất bảng Schedule kiểm tra lỗ mở.',
                                snippetTitle: 'building_join_and_opening.txt',
                                snippet: `1. Thứ tự Join Geometry chuẩn BOQ Building:\n   - Cột / Vách (Mác C50) cắt Dầm (Mác C35)\n   - Dầm cắt Sàn (Mác C35)\n2. Quản lý Lỗ mở (Opening Coordination):\n   - Dùng Family Face-Based / Wall-Based Opening có gắn Tag kích thước WxH & Cao độ tâm\n   - Xuất Opening Schedule duyệt giữa STR - MEP trước khi đổ bê tông`,
                                quiz: { q: 'Để bóc tách chính xác thể tích bê tông cột mác C50 và sàn mác C35 trong Revit Building, thứ tự Join Geometry đúng là gì?', opts: ['Sàn cắt Cột', 'Cột/Vách cắt Dầm, Dầm cắt Sàn', 'Không cần Join', 'Dầm cắt Cột'], ans: 1, exp: 'Cột và vách thường dùng mác bê tông cao hơn và đổ thông tầng qua nút giao nên phải ưu tiên cắt Dầm và Sàn.' },
                                qaqc: ['Join Order đúng chuẩn Cột/Vách > Dầm > Sàn', '100% lỗ mở MEP dùng Family Opening (không Edit Profile)', 'Đã gán đúng Material Concrete Grade cho từng tầng'],
                                video: [
                                    { t: '1. Hệ lưới & Tầng chuyển', d: 'Phân tách rõ hệ lưới tháp (Tower) và khối đế (Podium).' },
                                    { t: '2. Thứ tự Join chuẩn mác bê tông', d: 'Đảm bảo không bị tính trùng thể tích bê tông tại nút giao dầm-cột.' },
                                    { t: '3. Family Lỗ mở MEP', d: 'Tự động gắn Tag kích thước và cao độ đáy lỗ mở trên mặt đứng vách.' },
                                    { t: '4. Kiểm tra vùng cấm đục lỗ', d: 'Cảnh báo lỗ mở MEP vi phạm vùng cắt gần gối dầm chuyển.' }
                                ],
                                yt: [{ t: 'Revit High-Rise Structural Modeling & Openings', q: 'Revit structural high rise transfer beam MEP opening coordination' }],
                                inputs: [
                                    { name: 'input_Opening_Schedule_4_1.csv', type: 'CSV Lỗ mở MEP', content: 'OpeningID,Host,System,W_mm,H_mm,Elev_mm,Status\nOP-01,CoreWall-W1,HVAC,800,400,2850,Approved\nOP-02,Beam-B12,Plumbing,200,200,3100,Review\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_building_4_1.txt', type: 'Khung bài làm', content: '# TODO: Nêu thứ tự Join Geometry chuẩn BOQ và cách quản lý lỗ mở MEP trong Revit Building\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu đúng thứ tự `Join Geometry` (`Cột/Vách` > `Dầm` > `Sàn`).', 'Nêu phương pháp quản lý lỗ mở bằng `Family Opening` kèm `Opening Schedule` thay vì Edit Profile.'],
                                starter: `# Chuẩn mô hình hóa Kết cấu Nhà cao tầng:\n`,
                                buggy: `Dùng Edit Profile đục lỗ trực tiếp trên vách và để Sàn cắt qua Cột.`,
                                perfect: `1. Thiết lập Join Geometry chuẩn: Cột/Vách cắt Dầm, Dầm cắt Sàn để bóc chính xác khối lượng từng mác bê tông.\n2. Quản lý lỗ mở bằng Loadable Family Opening gắn Shared Parameter hệ MEP và xuất Opening Schedule phê duyệt trước thi công.`,
                                rubric: [
                                    { l: 'Join Order đúng (Cột/Vách > Dầm > Sàn)', w: 50, fn: c => /(Cột|Column|Vách)/i.test(c) && /(Dầm|Beam)/i.test(c) && /(Sàn|Slab)/i.test(c), h: 'Cột/Vách cắt Dầm, Dầm cắt Sàn' },
                                    { l: 'Family Opening + Opening Schedule', w: 50, fn: c => /Opening/i.test(c) && /(Family|Schedule)/i.test(c), h: 'Dùng Family Opening và xuất Opening Schedule' }
                                ]
                            },
                            {
                                id: '4.2', title: 'Family Móng Cọc, Đài Móng, Tường Vây (Diaphragm Wall) & Hệ Chống Tầng Hầm',
                                subtitle: 'Xây dựng hệ kết cấu ngầm cho nhà cao tầng có 2–4 tầng hầm: phân đốt tường vây (Panel), cọc barrette, đài móng và hệ thanh chống Kingpost/Strut.',
                                manual: 'Vẽ tường vây thành 1 khối tường liên tục khiến không thể quản lý trình tự thi công theo từng tấm (Panel) và khớp nối Waterstop.',
                                pro: 'Chia tường vây thành các Panel độc lập theo mã WBS (D-Wall Panel 1..N), dựng hệ cọc Barrette/Cọc khoan nhồi và hệ chống tạm 4D.',
                                svg: 'basement_dwall', svgCap: 'Tường vây (D-Wall Panels), Cọc Barrette & Đài móng tầng hầm',
                                theory: `<p>Tường vây tầng hầm (<strong>Diaphragm Wall</strong>) ngoài thực tế được đào và đổ bê tông theo từng tấm (<strong>Primary / Secondary Panel</strong> rộng 2.8–6.0m). Việc chia Panel trong Revit giúp gán mã <code>WBS_Panel_ID</code>, bố trí đúng lồng thép từng tấm và kiểm tra vị trí chờ thép râu (Coupler Box) nối vào sàn tầng hầm.</p>`,
                                pitfall: 'Rất nhiều dự án tầng hầm bị lỗi quên hạ cao độ thép chờ tường vây tại vị trí dốc ram xuống hầm (Ramp) — dựng mô hình 3D ram dốc giao với tường vây sẽ phát hiện ngay sai lệch này.',
                                snippetTitle: 'basement_dwall_setup.txt',
                                snippet: `1. Tường vây (D-Wall): Tách thành các Panel rộng 3.0–6.0m (Primary / Secondary)\n2. Gắn Coupler Box (Hộp nối thép chờ) tại các cao độ sàn hầm B1, B2, B3\n3. Hệ chống tạm (Temporary Shoring): Đặt trên Workset riêng (06_Temp_Shoring) để bật/tắt khi xuất BOQ kết cấu chính`,
                                quiz: { q: 'Hệ chống tạm tầng hầm (Kingpost, Strut) nên được quản lý thế nào trong mô hình Revit để không bị cộng nhầm vào khối lượng kết cấu chính?', opts: ['Xóa sau khi dựng', 'Đặt trên Workset/Phase riêng và lọc trong Schedule', 'Vẽ bằng Detail Line', 'Đổi màu đỏ'], ans: 1, exp: 'Tách Workset hoặc Phase riêng giúp kiểm tra va chạm 3D với sàn hầm mà vẫn lọc sạch khi xuất BOQ kết cấu chính.' },
                                qaqc: ['Tường vây đã tách theo từng Panel thi công', 'Có hộp nối thép chờ (Coupler Box) tại các cao độ sàn hầm', 'Hệ chống tạm tách riêng Workset'],
                                video: [
                                    { t: '1. Phân đốt Tường vây (Panels)', d: 'Chia tấm Primary & Secondary bám sát biện pháp thi công gầu ngoạm.' },
                                    { t: '2. Đài móng & Cọc Barrette', d: 'Dựng cọc theo tọa độ tim móng kèm chiều dài ngàm vào đài.' },
                                    { t: '3. Hộp thép chờ sàn hầm', d: 'Đặt Family Coupler Box ngay trên mặt trong tường vây.' },
                                    { t: '4. Hệ chống tạm Shoring', d: 'Kiểm tra vị trí Kingpost không đụng dầm chính tầng hầm.' }
                                ],
                                yt: [{ t: 'Revit Diaphragm Wall & Basement Structure', q: 'Revit diaphragm wall shoring basement modeling tutorial' }],
                                inputs: [
                                    { name: 'input_DWall_Panels_4_2.csv', type: 'CSV Tường vây', content: 'PanelID,Type,Width_m,Depth_m,Thick_m\nDW-01,Primary,6.0,32.0,0.8\nDW-02,Secondary,2.8,32.0,0.8\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_basement_4_2.txt', type: 'Khung bài làm', content: '# TODO: Trình bày cách tách Panel Tường vây và quản lý Hệ chống tạm tầng hầm\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu việc tách tường vây theo `Panel` (Primary/Secondary) kèm `Coupler Box` chờ sàn.', 'Nêu cách tách `Workset` (hoặc Phase) cho hệ chống tạm để không lẫn vào BOQ kết cấu chính.'],
                                starter: `# Mô hình hóa Tầng hầm & Tường vây:\n`,
                                buggy: `Vẽ tường vây 1 khối liền và gộp chung thanh chống thép vào bảng khối lượng kết cấu chính.`,
                                perfect: `1. Tách Tường vây (Diaphragm Wall) thành các Panel Primary/Secondary theo biện pháp thi công và đặt Coupler Box tại cao độ sàn hầm.\n2. Đặt hệ chống tạm (Kingpost/Strut) trên Workset riêng để dễ kiểm tra va chạm mà không cộng nhầm vào BOQ kết cấu chính.`,
                                rubric: [
                                    { l: 'Tách Panel tường vây & Coupler Box', w: 50, fn: c => /Panel/i.test(c) && /(Coupler|thép chờ)/i.test(c), h: 'Tách tường vây thành Panel và đặt Coupler Box' },
                                    { l: 'Tách Workset/Phase cho hệ chống tạm', w: 50, fn: c => /(Workset|Phase)/i.test(c) && /(BOQ|tạm|Shoring|Strut)/i.test(c), h: 'Tách Workset/Phase riêng cho hệ chống tạm' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 2: Cốt Thép Nhà Cao Tầng, Coupler & BBS',
                        lessons: [
                            {
                                id: '4.3', title: 'Bố trí Cốt thép Cột/Vách, Vùng Nối So Le & Ứng dụng Coupler D25–D32',
                                subtitle: 'So sánh nối chồng vs nối Coupler cho cột/vách chịu lực lớn, bố trí mối nối so le 50% và xử lý giảm tiết diện cột theo tầng.',
                                manual: 'Nối chồng 100% thanh thép D32 tại chân cột gây dày đặc thép (gấp đôi tiết diện thép), bê tông không thể lọt qua gây rỗ chân cột.',
                                pro: 'Áp dụng Rebar Coupler (bố trí so le 50% theo 2 cao độ cách nhau >= 600mm) và thép cổ chai (Cranked Bar) khi giảm tiết diện cột tầng trên.',
                                svg: 'coupler_family', svgCap: 'Nối thép cột/vách nhà cao tầng bằng Coupler so le',
                                theory: `<p>Với cột/vách nhà cao tầng dùng thép chủ <strong>D25–D32</strong>, chiều dài nối chồng lên tới <code>1.2–1.5m</code> gây lãng phí thép và tắc bê tông. Chuyển sang <strong>Coupler cơ khí</strong> (dùng chính bộ Coupler Family đã học ở Khóa 2) giúp giảm tắc nghẽn cốt thép, rút ngắn tiến độ lắp dựng và thống kê tự động chính xác theo từng tầng.</p>`,
                                pitfall: 'Khi cột tầng trên thu nhỏ tiết diện (ví dụ từ 1000x1000 xuống 800x800), cần kiểm tra độ dốc bẻ cổ chai không vượt quá tỷ lệ 1:6 (TCVN 5574 / ACI 318); nếu lệch lớn hơn 75mm phải cắt dừng thép cũ và cắm thép chờ mới.',
                                snippetTitle: 'column_coupler_stagger_rules.txt',
                                snippet: `1. Tỷ lệ nối trong 1 mặt cắt: Tối đa 50% số thanh (Nối so le 2 cao độ)\n2. Khoảng cách giữa 2 mặt cắt nối so le: >= 600mm (hoặc theo chỉ dẫn thiết kế)\n3. Độ dốc bẻ cổ chai (Cranked Bar) khi thu cột: Tối đa 1:6\n4. Gán Partition = "L01-COL" để xuất BBS + Coupler Schedule riêng cho từng tầng`,
                                quiz: { q: 'Khi giảm tiết diện cột ở tầng trên, độ dốc bẻ cổ chai (Cranked Bar) tối đa cho phép theo tiêu chuẩn là bao nhiêu?', opts: ['1:2', '1:6', '1:1', '45 độ'], ans: 1, exp: 'Độ dốc bẻ cổ chai tối đa cho phép là 1:6 để tránh phát sinh lực ngang xé vỡ bê tông góc cột.' },
                                qaqc: ['Bố trí Coupler so le 50% (cách nhau >= 600mm)', 'Kiểm tra độ dốc bẻ cổ chai <= 1:6 tại tầng chuyển tiết diện', 'Thống kê khớp số lượng Coupler theo từng tầng (Partition)'],
                                video: [
                                    { t: '1. Bài toán tắc thép chân cột', d: 'Nối chồng D32 dài 1.4m gây mật độ thép quá dày ở chân cột.' },
                                    { t: '2. Đặt Coupler so le 50%', d: 'Chia thanh thép thành 2 nhóm chiều dài (vd 3.6m & 4.2m) để so le mối nối.' },
                                    { t: '3. Thép cổ chai thu tiết diện', d: 'Dùng Rebar Shape chuyên dụng kiểm soát tỷ lệ nghiêng 1:6.' },
                                    { t: '4. Xuất BBS & Coupler theo tầng', d: 'Giúp nhà thầu cắt thép hàng loạt tại xưởng chính xác.' }
                                ],
                                yt: [{ t: 'Revit Column Rebar Coupler & Staggered Splice', q: 'Revit column rebar coupler staggered splice tutorial' }],
                                inputs: [
                                    { name: 'input_Column_Coupler_4_3.csv', type: 'CSV Cột tầng 1-5', content: 'Level,ColID,Dia_mm,BarCount,Couplers_50pct\nL01,C1,32,24,24\nL02,C1,28,24,24\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_col_coupler_4_3.txt', type: 'Khung bài làm', content: '# TODO: Nêu quy tắc bố trí Coupler so le cho cột và độ dốc bẻ cổ chai tối đa khi thu tiết diện cột\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu tỷ lệ nối so le (`50%`) và khoảng cách giữa 2 mặt cắt nối (`>= 600mm`).', 'Nêu tỷ lệ bẻ cổ chai tối đa (`1:6`) khi thu tiết diện cột.'],
                                starter: `# Quy chuẩn nối thép cột/vách nhà cao tầng:\n`,
                                buggy: `Nối tất cả 100% thanh thép tại cùng một mặt cắt ngay mặt sàn.`,
                                perfect: `1. Bố trí Coupler so le tối đa 50% số thanh trên một mặt cắt, khoảng cách giữa 2 mặt cắt nối tối thiểu 600mm.\n2. Khi thu tiết diện cột tầng trên, độ dốc bẻ cổ chai tối đa là 1:6; gán Partition theo từng tầng để xuất BBS và Coupler Schedule.`,
                                rubric: [
                                    { l: 'Nối so le 50% & khoảng cách >= 600mm', w: 50, fn: c => /50%/.test(c) && /600/.test(c), h: 'Tối đa 50% trên 1 mặt cắt, cách nhau >= 600mm' },
                                    { l: 'Tỷ lệ bẻ cổ chai 1:6', w: 50, fn: c => /1\s*:\s*6/.test(c), h: 'Độ dốc bẻ cổ chai tối đa 1:6' }
                                ]
                            },
                            {
                                id: '4.4', title: 'Cốt thép Dầm/Sàn, Chống Cắt Chọc Thủng (Punching Shear) & Xuất BBS',
                                subtitle: 'Quản lý thứ tự lớp thép tại nút giao dầm-cột (tránh đụng thép 3D), bố trí thép chống chọc thủng sàn phẳng và xuất bảng BBS.',
                                manual: 'Vẽ thép dầm phương X và phương Y cùng một cao độ lớp bảo vệ nên khi thi công ngoài công trường bị đụng nhau tại nút cột.',
                                pro: 'Phân lớp cao độ thép rõ ràng (Dầm chính lớp ngoài, Dầm phụ đặt lên trên thép dầm chính), dựng 3D thanh Shear Studs chống chọc thủng.',
                                svg: 'shop_bbs', svgCap: 'Phân lớp thép nút giao Dầm-Cột & Xuất BBS Building',
                                theory: `<p>Tại nút giao dầm-cột và sàn phẳng, <strong>phân lớp cao độ thép (Layer Priority)</strong> quyết định bản vẽ có thi công được hay không: lớp thép dầm chính nằm ngoài cùng (Cover = 30mm), lớp thép dầm phụ nâng/hạ 1 đường kính thanh (<code>+D_main</code>) để luồn qua không va chạm.</p>`,
                                pitfall: 'Không bao giờ đặt thanh thép sàn dài quá 11.7m (chiều dài thương mại cây thép tại Việt Nam) — luôn chia chiều dài cắt và cộng nối chồng hợp lý trong bảng BBS.',
                                snippetTitle: 'beam_slab_rebar_layers.txt',
                                snippet: `1. Phân lớp nút giao Dầm-Cột:\n   - Thép cột: Lớp trong cùng (giữ thẳng đứng xuyên nút)\n   - Dầm chính: Cover chuẩn (30-35mm)\n   - Dầm phụ: Offset thêm 1 đường kính thanh dầm chính (+25mm)\n2. Giới hạn chiều dài thanh thép thương mại: <= 11,700 mm (TCVN)`,
                                quiz: { q: 'Chiều dài cây thép xây dựng tiêu chuẩn thương mại tại Việt Nam là bao nhiêu (để không xuất thanh thép dài quá khổ trên BBS)?', opts: ['6.0 m', '11.7 m', '20.0 m', '15.0 m'], ans: 1, exp: 'Thép thanh vằn thương mại phổ biến có chiều dài tiêu chuẩn 11.7 m (11,700 mm).' },
                                qaqc: ['Thép dầm chính và dầm phụ lệch lớp không đụng nhau tại nút cột', 'Không có thanh thép nào dài vượt 11.7m (trừ cáp cuộn)', 'Đầy đủ thép chống chọc thủng quanh đầu cột sàn phẳng'],
                                video: [
                                    { t: '1. Phân lớp thép nút giao', d: 'Giải quyết triệt để va chạm 3D giữa thép cột, dầm chính và dầm phụ.' },
                                    { t: '2. Thép chống chọc thủng', d: 'Dựng 3D thanh Shear Studs quanh chu vi cột sàn phẳng.' },
                                    { t: '3. Kiểm soát chiều dài 11.7m', d: 'Tự động lọc cảnh báo thanh thép vượt chiều dài thương mại trong Schedule.' },
                                    { t: '4. Xuất BBS từng tầng', d: 'Lọc theo Partition tầng và cấu kiện (Beam/Slab).' }
                                ],
                                yt: [{ t: 'Revit Beam Column Joint Rebar Layering', q: 'Revit beam column joint rebar detailing clash free tutorial' }],
                                inputs: [
                                    { name: 'input_Beam_BBS_4_4.csv', type: 'CSV BBS Dầm/Sàn', content: 'Partition,Element,BarNo,Dia_mm,CutLen_mm,Qty\nL02-BEAM,B1,01,25,11500,6\nL02-BEAM,B1,02,10,2240,48\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_beam_rebar_4_4.txt', type: 'Khung bài làm', content: '# TODO: Nêu nguyên tắc phân lớp thép nút giao dầm-cột và giới hạn chiều dài thanh thép thương mại\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu nguyên tắc phân lớp cao độ giữa `Dầm chính` và `Dầm phụ` tại nút giao cột.', 'Nêu giới hạn chiều dài cây thép thương mại `11.7m` (hoặc `11700mm`) khi xuất `BBS`.'],
                                starter: `# Chuẩn cốt thép Dầm/Sàn Building:\n`,
                                buggy: `Đặt thép dầm chính và dầm phụ cùng cao độ và xuất thanh thép dài 18m.`,
                                perfect: `1. Phân lớp tại nút giao: Thép cột giữ thẳng đứng, thép dầm chính đặt lớp ngoài chuẩn Cover, thép dầm phụ offset lệch 1 đường kính thanh để không va chạm 3D.\n2. Kiểm soát chiều dài thanh trên BBS không vượt quá 11.7m (11700mm) theo chiều dài cây thép thương mại.`,
                                rubric: [
                                    { l: 'Phân lớp Dầm chính & Dầm phụ không đụng nhau', w: 50, fn: c => /(Dầm chính|Main)/i.test(c) && /(Dầm phụ|Secondary)/i.test(c), h: 'Đặt dầm phụ lệch 1 đường kính so với dầm chính' },
                                    { l: 'Kiểm soát chiều dài thương mại 11.7m (11700mm)', w: 50, fn: c => /11\.7|11700/.test(c), h: 'Không xuất thanh dài quá 11.7m (11700mm)' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 3: Phối hợp MEP & Bản vẽ Thi công Building LOD 400',
                        lessons: [
                            {
                                id: '4.5', title: 'Kiểm soát Va chạm Kết cấu – MEP (Opening Coordination) & View Template',
                                subtitle: 'Thiết lập quy trình phối hợp lỗ mở xuyên dầm/sàn/vách với MEP và chuẩn hóa View Template kết cấu sạch sẽ, sắc nét.',
                                manual: 'Để đội MEP tự đục sàn/dầm ngoài công trường sau khi đổ bê tông gây nứt kết cấu và đội chi phí sửa chữa.',
                                pro: 'Xuất bản vẽ Combined Builder Works (CBWD) từ mô hình phối hợp STR–MEP, dùng View Template chuẩn hóa nét cắt, nét khuất và bộ lọc màu theo mác bê tông.',
                                svg: 'clash_ice', svgCap: 'Phối hợp Kết cấu – MEP (CBWD) & Chuẩn hóa View Template',
                                theory: `<p>Bản vẽ <strong>CBWD (Combined Builder Works Drawing)</strong> là cầu nối sống còn giữa Kết cấu và MEP. Mọi ống gió/ống nước xuyên kết cấu phải được phê duyệt trên mô hình 3D trước khi đóng cốp pha, kèm thép gia cường quanh lỗ mở.</p>`,
                                pitfall: 'Thay đổi màu sắc/nét vẽ bằng Override Graphics in View thủ công từng bản vẽ là thảm họa khi dự án có 50 tầng. Bắt buộc kiểm soát 100% hiển thị qua View Template và View Filters.',
                                snippetTitle: 'view_template_and_cbwd.txt',
                                snippet: `1. Bộ View Template Kết cấu Building:\n   - STR_Plan_Framing (Mặt bằng kết cấu dầm sàn)\n   - STR_Plan_Rebar (Mặt bằng bố trí thép sàn)\n   - STR_CBWD_Opening (Mặt bằng lỗ mở kỹ thuật MEP)\n2. View Filters tự động tô màu theo Concrete_Grade (C35 / C40 / C50)`,
                                quiz: { q: 'Để đồng bộ nét vẽ và màu sắc cho 40 mặt bằng tầng điển hình chỉ với 1 lần chỉnh sửa, bạn dùng công cụ nào?', opts: ['Override Graphics by Element', 'View Template + View Filters', 'Hide in View', 'Linework'], ans: 1, exp: 'View Template kết hợp View Filters giúp cập nhật đồng loạt hàng trăm bản vẽ tức thì.' },
                                qaqc: ['100% View đặt trên Sheet đã gắn View Template', 'Đã phê duyệt bản vẽ lỗ mở CBWD với bộ môn MEP', 'Có thép gia cường xung quanh các lỗ mở sàn > 300mm'],
                                video: [
                                    { t: '1. Link mô hình MEP kiểm tra giao cắt', d: 'Phát hiện toàn bộ ống đâm xuyên dầm, vách và sàn.' },
                                    { t: '2. Bản vẽ CBWD lỗ mở', d: 'Gắn Tag tự động kích thước và cao độ tâm lỗ mở.' },
                                    { t: '3. Chuẩn hóa View Template', d: 'Khóa tỷ lệ, nét cắt và hiển thị cốt thép đồng nhất toàn dự án.' },
                                    { t: '4. View Filters kiểm tra mác bê tông', d: 'Tô màu trực quan C35/C40/C50 để kiểm tra bằng mắt trong 5 giây.' }
                                ],
                                yt: [{ t: 'Revit Structural View Templates & Builder Works', q: 'Revit structural view templates filters builder works opening' }],
                                inputs: [
                                    { name: 'template_ViewTemplate_List_4_5.csv', type: 'CSV View Templates', content: 'TemplateName,Scale,Discipline,Usage\nSTR_Plan_Framing,1:100,Structural,Mat bang dam san\nSTR_CBWD_Opening,1:100,Coordination,Lo mo ky thuat MEP\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_cbwd_4_5.txt', type: 'Khung bài làm', content: '# TODO: Nêu vai trò của bản vẽ CBWD và cách dùng View Template + View Filters\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Giải thích vai trò bản vẽ lỗ mở phối hợp `CBWD` (STR–MEP).', 'Nêu nguyên tắc dùng `View Template` và `View Filters` thay vì Override thủ công.'],
                                starter: `# Quy trình phối hợp MEP & View Template:\n`,
                                buggy: `Chỉnh màu từng dầm bằng Override Graphics và để công trường tự khoan lỗ.`,
                                perfect: `1. Lập bản vẽ CBWD (Combined Builder Works Drawing) phê duyệt toàn bộ lỗ mở xuyên kết cấu với MEP trước khi đổ bê tông.\n2. Quản lý hiển thị bằng View Template và View Filters theo mác bê tông thay vì Override thủ công.`,
                                rubric: [
                                    { l: 'Quy trình CBWD (Phối hợp lỗ mở STR-MEP)', w: 50, fn: c => /CBWD|Builder\s*Works|lỗ mở/i.test(c) && /MEP/i.test(c), h: 'Lập bản vẽ CBWD phối hợp lỗ mở STR-MEP' },
                                    { l: 'Dùng View Template & View Filters', w: 50, fn: c => /View\s*Template/i.test(c) && /Filter/i.test(c), h: 'Chuẩn hóa bằng View Template và View Filters' }
                                ]
                            },
                            {
                                id: '4.6', title: 'Chuẩn hóa Bộ Bản vẽ Thi công Building (LOD 400) & Bóc tách BOQ',
                                subtitle: 'Hoàn thiện bộ hồ sơ Shop Drawing (Mặt bằng kết cấu, Thống kê Cột/Vách/Dầm/Sàn, BBS, Coupler) và đối soát khối lượng BOQ.',
                                manual: 'Xuất PDF rồi tách bảng Excel thủ công làm mất liên kết giữa bản vẽ và khối lượng thanh toán.',
                                pro: 'Đóng gói trọn bộ Sheet List theo chuẩn ISO 19650, đặt Schedule trực tiếp lên bản vẽ và đối soát định mức bê tông/thép trên mỗi m² sàn.',
                                svg: 'schedule_boq', svgCap: 'Xuất Bộ Hồ Sơ Shop Drawing Building LOD 400 & BOQ',
                                theory: `<p>Mẹo kiểm soát chất lượng BOQ Building của kỹ sư 20 năm kinh nghiệm: luôn kiểm tra chỉ số <strong>định mức thép trên 1 m² sàn (kg/m²)</strong> và <strong>hàm lượng thép (kg/m³ bê tông)</strong> (nhà cao tầng thường dao động <code>45–65 kg/m² sàn</code> hoặc <code>110–160 kg/m³</code>). Số liệu này giúp phát hiện sai sót mô hình chỉ trong 1 phút.</p>`,
                                pitfall: 'Trước khi phát hành PDF/DWG, luôn chạy kiểm tra nhanh danh sách Sheet không bị đè chữ, bảng BBS khớp tổng trọng lượng với Excel BOQ và không còn đường dẫn Link bị lỗi.',
                                snippetTitle: 'building_lod400_qaqc_benchmarks.txt',
                                snippet: `// Chỉ số đối soát nhanh BOQ Nhà Cao Tầng (Kinh nghiệm thực tế):\n- Hàm lượng thép Cột/Vách: 160 - 250 kg/m3\n- Hàm lượng thép Dầm/Sàn:  110 - 150 kg/m3\n- Tổng định mức thép / m2 sàn xây dựng: 48 - 65 kg/m2\n- Bắt buộc kiểm tra: 0 Warnings trùng cấu kiện, đủ BBS + Coupler Schedule`,
                                quiz: { q: 'Chỉ số đối soát nhanh nào giúp kỹ sư trưởng phát hiện ngay mô hình nhà cao tầng bị thừa/thiếu thép nghiêm trọng?', opts: ['Số lượng Sheet PDF', 'Định mức thép trên m² sàn (kg/m²) và hàm lượng thép (kg/m³)', 'Tên font chữ', 'Dung lượng ổ cứng'], ans: 1, exp: 'Đối chiếu kg/m² sàn và kg/m³ bê tông với ngưỡng kinh nghiệm giúp phát hiện ngay lỗi đặt trùng hoặc thiếu thép.' },
                                qaqc: ['Đủ bộ Sheet List theo mã ISO 19650', 'Khớp tổng khối lượng giữa BBS trên Sheet và BOQ Excel', 'Chỉ số kg/m³ và kg/m² nằm trong ngưỡng hợp lý'],
                                video: [
                                    { t: '1. Tổ chức Sheet List chuẩn', d: 'Phân nhóm rõ Móng – Hầm – Cột/Vách – Dầm/Sàn – Chi tiết.' },
                                    { t: '2. Đặt Schedule lên Sheet', d: 'Đồng bộ 100% giữa hình vẽ chi tiết và bảng thống kê BBS/Coupler.' },
                                    { t: '3. Đối soát định mức kg/m²', d: 'Kiểm tra chéo khối lượng tránh sai sót lớn khi đấu thầu/thanh toán.' },
                                    { t: '4. Xuất PDF/DWG hàng loạt', d: 'Sử dụng Print Setup chuẩn và kiểm tra QA/QC cuối cùng.' }
                                ],
                                yt: [{ t: 'Revit Structural LOD 400 Shop Drawings & BOQ', q: 'Revit structural LOD 400 shop drawings BOQ workflow' }],
                                inputs: [
                                    { name: 'input_BOQ_Building_4_6.csv', type: 'CSV BOQ Building', content: 'Category,Concrete_m3,Rebar_kg,Couplers_ea,Ratio_kg_m3\nColumns_Walls,420.5,84100,480,200.0\nBeams_Slabs,980.0,127400,0,130.0\n', mime: 'text/csv', bom: true },
                                    { name: 'starter_lod400_4_6.txt', type: 'Khung bài làm', content: '# TODO: Nêu các bước kiểm soát chất lượng BOQ Building LOD 400 (kg/m3, kg/m2, BBS & Coupler)\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu chỉ số đối soát nhanh hàm lượng thép (`kg/m³` hoặc `kg/m²`).', 'Nêu việc đồng bộ giữa `Sheet` bản vẽ, `BBS`, `Coupler Schedule` và `BOQ`.'],
                                starter: `# Quy trình QA/QC Hồ sơ Building LOD 400:\n`,
                                buggy: `Xuất PDF gửi đi mà không đối soát hàm lượng thép kg/m3.`,
                                perfect: `1. Tổ chức Sheet List chuẩn và đặt trực tiếp bảng BBS + Coupler Schedule lên Sheet.\n2. Đối soát chỉ số hàm lượng thép (kg/m3) và định mức thép trên m2 sàn (kg/m2) để phát hiện lỗi trùng/thiếu thép trước khi phát hành BOQ.`,
                                rubric: [
                                    { l: 'Đối soát định mức kg/m3 hoặc kg/m2', w: 50, fn: c => /(kg\/m3|kg\/m2|kg\/m³|kg\/m²)/i.test(c), h: 'Đối soát chỉ số hàm lượng thép kg/m3 và kg/m2' },
                                    { l: 'Đồng bộ Sheet, BBS, Coupler & BOQ', w: 50, fn: c => /BBS|Schedule/i.test(c) && /BOQ/i.test(c), h: 'Đảm bảo đồng bộ giữa Sheet, BBS, Coupler và BOQ' }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Module 4: Kết cấu Nhà Cao Tầng Chuyên Sâu (PT Slab, Dầm Chuyển & Tầng Hầm Sâu)',
                        lessons: [
                            {
                                id: '4.7', title: 'Sàn Phẳng Cáp Dự Ứng Lực (PT Slab) & Tránh Cắt Cáp Khi Khoan Lỗ MEP',
                                subtitle: 'Mô hình hóa quỹ đạo cáp DƯL Parabol (PT Tendons), đầu kéo/đầu chết và vùng cấm khoan lỗ xuyên sàn.',
                                manual: 'Chỉ vẽ sàn phẳng bê tông trơn không dựng cáp DƯL 3D khiến đội MEP bố trí lỗ thông tầng cắt đứt bó cáp ngoài công trường.',
                                pro: 'Dựng đường cáp PT 3D đúng cao độ đỉnh gối – đáy nhịp, gắn vùng bảo vệ đầu neo (Live/Dead End) và chạy Clash Detection với ống đứng MEP.',
                                svg: 'pt_slab', svgCap: 'Sàn Phẳng Cáp DƯL (PT Slab) & Vùng Cấm Khoan Lỗ MEP',
                                theory: `<p>Nhà cao tầng vượt nhịp 8–11m sử dụng phổ biến <strong>Sàn phẳng dự ứng lực (Post-Tensioned Slab)</strong>. Trên mô hình BIM LOD 350–400, bạn cần thể hiện chính xác <strong>quỹ đạo cáp Parabol</strong> (cao ở vùng mũ cột chịu mô-men âm, thấp ở giữa nhịp chịu mô-men dương), vị trí <strong>đầu kéo (Live End)</strong>, <strong>đầu chết (Dead End)</strong> và vùng thép chống cắt chọc thủng quanh cột để bộ môn MEP tuyệt đối không đặt lỗ mở xuyên bó cáp.</p>`,
                                pitfall: 'Đừng quên chừa không gian kéo kích thủy lực (Jacking Clearance >= 1.2m) tại mép biên sàn ở vị trí đầu kéo Live End khi phối hợp với tường bao hoặc giàn giáo.',
                                snippetTitle: 'pt_slab_coordination_rules.txt',
                                snippet: `QUY TẮC PHỐI HỢP SÀN PT SLAB (LOD 350-400):\n1. Quỹ đạo cáp Parabol: Đỉnh trên tại cột (Cover 25-30mm), đáy dưới giữa nhịp.\n2. Đầu kéo (Live End): Kiểm tra khoảng hở kích thủy lực >= 1.2m.\n3. Lỗ mở MEP (CBWD): Khoảng cách mép lỗ tới tim bó cáp tối thiểu >= 150mm, cấm cắt cáp PT!`,
                                quiz: { q: 'Khi phối hợp bản vẽ lỗ mở MEP (CBWD) trên sàn phẳng cáp dự ứng lực (PT Slab), lỗi nghiêm trọng nhất cần chặn bằng Clash Detection là gì?', opts: ['Ống nước chạy gần trần thạch cao', 'Lỗ mở xuyên sàn cắt trúng quỹ đạo bó cáp PT hoặc vùng neo đầu kéo', 'Sàn dày 220mm thay vì 200mm', 'Thiếu tên phòng trên mặt bằng'], ans: 1, exp: 'Cắt trúng bó cáp PT đang căng hoặc vùng neo gây mất khả năng chịu lực và nguy hiểm chết người trên công trường.' },
                                qaqc: ['Thể hiện đủ quỹ đạo cáp Parabol, Live End & Dead End', 'Chạy Clash 3D giữa bó cáp PT và 100% ống đứng MEP', 'Đảm bảo khoảng hở kích thủy lực >= 1.2m tại đầu kéo'],
                                video: [
                                    { t: '1. Nguyên lý quỹ đạo cáp Parabol', d: 'Cao độ đỉnh gối cột & đáy giữa nhịp theo biểu đồ mô-men.' },
                                    { t: '2. Dựng Family đầu neo Live/Dead End', d: 'Bố trí thép xoắn gia cường vùng neo chống nứt cục bộ.' },
                                    { t: '3. Chạy Clash PT Tendons vs Ống MEP', d: 'Dịch chuyển lỗ mở MEP ra ngoài dải cáp trước khi đổ bê tông.' },
                                    { t: '4. Xuất bản vẽ định vị ghế kê cáp', d: 'Gắn cao độ ghế kê (Chair Height) theo bước 1.0m.' }
                                ],
                                yt: [{ t: 'Revit Post Tensioned Slab Tendons Modeling', q: 'Revit post tensioned slab PT tendons modeling MEP coordination' }],
                                inputs: [
                                    { name: 'starter_pt_slab_4_7.txt', type: 'Khung bài làm', content: '# TODO: Trinh bay quy dao cap PT Parabol, Live/Dead End va quy tac tranh cat cap khi khoan lo MEP\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Mô tả quỹ đạo cáp `PT` (`Parabol`, đầu kéo `Live End` / đầu chết `Dead End`).', 'Nêu quy tắc chạy `Clash` / `CBWD` tránh cắt cáp khi bố trí lỗ mở `MEP`.'],
                                starter: `# Quy trình mô hình & phối hợp Sàn phẳng cáp DƯL (PT Slab):\n`,
                                buggy: `Ve san phang tron roi cho MEP tu khoan lo sau khi cang cap.`,
                                perfect: `1. Dung quy dao cap PT Parabol (cao tai goi cot, thap giua nhip) cung dau keo Live End (chua 1.2m kich) va dau chet Dead End.\n2. Chay Clash Detection va lap ban ve CBWD dam bao 100% lo mo MEP cach bo cap PT toi thieu 150mm, tuyet doi khong cat cap.`,
                                rubric: [
                                    { l: 'Quỹ đạo PT Parabol + Live/Dead End', w: 50, fn: c => /(PT|Parabol)/i.test(c) && /(Live\s*End|Dead\s*End|đầu kéo|dau keo)/i.test(c), h: 'Nêu quỹ đạo Parabol và đầu neo Live End / Dead End' },
                                    { l: 'Phối hợp Clash / CBWD tránh cắt cáp MEP', w: 50, fn: c => /(Clash|CBWD)/i.test(c) && /MEP/i.test(c), h: 'Chạy Clash/CBWD đảm bảo lỗ mở MEP không cắt cáp PT' }
                                ]
                            },
                            {
                                id: '4.8', title: 'Dầm Chuyển & Sàn Chuyển (Transfer Girder) — Thép D32–D40 & Bê tông Khối lớn',
                                subtitle: 'Xử lý bài toán nút thép dày đặc nhất tòa nhà cao tầng: thép nhiều lớp, Coupler so le 50% và ống làm mát/kiểm soát nhiệt.',
                                manual: 'Vẽ mặt cắt 2D dầm chuyển cao 2.4m dẫn tới thực tế thi công thép cột tầng trên đâm thẳng vào 4 lớp thép chủ D32 dầm chuyển không luồn được.',
                                pro: 'Dựng 100% cốt thép 3D LOD 400 (D32–D40), kiểm tra khe hở đầm dùi, bố trí Coupler so le 50% và tách đợt đổ kiểm soát nhiệt thủy hóa.',
                                svg: 'transfer_girder', svgCap: 'Dầm Chuyển (Transfer Girder) — Thép D32–D40, Coupler & Nhiệt Thủy Hóa',
                                theory: `<p><strong>Dầm chuyển / Sàn chuyển (Transfer Girder / Slab)</strong> (thường cao 1.8–2.8m, mác C50) đỡ toàn bộ hệ cột vách căn hộ phía trên chuyển xuống hệ cột thưa tầng khối đế. Đây là vị trí bắt buộc dựng <strong>Rebar LOD 400</strong> để: (1) Xử lý xung đột thép chờ cột tầng trên với nhiều lớp thép chủ D32–D40; (2) Bố trí <strong>Coupler so le 50%</strong> tránh nút nối tập trung; (3) Chừa khe hở tối thiểu giữa các lớp thép cho vòi đầm dùi bê tông và kiểm soát nhiệt độ tâm khối bê tông lớn.</p>`,
                                pitfall: 'Không bao giờ đặt toàn bộ mối nối Coupler trên cùng một mặt cắt giữa nhịp dầm chuyển — bắt buộc tách so le tối đa 50% và kiểm tra khoảng hở lọt đá dăm + đầm dùi.',
                                snippetTitle: 'transfer_girder_lod400_checklist.txt',
                                snippet: `CHECKLIST DẦM CHUYỂN LOD 400 (THÁP VNC-TW01):\n- Bê tông: C50 (kiểm soát nhiệt thủy hóa < 70°C, chênh lệch tâm-mặt < 20°C)\n- Thép chủ nhiều lớp D32-D40: Dùng thép kê lớp (Spacer Bar >= D25)\n- Nối Coupler: So le <= 50% mỗi mặt cắt, khoảng so le >= 700mm\n- Check Clash 3D: Thép chờ cột trên vs Thép chủ dầm chuyển + Ống đầm dùi`,
                                quiz: { q: 'Mục đích quan trọng nhất của việc dựng cốt thép 3D LOD 400 cho Dầm chuyển (Transfer Girder) trước khi thi công là gì?', opts: ['Để tô màu cho đẹp', 'Kiểm tra xung đột thép chờ cột trên với nhiều lớp thép chủ D32–D40, vị trí Coupler và khe hở đầm dùi', 'Để giảm chiều cao dầm', 'Để bỏ qua bản vẽ Shop Drawing'], ans: 1, exp: 'Dầm chuyển có mật độ thép cực dày; kiểm tra 3D LOD 400 giúp tránh tắc thép, không luồn được thép cột trên và không đầm được bê tông.' },
                                qaqc: ['Kiểm tra xung đột 3D giữa thép cột trên và thép chủ dầm chuyển', 'Bố trí nối Coupler so le <= 50% trên mọi mặt cắt', 'Đảm bảo khe hở lớp thép cho đầm dùi và kế hoạch kiểm soát nhiệt'],
                                video: [
                                    { t: '1. Đặc thù tải trọng Dầm/Sàn chuyển', d: 'Chuyển hệ lưới cột căn hộ sang cột khối đế thương mại.' },
                                    { t: '2. Dựng thép chủ nhiều lớp D32–D40', d: 'Bố trí thép kê lớp và khoảng hở vòi đầm dùi.' },
                                    { t: '3. Đặt Coupler so le 50% & Check Clash', d: 'Soi vùng giao thép chờ cột trên với lớp thép trên cùng.' },
                                    { t: '4. Kiểm soát bê tông khối lớn', d: 'Phân đợt đổ WBS và kiểm soát chênh lệch nhiệt thủy hóa.' }
                                ],
                                yt: [{ t: 'Revit Transfer Girder Rebar LOD 400', q: 'Revit transfer beam girder rebar modeling LOD 400 clash' }],
                                inputs: [
                                    { name: 'starter_transfer_4_8.txt', type: 'Khung bài làm', content: '# TODO: Trinh bay quy trinh LOD 400 Dam chuyen (Transfer Girder): Clash thep cot tren, Coupler so le 50% & nhiet thuy hoa\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Nêu kiểm tra xung đột `LOD 400` giữa thép chờ cột trên với thép chủ `D32–D40` của dầm chuyển.', 'Nêu quy tắc nối `Coupler` so le `50%` và kiểm soát nhiệt bê tông khối lớn (`nhiệt thủy hóa`).'],
                                starter: `# Quy trình triển khai Dầm chuyển (Transfer Girder) LOD 400:\n`,
                                buggy: `Noi chong tat ca thep D32 tai cung 1 mat cat giua nhip dam chuyen.`,
                                perfect: `1. Dung thep 3D LOD 400 kiem tra xung dot giua thep cho cot tren va nhieu lop thep chu D32-D40 dam chuyen, chua khe ho dam dui.\n2. Bo tri noi Coupler so le toi da 50% va kiem soat nhiet thuy hoa be tong khoi lon theo dot do WBS.`,
                                rubric: [
                                    { l: 'LOD 400 Clash thép cột trên & thép chủ D32–D40', w: 50, fn: c => /LOD\s*400/i.test(c) && /(D32|D40|thép chủ|thep chu)/i.test(c), h: 'Nêu dựng LOD 400 kiểm tra xung đột thép cột trên và thép chủ D32–D40' },
                                    { l: 'Coupler so le 50% & Kiểm soát nhiệt khối lớn', w: 50, fn: c => /Coupler/i.test(c) && /50%/i.test(c) && /(nhiệt|nhiet|khối lớn|khoi lon)/i.test(c), h: 'Nêu Coupler so le 50% và kiểm soát nhiệt thủy hóa bê tông khối lớn' }
                                ]
                            },
                            {
                                id: '4.9', title: 'Tường Vây (Diaphragm Wall), Cọc Barrett & Hệ Chống Tầng Hầm Sâu (Top-Down)',
                                subtitle: 'Mô hình hóa từng Panel tường vây, khớp nối Waterstop, Kingpost, hệ Shoring H-Beam và mô phỏng 4D đào hầm.',
                                manual: 'Vẽ tường vây thành 1 khối tường liền mạch nên không bóc được từng tấm Panel (đợt đổ) và bỏ sót xung đột hệ chống thép H-beam với cột vĩnh cửu.',
                                pro: 'Tách chuẩn từng Panel tường vây (Primary/Secondary), dựng Kingpost & hệ Shoring H-beam/Top-Down gắn mã WBS mô phỏng 4D từng đợt đào đất.',
                                svg: 'dwall_topdown', svgCap: 'Tường Vây (D-Wall), Cọc Barrett, Kingpost & Hệ Chống Tầng Hầm Sâu',
                                theory: `<p>Với tầng hầm sâu 2–4 tầng (như Tháp VNC-TW01), <strong>Tường vây (Diaphragm Wall)</strong> phải được chia thành từng <strong>Panel độc lập</strong> (dài 4.5–6.0m/tấm, phân biệt Primary Panel và Secondary Panel có băng cản nước Waterstop) để bóc đúng khối lượng bê tông/lồng thép từng đợt đổ. Kết hợp mô hình <strong>Cọc Barrett</strong>, <strong>Kingpost thép hình H400</strong> và <strong>hệ chống Shoring (hoặc sàn Top-Down)</strong> giúp kiểm tra va chạm cột tạm với kết cấu vĩnh cửu và chạy tiến độ 4D đào đất cực kỳ trực quan.</p>`,
                                pitfall: 'Sai lầm phổ biến là dựng Tường vây bằng 1 đoạn Wall kéo dài 100m — không thể gắn mã WBS đợt đổ theo từng Panel, không thống kê được lồng thép từng tấm và sai số khối lượng cừ/khớp nối.',
                                snippetTitle: 'dwall_barrett_topdown_wbs.txt',
                                snippet: `CẤU TRÚC MÔ HÌNH TẦNG HẦM SÂU (D-WALL + TOP-DOWN):\n1. Tường vây: Tách từng Panel (P01..P40) gồm Primary & Secondary + Waterstop.\n2. Cọc Barrett & Kingpost H400: Kiểm tra tọa độ & va chạm với dầm/lỗ mở sàn hầm.\n3. Trình tự 4D WBS: Thi công D-Wall/Barrett -> Đào đợt 1 -> Đổ sàn B1 (Top-Down) -> Đào đợt 2 -> Đổ bản đáy Mat Foundation.`,
                                quiz: { q: 'Tại sao khi mô hình hóa Tường vây (Diaphragm Wall) trong Revit phải tách thành từng Panel riêng lẻ thay vì vẽ 1 bức tường liên tục?', opts: ['Để cho file nặng hơn', 'Để quản lý đúng trình tự thi công Primary/Secondary, gắn WBS đợt đổ và xuất lồng thép từng tấm Panel chính xác', 'Vì Revit không vẽ được tường dài quá 10m', 'Để giảm chiều dày tường'], ans: 1, exp: 'Tường vây thi công bằng gầu ngoạm theo từng tấm Panel độc lập (Primary/Secondary); tách Panel mới bóc đúng bê tông, lồng thép và chạy 4D được.' },
                                qaqc: ['Tách đủ từng Panel tường vây (Primary/Secondary) có mã WBS', 'Kiểm tra xung đột Kingpost/Shoring với dầm sàn vĩnh cửu', 'Khớp trình tự đào đất – chống vách 4D với biện pháp thi công'],
                                video: [
                                    { t: '1. Phân chia Panel Tường vây', d: 'Tách Primary/Secondary Panel dài 4.5–6m và khớp nối Waterstop.' },
                                    { t: '2. Dựng Cọc Barrett & Kingpost H400', d: 'Định vị chính xác tọa độ tâm cột chống tạm.' },
                                    { t: '3. Phối hợp Hệ Shoring / Top-Down', d: 'Kiểm tra va chạm thanh chống H-Beam với kết cấu vĩnh cửu.' },
                                    { t: '4. Gắn mã WBS chạy 4D đào hầm', d: 'Mô phỏng từng đợt đào đất từ mặt đất xuống bản đáy.' }
                                ],
                                yt: [{ t: 'Revit Diaphragm Wall Kingpost Top Down', q: 'Revit diaphragm wall barrett pile kingpost top down basement BIM' }],
                                inputs: [
                                    { name: 'starter_dwall_4_9.txt', type: 'Khung bài làm', content: '# TODO: Giai thich tai sao tach Panel Tuong vay (Primary/Secondary), vai tro Kingpost/Shoring va trinh tu 4D Top-Down\n', mime: 'text/plain', bom: false }
                                ],
                                reqs: ['Giải thích lý do tách từng `Panel` tường vây (`Primary`/`Secondary` + `WBS`).', 'Nêu cách kiểm soát va chạm `Kingpost` / `Shoring` và trình tự thi công `4D` (`Top-Down`).'],
                                starter: `# Quy trình mô hình Tường vây (D-Wall), Cọc Barrett & Tầng hầm sâu:\n`,
                                buggy: `Ve tuong vay thanh 1 buc tuong lien mach dai 120m va khong can dung Kingpost.`,
                                perfect: `1. Tach tung Panel tuong vay (Primary/Secondary) de gan ma WBS dot do va boc dung long thep tung tam.\n2. Dung Coc Barrett, Kingpost va he Shoring kiem tra va cham voi dam san vinh cuu, ket hop mo phong 4D trinh tu dao dat Top-Down.`,
                                rubric: [
                                    { l: 'Tách Panel Tường vây (Primary/Secondary + WBS)', w: 50, fn: c => /Panel/i.test(c) && /(Primary|Secondary|WBS)/i.test(c), h: 'Tách từng Panel Primary/Secondary gắn mã WBS đợt đổ' },
                                    { l: 'Kingpost / Shoring & Trình tự 4D Top-Down', w: 50, fn: c => /(Kingpost|Shoring|Barrett)/i.test(c) && /(4D|Top-Down)/i.test(c), h: 'Nêu kiểm soát Kingpost/Shoring và trình tự 4D Top-Down' }
                                ]
                            }
                        ]
                    }
                ]
            }
        ];

        // ---------------------------------------------------------------------
        // 5. TRẠNG THÁI TOÀN CỤC & KHỞI TẠO
