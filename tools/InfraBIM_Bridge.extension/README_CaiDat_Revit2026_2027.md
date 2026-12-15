# InfraBIM_Bridge.extension — Bộ 8 Công Cụ pyRevit Cầu Đường (Revit 2024–2027)

Bộ công cụ tự động hóa BIM Cầu Đường Việt Nam đóng gói sẵn từ **InfraBIM Pro Academy v3.5**, tương thích trực tiếp **Revit 2026 (văn phòng)** và **Revit 2027 (máy cá nhân)** chỉ trong **1 phút cài đặt — không cần biên dịch DLL**.

---

## 1. Danh Sách 8 Nút Bấm Trên Tab `InfraBIM Bridge`

### Panel 1 — `01. Khởi Tạo & Dựng Hình`
| # | Nút bấm | Chức năng cốt lõi |
|---|---|---|
| **01** | **Khởi Tạo Chuẩn Cầu** | Nạp 10 Shared Parameters (`HTC_*`), tạo 5 vật liệu BT `C10–C50`, tạo 3 View Filter màu 3D (`C30/C35/C50`) và tùy chọn sinh Mô hình Lab Cầu Hố Voi (3 Levels, 4 Grids, Bệ Mố M1). |
| **02** | **Đặt Cọc/Trụ VN-2000 CSV** | Đọc CSV tọa độ VN-2000 (`UTF-8 BOM`), hoán đổi `East_Y → +X`, `North_X → +Y` qua `GetTotalTransform()`, cảnh báo tự động nếu vượt ngưỡng `< 33 km`, xoay `Azimuth + Skew` và gán `Mark/WBS`. |
| **03** | **CAD DXF → Cầu 3D** | Chọn file CAD Link (`DWG/DXF`), lọc theo từng Layer để đặt Cọc (`Arc`), dựng Bệ Mố & Bê tông lót mở rộng `+100 mm` (`Floor.Create` + `IsCounterclockwise`) và xoay Thân trụ xiên. |
| **04** | **Tính Đá Kê Gối & Sole Plate** | Tính `Z_Pedestal`, `H_Pedestal (mm)` bù siêu cao `ic%`, tự cộng bản thép vát `25 mm` khi dốc dọc `> 1%`, kiểm toán TCVN 11823 (`150–600 mm`), đẩy vào Family Revit và xuất CSV trắc đạc. |

### Panel 2 — `02. Ván Khuôn, Cắt & QAQC`
| # | Nút bấm | Chức năng cốt lõi |
|---|---|---|
| **05** | **Mặt Cắt Trụ Xiên Skew** | Cắt đồng loạt Mặt cắt Ngang & Dọc trực giao theo góc xoay thực của Trụ/Mố (chiếu phẳng XY đảm bảo `Transform` trực chuẩn trên cầu dốc), tự áp `View Template`. |
| **06** | **Ván Khuôn Boolean 3D** | Tính diện tích ván khuôn Cầu (`m²`) theo `FaceNormal`, tự trừ vùng tiếp xúc (ví dụ Xà mũ – 2 Thân trụ) bằng `BooleanOperationsUtils.Difference`, ghi `HTC_Formwork_m2`, vẽ vỏ kiểm chứng `DirectShape` & xuất CSV. |
| **07** | **Auto-Join Kết Cấu Cầu** | Tự động Join & `SwitchJoinOrder` theo thứ tự ưu tiên Cầu (*Móng/Cọc → Thân Trụ/Mố → Xà mũ/Dầm → Bản mặt cầu*), nuốt cảnh báo bằng `IFailuresPreprocessor` và gộp 1 bước Undo (`Ctrl+Z`). |
| **08** | **Kiểm Toán QA/QC & BOQ** | Kiểm toán **Read-Only**: chấm điểm Model Health (Warnings, Imported CAD, In-Place), phát hiện thiếu WBS/Mark/Volume=0, thanh thép `> 11,700 mm`, tổng hợp BOQ 5D + **Hàm lượng thép thực (`kg/m³` bê tông Host — tránh bẫy `7,850 kg/m³`)**, click `ElementId` zoom 3D & xuất CSV BOM. |

---

## 2. Hướng Dẫn Cài Đặt (1 Phút — Chạy Cả Revit 2026 & 2027)

1. Cài đặt **pyRevit** (phiên bản mới nhất tương thích Revit 2026/2027) và **RevitLookup**.
2. Giải nén thư mục **`InfraBIM_Bridge.extension`** vào 1 thư mục cố định trên máy (ví dụ: `D:\BIM_Tools\InfraBIM_Bridge.extension`).
3. Mở Revit 2026 hoặc Revit 2027 → Vào Tab **pyRevit → pyRevit → Settings**.
4. Tại mục **Custom Extension Directories**, bấm **Add Folder** và chọn thư mục cha **`D:\BIM_Tools`** *(chọn thư mục chứa `InfraBIM_Bridge.extension`, không chọn bên trong nó)*.
5. Bấm **Save Settings and Reload** (hoặc nút **pyRevit → Reload**).
6. Tab **`InfraBIM Bridge`** với 8 nút bấm sẽ xuất hiện ngay trên thanh Ribbon!

---

## 3. Quy Trình Thử Nghiệm Nhanh (5 Phút) Với Dữ Liệu Mẫu Có Sẵn

> **Lưu ý an toàn:** Luôn chạy thử lần đầu trên **bản sao (copy) của mô hình Revit**, không chạy trực tiếp lên file sản xuất đang nộp!

1. Mở 1 dự án Revit Structural mới (Metric).
2. Bấm **`01. Khởi Tạo Chuẩn Cầu`** → Chọn tùy chọn **2** (Khởi tạo Chuẩn Cầu + Sinh Mô hình Lab Cầu Hố Voi).
3. Bấm **`02. Đặt Cọc/Trụ VN-2000 CSV`** → Chọn **file mẫu 28 Cọc Cầu Hố Voi** trong `resources/` để test đặt cọc hàng loạt.
4. Vào `Insert → Link CAD` (đơn vị `Millimeters`), nạp file `resources/sample_MatBang_CauHoVoi_CAD.dxf`, sau đó bấm **`03. CAD DXF → Cầu 3D`** để test dựng Cọc + Bệ Mố + Bê tông lót `+100mm` + Trụ xiên 15°.
5. Bấm **`06. Ván Khuôn Boolean 3D`**, **`07. Auto-Join Kết Cấu Cầu`** và **`08. Kiểm Toán QA/QC & BOQ`** để xem bảng tương tác HTML + click `ElementId` soi thẳng 3D.
