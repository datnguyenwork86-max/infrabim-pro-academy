// InfraBIM Pro Academy v2.0 — Master Projects (5 Real/Benchmark Datasets), Lesson Continuity, Mini Labs & 6 Full Engineering Sandboxes

const MASTER_PROJECTS = {
    bridge: {
        code: 'HTC-CAUHOVOI',
        name: 'Cầu Hố Voi — Km13+593.52 (Cao tốc TP.HCM – Thủ Dầu Một – Chơn Thành, PPP)',
        sub: 'Tập III.1 · Quyển III.1.6 · File mẫu: HTC-BCM-BR-KM13+593_CAUHOVOI-M3-D-ZZ-0001-[A2][C01].rvt',
        driveRoot: 'https://drive.google.com/drive/folders/1yH_6ali8HWAMlaqcCdl-w0SeO4Nv70SL',
        driveBtnLabel: 'Mở Thư Mục Tổng trên Drive',
        svg: 'vnc_br02_master',
        csvName: 'HTC_CauHoVoi_ToaDo_THKL_DesignBasis.csv',
        csvContent: 'Nhom,HangMuc,DonVi,KhoiLuong_ThongSo,GhiChu\nTONG QUAN,So do nhip & Loai dam,-,1x33.0m (16 dam I33 cang truoc),Chieu dai toan cau 56.858m; Be rong B=25.0m\nTOA DO M1,Tam G Mo M1 (VN-2000),m,"X=1223541.340; Y=605926.814",17 coc khoan nhoi D1000 (1..17)\nTOA DO M2,Tam G Mo M2 (VN-2000),m,"X=1223575.894; Y=605911.644",11 coc khoan nhoi D1000 (1..11)\nKCPT,Be tong 16 dam I33 C50,m3,233.789,Thep D<=10: 13.342t; D<=18: 11.795t; Cap 12.7mm: 2.505t\nKCPT,Goi cao su 350x450x78mm,bo,32,Bu long D16: 128 bo; Hop chot co dinh/di dong: 16/16\nKCPT,Be tong Ban mat cau C35,m3,152.999,Cot thep BMC: 26.404 tan\nKCPT,Dam ngang C35,m3,20.440,Cot thep dam ngang: 7.640 tan\nKCPT,Tam van khuon BT C25,ck,930,23.306 m3 be tong C25\nKCPT,Khe co gian rang luoc,m,49.200,Lan can BT C25: 34.558 m3; Thoat nuoc: 6 nap gang D150\nKCPD,Be tong Be mo M1-M2 C30,m3,851.855,Be tong than/dinh/tuong canh C30: 699.309 m3 (Tong 1551.16 m3)\nKCPD,Cot thep Mo M1-M2,tan,147.069,D<=10: 0.268t; D<=18: 49.539t; D>18: 97.261t\nKCPD,28 Coc khoan nhoi D1000 C30,m3,994.728,Tong chieu dai khoan 1296.39m; Cot thep coc: 110.230 tan\nKCPD,Ong sieu am D65.1 / D114.3,m,3984.15 / 1300.05,Cut noi: 588 / 196 cai; Nap day: 168 / 56 cai\nKCPD,Coc noi thep co khi (Coupler),bo,5376,D32-D32-25: 528; D32-D25: 816; D25-D20: 1344; D20-D20: 2688\nKCK,Ban qua do 8m C25,m3,136.885,Cot thep: 26.138 tan; Gia co taluy: 4346 tam BTXM\n',
        folders: [
            { code: '01. TONG QUAN', title: 'Tổng quan, Bình đồ, Trắc dọc & Tọa độ VN-2000', url: 'https://drive.google.com/drive/folders/1bkcaqocYP8iZ7ePExMXULMe9EJXB7xhY', files: ['1. BTC CAU HO VOI_1x33.DWG', '2.TRAC DOC - CAU HO VOI.dwg', 'MB DINH VI CAU HO VOI.dwg', 'TOA DO CAU HO VOI.xlsx (M1: 17 cọc, M2: 11 cọc)'], lessons: 'Bài 2.0–2.2, 1.1–1.4, 5.1–5.3' },
            { code: '02. KCPD', title: 'Kết cấu Phần dưới (Cọc D1000, Mố M1–M2, Bản quá độ 8m)', url: 'https://drive.google.com/drive/folders/1yFlDhqRnB89DRm6A_3TRGVH3Uj2Xhzts', files: ['01.CKN (28 cọc D1000 + ống siêu âm + 5,376 cóc nối)', '03.MO CAU HO VOI (M1, M2 C30)', '03.BAN QUA DO 8M (HO VOI)', '02. DUONG DAU CAU HO VOI'], lessons: 'Bài 2.3–2.6, 2.9–2.10' },
            { code: '03. KCPT', title: 'Kết cấu Phần trên (16 Dầm I33 Căng trước, BMC, Dầm ngang)', url: 'https://drive.google.com/drive/folders/1I2-f2TyJVNJ381SDktHr7sjKDiV04Wlo', files: ['DAM I33 CANG TRUOC (16 dầm C50)', 'BAN MAT CAU (C35)', 'Dam ngang_HO VOI (C35)', 'TAM VAN KHUON (930 tấm C25)'], lessons: 'Bài 2.7–2.8' },
            { code: '04. KCK', title: 'Kết cấu Khác (Khe co giãn C50, Gối cầu, Lan can, Thoát nước)', url: 'https://drive.google.com/drive/folders/1_jsLmSghDIsbs4nwnsVOX0C5X7ksqj9D', files: ['1. Khe co gian FINAL (49.2m · KCG-C50)', '2. Goi cau (32 gối 350×450×78mm)', '3. Lan can (C25)', '4. Thoat nuoc (6 nắp gang D150)'], lessons: 'Bài 2.3B, 2.9, 5.7' },
            { code: '05. TCTC', title: 'Tổ chức Thi công (Đào hố móng, Vòng vây, Lao lắp, Đổ BMC)', url: 'https://drive.google.com/drive/folders/1I5r7oPg6ZAIRXoy1hL5re23w5k4WV6CQ', files: ['00. MB CONG TRUONG HO VOI.dwg', '01. TCTC CHU DAO MO-VONG VAY.dwg', '03. TCTC KET CAU NHIP.dwg', '05. TC BMC.dwg & 06. TCTC GO LAN CAN.dwg'], lessons: 'Bài 2.11–2.12, 3.11, 6.5' },
            { code: '06. THKL', title: 'Tổng hợp Khối lượng Gốc (Đối soát BOQ Revit vs TKKT)', url: 'https://drive.google.com/drive/folders/1vbbGdPpEwL1XwfALoB00FWQySW9qqgQe', files: ['0. THKL CAU HO VOI.xlsx (Toàn cầu)', '0. THKL KCPD.xlsx & 0. THKL KCPT.xlsx', '0. THKL KCK.xlsx & 0. THKL TCTC.xlsx', 'THKL HO VOI.pdf'], lessons: 'Bài 2.13, 5.8 (Đối soát BOQ)' },
            { code: '07. PDF', title: 'Bộ Hồ Sơ Thiết Kế Kỹ Thuật PDF Đầy Đủ (Quyển III.1.6)', url: 'https://drive.google.com/drive/folders/15K2MX5M-V4auElVjB0iExOcCs1Hf1SCB', files: ['Q.III.1.6 HO SO THIET KE CAU HO VOI .pdf (25.7 MB — Đọc kích thước, cao độ & bố trí thép chi tiết)'], lessons: 'Tra cứu toàn khóa' }
        ],
        coords: [
            { pt: 'Mố M1 (Tâm G)', e: 'X = 1,223,541.340', n: 'Y = 605,926.814', z: '17 cọc D1000', note: 'Góc F1(1223534.505, 605916.242) → F4' },
            { pt: 'Mố M2 (Tâm G)', e: 'X = 1,223,575.894', n: 'Y = 605,911.644', z: '11 cọc D1000', note: 'Góc F1(1223572.068, 605899.756) → F4' },
            { pt: 'Nhịp 1×33.0m', e: 'L = 56.858 m', n: 'B = 25.0 m', z: '16 dầm I33', note: '32 gối cao su 350×450×78mm · 49.2m KCG' }
        ],
        boq: [
            { item: '16 Dầm I33 Căng trước (C50)', conc: '233.79 m³', steel: '25.14 tấn (+2.51t cáp 12.7)', extra: '32 gối cao su 350×450×78' },
            { item: 'Bản mặt cầu + Dầm ngang (C35)', conc: '173.44 m³', steel: '34.04 tấn', extra: '930 tấm ván khuôn BT C25' },
            { item: 'Mố M1 & M2 — Bệ + Thân + Cánh (C30)', conc: '1,551.16 m³', steel: '147.07 tấn', extra: 'Bê tông lót C10: 47.95 m³' },
            { item: '28 Cọc khoan nhồi D1000 (C30)', conc: '994.73 m³', steel: '110.23 tấn', extra: '5,376 cóc nối thép · 5,284m ống siêu âm' },
            { item: 'Bản quá độ 8m + Lan can (C25)', conc: '171.44 m³', steel: '28.84 tấn', extra: '4,346 tấm gia cố taluy · 6 nắp thoát nước' }
        ],
        specs: [
            { k: 'Tên file ISO 19650 thật', v: 'HTC-BCM-BR-KM13+593_CAUHOVOI-M3-D-ZZ-0001-[A2][C01].rvt' },
            { k: 'Cọc khoan nhồi & Coupler', v: '28 cọc D1000 (L tổng 1,296.39m) · 528 cóc D32-D32-25 · 816 cóc D32-D25 · 1,344 D25-D20 · 2,688 D20-D20' },
            { k: 'Ống siêu âm kiểm tra cọc', v: '3,984.15 m ống D65.1 (588 cút, 168 nắp) + 1,300.05 m ống D114.3 (196 cút, 56 nắp)' },
            { k: 'Link Hồ sơ Gốc Google Drive', v: 'Đã kết nối trực tiếp 7 thư mục HS TKKT (01. TONG QUAN → 07.PDF) để học viên mở & tải bản vẽ thật' }
        ]
    },
    bridge2: {
        code: 'HTC-SUOICHO-N2',
        name: 'Cầu Suối Chợ Nhánh 2 (KM7+677.65) — 3 Nhịp Có Trụ T1–T2 (18.6 + 24.54 + 18.6m)',
        sub: 'Dự án Cao tốc TP.HCM – Thủ Dầu Một – Chơn Thành (Bình Dương) · Bước TKKT · 21 Dầm I C50 · 2 Trụ T1–T2 · 20 Cọc',
        svg: 'suoi_cho_master',
        driveRoot: 'https://drive.google.com/drive/folders/1wPf-wZTH5W52t4xsVUAzfeAExXVEseNV',
        driveBtnLabel: 'Mở Thư Mục Tổng trên Drive',
        boqUrl: 'https://drive.google.com/file/d/19M0bwJ_Q-LENvxKJVnxEkNP5HcvhVEob/view',
        boqLabel: '0. THKL CAU SUOI CHO N2.xlsx',
        coordUrl: 'https://drive.google.com/file/d/1ipIeY1XDxQ89s8HH3ubRuxEtD6uX_6P3/view',
        coordLabel: 'TOA DO COC VÀ BE MO TRU_N2.xlsx',
        csvName: 'HTC_SUOICHO_N2_VN2000_Coordinates.csv',
        csvContent: 'Point_ID,Role,VN2000_X_m,VN2000_Y_m,Piles_Count,Notes\nM1-5,Tam Mo M1,1218292.917,608510.990,6,Mo M1 BT C30 (6 coc)\nT1-5,Tam Tru T1,1218309.300,608501.596,4,Tru giua T1 BT C30 + Xa mu + 4 coc\nT2-5,Tam Tru T2,1218330.537,608488.782,4,Tru giua T2 BT C30 + Xa mu + 4 coc\nM2-5,Tam Mo M2,1218346.500,608478.657,6,Mo M2 BT C30 (6 coc)\n',
        folders: [
            { code: '00. TM, MUC LUC', title: 'Thuyết minh & Mục lục TKKT', lessons: 'Bài 2.0–2.1', url: 'https://drive.google.com/drive/folders/159U8WJKHMBRZVGGY1X3Vk6yeU4o0Q7uP', files: ['Thuyết minh thiết kế Cầu Suối Chợ N2', 'Danh mục bản vẽ TKKT Quyển III.1.2/III.1.3'] },
            { code: '01. Gen-N2', title: 'Tổng quan, Bình đồ, Trắc dọc & Tọa độ', lessons: 'Bài 2.1–2.2', url: 'https://drive.google.com/drive/folders/1MG7fVdLipqS2IBHusgBhCQ1lGGfYICmE', files: ['TOA DO COC VÀ BE MO TRU_N2.xlsx (20 cọc)', 'BD,TD,BTC_N2.pdf (Sơ đồ 18.6+24.54+18.6m)'] },
            { code: '02. Sub', title: 'Kết cấu Phần dưới (Mố M1–M2, Trụ T1–T2, 20 Cọc)', lessons: 'Bài 2.3–2.6', url: 'https://drive.google.com/drive/folders/1GS416GPBt1_Ek9gmjW5T0VNIiTs8oNVu', files: ['03. TRU_N2 (Bệ, Thân, Xà mũ, Ụ chống xô)', '01.COC (20 cọc · 4,128 cóc nối) · MỐ_N2 · BQD 8m'] },
            { code: '03. Sup', title: 'Kết cấu Phần trên (21 Dầm I, BMC, Bản LT nhiệt)', lessons: 'Bài 2.7–2.9', url: 'https://drive.google.com/drive/folders/1N7f4avZyaIc7jkIS9GkApaxiHaDw_Oju', files: ['7 Dầm I24.54 C50 + 14 Dầm I18.6 C50', 'Bản mặt cầu C35 + Bản liên tục nhiệt + 708 tấm VK'] },
            { code: '04. Mis', title: 'Kết cấu Khác (42 Gối, KCG 50mm, Lan can)', lessons: 'Bài 2.3B, 2.9', url: 'https://drive.google.com/drive/folders/1dj3L8Pa3YEy5hChCf54IDy6d8vF9LuUV', files: ['42 Gối cao su (28×200×300×52 & 14×200×500×63)', '20.42m Khe co giãn răng lược 50mm · Lan can C25'] },
            { code: '05. Con', title: 'Trình tự Thi công (WBS & Đợt đổ)', lessons: 'Bài 2.10–2.12', url: 'https://drive.google.com/drive/folders/1e12wbBWhhHWgF2Hf9soUQYbqLKfv0Gi-', files: ['Trình tự thi công 20 cọc, M1–M2, T1–T2', 'Trình tự lao lắp 21 dầm I & đổ bản liên tục nhiệt'] },
            { code: '06. THKL', title: 'Tổng hợp Khối lượng Gốc (Mốc Đối Soát)', lessons: 'Bài 2.6, 2.13', url: 'https://drive.google.com/drive/folders/1BZmWLAXsoISDUvSa30dlZ9VL2o9j28vv', files: ['0. THKL CAU SUOI CHO N2.xlsx (Mốc BOQ)', 'Đối soát 279.55 m³ Trụ · 131.09 m³ Dầm · 4,128 Coupler'] },
            { code: 'PDF', title: 'Bộ Bản Vẽ PDF TKKT Phát Hành', lessons: 'Toàn khóa', url: 'https://drive.google.com/drive/folders/1hiGn4shrcm-TwS_DyCgUchtKUXvlFVg6', files: ['Bản vẽ PDF đầy đủ Cầu Suối Chợ Nhánh 2', 'Mốc đối chiếu Shop Drawing & BBS'] }
        ],
        boq: [
            { item: '21 Dầm I C50 (7×I24.54 + 14×I18.6)', conc: '131.094 m³ C50', steel: '13.200t thép · 11.663t cáp 12.7', extra: '42 gối cao su (28×200×300×52 + 14×200×500×63)' },
            { item: 'BMC + Bản liên tục nhiệt + Dầm ngang', conc: '132.440 m³ C35', steel: '34.204t thép (BMC+LTN)', extra: '708 tấm ván khuôn C25 (20.14 m³) · 20.42m KCG 50mm' },
            { item: '2 Trụ giữa T1 & T2 (Bệ+Thân+Xà mũ)', conc: '279.546 m³ C30', steel: '21.001t thép (Trụ T1–T2)', extra: 'Ụ chống xô 0.576 m³ + 16 thanh chốt U5-R32 (L=650)' },
            { item: '2 Mố M1 & M2 (Bệ + Thân/Cánh)', conc: '468.852 m³ C30', steel: '38.855t thép (Mố M1–M2)', extra: 'Bản quá độ 8m · Lan can C25 (81.99 m³, 5.19t thép)' },
            { item: '20 Cọc Khoan Nhồi (6+4+4+6)', conc: '804.420 m³ C30', steel: '137.701t thép cọc', extra: '4,128 cóc nối (576 D32-32-25, 384 D28-25, 960 D25-20, 2,208 D20-20)' }
        ],
        coords: [
            { pt: 'Tâm Mố M1 (M1-5)', e: '1,218,292.917', n: '608,510.990', z: '6 cọc', note: 'Mố đầu tuyến Cầu Suối Chợ N2' },
            { pt: 'Tâm Trụ T1 (T1-5)', e: '1,218,309.300', n: '608,501.596', z: '4 cọc', note: 'Trụ giữa T1 (Nhịp 18.6m / 24.54m) — Thực hành Bài 2.4' },
            { pt: 'Tâm Trụ T2 (T2-5)', e: '1,218,330.537', n: '608,488.782', z: '4 cọc', note: 'Trụ giữa T2 (Nhịp 24.54m / 18.6m) — Thực hành Bài 2.4' },
            { pt: 'Tâm Mố M2 (M2-5)', e: '1,218,346.500', n: '608,478.657', z: '6 cọc', note: 'Mố cuối tuyến Cầu Suối Chợ N2' }
        ],
        specs: [
            { k: 'Sơ đồ nhịp & Quy mô', v: '3 nhịp giản đơn liên tục nhiệt: 18.6 + 24.54 + 18.6m · Chiều dài cầu L = 75.592m · Bề rộng B = 10.5m' },
            { k: 'Điểm học thuật cốt lõi (Trụ T1–T2)', v: 'Bổ sung đầy đủ Bệ trụ (150.26 m³), Thân trụ (59.74 m³), Xà mũ (68.97 m³), Ụ chống xô & 16 chốt U5-R32 cho Bài 2.4' },
            { k: 'Bản liên tục nhiệt & 2 cỡ Dầm I', v: 'Thực hành Adaptive Family co giãn 2 cỡ dầm I18.6 & I24.54 và đổ Bản liên tục nhiệt C35 (11.124 m³) trên đỉnh T1–T2' },
            { k: 'Ống siêu âm & 4,128 Cóc nối thép', v: '3,236.84m ống D65.1 + 1,058.95m ống D114.3 · Bổ sung cỡ nối chuyển bậc D28-D25 (384 bộ) vào Lookup Table Bài 2.6' }
        ]
    },
    steel_bridge: {
        code: 'FHWA-STEEL-3SPAN',
        name: 'Cầu Dầm Thép Liên Hợp 3 Nhịp Liên Tục — FHWA-IF-12-052 (Vol. 20 Benchmark Quốc Tế)',
        sub: 'Hồ sơ chuẩn mở AASHTO LRFD / FHWA Steel Bridge Design Handbook (Design Example 1: 42.67 + 53.34 + 42.67m)',
        svg: 'steel_composite_bridge',
        driveRoot: 'https://www.aisc.org/nsba',
        driveBtnLabel: 'Mở Cổng Tài Liệu NSBA / AISC Chính Thức',
        csvName: 'FHWA_IF_12_052_SteelCompositeBridge_Specs.csv',
        csvContent: 'Group,Item,Unit,Value,Standard_Note\nLayout,Span_Arrangement,m,42.67 + 53.34 + 42.67,Total L=138.68m (140-175-140 ft balanced 0.8 ratio)\nCrossSection,Bridge_Width,m,13.41,4 Steel Plate I-Girders @ 3.66m spacing\nDeck,Composite_Concrete_Deck,mm,215,Concrete C35/C40 + 50mm haunch\nSteel,Plate_Girders_ASTM_A709_Gr50,ton,318.5,Web 1750x14mm; Flanges 450-550mm x 25-55mm\nConnections,Bolted_Field_Splices,set,16,Located at ~0.2L inflection points; M24 Grade 10.9\nBracing,K_Cross_Frames_And_Stiffeners,ton,48.2,Spaced @ 6.0m + Bearing Stiffeners\nShear,Shear_Studs_D22x150,pcs,5840,3 studs/row @ 150-350mm spacing\n',
        folders: [
            { code: 'NSBA / FHWA VOL.20', title: 'Steel Bridge Design Handbook — Design Example 1 (3-Span I-Girder)', url: 'https://www.aisc.org/nsba', files: ['FHWA-IF-12-052 Vol.20: Thuyết minh tính toán & Kích thước chi tiết 3 nhịp liên tục', 'Bảng quy cách bản cánh/bụng thay đổi & Sườn tăng cứng'], lessons: 'Bài 2.8B, 6.3' },
            { code: 'AASHTO LRFD', title: 'Tiêu chuẩn Cầu Dầm Thép Liên Hợp & Mối nối Field Splice', url: 'https://www.aisc.org/nsba/design-and-estimation-resources/steel-bridge-design-handbook/', files: ['Chi tiết mối nối Bu-lông cường độ cao (Bolted Field Splice tại 0.2L)', 'Quy cách bố trí Đinh neo chống cắt Shear Studs D22'], lessons: 'Bài 2.8B' }
        ],
        coords: [
            { pt: 'Nhịp biên 1 & 3', e: 'L = 42.67 m (140 ft)', n: 'B = 13.41 m (44 ft)', z: '4 Dầm I thép', note: 'Tỷ lệ nhịp biên/nhịp giữa = 0.80 tối ưu mô-men' },
            { pt: 'Nhịp giữa 2', e: 'L = 53.34 m (175 ft)', n: 'Tim dầm @ 3.66 m', z: 'H_web = 1,750 mm', note: 'Liên kết ngang K-Frame @ 6.0m' },
            { pt: 'Mối nối Splice', e: 'Tại ~0.2L từ Trụ', n: '16 bộ Field Splice', z: 'Bu-lông M24 10.9', note: 'Kiểm tra Clash với thép đáy bản mặt cầu' }
        ],
        boq: [
            { item: '4 Dầm Thép I Tổ Hợp (ASTM A709 Gr50)', conc: '—', steel: '318.50 tấn thép tấm', extra: 'Cánh dày 25–55mm · Bụng 1750×14mm' },
            { item: 'Hệ K-Frame, Sườn tăng cứng & Field Splice', conc: '—', steel: '48.20 tấn + 16 bộ Splice', extra: '5,840 đinh neo Shear Studs D22×150mm' },
            { item: 'Bản mặt cầu liên hợp BTCT dày 215mm', conc: '428.60 m³ C35', steel: '64.30 tấn cốt thép', extra: 'Hàm lượng thép BMC: 150 kg/m³' }
        ],
        specs: [
            { k: 'Nguồn hồ sơ chuẩn quốc tế', v: 'FHWA-IF-12-052 (Federal Highway Administration — Steel Bridge Design Handbook Vol. 20, công khai miễn phí)' },
            { k: 'Định mức thép kết cấu cầu thép', v: '366.7 tấn / 1,859.7 m² mặt cầu ≈ 197 kg/m² (chưa kể lan can & phụ kiện) — mốc đối chiếu chuẩn!' },
            { k: 'Mục tiêu thực hành Revit Steel', v: 'Áp dụng trực tiếp cho Bài 2.8B: dựng dầm thép phân đoạn, Plates, Stiffeners, Cross-Frame, Shear Studs & xuất SMLX.' }
        ]
    },
    openbim_ifc43: {
        code: 'BSI-IFC43-INFRA',
        name: 'Kho Mô Hình OpenBIM IFC 4.3 Chính Thức (buildingSMART: Viadotto Acerno & Chesapeake Bridge-Tunnel)',
        sub: 'Tập dữ liệu kiểm chuẩn quốc tế IFC 4.3 ADD2 (ISO 16739-1:2024) cho Cầu, Đường, Tim tuyến IfcAlignment & Địa chất',
        svg: 'ifc43_schema',
        driveRoot: 'https://github.com/buildingSMART/IFC4.x-IF',
        driveBtnLabel: 'Mở Kho GitHub buildingSMART Chính Thức',
        csvName: 'buildingSMART_IFC43_Bridge_Mapping_Checklist.csv',
        csvContent: 'Revit_Category,IFC43_Entity,PredefinedType,Required_Pset,Sample_Model_Ref\nBridge Abutments,IfcBridgePart,ABUTMENT,Pset_BridgeCommon,Viadotto Acerno\nBridge Piers,IfcBridgePart,PIER,Pset_BridgeCommon,Viadotto Acerno\nBridge Framing,IfcBeam,GIRDER_SEGMENT,Pset_BeamCommon,Chesapeake Bridge-Tunnel\nBridge Decks,IfcBridgePart,DECK,Pset_BridgeCommon,Viadotto Acerno\nBridge Bearings,IfcBearing,ELASTOMERIC,Pset_BearingCommon,IFC4.3 Certification\nAlignment,IfcAlignment,USERDEFINED,IfcLinearPlacement,IFC4.x-spec-models\n',
        folders: [
            { code: 'IFC4.x-IF', title: 'buildingSMART Implementers Forum (Viadotto Acerno Bridge & Road)', url: 'https://github.com/buildingSMART/IFC4.x-IF', files: ['Mô hình cầu cạn Viadotto Acerno chuẩn IFC 4.3 đầy đủ phân bộ', 'Các tập thử nghiệm hành lang đường bộ (MINnD / Road Corridors)'], lessons: 'Bài 6.7, 6.8' },
            { code: 'CERT-DATASETS', title: 'buildingSMART Official Certification Datasets (IFC 4.3.2.0)', url: 'https://github.com/buildingSMART/Certification-datasets', files: ['Bộ dữ liệu kiểm chuẩn phần mềm chứng nhận IFC 4.3 ADD2', 'Dùng đối chiếu khi kiểm toán file xuất từ Revit 2024–2026'], lessons: 'Bài 3.12, 6.7' },
            { code: 'SPEC-MODELS', title: 'buildingSMART Specification Models (Alignment & Georeferencing)', url: 'https://github.com/buildingSMART/IFC4.x-specification-models', files: ['Mẫu chuẩn IfcAlignment (Horizontal, Vertical, Cant/Siêu cao)', 'Mẫu IfcProjectedCRS cho định vị tọa độ quốc gia GIS/VN-2000'], lessons: 'Bài 2.2, 6.7' },
            { code: 'COMMUNITY-CBBT', title: 'Community Sample Test Files (Chesapeake Bay Bridge-Tunnel IFC 4.3)', url: 'https://github.com/buildingsmart-community/Community-Sample-Test-Files', files: ['Mô hình thực tế Chesapeake Bay Bridge-Tunnel xuất chuẩn IFC 4.3', 'Thử nghiệm mở đọc trên BIMvision / Solibri / Bonsai'], lessons: 'Bài 6.7, 6.8' }
        ],
        coords: [
            { pt: 'Schema Chuẩn', e: 'IFC 4.3.2.0 (ADD2)', n: 'ISO 16739-1:2024', z: 'OpenBIM Infra', note: 'Hỗ trợ bản địa IfcBridge, IfcRoad, IfcAlignment' },
            { pt: 'Geo-Referencing', e: 'IfcProjectedCRS', n: 'IfcMapConversion', z: 'Survey Point', note: 'Bảo toàn tuyệt đối tọa độ quốc gia VN-2000 / UTM' },
            { pt: 'Trình kiểm toán', e: 'BIMvision / Solibri', n: 'IDS Validation', z: '0% Proxy', note: 'Xác thực 100% Property Sets trước khi bàn giao' }
        ],
        boq: [
            { item: 'IfcBridge → IfcBridgePart.SUBSTRUCTURE', conc: 'Mố / Trụ / Cọc', steel: 'IfcReinforcingBar', extra: 'Pset_BridgeCommon + WBS_Pour_Sequence' },
            { item: 'IfcBridge → IfcBridgePart.SUPERSTRUCTURE', conc: 'Dầm / Bản mặt cầu', steel: 'IfcTendon (Cáp PT)', extra: 'IfcBearing (Gối cầu) + Expansion Joint' },
            { item: 'IfcAlignment + IfcRoad', conc: 'Tim tuyến & Nền đường', steel: '—', extra: 'IfcLinearPlacement (Định vị theo Station)' }
        ],
        specs: [
            { k: '100% Nguồn Mở Chính Thống', v: 'Trực tiếp từ tổ chức tiêu chuẩn quốc tế buildingSMART International trên GitHub (tải miễn phí vĩnh viễn).' },
            { k: 'Ứng dụng thực hành trực tiếp', v: 'Học viên tải file .ifc cầu thật về mở trên BIMvision/Revit để soi cấu trúc chuẩn quốc tế và so sánh với file xuất từ Cầu Hố Voi!' }
        ]
    },
    building: {
        code: 'VNC-TW01 + SNOWDON',
        name: 'Tháp Hỗn Hợp VNC-TW01 (25 Tầng + 2 Hầm) & Dự Án Mẫu Chính Hãng Autodesk Snowdon Towers',
        sub: 'Dự án xuyên suốt Khóa 4 (Revit Kết Cấu Building LOD 350–400) kết hợp file mẫu đa bộ môn chính thức Revit 2024–2026',
        driveRoot: 'https://help.autodesk.com/view/RVT/2025/ENU/?guid=GUID-61EF2F22-3A1F-4317-B925-1E85F138BE88',
        driveBtnLabel: 'Tải Autodesk Snowdon Towers Chính Hãng',
        svg: 'building_frame',
        csvName: 'VNC-TW01_Design_Basis_And_BOQ.csv',
        csvContent: 'Item,Spec,Concrete_m3,Rebar_Ton,Ratio_Check,Note\nDiaphragm_Wall,Panel 3-6m x 800mm x 28m,4480,627.2,140 kg/m3,Co Coupler Box cho san ham B1-B2\nBored_Piles_Barrett,Coc D1200/Barrett 2.8x0.8m,3850,462.0,120 kg/m3,C40 + Ong sieu am D60/D114\nBasement_B2_B1,Dai mong + San ham B1-B2,3120,456.0,95 kg/m2,Top-Down + Kingpost H400\nTransfer_Floor_L04,Dam chuyen 800x2000 + San 400,1980,318.0,160 kg/m3 (Dam 280),Be tong khoi lon C50 + Coupler D32-D40\nTypical_L05_L25,21 tang dien hinh (42000m2),13440,2394.0,57 kg/m2,Cot 900x900 C50 + San phang PT 220mm\n',
        folders: [
            { code: 'SNOWDON OFFICIAL', title: 'Autodesk Revit Official Sample: Snowdon Towers (Structural + Arch + MEP)', url: 'https://help.autodesk.com/view/RVT/2025/ENU/?guid=GUID-61EF2F22-3A1F-4317-B925-1E85F138BE88', files: ['Snowdon Towers Sample Structural.rvt (Có sẵn tại C:\\Program Files\\Autodesk\\Revit\\Samples\\)', 'Link đầy đủ Arch / HVAC / Plumbing / Electrical để thực hành CBWD & Clash'], lessons: 'Bài 4.1–4.6, 4.12' },
            { code: 'VNC-01. SUB', title: 'Gói Phần Ngầm Tháp VNC-TW01 (Tường vây D800, Cọc Barrett & Top-Down)', url: 'https://help.autodesk.com/view/RVT/2025/ENU/?guid=GUID-61EF2F22-3A1F-4317-B925-1E85F138BE88', files: ['Tường vây 800mm × 28m chia Panel 3–6m + Hộp Coupler Box', 'Hệ chống tầng hầm Kingpost H400 & Shoring Strut 4D'], lessons: 'Bài 4.2, 4.9' },
            { code: 'VNC-02. TOWER', title: 'Gói Thân Tháp VNC-TW01 (Lõi cứng, Dầm chuyển L04 & Sàn PT 220mm)', url: 'https://help.autodesk.com/view/RVT/2025/ENU/?guid=GUID-61EF2F22-3A1F-4317-B925-1E85F138BE88', files: ['Tầng chuyển L04: Dầm 800×2000mm C50 (thép D32–D40)', 'Sàn phẳng cáp DƯL 220mm + Shear Studs + Phối hợp lỗ mở MEP CBWD'], lessons: 'Bài 4.1, 4.3–4.8' }
        ],
        coords: [
            { pt: 'Hầm B2 – B1', e: '-7.800 m', n: 'Tường vây D-Wall', z: '800mm × 28m', note: 'Chia Panel 3.0–6.0m + Kingpost/Strut' },
            { pt: 'Tầng chuyển L04', e: '+16.500 m', n: 'Dầm chuyển C50', z: '800×2000mm', note: 'Đỡ toàn bộ cột tháp 21 tầng trên' },
            { pt: 'Tầng điển hình', e: 'L05 – L25', n: 'Cột 900×900 / Sàn 220', z: 'C50 / C35', note: 'Cột 24D32 Coupler + Sàn phẳng PT & Shear Studs' }
        ],
        boq: [
            { item: 'Tường vây D800 & Cọc Barrett (C40)', conc: '8,330 m³', steel: '1,089.2 tấn', extra: '120–140 kg/m³ · Coupler Box sàn hầm' },
            { item: '2 Tầng Hầm B2–B1 (Đài + Sàn + Vách)', conc: '3,120 m³', steel: '456.0 tấn', extra: '95.0 kg/m² sàn hầm · Top-Down 4D' },
            { item: 'Tầng Chuyển L04 (Dầm 800×2000 C50)', conc: '1,980 m³', steel: '318.0 tấn', extra: 'Dầm chuyển 260–310 kg/m³ · Coupler D32–D40' },
            { item: '21 Tầng Thân Tháp L05–L25 (42,000 m²)', conc: '13,440 m³', steel: '2,394.0 tấn', extra: '57.0 kg/m² sàn (Đạt chuẩn kinh tế 48–65)' }
        ],
        specs: [
            { k: 'Dự án mẫu Revit có sẵn trên máy', v: 'C:\\Program Files\\Autodesk\\Revit [2024–2026]\\Samples\\Snowdon Towers\\Snowdon Towers Sample Structural.rvt' },
            { k: 'Thứ tự Join BOQ chuẩn Building', v: 'Cột & Vách lõi (C50) cắt Dầm (C35) → Dầm cắt Sàn (C35)' },
            { k: 'Cốt thép & Coupler nhà cao tầng', v: 'Thép chủ cột D25–D32 nối Coupler so le 50% (>= 600mm), bẻ cổ chai <= 1:6, thanh cắt <= 11.7m' },
            { k: 'Ngưỡng QA/QC BOQ đối soát', v: 'Cột/Vách 160–250 kg/m³ · Dầm/Sàn 110–145 kg/m³ · Tầng điển hình 48–65 kg/m² sàn' }
        ]
    }
};

let activeBridgeCase = 'bridge';
let userPickedBridgeCase = false;

function switchBridgeCase(key) {
    activeBridgeCase = key;
    userPickedBridgeCase = true;
    renderProjectBrief();
}

function getProjectForCourse(courseId) {
    if (courseId === 'building') return MASTER_PROJECTS.building;
    if (courseId === 'advanced_infra' && !userPickedBridgeCase) return MASTER_PROJECTS.openbim_ifc43;
    return MASTER_PROJECTS[activeBridgeCase] || MASTER_PROJECTS.bridge;
}

function getLessonContinuity(courseId, lessonId) {
    const F = {
        root: { url: 'https://drive.google.com/drive/folders/1yH_6ali8HWAMlaqcCdl-w0SeO4Nv70SL', lb: 'Drive: Cầu Hố Voi' },
        f01: { url: 'https://drive.google.com/drive/folders/1bkcaqocYP8iZ7ePExMXULMe9EJXB7xhY', lb: 'Mở 01. TONG QUAN' },
        f02: { url: 'https://drive.google.com/drive/folders/1yFlDhqRnB89DRm6A_3TRGVH3Uj2Xhzts', lb: 'Mở 02. KCPD' },
        f03: { url: 'https://drive.google.com/drive/folders/1I2-f2TyJVNJ381SDktHr7sjKDiV04Wlo', lb: 'Mở 03. KCPT' },
        f04: { url: 'https://drive.google.com/drive/folders/1_jsLmSghDIsbs4nwnsVOX0C5X7ksqj9D', lb: 'Mở 04. KCK' },
        f05: { url: 'https://drive.google.com/drive/folders/1I5r7oPg6ZAIRXoy1hL5re23w5k4WV6CQ', lb: 'Mở 05. TCTC' },
        f06: { url: 'https://drive.google.com/drive/folders/1vbbGdPpEwL1XwfALoB00FWQySW9qqgQe', lb: 'Mở 06. THKL' },
        f07: { url: 'https://drive.google.com/drive/folders/15K2MX5M-V4auElVjB0iExOcCs1Hf1SCB', lb: 'Mở 07. PDF TKKT' },
        fhwa: { url: 'https://www.aisc.org/nsba', lb: 'Mở Nguồn FHWA / NSBA' },
        bsi: { url: 'https://github.com/buildingSMART/IFC4.x-IF', lb: 'Mở GitHub buildingSMART IFC 4.3' },
        snow: { url: 'https://help.autodesk.com/view/RVT/2025/ENU/?guid=GUID-61EF2F22-3A1F-4317-B925-1E85F138BE88', lb: 'Tải Autodesk Snowdon Towers' }
    };
    const map = {
        'bridge:2.0': { i: '01. TONG QUAN & 07. PDF Cầu Hố Voi (Quyển III.1.6) + Quy chuẩn QĐ 258/QĐ-TTg', t: 'Thiết lập Bridge Template (.rte): Units mm/m (Hòn Dấu), Infrastructure Bridge Categories, Vật liệu C10–C50 & View Templates', o: 'File InfraBIM_Bridge_TCVN.rte dùng làm nền tảng cho toàn bộ Bài 2.1 → 2.14', d: F.f01 },
        'bridge:2.1': { i: 'Bridge Template (.rte) từ Bài 2.0 & 01. TONG QUAN Cầu Hố Voi (1×33m, L=56.858m, B=25m)', t: 'Thiết lập Shared Coordinates VN-2000 (M1/M2), 5 Worksets & tên file HTC-BCM-BR-KM13+593_CAUHOVOI', o: 'File Master Coordinates dùng chung cho toàn bộ Bài 2.2 → 2.14', d: F.f01 },
        'bridge:2.2': { i: 'TOA DO CAU HO VOI.xlsx & 2.TRAC DOC - CAU HO VOI.dwg (01. TONG QUAN)', t: 'Đồng bộ tim tuyến, trắc dọc & tọa độ VN-2000 Mố M1 (1223541.34, 605926.81) & M2 (1223575.89, 605911.64)', o: 'Hệ đường dẫn 3D chuẩn để định vị 28 cọc D1000, 2 Mố & 16 Dầm I33', d: F.f01 },
        'bridge:2.2B': { i: 'Alignment + Profile + Superelevation Civil 3D (.IMX)', t: 'Thực hành luồng AEC Collection: Civil 3D → InfraWorks Parametric Bridge → Publish Civil Structures → Import & Update Revit', o: 'Mô hình cầu cong Native Bridge Categories trong Revit có khả năng Update động khi đổi đường đỏ', d: F.f01 },
        'bridge:2.3': { i: '02. KCPD/03.MO CAU HO VOI + 04. KCK/2. Goi cau', t: 'Dựng Family Mố M1–M2 C30 (1,551.16 m³), tường cánh vát & Nested 32 Gối cao su 350×450×78mm (Shared=Yes)', o: 'Hình học Mố M1–M2 chuẩn sẵn sàng đặt hệ Đá kê gối bù siêu cao (Bài 2.3B)', d: F.f02 },
        'bridge:2.3B': { i: 'Mặt cắt ngang siêu cao + 04. KCK/2. Goi cau (32 gối HV / 42 gối Suối Chợ N2)', t: 'Tính chuỗi cao độ Z_Pedestal cho từng vị trí dầm G1–Gn, kiểm tra H_pedestal ≥ 150mm, thêm bản thép vát & xuất bảng trắc đạc', o: 'Bảng cao độ Đá kê gối & Gối cầu chính xác đến ±1mm trước khi đặt dầm', d: F.f04 },
        'bridge:2.4': { i: 'Cầu Suối Chợ N2 · 02. Sub/03. TRU_N2 (2 Trụ T1–T2: 279.55 m³ C30, 21.00t thép, 16 chốt U5-R32)', t: 'Dựng Trụ T1–T2, Bệ trụ (150.26 m³), Thân trụ (59.74 m³), Xà mũ (68.97 m³) bật Can Host Rebar = Yes & Kiểm tra va chạm 3D', o: 'Host bê tông Trụ T1–T2 chuẩn tọa độ VN-2000 khớp 06.THKL Cầu Suối Chợ N2', d: { url: 'https://drive.google.com/drive/folders/1yuRZoBL0X6l1Jb14_ZzCi4vSN_dx1uun', lb: 'Mở 03. TRU_N2 (Suối Chợ)' } },
        'bridge:2.4B': { i: 'Bảng tọa độ quỹ đạo cáp PT 12T15/19T15 & Host Xà mũ/Dầm chủ từ Bài 2.4', t: 'Dựng 3D PT Ducts (R_min ≥ 6–10m, đoạn thẳng đầu neo 600–1000mm), lồng Family Neo + Bursting Spiral Rebar & Check Clash 3D', o: 'Mô hình cáp DƯL 3D không va chạm & BOQ cáp chính xác có cộng đoạn kích căng', d: F.f03 },
        'bridge:2.5': { i: '02. KCPD/01.CKN (110.23t thép cọc) & 03. KCPT/BAN MAT CAU (26.40t thép)', t: 'Tạo Rebar Shape Family đai xoắn cọc D1000 & thép chữ U/L bản mặt cầu chuẩn TCVN/BS 8666 đồng bộ BBS', o: 'Thư viện Rebar Shape cho bảng thống kê đối soát 06. THKL', d: F.f02 },
        'bridge:2.6': { i: '02. KCPD/01.CKN & 06. THKL (528 cóc D32-D32-25, 816 D32-D25, 1,344 D25-D20, 2,688 D20-D20)', t: 'Dựng Coupler Family + Lookup Table cho 4 cỡ nối thép thật của Cầu Hố Voi, gắn End Treatment & Coupler Schedule', o: 'Khớp đúng 5,376 bộ cóc nối thép trên bảng 0. THKL CAU HO VOI.xlsx', d: F.f06 },
        'bridge:2.7': { i: 'Hố Voi (16×I33 C50: 233.79 m³) + Suối Chợ N2 (7×I24.54 + 14×I18.6 C50: 131.09 m³)', t: 'Dựng 1 Adaptive Family Dầm I (Always Vertical + Camber) tự co giãn cho cả I33, I24.54 & I18.6 + Dầm ngang C35 + Bản LT nhiệt', o: 'Hệ dầm I & ván khuôn BT C25 khớp 06.THKL cả 2 cầu trên tuyến Cao tốc HCM–Chơn Thành', d: { url: 'https://drive.google.com/drive/folders/1N7f4avZyaIc7jkIS9GkApaxiHaDw_Oju', lb: 'Mở 03. Sup (Suối Chợ N2)' } },
        'bridge:2.8': { i: 'Tim tuyến siêu cao tuyến Cao tốc HCM–Chơn Thành (mở rộng nhịp cầu lớn)', t: 'Dựng Adaptive Dầm Hộp Đúc Hẫng Parabol h(x) xoay Rotation Angle = atan(ic/100) kèm lõi Void cắt rỗng', o: 'Làm chủ kỹ thuật Loft 2 tiết diện biến thiên cho cầu vượt sông lớn', d: F.f03 },
        'bridge:2.8B': { i: 'Hồ sơ chuẩn quốc tế FHWA-IF-12-052 (Cầu Dầm Thép Liên Hợp 3 nhịp 42.67+53.34+42.67m)', t: 'Dựng Dầm I thép tổ hợp phân đoạn (Field Splice tại 0.2L), Sườn tăng cứng, K-Frame, Shear Studs D22 & xuất BOQ 7,850 kg/m³', o: 'Mô hình Cầu Thép Liên Hợp LOD 350–400 sẵn sàng xuất SMLX sang Advance Steel/Tekla', d: F.fhwa },
        'bridge:2.8C': { i: 'Thông số điển hình Cầu Cạn Metro & Vành Đai 3 (Đốt đúc sẵn 2.5–3.2m, 45–65 tấn)', t: 'Tách 3 dòng Adaptive Family đốt đúc sẵn (S0/Deviator/Typical), dựng Shear Keys, kiểm soát Weight_Ton & mã bãi đúc Match-Cast', o: 'Mô hình Cầu Cạn Segmental kiểm soát trọng lượng cẩu & trình tự lắp ghép 4D', d: F.f03 },
        'bridge:2.9': { i: '02. KCPD/01.CKN, 03.BAN QUA DO 8M & 04. KCK (Khe co giãn, Lan can, Thoát nước)', t: 'Dựng 28 cọc D1000 (3,984m ống D65.1 + 1,300m D114.3), Bản quá độ 8m, 49.2m KCG C50, Lan can C25 & 6 nắp thoát nước', o: 'Mô hình Cầu Hố Voi hoàn thiện 100% cấu kiện LOD 350', d: F.f04 },
        'bridge:2.9B': { i: 'Danh mục Công trình trên tuyến Cao tốc (Cống hộp 1–3 cửa, Hầm chui dân sinh & Tường chắn chữ L)', t: 'Tạo bộ 3 Parametric Family Cống hộp (Haunch + Slope + Skew), Tường đầu/cánh bám taluy & Tường chắn chữ L có Weep Holes', o: 'Thư viện Công trình trên tuyến tái sử dụng cho hàng chục km đường cao tốc', d: F.f02 },
        'bridge:2.10': { i: '07. PDF (Quyển III.1.6) & Mô hình thép Mố M1–M2 (147.07t) + 28 Cọc (110.23t)', t: 'Gán Partition theo đợt đổ (05. TCTC), gắn Bending Detail & xuất bản vẽ Shop Drawing + BBS + Coupler Schedule', o: 'Hồ sơ bản vẽ thi công cốt thép Cầu Hố Voi khớp thiết kế TKKT', d: F.f07 },
        'bridge:2.11': { i: 'Toàn bộ Family & 7 gói dữ liệu Cầu Hố Voi (HTC-BCM-BR-KM13+593)', t: 'Thiết lập 4 loại Parameter (Family/Project/Shared/Global), 1 file SharedParameters.txt Read-only & Type vs Instance', o: 'Hệ thống tham biến chuẩn GUID cho Uniclass (2.12) & Đối soát BOQ (2.13)', d: F.f05 },
        'bridge:2.12': { i: '05. TCTC (Trình tự thi công Mố/Nhịp/BMC/Lan can) & SharedParameters từ Bài 2.11', t: 'Gắn mã Uniclass 2015 & WBS đợt đổ theo đúng 05. TCTC cho M1, M2, 28 cọc, 16 dầm I33 & BMC', o: 'Dữ liệu chuẩn ISO 19650 để gom Multi-Category Schedule', d: F.f05 },
        'bridge:2.13': { i: '06. THKL/0. THKL CAU HO VOI.xlsx (Mốc đối soát thật toàn cầu)', t: 'Xuất Schedule Bê tông (2,953 m³), Thép (345+ tấn), 5,376 cóc nối & đối soát sai số < 2% với bảng 06. THKL', o: 'Bàn giao mô hình & BOQ Cầu Hố Voi đạt chuẩn phát hành [A2][C01]', d: F.f06 },
        'bridge:2.13B': { i: 'Mô hình LOD 350–400 đã hoàn thiện & 07. PDF mẫu Bố trí chung Cầu Hố Voi', t: 'Dàn bộ Bản vẽ Bố trí chung (1:200/1:50), gắn Spot Coordinate VN-2000 & cấu hình DWG Export Layer Mapping (Basis = Shared)', o: 'Bộ bản vẽ PDF/DWG chuẩn TCVN đúng tọa độ VN-2000 gửi Chủ đầu tư & Trắc đạc', d: F.f07 },
        'bridge:2.14': { i: 'Hồ sơ địa chất hố khoan, 04. KCK (Thoát nước, Lan can) & 02. KCPD (Bản quá độ 8m, Tứ nón)', t: 'Dựng Địa tầng đối chiếu mũi cọc, Profile 2D quét Sweep Bản mặt cầu/Lan can & Hố ga/Cống tròn tham biến Instance', o: 'Mô hình BIM Hạ tầng Cầu Đường khép kín 100% sẵn sàng phối hợp đường đầu cầu', d: F.f04 }
    };
    const key = `${courseId}:${lessonId}`;
    if (map[key]) return map[key];
    if (courseId === 'dynamo') return { i: 'Bảng tọa độ VN-2000 Cầu Hố Voi / Suối Chợ N2 (CSV/Excel) & Bridge Template Revit', t: 'Xây dựng Graph Dynamo tự động hóa hình học cầu cong, rải cọc/trụ/đá kê gối, địa tầng 3D & đóng gói Dynamo Player', o: 'Bộ công cụ .DYN tái sử dụng cho mọi dự án cầu đường giúp giảm 70% thao tác tay', d: F.f01 };
    if (courseId === 'advanced_infra') return { i: 'Kho mẫu OpenBIM IFC 4.3 buildingSMART (Viadotto Acerno / CBBT) & Cầu Thép FHWA-IF-12-052', t: 'Thực hành chuyên sâu Cầu Dây Văng, Nút giao Corridor, Midas/SOFiSTiK SBIM, Temporary Works 4D, Đốt K0 LOD 400 & IFC 4.3', o: 'Hồ sơ Đồ án Capstone 8 Cổng Nghiệm Thu chuẩn Principal Infra BIM quốc tế', d: F.bsi };
    if (courseId === 'pyrevit') return { i: 'TOA DO CAU HO VOI.xlsx (28 cọc D1000) + Mặt bằng CAD DXF Cầu Hố Voi & Suối Chợ N2', t: 'Viết script Python/pyRevit đặt tự động 28 cọc D1000, dựng Cọc/Trụ từ CAD DXF, tính Ván khuôn Boolean, rải 16 dầm I33 & tạo mặt cắt Mố/Trụ xiên', o: 'Đóng gói tool .pushbutton chạy trực tiếp trên file HTC-BCM-BR-KM13+593_CAUHOVOI.rvt (Revit 2024–2027)', d: F.f01 };
    if (courseId === 'csharp_api') return { i: 'Hồ sơ Cầu Hố Voi 1×33m (01. TONG QUAN, 02. KCPD, 06. THKL) & Cầu Suối Chợ N2 (Trụ T1–T2) + File DXF & Mô hình Lab', t: 'Phát triển Add-in C# .NET 8 Multi-Target (Revit 2024–2027): WPF MVVM/ProgressBar, CAD → Cọc/Trụ/BT Lót, Thép Trụ T1, Ván khuôn Boolean, Auto-Tag VN-2000 & IUpdater', o: 'Đóng gói trọn bộ InfraBIM_BridgeSuite.bundle + Ribbon thương mại cho phòng BIM Cầu Đường', d: F.f06 };
    if (courseId === 'coord') return { i: 'Bộ hồ sơ Cầu Hố Voi (File HTC-BCM-BR-KM13+593_CAUHOVOI-M3-D-ZZ-0001-[A2][C01].rvt + 05.TCTC)', t: 'Quản trị CDE ISO 19650, chạy Clash Detection (Thép mố vs Neo/Khe co giãn/Thoát nước), Audit Health & họp ICE', o: 'Phát hành hồ sơ thi công Cầu Hố Voi trạng thái [A2][C01] sạch 0 lỗi P1', d: F.f07 };
    return { i: 'Hồ sơ Design Basis Tháp VNC-TW01 (25 tầng + 2 hầm) & Dự án mẫu Autodesk Snowdon Towers', t: 'Triển khai kết cấu Building LOD 400, Coupler D32, CBWD MEP, Nhà xưởng Zamil, Scan-to-BIM & Auto-Join BOQ', o: 'Bộ bản vẽ thi công kết cấu & BOQ đối soát kg/m² chuẩn cho nhà cao tầng & công nghiệp', d: F.snow };
}

function renderProjectBrief() {
    const p = getProjectForCourse(activeCourseId);
    document.getElementById('proj-badge').textContent = `HỒ SƠ DỰ ÁN THẬT / CHUẨN MỞ · MÃ ${p.code}`;
    document.getElementById('proj-title').textContent = p.name;

    const foldersHtml = p.folders && p.folders.length ? `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2"><i class="fa-solid fa-folder-open text-indigo-600"></i> Cây Thư Mục Hồ Sơ Gốc (${p.folders.length} Gói INPUT Thực Tế)</h3>
                <a href="${p.driveRoot}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${p.driveBtnLabel || 'Mở Thư Mục Tổng'}</a>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                ${p.folders.map(f => `
                    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-300 transition-colors flex flex-col justify-between gap-2.5">
                        <div class="space-y-1.5">
                            <div class="flex items-center justify-between gap-1.5">
                                <span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-mono text-[10px] font-extrabold">${f.code}</span>
                                <span class="text-[10px] font-semibold text-teal-700">${f.lessons}</span>
                            </div>
                            <div class="text-xs font-extrabold text-slate-900">${f.title}</div>
                            <ul class="text-[11px] text-slate-600 space-y-0.5 list-disc pl-4">
                                ${f.files.map(fn => `<li class="leading-snug">${fn}</li>`).join('')}
                            </ul>
                        </div>
                        <a href="${f.url}" target="_blank" rel="noopener noreferrer" class="w-full py-1.5 px-2.5 rounded-lg bg-white hover:bg-indigo-600 hover:text-white text-indigo-700 border border-indigo-200 text-[11px] font-bold text-center transition-colors">
                            <i class="fa-solid fa-arrow-up-right-from-square mr-1"></i> Mở gói ${f.code}
                        </a>
                    </div>
                `).join('')}
            </div>
        </div>` : '';

    const boqHtml = p.boq && p.boq.length ? `
        <div class="bg-white rounded-2xl border border-emerald-200 p-5 shadow-xs space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2"><i class="fa-solid fa-scale-balanced text-emerald-600"></i> Bảng Tổng Hợp Khối Lượng Mốc Đối Soát BOQ (Ngưỡng Sai Số &lt; 2%)</h3>
                <span class="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 font-bold">Mốc đối soát QA/QC</span>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead><tr class="bg-slate-50 border-b text-[11px] font-bold text-slate-500"><th class="py-2 px-3">Hạng mục Kết cấu</th><th class="py-2 px-3">Bê tông</th><th class="py-2 px-3">Cốt thép / Thép hình</th><th class="py-2 px-3">Phụ kiện &amp; Ghi chú</th></tr></thead>
                    <tbody class="divide-y divide-slate-100">${p.boq.map(b => `<tr><td class="py-2 px-3 font-bold text-slate-900">${b.item}</td><td class="py-2 px-3 font-mono font-bold text-indigo-700">${b.conc}</td><td class="py-2 px-3 font-mono font-bold text-amber-700">${b.steel}</td><td class="py-2 px-3 text-slate-600">${b.extra}</td></tr>`).join('')}</tbody>
                </table>
            </div>
        </div>` : '';

    const bridgeSwitcherHtml = activeCourseId !== 'building' ? `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2.5">
            <div class="text-xs font-extrabold text-slate-800 flex items-center gap-2"><i class="fa-solid fa-shuffle text-indigo-600"></i> Chọn Hồ sơ Dự án Cầu Đường &amp; Hạ tầng để tra cứu (4 Bộ Hồ sơ Thật / Chuẩn Quốc tế):</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                <button onclick="switchBridgeCase('bridge')" class="px-3 py-2.5 rounded-xl text-xs font-extrabold text-left border transition-all ${p.code === 'HTC-CAUHOVOI' ? 'bg-teal-600 text-white border-teal-600 shadow-xs' : 'bg-slate-50 hover:bg-teal-50 text-slate-700 border-slate-200'}">
                    <div>1. Cầu Hố Voi (1×33m)</div>
                    <div class="text-[10px] font-normal opacity-80 mt-0.5">16 Dầm I33 · 28 Cọc · 5,376 Coupler</div>
                </button>
                <button onclick="switchBridgeCase('bridge2')" class="px-3 py-2.5 rounded-xl text-xs font-extrabold text-left border transition-all ${p.code === 'HTC-SUOICHO-N2' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-slate-50 hover:bg-indigo-50 text-slate-700 border-slate-200'}">
                    <div>2. Cầu Suối Chợ N2 (3 Nhịp)</div>
                    <div class="text-[10px] font-normal opacity-80 mt-0.5">Có Trụ T1–T2 · 21 Dầm I · 4,128 Coupler</div>
                </button>
                <button onclick="switchBridgeCase('steel_bridge')" class="px-3 py-2.5 rounded-xl text-xs font-extrabold text-left border transition-all ${p.code === 'FHWA-STEEL-3SPAN' ? 'bg-sky-600 text-white border-sky-600 shadow-xs' : 'bg-slate-50 hover:bg-sky-50 text-slate-700 border-slate-200'}">
                    <div>3. Cầu Thép FHWA (MỚI)</div>
                    <div class="text-[10px] font-normal opacity-80 mt-0.5">3 Nhịp Liên Hợp · 42.7+53.3+42.7m</div>
                </button>
                <button onclick="switchBridgeCase('openbim_ifc43')" class="px-3 py-2.5 rounded-xl text-xs font-extrabold text-left border transition-all ${p.code === 'BSI-IFC43-INFRA' ? 'bg-rose-600 text-white border-rose-600 shadow-xs' : 'bg-slate-50 hover:bg-rose-50 text-slate-700 border-slate-200'}">
                    <div>4. OpenBIM IFC 4.3 (MỚI)</div>
                    <div class="text-[10px] font-normal opacity-80 mt-0.5">buildingSMART Viadotto Acerno &amp; CBBT</div>
                </button>
            </div>
        </div>` : '';

    const starterKitHtml = activeCourseId !== 'building' ? `
        <div class="bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 shadow-md space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-extrabold uppercase">Revit Bridge Starter Kit (.txt · .csv · .py)</span>
                    <h3 class="font-extrabold text-sm sm:text-base mt-1">Bộ 4 File Khởi Tạo Dự Án Cầu Đường Chạy Ngay Trong Revit (Tải 1 Click)</h3>
                </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                <button onclick="downloadStarterKitFile('shared')" class="p-3 rounded-xl bg-slate-800 hover:bg-indigo-600 border border-slate-700 text-left transition-colors space-y-1">
                    <div class="font-bold text-amber-300"><i class="fa-solid fa-file-lines mr-1"></i>1. SharedParameters.txt</div>
                    <div class="text-[11px] text-slate-300">Chuẩn GUID: Uniclass, WBS_Pour, Concrete_Grade, IfcExportAs.</div>
                </button>
                <button onclick="downloadStarterKitFile('coupler')" class="p-3 rounded-xl bg-slate-800 hover:bg-indigo-600 border border-slate-700 text-left transition-colors space-y-1">
                    <div class="font-bold text-teal-300"><i class="fa-solid fa-table mr-1"></i>2. Coupler_Lookup.csv</div>
                    <div class="text-[11px] text-slate-300">Bảng tra D20–D40 (5,376 &amp; 4,128 cóc nối) nạp trực tiếp Revit.</div>
                </button>
                <button onclick="downloadStarterKitFile('pyrevit')" class="p-3 rounded-xl bg-slate-800 hover:bg-indigo-600 border border-slate-700 text-left transition-colors space-y-1">
                    <div class="font-bold text-emerald-300"><i class="fa-brands fa-python mr-1"></i>3. AutoPlacePiles.py</div>
                    <div class="text-[11px] text-slate-300">Script pyRevit đặt tự động 28/20 cọc theo tọa độ VN-2000.</div>
                </button>
                <button onclick="downloadStarterKitFile('guide')" class="p-3 rounded-xl bg-slate-800 hover:bg-indigo-600 border border-slate-700 text-left transition-colors space-y-1">
                    <div class="font-bold text-sky-300"><i class="fa-solid fa-book mr-1"></i>4. Guide_Template.txt</div>
                    <div class="text-[11px] text-slate-300">Hướng dẫn 5 phút tạo Bridge Template (.rte) chuẩn TCVN.</div>
                </button>
            </div>
        </div>` : '';

    document.getElementById('project-brief-mount').innerHTML = `
        ${bridgeSwitcherHtml}
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <p class="text-xs sm:text-sm text-slate-600 font-medium">${p.sub}</p>
            <div class="p-4 rounded-2xl tech-paper-grid border border-slate-200 flex justify-center overflow-x-auto svg-card-stage zoomable-svg" onclick="openSvgLightbox(this.innerHTML, '${p.name.replace(/'/g, '')}')" title="Bấm để phóng to sơ đồ">${getDiagramSVG(p.svg)}</div>
        </div>
        ${starterKitHtml}
        ${foldersHtml}
        ${boqHtml}
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                <h3 class="font-extrabold text-sm text-slate-900 flex items-center gap-2"><i class="fa-solid fa-location-crosshairs text-teal-600"></i> Bảng Tọa độ &amp; Thông số Khống chế Chính</h3>
                <div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs">
                    <thead><tr class="bg-slate-50 border-b text-[11px] font-bold text-slate-500"><th class="py-2 px-2.5">Mốc / Vị trí</th><th class="py-2 px-2.5">Thông số 1</th><th class="py-2 px-2.5">Thông số 2</th><th class="py-2 px-2.5">Quy mô</th><th class="py-2 px-2.5">Ghi chú</th></tr></thead>
                    <tbody class="divide-y divide-slate-100">${p.coords.map(r => `<tr><td class="py-2 px-2.5 font-bold text-slate-900">${r.pt}</td><td class="py-2 px-2.5 font-mono text-indigo-700">${r.e}</td><td class="py-2 px-2.5 font-mono text-teal-700">${r.n}</td><td class="py-2 px-2.5 font-mono font-bold">${r.z}</td><td class="py-2 px-2.5 text-slate-500">${r.note}</td></tr>`).join('')}</tbody>
                </table></div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                <h3 class="font-extrabold text-sm text-slate-900 flex items-center gap-2"><i class="fa-solid fa-clipboard-check text-indigo-600"></i> Quy chuẩn Kỹ thuật &amp; Điểm Học thuật Cốt lõi</h3>
                <div class="space-y-2.5 text-xs">${p.specs.map(s => `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="font-bold text-slate-800">${s.k}</div><div class="text-slate-600 mt-0.5 leading-relaxed">${s.v}</div></div>`).join('')}</div>
            </div>
        </div>`;
}

function downloadStarterKitFile(kind) {
    const spTxt = `# This is a Revit shared parameter file — InfraBIM Pro Academy v2.5\n*META\tVERSION\tMINVERSION\nMETA\t2\t1\n*GROUP\tID\tNAME\nGROUP\t1\t01_ISO19650_OpenBIM\nGROUP\t2\t02_Bridge_WBS_BOQ\n*PARAM\tGUID\tNAME\tDATATYPE\tDATACATEGORY\tGROUP\tVISIBLE\tDESCRIPTION\tUSERMODIFIABLE\nPARAM\t8a1f2c3d-4e5f-6a7b-8c9d-0e1f2a3b4c5d\tHTC_Uniclass_Ss\tTEXT\t\t1\t1\tUniclass 2015 System Code\t1\nPARAM\t9b2e3d4c-5f6a-7b8c-9d0e-1f2a3b4c5d6e\tHTC_WBS_PourSeq\tTEXT\t\t2\t1\tDot do be tong theo 05.TCTC\t1\nPARAM\t7c3d4e5f-6a7b-8c9d-0e1f-2a3b4c5d6e7f\tHTC_Concrete_Grade\tTEXT\t\t2\t1\tMac be tong (C30/C35/C50)\t1\nPARAM\t4d5e6f70-8a9b-4c1d-8e2f-3a4b5c6d7e8f\tIfcExportAs\tTEXT\t\t1\t1\tAnh xa thuc the vat ly IFC 4.3 (vd IfcColumn.PIERSTEM)\t1\n`;
    const csvTxt = `,Bar1_Dia##LENGTH##MILLIMETERS,Bar2_Dia##LENGTH##MILLIMETERS,Coupler_OD##LENGTH##MILLIMETERS,Coupler_Len##LENGTH##MILLIMETERS,Gap_Center##LENGTH##MILLIMETERS\nD20-D20,20,20,30,60,4\nD25-D20,25,20,36,74,4\nD25-D25,25,25,36,74,4\nD28-D25,28,25,40,82,4\nD32-D25,32,25,46,92,4\nD32-D32,32,32,46,92,4\nD36-D36,36,36,52,102,4\nD40-D40,40,40,58,114,4\n`;
    const pyTxt = `# -*- coding: utf-8 -*-\n"""InfraBIM Pro Academy v2.5 — Auto Place Bridge Piles from VN-2000 CSV (Revit 2024–2027)"""\nimport io, csv\nfrom pyrevit import revit, DB, forms, script\n\ndoc = revit.doc\noutput = script.get_output()\n\ndef to_ft(val_m):\n    return DB.UnitUtils.ConvertToInternalUnits(float(val_m), DB.UnitTypeId.Meters)\n\ncsv_path = forms.pick_file(file_ext='csv', title='Chon file CSV toa do coc VN-2000')\nif not csv_path:\n    script.exit()\n\n# 1. Pick Pile FamilySymbol & Base Level\nsymbols = list(DB.FilteredElementCollector(doc).OfCategory(DB.BuiltInCategory.OST_StructuralFoundation).OfClass(DB.FamilySymbol))\nsym = forms.SelectFromList.show(symbols, name_attr='FamilyName', title='Chon Family Coc khoan nhoi')\nif not sym:\n    script.exit()\nlvl = DB.FilteredElementCollector(doc).OfClass(DB.Level).FirstElement()\n\n# 2. Shared -> Internal Transform (Revit API: tf.OfPoint(shared_pt) converts Shared -> Internal!)\ntf = doc.ActiveProjectLocation.GetTotalTransform()\n\nplaced = 0\nwith io.open(csv_path, 'r', encoding='utf-8-sig') as f:\n    rows = list(csv.DictReader(f))\n\nwith revit.Transaction('InfraBIM: Dat coc khoan nhoi tu VN-2000'):\n    if not sym.IsActive:\n        sym.Activate()\n        doc.Regenerate()\n    for r in rows:\n        # Quy uoc VN-2000 -> Revit: East (+X) = Y_VN2000, North (+Y) = X_VN2000\n        e_m = r.get('East_Y_VN2000') or r.get('East_X_m') or r.get('East')\n        n_m = r.get('North_X_VN2000') or r.get('North_Y_m') or r.get('North')\n        z_m = r.get('Cutoff_Z_m') or r.get('Elev_Z_m') or 0.0\n        shared_pt = DB.XYZ(to_ft(e_m), to_ft(n_m), to_ft(z_m))\n        internal_pt = tf.OfPoint(shared_pt)\n        inst = doc.Create.NewFamilyInstance(internal_pt, sym, lvl, DB.Structure.StructuralType.Footing)\n        p_mark = inst.LookupParameter('Mark')\n        if p_mark and not p_mark.IsReadOnly:\n            p_mark.Set(str(r.get('Pile_ID') or r.get('ID') or 'P-{}'.format(placed + 1)))\n        if r.get('Length_m'):\n            p_len = inst.LookupParameter('Pile_Length')\n            if p_len and not p_len.IsReadOnly:\n                p_len.Set(to_ft(r['Length_m']))\n        placed += 1\n\nforms.alert('Da dat thanh cong {} coc khoan nhoi vao mo hinh Revit!'.format(placed), title='InfraBIM Pro')\n`;
    const guideTxt = `HUONG DAN TAO FILE BRIDGE TEMPLATE (.RTE) CHUAN TCVN & QD 258 (INFRABIM PRO ACADEMY v2.5)\n=====================================================================================\n1. New Project -> Structural Analysis-DefaultMetric.rte\n2. UN (Units): Length = Millimeters (0 dec); Spot Elevation / Level = Meters (3 dec, He Hon Dau).\n3. Object Styles -> Filter List = Infrastructure -> Cau hinh Bridge Abutments/Piers/Framing/Decks/Bearings.\n4. Tao vat lieu C10, C25, C30, C35, C50 + View Filter to mau theo Mac be tong.\n5. Nap file SharedParameters.txt & tao san 4 Schedule (Concrete, Rebar BBS, Coupler, QA/QC Blank).\n6. File -> Save As -> Template (.rte): InfraBIM_Bridge_TCVN_2026.rte\n`;
    if (kind === 'shared') triggerDownload('HTC_SharedParameters_IFC43.txt', spTxt, 'text/plain', false);
    if (kind === 'coupler') triggerDownload('HTC_Coupler_Lookup_D20_D40.csv', csvTxt, 'text/csv', false);
    if (kind === 'pyrevit') triggerDownload('InfraBIM_AutoPlacePiles_VN2000.py', pyTxt, 'text/x-python', false);
    if (kind === 'guide') triggerDownload('Guide_Bridge_Template_RTE.txt', guideTxt, 'text/plain', false);
}

function downloadMasterProjectCSV() {
    const p = getProjectForCourse(activeCourseId);
    triggerDownload(p.csvName, p.csvContent, 'text/csv', true);
}

// =============================================================================
// MINI LABS (PER LESSON / PER COURSE)
// =============================================================================
function renderMiniLab(courseId, lessonId) {
    const box = document.getElementById('minilab-container');
    if (courseId === 'pyrevit') {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab: Quy đổi Nhanh VN-2000 → Internal Origin &amp; Xoay Bù True North</h3><button onclick="switchCourseSubView('sandbox')" class="text-xs font-bold text-indigo-600 hover:underline">Mở Full Sandbox →</button></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"><div><label class="font-bold">East Y_VN2000 (m):</label><input id="ml-x" type="number" value="605926.814" oninput="calcMiniPy()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">North X_VN2000 (m):</label><input id="ml-y" type="number" value="1223541.34" oninput="calcMiniPy()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Góc True North (°):</label><input id="ml-a" type="number" value="15" oninput="calcMiniPy()" class="w-full mt-1 p-2 rounded-lg border"></div></div><div id="ml-py-out" class="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs leading-relaxed"></div>`;
        calcMiniPy();
    } else if (courseId === 'dynamo') {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab Dynamo: Đổi Góc Phương Vị Azimuth → Góc Xoay Revit &amp; Trừ Gốc VN-2000</h3><button onclick="switchCourseSubView('sandbox')" class="text-xs font-bold text-purple-600 hover:underline">Mở Dynamo Simulator →</button></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"><div><label class="font-bold">Góc Azimuth (từ Bắc °):</label><input id="ml-dyn-az" type="number" value="65" oninput="calcMiniDynamo()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Góc Xiên Skew (°):</label><input id="ml-dyn-sk" type="number" value="15" oninput="calcMiniDynamo()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Siêu cao ic (%):</label><input id="ml-dyn-ic" type="number" step="0.5" value="4.0" oninput="calcMiniDynamo()" class="w-full mt-1 p-2 rounded-lg border"></div></div><div id="ml-dyn-out" class="p-3.5 rounded-xl bg-slate-900 text-purple-300 font-mono text-xs leading-relaxed"></div>`;
        calcMiniDynamo();
    } else if (courseId === 'csharp_api') {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab C# .NET 8: Kiểm Toán Ván Khuôn Xà Mũ (Boolean) &amp; Khe Thép Trụ (BarModelDiameter)</h3><button onclick="switchCourseSubView('sandbox')" class="text-xs font-bold text-emerald-600 hover:underline">Mở Full C# Bridge Lab →</button></div><div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs"><div><label class="font-bold">Dài Xà mũ L (m):</label><input id="ml-cs-l" type="number" step="0.1" value="14.5" oninput="calcMiniCsharp()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Rộng B / Cao H (m):</label><input id="ml-cs-b" type="number" step="0.1" value="2.4" oninput="calcMiniCsharp()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Cao Xà mũ H (m):</label><input id="ml-cs-h" type="number" step="0.1" value="1.8" oninput="calcMiniCsharp()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">2 Thân trụ tiếp xúc (m²):</label><input id="ml-cs-ded" type="number" step="0.01" value="9.36" oninput="calcMiniCsharp()" class="w-full mt-1 p-2 rounded-lg border"></div></div><div id="ml-cs-out" class="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs leading-relaxed"></div>`;
        calcMiniCsharp();
    } else if (courseId === 'advanced_infra') {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab OpenBIM: Kiểm Tra Nhanh Clear Spacing Đầm Dùi &amp; Ánh Xạ IFC 4.3</h3><button onclick="switchCourseSubView('sandbox')" class="text-xs font-bold text-rose-600 hover:underline">Mở OpenBIM IFC 4.3 Lab →</button></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"><div><label class="font-bold">Đường kính thép chủ d (mm):</label><select id="ml-adv-d" onchange="calcMiniAdv()" class="w-full mt-1 p-2 rounded-lg border"><option value="25">D25</option><option value="28">D28</option><option value="32" selected>D32</option><option value="36">D36</option><option value="40">D40</option></select></div><div><label class="font-bold">Đá lớn nhất D_max (mm):</label><select id="ml-adv-agg" onchange="calcMiniAdv()" class="w-full mt-1 p-2 rounded-lg border"><option value="20" selected>D_max = 20 mm (Đá 1×2)</option><option value="25">D_max = 25 mm</option><option value="40">D_max = 40 mm</option></select></div><div><label class="font-bold">Khoảng hở thiết kế (mm):</label><input id="ml-adv-sp" type="number" value="65" oninput="calcMiniAdv()" class="w-full mt-1 p-2 rounded-lg border"></div></div><div id="ml-adv-out" class="p-3.5 rounded-xl bg-slate-900 text-rose-200 font-mono text-xs leading-relaxed"></div>`;
        calcMiniAdv();
    } else if (courseId === 'bridge' && (lessonId === '2.0' || lessonId === '2.1')) {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab: Ước lượng Dung lượng &amp; Chiến lược Chia tách Federated Model</h3><button onclick="switchCourseSubView('sandbox')" class="text-xs font-bold text-teal-600 hover:underline">Mở Bridge Simulator Pro (5 Công cụ) →</button></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"><div><label class="font-bold">Chiều dài cầu (m):</label><input id="ml-blen" type="number" value="850" oninput="calcMiniBreakdown()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Số lượng trụ cầu:</label><input id="ml-bpier" type="number" value="18" oninput="calcMiniBreakdown()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Mức độ cốt thép:</label><select id="ml-blod" onchange="calcMiniBreakdown()" class="w-full mt-1 p-2 rounded-lg border"><option value="300">LOD 300 (Không thép 3D)</option><option value="350" selected>LOD 350 (Thép + PT Ducts)</option><option value="400">LOD 400 (Full Thép + Coupler)</option></select></div></div><div id="ml-brk-out" class="p-3.5 rounded-xl bg-teal-950 text-teal-200 font-mono text-xs leading-relaxed"></div>`;
        calcMiniBreakdown();
    } else if (courseId === 'bridge' && lessonId === '2.3B') {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab (Bài 2.3B): Tính nhanh Cao độ Đỉnh Đá Kê Gối Z_Pedestal</h3><button onclick="bridgeSandboxTab='pedestal'; switchCourseSubView('sandbox')" class="text-xs font-bold text-teal-600 hover:underline">Mở Full Bearing Pedestal Calculator →</button></div><div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs"><div><label class="font-bold">Z_Road tim (m):</label><input id="ml-pd-z" type="number" step="0.01" value="15.00" oninput="calcMiniPed()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Offset y (m):</label><input id="ml-pd-y" type="number" step="0.5" value="6.0" oninput="calcMiniPed()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Siêu cao ic (%):</label><input id="ml-pd-ic" type="number" step="0.5" value="4.0" oninput="calcMiniPed()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">H_Dầm (mm):</label><input id="ml-pd-hg" type="number" value="1650" oninput="calcMiniPed()" class="w-full mt-1 p-2 rounded-lg border"></div></div><div id="ml-pd-out" class="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs leading-relaxed"></div>`;
        calcMiniPed();
    } else if (courseId === 'bridge' && lessonId === '2.11') {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab (Bài 2.11): Trợ lý Chọn Đúng Loại Parameter &amp; Type/Instance</h3><button onclick="switchCourseSubView('project')" class="text-xs font-bold text-teal-600 hover:underline">Xem Hồ Sơ HTC-CAUHOVOI →</button></div><div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs"><div><label class="font-bold">Cần gắn Tag lên bản vẽ?</label><select id="ml-p-tag" onchange="calcMiniParam()" class="w-full mt-1 p-2 rounded-lg border"><option value="yes" selected>Có (Cần Tag)</option><option value="no">Không</option></select></div><div><label class="font-bold">Gom BOQ đa file Link?</label><select id="ml-p-link" onchange="calcMiniParam()" class="w-full mt-1 p-2 rounded-lg border"><option value="yes" selected>Có (Multi-Link)</option><option value="no">Chỉ 1 file</option></select></div><div><label class="font-bold">Biến hình học nội bộ?</label><select id="ml-p-geo" onchange="calcMiniParam()" class="w-full mt-1 p-2 rounded-lg border"><option value="no" selected>Không (Dữ liệu)</option><option value="yes">Có (Kích thước)</option></select></div><div><label class="font-bold">Khác nhau từng cấu kiện?</label><select id="ml-p-var" onchange="calcMiniParam()" class="w-full mt-1 p-2 rounded-lg border"><option value="yes" selected>Có (Đợt đổ WBS)</option><option value="no">Giống nhau theo Type</option></select></div></div><div id="ml-param-out" class="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs leading-relaxed"></div>`;
        calcMiniParam();
    } else if (courseId === 'bridge' && (lessonId === '2.5' || lessonId === '2.6')) {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab: Tính nhanh Bán kính uốn Rebar &amp; Kích thước Coupler</h3><button onclick="bridgeSandboxTab='rebar'; switchCourseSubView('sandbox')" class="text-xs font-bold text-teal-600 hover:underline">Mở Full Rebar/Coupler Simulator →</button></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"><div><label class="font-bold">Đường kính thép (mm):</label><select id="ml-rb-d" onchange="calcMiniRebar()" class="w-full mt-1 p-2 rounded-lg border"><option value="16">D16</option><option value="20">D20</option><option value="25">D25</option><option value="28">D28</option><option value="32" selected>D32</option><option value="36">D36</option><option value="40">D40</option></select></div><div><label class="font-bold">Tiêu chuẩn uốn:</label><select id="ml-rb-std" onchange="calcMiniRebar()" class="w-full mt-1 p-2 rounded-lg border"><option value="tcvn">TCVN 5574 / BS 8666</option><option value="aashto">AASHTO LRFD (Cầu)</option></select></div><div><label class="font-bold">Loại nối Coupler:</label><select id="ml-rb-cp" onchange="calcMiniRebar()" class="w-full mt-1 p-2 rounded-lg border"><option value="std">Standard Coupler</option><option value="pos">Position Coupler</option></select></div></div><div id="ml-rb-out" class="p-3.5 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs leading-relaxed"></div>`;
        calcMiniRebar();
    } else if (courseId === 'bridge' && (lessonId === '2.12' || lessonId === '2.13' || lessonId === '2.13B')) {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab Đối Soát BOQ: Mô hình Revit của bạn vs 06.THKL Cầu Hố Voi (Ngưỡng &lt; 2%)</h3><button onclick="bridgeSandboxTab='steelratio'; switchCourseSubView('sandbox')" class="text-xs font-bold text-teal-600 hover:underline">Mở Kiểm toán Hàm lượng Thép Cầu →</button></div><div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs"><div><label class="font-bold">16 Dầm I33 C50 (m³):</label><input id="boq-i33" type="number" step="0.1" value="235.2" oninput="calcMiniBoqCheck()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Mố M1–M2 C30 (m³):</label><input id="boq-abut" type="number" step="0.5" value="1540.0" oninput="calcMiniBoqCheck()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">28 Cọc D1000 (m³):</label><input id="boq-pile" type="number" step="0.5" value="998.5" oninput="calcMiniBoqCheck()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Cóc nối thép (bộ):</label><input id="boq-cp" type="number" step="1" value="5376" oninput="calcMiniBoqCheck()" class="w-full mt-1 p-2 rounded-lg border"></div></div><div id="ml-boq-out" class="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs leading-relaxed space-y-1"></div>`;
        calcMiniBoqCheck();
    } else if (courseId === 'bridge' && (lessonId === '2.3' || lessonId === '2.4' || lessonId === '2.4B')) {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab (Mố Cầu Hố Voi): Tính nhanh Chiều cao Đuôi Tường Cánh Vát</h3><button onclick="bridgeSandboxTab='pedestal'; switchCourseSubView('sandbox')" class="text-xs font-bold text-teal-600 hover:underline">Mở Bộ tính Đá Kê Gối →</button></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"><div><label class="font-bold">H_Wing_Start (mm):</label><input id="ml-ws" type="number" value="6500" oninput="calcMiniWing()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Chiều dài L_Wing (mm):</label><input id="ml-wl" type="number" value="4200" oninput="calcMiniWing()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Góc vát Slope (°):</label><input id="ml-wa" type="number" value="22" oninput="calcMiniWing()" class="w-full mt-1 p-2 rounded-lg border"></div></div><div id="ml-wing-out" class="p-3.5 rounded-xl bg-teal-950 text-teal-200 font-mono text-xs"></div>`;
        calcMiniWing();
    } else if (courseId === 'bridge') {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab: Tính nhanh Chiều cao Đốt Đúc Hẫng Parabol h(x) &amp; Góc Siêu cao</h3><button onclick="bridgeSandboxTab='girder'; switchCourseSubView('sandbox')" class="text-xs font-bold text-teal-600 hover:underline">Mở Bridge Simulator Pro (5 Tab) →</button></div><div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs"><div><label class="font-bold">H_pier (m):</label><input id="ml-hp" type="number" step="0.1" value="5.5" oninput="calcMiniBr()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">H_mid (m):</label><input id="ml-hm" type="number" step="0.1" value="2.5" oninput="calcMiniBr()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Vị trí x/L (0-1):</label><input id="ml-xl" type="number" step="0.1" min="0" max="1" value="0.6" oninput="calcMiniBr()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Siêu cao ic (%):</label><input id="ml-ic" type="number" step="0.5" value="4.0" oninput="calcMiniBr()" class="w-full mt-1 p-2 rounded-lg border"></div></div><div id="ml-br-out" class="p-3.5 rounded-xl bg-teal-950 text-teal-200 font-mono text-xs"></div>`;
        calcMiniBr();
    } else if (courseId === 'building') {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab: So sánh Nối chồng (45d) vs Nối Coupler cho Cột/Vách</h3><button onclick="switchCourseSubView('sandbox')" class="text-xs font-bold text-sky-600 hover:underline">Mở Building Optimizer →</button></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"><div><label class="font-bold">Đường kính thép (mm):</label><select id="ml-bd-d" onchange="calcMiniBld()" class="w-full mt-1 p-2 rounded-lg border"><option value="20">D20</option><option value="25">D25</option><option value="28">D28</option><option value="32" selected>D32</option></select></div><div><label class="font-bold">Số thanh nối/tầng:</label><input id="ml-bd-n" type="number" value="24" oninput="calcMiniBld()" class="w-full mt-1 p-2 rounded-lg border"></div><div><label class="font-bold">Số tầng tháp:</label><input id="ml-bd-f" type="number" value="25" oninput="calcMiniBld()" class="w-full mt-1 p-2 rounded-lg border"></div></div><div id="ml-bd-out" class="p-3.5 rounded-xl bg-slate-900 text-sky-300 font-mono text-xs leading-relaxed"></div>`;
        calcMiniBld();
    } else {
        box.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-bold text-base">Mini Lab: Kiểm tra nhanh Tên File chuẩn ISO 19650</h3><button onclick="switchCourseSubView('sandbox')" class="text-xs font-bold text-amber-600 hover:underline">Mở Command Center →</button></div><input id="ml-iso" type="text" value="HTC-BCM-BR01-ZZ-M3-S-0001.rvt" oninput="calcMiniIso()" class="w-full p-2.5 rounded-xl border font-mono text-xs sm:text-sm"><div id="ml-iso-out" class="p-3.5 rounded-xl bg-slate-50 border text-xs"></div>`;
        calcMiniIso();
    }
}

function calcMiniPy() {
    // Survey Point gốc Cầu Hố Voi (East = Y_VN2000 = 605910.0m, North = X_VN2000 = 1223534.0m)
    const eastM = parseFloat(document.getElementById('ml-x').value) || 0;
    const northM = parseFloat(document.getElementById('ml-y').value) || 0;
    const deg = parseFloat(document.getElementById('ml-a').value) || 0;
    const dxM = eastM - 605910.0;
    const dyM = northM - 1223534.0;
    const rad = (-deg * Math.PI) / 180;
    const rotXm = dxM * Math.cos(rad) - dyM * Math.sin(rad);
    const rotYm = dxM * Math.sin(rad) + dyM * Math.cos(rad);
    const xFt = (rotXm / 0.3048).toFixed(3);
    const yFt = (rotYm / 0.3048).toFixed(3);
    document.getElementById('ml-py-out').innerHTML = `>>> Tịnh tiến về gốc Mố M1 (m): ΔE = ${dxM.toFixed(3)} m, ΔN = ${dyM.toFixed(3)} m<br>>>> Xoay bù True North (${(-deg).toFixed(1)}° = ${rad.toFixed(4)} rad) &amp; đổi sang Feet (Revit Internal):<br>>>> <strong>Internal XYZ = (${xFt} ft, ${yFt} ft, 0.000 ft)</strong> [Tương đương tf.OfPoint(shared_pt)]`;
}
function calcMiniDynamo() {
    const az = parseFloat(document.getElementById('ml-dyn-az').value) || 0;
    const sk = parseFloat(document.getElementById('ml-dyn-sk').value) || 0;
    const ic = parseFloat(document.getElementById('ml-dyn-ic').value) || 0;
    const rotRevit = 90 - az + sk;
    const tiltDeg = Math.atan(ic / 100) * 180 / Math.PI;
    document.getElementById('ml-dyn-out').innerHTML = `>>> FamilyInstance.SetRotation = 90 - ${az}° + (${sk}°) = <strong>${rotRevit.toFixed(2)}°</strong> (Ngược kim đồng hồ từ +X Đông)<br>>>> Dynamo Math.Atan(${ic}/100) = <strong>${tiltDeg.toFixed(3)}°</strong> (Lưu ý: Dynamo trả về ĐỘ, KHÔNG nhân 180/PI!)`;
}
function calcMiniAdv() {
    const d = parseInt(document.getElementById('ml-adv-d').value, 10) || 32;
    const agg = parseInt(document.getElementById('ml-adv-agg').value, 10) || 20;
    const sp = parseInt(document.getElementById('ml-adv-sp').value, 10) || 65;
    const sMin = Math.max(1.5 * d, 1.5 * agg, 40);
    const ok = sp >= sMin;
    document.getElementById('ml-adv-out').innerHTML = `>>> Yêu cầu TCVN 11823 / AASHTO: S_clear_min = max(1.5×${d}, 1.5×${agg}, 40) = <strong>${sMin.toFixed(0)} mm</strong><br>>>> Thiết kế hiện tại: <strong>${sp} mm</strong> → ${ok ? '<span class="text-emerald-400 font-bold">✔ ĐẠT CHUẨN ĐẦM BÊ TÔNG</span>' : '<span class="text-rose-400 font-bold">✖ QUÁ DÀY — NGUY CƠ RỖ TỔ ONG!</span>'} (Chừa thêm hành lang vòi đầm ≥ 75–100mm)`;
}
function calcMiniPed() {
    const z = parseFloat(document.getElementById('ml-pd-z').value) || 15;
    const y = parseFloat(document.getElementById('ml-pd-y').value) || 6;
    const ic = parseFloat(document.getElementById('ml-pd-ic').value) || 4;
    const hg = (parseFloat(document.getElementById('ml-pd-hg').value) || 1650) / 1000;
    const zRoadI = z + y * (ic / 100);
    const zPed = zRoadI - 0.07 - 0.22 - 0.04 - hg - 0.078 - 0.025;
    document.getElementById('ml-pd-out').innerHTML = `>>> Z_Road(y=${y}m) = <strong>+${zRoadI.toFixed(3)} m</strong><br>>>> Z_Top_Pedestal = ${zRoadI.toFixed(3)} - (0.07 AC + 0.22 BMC + 0.04 Haunch + ${hg.toFixed(3)} Dầm + 0.078 Gối + 0.025 Vữa) = <strong class="text-amber-300">+${zPed.toFixed(3)} m</strong> (Trừ thêm t_SolePlate 20–30mm nếu dốc dọc > 1%)`;
}
function calcMiniParam() {
    const needTag = document.getElementById('ml-p-tag').value === 'yes';
    const multiLink = document.getElementById('ml-p-link').value === 'yes';
    const isGeo = document.getElementById('ml-p-geo').value === 'yes';
    const varies = document.getElementById('ml-p-var').value === 'yes';
    let pType = 'Project Parameter', reason = 'Chỉ lọc nội bộ trong 1 file dự án (Working Schedule / View Filter).';
    if (needTag || multiLink) {
        pType = 'Shared Parameter (File .txt chuẩn GUID)';
        reason = 'Bắt buộc dùng Shared Parameter vì cần gắn Tag hoặc gom BOQ xuyên suốt nhiều file Revit Link.';
    } else if (isGeo) {
        pType = 'Family Parameter (Nội bộ Family)';
        reason = 'Dùng điều khiển kích thước hình học nội bộ (vd L_Wing, Skew_Angle), giữ file nhẹ không rác Project.';
    }
    const bind = varies ? 'Instance Parameter (Thay đổi theo từng cấu kiện / đợt đổ)' : 'Type Parameter (Dùng chung cho cả nhóm Type)';
    document.getElementById('ml-param-out').innerHTML = `>>> Đề xuất loại Parameter: <strong class="text-amber-300">${pType}</strong><br>>>> Binding chuẩn: <strong class="text-teal-300">${bind}</strong><br>>>> Lý do: ${reason}`;
}
function calcMiniBreakdown() {
    const len = Math.max(50, parseFloat(document.getElementById('ml-blen').value) || 850);
    const piers = Math.max(2, parseInt(document.getElementById('ml-bpier').value, 10) || 18);
    const lod = parseInt(document.getElementById('ml-blod').value, 10) || 350;
    const rawMb = Math.round(60 + len * 0.12 + piers * (lod === 400 ? 48 : (lod === 350 ? 32 : 8)));
    const rebarFiles = lod >= 350 ? Math.max(1, Math.ceil(piers / 4)) : 0;
    const totalFiles = 2 + rebarFiles;
    const avgMb = Math.round(rawMb / totalFiles);
    document.getElementById('ml-brk-out').innerHTML = `>>> Ước lượng tổng dung lượng nếu gộp 1 file: <strong>~${rawMb} MB</strong> (${rawMb > 350 ? 'QUÁ TẢI!' : 'An toàn'})<br>>>> Đề xuất chia Federated Model: <strong>${totalFiles} files</strong> (1 Substructure + 1 Superstructure${rebarFiles ? ` + ${rebarFiles} file Rebar tách cụm 4 trụ/file` : ''}) → Trung bình <strong>~${avgMb} MB/file</strong>.`;
}
function calcMiniRebar() {
    const d = parseInt(document.getElementById('ml-rb-d').value, 10) || 32;
    const std = document.getElementById('ml-rb-std').value;
    const cp = document.getElementById('ml-rb-cp').value;
    const k = std === 'aashto' ? (d <= 25 ? 6 : 8) : (d <= 16 ? 4 : 7);
    const bendD = k * d, hook = Math.max(12 * d, 150);
    const cpOD = Math.round(d * 1.44), cpLen = Math.round(d * (cp === 'pos' ? 3.8 : 2.9));
    document.getElementById('ml-rb-out').innerHTML = `>>> D${d} (${std.toUpperCase()}): Đường kính uốn tối thiểu = ${k}d = <strong>${bendD} mm</strong> | Móc 90° ≈ <strong>${hook} mm</strong><br>>>> ${cp === 'pos' ? 'Position' : 'Standard'} Coupler D${d}: OD ≈ <strong>${cpOD} mm</strong> | Chiều dài ống nối L ≈ <strong>${cpLen} mm</strong> | Trừ khe hở tâm mỗi đầu thanh: <strong>-2 mm</strong>.`;
}
function calcMiniBoqCheck() {
    const vI33 = parseFloat(document.getElementById('boq-i33').value) || 0;
    const vAbut = parseFloat(document.getElementById('boq-abut').value) || 0;
    const vPile = parseFloat(document.getElementById('boq-pile').value) || 0;
    const vCp = parseInt(document.getElementById('boq-cp').value, 10) || 0;
    const chk = (val, ref, name, unit) => {
        const diff = ((val - ref) / ref) * 100;
        const ok = Math.abs(diff) < 2.0;
        return `<div>${ok ? '✔' : '✖'} ${name}: Revit <strong>${val} ${unit}</strong> vs THKL <strong>${ref} ${unit}</strong> → Sai số <strong class="${ok ? 'text-emerald-400' : 'text-rose-400'}">${diff >= 0 ? '+' : ''}${diff.toFixed(2)}%</strong> (${ok ? 'ĐẠT < 2%' : 'KIỂM TRA LẠI'})</div>`;
    };
    document.getElementById('ml-boq-out').innerHTML =
        chk(vI33, 233.79, '16 Dầm I33 C50', 'm³') +
        chk(vAbut, 1551.16, 'Mố M1–M2 C30', 'm³') +
        chk(vPile, 994.73, '28 Cọc D1000 C30', 'm³') +
        chk(vCp, 5376, 'Cóc nối thép', 'bộ');
}
function calcMiniWing() {
    const hs = parseFloat(document.getElementById('ml-ws').value) || 6500;
    const lw = parseFloat(document.getElementById('ml-wl').value) || 4200;
    const ang = parseFloat(document.getElementById('ml-wa').value) || 22;
    const he = hs - lw * Math.tan(ang * Math.PI / 180);
    document.getElementById('ml-wing-out').innerHTML = `>>> H_Wing_End = ${hs} - ${lw} * tan(${ang}°) = <strong>${he.toFixed(1)} mm</strong> (${he > 500 ? '✔ Hợp lệ hình học Family' : '⚠ Cảnh báo: Đuôi tường cánh quá thấp!'})`;
}
function calcMiniBr() {
    const hp = parseFloat(document.getElementById('ml-hp').value) || 5.5, hm = parseFloat(document.getElementById('ml-hm').value) || 2.5, xl = parseFloat(document.getElementById('ml-xl').value) || 0.6, ic = parseFloat(document.getElementById('ml-ic').value) || 4.0;
    const hx = hm + (hp - hm) * xl * xl, ang = Math.atan(ic / 100) * 180 / Math.PI;
    document.getElementById('ml-br-out').textContent = `>>> Chiều cao đốt dầm h(x) = ${hx.toFixed(3)} m | Góc xoay Rotation Angle = ${ang.toFixed(2)}° (siêu cao ${ic}%)`;
}
function calcMiniBld() {
    const d = parseInt(document.getElementById('ml-bd-d').value, 10) || 32;
    const n = Math.max(4, parseInt(document.getElementById('ml-bd-n').value, 10) || 24);
    const f = Math.max(1, parseInt(document.getElementById('ml-bd-f').value, 10) || 25);
    const lapM = (45 * d) / 1000, unitW = 0.006165 * d * d, savedKg = Math.round(lapM * unitW * n * f);
    document.getElementById('ml-bd-out').innerHTML = `>>> Nối chồng 45d (D${d}): Dài <strong>${(lapM * 1000).toFixed(0)} mm</strong>/mối → Tiết kiệm được <strong>${savedKg.toLocaleString('en-US')} kg (${(savedKg / 1000).toFixed(2)} tấn)</strong> thép nối chồng khi dùng <strong>${(n * f).toLocaleString('en-US')} Coupler</strong> cho ${f} tầng!`;
}
function calcMiniIso() {
    const v = (document.getElementById('ml-iso').value || '').trim();
    const ok = /^[A-Z0-9]{2,6}-[A-Z0-9]{2,5}-[A-Z0-9]{2,4}-[A-Z0-9]{2}-[A-Z0-9]{2}-[A-Z]{1,2}-\d{4}\.(rvt|dwg|ifc|pdf|nwd)$/i.test(v);
    document.getElementById('ml-iso-out').innerHTML = ok
        ? `<span class="text-emerald-700 font-bold">✔ HỢP LỆ ISO 19650!</span> Đủ 7 trường chuẩn hóa và phần mở rộng hợp lệ.`
        : `<span class="text-rose-600 font-bold">✖ CHƯA ĐẠT CHUẨN ISO 19650.</span> Định dạng đúng: <code>HTC-BCM-BR01-ZZ-M3-S-0001.rvt</code>`;
}

// =============================================================================
// FULL COURSE SANDBOXES (6 COURSES — WITH 5-TAB BRIDGE SIMULATOR PRO!)
// =============================================================================
function renderCourseSandbox() {
    const c = getCourse(activeCourseId);
    const mount = document.getElementById('course-sandbox-mount');
    const tag = document.getElementById('sbx-course-tag');
    tag.textContent = c.badge;
    const tagMap = {
        indigo: 'bg-indigo-100 text-indigo-700', teal: 'bg-teal-100 text-teal-700',
        amber: 'bg-amber-100 text-amber-800', sky: 'bg-sky-100 text-sky-700',
        purple: 'bg-purple-100 text-purple-700', rose: 'bg-rose-100 text-rose-700'
    };
    tag.className = `px-2.5 py-0.5 rounded-md text-xs font-bold ${tagMap[c.theme] || tagMap.indigo}`;

    if (c.id === 'pyrevit') {
        document.getElementById('sbx-title').textContent = 'Phòng Mô Phỏng pyRevit: Tọa độ VN-2000, Cầu Cong & Skew Angle';
        mount.innerHTML = `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div><label class="font-bold">Độ cong tim cầu: <span id="p-cv-v">70</span></label><input type="range" id="p-cv" min="0" max="110" value="70" oninput="runPySandbox()" class="w-full accent-indigo-600"></div>
                    <div><label class="font-bold">Số trụ cầu: <span id="p-n-v">5</span></label><input type="range" id="p-n" min="3" max="8" value="5" oninput="runPySandbox()" class="w-full accent-indigo-600"></div>
                    <div><label class="font-bold">Góc xiên Skew: <span id="p-sk-v">18°</span></label><input type="range" id="p-sk" min="-40" max="40" value="18" oninput="runPySandbox()" class="w-full accent-emerald-600"></div>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div id="p-svg" class="lg:col-span-7 rounded-xl blueprint-grid p-4 flex items-center justify-center min-h-[260px]"></div>
                    <div id="p-log" class="lg:col-span-5 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs p-4 space-y-1.5 overflow-y-auto max-h-[260px]"></div>
                </div>
            </div>`;
        runPySandbox();
    } else if (c.id === 'bridge') {
        document.getElementById('sbx-title').textContent = 'Bridge Simulator Pro (5 Công Cụ Kỹ Sư Cầu Đường Thực Chiến)';
        const tabs = [
            { id: 'girder', icon: 'fa-archway', label: '1. Dầm Hộp / I33' },
            { id: 'rebar', icon: 'fa-link', label: '2. Rebar & Coupler' },
            { id: 'pedestal', icon: 'fa-ruler-vertical', label: '3. Đá Kê Gối' },
            { id: 'steelratio', icon: 'fa-scale-balanced', label: '4. Hàm Lượng Thép' },
            { id: 'standards', icon: 'fa-shield-halved', label: '5. Lớp Bảo Vệ TCVN' }
        ];
        let bodyHtml = '';
        if (bridgeSandboxTab === 'girder') {
            bodyHtml = `<div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                    <div><label class="font-bold block mb-1">Loại Kết cấu:</label><select id="b-type" onchange="runBridgeSandbox()" class="w-full p-2 rounded-lg border bg-slate-50 font-semibold"><option value="box">Dầm Hộp Đúc Hẫng</option><option value="i33">Dầm I33 (5 dầm/nhịp)</option></select></div>
                    <div><label class="font-bold">Siêu cao ic: <span id="b-ic-v" class="text-teal-600">4.0%</span></label><input type="range" id="b-ic" min="-6" max="6" step="0.5" value="4" oninput="runBridgeSandbox()" class="w-full accent-teal-600"></div>
                    <div><label class="font-bold">Dốc dọc id: <span id="b-id-v" class="text-teal-600">2.5%</span></label><input type="range" id="b-id" min="-5" max="5" step="0.5" value="2.5" oninput="runBridgeSandbox()" class="w-full accent-teal-600"></div>
                    <div><label class="font-bold">H_pier: <span id="b-hp-v">5.5m</span></label><input type="range" id="b-hp" min="3" max="7" step="0.2" value="5.5" oninput="runBridgeSandbox()" class="w-full accent-indigo-600"></div>
                    <div><label class="font-bold">H_mid: <span id="b-hm-v">2.5m</span></label><input type="range" id="b-hm" min="1.6" max="3.5" step="0.1" value="2.5" oninput="runBridgeSandbox()" class="w-full accent-indigo-600"></div>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div id="b-svg" class="lg:col-span-7 rounded-xl tech-paper-grid border border-slate-200 p-4 flex items-center justify-center min-h-[260px] svg-card-stage"></div>
                    <div class="lg:col-span-5 rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2"><div class="text-xs font-extrabold uppercase text-teal-800">Live Schedule &amp; WBS BOQ (ISO 19650)</div><div id="b-table" class="text-xs space-y-1.5 font-mono"></div></div>
                </div>
            </div>`;
        } else if (bridgeSandboxTab === 'rebar') {
            bodyHtml = `<div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div><label class="font-bold block mb-1">Đường kính thanh thép:</label><select id="rc-dia" onchange="runRebarCouplerSim()" class="w-full p-2 rounded-lg border font-semibold"><option value="16">D16 (Thép đai)</option><option value="20">D20</option><option value="25">D25</option><option value="28">D28</option><option value="32" selected>D32 (Thép chủ cầu lớn)</option><option value="36">D36</option><option value="40">D40</option></select></div>
                    <div><label class="font-bold block mb-1">Tiêu chuẩn thiết kế:</label><select id="rc-std" onchange="runRebarCouplerSim()" class="w-full p-2 rounded-lg border font-semibold"><option value="tcvn">TCVN 5574 / BS 8666</option><option value="aashto">AASHTO LRFD / TCVN 11823</option><option value="aci">ACI 318</option></select></div>
                    <div><label class="font-bold block mb-1">Loại Coupler Family:</label><select id="rc-type" onchange="runRebarCouplerSim()" class="w-full p-2 rounded-lg border font-semibold"><option value="std">Standard Coupler</option><option value="pos">Position Coupler</option><option value="trans">Transition Coupler</option></select></div>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div id="rc-svg" class="lg:col-span-7 rounded-xl tech-paper-grid border border-slate-200 p-4 flex items-center justify-center min-h-[250px] svg-card-stage"></div>
                    <div class="lg:col-span-5 rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2"><div class="text-xs font-extrabold uppercase text-amber-800">Thông số Family &amp; BBS Tự động</div><div id="rc-table" class="text-xs space-y-1.5 font-mono"></div></div>
                </div>
            </div>`;
        } else if (bridgeSandboxTab === 'pedestal') {
            bodyHtml = `<div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h3 class="font-extrabold text-sm text-slate-900">Bộ Tính Hàng Loạt Cao Độ Đỉnh Đá Kê Gối (Bearing Pedestal Elevation Calculator)</h3>
                        <p class="text-xs text-slate-500">Tự động trừ Lớp phủ + Bản mặt cầu + Haunch + Dầm + Gối + Vữa đệm theo từng vị trí dầm G1..Gn &amp; kiểm tra ngưỡng H ≥ 150mm.</p>
                    </div>
                    <button onclick="exportPedestalCSV()" class="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5"><i class="fa-solid fa-file-csv"></i> Xuất CSV cho Trắc đạc</button>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 text-xs">
                    <div><label class="font-bold">Z_Road tim (m):</label><input id="ped-zcl" type="number" step="0.01" value="15.250" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Siêu cao ic (%):</label><input id="ped-ic" type="number" step="0.5" value="4.0" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Số dầm (G1..Gn):</label><input id="ped-n" type="number" min="2" max="16" value="7" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Bước tim dầm (m):</label><input id="ped-s" type="number" step="0.1" value="1.65" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Đỉnh xà mũ CL (m):</label><input id="ped-zcap" type="number" step="0.01" value="12.700" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Lớp phủ AC (mm):</label><input id="ped-ac" type="number" value="70" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">BMC + Haunch (mm):</label><input id="ped-dk" type="number" value="260" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Chiều cao Dầm (mm):</label><input id="ped-hg" type="number" value="1650" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Chiều cao Gối (mm):</label><input id="ped-hb" type="number" value="78" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Vữa đệm (mm):</label><input id="ped-gr" type="number" value="25" oninput="runPedestalCalc()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                </div>
                <div id="ped-table-box" class="overflow-x-auto"></div>
            </div>`;
        } else if (bridgeSandboxTab === 'steelratio') {
            bodyHtml = `<div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <div>
                    <h3 class="font-extrabold text-sm text-slate-900">Bộ Kiểm Toán Định Mức Hàm Lượng Thép Cầu Đường (QA/QC Rule of Thumb — 20+ Năm Kinh Nghiệm)</h3>
                    <p class="text-xs text-slate-500">Nhập thể tích bê tông (m³) và khối lượng cốt thép (tấn) trích từ Revit Schedule để phát hiện ngay lỗi đặt trùng Rebar hoặc thiếu thép!</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div><label class="font-bold block mb-1">Bộ phận Công trình Cầu:</label><select id="sr-part" onchange="runSteelRatioCalc()" class="w-full p-2.5 rounded-lg border font-semibold">
                        <option value="pile">Cọc khoan nhồi D1000–D2000 (90–145 kg/m³)</option>
                        <option value="footing">Bệ móng Mố / Trụ cầu (95–135 kg/m³)</option>
                        <option value="abutment" selected>Thân Mố &amp; Tường cánh cầu (90–130 kg/m³)</option>
                        <option value="pier_col">Thân Trụ cầu chịu lực (135–210 kg/m³)</option>
                        <option value="pier_cap">Xà mũ Trụ cầu có PT/không PT (175–265 kg/m³)</option>
                        <option value="girder_i">Dầm I33 / Super-T căng trước (105–145 kg/m³ thép thường)</option>
                        <option value="box_girder">Dầm Hộp Đúc Hẫng Cân Bằng (155–220 kg/m³)</option>
                        <option value="deck">Bản mặt cầu BTCT C35 (150–210 kg/m³)</option>
                        <option value="culvert">Cống hộp BTCT 1–3 cửa (115–165 kg/m³)</option>
                    </select></div>
                    <div><label class="font-bold block mb-1">Thể tích Bê tông từ Revit (m³):</label><input id="sr-vol" type="number" step="1" value="1551.16" oninput="runSteelRatioCalc()" class="w-full p-2.5 rounded-lg border font-mono"></div>
                    <div><label class="font-bold block mb-1">Tổng Cốt thép từ BBS (tấn):</label><input id="sr-ton" type="number" step="0.5" value="147.07" oninput="runSteelRatioCalc()" class="w-full p-2.5 rounded-lg border font-mono"></div>
                </div>
                <div id="sr-result-box" class="p-4 rounded-2xl bg-slate-900 text-white space-y-3"></div>
            </div>`;
        } else {
            bodyHtml = `<div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <div>
                    <h3 class="font-extrabold text-sm text-slate-900">Tra Cứu Nhanh Lớp Bê Tông Bảo Vệ (Concrete Cover) &amp; Neo Nối theo TCVN 11823 / AASHTO LRFD</h3>
                    <p class="text-xs text-slate-500">Chọn môi trường tiếp xúc và đường kính thép để lấy ngay thông số cài đặt <code>Rebar Cover Settings</code> chuẩn trong Revit!</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div><label class="font-bold block mb-1">Môi trường tiếp xúc kết cấu cầu:</label><select id="cov-env" onchange="runCoverStdCalc()" class="w-full p-2.5 rounded-lg border font-semibold">
                        <option value="pile">Cọc khoan nhồi đổ trong đất/nước (75–100mm)</option>
                        <option value="sea">Trụ/Mố môi trường biển / nước mặn xâm thực (75–100mm)</option>
                        <option value="deck_top" selected>Mặt trên Bản mặt cầu chịu mài mòn/nước (50–60mm)</option>
                        <option value="deck_bot">Mặt dưới Bản mặt cầu / Sườn dầm I đúc sẵn (35–40mm)</option>
                        <option value="pier_dry">Thân trụ / Xà mũ môi trường khô thoáng (50mm)</option>
                    </select></div>
                    <div><label class="font-bold block mb-1">Đường kính thanh thép (mm):</label><select id="cov-dia" onchange="runCoverStdCalc()" class="w-full p-2.5 rounded-lg border font-semibold"><option value="16">D16</option><option value="20">D20</option><option value="25" selected>D25</option><option value="28">D28</option><option value="32">D32</option><option value="36">D36</option></select></div>
                    <div><label class="font-bold block mb-1">Mác bê tông:</label><select id="cov-grade" onchange="runCoverStdCalc()" class="w-full p-2.5 rounded-lg border font-semibold"><option value="C30" selected>C30 (f'c = 30 MPa)</option><option value="C35">C35 (f'c = 35 MPa)</option><option value="C40">C40 (f'c = 40 MPa)</option><option value="C50">C50 (f'c = 50 MPa)</option></select></div>
                </div>
                <div id="cov-result-box" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs"></div>
            </div>`;
        }
        mount.innerHTML = `<div class="space-y-4">
            <div class="flex flex-wrap gap-2">${tabs.map(t => `<button onclick="bridgeSandboxTab='${t.id}'; renderCourseSandbox()" class="px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${bridgeSandboxTab === t.id ? 'bg-teal-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700 hover:bg-teal-50'}"><i class="fa-solid ${t.icon} mr-1.5"></i>${t.label}</button>`).join('')}</div>
            ${bodyHtml}
        </div>`;
        if (bridgeSandboxTab === 'girder') runBridgeSandbox();
        else if (bridgeSandboxTab === 'rebar') runRebarCouplerSim();
        else if (bridgeSandboxTab === 'pedestal') runPedestalCalc();
        else if (bridgeSandboxTab === 'steelratio') runSteelRatioCalc();
        else runCoverStdCalc();
    } else if (c.id === 'dynamo') {
        document.getElementById('sbx-title').textContent = 'Dynamo Bridge Lab: Mô Phỏng List Lacing & Tọa Độ Cọc VN-2000';
        mount.innerHTML = `<div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div><label class="font-bold block mb-1">Chế độ Lacing Dynamo:</label><select id="dyn-lacing" onchange="runDynamoSandbox()" class="w-full p-2 rounded-lg border font-semibold"><option value="shortest">Shortest (Cắt theo list ngắn nhất)</option><option value="longest" selected>Longest (Lặp phần tử cuối)</option><option value="cross">Cross Product (Tổ hợp ma trận M×N)</option></select></div>
                <div><label class="font-bold">Số lượng Trụ/Mố (List A): <span id="dyn-a-v" class="text-purple-600">4</span></label><input type="range" id="dyn-a" min="1" max="6" value="4" oninput="runDynamoSandbox()" class="w-full accent-purple-600"></div>
                <div><label class="font-bold">Số Gối trên 1 Trụ (List B): <span id="dyn-b-v" class="text-purple-600">7</span></label><input type="range" id="dyn-b" min="2" max="12" value="7" oninput="runDynamoSandbox()" class="w-full accent-purple-600"></div>
            </div>
            <div id="dyn-sbx-out" class="p-4 rounded-xl bg-slate-950 text-purple-200 font-mono text-xs space-y-2"></div>
        </div>`;
        runDynamoSandbox();
    } else if (c.id === 'csharp_api') {
        document.getElementById('sbx-title').textContent = 'C# .NET 8 Bridge API Lab: Bóc Ván Khuôn Boolean & Kiểm Toán BarModelDiameter Trụ T1';
        mount.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <h3 class="font-extrabold text-sm text-slate-900"><i class="fa-solid fa-layer-group text-emerald-600 mr-1.5"></i>1. Mô Phỏng Ván Khuôn Cầu (FaceNormal + Boolean Difference)</h3>
                <div class="grid grid-cols-2 gap-3 text-xs">
                    <div><label class="font-bold">Bộ phận Cầu:</label><select id="cs-part" onchange="runCsharpSandbox()" class="w-full mt-1 p-2 rounded-lg border font-semibold"><option value="cap" selected>Xà mũ Trụ T1 (Đứng + Đáy hẫng − 2 thân)</option><option value="foot">Bệ Mố M1 (Chỉ mặt thành đứng)</option><option value="stem">Thân Trụ T1 (Chỉ mặt thành đứng)</option><option value="i33">Dầm I33 (Thành + Đáy − 2 đệm gối)</option></select></div>
                    <div><label class="font-bold">Dài L (m):</label><input id="cs-l" type="number" step="0.1" value="14.5" oninput="runCsharpSandbox()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Rộng B (m):</label><input id="cs-b" type="number" step="0.1" value="2.4" oninput="runCsharpSandbox()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Cao H (m):</label><input id="cs-h" type="number" step="0.1" value="1.8" oninput="runCsharpSandbox()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                </div>
                <div id="cs-fw-out" class="p-4 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs leading-relaxed"></div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <h3 class="font-extrabold text-sm text-slate-900"><i class="fa-solid fa-code text-indigo-600 mr-1.5"></i>2. Kiểm Định Đường Kính Gân Thực (BarModelDiameter) &amp; Multi-Target .NET 8</h3>
                <div class="grid grid-cols-3 gap-2.5 text-xs">
                    <div><label class="font-bold">Cover (mm):</label><input id="cs-cov" type="number" value="50" oninput="runCsharpSandbox()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Đai D (mm):</label><select id="cs-st" onchange="runCsharpSandbox()" class="w-full mt-1 p-2 rounded-lg border"><option value="10">D10 (Model 11.5)</option><option value="12" selected>D12 (Model 14.0)</option><option value="16">D16 (Model 18.0)</option></select></div>
                    <div><label class="font-bold">Thép chủ:</label><select id="cs-mn" onchange="runCsharpSandbox()" class="w-full mt-1 p-2 rounded-lg border"><option value="20">D20 (22.5mm)</option><option value="25" selected>D25 (28.0mm)</option><option value="32">D32 (36.0mm)</option></select></div>
                </div>
                <div id="cs-rb-out" class="p-4 rounded-xl bg-slate-50 border text-xs leading-relaxed font-mono"></div>
            </div>
        </div>`;
        runCsharpSandbox();
    } else if (c.id === 'advanced_infra') {
        document.getElementById('sbx-title').textContent = 'OpenBIM IFC 4.3 Lab: Kiểm Tra Ánh Xạ Physical/Spatial IFC 4.3 & Tĩnh Không Cầu Vượt';
        mount.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <h3 class="font-extrabold text-sm text-slate-900"><i class="fa-solid fa-cube text-rose-600 mr-1.5"></i>1. Trình Tra Cứu Ánh Xạ Revit → IFC 4.3 ADD2 (ISO 16739-1:2024)</h3>
                <select id="ifc-cat-sel" onchange="runIfc43Sandbox()" class="w-full p-2.5 rounded-xl border text-xs font-semibold">
                    <option value="abut">Tường mố &amp; Tường cánh (Bridge Abutments)</option>
                    <option value="pier">Thân trụ cầu (Bridge Piers — Pier Stem)</option>
                    <option value="piercap">Xà mũ trụ cầu (Bridge Piers — Pier Cap)</option>
                    <option value="girder">Dầm I33 / Dầm hộp (Bridge Framing)</option>
                    <option value="deck">Bản mặt cầu (Bridge Decks)</option>
                    <option value="bearing">Gối cao su / Gối chậu (Bridge Bearings)</option>
                    <option value="pile">Cọc khoan nhồi (Structural Foundations)</option>
                    <option value="rebar">Cốt thép &amp; Cáp DƯL (Rebar / Tendon)</option>
                </select>
                <div id="ifc-sbx-out" class="p-4 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs leading-relaxed"></div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <h3 class="font-extrabold text-sm text-slate-900"><i class="fa-solid fa-road text-indigo-600 mr-1.5"></i>2. Kiểm Tra Nhanh Tĩnh Không Cầu Vượt (TCVN 5729)</h3>
                <div class="grid grid-cols-2 gap-3 text-xs">
                    <div><label class="font-bold">Cao độ đáy dầm (m):</label><input id="clr-beam" type="number" step="0.05" value="18.20" oninput="runClearanceSandbox()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                    <div><label class="font-bold">Cao độ mặt đường cao nhất (m):</label><input id="clr-road" type="number" step="0.05" value="12.95" oninput="runClearanceSandbox()" class="w-full mt-1 p-2 rounded-lg border font-mono"></div>
                </div>
                <div id="clr-sbx-out" class="p-4 rounded-xl bg-slate-50 border text-xs leading-relaxed"></div>
            </div>
        </div>`;
        runIfc43Sandbox();
        runClearanceSandbox();
    } else if (c.id === 'building') {
        document.getElementById('sbx-title').textContent = 'Building Structural Optimizer: Nối Chồng vs Coupler Cột/Vách';
        mount.innerHTML = `<div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div><label class="font-bold">Đường kính thép cột: <span id="bo-d-v" class="text-sky-600">D32</span></label><input type="range" id="bo-d" min="20" max="32" step="4" value="32" oninput="runBuildingSandbox()" class="w-full accent-sky-600"></div>
                <div><label class="font-bold">Số thanh thép/cột: <span id="bo-n-v" class="text-sky-600">24</span></label><input type="range" id="bo-n" min="12" max="48" step="4" value="24" oninput="runBuildingSandbox()" class="w-full accent-sky-600"></div>
                <div><label class="font-bold">Số tầng nhà cao tầng: <span id="bo-f-v" class="text-sky-600">30</span></label><input type="range" id="bo-f" min="10" max="50" step="5" value="30" oninput="runBuildingSandbox()" class="w-full accent-indigo-600"></div>
            </div>
            <div id="bo-out" class="grid grid-cols-1 md:grid-cols-3 gap-4"></div>
        </div>`;
        runBuildingSandbox();
    } else {
        document.getElementById('sbx-title').textContent = 'BIM Coordinator Command Center (3-in-1 Lab)';
        mount.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3"><h3 class="font-extrabold text-sm text-slate-900 flex items-center gap-2"><i class="fa-solid fa-tag text-amber-500"></i> 1. ISO 19650 File Naming Validator</h3><input id="c-iso-in" type="text" value="HTC-BCM-BR01-ZZ-M3-S-0001.rvt" oninput="runIsoValidator()" class="w-full p-2.5 rounded-xl border font-mono text-xs sm:text-sm"><div id="c-iso-res" class="text-xs space-y-1.5"></div></div>
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3"><h3 class="font-extrabold text-sm text-slate-900 flex items-center gap-2"><i class="fa-solid fa-heart-pulse text-emerald-600"></i> 2. Model Health Score Calculator</h3><div class="grid grid-cols-2 gap-2.5 text-xs"><div><label class="font-semibold">File Size (MB):</label><input id="mh-sz" type="number" value="220" oninput="runHealthCalc()" class="w-full mt-0.5 p-1.5 rounded-lg border"></div><div><label class="font-semibold">Warnings:</label><input id="mh-wn" type="number" value="85" oninput="runHealthCalc()" class="w-full mt-0.5 p-1.5 rounded-lg border"></div><div><label class="font-semibold">Imported CAD:</label><input id="mh-cd" type="number" value="0" oninput="runHealthCalc()" class="w-full mt-0.5 p-1.5 rounded-lg border"></div><div><label class="font-semibold">In-Place Fam:</label><input id="mh-ip" type="number" value="4" oninput="runHealthCalc()" class="w-full mt-0.5 p-1.5 rounded-lg border"></div></div><div id="mh-res" class="p-3 rounded-xl bg-slate-50 border text-xs"></div></div>
            <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 space-y-3"><h3 class="font-extrabold text-sm text-slate-900 flex items-center gap-2"><i class="fa-solid fa-table-cells text-rose-500"></i> 3. Interactive Clash Matrix &amp; Triage Simulator (Bấm vào ô để đổi mức độ ưu tiên)</h3><div id="c-matrix" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div></div>
        </div>`;
        runIsoValidator();
        runHealthCalc();
        renderClashMatrixSim();
    }
}

// --- New Bridge Simulator Pro Tabs 3, 4, 5 ---
let lastPedestalRows = [];
function runPedestalCalc() {
    const zcl = parseFloat(document.getElementById('ped-zcl').value) || 15.25;
    const ic = parseFloat(document.getElementById('ped-ic').value) || 4.0;
    const n = Math.min(16, Math.max(2, parseInt(document.getElementById('ped-n').value, 10) || 7));
    const s = parseFloat(document.getElementById('ped-s').value) || 1.65;
    const zcap = parseFloat(document.getElementById('ped-zcap').value) || 12.70;
    const ac = (parseFloat(document.getElementById('ped-ac').value) || 70) / 1000;
    const dk = (parseFloat(document.getElementById('ped-dk').value) || 260) / 1000;
    const hg = (parseFloat(document.getElementById('ped-hg').value) || 1650) / 1000;
    const hb = (parseFloat(document.getElementById('ped-hb').value) || 78) / 1000;
    const gr = (parseFloat(document.getElementById('ped-gr').value) || 25) / 1000;

    const rows = [];
    for (let i = 0; i < n; i++) {
        const y = (i - (n - 1) / 2) * s;
        const zRoad = zcl + y * (ic / 100);
        const zPed = zRoad - ac - dk - hg - hb - gr;
        const zCapAtY = zcap - Math.abs(y) * 0.02;
        const hPedMm = Math.round((zPed - zCapAtY) * 1000);
        const status = hPedMm < 150 ? 'FAIL (<150mm!)' : (hPedMm > 600 ? 'CẢNH BÁO (>600mm)' : 'ĐẠT CHUẨN');
        rows.push({ id: `G${i + 1}`, y: y.toFixed(2), zRoad: zRoad.toFixed(3), zCap: zCapAtY.toFixed(3), zPed: zPed.toFixed(3), hPedMm, status });
    }
    lastPedestalRows = rows;
    document.getElementById('ped-table-box').innerHTML = `<table class="w-full text-left border-collapse text-xs">
        <thead><tr class="bg-slate-50 border-b text-[11px] font-bold text-slate-500"><th class="py-2 px-3">Dầm</th><th class="py-2 px-3">Offset y (m)</th><th class="py-2 px-3">Z_Road (m)</th><th class="py-2 px-3">Đỉnh Xà mũ (-2%)</th><th class="py-2 px-3">Z_Đỉnh Đá Kê (m)</th><th class="py-2 px-3">H_Đá Kê (mm)</th><th class="py-2 px-3">Kiểm toán QA/QC</th></tr></thead>
        <tbody class="divide-y divide-slate-100 font-mono">${rows.map(r => `<tr>
            <td class="py-2 px-3 font-extrabold text-slate-900">${r.id}</td>
            <td class="py-2 px-3">${r.y}</td>
            <td class="py-2 px-3 text-indigo-700">+${r.zRoad}</td>
            <td class="py-2 px-3 text-slate-500">+${r.zCap}</td>
            <td class="py-2 px-3 font-extrabold text-teal-700">+${r.zPed}</td>
            <td class="py-2 px-3 font-extrabold ${r.hPedMm < 150 ? 'text-rose-600' : (r.hPedMm > 600 ? 'text-amber-600' : 'text-emerald-700')}">${r.hPedMm} mm</td>
            <td class="py-2 px-3"><span class="inline-block whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-sans font-bold ${r.hPedMm < 150 ? 'bg-rose-100 text-rose-700' : (r.hPedMm > 600 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800')}">${r.status}</span></td>
        </tr>`).join('')}</tbody>
    </table>`;
}
function exportPedestalCSV() {
    if (!lastPedestalRows.length) return;
    const csv = 'Girder_ID,Offset_y_m,Z_Road_m,Z_PierCap_m,Z_Top_Pedestal_m,H_Pedestal_mm,QAQC_Status\n' +
        lastPedestalRows.map(r => `${r.id},${r.y},${r.zRoad},${r.zCap},${r.zPed},${r.hPedMm},${r.status}`).join('\n');
    triggerDownload('Bearing_Pedestal_Elevations_Survey.csv', csv, 'text/csv', true);
}

function runSteelRatioCalc() {
    const norms = {
        pile: { name: 'Cọc khoan nhồi D1000–D2000', min: 90, max: 145 },
        footing: { name: 'Bệ móng Mố / Trụ cầu', min: 95, max: 135 },
        abutment: { name: 'Thân Mố & Tường cánh cầu', min: 90, max: 130 },
        pier_col: { name: 'Thân Trụ cầu chịu lực', min: 135, max: 210 },
        pier_cap: { name: 'Xà mũ Trụ cầu', min: 175, max: 265 },
        girder_i: { name: 'Dầm I33 / Super-T (Thép thường)', min: 105, max: 145 },
        box_girder: { name: 'Dầm Hộp Đúc Hẫng Cân Bằng', min: 155, max: 220 },
        deck: { name: 'Bản mặt cầu BTCT C35', min: 150, max: 210 },
        culvert: { name: 'Cống hộp BTCT 1–3 cửa', min: 115, max: 165 }
    };
    const p = norms[document.getElementById('sr-part').value] || norms.abutment;
    const vol = Math.max(0.1, parseFloat(document.getElementById('sr-vol').value) || 1);
    const ton = Math.max(0, parseFloat(document.getElementById('sr-ton').value) || 0);
    const ratio = (ton * 1000) / vol;
    const pctPos = Math.min(100, Math.max(0, (ratio / 350) * 100));
    let verdict = '✔ NẰM TRONG KHOẢNG KINH NGHIỆM CHUẨN — Mô hình cốt thép hợp lý!', col = 'text-emerald-400';
    if (ratio < p.min) { verdict = '⚠ THẤP HƠN ĐỊNH MỨC — Kiểm tra xem có thiếu nhóm thép đai, thép gia cường hoặc nhầm đơn vị Length không!'; col = 'text-amber-300'; }
    if (ratio > p.max) { verdict = '✖ CAO BẤT THƯỜNG — Nguy cơ đặt TRÙNG LẶP (Duplicate) nhóm Rebar hoặc quên tách lọc Schedule theo Partition!'; col = 'text-rose-400'; }
    document.getElementById('sr-result-box').innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
            <div><div class="text-[11px] text-slate-400 uppercase font-bold">${p.name}</div><div class="text-2xl font-extrabold font-mono text-white mt-0.5">${ratio.toFixed(1)} <span class="text-sm text-teal-300">kg/m³</span></div></div>
            <div class="text-right"><div class="text-[11px] text-slate-400">Khoảng chuẩn thực chiến</div><div class="text-sm font-mono font-bold text-emerald-300">${p.min} – ${p.max} kg/m³</div></div>
        </div>
        <div class="w-full h-3 bg-slate-800 rounded-full relative overflow-hidden">
            <div class="absolute top-0 bottom-0 bg-emerald-500/40 border-x border-emerald-400" style="left:${(p.min / 350) * 100}%; width:${((p.max - p.min) / 350) * 100}%"></div>
            <div class="absolute top-0 bottom-0 w-2 bg-white rounded-full shadow" style="left:calc(${pctPos}% - 4px)"></div>
        </div>
        <div class="text-xs font-bold ${col}">${verdict}</div>`;
}

function runCoverStdCalc() {
    const covers = {
        pile: { cov: 75, note: 'Cọc khoan nhồi đổ trong dung dịch Bentonite: 75–100mm (TCVN 11823 / 9395)' },
        sea: { cov: 75, note: 'Môi trường xâm thực mặn/biển: tối thiểu 75mm (hoặc 100mm vùng thủy triều)' },
        deck_top: { cov: 50, note: 'Mặt trên Bản mặt cầu chịu mài mòn: 50–60mm (AASHTO / TCVN 11823)' },
        deck_bot: { cov: 35, note: 'Mặt dưới Bản mặt cầu & Dầm đúc sẵn kiểm soát tốt: 35–40mm' },
        pier_dry: { cov: 50, note: 'Thân trụ, Xà mũ, Mố môi trường bình thường: 50mm' }
    };
    const env = covers[document.getElementById('cov-env').value] || covers.deck_top;
    const d = parseInt(document.getElementById('cov-dia').value, 10) || 25;
    const grade = document.getElementById('cov-grade').value;
    const bendD = (d <= 25 ? 6 : 8) * d;
    const lapFactor = grade === 'C50' ? 35 : (grade === 'C40' ? 40 : 45);
    const lapLen = lapFactor * d;
    const clearSp = Math.max(1.5 * d, 30, 40);
    document.getElementById('cov-result-box').innerHTML = `
        <div class="p-4 rounded-xl bg-teal-50 border border-teal-200"><div class="text-[10px] font-bold uppercase text-teal-700">Rebar Cover Settings</div><div class="text-2xl font-extrabold text-slate-900 mt-1">${env.cov} mm</div><div class="text-[11px] text-slate-600 mt-1">${env.note}</div></div>
        <div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-[10px] font-bold uppercase text-indigo-700">Đường kính uốn (AASHTO)</div><div class="text-2xl font-extrabold text-slate-900 mt-1">${bendD} mm</div><div class="text-[11px] text-slate-600 mt-1">Hệ số ${d <= 25 ? '6d' : '8d'} cho thanh D${d} (Móc 90° ≥ ${Math.max(12 * d, 150)}mm)</div></div>
        <div class="p-4 rounded-xl bg-amber-50 border border-amber-200"><div class="text-[10px] font-bold uppercase text-amber-800">Nối chồng tham khảo (${grade})</div><div class="text-2xl font-extrabold text-slate-900 mt-1">${lapLen} mm</div><div class="text-[11px] text-slate-600 mt-1">~${lapFactor}d (Với D≥25 nên dùng Coupler so le ≥ 600mm!)</div></div>
        <div class="p-4 rounded-xl bg-rose-50 border border-rose-200"><div class="text-[10px] font-bold uppercase text-rose-700">Khoảng hở đầm dùi S_clear</div><div class="text-2xl font-extrabold text-slate-900 mt-1">≥ ${clearSp.toFixed(0)} mm</div><div class="text-[11px] text-slate-600 mt-1">max(1.5d, 1.5·D_max, 40mm) + Chừa khe đầm Ø75–100mm</div></div>`;
}

function runDynamoSandbox() {
    const mode = document.getElementById('dyn-lacing').value;
    const a = parseInt(document.getElementById('dyn-a').value, 10) || 4;
    const b = parseInt(document.getElementById('dyn-b').value, 10) || 7;
    document.getElementById('dyn-a-v').textContent = a;
    document.getElementById('dyn-b-v').textContent = b;
    let total = 0, desc = '';
    if (mode === 'shortest') { total = Math.min(a, b); desc = `Cắt theo list ngắn hơn (${a} vs ${b}) → chỉ tạo ra ${total} gối (BỊ THIẾU GỐI!).`; }
    else if (mode === 'longest') { total = Math.max(a, b); desc = `Lặp lại phần tử cuối của list ngắn → tạo ${total} gối (chỉ khớp khi gán 1 FamilyType cho ${b} điểm!).`; }
    else { total = a * b; desc = `Tổ hợp đầy đủ ma trận ${a} Trụ × ${b} Dầm = ${total} tọa độ gối cầu chính xác 100%!`; }
    document.getElementById('dyn-sbx-out').innerHTML = `<div>>>> List A (Tim Mố/Trụ): <strong>${a} phần tử</strong> | List B (Offset Dầm): <strong>${b} phần tử</strong></div><div>>>> Tổng số đối tượng Revit sinh ra: <strong class="text-emerald-400 text-base">${total} phần tử</strong></div><div class="text-amber-300">>>> Nhận xét kỹ sư: ${desc}</div>`;
}

function runIfc43Sandbox() {
    const map = {
        abut: { spatial: 'IfcBridgePart.ABUTMENT', ent: 'IfcWall', pre: 'RETAININGWALL', pset: 'Pset_WallCommon + Pset_HTC_BridgeCommon', note: 'Chuẩn ISO 16739-1:2024: IfcBridgePart.ABUTMENT là Spatial Container; cấu kiện vật lý ánh xạ IfcWall.RETAININGWALL (Bệ mố: IfcFooting.PILE_CAP).' },
        pier: { spatial: 'IfcBridgePart.PIER', ent: 'IfcColumn', pre: 'PIERSTEM', pset: 'Pset_ColumnCommon + Pset_HTC_BridgeCommon', note: 'Thân trụ vật lý ánh xạ IfcColumn.PIERSTEM (chứa bên trong Spatial Container IfcBridgePart.PIER).' },
        piercap: { spatial: 'IfcBridgePart.PIER', ent: 'IfcBeam', pre: 'PIERCAP', pset: 'Pset_BeamCommon + Pset_HTC_BridgeCommon', note: 'Xà mũ trụ vật lý ánh xạ IfcBeam.PIERCAP; Bệ trụ ánh xạ IfcFooting.PILE_CAP.' },
        girder: { spatial: 'IfcBridgePart.SUPERSTRUCTURE', ent: 'IfcBeam', pre: 'GIRDER_SEGMENT', pset: 'Pset_BeamCommon', note: 'Dùng cho Dầm I33, Super-T và Đốt Dầm hộp đúc hẫng (Export to IFC As = IfcBeam.GIRDER_SEGMENT).' },
        deck: { spatial: 'IfcBridgePart.DECK', ent: 'IfcSlab', pre: 'BRIDGEDECK', pset: 'Pset_SlabCommon', note: 'Bản mặt cầu vật lý ánh xạ IfcSlab.BRIDGEDECK; lớp phủ BT nhựa ánh xạ IfcCourse.' },
        bearing: { spatial: 'IfcBridgePart.SUPERSTRUCTURE', ent: 'IfcBearing', pre: 'ELASTOMERIC / POT', pset: 'Pset_BearingCommon', note: 'Thay thế hoàn toàn IfcBuildingElementProxy cũ!' },
        pile: { spatial: 'IfcBridgePart.SUBSTRUCTURE', ent: 'IfcPile', pre: 'BORED', pset: 'Pset_PileCommon', note: 'Bổ sung thuộc tính chiều dài ngàm đá Rock_Socket_Len qua User-Defined Pset (phân tách TAB).' },
        rebar: { spatial: 'IfcBridgePart.*', ent: 'IfcReinforcingBar / IfcTendon', pre: 'MAIN / POSTTENSIONING', pset: 'Pset_ReinforcingBarPitchOfSteel', note: 'Cáp DƯL ánh xạ sang IfcTendon + IfcTendonAnchor.' }
    };
    const m = map[document.getElementById('ifc-cat-sel').value] || map.pier;
    document.getElementById('ifc-sbx-out').innerHTML = `<div>Spatial Container:    <strong class="text-sky-300">${m.spatial}</strong></div><div>Physical Entity:      <strong class="text-amber-300">${m.ent}</strong></div><div>PredefinedType:       <strong class="text-teal-300">${m.pre}</strong></div><div>Property Set chuẩn:   <strong>${m.pset}</strong></div><div class="pt-1 text-slate-300">// Khuyến nghị: ${m.note}</div>`;
}

function runClearanceSandbox() {
    const b = parseFloat(document.getElementById('clr-beam').value) || 18.2;
    const r = parseFloat(document.getElementById('clr-road').value) || 12.95;
    const h = b - r;
    const ok = h >= 5.0;
    document.getElementById('clr-sbx-out').innerHTML = `<div class="font-mono text-sm font-extrabold ${ok ? 'text-emerald-700' : 'text-rose-600'}">Tĩnh không thực tế H = ${h.toFixed(2)} m ${ok ? '✔ ĐẠT CHUẨN CAO TỐC (≥ 5.00m)' : '✖ VI PHẠM TĨNH KHÔNG CAO TỐC (< 5.00m)!'}</div><div class="text-slate-600 mt-1">${h >= 5.2 ? 'Có dư ≥ 0.20m dự phòng bù lún/thảm nhựa tăng cường sau này.' : (ok ? 'Lưu ý: Đạt 5.00m nhưng ít dự phòng thảm bù nhựa (+0.20m).' : 'Cảnh báo P1: Phải nâng đường đỏ cầu vượt hoặc hạ đường dưới ngay lập tức!')}</div>`;
}

// --- Legacy Sandboxes Preserved ---
function runPySandbox() {
    const c = parseFloat(document.getElementById('p-cv').value), n = parseInt(document.getElementById('p-n').value, 10), s = parseFloat(document.getElementById('p-sk').value);
    document.getElementById('p-cv-v').textContent = c; document.getElementById('p-n-v').textContent = n; document.getElementById('p-sk-v').textContent = s + '°';
    const p0 = { x: 40, y: 175 }, p1 = { x: 210, y: 175 - c * 1.3 }, p2 = { x: 380, y: 175 };
    let svg = `<svg viewBox="0 0 420 210" class="w-full h-auto font-mono"><path d="M ${p0.x} ${p0.y} Q ${p1.x} ${p1.y} ${p2.x} ${p2.y}" fill="none" stroke="#818CF8" stroke-width="3" stroke-dasharray="6 4"/>`;
    const logs = [`<div class="text-indigo-300 font-bold">>>> pyRevit: ComputeDerivatives() + Skew ${s}°</div>`];
    for (let i = 0; i < n; i++) {
        const t = i / (n - 1), mt = 1 - t;
        const x = mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x;
        const y = mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y;
        const dx = 2 * mt * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
        const dy = 2 * mt * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
        const totalRot = (Math.atan2(dy, dx) * 180 / Math.PI) + s;
        const label = i === 0 ? 'M1' : (i === n - 1 ? 'M2' : `P${i}`);
        const vnE = (1223534 + x * 0.45).toFixed(2), vnN = (605910 + (210 - y) * 0.45).toFixed(2);
        svg += `<g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${totalRot.toFixed(1)})"><rect x="-8" y="-18" width="16" height="36" rx="3" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1.5"/><line x1="0" y1="0" x2="22" y2="0" stroke="#34D399" stroke-width="1.8"/></g><text x="${x.toFixed(1)}" y="${(y - 24).toFixed(1)}" text-anchor="middle" fill="#E2E8F0" font-size="9" font-weight="bold">${label}</text>`;
        logs.push(`<div>[${label}] VN-2000(${vnE}, ${vnN}) | Góc xoay: <span class="text-amber-300">${totalRot.toFixed(1)}°</span></div>`);
    }
    svg += `</svg>`;
    document.getElementById('p-svg').innerHTML = svg;
    document.getElementById('p-log').innerHTML = logs.join('');
}

function runBridgeSandbox() {
    const type = document.getElementById('b-type').value;
    const ic = parseFloat(document.getElementById('b-ic').value), id = parseFloat(document.getElementById('b-id').value);
    const hp = parseFloat(document.getElementById('b-hp').value), hm = parseFloat(document.getElementById('b-hm').value);
    document.getElementById('b-ic-v').textContent = `${ic.toFixed(1)}%`;
    document.getElementById('b-id-v').textContent = `${id.toFixed(1)}%`;
    document.getElementById('b-hp-v').textContent = `${hp.toFixed(1)}m`;
    document.getElementById('b-hm-v').textContent = `${hm.toFixed(1)}m`;
    const tiltDeg = Math.atan(ic / 100) * 180 / Math.PI;
    let svg = `<svg viewBox="0 0 460 220" class="w-full h-auto font-sans"><line x1="20" y1="115" x2="440" y2="115" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 4"/>`;
    if (type === 'box') {
        const hScale = Math.min(72, Math.max(32, hp * 10));
        svg += `<g transform="translate(230, 110) rotate(${(-tiltDeg * 2.2).toFixed(2)})"><polygon points="-145,-32 145,-32 145,-16 88,-8 65,${hScale} -65,${hScale} -88,-8 -145,-16" fill="#CCFBF1" stroke="#0F766E" stroke-width="2.2"/><polygon points="-60,-10 60,-10 48,${hScale - 14} -48,${hScale - 14}" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.5"/><circle cx="-72" cy="4" r="3.5" fill="#EA580C"/><circle cx="72" cy="4" r="3.5" fill="#EA580C"/><text x="0" y="-42" text-anchor="middle" fill="#DC2626" font-size="11" font-weight="700">Siêu cao ic = ${ic.toFixed(1)}% (Tilt = ${tiltDeg.toFixed(2)}°)</text></g><text x="230" y="206" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">Dầm Hộp Đúc Hẫng — H_pier=${hp}m / H_mid=${hm}m / Dốc dọc ${id}%</text>`;
    } else {
        svg += `<g transform="translate(230, 110) rotate(${(-tiltDeg * 2.2).toFixed(2)})"><rect x="-155" y="-36" width="310" height="16" rx="2" fill="#99F6E4" stroke="#0F766E" stroke-width="1.8"/>`;
        [-120, -60, 0, 60, 120].forEach(gx => { svg += `<polygon points="${gx - 12},-20 ${gx + 12},-20 ${gx + 12},-12 ${gx + 4},-8 ${gx + 4},28 ${gx + 14},34 ${gx + 14},44 ${gx - 14},44 ${gx - 14},34 ${gx - 4},28 ${gx - 4},-8 ${gx - 12},-12" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.4"/>`; });
        svg += `<text x="0" y="-46" text-anchor="middle" fill="#DC2626" font-size="11" font-weight="700">5 Dầm I33 bám Siêu cao ic = ${ic.toFixed(1)}% (Dốc dọc ${id}%)</text></g><text x="230" y="206" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">Mặt cắt 5 Dầm I33 (Adaptive 2 điểm + Always Vertical)</text>`;
    }
    svg += `</svg>`;
    document.getElementById('b-svg').innerHTML = svg;
    const hAvg = (hp + hm) / 2;
    const concVol = type === 'box' ? (hAvg * 3.15 * 80) : (5 * 14.8 + 33 * 12.5 * 0.22);
    const rebarKg = Math.round(concVol * (type === 'box' ? 165 : 138));
    const ptTon = (concVol * 0.042).toFixed(2);
    document.getElementById('b-table').innerHTML = `
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Uniclass Code:</span><strong class="text-teal-700">${type === 'box' ? 'Ss_30_10_12' : 'Ss_30_10_08'}</strong></div>
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Rotation Angle:</span><strong>${tiltDeg.toFixed(2)}°</strong></div>
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>h(0.5L) Parabol:</span><strong>${(hm + (hp - hm) * 0.25).toFixed(2)} m</strong></div>
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Bê tông C50:</span><strong class="text-indigo-700">${concVol.toFixed(1)} m³</strong></div>
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Cốt thép thường:</span><strong class="text-amber-700">${rebarKg.toLocaleString('en-US')} kg (${(rebarKg / 1000).toFixed(1)} tấn)</strong></div>
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Cáp dự ứng lực PT:</span><strong class="text-rose-700">${ptTon} tấn</strong></div>`;
}

function runRebarCouplerSim() {
    const d = parseInt(document.getElementById('rc-dia').value, 10) || 32;
    const std = document.getElementById('rc-std').value;
    const type = document.getElementById('rc-type').value;
    const k = std === 'aashto' ? (d <= 25 ? 6 : 8) : (std === 'aci' ? (d <= 25 ? 6 : 8) : (d <= 16 ? 4 : 7));
    const bendD = k * d, hook90 = Math.max(12 * d, 150);
    const cpOD = Math.round(d * 1.44), cpLen = Math.round(d * (type === 'pos' ? 3.8 : (type === 'trans' ? 3.2 : 2.9)));
    const threadDepth = Math.round((cpLen - 4) / 2), staggerMin = Math.max(600, 20 * d);
    document.getElementById('rc-svg').innerHTML = `<svg viewBox="0 0 460 220" class="w-full h-auto font-sans">
        <rect x="24" y="88" width="142" height="${Math.max(16, d * 0.85)}" fill="#64748B" stroke="#0F172A" stroke-width="1.5"/>
        <rect x="294" y="88" width="142" height="${Math.max(16, (type === 'trans' ? d - 4 : d) * 0.85)}" fill="#64748B" stroke="#0F172A" stroke-width="1.5"/>
        <rect x="${230 - cpLen * 0.72}" y="${88 - (cpOD - d) * 0.5}" width="${cpLen * 1.44}" height="${Math.max(30, cpOD * 0.9)}" rx="6" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
        <line x1="230" y1="70" x2="230" y2="145" stroke="#78350F" stroke-width="1.8" stroke-dasharray="3 2"/>
        <text x="230" y="108" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="800">${type.toUpperCase()} D${d}</text>
        <text x="230" y="34" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="800">Mô phỏng Coupler D${d} (OD=${cpOD}mm, L=${cpLen}mm)</text>
        <text x="230" y="195" text-anchor="middle" fill="#475569" font-size="10">Khe hở tâm 4mm (-2mm/đầu thanh) · Chiều sâu ren ≈ ${threadDepth}mm · So le ≥ ${staggerMin}mm</text>
    </svg>`;
    document.getElementById('rc-table').innerHTML = `
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Standard Bend Dia (${std.toUpperCase()}):</span><strong class="text-indigo-700">${k}d = ${bendD} mm</strong></div>
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Hook 90° tối thiểu:</span><strong>${hook90} mm</strong></div>
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Coupler OD / Length:</span><strong class="text-amber-700">${cpOD} mm / ${cpLen} mm</strong></div>
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Bar Cut Adjustment:</span><strong class="text-rose-700">-2.0 mm / đầu thanh</strong></div>
        <div class="p-2.5 rounded-lg bg-white border border-slate-200 flex justify-between"><span>Khoảng so le tối thiểu:</span><strong class="text-teal-700">≥ ${staggerMin} mm</strong></div>`;
}

function runBuildingSandbox() {
    const d = parseInt(document.getElementById('bo-d').value, 10) || 32;
    const n = parseInt(document.getElementById('bo-n').value, 10) || 24;
    const f = parseInt(document.getElementById('bo-f').value, 10) || 30;
    document.getElementById('bo-d-v').textContent = `D${d}`;
    document.getElementById('bo-n-v').textContent = n;
    document.getElementById('bo-f-v').textContent = f;
    const lapM = (45 * d) / 1000, unitW = 0.006165 * d * d;
    const totalCouplers = n * f;
    const savedTon = (lapM * unitW * totalCouplers) / 1000;
    document.getElementById('bo-out').innerHTML = `
        <div class="p-4 rounded-2xl bg-sky-50 border border-sky-200"><div class="text-xs font-bold text-sky-800 uppercase">Chiều dài 1 mối nối chồng (45d)</div><div class="text-2xl font-extrabold text-slate-900 mt-1">${(lapM * 1000).toFixed(0)} mm</div><div class="text-xs text-slate-600 mt-1">Tốn ${(lapM * unitW).toFixed(1)} kg thép thừa / 1 mối nối</div></div>
        <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200"><div class="text-xs font-bold text-emerald-800 uppercase">Tổng Thép Tiết Kiệm (1 Cột × ${f} Tầng)</div><div class="text-2xl font-extrabold text-emerald-700 mt-1">${savedTon.toFixed(2)} tấn</div><div class="text-xs text-slate-600 mt-1">Giảm tắc bê tông vùng nút khung &amp; dầm chuyển</div></div>
        <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200"><div class="text-xs font-bold text-amber-800 uppercase">Số lượng Coupler cần đặt hàng</div><div class="text-2xl font-extrabold text-amber-700 mt-1">${totalCouplers.toLocaleString('en-US')} bộ</div><div class="text-xs text-slate-600 mt-1">Bố trí so le 50% cách nhau ≥ ${Math.max(600, 20 * d)} mm</div></div>`;
}

function runIsoValidator() {
    const v = (document.getElementById('c-iso-in').value || '').trim();
    const parts = v.replace(/\.[a-z0-9]+$/i, '').split('-');
    const ok = /^[A-Z0-9]{2,6}-[A-Z0-9]{2,5}-[A-Z0-9]{2,4}-[A-Z0-9]{2}-[A-Z0-9]{2}-[A-Z]{1,2}-\d{4}\.(rvt|dwg|ifc|pdf|nwd)$/i.test(v);
    const labels = ['Project', 'Originator', 'Volume', 'Level', 'Type', 'Role', 'Number'];
    document.getElementById('c-iso-res').innerHTML = (ok ? '<div class="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">✔ ĐẠT CHUẨN ISO 19650-2 (7 trường hợp lệ)</div>' : '<div class="p-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 font-bold">✖ CHƯA HỢP LỆ — Cần đủ 7 trường cách bằng dấu gạch ngang (-)</div>') +
        `<div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">${labels.map((lb, i) => `<div class="p-1.5 rounded bg-slate-50 border text-[11px]"><span class="text-slate-400">${lb}:</span> <strong class="font-mono text-slate-800">${parts[i] || '—'}</strong></div>`).join('')}</div>`;
}

function runHealthCalc() {
    const sz = parseFloat(document.getElementById('mh-sz').value) || 0;
    const wn = parseInt(document.getElementById('mh-wn').value, 10) || 0;
    const cd = parseInt(document.getElementById('mh-cd').value, 10) || 0;
    const ip = parseInt(document.getElementById('mh-ip').value, 10) || 0;
    let score = 100;
    if (sz > 350) score -= 25; else if (sz > 250) score -= 10;
    if (wn > 500) score -= 30; else if (wn > 200) score -= 12;
    score -= Math.min(30, cd * 15);
    if (ip > 15) score -= 15; else if (ip > 5) score -= 5;
    score = Math.max(0, score);
    const cls = score >= 85 ? 'text-emerald-700' : (score >= 65 ? 'text-amber-700' : 'text-rose-700');
    document.getElementById('mh-res').innerHTML = `<div class="font-extrabold text-sm ${cls}">Model Health Score: ${score} / 100 (${score >= 85 ? 'KHỎE — Sẵn sàng Shared' : (score >= 65 ? 'CẦN DỌN DẸP' : 'NGUY HIỂM — Bắt buộc Audit')})</div><div class="text-slate-500 mt-1">${cd > 0 ? '⚠ Xóa ngay toàn bộ Imported CAD! ' : ''}${wn > 200 ? '⚠ Xử lý giảm Warnings < 150. ' : ''}${sz > 300 ? '⚠ Tách Federated Model < 300MB.' : ''}</div>`;
}

const clashStates = [
    { pair: 'Cáp PT vs Thép chủ Xà mũ', prio: 'P1' },
    { pair: 'Đáy dầm cầu vượt vs Tĩnh không 5.0m', prio: 'P1' },
    { pair: 'Phễu thoát nước vs Dầm biên I33', prio: 'P1' },
    { pair: 'Hố ga đường đầu cầu vs Bản quá độ', prio: 'P2' },
    { pair: 'Ống gió MEP vs Dầm chuyển C50', prio: 'P1' },
    { pair: 'Cột đèn chiếu sáng vs Tủ điện ATGT', prio: 'P3' }
];
function renderClashMatrixSim() {
    const col = { P1: 'bg-rose-50 border-rose-300 text-rose-800', P2: 'bg-amber-50 border-amber-300 text-amber-800', P3: 'bg-sky-50 border-sky-300 text-sky-800' };
    document.getElementById('c-matrix').innerHTML = clashStates.map((c, idx) => `
        <button onclick="cycleClashPrio(${idx})" class="p-3 rounded-xl border text-left transition-all hover:scale-[1.01] ${col[c.prio]}">
            <div class="flex items-center justify-between"><span class="text-xs font-extrabold">${c.prio}</span><span class="text-[10px] opacity-75">Bấm đổi mức</span></div>
            <div class="text-xs font-semibold mt-1">${c.pair}</div>
        </button>`).join('');
}
function cycleClashPrio(idx) {
    const ord = ['P1', 'P2', 'P3'];
    clashStates[idx].prio = ord[(ord.indexOf(clashStates[idx].prio) + 1) % 3];
    renderClashMatrixSim();
}

function calcMiniCsharp() {
    const L = parseFloat(document.getElementById('ml-cs-l')?.value) || 14.5;
    const B = parseFloat(document.getElementById('ml-cs-b')?.value) || 2.4;
    const H = parseFloat(document.getElementById('ml-cs-h')?.value) || 1.8;
    const ded = parseFloat(document.getElementById('ml-cs-ded')?.value) || 9.36;
    const sides = 2 * (L + B) * H;
    const soffit = L * B;
    const gross = sides + soffit;
    const net = Math.max(0, gross - ded);
    const out = document.getElementById('ml-cs-out');
    if (!out) return;
    out.innerHTML = `<div>// BridgeFormworkCalculator.ComputeNetFormworkM2() — Revit 2025–2027 (UnitTypeId.SquareMeters)</div>
        <div>Mặt thành đứng (|Normal.Z| ≤ 0.05): <strong>${sides.toFixed(2)} m²</strong> · Đáy hẫng (Normal.Z &lt; -0.05): <strong>${soffit.toFixed(2)} m²</strong></div>
        <div>Tổng thô (Gross): <strong>${gross.toFixed(2)} m²</strong> − Trừ tiếp xúc Boolean Difference: <strong class="text-amber-300">${ded.toFixed(2)} m²</strong></div>
        <div class="text-white font-bold pt-0.5">→ HTC_Formwork_m2 (Net) = <span class="text-emerald-400">${net.toFixed(2)} m²</span> (Đã loại mặt đỉnh Normal.Z &gt; 0.05 ✔)</div>`;
}

function runCsharpSandbox() {
    const part = document.getElementById('cs-part')?.value || 'cap';
    const L = parseFloat(document.getElementById('cs-l')?.value) || 14.5;
    const B = parseFloat(document.getElementById('cs-b')?.value) || 2.4;
    const H = parseFloat(document.getElementById('cs-h')?.value) || 1.8;
    const sides = 2 * (L + B) * H;
    const includeSoffit = (part === 'cap' || part === 'i33');
    const soffit = includeSoffit ? (L * B) : 0;
    const deduct = part === 'cap' ? 9.36 : (part === 'i33' ? 0.98 : 0);
    const net = Math.max(0, sides + soffit - deduct);
    const fwOut = document.getElementById('cs-fw-out');
    if (fwOut) {
        fwOut.innerHTML = `<div>Rule: ${includeSoffit ? 'normal.Z <= 0.05 (Thành + Đáy)' : 'Math.Abs(normal.Z) <= 0.05 (Chỉ thành đứng)'}</div>
            <div>Sides: ${sides.toFixed(2)} m² | Soffit: ${soffit.toFixed(2)} m² | Boolean Deduct: -${deduct.toFixed(2)} m²</div>
            <div class="text-white font-bold mt-1">✔ Net Formwork = <span class="text-emerald-400">${net.toFixed(2)} m²</span> (${(net / 0.09290304).toFixed(1)} ft² internal)</div>`;
    }

    const cov = parseFloat(document.getElementById('cs-cov')?.value) || 50;
    const stNom = parseInt(document.getElementById('cs-st')?.value || '12', 10);
    const mnNom = parseInt(document.getElementById('cs-mn')?.value || '25', 10);
    const modelMap = { 10: 11.5, 12: 14.0, 16: 18.0, 20: 22.5, 25: 28.0, 32: 36.0 };
    const dSt = modelMap[stNom] || (stNom * 1.12);
    const dMn = modelMap[mnNom] || (mnNom * 1.12);
    const offSt = cov + dSt / 2;
    const offMn = cov + dSt + dMn / 2;
    const rbOut = document.getElementById('cs-rb-out');
    if (rbOut) {
        rbOut.innerHTML = `<div class="text-emerald-800 font-bold">TargetFrameworks: net48 (R2024) + net8.0-windows (R2025–2027)</div>
            <div class="mt-1 text-slate-700">• Đai D${stNom} → <strong>BarModelDiameter = ${dSt.toFixed(1)} mm</strong> → Tim đai lùi: <strong>${offSt.toFixed(1)} mm</strong></div>
            <div class="text-slate-700">• Chủ D${mnNom} → <strong>BarModelDiameter = ${dMn.toFixed(1)} mm</strong> → Tim chủ lùi: <strong>${offMn.toFixed(1)} mm</strong></div>
            <div class="mt-1 ${cov >= 50 ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}">${cov >= 50 ? '✔ Đạt lớp bảo vệ cầu tối thiểu TCVN 11823 (Cover ≥ 50 mm) · 0 va chạm gân thép!' : '⚠ Cảnh báo: Cover < 50 mm không đạt chuẩn kết cấu cầu TCVN 11823!'}</div>`;
    }
}

