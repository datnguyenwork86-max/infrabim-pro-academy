// Extracted base SVG diagrams (38 diagrams)
        // 2. SƠ ĐỒ KỸ THUẬT SVG INLINE (CHUẨN HÓA ĐÚNG CHỦ ĐỀ CHO TỪNG BÀI)
        // ---------------------------------------------------------------------
        function getDiagramSVG(key) {
            const svgs = {
                auto_sheet_tag: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <rect x="20" y="55" width="130" height="95" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>
                    <text x="85" y="82" text-anchor="middle" fill="#3730A3" font-size="11" font-weight="800">1. ViewSheet.Create</text>
                    <text x="85" y="102" text-anchor="middle" fill="#475569" font-size="10">Đọc danh mục CSV</text>
                    <text x="85" y="120" text-anchor="middle" fill="#475569" font-size="10">BR-S-001 → BR-S-080</text>
                    <path d="M 152 102 L 180 102" stroke="#4F46E5" stroke-width="2"/>
                    <rect x="182" y="55" width="140" height="95" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
                    <text x="252" y="82" text-anchor="middle" fill="#065F46" font-size="11" font-weight="800">2. Viewport.Create</text>
                    <text x="252" y="102" text-anchor="middle" fill="#475569" font-size="10">CanAddViewToSheet()</text>
                    <text x="252" y="120" text-anchor="middle" fill="#475569" font-size="10">Đặt chuẩn tâm khung tên</text>
                    <path d="M 324 102 L 352 102" stroke="#059669" stroke-width="2"/>
                    <rect x="354" y="55" width="130" height="95" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
                    <text x="419" y="82" text-anchor="middle" fill="#92400E" font-size="11" font-weight="800">3. Auto-Tag</text>
                    <text x="419" y="102" text-anchor="middle" fill="#475569" font-size="10">IndependentTag.Create</text>
                    <text x="419" y="120" text-anchor="middle" fill="#475569" font-size="10">28 Cọc · 16 Dầm I33</text>
                    <path d="M 486 102 L 512 102" stroke="#D97706" stroke-width="2"/>
                    <rect x="514" y="55" width="108" height="95" rx="10" fill="#0F172A"/>
                    <text x="568" y="84" text-anchor="middle" fill="#34D399" font-size="11" font-weight="800">4. Export</text>
                    <text x="568" y="104" text-anchor="middle" fill="#E2E8F0" font-size="10">PDF / DWG</text>
                    <text x="568" y="122" text-anchor="middle" fill="#94A3B8" font-size="9">Chuẩn ISO 19650</text>
                    <text x="320" y="28" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">QUY TRÌNH TỰ ĐỘNG DÀN TRANG SHOP DRAWING &amp; XUẤT PDF/DWG</text>
                </svg>`,
                revit_excel_sync: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="26" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">ĐỒNG BỘ 2 CHIỀU REVIT ↔ EXCEL / CSV CHO BOQ &amp; WBS</text>
                    <rect x="28" y="52" width="190" height="125" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>
                    <text x="123" y="76" text-anchor="middle" fill="#3730A3" font-size="12" font-weight="800">Revit Model (.rvt)</text>
                    <text x="123" y="98" text-anchor="middle" fill="#334155" font-size="10">ElementId · Mark · Category</text>
                    <text x="123" y="116" text-anchor="middle" fill="#334155" font-size="10">Volume (ft³ × 0.0283168 → m³)</text>
                    <text x="123" y="138" text-anchor="middle" fill="#059669" font-size="10" font-weight="700">LookupParameter().Set()</text>
                    <text x="123" y="156" text-anchor="middle" fill="#64748B" font-size="9.5">Kiểm tra: not IsReadOnly</text>
                    <path d="M 225 90 L 415 90" stroke="#059669" stroke-width="2.5"/>
                    <text x="320" y="82" text-anchor="middle" fill="#065F46" font-size="10" font-weight="800">1. Export BOQ (m³) →</text>
                    <path d="M 415 135 L 225 135" stroke="#4F46E5" stroke-width="2.5"/>
                    <text x="320" y="152" text-anchor="middle" fill="#3730A3" font-size="10" font-weight="800">← 2. Import WBS / Uniclass (1 Transaction)</text>
                    <rect x="422" y="52" width="190" height="125" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
                    <text x="517" y="76" text-anchor="middle" fill="#065F46" font-size="12" font-weight="800">Excel / CSV (06.THKL)</text>
                    <text x="517" y="98" text-anchor="middle" fill="#334155" font-size="10">HTC_WBS_PourSeq (05.TCTC)</text>
                    <text x="517" y="116" text-anchor="middle" fill="#334155" font-size="10">HTC_ISO_Uniclass_Ss</text>
                    <text x="517" y="138" text-anchor="middle" fill="#334155" font-size="10">HTC_STR_ConcreteGrade</text>
                    <text x="517" y="156" text-anchor="middle" fill="#059669" font-size="9.5" font-weight="700">Đồng bộ 2,000 cấu kiện / 3s</text>
                </svg>`,
                pyrevit_hooks: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="26" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">PYREVIT EVENT HOOKS — NGƯỜI GÁC CỔNG QA/QC TỰ ĐỘNG</text>
                    <rect x="24" y="64" width="150" height="86" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
                    <text x="99" y="92" text-anchor="middle" fill="#991B1B" font-size="11" font-weight="800">Modeler bấm lệnh</text>
                    <text x="99" y="112" text-anchor="middle" fill="#7F1D1D" font-size="10">Import CAD / Sync</text>
                    <text x="99" y="130" text-anchor="middle" fill="#991B1B" font-size="9.5">ID_FILE_IMPORT</text>
                    <path d="M 176 107 L 220 107" stroke="#DC2626" stroke-width="2"/>
                    <rect x="222" y="54" width="196" height="106" rx="12" fill="#0F172A" stroke="#4F46E5" stroke-width="2"/>
                    <text x="320" y="80" text-anchor="middle" fill="#FBBF24" font-size="11" font-weight="800">hooks/command-before-exec</text>
                    <text x="320" y="102" text-anchor="middle" fill="#34D399" font-size="10" font-family="monospace">event_args.Cancel = True</text>
                    <text x="320" y="122" text-anchor="middle" fill="#E2E8F0" font-size="10">forms.alert("Dùng Link CAD!")</text>
                    <text x="320" y="142" text-anchor="middle" fill="#94A3B8" font-size="9">Thời gian chạy &lt; 0.3 giây</text>
                    <path d="M 420 107 L 460 107" stroke="#059669" stroke-width="2"/>
                    <rect x="462" y="64" width="154" height="86" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
                    <text x="539" y="92" text-anchor="middle" fill="#065F46" font-size="11" font-weight="800">Mô hình sạch 100%</text>
                    <text x="539" y="112" text-anchor="middle" fill="#047857" font-size="10">0 CAD rác · 0 sai Workset</text>
                    <text x="539" y="130" text-anchor="middle" fill="#047857" font-size="9.5">Ghi log QA/QC tự động</text>
                </svg>`,
                pyrevit_git_deploy: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="26" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">ĐÓNG GÓI .EXTENSION &amp; TRIỂN KHAI GIT CHO TOÀN CÔNG TY</text>
                    <rect x="22" y="50" width="215" height="130" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>
                    <text x="34" y="72" fill="#3730A3" font-size="10.5" font-weight="800" font-family="monospace">InfraBIM.extension/</text>
                    <text x="44" y="92" fill="#334155" font-size="10" font-family="monospace">└─ InfraBIM.tab/</text>
                    <text x="54" y="110" fill="#334155" font-size="10" font-family="monospace">   └─ Bridge.panel/</text>
                    <text x="64" y="128" fill="#0F766E" font-size="10" font-weight="700" font-family="monospace">      └─ Tool.pushbutton/</text>
                    <text x="74" y="148" fill="#64748B" font-size="9.5" font-family="monospace">         script.py · bundle.yaml</text>
                    <text x="74" y="164" fill="#64748B" font-size="9.5" font-family="monospace">         icon.png (96×96)</text>
                    <path d="M 240 115 L 278 115" stroke="#4F46E5" stroke-width="2"/>
                    <rect x="280" y="70" width="150" height="90" rx="10" fill="#0F172A"/>
                    <text x="355" y="96" text-anchor="middle" fill="#FBBF24" font-size="11" font-weight="800">GitLab / GitHub</text>
                    <text x="355" y="116" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="monospace">pyrevit extend ui</text>
                    <text x="355" y="136" text-anchor="middle" fill="#94A3B8" font-size="9">Auto-Update CLI</text>
                    <path d="M 432 115 L 468 115" stroke="#059669" stroke-width="2"/>
                    <rect x="470" y="70" width="148" height="90" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
                    <text x="544" y="98" text-anchor="middle" fill="#065F46" font-size="11" font-weight="800">50+ Kỹ sư Revit</text>
                    <text x="544" y="118" text-anchor="middle" fill="#047857" font-size="10">Bấm Reload = Bản mới</text>
                    <text x="544" y="138" text-anchor="middle" fill="#047857" font-size="9.5">0 copy USB / Zalo</text>
                </svg>`,
                eir_bep_midp: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="26" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">TRỤC TÀI LIỆU PHÁP LÝ ISO 19650-2: EIR → BEP → LOIN → TIDP → MIDP</text>
                    <rect x="18" y="64" width="110" height="90" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
                    <text x="73" y="92" text-anchor="middle" fill="#92400E" font-size="12" font-weight="800">1. EIR</text>
                    <text x="73" y="112" text-anchor="middle" fill="#78350F" font-size="9.5">Chủ đầu tư ra đề</text>
                    <text x="73" y="130" text-anchor="middle" fill="#78350F" font-size="9">Cần gì? Khi nào?</text>
                    <path d="M 130 109 L 152 109" stroke="#D97706" stroke-width="2"/>
                    <rect x="154" y="64" width="134" height="90" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>
                    <text x="221" y="92" text-anchor="middle" fill="#3730A3" font-size="12" font-weight="800">2. BEP</text>
                    <text x="221" y="112" text-anchor="middle" fill="#334155" font-size="9.5">Pre &amp; Post-Contract</text>
                    <text x="221" y="130" text-anchor="middle" fill="#334155" font-size="9">Kế hoạch triển khai</text>
                    <path d="M 290 109 L 312 109" stroke="#4F46E5" stroke-width="2"/>
                    <rect x="314" y="64" width="138" height="90" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
                    <text x="383" y="90" text-anchor="middle" fill="#115E59" font-size="11" font-weight="800">3. LOIN + TIDP</text>
                    <text x="383" y="110" text-anchor="middle" fill="#334155" font-size="9.5">Mỗi bộ môn lập 1 TIDP</text>
                    <text x="383" y="128" text-anchor="middle" fill="#334155" font-size="9">Chốt rõ ai dựng gì</text>
                    <path d="M 454 109 L 476 109" stroke="#0D9488" stroke-width="2"/>
                    <rect x="478" y="64" width="144" height="90" rx="10" fill="#065F46"/>
                    <text x="550" y="92" text-anchor="middle" fill="#34D399" font-size="12" font-weight="800">4. MIDP TỔNG</text>
                    <text x="550" y="112" text-anchor="middle" fill="#ECFDF5" font-size="9.5">Gom toàn bộ TIDP</text>
                    <text x="550" y="130" text-anchor="middle" fill="#A7F3D0" font-size="9">Kiểm soát hạn giao nộp</text>
                </svg>`,
                cde_4zones: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="26" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">4 VÙNG DỮ LIỆU CDE CHUẨN ISO 19650 (ACC / BIM 360)</text>
                    <rect x="18" y="54" width="136" height="118" rx="10" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5"/>
                    <text x="86" y="78" text-anchor="middle" fill="#991B1B" font-size="11.5" font-weight="800">1. WIP [S0]</text>
                    <text x="86" y="100" text-anchor="middle" fill="#7F1D1D" font-size="9.5">Nội bộ bộ môn dựng</text>
                    <text x="86" y="118" text-anchor="middle" fill="#7F1D1D" font-size="9.5">Modeler: Edit</text>
                    <text x="86" y="142" text-anchor="middle" fill="#DC2626" font-size="9" font-weight="700">Bộ môn khác: KHÔNG THẤY</text>
                    <path d="M 156 112 L 174 112" stroke="#64748B" stroke-width="2"/>
                    <rect x="176" y="54" width="142" height="118" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
                    <text x="247" y="78" text-anchor="middle" fill="#92400E" font-size="11.5" font-weight="800">2. SHARED [S1–S4]</text>
                    <text x="247" y="100" text-anchor="middle" fill="#78350F" font-size="9.5">Đã qua QA/QC nội bộ</text>
                    <text x="247" y="118" text-anchor="middle" fill="#78350F" font-size="9.5">Đa bộ môn Link phối hợp</text>
                    <text x="247" y="142" text-anchor="middle" fill="#B45309" font-size="9" font-weight="700">Modeler: Chỉ View/Link</text>
                    <path d="M 320 112 L 338 112" stroke="#64748B" stroke-width="2"/>
                    <rect x="340" y="54" width="142" height="118" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
                    <text x="411" y="78" text-anchor="middle" fill="#065F46" font-size="11" font-weight="800">3. PUBLISHED [A1–A3]</text>
                    <text x="411" y="100" text-anchor="middle" fill="#047857" font-size="9.5">CĐT đã duyệt phát hành</text>
                    <text x="411" y="118" text-anchor="middle" fill="#047857" font-size="9.5">vd: [A2][C01] Thi công</text>
                    <text x="411" y="142" text-anchor="middle" fill="#059669" font-size="9" font-weight="700">Khóa cứng phát hành</text>
                    <path d="M 484 112 L 502 112" stroke="#64748B" stroke-width="2"/>
                    <rect x="504" y="54" width="118" height="118" rx="10" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5"/>
                    <text x="563" y="78" text-anchor="middle" fill="#334155" font-size="11" font-weight="800">4. ARCHIVED</text>
                    <text x="563" y="104" text-anchor="middle" fill="#475569" font-size="9.5">Lưu vết lịch sử</text>
                    <text x="563" y="122" text-anchor="middle" fill="#475569" font-size="9.5">Đối chứng pháp lý</text>
                </svg>`,
                bim_4d_5d: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="26" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">LIÊN KẾT TỰ ĐỘNG 4D TIẾN ĐỘ &amp; 5D KHỐI LƯỢNG QUA MÃ WBS</text>
                    <rect x="24" y="48" width="185" height="58" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>
                    <text x="116" y="72" text-anchor="middle" fill="#3730A3" font-size="11" font-weight="800">3D Revit Model</text>
                    <text x="116" y="90" text-anchor="middle" fill="#475569" font-size="9.5" font-family="monospace">HTC_WBS_PourSeq</text>
                    <rect x="24" y="120" width="185" height="58" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
                    <text x="116" y="144" text-anchor="middle" fill="#92400E" font-size="11" font-weight="800">Tiến độ P6 / MS Project</text>
                    <text x="116" y="162" text-anchor="middle" fill="#475569" font-size="9.5" font-family="monospace">Task_WBS_ID (05.TCTC)</text>
                    <path d="M 212 77 L 256 105 M 212 149 L 256 121" stroke="#0F766E" stroke-width="2"/>
                    <rect x="258" y="68" width="170" height="90" rx="12" fill="#0F172A"/>
                    <text x="343" y="96" text-anchor="middle" fill="#34D399" font-size="11" font-weight="800">Auto-Attach Rules</text>
                    <text x="343" y="116" text-anchor="middle" fill="#E2E8F0" font-size="9.5">Search Sets == WBS</text>
                    <text x="343" y="136" text-anchor="middle" fill="#94A3B8" font-size="9">Không vỡ link khi update NWC</text>
                    <path d="M 430 113 L 462 113" stroke="#059669" stroke-width="2"/>
                    <rect x="464" y="54" width="154" height="118" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
                    <text x="541" y="82" text-anchor="middle" fill="#065F46" font-size="11" font-weight="800">4D + 5D Output</text>
                    <text x="541" y="104" text-anchor="middle" fill="#047857" font-size="9.5">• Video lao lắp 21 Dầm I</text>
                    <text x="541" y="124" text-anchor="middle" fill="#047857" font-size="9.5">• Kiểm tra vị trí đứng cẩu</text>
                    <text x="541" y="144" text-anchor="middle" fill="#047857" font-size="9.5">• BOQ 5D sai số &lt; 2%</text>
                </svg>`,
                ifc43_cobie: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="26" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">NGHIỆM THU AS-BUILT (LOD 500) → IFC 4.3 (PSET) → COBIE / AIM</text>
                    <rect x="20" y="62" width="136" height="96" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>
                    <text x="88" y="88" text-anchor="middle" fill="#3730A3" font-size="11" font-weight="800">1. Cleanup As-Built</text>
                    <text x="88" y="108" text-anchor="middle" fill="#475569" font-size="9.5">Purge · Xóa View nháp</text>
                    <text x="88" y="126" text-anchor="middle" fill="#475569" font-size="9.5">Khóa VN-2000</text>
                    <path d="M 158 110 L 180 110" stroke="#4F46E5" stroke-width="2"/>
                    <rect x="182" y="62" width="144" height="96" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
                    <text x="254" y="88" text-anchor="middle" fill="#115E59" font-size="11" font-weight="800">2. Export IFC 4.3</text>
                    <text x="254" y="108" text-anchor="middle" fill="#334155" font-size="9.5">Bật User Defined Psets</text>
                    <text x="254" y="126" text-anchor="middle" fill="#334155" font-size="9.5">Giữ 100% Shared Params</text>
                    <path d="M 328 110 L 350 110" stroke="#0D9488" stroke-width="2"/>
                    <rect x="352" y="62" width="128" height="96" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
                    <text x="416" y="88" text-anchor="middle" fill="#92400E" font-size="11" font-weight="800">3. QA Độc lập</text>
                    <text x="416" y="108" text-anchor="middle" fill="#78350F" font-size="9.5">Solibri / BIMcollab</text>
                    <text x="416" y="126" text-anchor="middle" fill="#78350F" font-size="9.5">Soi hình &amp; Pset</text>
                    <path d="M 482 110 L 504 110" stroke="#D97706" stroke-width="2"/>
                    <rect x="506" y="62" width="116" height="96" rx="10" fill="#065F46"/>
                    <text x="564" y="90" text-anchor="middle" fill="#34D399" font-size="11" font-weight="800">4. COBie / AIM</text>
                    <text x="564" y="110" text-anchor="middle" fill="#ECFDF5" font-size="9.5">Bàn giao Vận hành</text>
                    <text x="564" y="128" text-anchor="middle" fill="#A7F3D0" font-size="9">&amp; Bảo trì Cầu/Nhà</text>
                </svg>`,
                pt_slab: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="24" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">SÀN PHẲNG CÁP DỰ ỨNG LỰC (PT SLAB) &amp; VÙNG CẤM KHOAN LỖ MEP</text>
                    <rect x="30" y="68" width="580" height="54" rx="4" fill="#E2E8F0" stroke="#475569" stroke-width="1.5"/>
                    <rect x="85" y="122" width="38" height="58" fill="#94A3B8" stroke="#334155"/>
                    <rect x="301" y="122" width="38" height="58" fill="#94A3B8" stroke="#334155"/>
                    <rect x="517" y="122" width="38" height="58" fill="#94A3B8" stroke="#334155"/>
                    <path d="M 38 95 Q 104 72, 160 105 T 320 75 T 480 105 Q 536 72, 602 95" fill="none" stroke="#DC2626" stroke-width="3"/>
                    <rect x="30" y="88" width="12" height="14" fill="#0F172A"/>
                    <rect x="598" y="88" width="12" height="14" fill="#0F172A"/>
                    <rect x="200" y="64" width="28" height="62" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5" stroke-dasharray="3 2"/>
                    <text x="214" y="56" text-anchor="middle" fill="#B45309" font-size="9.5" font-weight="800">Lỗ MEP (Đạt)</text>
                    <text x="104" y="194" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">Cột C1 (Gối trên)</text>
                    <text x="320" y="194" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="800">Cáp PT Parabol (Cấm cắt cáp!)</text>
                    <text x="536" y="194" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">Đầu kéo / Đầu chết</text>
                </svg>`,
                transfer_girder: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="24" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">DẦM / SÀN CHUYỂN (TRANSFER GIRDER H=2.4m) — THÉP D32–D40 &amp; COUPLER</text>
                    <rect x="190" y="38" width="32" height="44" fill="#CBD5E1" stroke="#475569"/>
                    <rect x="418" y="38" width="32" height="44" fill="#CBD5E1" stroke="#475569"/>
                    <rect x="65" y="82" width="510" height="58" rx="4" fill="#475569" stroke="#0F172A" stroke-width="1.5"/>
                    <line x1="75" y1="94" x2="565" y2="94" stroke="#FBBF24" stroke-width="3"/>
                    <line x1="75" y1="126" x2="565" y2="126" stroke="#34D399" stroke-width="3.5"/>
                    <line x1="75" y1="133" x2="565" y2="133" stroke="#34D399" stroke-width="3.5"/>
                    <rect x="240" y="122" width="22" height="7" rx="2" fill="#EF4444"/>
                    <rect x="380" y="129" width="22" height="7" rx="2" fill="#EF4444"/>
                    <rect x="85" y="140" width="50" height="50" fill="#94A3B8" stroke="#334155"/>
                    <rect x="505" y="140" width="50" height="50" fill="#94A3B8" stroke="#334155"/>
                    <text x="320" y="114" text-anchor="middle" fill="#FFF" font-size="10.5" font-weight="800">Dầm Chuyển C50 · Thép nhiều lớp D32 + Coupler so le 50%</text>
                    <text x="320" y="182" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="700">Kiểm soát khe hở đầm dùi &amp; nhiệt thủy hóa bê tông khối lớn</text>
                </svg>`,
                dwall_topdown: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="24" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">TƯỜNG VÂY (D-WALL), CỌC BARRETT &amp; HỆ CHỐNG TẦNG HẦM SÂU</text>
                    <rect x="52" y="46" width="24" height="145" fill="#475569"/>
                    <rect x="564" y="46" width="24" height="145" fill="#475569"/>
                    <rect x="76" y="64" width="488" height="12" fill="#0284C7"/>
                    <rect x="76" y="112" width="488" height="12" fill="#0D9488"/>
                    <rect x="76" y="160" width="488" height="16" fill="#334155"/>
                    <rect x="200" y="54" width="12" height="136" fill="#D97706"/>
                    <rect x="428" y="54" width="12" height="136" fill="#D97706"/>
                    <text x="320" y="58" text-anchor="middle" fill="#0369A1" font-size="9.5" font-weight="800">Sàn B1 / Hệ Shoring H-Beam đợt 1</text>
                    <text x="320" y="106" text-anchor="middle" fill="#0F766E" font-size="9.5" font-weight="800">Sàn B2 / Hệ chống đợt 2 + Kingpost H400</text>
                    <text x="320" y="152" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="800">Bản đáy hầm (Mat Foundation) &amp; Cọc Barrett</text>
                    <text x="64" y="203" text-anchor="middle" fill="#334155" font-size="9" font-weight="700">D-Wall</text>
                    <text x="576" y="203" text-anchor="middle" fill="#334155" font-size="9" font-weight="700">D-Wall</text>
                </svg>`,
                infra_geology_profile: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="0" y="0" width="640" height="220" rx="12" fill="#F8FAFC"/>
                    <text x="320" y="22" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">ĐỊA CHẤT HỐ KHOAN, PROFILE 2D MẶT CẦU &amp; HẠ TẦNG PHỤ TRỢ</text>
                    <!-- Deck Profile 2D + Barrier -->
                    <path d="M 30 56 L 280 56 L 280 68 L 30 68 Z" fill="#4F46E5"/>
                    <rect x="30" y="42" width="14" height="14" fill="#0F766E"/>
                    <rect x="266" y="42" width="14" height="14" fill="#0F766E"/>
                    <text x="155" y="48" text-anchor="middle" fill="#3730A3" font-size="9.5" font-weight="800">Profile 2D: Bản mặt cầu &amp; Gờ lan can (Sweep)</text>
                    <!-- Geology layers + Borehole Pile -->
                    <rect x="30" y="90" width="250" height="32" fill="#FEF3C7" stroke="#D97706" stroke-width="1"/>
                    <rect x="30" y="122" width="250" height="36" fill="#E2E8F0" stroke="#64748B" stroke-width="1"/>
                    <rect x="30" y="158" width="250" height="38" fill="#CBD5E1" stroke="#334155" stroke-width="1"/>
                    <rect x="142" y="72" width="24" height="110" fill="#334155" stroke="#0F172A" stroke-width="1.2"/>
                    <text x="86" y="110" text-anchor="middle" fill="#92400E" font-size="9" font-weight="700">Lớp 1: Đất đắp</text>
                    <text x="86" y="144" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">Lớp 2: Sét dẻo</text>
                    <text x="86" y="180" text-anchor="middle" fill="#0F172A" font-size="9" font-weight="800">Lớp 3: Đá/Sét cứng</text>
                    <text x="225" y="178" text-anchor="middle" fill="#059669" font-size="9" font-weight="800">Ngàm mũi cọc ✔</text>
                    <!-- Right side: Manhole + Culvert + Technical Trench + Formwork -->
                    <rect x="315" y="44" width="300" height="72" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
                    <text x="465" y="65" text-anchor="middle" fill="#115E59" font-size="11" font-weight="800">Thư viện Hạ tầng Tham biến</text>
                    <text x="465" y="84" text-anchor="middle" fill="#334155" font-size="10">• Hố ga tham biến (tự đổi H theo đáy cống)</text>
                    <text x="465" y="102" text-anchor="middle" fill="#334155" font-size="10">• Cống tròn ly tâm · Hào kỹ thuật thoát nước</text>
                    <rect x="315" y="128" width="300" height="68" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>
                    <text x="465" y="150" text-anchor="middle" fill="#3730A3" font-size="11" font-weight="800">Phân chia Family theo Dự toán &amp; Ván khuôn</text>
                    <text x="465" y="170" text-anchor="middle" fill="#334155" font-size="10">Tách khối đúng định mức → Xuất m³ BT &amp; m² Ván khuôn</text>
                </svg>`,
                suoi_cho_master: `<svg viewBox="0 0 720 245" class="w-full max-w-[720px] h-auto font-sans">
                    <rect x="0" y="0" width="720" height="245" rx="14" fill="#F8FAFC"/>
                    <text x="360" y="22" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="800">CẦU SUỐI CHỢ NHÁNH 2 (KM7+677.65) · SƠ ĐỒ 3 NHỊP: 18.6 + 24.54 + 18.6m · L = 75.592m · B = 10.5m</text>
                    <!-- Deck & 3 Spans -->
                    <rect x="64" y="64" width="176" height="16" rx="2" fill="#4F46E5"/>
                    <rect x="244" y="62" width="232" height="18" rx="2" fill="#0D9488"/>
                    <rect x="480" y="64" width="176" height="16" rx="2" fill="#4F46E5"/>
                    <!-- Continuity slabs over T1 & T2 -->
                    <rect x="228" y="56" width="28" height="7" rx="2" fill="#F59E0B"/>
                    <rect x="464" y="56" width="28" height="7" rx="2" fill="#F59E0B"/>
                    <text x="152" y="76" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">7×I18.6 C50</text>
                    <text x="360" y="75" text-anchor="middle" fill="#FFF" font-size="10" font-weight="800">7×I24.54 C50 (Nhịp giữa)</text>
                    <text x="568" y="76" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="700">7×I18.6 C50</text>
                    <!-- Span dims -->
                    <line x1="64" y1="44" x2="240" y2="44" stroke="#64748B" stroke-width="1.2"/>
                    <line x1="244" y1="44" x2="476" y2="44" stroke="#0F766E" stroke-width="1.4"/>
                    <line x1="480" y1="44" x2="656" y2="44" stroke="#64748B" stroke-width="1.2"/>
                    <text x="152" y="39" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">18.60 m</text>
                    <text x="360" y="39" text-anchor="middle" fill="#0F766E" font-size="10.5" font-weight="800">24.54 m</text>
                    <text x="568" y="39" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">18.60 m</text>
                    <!-- Bearings (42 sets) -->
                    <rect x="74" y="80" width="12" height="5" fill="#DC2626"/>
                    <rect x="228" y="80" width="10" height="5" fill="#DC2626"/>
                    <rect x="246" y="80" width="10" height="5" fill="#DC2626"/>
                    <rect x="464" y="80" width="10" height="5" fill="#DC2626"/>
                    <rect x="482" y="80" width="10" height="5" fill="#DC2626"/>
                    <rect x="634" y="80" width="12" height="5" fill="#DC2626"/>
                    <!-- Abutment M1 -->
                    <path d="M 38 85 L 92 85 L 92 142 L 38 142 Z" fill="#CBD5E1" stroke="#475569" stroke-width="1.3"/>
                    <rect x="30" y="142" width="70" height="16" fill="#94A3B8" stroke="#334155" stroke-width="1.2"/>
                    <text x="65" y="116" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">Mố M1</text>
                    <!-- Pier T1 -->
                    <rect x="218" y="85" width="48" height="14" rx="2" fill="#0F766E"/>
                    <rect x="230" y="99" width="24" height="43" fill="#14B8A6" stroke="#0F766E" stroke-width="1.2"/>
                    <rect x="212" y="142" width="60" height="16" fill="#0F766E"/>
                    <text x="242" y="123" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="800">T1</text>
                    <!-- Pier T2 -->
                    <rect x="454" y="85" width="48" height="14" rx="2" fill="#0F766E"/>
                    <rect x="466" y="99" width="24" height="43" fill="#14B8A6" stroke="#0F766E" stroke-width="1.2"/>
                    <rect x="448" y="142" width="60" height="16" fill="#0F766E"/>
                    <text x="478" y="123" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="800">T2</text>
                    <!-- Abutment M2 -->
                    <path d="M 628 85 L 682 85 L 682 142 L 628 142 Z" fill="#CBD5E1" stroke="#475569" stroke-width="1.3"/>
                    <rect x="620" y="142" width="70" height="16" fill="#94A3B8" stroke="#334155" stroke-width="1.2"/>
                    <text x="655" y="116" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">Mố M2</text>
                    <!-- Piles (6 + 4 + 4 + 6 = 20 piles) -->
                    <g fill="#475569">
                        <rect x="42" y="158" width="8" height="42"/><rect x="61" y="158" width="8" height="42"/><rect x="80" y="158" width="8" height="42"/>
                        <rect x="224" y="158" width="10" height="44"/><rect x="250" y="158" width="10" height="44"/>
                        <rect x="460" y="158" width="10" height="44"/><rect x="486" y="158" width="10" height="44"/>
                        <rect x="632" y="158" width="8" height="42"/><rect x="651" y="158" width="8" height="42"/><rect x="670" y="158" width="8" height="42"/>
                    </g>
                    <text x="65" y="214" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">6 cọc M1</text>
                    <text x="242" y="214" text-anchor="middle" fill="#0F766E" font-size="9.5" font-weight="800">4 cọc T1 · Xà mũ C30</text>
                    <text x="478" y="214" text-anchor="middle" fill="#0F766E" font-size="9.5" font-weight="800">4 cọc T2 · Xà mũ C30</text>
                    <text x="655" y="214" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">6 cọc M2</text>
                    <!-- Legend footer -->
                    <text x="360" y="235" text-anchor="middle" fill="#475569" font-size="9.5">Tổng: 21 Dầm I C50 (131.09 m³) · 2 Trụ T1–T2 C30 (279.55 m³, 21.00t thép) · 20 Cọc (804.42 m³, 4,128 cóc nối) · 42 Gối cao su</text>
                </svg>`,
                vn2000: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <circle cx="145" cy="115" r="80" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5" stroke-dasharray="5 4"/>
                    <text x="145" y="48" text-anchor="middle" fill="#3730A3" font-size="11" font-weight="700">Vùng an toàn Revit (R &lt; 33km)</text>
                    <circle cx="145" cy="115" r="5" fill="#4F46E5"/>
                    <text x="145" y="135" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">Internal Origin (0,0)</text>
                    <path d="M 420 115 C 350 65, 285 65, 222 108" fill="none" stroke="#10B981" stroke-width="2.5" class="svg-flow"/>
                    <rect x="250" y="48" width="166" height="24" rx="6" fill="#059669"/>
                    <text x="333" y="64" text-anchor="middle" fill="#FFF" font-size="11" font-weight="700">GetTotalTransform()</text>
                    <rect x="425" y="55" width="195" height="120" rx="12" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.5"/>
                    <text x="522" y="78" text-anchor="middle" fill="#C2410C" font-size="12" font-weight="800">Hệ VN-2000 (Shared)</text>
                    <text x="440" y="102" fill="#0F172A" font-size="11" font-family="monospace">E: 500,120.50 m</text>
                    <text x="440" y="122" fill="#0F172A" font-size="11" font-family="monospace">N: 1,190,250.25 m</text>
                    <text x="440" y="142" fill="#0F172A" font-size="11" font-family="monospace">Z: -2.50 m (÷ 0.3048 ft)</text>
                </svg>`,
                curve_vector: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <path d="M 45 180 Q 320 20 595 165" fill="none" stroke="#4F46E5" stroke-width="3" stroke-dasharray="8 5"/>
                    <g transform="translate(320, 100) rotate(-18)">
                        <rect x="-22" y="-34" width="44" height="68" rx="6" fill="#FED7AA" stroke="#EA580C" stroke-width="2"/>
                        <text x="0" y="4" text-anchor="middle" fill="#9A3412" font-size="10" font-weight="800">TRỤ P2</text>
                    </g>
                    <line x1="320" y1="100" x2="425" y2="100" stroke="#10B981" stroke-width="2.5"/>
                    <text x="432" y="104" fill="#059669" font-size="11" font-weight="700">BasisX (Tiếp tuyến)</text>
                    <line x1="320" y1="100" x2="320" y2="25" stroke="#DC2626" stroke-width="2.5"/>
                    <text x="328" y="30" fill="#DC2626" font-size="11" font-weight="700">BasisY (Pháp tuyến)</text>
                    <text x="90" y="170" fill="#4F46E5" font-size="11" font-weight="700">Tim tuyến cầu 3D (ComputeDerivatives)</text>
                </svg>`,
                civil3d_flow: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="20" y="45" width="165" height="130" rx="12" fill="#ECFEFF" stroke="#0891B2" stroke-width="2"/>
                    <text x="102" y="72" text-anchor="middle" fill="#155E75" font-size="12" font-weight="800">1. CIVIL 3D</text>
                    <text x="34" y="98" fill="#0F172A" font-size="10.5">• Alignment (Tim bằng)</text>
                    <text x="34" y="120" fill="#0F172A" font-size="10.5">• Profile (Trắc dọc Z)</text>
                    <text x="34" y="142" fill="#0F172A" font-size="10.5">• Superelevation ic (%)</text>
                    <line x1="185" y1="110" x2="230" y2="110" stroke="#0D9488" stroke-width="2.5" class="svg-flow"/>
                    <rect x="232" y="55" width="168" height="110" rx="12" fill="#F0FDFA" stroke="#0D9488" stroke-width="2"/>
                    <text x="316" y="80" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="800">2. BẢNG DỮ LIỆU CSV</text>
                    <text x="246" y="104" fill="#0F172A" font-size="10" font-family="monospace">Station, East, North</text>
                    <text x="246" y="122" fill="#0F172A" font-size="10" font-family="monospace">Design_Z, Grade_Pct</text>
                    <text x="246" y="140" fill="#0D9488" font-size="10" font-family="monospace" font-weight="700">Angle = atan(ic/100)</text>
                    <line x1="400" y1="110" x2="445" y2="110" stroke="#4F46E5" stroke-width="2.5" class="svg-flow"/>
                    <rect x="447" y="45" width="172" height="130" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
                    <text x="533" y="72" text-anchor="middle" fill="#3730A3" font-size="12" font-weight="800">3. REVIT BRIDGE</text>
                    <text x="460" y="98" fill="#0F172A" font-size="10.5">• 3D Reference Spline</text>
                    <text x="460" y="120" fill="#0F172A" font-size="10.5">• Adaptive Girder/Deck</text>
                    <text x="460" y="142" fill="#0F172A" font-size="10.5">• Rotation Angle chuẩn</text>
                </svg>`,
                freeform: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <polygon points="135,198 275,198 250,28 160,28" fill="#E2E8F0" stroke="#475569" stroke-width="2"/>
                    <polygon points="153,183 257,183 236,43 174,43" fill="none" stroke="#EA580C" stroke-width="3" stroke-dasharray="6 3"/>
                    <circle cx="135" cy="198" r="5" fill="#4F46E5"/><circle cx="275" cy="198" r="5" fill="#4F46E5"/>
                    <circle cx="250" cy="28" r="5" fill="#4F46E5"/><circle cx="160" cy="28" r="5" fill="#4F46E5"/>
                    <rect x="330" y="38" width="280" height="145" rx="12" fill="#FFF7ED" stroke="#FDBA74"/>
                    <text x="346" y="65" fill="#9A3412" font-size="12" font-weight="800">Adaptive Component &amp; Free-Form Rebar</text>
                    <text x="346" y="92" fill="#0F172A" font-size="11">• AdaptiveComponentInstanceUtils đặt 4 điểm</text>
                    <text x="346" y="116" fill="#0F172A" font-size="11">• Offset cạnh vào lớp bảo vệ bê tông (50mm)</text>
                    <text x="346" y="140" fill="#EA580C" font-size="11" font-family="monospace" font-weight="700">Rebar.CreateFreeForm()</text>
                    <text x="346" y="164" fill="#64748B" font-size="10">Kiểm tra va chạm ống gen PT bằng Solid Intersect</text>
                </svg>`,
                pier_pt: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <polygon points="50,48 290,48 290,82 225,110 225,196 115,196 115,110 50,82" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
                    <path d="M 62 72 Q 170 46 278 72" fill="none" stroke="#DC2626" stroke-width="4"/>
                    <rect x="52" y="63" width="14" height="18" fill="#B91C1C"/><rect x="274" y="63" width="14" height="18" fill="#B91C1C"/>
                    <line x1="130" y1="56" x2="130" y2="190" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="4 2"/>
                    <line x1="210" y1="56" x2="210" y2="190" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="4 2"/>
                    <rect x="124" y="138" width="12" height="18" rx="2" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
                    <rect x="204" y="152" width="12" height="18" rx="2" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
                    <rect x="320" y="28" width="295" height="165" rx="12" fill="#F0FDFA" stroke="#5EEAD4"/>
                    <text x="336" y="54" fill="#0F766E" font-size="12" font-weight="800">Trụ Cầu, Xà Mũ, PT Ducts &amp; Coupler</text>
                    <text x="336" y="80" fill="#DC2626" font-size="11" font-weight="700">• Ống gen PT (Sweep 3D) + Hốc neo 2 đầu xà mũ</text>
                    <text x="336" y="104" fill="#2563EB" font-size="11" font-weight="700">• Thép chủ D32 (Can Host Rebar = Yes)</text>
                    <text x="336" y="128" fill="#B45309" font-size="11" font-weight="700">• Coupler nối so le cách nhau >= 600mm</text>
                    <text x="336" y="154" fill="#334155" font-size="10.5">Kiểm tra xung đột 3D giữa ống gen PT &amp; cốt thép chủ</text>
                    <text x="336" y="174" fill="#059669" font-size="10.5" font-family="monospace">Material Behavior = Concrete</text>
                </svg>`,
                rebar_family: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="25" y="24" width="275" height="172" rx="12" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.5"/>
                    <text x="162" y="45" text-anchor="middle" fill="#9A3412" font-size="11.5" font-weight="800">Metric Rebar Shape.rft (Shape 51 / U-Bar)</text>
                    <path d="M 75 72 L 75 152 Q 75 166 90 166 L 234 166 Q 248 166 248 152 L 248 72" fill="none" stroke="#EA580C" stroke-width="6" stroke-linecap="round"/>
                    <line x1="60" y1="72" x2="60" y2="166" stroke="#475569" stroke-width="1.2"/><text x="48" y="122" fill="#0F172A" font-size="11" font-weight="800">A</text>
                    <line x1="75" y1="182" x2="248" y2="182" stroke="#475569" stroke-width="1.2"/><text x="162" y="193" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="800">B</text>
                    <line x1="263" y1="72" x2="263" y2="166" stroke="#475569" stroke-width="1.2"/><text x="275" y="122" fill="#0F172A" font-size="11" font-weight="800">C</text>
                    <circle cx="90" cy="152" r="14" fill="none" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="3 2"/>
                    <text x="122" y="144" fill="#2563EB" font-size="10" font-weight="700">R_bend = k·d</text>
                    <rect x="320" y="24" width="295" height="172" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
                    <text x="336" y="48" fill="#0F172A" font-size="12" font-weight="800">Chuẩn hóa Rebar Shape cho BBS Cầu</text>
                    <text x="336" y="74" fill="#334155" font-size="11">1. Khóa Reference Planes cho từng đoạn A, B, C...</text>
                    <text x="336" y="98" fill="#334155" font-size="11">2. Gán Shared Parameter (A, B, C) để lên bảng BBS</text>
                    <text x="336" y="122" fill="#EA580C" font-size="10.5" font-family="monospace" font-weight="700">L_cut = A + B + C - 2*(r + d)</text>
                    <text x="336" y="146" fill="#334155" font-size="11">3. Bán kính uốn chuẩn TCVN 5574 / BS 8666:</text>
                    <text x="336" y="168" fill="#0D9488" font-size="10.5" font-family="monospace">D &lt;= 16: 4d | D >= 20: 7d (AASHTO: 6d–8d)</text>
                </svg>`,
                coupler_family: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="24" y="24" width="296" height="172" rx="12" fill="#F0FDFA" stroke="#5EEAD4" stroke-width="1.5"/>
                    <text x="172" y="46" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="800">Cấu tạo Rebar Coupler (Ống nối ren cơ khí)</text>
                    <rect x="38" y="98" width="98" height="24" fill="#64748B" stroke="#0F172A" stroke-width="1.5"/>
                    <rect x="208" y="98" width="98" height="24" fill="#64748B" stroke="#0F172A" stroke-width="1.5"/>
                    <rect x="116" y="88" width="112" height="44" rx="5" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
                    <line x1="172" y1="88" x2="172" y2="132" stroke="#78350F" stroke-width="2" stroke-dasharray="3 2"/>
                    <text x="172" y="114" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="800">COUPLER D32</text>
                    <line x1="116" y1="150" x2="228" y2="150" stroke="#0F172A" stroke-width="1.2"/>
                    <text x="172" y="165" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="700">L_coupler (80–95mm)</text>
                    <text x="82" y="80" text-anchor="middle" fill="#2563EB" font-size="9.5" font-weight="700">End Treatment</text>
                    <text x="260" y="80" text-anchor="middle" fill="#2563EB" font-size="9.5" font-weight="700">Ren song song</text>
                    <rect x="336" y="24" width="280" height="172" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
                    <text x="352" y="48" fill="#0F172A" font-size="12" font-weight="800">Metric Structural Rebar Coupler.rft</text>
                    <text x="352" y="74" fill="#334155" font-size="10.5">• Gắn Lookup Table (CSV) tự đổi OD &amp; L theo D20–D40</text>
                    <text x="352" y="98" fill="#334155" font-size="10.5">• Thiết lập End Treatment (Parallel / Tapered Thread)</text>
                    <text x="352" y="122" fill="#B45309" font-size="10.5" font-family="monospace" font-weight="700">BarCut_Adj = -0.5 * Gap_Center</text>
                    <text x="352" y="146" fill="#334155" font-size="10.5">• Kiểm soát khoảng hở tối thiểu giữa 2 ống nối</text>
                    <text x="352" y="170" fill="#059669" font-size="10.5" font-weight="700">• Tự động xuất Coupler Schedule theo mã WBS</text>
                </svg>`,
                i33_skew: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <polygon points="60,150 285,112 285,68 60,106" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>
                    <line x1="60" y1="60" x2="60" y2="175" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>
                    <line x1="285" y1="42" x2="285" y2="145" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>
                    <circle cx="60" cy="128" r="5" fill="#4F46E5"/><circle cx="285" cy="90" r="5" fill="#4F46E5"/>
                    <text x="172" y="42" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="800">Dầm I33 / Super-T trên Dốc dọc (Always Vertical)</text>
                    <text x="60" y="190" text-anchor="middle" fill="#4F46E5" font-size="10" font-weight="700">Point 1</text>
                    <text x="285" y="160" text-anchor="middle" fill="#4F46E5" font-size="10" font-weight="700">Point 2</text>
                    <text x="175" y="178" text-anchor="middle" fill="#DC2626" font-size="10" font-weight="700">Đầu dầm thẳng đứng theo trọng lực!</text>
                    <rect x="330" y="28" width="285" height="164" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
                    <text x="346" y="54" fill="#0F172A" font-size="12" font-weight="800">Adaptive 2 Điểm + Cắt vát Góc Skew</text>
                    <text x="346" y="80" fill="#334155" font-size="11">• Point 1 &amp; Point 2 nối bằng Reference Line 3D</text>
                    <text x="346" y="104" fill="#334155" font-size="11">• Bật Always Vertical để đầu dầm không bị nghiêng</text>
                    <text x="346" y="128" fill="#0D9488" font-size="11" font-family="monospace" font-weight="700">Void_Skew xoay theo Skew_Angle</text>
                    <text x="346" y="152" fill="#334155" font-size="11">• Tích hợp độ vồng ngược (Camber) giữa nhịp</text>
                    <text x="346" y="174" fill="#64748B" font-size="10">Category: Bridge Framing (Revit 2023+)</text>
                </svg>`,
                section_skew: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <g transform="translate(180, 112) rotate(28)">
                        <rect x="-72" y="-46" width="144" height="92" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" stroke-dasharray="6 4"/>
                        <rect x="-42" y="-20" width="84" height="40" fill="#CBD5E1" stroke="#0F172A" stroke-width="2"/>
                        <line x1="-85" y1="0" x2="85" y2="0" stroke="#EA580C" stroke-width="2.5"/>
                        <text x="0" y="4" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">TRỤ XIÊN 28°</text>
                    </g>
                    <line x1="295" y1="112" x2="365" y2="112" stroke="#10B981" stroke-width="2.5" class="svg-flow"/>
                    <rect x="380" y="28" width="225" height="168" rx="10" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>
                    <text x="492" y="48" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="800">MẶT CẮT NGANG (ViewSection)</text>
                    <rect x="425" y="62" width="135" height="22" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/>
                    <rect x="462" y="84" width="60" height="68" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
                    <rect x="420" y="152" width="145" height="22" fill="#94A3B8" stroke="#0F172A" stroke-width="1.5"/>
                </svg>`,
                abutment: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <polygon points="80,185 240,185 240,155 205,155 205,55 170,55 170,90 120,90 120,155 80,155" fill="#CBD5E1" stroke="#0F172A" stroke-width="2"/>
                    <polygon points="120,90 60,125 60,155 120,155" fill="#99F6E4" stroke="#0D9488" stroke-width="2"/>
                    <rect x="174" y="43" width="26" height="12" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
                    <text x="90" y="142" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="800">Tường cánh</text>
                    <text x="187" y="36" text-anchor="middle" fill="#B45309" font-size="10" font-weight="700">Gối &amp; Đá kê</text>
                    <text x="160" y="174" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="700">Bệ mố (Abutment)</text>
                    <rect x="295" y="32" width="315" height="156" rx="12" fill="#F0FDFA" stroke="#5EEAD4"/>
                    <text x="312" y="58" fill="#0F766E" font-size="12" font-weight="800">Family Mố Cầu Tham Biến &amp; Nested Family</text>
                    <text x="312" y="84" fill="#0F172A" font-size="11">• Khóa Reference Planes theo góc vát tường cánh α</text>
                    <text x="312" y="108" fill="#0F172A" font-size="11">• Nested Family: Gối cầu + Đá kê gối (Shared = Yes)</text>
                    <text x="312" y="132" fill="#0D9488" font-size="11" font-family="monospace" font-weight="700">H_Wing = H_Top - L_Wing * tan(Slope)</text>
                    <text x="312" y="156" fill="#64748B" font-size="10">Tự động cập nhật cao độ đá kê gối theo độ dốc siêu cao</text>
                </svg>`,
                box_girder: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <g transform="translate(175, 110) rotate(-4.5)">
                        <polygon points="-135,-42 135,-42 135,-24 82,-16 62,55 -62,55 -82,-16 -135,-24" fill="#CCFBF1" stroke="#0F766E" stroke-width="2.2"/>
                        <polygon points="-58,-18 58,-18 46,38 -46,38" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.8"/>
                        <circle cx="-68" cy="-8" r="4" fill="#EA580C"/><circle cx="68" cy="-8" r="4" fill="#EA580C"/>
                        <line x1="-145" y1="-54" x2="145" y2="-54" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="4 3"/>
                        <text x="0" y="-60" text-anchor="middle" fill="#DC2626" font-size="10" font-weight="700">Độ dốc siêu cao ic = 4.5%</text>
                    </g>
                    <rect x="345" y="30" width="275" height="160" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/>
                    <text x="360" y="55" fill="#0F172A" font-size="12" font-weight="800">Dầm Hộp Đúc Hẫng (Parabolic Haunch)</text>
                    <text x="360" y="82" fill="#0F766E" font-size="11" font-family="monospace" font-weight="700">h(x) = H_mid + (H_pier-H_mid)*(x/L)²</text>
                    <text x="360" y="108" fill="#334155" font-size="11">• Adaptive Profile 2 điểm (Đầu đốt – Cuối đốt)</text>
                    <text x="360" y="130" fill="#334155" font-size="11">• Hosted Point: Rotation = atan(ic/100)</text>
                    <text x="360" y="152" fill="#334155" font-size="11">• Tạo khối bằng Create Form (Loft 2 tiết diện)</text>
                    <text x="360" y="174" fill="#EA580C" font-size="10" font-weight="600">• Ống gen dự ứng lực (PT Ducts) chạy dọc sườn hộp</text>
                </svg>`,
                bridge_accessories: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="40" y="65" width="240" height="22" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.8"/>
                    <polygon points="40,65 55,30 66,30 66,65" fill="#94A3B8" stroke="#0F172A" stroke-width="1.5"/>
                    <polygon points="280,65 265,30 254,30 254,65" fill="#94A3B8" stroke="#0F172A" stroke-width="1.5"/>
                    <rect x="148" y="60" width="24" height="10" fill="#F59E0B" stroke="#92400E" stroke-width="1.5"/>
                    <rect x="75" y="128" width="170" height="24" fill="#94A3B8" stroke="#0F172A" stroke-width="1.8"/>
                    <rect x="92" y="152" width="24" height="45" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/>
                    <rect x="204" y="152" width="24" height="45" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.5"/>
                    <line x1="100" y1="152" x2="100" y2="195" stroke="#0D9488" stroke-width="2"/><line x1="108" y1="152" x2="108" y2="195" stroke="#0D9488" stroke-width="2"/>
                    <text x="160" y="24" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="800">Lan can Jersey · Khe co giãn · Cọc khoan nhồi</text>
                    <rect x="315" y="28" width="300" height="164" rx="12" fill="#F0FDFA" stroke="#5EEAD4"/>
                    <text x="332" y="54" fill="#0F766E" font-size="12" font-weight="800">Hoàn thiện Cấu kiện Phụ &amp; Móng Cọc (LOD 350)</text>
                    <text x="332" y="80" fill="#0F172A" font-size="11">• Cọc khoan nhồi: Lồng thép + 3–4 ống siêu âm D60</text>
                    <text x="332" y="104" fill="#0F172A" font-size="11">• Khe co giãn (Expansion Joint) theo góc Skew</text>
                    <text x="332" y="128" fill="#0F172A" font-size="11">• Lan can Jersey &amp; Phễu thoát nước bám trắc dọc</text>
                    <text x="332" y="152" fill="#0D9488" font-size="10.5" font-family="monospace">Shared = Yes -> Thống kê đủ số ống siêu âm</text>
                </svg>`,
                shop_bbs: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="24" y="38" width="165" height="144" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8"/>
                    <text x="106" y="62" text-anchor="middle" fill="#3730A3" font-size="11" font-weight="800">1. PARTITION &amp; NUMBER</text>
                    <text x="36" y="88" fill="#0F172A" font-size="10.5">• Partition = M1-ABUT</text>
                    <text x="36" y="110" fill="#0F172A" font-size="10.5">• Rebar Number: 01–48</text>
                    <text x="36" y="132" fill="#0F172A" font-size="10.5">• Shape Code: 00, 21, 51</text>
                    <text x="36" y="154" fill="#4F46E5" font-size="10">Không trùng số hiệu giữa trụ</text>
                    <line x1="189" y1="110" x2="225" y2="110" stroke="#0D9488" stroke-width="2.5" class="svg-flow"/>
                    <rect x="228" y="38" width="175" height="144" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.8"/>
                    <text x="315" y="62" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="800">2. SHOP DRAWING</text>
                    <text x="240" y="88" fill="#0F172A" font-size="10.5">• Multi-Rebar Annotation</text>
                    <text x="240" y="110" fill="#0F172A" font-size="10.5">• Bending Detail (Revit 2024+)</text>
                    <text x="240" y="132" fill="#0F172A" font-size="10.5">• Callout nút nối Coupler</text>
                    <text x="240" y="154" fill="#0D9488" font-size="10">Tự động cập nhật khi đổi thép</text>
                    <line x1="403" y1="110" x2="439" y2="110" stroke="#F59E0B" stroke-width="2.5" class="svg-flow"/>
                    <rect x="442" y="38" width="175" height="144" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.8"/>
                    <text x="529" y="62" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800">3. BBS &amp; COUPLER</text>
                    <text x="454" y="88" fill="#0F172A" font-size="10.5">• Rebar Schedule (A,B,C)</text>
                    <text x="454" y="110" fill="#0F172A" font-size="10.5">• Tổng khối lượng (kg/tấn)</text>
                    <text x="454" y="132" fill="#0F172A" font-size="10.5">• Bảng thống kê Coupler</text>
                    <text x="454" y="154" fill="#B45309" font-size="10">Xuất Excel / PDF thi công</text>
                </svg>`,
                schedule_boq: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="20" y="50" width="140" height="120" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="1.8"/>
                    <text x="90" y="76" text-anchor="middle" fill="#047857" font-size="11" font-weight="800">Shared Params</text>
                    <text x="32" y="102" fill="#0F172A" font-size="10" font-family="monospace">Uniclass_Ss_Code</text>
                    <text x="32" y="122" fill="#0F172A" font-size="10" font-family="monospace">WBS_Pour</text>
                    <text x="32" y="142" fill="#0F172A" font-size="10" font-family="monospace">Concrete_Grade</text>
                    <line x1="160" y1="110" x2="195" y2="110" stroke="#0D9488" stroke-width="2.5" class="svg-flow"/>
                    <rect x="198" y="50" width="190" height="120" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8"/>
                    <text x="293" y="76" text-anchor="middle" fill="#3730A3" font-size="11" font-weight="800">Calculated Value</text>
                    <text x="210" y="104" fill="#4F46E5" font-size="10" font-family="monospace" font-weight="700">0.006165 * D² * L_total</text>
                    <text x="210" y="126" fill="#0F172A" font-size="10">• Rebar Ratio (kg/m³)</text>
                    <text x="210" y="146" fill="#0F172A" font-size="10">• Coupler Count (cái)</text>
                    <line x1="388" y1="110" x2="423" y2="110" stroke="#F59E0B" stroke-width="2.5" class="svg-flow"/>
                    <rect x="426" y="50" width="192" height="120" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.8"/>
                    <text x="522" y="76" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800">BOQ &amp; 5D Cost</text>
                    <text x="438" y="102" fill="#0F172A" font-size="10">• Group by WBS_Pour</text>
                    <text x="438" y="122" fill="#0F172A" font-size="10">• Calculate Totals = ON</text>
                    <text x="438" y="142" fill="#059669" font-size="10" font-weight="700">• Đối soát sai số &lt; 1%</text>
                </svg>`,
                wbs_iso: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="200" y="14" width="240" height="34" rx="8" fill="#0F172A"/>
                    <text x="320" y="35" text-anchor="middle" fill="#FFF" font-size="11" font-weight="700">BRIDGE PROJECT (ISO 19650 / Uniclass)</text>
                    <line x1="320" y1="48" x2="320" y2="70" stroke="#64748B" stroke-width="2"/>
                    <line x1="115" y1="70" x2="525" y2="70" stroke="#64748B" stroke-width="2"/>
                    <line x1="115" y1="70" x2="115" y2="90" stroke="#64748B" stroke-width="2"/>
                    <line x1="320" y1="70" x2="320" y2="90" stroke="#64748B" stroke-width="2"/>
                    <line x1="525" y1="70" x2="525" y2="90" stroke="#64748B" stroke-width="2"/>
                    <rect x="25" y="90" width="180" height="105" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
                    <text x="115" y="112" text-anchor="middle" fill="#047857" font-size="11" font-weight="800">SUBSTRUCTURE</text>
                    <text x="38" y="135" fill="#0F172A" font-size="10" font-family="monospace">Ss_20_10: Cọc khoan nhồi</text>
                    <text x="38" y="154" fill="#0F172A" font-size="10" font-family="monospace">Ss_20_20: Bệ móng &amp; Mố</text>
                    <text x="38" y="173" fill="#0F172A" font-size="10" font-family="monospace">Ss_20_30: Thân trụ &amp; Xà mũ</text>
                    <rect x="230" y="90" width="180" height="105" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
                    <text x="320" y="112" text-anchor="middle" fill="#1D4ED8" font-size="11" font-weight="800">SUPERSTRUCTURE</text>
                    <text x="240" y="135" fill="#0F172A" font-size="9.2" font-family="monospace">Ss_30_10: Dầm I33 / Hộp</text>
                    <text x="240" y="154" fill="#0F172A" font-size="9.2" font-family="monospace">Ss_30_20: Bản mặt cầu</text>
                    <text x="240" y="173" fill="#0F172A" font-size="9.2" font-family="monospace">Ss_30_30: Lan can &amp; KCG</text>
                    <rect x="435" y="90" width="180" height="105" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
                    <text x="525" y="112" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800">REINFORCEMENT &amp; PT</text>
                    <text x="448" y="135" fill="#0F172A" font-size="10" font-family="monospace">Pr_20_76: Thép &amp; Coupler</text>
                    <text x="448" y="154" fill="#0F172A" font-size="10" font-family="monospace">Pr_20_80: Cáp &amp; Ống gen PT</text>
                    <text x="448" y="173" fill="#0F172A" font-size="10" font-family="monospace">WBS_Pour: Đợt đổ bê tông</text>
                </svg>`,
                cde_iso: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="20" y="65" width="128" height="90" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
                    <text x="84" y="95" text-anchor="middle" fill="#92400E" font-size="12" font-weight="800">1. WIP</text>
                    <text x="84" y="115" text-anchor="middle" fill="#78350F" font-size="10">Nội bộ từng bộ môn</text>
                    <text x="84" y="135" text-anchor="middle" fill="#B45309" font-size="9" font-family="monospace">Status: S0</text>
                    <line x1="148" y1="110" x2="180" y2="110" stroke="#0F172A" stroke-width="2" class="svg-flow"/>
                    <rect x="180" y="65" width="128" height="90" rx="12" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
                    <text x="244" y="95" text-anchor="middle" fill="#1E40AF" font-size="12" font-weight="800">2. SHARED</text>
                    <text x="244" y="115" text-anchor="middle" fill="#1E3A8A" font-size="10">Phối hợp &amp; Clash</text>
                    <text x="244" y="135" text-anchor="middle" fill="#2563EB" font-size="9" font-family="monospace">Status: S1 - S3</text>
                    <line x1="308" y1="110" x2="340" y2="110" stroke="#0F172A" stroke-width="2" class="svg-flow"/>
                    <rect x="340" y="65" width="128" height="90" rx="12" fill="#D1FAE5" stroke="#059669" stroke-width="2"/>
                    <text x="404" y="95" text-anchor="middle" fill="#065F46" font-size="12" font-weight="800">3. PUBLISHED</text>
                    <text x="404" y="115" text-anchor="middle" fill="#064E3B" font-size="10">Phát hành thi công</text>
                    <text x="404" y="135" text-anchor="middle" fill="#059669" font-size="9" font-family="monospace">Status: A1 - A4</text>
                    <line x1="468" y1="110" x2="500" y2="110" stroke="#0F172A" stroke-width="2" class="svg-flow"/>
                    <rect x="500" y="65" width="120" height="90" rx="12" fill="#F1F5F9" stroke="#64748B" stroke-width="2"/>
                    <text x="560" y="95" text-anchor="middle" fill="#334155" font-size="12" font-weight="800">4. ARCHIVED</text>
                    <text x="560" y="115" text-anchor="middle" fill="#475569" font-size="10">Lưu trữ lịch sử</text>
                    <text x="560" y="135" text-anchor="middle" fill="#64748B" font-size="9" font-family="monospace">Audit Trail</text>
                    <text x="320" y="34" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">Luồng Quản trị Môi trường Dữ liệu Chung (CDE — ISO 19650-2)</text>
                </svg>`,
                clash_ice: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="28" y="32" width="250" height="156" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
                    <text x="153" y="54" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="800">CLASH MATRIX HEATMAP</text>
                    <rect x="46" y="68" width="66" height="32" rx="4" fill="#FEE2E2"/><text x="79" y="88" text-anchor="middle" fill="#B91C1C" font-size="10" font-weight="800">P1: Hard</text>
                    <rect x="120" y="68" width="66" height="32" rx="4" fill="#FEF3C7"/><text x="153" y="88" text-anchor="middle" fill="#B45309" font-size="10" font-weight="800">P2: Soft</text>
                    <rect x="194" y="68" width="66" height="32" rx="4" fill="#DCFCE7"/><text x="227" y="88" text-anchor="middle" fill="#15803D" font-size="10" font-weight="800">P3: Info</text>
                    <text x="46" y="124" fill="#334155" font-size="10">• STR vs MEP: Tolerance 10mm (P1)</text>
                    <text x="46" y="144" fill="#334155" font-size="10">• Rebar vs PT Duct: Tolerance 25mm (P1)</text>
                    <text x="46" y="164" fill="#334155" font-size="10">• Pier vs Drainage: Tolerance 50mm (P2)</text>
                    <line x1="278" y1="110" x2="322" y2="110" stroke="#F59E0B" stroke-width="2.5" class="svg-flow"/>
                    <rect x="325" y="32" width="285" height="156" rx="12" fill="#FFFBEB" stroke="#FCD34D" stroke-width="1.5"/>
                    <text x="467" y="54" text-anchor="middle" fill="#92400E" font-size="11" font-weight="800">QUY TRÌNH HỌP PHỐI HỢP (ICE MEETING)</text>
                    <text x="342" y="80" fill="#0F172A" font-size="10.5">1. Federation &amp; Grouping Clash trước họp 24h</text>
                    <text x="342" y="102" fill="#0F172A" font-size="10.5">2. Phát hành BCF Issue kèm người chịu trách nhiệm</text>
                    <text x="342" y="124" fill="#0F172A" font-size="10.5">3. Họp ICE 60 phút: Chỉ xử lý P1 &amp; P2 chưa chốt</text>
                    <text x="342" y="146" fill="#0F172A" font-size="10.5">4. Ghi Action Log (Ai làm? Hạn chót? Giải pháp?)</text>
                    <text x="342" y="168" fill="#059669" font-size="10.5" font-weight="700">5. Re-run Clash tuần sau &amp; đóng Issue trên CDE</text>
                </svg>`,
                wpf_failures: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="24" y="45" width="165" height="130" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
                    <text x="106" y="72" text-anchor="middle" fill="#3730A3" font-size="11.5" font-weight="800">1. WPF UI (ui.xaml)</text>
                    <rect x="44" y="88" width="124" height="22" rx="4" fill="#FFFFFF" stroke="#94A3B8"/>
                    <text x="54" y="103" fill="#475569" font-size="10" font-family="monospace">Skew: 18°</text>
                    <rect x="44" y="122" width="124" height="26" rx="6" fill="#4F46E5"/>
                    <text x="106" y="139" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700">Chạy Tool Cầu</text>
                    <line x1="189" y1="110" x2="232" y2="110" stroke="#10B981" stroke-width="2.5" class="svg-flow"/>
                    <rect x="234" y="45" width="175" height="130" rx="12" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
                    <text x="321" y="72" text-anchor="middle" fill="#92400E" font-size="11.5" font-weight="800">2. IFailuresPreprocessor</text>
                    <text x="248" y="98" fill="#B45309" font-size="10.5" font-weight="700">• Warning (Vàng) → Delete</text>
                    <text x="248" y="122" fill="#DC2626" font-size="10.5" font-weight="700">• Error (Đỏ) → Giữ lại báo lỗi</text>
                    <text x="248" y="148" fill="#059669" font-size="10" font-family="monospace">return Continue</text>
                    <line x1="409" y1="110" x2="452" y2="110" stroke="#4F46E5" stroke-width="2.5" class="svg-flow"/>
                    <rect x="454" y="45" width="164" height="130" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>
                    <text x="536" y="72" text-anchor="middle" fill="#065F46" font-size="11.5" font-weight="800">3. Revit Transaction</text>
                    <text x="468" y="102" fill="#0F172A" font-size="10.5">• Chạy hàng loạt 500 cọc</text>
                    <text x="468" y="124" fill="#0F172A" font-size="10.5">• Không bị dừng popup</text>
                    <text x="468" y="146" fill="#059669" font-size="10.5" font-weight="700">• Đóng gói .pushbutton</text>
                </svg>`,
                model_health: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <text x="320" y="26" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="800">6 CHỈ SỐ VÀNG TRONG MODEL HEALTH AUDIT (REVIT)</text>
                    <rect x="24" y="42" width="185" height="72" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="1.8"/>
                    <text x="116" y="66" text-anchor="middle" fill="#047857" font-size="11" font-weight="800">1. File Size</text>
                    <text x="116" y="90" text-anchor="middle" fill="#0F172A" font-size="11" font-family="monospace">&lt; 250–300 MB</text>
                    <rect x="227" y="42" width="185" height="72" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
                    <text x="319" y="66" text-anchor="middle" fill="#92400E" font-size="11" font-weight="800">2. Warnings</text>
                    <text x="319" y="90" text-anchor="middle" fill="#0F172A" font-size="11" font-family="monospace">&lt; 200 cảnh báo</text>
                    <rect x="430" y="42" width="185" height="72" rx="10" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>
                    <text x="522" y="66" text-anchor="middle" fill="#991B1B" font-size="11" font-weight="800">3. Imported CAD</text>
                    <text x="522" y="90" text-anchor="middle" fill="#DC2626" font-size="11" font-family="monospace" font-weight="700">= 0 (Chỉ Link CAD)</text>
                    <rect x="24" y="130" width="185" height="72" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8"/>
                    <text x="116" y="154" text-anchor="middle" fill="#3730A3" font-size="11" font-weight="800">4. In-Place Families</text>
                    <text x="116" y="178" text-anchor="middle" fill="#0F172A" font-size="11" font-family="monospace">&lt; 10 đối tượng</text>
                    <rect x="227" y="130" width="185" height="72" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.8"/>
                    <text x="319" y="154" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="800">5. Unplaced Views</text>
                    <text x="319" y="178" text-anchor="middle" fill="#0F172A" font-size="11" font-family="monospace">&lt; 30% tổng số View</text>
                    <rect x="430" y="130" width="185" height="72" rx="10" fill="#F8FAFC" stroke="#475569" stroke-width="1.8"/>
                    <text x="522" y="154" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="800">6. Purge &amp; Compact</text>
                    <text x="522" y="178" text-anchor="middle" fill="#059669" font-size="11" font-family="monospace">Định kỳ hàng tuần</text>
                </svg>`,
                qaqc_dashboard: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="24" y="48" width="165" height="124" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
                    <text x="106" y="76" text-anchor="middle" fill="#3730A3" font-size="11.5" font-weight="800">1. Auto QA/QC</text>
                    <text x="36" y="102" fill="#0F172A" font-size="10.5">• Model Checker</text>
                    <text x="36" y="124" fill="#0F172A" font-size="10.5">• pyRevit Preflight</text>
                    <text x="36" y="146" fill="#4F46E5" font-size="10">Quét chuẩn 10 giây</text>
                    <line x1="189" y1="110" x2="232" y2="110" stroke="#0D9488" stroke-width="2.5" class="svg-flow"/>
                    <rect x="234" y="58" width="150" height="104" rx="12" fill="#F0FDFA" stroke="#0D9488" stroke-width="2"/>
                    <text x="309" y="84" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="800">2. Data Pipeline</text>
                    <text x="248" y="110" fill="#0F172A" font-size="10.5" font-family="monospace">Weekly_KPI.csv</text>
                    <text x="248" y="132" fill="#0D9488" font-size="10">Chuẩn hóa theo tuần</text>
                    <line x1="384" y1="110" x2="424" y2="110" stroke="#F59E0B" stroke-width="2.5" class="svg-flow"/>
                    <rect x="426" y="34" width="192" height="152" rx="12" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>
                    <text x="522" y="58" text-anchor="middle" fill="#92400E" font-size="11.5" font-weight="800">3. Power BI Dashboard</text>
                    <rect x="444" y="128" width="28" height="40" rx="3" fill="#4F46E5"/>
                    <rect x="484" y="104" width="28" height="64" rx="3" fill="#0D9488"/>
                    <rect x="524" y="82" width="28" height="86" rx="3" fill="#10B981"/>
                    <rect x="564" y="72" width="28" height="96" rx="3" fill="#F59E0B"/>
                    <text x="522" y="180" text-anchor="middle" fill="#78350F" font-size="9.5" font-weight="700">Clash Closure · Health · MIDP</text>
                </svg>`,
                raci_roadmap: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="24" y="32" width="280" height="156" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.8"/>
                    <text x="164" y="56" text-anchor="middle" fill="#92400E" font-size="12" font-weight="800">MA TRẬN TRÁCH NHIỆM RACI</text>
                    <text x="40" y="84" fill="#0F172A" font-size="11"><tspan font-weight="800" fill="#DC2626">R</tspan> (Responsible): Modeler / Senior trực tiếp làm</text>
                    <text x="40" y="108" fill="#0F172A" font-size="11"><tspan font-weight="800" fill="#2563EB">A</tspan> (Accountable): Duy nhất 1 người phê duyệt</text>
                    <text x="40" y="132" fill="#0F172A" font-size="11"><tspan font-weight="800" fill="#059669">C</tspan> (Consulted): Kỹ sư thiết kế / Giám sát</text>
                    <text x="40" y="156" fill="#0F172A" font-size="11"><tspan font-weight="800" fill="#64748B">I</tspan> (Informed): Chủ đầu tư / Ban Giám Đốc</text>
                    <line x1="304" y1="110" x2="342" y2="110" stroke="#4F46E5" stroke-width="2.5" class="svg-flow"/>
                    <rect x="344" y="32" width="272" height="156" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8"/>
                    <text x="480" y="56" text-anchor="middle" fill="#3730A3" font-size="12" font-weight="800">LỘ TRÌNH LÊN BIM MANAGER</text>
                    <text x="360" y="86" fill="#0F172A" font-size="11">1. BIM Senior → Làm chủ kỹ thuật bộ môn</text>
                    <text x="360" y="112" fill="#0F172A" font-size="11">2. BIM Coordinator → Điều phối 1 dự án</text>
                    <text x="360" y="138" fill="#4F46E5" font-size="11" font-weight="800">3. BIM Manager → Chiến lược toàn công ty</text>
                    <text x="360" y="162" fill="#64748B" font-size="10">Tiêu chuẩn DN · Tính ROI · Quản trị hợp đồng</text>
                </svg>`,
                param_lifecycle: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <text x="320" y="22" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">QUẢN TRỊ PARAMETER TOÀN VÒNG ĐỜI DỰ ÁN (HTC-CAUHOVOI)</text>
                    <rect x="20" y="38" width="142" height="162" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8"/>
                    <text x="91" y="60" text-anchor="middle" fill="#3730A3" font-size="11" font-weight="800">1. KHỞI TẠO (BEP)</text>
                    <text x="30" y="84" fill="#0F172A" font-size="10">• 1 file SharedParams</text>
                    <text x="30" y="104" fill="#0F172A" font-size="10">• Read-only cho Team</text>
                    <text x="30" y="124" fill="#0F172A" font-size="10">• Quản lý GUID chuẩn</text>
                    <text x="30" y="148" fill="#4F46E5" font-size="9.5" font-family="monospace">VNC_STR_WBS</text>
                    <text x="30" y="168" fill="#4F46E5" font-size="9.5" font-family="monospace">VNC_ISO_Uniclass</text>
                    <line x1="162" y1="118" x2="180" y2="118" stroke="#0D9488" stroke-width="2" class="svg-flow"/>
                    <rect x="180" y="38" width="142" height="162" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.8"/>
                    <text x="251" y="60" text-anchor="middle" fill="#0F766E" font-size="11" font-weight="800">2. DỰNG FAMILY</text>
                    <text x="190" y="84" fill="#0F172A" font-size="10">• Family Param: Hình học</text>
                    <text x="190" y="104" fill="#0F172A" font-size="10">• Shared Param: Tag/BOQ</text>
                    <text x="190" y="124" fill="#0F172A" font-size="10">• Global Param: Khe hở</text>
                    <text x="190" y="148" fill="#0D9488" font-size="9.5" font-weight="700">Type vs Instance:</text>
                    <text x="190" y="168" fill="#334155" font-size="9.5">WBS_Pour = Instance</text>
                    <line x1="322" y1="118" x2="340" y2="118" stroke="#F59E0B" stroke-width="2" class="svg-flow"/>
                    <rect x="340" y="38" width="142" height="162" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>
                    <text x="411" y="60" text-anchor="middle" fill="#92400E" font-size="11" font-weight="800">3. QA/QC &amp; BOQ</text>
                    <text x="350" y="84" fill="#0F172A" font-size="10">• Working Schedule</text>
                    <text x="350" y="104" fill="#0F172A" font-size="10">• Lọc biến bị trống</text>
                    <text x="350" y="124" fill="#0F172A" font-size="10">• View Filter theo Mác</text>
                    <text x="350" y="148" fill="#B45309" font-size="9.5" font-weight="700">ACC Parameter Service</text>
                    <text x="350" y="168" fill="#334155" font-size="9.5">0 trùng GUID toàn dự án</text>
                    <line x1="482" y1="118" x2="500" y2="118" stroke="#059669" stroke-width="2" class="svg-flow"/>
                    <rect x="500" y="38" width="122" height="162" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.8"/>
                    <text x="561" y="60" text-anchor="middle" fill="#065F46" font-size="11" font-weight="800">4. VẬN HÀNH</text>
                    <text x="510" y="84" fill="#0F172A" font-size="10">• Map sang IFC</text>
                    <text x="510" y="104" fill="#0F172A" font-size="10">• Pset_Bridge</text>
                    <text x="510" y="124" fill="#0F172A" font-size="10">• COBie / Asset</text>
                    <text x="510" y="152" fill="#059669" font-size="10" font-weight="800">LOD 500</text>
                    <text x="510" y="170" fill="#334155" font-size="9.5">Bảo trì cầu</text>
                </svg>`,
                vnc_br02_master: `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
                    <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">HỒ SƠ TKKT THẬT: CẦU HỐ VOI — KM13+593.52 (1 × 33.0m · L=56.858m · B=25.0m)</text>
                    <line x1="30" y1="168" x2="610" y2="168" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 4"/>
                    <!-- Approach Slabs (Bản quá độ 8m) -->
                    <rect x="40" y="72" width="76" height="10" fill="#E2E8F0" stroke="#475569" stroke-width="1.4"/>
                    <rect x="524" y="72" width="76" height="10" fill="#E2E8F0" stroke="#475569" stroke-width="1.4"/>
                    <text x="78" y="65" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">Bản quá độ 8m</text>
                    <text x="562" y="65" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">Bản quá độ 8m</text>
                    <!-- Superstructure 1x33m (16x I33 C50 + BMC C35) -->
                    <rect x="136" y="68" width="368" height="22" rx="2" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>
                    <text x="320" y="56" text-anchor="middle" fill="#0F766E" font-size="10.5" font-weight="800">Nhịp 1×33.0m · 16 Dầm I33 C50 (233.79 m³) · BMC C35 (153.00 m³) · 32 Gối cao su</text>
                    <!-- Bearings -->
                    <rect x="144" y="90" width="16" height="6" fill="#F59E0B"/><rect x="480" y="90" width="16" height="6" fill="#F59E0B"/>
                    <!-- Mố M1 (17 cọc D1000) -->
                    <polygon points="116,72 164,72 164,142 104,142 104,116 116,116" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.8"/>
                    <rect x="108" y="142" width="8" height="44" fill="#475569"/><rect x="124" y="142" width="8" height="44" fill="#475569"/><rect x="140" y="142" width="8" height="44" fill="#475569"/><rect x="154" y="142" width="8" height="44" fill="#475569"/>
                    <text x="138" y="116" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="800">MỐ M1</text>
                    <text x="136" y="202" text-anchor="middle" fill="#4F46E5" font-size="9.5" font-family="monospace" font-weight="700">17 Cọc D1000 · G(1223541.34, 605926.81)</text>
                    <!-- Mố M2 (11 cọc D1000) -->
                    <polygon points="476,72 524,72 524,116 536,116 536,142 476,142" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.8"/>
                    <rect x="482" y="142" width="8" height="44" fill="#475569"/><rect x="502" y="142" width="8" height="44" fill="#475569"/><rect x="522" y="142" width="8" height="44" fill="#475569"/>
                    <text x="502" y="116" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="800">MỐ M2</text>
                    <text x="504" y="202" text-anchor="middle" fill="#DC2626" font-size="9.5" font-family="monospace" font-weight="700">11 Cọc D1000 · G(1223575.89, 605911.64)</text>
                    <text x="320" y="146" text-anchor="middle" fill="#64748B" font-size="10" font-weight="700">Tổng: 28 Cọc D1000 (994.73 m³ C30) · 5,376+ Bộ nối thép cơ khí</text>
                </svg>`,
                basement_dwall: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="36" y="36" width="24" height="156" fill="#64748B" stroke="#0F172A" stroke-width="1.8"/>
                    <rect x="260" y="36" width="24" height="156" fill="#64748B" stroke="#0F172A" stroke-width="1.8"/>
                    <rect x="60" y="72" width="200" height="10" fill="#F59E0B" stroke="#92400E" stroke-width="1.5"/>
                    <rect x="60" y="118" width="200" height="10" fill="#F59E0B" stroke="#92400E" stroke-width="1.5"/>
                    <rect x="155" y="42" width="10" height="145" fill="#DC2626"/>
                    <rect x="60" y="160" width="200" height="22" fill="#94A3B8" stroke="#0F172A" stroke-width="1.8"/>
                    <rect x="60" y="112" width="10" height="22" fill="#0284C7"/><rect x="250" y="112" width="10" height="22" fill="#0284C7"/>
                    <text x="160" y="24" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="800">Tường vây (D-Wall) · Hệ chống Strut · Kingpost</text>
                    <rect x="310" y="32" width="306" height="160" rx="12" fill="#F0F9FF" stroke="#0284C7" stroke-width="1.5"/>
                    <text x="326" y="58" fill="#0369A1" font-size="12" font-weight="800">Kết Cấu Ngầm Tầng Hầm (LOD 350–400)</text>
                    <text x="326" y="84" fill="#0F172A" font-size="11">• Tường vây chia Panel (Primary / Secondary)</text>
                    <text x="326" y="108" fill="#0284C7" font-size="11" font-weight="700">• Coupler Box chờ thép nối sàn hầm B1–B3</text>
                    <text x="326" y="132" fill="#B45309" font-size="11" font-weight="700">• Hệ chống Strut &amp; Kingpost (Workset riêng)</text>
                    <text x="326" y="156" fill="#334155" font-size="10.5">Kiểm tra giao cắt Ram dốc &amp; Dầm sàn tầng hầm</text>
                </svg>`,
                building_frame: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
                    <rect x="40" y="34" width="230" height="155" rx="10" fill="#F0F9FF" stroke="#0284C7" stroke-width="1.8"/>
                    <rect x="115" y="46" width="80" height="130" fill="#BAE6FD" stroke="#0369A1" stroke-width="2"/>
                    <rect x="58" y="96" width="194" height="20" fill="#0284C7" stroke="#0C4A6E" stroke-width="1.5"/>
                    <rect x="64" y="116" width="18" height="60" fill="#94A3B8" stroke="#0F172A" stroke-width="1.5"/>
                    <rect x="228" y="116" width="18" height="60" fill="#94A3B8" stroke="#0F172A" stroke-width="1.5"/>
                    <text x="155" y="110" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="800">DẦM CHUYỂN (TRANSFER)</text>
                    <text x="155" y="72" text-anchor="middle" fill="#0369A1" font-size="9.5" font-weight="800">LÕI CỨNG</text>
                    <rect x="300" y="34" width="315" height="155" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
                    <text x="318" y="58" fill="#0369A1" font-size="12" font-weight="800">Kết Cấu Nhà Cao Tầng (Building LOD 400)</text>
                    <text x="318" y="84" fill="#0F172A" font-size="11">• Lõi thang máy + Vách chịu lực + Dầm chuyển 2.2m</text>
                    <text x="318" y="108" fill="#0F172A" font-size="11">• Nối thép cột/vách D25–D32 bằng Coupler so le</text>
                    <text x="318" y="132" fill="#0F172A" font-size="11">• Thép chống chọc thủng (Shear Studs) tại đầu cột</text>
                    <text x="318" y="156" fill="#0284C7" font-size="10.5" font-family="monospace" font-weight="700">Opening Coordination: STR vs MEP (0 Clash)</text>
                </svg>`
            };
            return (window.EXTRA_SVGS && window.EXTRA_SVGS[key]) || svgs[key] || svgs.vn2000;
        }
