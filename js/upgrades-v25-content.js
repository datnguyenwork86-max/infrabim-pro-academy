// InfraBIM Pro Academy v2.5 — Technical/API/Formula/Schema Fixes, 12 Deepened Lessons,
// Overlap Removal & Per-Lesson Shortcut Cheatsheets (Step 2)
(function applyV25ContentUpgrades() {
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

    function patch(courseId, lessonId, fn) {
        const l = findLesson(courseId, lessonId);
        if (l) fn(l);
    }

    // =========================================================================
    // 1. K1 (pyRevit) — Fix API bugs (1.1, 1.2, 1.6, 1.7, 1.8) + Deepen 1.9–1.12
    // =========================================================================
    patch('pyrevit', '1.1', l => {
        l.snippet = `from pyrevit import revit, DB
doc = revit.doc
# Revit 2022–2027 chuẩn hóa đơn vị bằng UnitUtils (không chia tay 0.3048)
def m2ft(val_m):
    return DB.UnitUtils.ConvertToInternalUnits(float(val_m), DB.UnitTypeId.Meters)

# QUY ƯỚC VN-2000 <-> REVIT:
# VN-2000: Y = Đông (East), X = Bắc (North)  |  Revit: +X = East, +Y = North
east_y_m, north_x_m, elev_z_m = 605926.814, 1223541.340, -2.500
shared_pt = DB.XYZ(m2ft(east_y_m), m2ft(north_x_m), m2ft(elev_z_m))

# GetTotalTransform() ánh xạ Shared (VN-2000) -> Internal Origin
tf = doc.ActiveProjectLocation.GetTotalTransform()
internal_pt = tf.OfPoint(shared_pt)          # Đặt vào Revit: Shared -> Internal
back_to_vn2000 = tf.Inverse.OfPoint(internal_pt)  # Xuất tọa độ: Internal -> Shared
print("Internal XYZ (ft):", internal_pt)`;
    });

    patch('pyrevit', '1.2', l => {
        l.snippet = `import csv, io, math
from pyrevit import revit, DB

doc = revit.doc
tf = doc.ActiveProjectLocation.GetTotalTransform()
def m2ft(v): return DB.UnitUtils.ConvertToInternalUnits(float(v), DB.UnitTypeId.Meters)

with io.open("input_toado_coc_HoVoi_28.csv", "r", encoding="utf-8-sig") as f:
    rows = list(csv.DictReader(f))

with revit.Transaction("Dat 28 coc Cau Ho Voi tu CSV"):
    if not sym.IsActive:
        sym.Activate()  # Bắt buộc kích hoạt FamilySymbol trước khi đặt
    for row in rows:
        # Cột chuẩn: Pile_ID, East_Y_VN2000, North_X_VN2000, Cutoff_Z_m, Length_m
        shared_pt = DB.XYZ(m2ft(row['East_Y_VN2000']), m2ft(row['North_X_VN2000']), m2ft(row['Cutoff_Z_m']))
        pt = tf.OfPoint(shared_pt)  # Shared VN-2000 -> Internal Origin
        inst = doc.Create.NewFamilyInstance(pt, sym, lvl, DB.Structure.StructuralType.Footing)
        inst.LookupParameter("Mark").Set(row['Pile_ID'])
        p_len = inst.LookupParameter("Pile_Length")
        if p_len and not p_len.IsReadOnly:
            p_len.Set(m2ft(row['Length_m']))`;
    });

    patch('pyrevit', '1.6', l => {
        l.snippet = `import clr
from System.Collections.Generic import List, IList
from pyrevit import revit, DB

# Lưu ý tương thích Engine trong pyRevit:
# - IronPython 2.7 (mặc định): dùng clr.Reference[...] & elem.get_Geometry(opt)
# - CPython 3 (#! python3 — Revit 2025–2027 .NET 8): out-param trả về tuple & elem.Geometry[opt]
doc = revit.doc
with revit.Transaction("FreeForm Rebar & Solid Clash Check"):
    sets = List[IList[DB.Curve]]()
    for c in curves:
        sets.Add(List[DB.Curve]([c]))
    err = clr.Reference[DB.Structure.RebarFreeFormValidationResult]()
    rebar = DB.Structure.Rebar.CreateFreeForm(doc, bar_type, host, sets, err)

    # Kiểm tra va chạm Solid Boolean giữa ống gen PT (solid_pt) và thanh thép (solid_bar)
    inter = DB.BooleanOperationsUtils.ExecuteBooleanOperation(
        solid_pt, solid_bar, DB.BooleanOperationsType.Intersect
    )
    if inter and inter.Volume > 1e-6:
        print("CANH BAO CLASH PT-REBAR! The tich chong lan (ft3):", inter.Volume)`;
    });

    patch('pyrevit', '1.7', l => {
        l.snippet = `from pyrevit import revit, DB
doc = revit.doc
# BẮT BUỘC chiếu phẳng dir xuống XY (Z=0) để BasisX vuông góc tuyệt đối với BasisY (Z)
bx = DB.XYZ(dir_vec.X, dir_vec.Y, 0.0).Normalize()
by = DB.XYZ.BasisZ
bz = bx.CrossProduct(by)  # Hướng nhìn của ViewSection đi theo -BasisZ!

t = DB.Transform.Identity
t.Origin = center_pt
t.BasisX = bx; t.BasisY = by; t.BasisZ = bz

bbox = DB.BoundingBoxXYZ()
bbox.Transform = t
# Hướng nhìn -BasisZ => vùng nhìn thấy nằm từ Z = -depth (xa) đến Z = 0 (mặt phẳng cắt)
bbox.Min = DB.XYZ(-w / 2.0, -h_bot, -depth)
bbox.Max = DB.XYZ( w / 2.0,  h_top,  0.0)
with revit.Transaction("Tao Mat Cat Tru Xien"):
    sec = DB.ViewSection.CreateSection(doc, sec_type_id, bbox)
    sec.Name = "MC_TRU_T1_SKEW28"`;
    });

    patch('pyrevit', '1.8', l => {
        l.snippet = `from pyrevit import revit, DB, forms, script

class WarningSwallower(DB.IFailuresPreprocessor):
    def PreprocessFailures(self, fa):
        for f in fa.GetFailureMessages():
            if f.GetSeverity() == DB.FailureSeverity.Warning:
                fa.DeleteWarning(f)
        return DB.FailureProcessingResult.Continue

class BridgeUI(forms.WPFWindow):
    def __init__(self):
        # Dùng script.get_bundle_file() để luôn tìm đúng đường dẫn ui.xaml trong .pushbutton
        forms.WPFWindow.__init__(self, script.get_bundle_file("ui.xaml"))

    def btn_run_click(self, sender, args):
        t = DB.Transaction(revit.doc, "Auto Place & Swallow Warnings")
        t.Start()
        opts = t.GetFailureHandlingOptions()
        opts.SetFailuresPreprocessor(WarningSwallower())  # BẮT BUỘC gắn vào Transaction!
        t.SetFailureHandlingOptions(opts)
        # ... đặt cọc / thép tại đây ...
        t.Commit()
        self.Close()

BridgeUI().ShowDialog()`;
    });

    patch('pyrevit', '1.9', l => {
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Quy trình 5 bước Tự động Xuất Hồ Sơ Bản Vẽ Hàng Loạt (Revit 2022–2027 API):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Tạo Sheet chuẩn khung tên TCVN:</strong> Gọi <code>DB.ViewSheet.Create(doc, titleblock_type_id)</code>, gán đồng bộ <code>SheetNumber</code>, <code>Name</code> và các tham số khung tên (<code>Drawn By</code>, <code>Checked By</code>, <code>Issue Date</code>) từ file danh mục bản vẽ CSV (MIDP).</li>
                <li><strong>Kiểm tra trước khi thả Viewport:</strong> Luôn kiểm tra <code>if DB.Viewport.CanAddViewToSheet(doc, sheet.Id, view.Id):</code> để tránh lỗi ngoại lệ khi View đã được đặt trên Sheet khác, sau đó định tâm Viewport theo <code>sheet.Outline</code> (tọa độ Giấy tính bằng Feet).</li>
                <li><strong>Dùng Overload <code>IndependentTag.Create</code> chuẩn mới (Revit 2022–2027):</strong> Thay vì dùng overload cũ <code>TagMode.TM_ADDBY_CATEGORY</code> (đã đánh dấu Deprecated), gọi trực tiếp <code>DB.IndependentTag.Create(doc, tag_symbol_id, view.Id, DB.Reference(el), False, DB.TagOrientation.Horizontal, pt)</code> để chỉ định chính xác loại Tag Cọc/Dầm/Thép mong muốn!</li>
                <li><strong>Xuất PDF &amp; DWG không cần máy in ảo:</strong> Từ Revit 2022+, dùng <code>doc.Export(out_dir, sheet_ids, pdf_opts)</code> với <code>DB.PDFExportOptions()</code> (cài đặt <code>Combine = True</code>, <code>FileName</code>, <code>ColorDepth = Color</code>, <code>HideCropBoundaries = True</code>) và <code>DB.DWGExportOptions.GetPredefinedOptions(doc, "TCVN_Bridge_DWG")</code> (đảm bảo <code>SharedCoords = True</code>!).</li>
                <li><strong>Báo cáo nhật ký xuất hồ sơ:</strong> In bảng tổng kết Markdown qua <code>script.get_output().print_table(...)</code> liệt kê số Sheet thành công, dung lượng file PDF và cảnh báo nếu còn View nào bị trống Tag.</li>
            </ol>
        </div>`;
        l.snippet = `from System.Collections.Generic import List
from pyrevit import revit, DB

doc = revit.doc
with revit.Transaction("Auto Sheet, Viewport & Modern Tag"):
    sheet = DB.ViewSheet.Create(doc, tb_id)
    sheet.SheetNumber = "BR01-S-101"
    sheet.Name = "MAT BANG COC MO M1 - CAU HO VOI"
    if DB.Viewport.CanAddViewToSheet(doc, sheet.Id, view.Id):
        DB.Viewport.Create(doc, sheet.Id, view.Id, DB.XYZ(1.35, 0.95, 0.0))
    # Overload chuẩn Revit 2022–2027 (chỉ định rõ tag_symbol_id):
    DB.IndependentTag.Create(
        doc, tag_symbol_id, view.Id, DB.Reference(pile_elem),
        False, DB.TagOrientation.Horizontal, tag_head_pt
    )

# Xuất PDF gốc Revit 2022–2027 (ngoài Transaction):
pdf_opts = DB.PDFExportOptions()
pdf_opts.FileName = "HTC-BCM-BR01-S-101"
pdf_opts.Combine = True
pdf_opts.HideCropBoundaries = True
ids = List[DB.ElementId]([sheet.Id])
doc.Export(r"C:\\InfraBIM\\Output_PDF", ids, pdf_opts)`;
    });

    patch('pyrevit', '1.10', l => {
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Kỹ thuật Đồng Bộ 2 Chiều Revit ↔ Excel/CSV An Toàn trên Revit 2024–2027 (64-bit ElementId):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Cạm bẫy Breaking Change từ Revit 2024–2027 (<code>ElementId.Value</code> = <code>Int64</code>):</strong> Kể từ Revit 2024, thuộc tính <code>el.Id.IntegerValue</code> và hàm khởi tạo <code>DB.ElementId(int)</code> đã bị loại bỏ/Deprecated do chuyển sang 64-bit. Bắt buộc dùng <code>System.Int64</code> (<code>DB.ElementId(Int64(val))</code>) hoặc tốt nhất là dùng <strong><code>el.UniqueId</code></strong> (chuỗi GUID bất biến không phụ thuộc Worksharing Sync)!</li>
                <li><strong>Chiều 1 — Xuất dữ liệu Revit → CSV UTF-8 BOM:</strong> Quét <code>FilteredElementCollector</code> lấy <code>UniqueId</code>, <code>ElementId</code>, <code>Category</code>, <code>Mark</code>, <code>HTC_WBS_PourSeq</code>, <code>HTC_Uniclass_Ss</code>, <code>Volume_m3</code> rồi ghi với <code>encoding="utf-8-sig"</code> để mở trực tiếp trên Excel Windows không bao giờ vỡ font tiếng Việt.</li>
                <li><strong>Chiều 2 — Nhập ngược CSV → Revit (Idempotent Sync):</strong> Tra đối tượng bằng <code>doc.GetElement(row["UniqueId"])</code> (có fallback sang <code>Int64 ElementId</code>), kiểm tra <code>if p and not p.IsReadOnly</code> và chỉ ghi khi giá trị thực sự thay đổi (<code>p.AsString() != new_val</code>) để tránh sinh hàng nghìn thay đổi rác trong Worksharing Central!</li>
                <li><strong>Xử lý Type Parameter vs Instance Parameter:</strong> Nếu <code>el.LookupParameter(name)</code> trả về <code>None</code>, tra tiếp trên Type <code>doc.GetElement(el.GetTypeId()).LookupParameter(name)</code> và cảnh báo người dùng trước khi sửa hàng loạt.</li>
            </ol>
        </div>`;
        l.snippet = `import csv, io
from System import Int64
from pyrevit import revit, DB

doc = revit.doc
# 1. CHIỀU XUẤT (Revit -> CSV UTF-8 BOM mở Excel không lỗi font tiếng Việt)
with io.open("HTC_WBS_Sync.csv", "w", encoding="utf-8-sig", newline="") as f:
    w = csv.writer(f)
    w.writerow(["UniqueId", "ElementId", "Mark", "HTC_WBS_PourSeq", "HTC_Uniclass_Ss"])
    for el in target_elements:
        wbs = el.LookupParameter("HTC_WBS_PourSeq")
        uni = el.LookupParameter("HTC_Uniclass_Ss")
        eid = el.Id.Value if hasattr(el.Id, "Value") else el.Id.IntegerValue
        w.writerow([el.UniqueId, eid, el.LookupParameter("Mark").AsString() or "",
                    wbs.AsString() if wbs else "", uni.AsString() if uni else ""])

# 2. CHIỀU NHẬP NGƯỢC (CSV -> Revit, tương thích Revit 2024–2027 Int64 & UniqueId)
with io.open("HTC_WBS_Sync.csv", "r", encoding="utf-8-sig") as f:
    rows = list(csv.DictReader(f))

with revit.Transaction("Sync WBS & Uniclass from CSV"):
    for r in rows:
        el = doc.GetElement(r["UniqueId"]) or doc.GetElement(DB.ElementId(Int64(int(r["ElementId"]))))
        if not el: continue
        for pname in ("HTC_WBS_PourSeq", "HTC_Uniclass_Ss"):
            p = el.LookupParameter(pname)
            if p and not p.IsReadOnly and p.AsString() != r[pname]:
                p.Set(r[pname])`;
    });

    patch('pyrevit', '1.11', l => {
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Kiến Trúc Hệ Thống Guardrail QA/QC Bằng pyRevit Event Hooks:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Cơ chế thư mục <code>hooks/</code> của pyRevit:</strong> Đặt các file Python đúng tên sự kiện trong thư mục <code>YourExt.extension/hooks/</code> — pyRevit tự động đăng ký với Revit API mà không cần viết C# <code>IExternalApplication</code>!</li>
                <li><strong>3 Hook quyền lực nhất của BIM Manager:</strong>
                    <ul class="list-disc pl-4 mt-1 space-y-0.5">
                        <li><code>command-before-exec[ID_FILE_IMPORT].py</code>: Chặn đứng lệnh <em>Import CAD</em> (<code>EXEC_PARAMS.event_args.Cancel = True</code>) và nhắc kỹ sư dùng <em>Link CAD</em>.</li>
                        <li><code>doc-saving.py</code>: Chạy ngay trước khi lưu file — đếm số <code>Warnings</code>, số <code>ImportInstance</code> (CAD nhúng), tỷ lệ cấu kiện trống mã <code>HTC_WBS_PourSeq</code> để cảnh báo tức thì (hoặc chặn lưu nếu vi phạm nghiêm trọng).</li>
                        <li><code>doc-synced.py</code>: Chạy ngay sau khi Sync to Central — âm thầm ghi 1 dòng KPI sức khỏe mô hình (User, File, MB, Warnings, Timestamp) vào file <code>ModelHealth_Log.csv</code> trên ổ mạng/ACC để đẩy lên Power BI Dashboard!</li>
                    </ul>
                </li>
                <li><strong>QUY TẮC SỐNG CÒN (Read-Only Event):</strong> Trong các sự kiện <code>doc-saving</code>, <code>doc-synced</code>, <code>doc-opened</code>, tài liệu Revit đang ở trạng thái <strong>chỉ đọc (Read-Only)</strong>. Tuyệt đối <strong>KHÔNG mở <code>Transaction</code></strong> để sửa mô hình bên trong Event Hook, nếu không Revit sẽ ném lỗi <code>InvalidOperationException: Starting a transaction from an external application running outside of API context</code>!</li>
            </ol>
        </div>`;
        l.snippet = `# --- FILE 1: hooks/command-before-exec[ID_FILE_IMPORT].py ---
from pyrevit import EXEC_PARAMS, forms
forms.alert("QUY DINH BIM: Cam dung Import CAD! Hay dung Link CAD.", title="InfraBIM Guardrail")
EXEC_PARAMS.event_args.Cancel = True

# --- FILE 2: hooks/doc-saving.py (CHI DOC - KHONG MO TRANSACTION!) ---
from pyrevit import EXEC_PARAMS, DB, forms
doc = EXEC_PARAMS.event_args.Document
cad_imports = [x for x in DB.FilteredElementCollector(doc).OfClass(DB.ImportInstance) if not x.IsLinked]
warn_cnt = len(doc.GetWarnings())
if cad_imports or warn_cnt > 250:
    forms.alert("CANH BAO QA/QC TRUOC KHI LUU:\\n- Imported CAD: {}\\n- Warnings: {} (Nguong <=250)".format(
        len(cad_imports), warn_cnt), title="InfraBIM Health Check")

# --- FILE 3: hooks/doc-synced.py (Ghi log KPI tu dong ra CSV) ---
import csv, io, datetime, getpass
from pyrevit import EXEC_PARAMS
doc = EXEC_PARAMS.event_args.Document
with io.open(r"\\\\BIM-SERVER\\Logs\\ModelHealth_Log.csv", "a", encoding="utf-8-sig", newline="") as f:
    csv.writer(f).writerow([datetime.datetime.now().isoformat(), getpass.getuser(), doc.Title, len(doc.GetWarnings())])`;
    });

    patch('pyrevit', '1.12', l => {
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2 text-xs">
            <div class="font-extrabold text-indigo-900">Đóng Gói Extension Doanh Nghiệp, Quản Trị Git &amp; Tương Thích Revit 2024–2027 (.NET 8):</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Cây thư mục chuẩn <code>.extension</code>:</strong> <code>InfraBIM.extension/ → InfraBIM.tab/ → 01_Bridge.panel/ → PlacePiles.pushbutton/</code> chứa đủ 4 file: <code>script.py</code>, <code>bundle.yaml</code> (khai báo title, tooltip, author, min_revit_ver), <code>icon.png</code> (96×96 px nền trong suốt) và <code>ui.xaml</code>.</li>
                <li><strong>Thư viện dùng chung <code>lib/</code>:</strong> Mọi hàm dùng lại (quy đổi VN-2000, đọc CSV UTF-8 BOM, lọc Category cầu) đặt vào <code>InfraBIM.extension/lib/infrabim_core.py</code> — mọi nút bấm trong Extension đều <code>import infrabim_core</code> mà không phải copy-paste code!</li>
                <li><strong>Triển khai 1 lệnh cho 50 kỹ sư qua Git &amp; pyRevit CLI:</strong> Chạy <code>pyrevit extend ui InfraBIM &lt;git_url&gt;</code>; mỗi sáng khi mở Revit, pyRevit tự động <code>git pull</code> phiên bản mới nhất từ nhánh <code>main</code> (khóa quyền đẩy code bằng Pull Request + Semantic Versioning <code>v2.5.0</code>).</li>
            </ol>
            <table class="eng-table mt-2">
                <thead><tr><th>Tiêu chí</th><th>IronPython 2.7 (Mặc định pyRevit)</th><th>CPython 3 (<code>#! python3</code> — Revit 2025–2027 .NET 8)</th></tr></thead>
                <tbody>
                    <tr><td>Hệ sinh thái thư viện</td><td>Chạy ổn định WPF XAML, tốc độ nạp nhanh</td><td>Dùng được <code>pandas, numpy, openpyxl, requests</code></td></tr>
                    <tr><td><code>ElementId</code> 64-bit</td><td>Dùng <code>el.Id.Value</code> (Revit 2024+)</td><td>Dùng <code>System.Int64</code> &amp; <code>el.Id.Value</code></td></tr>
                    <tr><td>Tham số <code>out</code> (Revit API)</td><td><code>clr.Reference[T]()</code></td><td>Trả về tuple <code>res, out_val = Method(..., None)</code></td></tr>
                    <tr><td>Truy cập Geometry</td><td><code>elem.get_Geometry(opt)</code></td><td><code>elem.Geometry[opt]</code></td></tr>
                </tbody>
            </table>
        </div>`;
        l.snippet = `# --- bundle.yaml (Chuẩn YAML: dùng \\n trong ngoặc kép để xuống dòng trên Ribbon) ---
title: "Đặt Cọc\\nVN-2000"
tooltip: "Đặt tự động 28 cọc D1000 Cầu Hố Voi từ CSV tọa độ VN-2000."
author: "InfraBIM Team"
min_revit_ver: 2022
max_revit_ver: 2027

# --- Lệnh CLI triển khai & tự động cập nhật cho toàn công ty ---
pyrevit extend ui InfraBIM https://git.company.vn/bim/infrabim.extension.git --branch=main
pyrevit configs auto_update enable
pyrevit extensions update InfraBIM`;
    });

    // =========================================================================
    // 2. K2 (Bridge) — Fix 2.2, 2.3B, 2.5, 2.6, 2.7, 2.8, 2.11, 2.12, 2.13, 2.14
    // =========================================================================
    patch('bridge', '2.2', l => {
        l.snippet = `Station_m,East_Y_VN2000_m,North_X_VN2000_m,Design_Z_m,Grade_Pct,Super_Left_Pct,Super_Right_Pct
0.000,605910.000,1223534.000,12.500,2.50,-2.00,-2.00
16.500,605926.150,1223537.380,12.912,2.50,2.00,-2.00
33.000,605942.300,1223540.760,13.325,2.50,4.00,-4.00
# Quy ước trục VN-2000 -> Revit: East (+X_Revit) = Y_VN2000 | North (+Y_Revit) = X_VN2000`;
    });

    patch('bridge', '2.3B', l => {
        l.snippet = `// CÔNG THỨC TÍNH CAO ĐỘ ĐỈNH ĐÁ KÊ GỐI TẠI DẦM THỨ i (ĐẦY ĐỦ BẢN THÉP VÁT SOLE PLATE):
Z_Road_i    = Z_Road_CL + (Offset_y_i * Superelevation_Pct / 100)
Z_Pedestal  = Z_Road_i - h_Asphalt - h_Deck - h_Haunch - H_Girder - t_SolePlate - H_Bearing - h_Grout
H_Pedestal  = Z_Pedestal - Z_PierCap_Top_At_i
// Lưu ý: Với cầu dốc dọc > 1%, t_SolePlate (20-35mm) bắt buộc có mặt đáy nằm ngang 0° để gối không trượt!
Check_Min_H = if(H_Pedestal < 150 mm, "CANH BAO: HA CAO DO XA MU!", "DAT CHUAN")`;
    });

    patch('bridge', '2.5', l => {
        l.snippet = `1. Template: Metric Rebar Shape.rft
2. Tham số kích thước: Nạp Shared Parameter chuẩn (A, B, C, D, R)
3. Đường kính uốn tối thiểu (Standard Bend Diameter):
   - TCVN 5574 / BS 8666: d <= 16mm -> 4*d (r=2*d) | d >= 20mm -> 7*d (r=3.5*d)
   - AASHTO LRFD (Cầu):   d <= 25mm -> 6*d (r=3*d) | d >= 28mm -> 8*d (r=4*d)
4. Công thức chiều dài khai triển CHUẨN BS 8666:2020 Shape 21 (Chữ U - 2 góc uốn 90°):
   Bar_Length = A + B + C - r - 2 * d
   # Ví dụ kiểm chứng D32 (A=1200, B=8400, C=1200, r=3.5*32=112mm):
   # Bar_Length = 1200 + 8400 + 1200 - 112 - 2*32 = 10,624 mm (khớp 100% bảng BBS!)`;
    });

    patch('bridge', '2.6', l => {
        l.snippet = `// 1. Template: Metric Structural Rebar Coupler.rft
// 2. Công thức tra bảng chuẩn (Dùng biến Built-in 'Bar Nominal Diameter 1' của Revit!):
Coupler_OD  = size_lookup(Lookup_Table, "Coupler_OD", 46 mm, Bar Nominal Diameter 1)
Coupler_Len = size_lookup(Lookup_Table, "Coupler_Len", 92 mm, Bar Nominal Diameter 1)

// 3. Phân loại Type chuẩn dự án:
- Type A: Standard Coupler (Nối 2 thanh cùng D20-D40)
- Type B: Position Coupler (Nối thanh cố định không xoay được)
- Type C: Transition Coupler (Nối chuyển tiếp vd D32 -> D25, tra thêm Bar Nominal Diameter 2)

// 4. Kiểm soát BBS: Gắn End Treatment (Parallel Thread, Gap=4mm -> trừ 2mm/đầu) + Coupler Schedule`;
    });

    patch('bridge', '2.7', l => {
        l.snippet = `1. Template: Metric Generic Model Adaptive.rft (đổi Category -> Bridge Framing)
2. Đặt 2 điểm -> Make Adaptive (Point 1, Point 2) -> Nối bằng Reference Line (3D Snapping)
3. Đặt Hosted Point trên Reference Line -> Đổi thuộc tính Orientation = Global (XYZ) để đầu dầm luôn thẳng đứng theo trọng lực khi cầu có dốc dọc!
4. Gán Nested Profile I33 (33m, H=1650mm) + tham biến Skew_Angle (góc xiên mố/trụ) -> Create Solid Form`;
    });

    patch('bridge', '2.8', l => {
        if (Array.isArray(l.rubric) && l.rubric.length > 0) {
            l.rubric[0] = {
                l: 'Công thức Parabol chuẩn Revit (dùng ^2, KHÔNG dùng **2 của Python)',
                w: 50,
                fn: c => /\^2/.test(c) && !/\*\*2/.test(c) && /(H_Mid|H_mid)/.test(c) && /(H_Pier|H_pier)/.test(c),
                h: 'Trong Revit Family Formula phải dùng dấu mũ ^2 (ví dụ: (x / L_Half)^2), KHÔNG dùng **2 của Python!'
            };
        }
    });

    patch('bridge', '2.11', l => {
        l.snippet = `// QUY TẮC QUẢN TRỊ 4 LOẠI PARAMETER & VÒNG ĐỜI GUID (HTC-CAUHOVOI):
1. Nguồn duy nhất: HTC_SharedParameters.txt (Read-only trên CDE / ACC Parameter Service)
2. Chọn đúng 1 trong 4 loại Parameter:
   - Hình học nội bộ Family (L_Wing, H_Pier)    -> Family Parameter (không cần lên Tag/Schedule)
   - Cần Tag & Gộp BOQ đa file Link             -> Shared Parameter (khóa GUID duy nhất)
   - Lọc kiểm toán nội bộ 1 file (QAQC_Status)  -> Project Parameter
   - Khống chế khe hở khe co giãn 2 mố (40mm)   -> Global Parameter
3. Tên Shared Parameter thống nhất toàn hệ thống (Instance vs Type):
   - HTC_WBS_PourSeq, HTC_Uniclass_Ss, HTC_Concrete_Grade, Rebar Partition -> Instance Parameter
   - Bearing_Model, Coupler_Standard                                        -> Type Parameter`;
    });

    patch('bridge', '2.12', l => {
        l.snippet = `Element,HTC_Uniclass_Ss,HTC_WBS_PourSeq,HTC_Concrete_Grade
Cọc khoan nhồi M1,Ss_20_10_60,BR01-M1-PILE-01,C30
Bệ trụ T1,Ss_20_20,BR01-T1-FOOT-01,C30
Thân trụ T1,Ss_20_30,BR01-T1-PIER-L01,C35
Dầm I33 Nhịp 1,Ss_30_10_08,BR01-SP01-G01,C50
Bản mặt cầu Nhịp 1,Ss_30_12_10,BR01-SP01-DECK-P01,C35`;
    });

    patch('bridge', '2.13', l => {
        l.snippet = `// 1. Khối lượng thép (kg) trong Revit Rebar Schedule Calculated Value:
Weight_kg = (Total Bar Length / 1 m) * (0.006165 * (Bar Diameter / 1 mm)^2)

// 2. CẢNH BÁO KINH ĐIỂN VỀ MẬT ĐỘ CỐT THÉP (kg/m3 bê tông):
// KHÔNG chia trực tiếp Weight_kg / Volume trong Rebar Schedule vì 'Volume' là thể tích THÉP (~7850 kg/m3)!
// Cách làm CHUẨN:
//   - Cách A: Xuất 2 bảng (Concrete Schedule + Rebar Schedule) gom theo cùng mã HTC_WBS_PourSeq -> Chia trên Excel/Power BI
//   - Cách B: Dùng Dynamo/pyRevit đẩy thể tích Host bê tông vào Shared Parameter 'HTC_Host_Vol_m3' -> Weight_kg / HTC_Host_Vol_m3
// 3. Tổng hợp Coupler: Structural Rebar Coupler Schedule -> Group by Type & Bar Nominal Diameter 1 -> Count`;
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-1.5 text-xs">
            <div class="font-extrabold text-rose-900"><i class="fa-solid fa-triangle-exclamation mr-1"></i> Bẫy kinh điển khi tính Hàm lượng Thép (<code>Rebar_Ratio</code> kg/m³) trong Revit:</div>
            <p class="text-slate-700 leading-relaxed">Trong <strong>Structural Rebar Schedule</strong>, trường có sẵn <code>Volume</code> là <em>thể tích bản thân thanh thép</em>, KHÔNG phải thể tích khối bê tông chứa thép (Host). Nếu chia <code>Weight_kg / Volume</code> trực tiếp trong Revit, kết quả sẽ luôn xấp xỉ <code>7,850 kg/m³</code>! Chuẩn thực chiến là đối chiếu chéo 2 bảng (<code>Concrete Schedule</code> + <code>Rebar Schedule</code>) theo mã khóa chung <code>HTC_WBS_PourSeq</code> trên Excel/Power BI hoặc đẩy biến <code>HTC_Host_Vol_m3</code> từ Host sang Rebar bằng Dynamo/pyRevit.</p>
        </div>`;
    });

    patch('bridge', '2.14', l => {
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2 text-xs">
            <div class="font-extrabold text-teal-900">Quy trình 4 bước Dựng Địa Tầng Hố Khoan (Toposolid Revit 2024–2027) &amp; Hạ Tầng Phụ Trợ:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Dựng các lớp Địa tầng 3D từ bảng Hố khoan (BH1–BH4):</strong> Trên Revit 2024–2027, dùng <code>Massing &amp; Site → Toposolid → Create from Import (CSV Points)</code> cho từng lớp địa chất (Lớp 1: Đất đắp, Lớp 2: Sét dẻo mềm, Lớp 3: Cát pha chặt, Lớp 4: Đá phong hóa chịu lực) và gán độ trong suốt 40% trong View QA/QC để nhìn xuyên thấy 100% mũi cọc khoan nhồi!</li>
                <li><strong>Đối chiếu chiều sâu ngàm mũi cọc (Rock Socket ≥ 3D):</strong> Cắt mặt cắt dọc qua tim cầu, bật <code>Toposolid</code> + <code>Structural Foundations</code>, kiểm tra mũi cọc D1000 ngàm tối thiểu <code>3.0m</code> vào tầng chịu lực; nếu phát hiện cọc bị hụt ngàm tại vùng địa chất nghiêng, cập nhật ngay biến <code>Pile_Length</code>.</li>
                <li><strong>Dựng Profile 2D mặt cắt phụ trợ &amp; Hố ga tham biến:</strong> Tạo <code>Metric Profile.rft</code> cho Gờ chắn bánh, Bó vỉa, Rãnh chữ U để quét <code>Sweep</code> bám đường cong cầu; riêng <strong>Hố ga thoát nước (Manhole)</strong> bắt buộc đặt <code>Invert_Elev</code> và <code>Manhole_Depth</code> là <em>Instance Parameter</em> vì mỗi vị trí dọc tuyến có cao độ đáy cống khác nhau.</li>
                <li><strong>Kiểm tra giao cắt Cống tròn/Hào kỹ thuật với Cọc &amp; Mố:</strong> Đảm bảo cao độ đáy cống thoát nước D800–D1200 và hào cáp trung thế không đụng bản quá độ (Approach Slab) và tường cánh mố M1/M2.</li>
            </ol>
        </div>`;
    });

    // =========================================================================
    // 3. K3 (BIM Coordinator) — Unify 3.5 & 3.7 + Deepen 3.9–3.12 (zero overlap!)
    // =========================================================================
    patch('coord', '3.5', l => {
        if (l.snippet) {
            l.snippet = l.snippet.replace(/400\s*MB/g, '350 MB').replace(/300\s*Warnings|500\s*Warnings/g, '250 Warnings');
        }
    });

    patch('coord', '3.7', l => {
        l.pro = 'Họp ICE chuẩn 45 phút (giới hạn cứng tối đa 60 phút), chỉ mở các nhóm Clash P1/P2 đã gửi trước 24h và phát hành Action Log trong vòng 4 giờ làm việc.';
    });

    patch('coord', '3.9', l => {
        l.theory = `<p><strong>Workshop Thực Hành Giải Mã EIR &amp; Kiểm Toán Lỗ Hổng BEP (Post-Contract BEP Audit):</strong> Sau khi đã nắm khái niệm tam giác EIR–BEP–MIDP ở Bài 3.1, nhiệm vụ thực chiến của BIM Coordinator khi nhận hồ sơ thầu là <strong>bắt các "cạm bẫy pháp lý" trong EIR</strong> và soạn thảo Post-Contract BEP có khả năng thi hành thật ngoài công trường.</p>
        <div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">4 Bước Giải Mã EIR &amp; Xây Ma Trận LOIN → TIDP → MIDP Thực Chiến:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Soi 5 "Red Flags" kinh điển trong EIR của Chủ đầu tư:</strong> (a) Yêu cầu "LOD 400 cho toàn bộ dự án" không phân tách cấu kiện (cần đàm phán lại thành Ma trận LOIN chi tiết theo hạng mục!); (b) Không chốt hệ tọa độ VN-2000 &amp; kinh tuyến trục ngay từ đầu; (c) Thiếu thời gian phản hồi CDE (Review SLA phải rõ <code>5 ngày làm việc</code>); (d) Yêu cầu xuất IFC nhưng không đính kèm Pset/IDS; (e) Không phân định trách nhiệm cập nhật As-Built.</li>
                <li><strong>Lập Ma trận LOIN 3 cột (BS EN 17412-1 / ISO 7817):</strong> Với từng hạng mục (vd: Cọc khoan nhồi, Dầm I33, Lõi cứng), chốt rõ: <em>Hình học</em> (đủ ống siêu âm? có gờ neo?), <em>Thông tin</em> (<code>HTC_WBS_PourSeq</code>, <code>HTC_Uniclass_Ss</code>, <code>HTC_Concrete_Grade</code>), và <em>Hồ sơ</em> (Bản vẽ PDF/DWG, BBS Excel, Biên bản nghiệm thu).</li>
                <li><strong>Tổng hợp TIDP từng bộ môn thành MIDP tổng dự án:</strong> Nhận lịch giao nộp TIDP từ 4 đội (Cầu/KC, Đường Civil 3D, MEP, Trắc đạc) → kiểm tra phụ thuộc chéo (vd: đội Đường phải chốt <code>Alignment S3</code> trước đội Cầu <code>10 ngày</code>) → khóa mã hồ sơ chuẩn 7 trường ISO 19650 (<code>HTC-BCM-BR01-ZZ-M3-S-0001</code>).</li>
                <li><strong>Phê duyệt Capability &amp; Capacity Assessment (Đánh giá năng lực đội ngũ):</strong> Ghi rõ cấu hình máy trạm, phiên bản Revit/Civil 3D đồng nhất (vd: Revit 2026.2 Build), sơ đồ nhân sự và kế hoạch đào tạo trước khi khởi công.</li>
            </ol>
        </div>`;
    });

    patch('coord', '3.10', l => {
        l.theory = `<p><strong>Lab Thực Hành Cấu Hình CDE (Autodesk Construction Cloud / BIM 360) &amp; Quy Trình Phê Duyệt 2 Cấp:</strong> Vượt xa lý thuyết 4 vùng WIP–Shared–Published ở Bài 3.2, bài này hướng dẫn bạn <strong>cấu hình thực tế trên ACC Docs</strong> từ Ma trận Phân quyền, Workflow duyệt hồ sơ tự động đến Quản trị vòng đời Issue.</p>
        <div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">4 Cấu Hình Bắt Buộc Khi Thiết Lập Dự Án Mới Trên ACC Docs:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Áp dụng Naming Standard &amp; Holding Area:</strong> Bật tính năng <em>Naming Standard Enforcement</em> trong ACC Settings theo chuẩn 7 trường ISO 19650 — bất kỳ file nào sai quy chuẩn (ví dụ <code>CauHoVoi_Final_v2.rvt</code>) sẽ tự động bị đẩy vào <em>Holding Area</em> chờ đổi tên, không thể làm bẩn thư mục dự án!</li>
                <li><strong>Thiết lập Ma trận Phân quyền theo Vai trò (Role-Based Permissions):</strong> Không bao giờ cấp quyền theo từng cá nhân! Gán theo <code>Role</code>: <em>Modeler</em> chỉ có quyền <code>View+Download+Upload+Edit</code> tại <code>01_WIP/STR</code> và <code>View+Download</code> tại <code>02_SHARED</code>; chỉ <em>BIM Coordinator</em> mới có quyền <code>Manage</code> để chuyển hồ sơ; thư mục <code>03_PUBLISHED</code> khóa <code>View+Download</code> với tất cả nhà thầu phụ.</li>
                <li><strong>Thiết lập 2-Step Approval Workflow (WIP → SHARED → PUBLISHED):</strong> Bước 1: <em>Lead Modeler</em> gửi Review → <em>BIM Coordinator</em> kiểm tra Model Health + Naming + Coordinate (Status <code>S1/S2</code>) → tự động copy sang <code>02_SHARED</code>. Bước 2: <em>TVGS / Chủ đầu tư</em> ký duyệt điện tử (Status <code>A1/A2</code>) → tự động phát hành sang <code>03_PUBLISHED</code> kèm Revision <code>C01</code>.</li>
                <li><strong>Chuẩn hóa Root-Cause &amp; Custom Attributes cho Issue:</strong> Tạo danh mục nguyên nhân gốc (<em>Design Omission, Coordination Clash, Code Violation, Constructability</em>) để cuối tháng xuất biểu đồ Pareto biết bộ môn nào đang gây nhiều lỗi lặp lại nhất.</li>
            </ol>
        </div>`;
    });

    patch('coord', '3.11', l => {
        l.theory = `<p><strong>Triển Khai 4D Tiến Độ (Navisworks TimeLiner / Synchro) &amp; 5D Khối Lượng Liên Kết BOQ Thực Chiến:</strong> Đây là công cụ thuyết phục Ban Lãnh đạo và Chủ đầu tư mạnh mẽ nhất vì nó biến mô hình 3D tĩnh thành <strong>kế hoạch thi công &amp; dòng tiền sống động theo từng tuần</strong>.</p>
        <div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Quy trình 4 bước Dựng 4D/5D Không Bao Giờ Gãy Liên Kết Khi Cập Nhật Mô Hình:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Chuẩn hóa khóa liên kết duy nhất (Single Join Key):</strong> 100% cấu kiện Revit phải điền <code>HTC_WBS_PourSeq</code> khớp từng ký tự với cột <code>Task_WBS_ID</code> trong Primavera P6 / MS Project (ví dụ: <code>BR01-M1-PILE</code>, <code>BR01-M1-FOOT</code>, <code>BR01-SP01-GIRD</code>).</li>
                <li><strong>Dùng Search Sets + Auto-Attach Rules (Cấm chọn tay thủ công!):</strong> Trong Navisworks TimeLiner → Tab <em>Rules</em> → kích hoạt luật <code>Map TimeLiner Tasks from Column Name to Search Sets with the same name</code> (hoặc ánh xạ trực tiếp Property <code>Element → HTC_WBS_PourSeq</code>). Khi tuần sau mô hình NWC cập nhật, bấm <em>Auto-Attach</em> trong 2 giây là khớp lại 100%!</li>
                <li><strong>Cấu hình đủ 3 Task Types (Construct / Demolish / Temporary):</strong> Kết cấu cầu vĩnh cửu gán <code>Construct</code> (xanh bán trong suốt → vật liệu thật); Phá dỡ cầu cũ gán <code>Demolish</code> (đỏ → biến mất); Vòng vây cừ Larsen, Đà giáo, Xe đúc hẫng gán <code>Temporary</code> (vàng hiện lên khi thi công rồi tự ẩn khi tháo dỡ!).</li>
                <li><strong>Liên kết 5D Quantification &amp; Đối soát BOQ &lt; 2%:</strong> Nạp danh mục công tác WBS vào <em>Navisworks Quantification</em> (hoặc xuất CSV Revit liên kết Power BI), tính dòng tiền giải ngân hàng tháng (<em>S-Curve Planned vs Actual</em>) và lập bảng giải trình ngay khi sai lệch với dự toán thầu vượt <code>±2%</code>.</li>
            </ol>
        </div>`;
    });

    patch('coord', '3.12', l => {
        l.theory = `<p><strong>Nghiệm Thu Bàn Giao As-Built (PIM → AIM), Xuất Chuẩn OpenBIM IFC 4.3 &amp; Bảng Dữ Liệu Vận Hành COBie:</strong> Giai đoạn cuối dự án là nơi quyết định hồ sơ BIM có thực sự mang lại giá trị cho 50–100 năm vận hành bảo trì công trình (Asset Management) hay chỉ là file nặng nằm chết trong ổ cứng.</p>
        <div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2 text-xs">
            <div class="font-extrabold text-amber-900">Quy trình 4 bước Nghiệm Thu Chuyển Giao PIM → AIM Chuẩn Quốc Tế:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Làm sạch &amp; Cập nhật As-Built trước khi đóng gói:</strong> Đối chiếu biên bản hoàn công (cao độ mũi cọc thực tế, nhật ký đổ bê tông, vị trí khoan cấy thực tế) cập nhật vào mô hình; xóa 100% Working Views, Unused Links, Imported CAD và đảm bảo Model Health Score <code>≥ 90/100</code>.</li>
                <li><strong>Cấu hình Export IFC 4.3 + File Ánh Xạ Pset chuẩn dấu TAB:</strong> Thiết lập bảng <code>IFC Export Classes</code> và tham biến <code>Export to IFC As</code> (Revit 2023–2026) để tránh lỗi <code>IfcBuildingElementProxy</code>; nạp file <code>Pset_Bridge_IFC_Mapping.txt</code> phân cách bằng ký tự <strong>TAB (<code>\t</code>)</strong> chuyển trọn vẹn <code>HTC_WBS_PourSeq</code>, <code>HTC_Uniclass_Ss</code>, <code>HTC_Concrete_Grade</code> sang IFC.</li>
                <li><strong>Hoàn thiện dữ liệu Vận hành COBie (18 Sheet chuẩn — tập trung 6 Sheet cốt lõi):</strong> <code>Facility</code> (Thông tin cầu/tòa nhà), <code>Floor/Space</code> (Nhịp/Tầng/Phòng kỹ thuật), <code>Type</code> (Chủng loại gối cầu, khe co giãn, bơm, quạt), <code>Component</code> (Số serial từng thiết bị), <code>System</code> (Hệ thoát nước, chiếu sáng), <code>Document</code> (Link PDF hướng dẫn bảo trì &amp; bảo hành).</li>
                <li><strong>Kiểm toán chéo trên Phần mềm Độc lập (Vendor-Neutral QA):</strong> Mở file <code>.ifc</code> bằng <strong>BIMcollab Zoom / Solibri / Bonsai (BlenderBIM)</strong> chạy bộ luật <code>IDS (.ids)</code> xác nhận 0 lỗi mất tọa độ VN-2000, 0 Proxy và 100% thiết bị có đủ mã tài sản bàn giao cho phần mềm FM/CMMS!</li>
            </ol>
        </div>`;
    });

    // =========================================================================
    // 4. K4 (Building) — Fix 4.4 contradiction, Deepen 4.7–4.9, Real Python 4.12
    // =========================================================================
    patch('building', '4.4', l => {
        l.pro = 'Phân lớp cao độ thép chuẩn thực tế thi công: Thép dọc cột nằm lớp ngoài (sát đai cột) → Thép dầm chính luồn bên trong lồng thép cột → Thép dầm phụ đặt gác lên trên lớp thép dầm chính (+D_main), kết hợp dựng 3D Shear Studs chống chọc thủng.';
        l.snippet = `1. Phân lớp nút giao Cột – Dầm Chính – Dầm Phụ (ĐỒNG BỘ LÝ THUYẾT & HIỆN TRƯỜNG):
   - Thép dọc Cột:  Lớp ngoài cùng (nằm sát đai cột theo đúng Cover cột 30–35mm)
   - Dầm Chính:     Luồn BÊN TRONG lồng thép cột (bẻ neo chữ L vào lõi cột, Cover dầm chuẩn)
   - Dầm Phụ:       Đặt GÁC LÊN TRÊN lớp thép dọc dầm chính (offset +1 đường kính thanh dầm chính, vd +25mm)
2. Chống cắt chọc thủng (Punching Shear): Đặt Shear Stud Rails quanh đầu cột phạm vi 1.5*h0, tránh lỗ mở MEP!
3. Giới hạn chiều dài thanh thép thương mại: <= 11,700 mm (lọc tô đỏ mọi thanh vượt 11.7m trong Schedule)`;
        l.perfect = `1. Phân lớp nút giao chuẩn thi công: Thép dọc cột ở lớp ngoài cùng (sát đai cột), thép dầm chính luồn bên trong lồng thép cột, thép dầm phụ đặt gác lên trên lớp thép dầm chính (offset +1 đường kính thanh dầm chính) để không va chạm 3D.\n2. Đặt thanh nấm chống cắt chọc thủng (Shear Studs) quanh chu vi đầu cột sàn phẳng.\n3. Kiểm soát giới hạn chiều dài cây thép thương mại <= 11,700 mm (11.7m) trên bảng BBS.`;
    });

    patch('building', '4.7', l => {
        l.theory = `<p><strong>Kỹ Thuật BIM LOD 400 Cho Sàn Phẳng Cáp Dự Ứng Lực (Post-Tensioned Slab — PT Slab):</strong> Trong nhà cao tầng hiện đại (20–40 tầng), sàn phẳng cáp DƯL (dày 200–250mm, vượt nhịp 8–10m) giúp giảm chiều cao tầng nhưng lại cực kỳ nhạy cảm: <strong>chỉ cần đội MEP khoan cắt đứt 1 bó cáp D15.2mm đang căng lực 18 tấn là mất an toàn kết cấu nghiêm trọng!</strong></p>
        <div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
            <div class="font-extrabold text-sky-900">Quy trình 4 bước Dựng 3D Cáp PT &amp; Phối Hợp Chống Khoan Cắt MEP:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Dựng Quỹ đạo Cáp Parabol (Banded vs Distributed Tendons):</strong> Nhóm cáp tập trung (<em>Banded Tendons</em>) đi dọc theo hàng cột chịu mô-men âm lớn; nhóm cáp phân bố đều (<em>Distributed Tendons</em>) đi vuông góc. Quỹ đạo nâng lên <strong>Điểm Cao (High Point: z = H_slab - 35mm)</strong> tại đỉnh cột/vách và võng xuống <strong>Điểm Thấp (Low Point: z = 35mm)</strong> tại giữa nhịp — dựng bằng <code>Adaptive Component</code> hoặc <code>Model Curve 3D + Sweep</code> có ghi rõ cao độ con kê (<em>Chair Height</em>) mỗi 1.0m!</li>
                <li><strong>Bố trí Đầu Kéo (Live End) &amp; Đầu Chết (Dead End):</strong> Tạo Loadable Family riêng cho <em>Live End Anchor</em> (kèm hốc chừa kích kéo Pocket + <strong>vùng không gian thao tác kích tối thiểu 1.2m</strong> ngoài biên sàn) và <em>Dead End (Onion/Bursting)</em> kèm thép lò xo chống nổ cục bộ (<em>Anti-Bursting Rebar</em>).</li>
                <li><strong>Xử lý Lỗ Mở MEP &amp; Vùng Cấm Khoan (No-Drill Zone):</strong> Mọi lỗ mở kỹ thuật xuyên sàn PT phải chốt <strong>TRƯỚC KHI đổ bê tông</strong>; uốn né bó cáp với bán kính cong ngang <code>R ≥ 3.0m</code> (góc bẻ tối đa <code>1:6</code>) quanh lỗ mở lớn, và tạo lớp mặt bằng <em>PT Tendon Overlay Drawing</em> bàn giao cho đội MEP cấm khoan tì vào dải ±150mm dọc bó cáp!</li>
                <li><strong>Tách lớp cao độ 2 phương cáp:</strong> Tại giao điểm, cáp phương Banded nằm cao hơn ở gối và thấp hơn ở giữa nhịp so với phương Distributed — kiểm tra 3D Clash để 2 ống dẹt (Flat Duct 20×70mm) không bao giờ đâm xuyên nhau.</li>
            </ol>
        </div>`;
    });

    patch('building', '4.8', l => {
        l.theory = `<p><strong>Dầm Chuyển &amp; Sàn Chuyển (Transfer Girder / Transfer Slab) — Thử Thách Khó Nhất Của Kết Cấu Nhà Cao Tầng:</strong> Tại tầng kỹ thuật chuyển đổi lưới cột (từ cột tháp căn hộ dày đặc sang cột khối đế thương mại/hầm thưa rộng), Dầm chuyển thường cao tới <strong>2.0–3.2m</strong>, rộng <strong>1.2–2.0m</strong>, hàm lượng thép <strong>250–350 kg/m³</strong> bằng thép chủ D32–D40 xếp 3–5 lớp!</p>
        <div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
            <div class="font-extrabold text-sky-900">Quy trình 4 bước Triển Khai BIM LOD 400 Dầm Chuyển &amp; Kiểm Soát Bê Tông Khối Lớn:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Kiểm soát Khe Hở Rải Thép 3–5 Lớp (Clear Spacing &amp; Vibrator Slot):</strong> Dựng 3D chính xác từng thanh D32/D40 + thanh kê ngang (<em>Spacer Bar D25 @1000mm</em> giữa các lớp). Bắt buộc chừa khe thông thủy đứng giữa các thanh <code>≥ max(1.5·d, 50mm)</code> và chừa <strong>khe đầm dùi tập trung rộng 100–120mm</strong> dọc giữa dầm để bê tông C50 chảy kín xuống đáy dầm!</li>
                <li><strong>Bố trí Coupler So Le &amp; Nút Giao Cột Chống / Cột Truyền Tải:</strong> Với thép D32–D40 tuyệt đối không nối chồng (làm nghẹt hoàn toàn bê tông) — dùng <code>Standard / Position Coupler</code> bố trí so le ≥ 600mm (≤ 50% số thanh trên 1 mặt cắt), đồng thời check 3D đảm bảo thép chờ cột tháp bên trên (tầng L5) cắm neo đủ chiều dài phát triển xuống bụng dầm chuyển mà không đụng lớp thép chủ trên!</li>
                <li><strong>Mô hình hóa Hệ Ống Giải Nhiệt Bê Tông Khối Lớn (Cooling Pipes) &amp; Cảm Biến Nhiệt:</strong> Dầm chuyển dày > 1.5m là bê tông khối lớn (TCVN 9341) dễ nứt do chênh lệch nhiệt độ tâm–bề mặt <code>ΔT &gt; 20°C</code>. Dựng 3D mạng ống thép giải nhiệt <code>D34/D42</code> chạy zic-zac trong lòng dầm và chạy Clash với thép đai/thép giá để thi công lắp đặt chính xác!</li>
                <li><strong>Phối hợp Hệ Đà Giáo Chống Chịu Tải Nặng (Heavy Shoring 4D):</strong> Do 1m dài dầm chuyển nặng tới 8–12 tấn bê tông ướt, phải mô hình hóa hệ chống tổ hợp đa tầng (<em>Back-propping 2–3 tầng dưới</em>) để tính toán trình tự đổ 1 lần hay 2 đợt (mạch ngừng thi công có khóa chống cắt).</li>
            </ol>
        </div>`;
    });

    patch('building', '4.9', l => {
        l.theory = `<p><strong>Thi Công Tầng Hầm Sâu Bằng Công Nghệ Top-Down &amp; Cọc Barrett (Mô Phỏng 4D &amp; Phối Hợp Ngầm):</strong> Sau khi đã nắm cách tạo Family Tường vây cơ bản ở Bài 4.2, bài này đi sâu vào <strong>bài toán thi công tầng hầm sâu 3–5 tầng (B1–B4) theo phương pháp Top-Down</strong> — nơi sàn tầng trệt và hầm được đổ từ trên xuống đồng thời với việc đào đất ngầm bên dưới!</p>
        <div class="mt-3 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2 text-xs">
            <div class="font-extrabold text-sky-900">4 Hạng Mục BIM Chuyên Sâu Bắt Buộc Trong Dự Án Hầm Top-Down:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Cọc Barrett &amp; Cột Chống Tạm Kingpost (Plunge Column H400/Thép tổ hợp):</strong> Dựng 3D chính xác đoạn <strong>ngàm thép Kingpost sâu 2.5–3.5m vào đỉnh lồng thép Cọc Barrett</strong>, kiểm tra 3D Clash đảm bảo cánh thép H400 không đâm trúng thép chủ D32 lồng Barrett và ống siêu âm! Gắn <code>HTC_WBS_PourSeq</code> riêng cho phần vĩnh cửu (Barrett) và tạm (Kingpost).</li>
                <li><strong>Vòng Dầm Bo (Capping Beam) &amp; Hộp Chờ Coupler Box trên Tường Vây:</strong> Trên mỗi Panel Tường vây (<code>Primary / Secondary</code>), đặt chính xác 3D các <em>Coupler Box / Rebar Continuity Strip</em> đúng cao độ sàn B1, B2, B3 để khi đào đất tới đâu chỉ việc bóc nắp xốp vặn thép sàn vào tường vây (0 đục phá!).</li>
                <li><strong>Bố trí Lỗ Đào Đất (Glory Hole) &amp; Đường Dốc Tạm (Ramp) trên Sàn B0/B1:</strong> Dựng lỗ mở <em>Glory Hole</em> (vd: <code>8m × 12m</code>) trên sàn hầm có hệ dầm bo tăng cường và kiểm tra 3D không gian hoạt động của gầu ngoạm máy đào cần dài (<em>Clamshell Excavator</em>) không va chạm vào sàn hay cột Kingpost!</li>
                <li><strong>Mô phỏng 4D Trình Tự Đào Đất Theo Đợt (Phasing / Mass Excavation):</strong> Chia khối đất hố đào thành các lớp <code>Phase 1 (Đào -4.5m → Đổ sàn B1) → Phase 2 (Đào -8.2m → Đổ sàn B2) → Phase 3 (Đào -12.5m → Đổ đài móng &amp; B3) → Phase 4 (Bịt Glory Hole &amp; Đổ bê tông bọc cột vĩnh cửu quanh Kingpost)</code>.</li>
            </ol>
        </div>`;
    });

    patch('building', '4.12', l => {
        l.snippet = `# SCRIPT PYREVIT / DYNAMO PYTHON CHẠY THẬT: AUTO-JOIN & SWITCHJOINORDER THEO TỪNG TẦNG
from pyrevit import revit, DB

doc = revit.doc
# Thứ tự cắt bất biến chuẩn BOQ Building: [Columns/Walls C50] CẮT [Framing C35] CẮT [Floors C35]
PRIORITY_PAIRS = [
    (DB.BuiltInCategory.OST_StructuralColumns, DB.BuiltInCategory.OST_StructuralFraming),
    (DB.BuiltInCategory.OST_Walls,             DB.BuiltInCategory.OST_StructuralFraming),
    (DB.BuiltInCategory.OST_StructuralColumns, DB.BuiltInCategory.OST_Floors),
    (DB.BuiltInCategory.OST_Walls,             DB.BuiltInCategory.OST_Floors),
    (DB.BuiltInCategory.OST_StructuralFraming, DB.BuiltInCategory.OST_Floors),
]

levels = list(DB.FilteredElementCollector(doc).OfClass(DB.Level))
joined_cnt, switched_cnt = 0, 0

for lvl in levels:
    lvl_filter = DB.ElementLevelFilter(lvl.Id)  # Lọc theo từng Level -> KHÔNG treo RAM!
    with revit.Transaction("Auto-Join Level: " + lvl.Name):
        for cat_cutter, cat_cuttee in PRIORITY_PAIRS:
            cutters = list(DB.FilteredElementCollector(doc).OfCategory(cat_cutter)
                           .WhereElementIsNotElementType().WherePasses(lvl_filter))
            for c1 in cutters:
                bb = c1.get_BoundingBox(None)
                if not bb: continue
                outline = DB.Outline(bb.Min, bb.Max)
                # Chỉ tìm cấu kiện thực sự chạm BoundingBox (tốc độ O(N) thay vì O(N^2)!)
                bb_filter = DB.BoundingBoxIntersectsFilter(outline, 0.05)
                cuttees = DB.FilteredElementCollector(doc).OfCategory(cat_cuttee) \
                            .WhereElementIsNotElementType().WherePasses(bb_filter)
                for c2 in cuttees:
                    if c1.Id == c2.Id: continue
                    try:
                        if not DB.JoinGeometryUtils.AreElementsJoined(doc, c1, c2):
                            DB.JoinGeometryUtils.JoinGeometry(doc, c1, c2)
                            joined_cnt += 1
                        if not DB.JoinGeometryUtils.IsCuttingElementInJoin(doc, c1, c2):
                            DB.JoinGeometryUtils.SwitchJoinOrder(doc, c1, c2)
                            switched_cnt += 1
                    except Exception:
                        pass
print("Hoan tat Auto-Join! Moi Join: {}, SwitchOrder: {}".format(joined_cnt, switched_cnt))`;
    });

    // =========================================================================
    // 5. K5 (Dynamo) — Fix 5.1, 5.2, 5.3, 5.6, 5.8, 5.9, 5.10
    // =========================================================================
    patch('dynamo', '5.1', l => {
        l.theory += `<div class="mt-2 p-3 rounded-xl bg-purple-50/80 border border-purple-200 text-xs text-slate-700">
            <strong class="text-purple-900">Quy ước trục VN-2000 ↔ Dynamo/Revit thống nhất toàn Khóa 5:</strong> Trong trắc đạc Việt Nam (VN-2000), <code>X_VN2000</code> là hướng <strong>Bắc (North)</strong> và <code>Y_VN2000</code> là hướng <strong>Đông (East)</strong>. Khi nạp vào <code>Point.ByCoordinates(x, y, z)</code> của Dynamo, luôn truyền <code>x = (East_Y_VN2000 - Y0) * 1000</code> và <code>y = (North_X_VN2000 - X0) * 1000</code> để tuyến cầu không bao giờ bị xoay gương 90°!
        </div>`;
    });

    patch('dynamo', '5.2', l => {
        l.snippet = `// CODE BLOCK DYNAMO 2.x/3.x DỰNG TIM CẦU 3D & XOAY SIÊU CAO QUANH TRỤC TIẾP TUYẾN:
// Lưu ý: Data.ImportCSV trong Dynamo 2.x/3.x tự ép kiểu số (Double) — KHÔNG cần String.ToNumber!
// Quy ước VN-2000: cols[1]=East_Y_VN2000 -> X_Revit | cols[2]=North_X_VN2000 -> Y_Revit
data = List.RestOfItems(csv_rows);
cols = List.Transpose(data);
sta  = cols[0];
x_mm = (cols[1] - east_y0) * 1000;
y_mm = (cols[2] - north_x0) * 1000;
z_mm = cols[3] * 1000;
ic   = cols[4]; // Siêu cao (%) theo chiều Up-Station

align3D  = NurbsCurve.ByPoints(Point.ByCoordinates(x_mm, y_mm, z_mm));
cs_raw   = Curve.CoordinateSystemAtSegmentLength(align3D, sta * 1000);
tilt_deg = Math.Atan(ic / 100); // Dynamo Math.Atan trả về ĐỘ (Degrees)!
// Xoay mặt cắt ngang quanh trục tiếp tuyến đường tim (cs_raw.YAxis là trục tiếp tuyến dọc cầu):
cs_super = CoordinateSystem.Rotate(cs_raw, cs_raw.Origin, cs_raw.YAxis, tilt_deg);`;
    });

    patch('dynamo', '5.3', l => {
        l.snippet = `// ĐẶT CỌC & TRỤ TỪ CSV VN-2000 (Đồng bộ trục East_Y -> X, North_X -> Y với Bài 5.2):
// Azimuth: 0° = Bắc (+Y), tăng cùng chiều kim đồng hồ
// Revit SetRotation: 0° = Đông (+X), tăng ngược chiều kim đồng hồ
x_mm = (east_Y_VN2000 - east_Y0) * 1000;
y_mm = (north_X_VN2000 - north_X0) * 1000;
pts  = Point.ByCoordinates(x_mm, y_mm, z_cutoff_m * 1000);
revit_rot_deg = 90.0 - azimuth_deg + skew_deg;

piles = FamilyInstance.ByPointAndLevel(pileType, pts, level0);
FamilyInstance.SetRotation(piles, revit_rot_deg);
Element.SetParameterByName(piles, "Mark", pileIDs);
Element.SetParameterByName(piles, "Pile_Length", pileLens_mm);`;
    });

    patch('dynamo', '5.6', l => {
        l.snippet = `// TÍNH CHIỀU DÀI CỌC & ĐOẠN NGÀM ĐÁ TỪ ĐỊA TẦNG 3D (An toàn danh sách rỗng + Revit 2024–2027 Toposolid):
// Lưu ý: Trên Revit 2024+, lấy mặt trên lớp đá từ Toposolid.Faces hoặc NurbsSurface.ByPoints (hố khoan).
pile_rays = Line.ByStartPointDirectionLength(pile_top_pts, Vector.ByCoordinates(0, 0, -1), 80000);
raw_hits  = Geometry.Intersect(pile_rays, rock_top_surface); // Trả về danh sách lồng [[Pt], [], [Pt]...]

// Lọc danh sách rỗng tránh lỗi Null khi cọc nằm ngoài vùng mặt địa chất:
has_hit   = !List.IsEmpty(raw_hits@L2);
safe_pt   = has_hit ? List.FirstItem(raw_hits@L2) : Point.ByCoordinates(0, 0, z_default_rock);
z_rock    = safe_pt.Z;

rock_socket    = 3.0 * pile_dia_mm; // Ngàm tối thiểu 3D vào tầng đá chịu lực
pile_total_len = (z_cutoff - z_rock) + rock_socket;
Element.SetParameterByName(piles, "Pile_Length", pile_total_len);`;
    });

    patch('dynamo', '5.8', l => {
        l.theory = l.theory
            .replace(/<code>Element\.ByUniqueId<\/code>/g, '<code>doc.GetElement(uid)</code> (5 dòng CPython3 không cần cài package ngoài)')
            .replace(/<code>Rebar\.GetHostElement<\/code>/g, '<code>doc.GetElement(r.GetHostId())</code> (5 dòng CPython3 OOTB)');
        l.snippet = `// 1. DÙNG DICTIONARY ÁNH XẠ TỰ ĐỘNG UNICLASS 2015 (OOTB 100% KHÔNG CẦN PACKAGE NGOÀI):
keys  = ["Bridge Abutments", "Bridge Piers", "Bridge Framing", "Bridge Decks"];
vals  = ["Ss_20_20", "Ss_20_30", "Ss_30_10_08", "Ss_30_12_10"];
dict  = Dictionary.ByKeysValues(keys, vals);
cats  = Element.GetCategory(elems).Name;
codes = Dictionary.ValueAtKey(dict, cats);
Element.SetParameterByName(elems, "HTC_Uniclass_Ss", codes);

// 2. PYTHON NODE 6 DÒNG THAY THẾ PACKAGE NGOÀI (Element.ByUniqueId & Rebar.GetHostElement):
# import clr; clr.AddReference('RevitServices')
# from RevitServices.Persistence import DocumentManager
# doc = DocumentManager.Instance.CurrentDBDocument
# elems_by_uid = [doc.GetElement(u) for u in IN[0]]                    # Tra đối tượng theo UniqueId
# hosts_of_rebar = [doc.GetElement(UnwrapElement(r).GetHostId()) for r in IN[1]] # Lấy Host của Rebar`;
    });

    patch('dynamo', '5.9', l => {
        l.snippet = `// 1. ĐÁNH SỐ CỌC THEO HÀNG (TRÊN->DƯỚI, TRÁI->PHẢI) DÙNG List.GroupByKey (KHÔNG TRÀN SỐ):
y_band  = Math.Round(pts.Y / 500) * 500;
grouped = List.GroupByKey(piles, -y_band);          // Gom hàng theo Y giảm dần (Trên -> Dưới)
rows_y  = List.SortByKey(grouped["groups"], grouped["unique keys"])["sorted list"];
// Trong từng hàng, sắp xếp tăng dần theo X (Trái -> Phải) rồi làm phẳng:
sorted_piles = List.Flatten(List.SortByKey(rows_y@L2, Element.GetLocation(rows_y@L2).X)["sorted list"]);

// 2. TỰ ĐỘNG TẠO MẶT CẮT CẦU VUÔNG GÓC TRỤ (Revit SectionView OOTB):
// Dùng CoordinateSystem tại tâm trụ (Origin, X=dọc xà mũ, Y=đứng Z, Z=pháp tuyến) + kích thước hộp cắt:
sec_view = SectionView.ByCoordinateSystemMinPointMaxPoint(
    pier_cs, Point.ByCoordinates(-8000, -12000, -4000), Point.ByCoordinates(8000, 6000, 0)
);
// Dynamo Player: Chuột phải đặt Is Input = "01. Tiền tố Mark" | Is Output = Watch("Tổng cọc & Mặt cắt")`;
    });

    patch('dynamo', '5.10', l => {
        l.snippet = `import clr
clr.AddReference('RevitAPI')
clr.AddReference('RevitServices')
from Autodesk.Revit import DB
from RevitServices.Persistence import DocumentManager
from RevitServices.Transactions import TransactionManager

doc = DocumentManager.Instance.CurrentDBDocument
# Bọc thành List để chạy an toàn dù người dùng truyền vào 1 đối tượng lẻ hay danh sách nhiều đối tượng!
raw_in = IN[0] if isinstance(IN[0], list) else [IN[0]]
elems = [UnwrapElement(e) for e in raw_in if e is not None]

updated = 0
TransactionManager.Instance.EnsureInTransaction(doc)
try:
    for el in elems:
        p = el.LookupParameter("HTC_WBS_PourSeq")
        if p and not p.IsReadOnly:
            p.Set(IN[1] if len(IN) > 1 else "BR01-M1-POUR01")
            updated += 1
finally:
    TransactionManager.Instance.TransactionTaskDone()

OUT = "Da cap nhat {} / {} cau kien thanh cong!".format(updated, len(elems))
# Khi chuyển sang pyRevit: đổi DocumentManager -> revit.doc, TransactionManager -> with revit.Transaction(...) và bỏ UnwrapElement()`;
        if (Array.isArray(l.rubric)) {
            l.rubric.push({
                l: 'Xử lý đầu vào dạng List/Single & đóng Transaction an toàn',
                w: 20,
                fn: c => /(isinstance|list|try|finally)/i.test(c) && /Transaction/i.test(c),
                h: 'Nên chuẩn hóa đầu vào isinstance(IN[0], list) và bọc try/finally cho Transaction!'
            });
            // Normalize weights to 100
            const total = l.rubric.reduce((s, r) => s + r.w, 0);
            if (total > 100 && l.rubric[0].w > 20) l.rubric[0].w -= (total - 100);
        }
    });

    // =========================================================================
    // 6. K6 (Advanced Infra) — Fix 6.1, 6.2, 6.3, 6.5, 6.7
    // =========================================================================
    patch('advanced_infra', '6.1', l => {
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2 text-xs">
            <div class="font-extrabold text-rose-900">Bổ sung Chuyên sâu: Cầu Vòm Thép (Steel Arch) &amp; Phân Biệt Chiều Dài Cắt Cáp:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Hình học Cầu Vòm Thép &amp; Thanh Treo Mạng Lưới (Network Arch Hangers):</strong> Vòm thép tiết diện hộp/ống (như Cầu Hoàng Văn Thụ, Cầu Đông Trù) dựng theo đường cong Parabol hoặc Catenary 3D; hệ thanh giằng ngang (<em>Wind Bracing</em>) và các thanh treo đứng/xiên được mô hình hóa bằng Adaptive 2 điểm nối đúng tâm chốt neo (<code>WP_Arch → WP_Deck</code>) để kiểm tra góc vát bản mã (<em>Gusset Plate</em>) không bị cấn ở liên kết bu-lông cường độ cao!</li>
                <li><strong>Phân biệt sống còn giữa Chiều dài Dây cung hình học vs Chiều dài Cắt chế tạo không ứng suất:</strong> Chiều dài 3D đo trực tiếp từ mô hình Revit (<code>Chord Length = ||WP_Pylon - WP_Deck||</code>) CHƯA PHẢI là chiều dài đặt nhà máy cắt cáp! Để ra <strong>Unstressed Cutting Length (L₀)</strong>, phải cộng độ võng bản thân (<em>Catenery Sag</em>) và trừ độ giãn dài đàn hồi do lực căng thiết kế (<code>ΔL = P·L / (E·A)</code>) lấy từ phần mềm tính toán Midas Civil / RM Bridge.</li>
            </ol>
        </div>`;
        l.snippet = `Cable_ID,Strands_15.2mm,WP_Pylon_X_m,WP_Pylon_Y_m,WP_Pylon_Z_m,WP_Deck_X_m,WP_Deck_Y_m,WP_Deck_Z_m,Chord_Len_m,Unstressed_Cut_Len_m
C01-L,31T15,0.000,6.500,82.400,28.000,11.200,18.500,69.922,69.748
C02-L,37T15,0.000,6.420,84.600,40.000,11.200,18.750,77.193,76.985
C03-L,43T15,0.000,6.340,86.800,52.000,11.200,19.000,85.004,84.762`;
    });

    patch('advanced_infra', '6.2', l => {
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1.5 text-xs">
            <div class="font-extrabold text-amber-900">Lưu ý Thực chiến Revit 2024–2027 &amp; Kiểm Tra Tĩnh Không 3D Chính Xác:</div>
            <p class="text-slate-700 leading-relaxed">Từ Revit 2024–2027, bề mặt địa hình chuyển từ <code>Toposurface</code> sang <strong><code>Toposolid</code></strong> hỗ trợ cắt khối Solid đào/đắp chính xác với Mố cầu và Tường chắn. Khi kiểm tra tĩnh không giao thông dưới cầu vượt (<code>H ≥ 4.75m</code> đường cấp I–III hoặc <code>5.00m</code> cao tốc), <strong>LUÔN dựng khối 3D Clearance Envelope (Generic Model trong suốt)</strong> chạy dọc tim đường bên dưới rồi chạy <em>Hard Clash</em> trong Navisworks — KHÔNG dùng tính năng <em>Clearance Test</em> có sẵn của Navisworks vì nó đo theo bán kính hình cầu 3D gây báo lỗi giả ngang sang hai bên thân trụ!</p>
        </div>`;
    });

    patch('advanced_infra', '6.3', l => {
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1.5 text-xs">
            <div class="font-extrabold text-indigo-900">Mở rộng Hiện đại (2025–2026): Midas Civil NX REST API &amp; Dynamo Analytical Automation:</div>
            <p class="text-slate-700 leading-relaxed">Ngoài việc xuất file kịch bản văn bản <code>.MCT</code> kinh điển (có đủ 6 khối <code>*MATERIAL, *SECTION, *NODE, *ELEMENT, *CONSTRAINT, *RIGIDLINK</code>), phiên bản <strong>Midas Civil NX</strong> đã hỗ trợ <strong>REST API (JSON)</strong> cho phép Python/pyRevit gửi trực tiếp nút, phần tử thanh dầm I33/hộp và nhận ngược kết quả độ vồng Camber, nội lực M/Q/N mà không cần thao tác tay! Phía Revit 2023–2027 dùng <code>DB.Structure.AnalyticalMember.Create(doc, curve)</code> qua Dynamo/pyRevit để dựng trục phân tích chuẩn xác đến từng milimet.</p>
        </div>`;
        l.snippet = `*UNIT    ; Đơn vị tính chuẩn: kN, m
  KN, M, KJ, C
*MATERIAL
  1, CONC, C50_Girder, 0, 0, , C, NO, 0.05, 1, USER, 0, 0, 3.70e7, 0.2, 1.0e-5, 25.0, 0
*SECTION
  1, PSC, I33_Girder, CC, 0, 0, 0, 0, 0, 0, YES, USER, 0.642, 0.215, 0.042, 0.018
*NODE
  1,  0.000, 0.000, 12.500
  2, 16.500, 0.000, 12.912
  3, 33.000, 0.000, 13.325
  101,  0.000, 0.000, 11.450  ; Nút gối Mố M1
  103, 33.000, 0.000, 12.275  ; Nút gối Mố M2
*ELEMENT
  1, BEAM, 1, 1, 1, 2, 0
  2, BEAM, 1, 1, 2, 3, 0
*CONSTRAINT
  101, 111000,   ; Gối cố định (Pinned)
  103, 011000,   ; Gối di động (Roller dọc cầu)
*RIGIDLINK
  1, 111111, 101
  3, 111111, 103`;
    });

    patch('advanced_infra', '6.5', l => {
        l.theory += `<div class="mt-2 p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-slate-700">
            <strong class="text-amber-900">Mẹo cấu hình Navisworks TimeLiner cho Temporary Works:</strong> Luôn gắn cột <code>Task_Type = Temporary</code> cho Cừ Larsen, Hệ chống Strut, Đà giáo và Xe đúc hẫng để các cấu kiện tạm tự động <strong>xuất hiện màu vàng khi lắp dựng và biến mất hoàn toàn khi tháo dỡ</strong> trong video mô phỏng 4D (phân biệt rõ với <code>Construct</code> cho cầu vĩnh cửu và <code>Demolish</code> cho phá dỡ).
        </div>`;
    });

    patch('advanced_infra', '6.7', l => {
        l.theory += `<div class="mt-3 p-3.5 rounded-xl bg-teal-50/80 border border-teal-200 space-y-2 text-xs">
            <div class="font-extrabold text-teal-900">Chuẩn Xác Schema IFC 4.3 ADD2 (Spatial Container vs Physical Element) &amp; Kiểm Định buildingSMART IDS 1.0:</div>
            <ol class="list-decimal pl-4 space-y-1 text-slate-700 leading-relaxed">
                <li><strong>Phân biệt 2 tầng thực thể IFC 4.3 (Rất hay bị nhầm!):</strong>
                    <ul class="list-disc pl-4 mt-1 space-y-0.5">
                        <li><strong>Tầng Không Gian (Spatial Breakdown — <code>IfcBridgePart</code>):</strong> Dùng để phân nhóm phân khu công trình: <code>IfcBridge → IfcBridgePart.ABUTMENT / PIER / SUPERSTRUCTURE / DECK</code> (chứa cấu kiện con, KHÔNG gán trực tiếp làm thực thể vật lý cho từng cục bê tông!).</li>
                        <li><strong>Tầng Cấu Kiện Vật Lý (Physical Elements — gán vào <code>Export to IFC As</code> Revit 2023–2026):</strong> Cọc khoan nhồi → <code>IfcPile.BORED</code> | Bệ móng → <code>IfcFooting.PILE_CAP</code> | Thân trụ → <code>IfcColumn.PIERSTEM</code> | Xà mũ → <code>IfcBeam.PIERCAP</code> | Tường thân mố → <code>IfcWall.RETAININGWALL</code> | Dầm I33/Hộp → <code>IfcBeam.GIRDER_SEGMENT</code> | Bản mặt cầu → <code>IfcSlab.BRIDGEDECK</code> | Gối cầu → <code>IfcBearing</code>.</li>
                    </ul>
                </li>
                <li><strong>Khóa Hệ Tọa Độ Địa Lý <code>IfcProjectedCRS</code>:</strong> Khi xuất IFC 4.3 từ Revit, chọn <em>Coordinate Base = Survey Point</em> và điền mã EPSG chuẩn Việt Nam (ví dụ <code>EPSG:3405</code> VN-2000 UTM Zone 48N hoặc <code>EPSG:3406</code> Zone 49N) để Civil 3D / InfraWorks / GIS mở lên trùng khít 0.000mm!</li>
                <li><strong>Tự động nghiệm thu bằng buildingSMART IDS 1.0 (<code>.ids</code> XML):</strong> Thay vì kiểm tra tay hàng nghìn thuộc tính, viết file luật XML chuẩn <code>IDS 1.0</code> quy định rõ mọi <code>IfcPile / IfcBeam / IfcColumn</code> bắt buộc có <code>Pset_InfraBIM_BridgeCommon.HTC_WBS_PourSeq</code> đúng Regex, sau đó chạy tự động trong BIMcollab Zoom / Solibri / Bonsai!</li>
            </ol>
        </div>`;
        l.snippet = `# FILE ÁNH XẠ USER-DEFINED PROPERTY SETS (BẮT BUỘC PHÂN CÁCH BẰNG KÝ TỰ TAB '\\t'):
PropertySet:\tPset_InfraBIM_BridgeCommon\tI\tIfcPile,IfcFooting,IfcColumn,IfcBeam,IfcWall,IfcSlab,IfcBearing
\tHTC_WBS_PourSeq\tText\tHTC_WBS_PourSeq
\tHTC_Uniclass_Ss\tText\tHTC_Uniclass_Ss
\tHTC_Concrete_Grade\tText\tHTC_Concrete_Grade
\tDesign_Standard\tText\tTCVN_11823_2017

# ÁNH XẠ CHUẨN IFC 4.3 TRONG REVIT 2023–2026 (Tham số: Export to IFC As):
# Spatial Container: IfcBridge -> IfcBridgePart.ABUTMENT | IfcBridgePart.PIER | IfcBridgePart.SUPERSTRUCTURE
# Physical Elements: Cọc -> IfcPile.BORED | Bệ -> IfcFooting.PILE_CAP | Thân trụ -> IfcColumn.PIERSTEM
#                    Xà mũ -> IfcBeam.PIERCAP | Thân mố -> IfcWall.RETAININGWALL | BMC -> IfcSlab.BRIDGEDECK | Gối -> IfcBearing`;
    });

    // =========================================================================
    // 7. PER-LESSON SHORTCUT CHEATSHEETS for ALL 36 lessons of K1, K3, K4
    // =========================================================================
    const PER_LESSON_SHORTCUTS = {
        // K1: pyRevit (12 lessons)
        'pyrevit:1.1': ['GetTotalTransform()', 'UnitUtils.ConvertToInternalUnits', 'RevitLookup (Snoop)', 'DB.XYZ(East, North, Z)'],
        'pyrevit:1.2': ['csv.DictReader (utf-8-sig)', 'sym.Activate()', 'NewFamilyInstance()', 'revit.Transaction'],
        'pyrevit:1.3': ['XYZ.CrossProduct()', 'XYZ.DotProduct()', 'math.atan2(Y, X)', 'XYZ.Normalize()'],
        'pyrevit:1.4': ['ComputeDerivatives(t, True)', 'ElementTransformUtils.RotateElement', 'DB.Line.CreateBound', 'ModelCurve.GeometryCurve'],
        'pyrevit:1.5': ['CreateAdaptiveComponentInstance', 'GetInstancePlacementPointElementRefIds', 'MoveElement()', 'doc.Regenerate()'],
        'pyrevit:1.6': ['Rebar.CreateFreeForm()', 'BooleanOperationsUtils', 'clr.Reference / #! python3', 'get_Geometry(opt)'],
        'pyrevit:1.7': ['ViewSection.CreateSection()', 'BoundingBoxXYZ', 'XY-Projected BasisX', 'ViewTemplateId'],
        'pyrevit:1.8': ['IFailuresPreprocessor', 'SetFailuresPreprocessor()', 'forms.WPFWindow', 'script.get_bundle_file()'],
        'pyrevit:1.9': ['ViewSheet.Create()', 'Viewport.CanAddViewToSheet', 'IndependentTag.Create()', 'PDFExportOptions'],
        'pyrevit:1.10': ['el.UniqueId', 'DB.ElementId(Int64)', 'encoding="utf-8-sig"', 'LookupParameter().Set()'],
        'pyrevit:1.11': ['hooks/doc-saving.py', 'hooks/doc-synced.py', 'command-before-exec', 'Read-Only Event (No Tx!)'],
        'pyrevit:1.12': ['bundle.yaml (\\n)', 'lib/ Shared Module', 'pyrevit extend ui', 'Git + .NET 8 CPython3'],
        // K3: BIM Coordinator (12 lessons)
        'coord:3.1': ['EIR → BEP → MIDP', 'ISO 19650-2', 'LOIN Matrix', 'QĐ 258/QĐ-TTg'],
        'coord:3.2': ['WIP → Shared → Published', '7-Field ISO Naming', 'Status S0/S1/A1', 'ACC Docs Folder'],
        'coord:3.3': ['3D_Navisworks_Export', 'NWC → NWF → NWD', 'Clash Matrix', 'Priority Hierarchy'],
        'coord:3.4': ['Clash Grouping', 'BCF / ACC Issues', 'Priority P1/P2/P3', 'Saved Viewpoints'],
        'coord:3.5': ['Open with Audit', 'Purge Unused', 'Warnings < 100', '0 Imported CAD'],
        'coord:3.6': ['Autodesk Model Checker', 'XML Audit Rules', 'Power BI Burn-down', 'Weekly Health Score'],
        'coord:3.7': ['24h Pre-Read BCF', '45–60m ICE Timebox', 'Parking Lot Rule', '4h Action Log'],
        'coord:3.8': ['RACI Matrix (1 A)', 'P1 On-time ≥ 90%', 'BOQ Delta < 2%', 'BIM Manager Roadmap'],
        'coord:3.9': ['EIR Red-Flag Audit', 'Post-Contract BEP', 'BS EN 17412 LOIN', 'TIDP → MIDP Sync'],
        'coord:3.10': ['ACC Naming Enforcement', 'Role-Based Permissions', '2-Step Review Workflow', 'Issue Root-Cause'],
        'coord:3.11': ['Navisworks TimeLiner', 'Search Sets + Rules', 'Temporary Task Type', '5D Quantification'],
        'coord:3.12': ['PIM → AIM Handover', 'IFC 4.3 + TAB Psets', 'COBie 18 Sheets', 'BIMcollab Zoom QA'],
        // K4: Building (12 lessons)
        'building:4.1': ['SSL vs FFL (-50mm)', 'WA (Core Wall/Level)', 'Opening Family (Void)', 'JG (Join Order)'],
        'building:4.2': ['Structural Foundations', 'D-Wall Primary/Sec', 'Waterstop + Coupler Box', '06_Temporary_Shoring'],
        'building:4.3': ['RE (Place Rebar)', 'Stagger ≥ 600mm (50%)', 'Coupler D25–D32', 'Crank Slope ≤ 1:6'],
        'building:4.4': ['Column → Main → Sec', 'Shear Stud Rails', 'Filter Bar > 11.7m', 'Bending Detail BBS'],
        'building:4.5': ['CBWD Opening Request', 'Beam Hole ≤ H/3', 'Opening 45° Rebar', 'VV (View Filters)'],
        'building:4.6': ['Sheet Set LOD 400', 'kg/m³ & kg/m² QA', 'SwitchJoinOrder', 'Schedule Cross-Check'],
        'building:4.7': ['PT Banded/Distributed', 'Chair Heights @1.0m', 'Live End 1.2m Pocket', 'No-Drill MEP Zone'],
        'building:4.8': ['Transfer D32–D40', 'Vibrator Slot 100mm', 'Cooling Pipe ΔT≤20°C', 'Heavy Back-Propping'],
        'building:4.9': ['Barrett + Kingpost', 'Capping Beam', 'Glory Hole Logistics', 'Top-Down 4D Phasing'],
        'building:4.10': ['Steel Connections', 'BS (Beam System)', 'Base Plate + Anchor', 'Crane Girder Corbel'],
        'building:4.11': ['Insert Point Cloud (.rcp)', 'Phasing (Exist/Demo/New)', 'Phase Filters', 'No Delete Existing!'],
        'building:4.12': ['ElementLevelFilter', 'BoundingBoxIntersects', 'SwitchJoinOrder()', 'Auto-Mark & BOQ']
    };

    Object.keys(PER_LESSON_SHORTCUTS).forEach(key => {
        const [cid, lid] = key.split(':');
        const l = findLesson(cid, lid);
        if (l) l.shortcuts = PER_LESSON_SHORTCUTS[key];
    });
})();
