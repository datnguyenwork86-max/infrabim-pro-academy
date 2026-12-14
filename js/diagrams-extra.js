// InfraBIM Pro Academy v2.0 — Extra Technical SVG Diagrams (18 Engineering Schematics)
window.EXTRA_SVGS = {
    bridge_template_rte: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="220" rx="12" fill="#F8FAFC"/>
        <text x="320" y="22" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">KIẾN TRÚC REVIT BRIDGE TEMPLATE (.RTE) CHUẨN TCVN &amp; QĐ 258</text>
        <rect x="18" y="38" width="140" height="162" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.6"/>
        <text x="88" y="57" text-anchor="middle" fill="#3730A3" font-size="10.5" font-weight="800">1. UNITS &amp; ORIGIN</text>
        <text x="28" y="78" fill="#1E293B" font-size="9.5">• Length: mm / Elevation: m</text>
        <text x="28" y="96" fill="#1E293B" font-size="9.5">• Hệ cao độ: Hòn Dấu</text>
        <text x="28" y="114" fill="#1E293B" font-size="9.5">• Tọa độ: VN-2000</text>
        <text x="28" y="132" fill="#1E293B" font-size="9.5">• Survey Point: Unclipped</text>
        <text x="28" y="150" fill="#1E293B" font-size="9.5">• Bán kính &lt; 33 km</text>
        <rect x="28" y="164" width="120" height="24" rx="5" fill="#4F46E5"/>
        <text x="88" y="180" text-anchor="middle" fill="#FFF" font-size="9" font-weight="700">Project Base Point</text>

        <path d="M158 118 L178 118" stroke="#0F766E" stroke-width="2" class="svg-flow"/>
        <rect x="178" y="38" width="142" height="162" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>
        <text x="249" y="57" text-anchor="middle" fill="#115E59" font-size="10.5" font-weight="800">2. BRIDGE CATEGORIES</text>
        <text x="188" y="78" fill="#1E293B" font-size="9.5">• Bridge Abutments</text>
        <text x="188" y="96" fill="#1E293B" font-size="9.5">• Bridge Piers / Framing</text>
        <text x="188" y="114" fill="#1E293B" font-size="9.5">• Bridge Bearings / Decks</text>
        <text x="188" y="132" fill="#1E293B" font-size="9.5">• Expansion Joints</text>
        <text x="188" y="150" fill="#1E293B" font-size="9.5">• Structural Rebar &amp; Coupler</text>
        <rect x="188" y="164" width="122" height="24" rx="5" fill="#0D9488"/>
        <text x="249" y="180" text-anchor="middle" fill="#FFF" font-size="9" font-weight="700">Revit 2021–2026 Native</text>

        <path d="M320 118 L340 118" stroke="#D97706" stroke-width="2" class="svg-flow"/>
        <rect x="340" y="38" width="136" height="162" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>
        <text x="408" y="57" text-anchor="middle" fill="#92400E" font-size="10.5" font-weight="800">3. VIEW &amp; STANDARDS</text>
        <text x="350" y="78" fill="#1E293B" font-size="9.5">• Object Styles &amp; Nét in</text>
        <text x="350" y="96" fill="#1E293B" font-size="9.5">• View Filters C30/C35/C50</text>
        <text x="350" y="114" fill="#1E293B" font-size="9.5">• View Templates GA/Shop</text>
        <text x="350" y="132" fill="#1E293B" font-size="9.5">• Dimension Arrow 20°</text>
        <text x="350" y="150" fill="#1E293B" font-size="9.5">• Titleblock A1/A3 TCVN</text>
        <rect x="350" y="164" width="116" height="24" rx="5" fill="#D97706"/>
        <text x="408" y="180" text-anchor="middle" fill="#FFF" font-size="9" font-weight="700">100% Chuẩn Nét TCVN</text>

        <path d="M476 118 L496 118" stroke="#0284C7" stroke-width="2" class="svg-flow"/>
        <rect x="496" y="38" width="128" height="162" rx="10" fill="#F0F9FF" stroke="#0284C7" stroke-width="1.6"/>
        <text x="560" y="57" text-anchor="middle" fill="#075985" font-size="10.5" font-weight="800">4. DATA &amp; BOQ</text>
        <text x="504" y="78" fill="#1E293B" font-size="9">• SharedParams (.txt)</text>
        <text x="506" y="96" fill="#1E293B" font-size="9.5">• Schedule Bê tông / Thép</text>
        <text x="506" y="114" fill="#1E293B" font-size="9.5">• Schedule Coupler &amp; PT</text>
        <text x="506" y="132" fill="#1E293B" font-size="9.5">• Working QA/QC Blank</text>
        <text x="506" y="150" fill="#1E293B" font-size="9.5">• Export IFC 4.3 Mapping</text>
        <rect x="506" y="164" width="108" height="24" rx="5" fill="#0284C7"/>
        <text x="560" y="180" text-anchor="middle" fill="#FFF" font-size="9" font-weight="700">Ready QĐ 258 / ISO</text>
    </svg>`,

    infraworks_flow: `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="215" rx="12" fill="#F8FAFC"/>
        <text x="320" y="22" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">LUỒNG AUTODESK AEC COLLECTION: CIVIL 3D → INFRAWORKS → REVIT</text>
        <rect x="20" y="45" width="170" height="120" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
        <text x="105" y="68" text-anchor="middle" fill="#0369A1" font-size="11.5" font-weight="800">1. AUTODESK CIVIL 3D</text>
        <text x="32" y="90" fill="#0F172A" font-size="9.8">• Tim tuyến (Alignment)</text>
        <text x="32" y="108" fill="#0F172A" font-size="9.8">• Trắc dọc (Profile) &amp; Corridor</text>
        <text x="32" y="126" fill="#0F172A" font-size="9.8">• Bề mặt EG/FG + Siêu cao</text>
        <text x="32" y="148" fill="#0284C7" font-size="9.5" font-weight="700">Xuất file: *.IMX / LandXML</text>

        <path d="M190 105 L235 105" stroke="#0284C7" stroke-width="2.5" class="svg-flow"/>
        <polygon points="235,100 245,105 235,110" fill="#0284C7"/>

        <rect x="245" y="45" width="170" height="120" rx="12" fill="#CCFBF1" stroke="#0D9488" stroke-width="2"/>
        <text x="330" y="68" text-anchor="middle" fill="#0F766E" font-size="11.5" font-weight="800">2. INFRAWORKS</text>
        <text x="257" y="90" fill="#0F172A" font-size="9.8">• Add Bridge dọc Component Road</text>
        <text x="257" y="108" fill="#0F172A" font-size="9.8">• Tham biến Mố/Trụ/Dầm/Gối</text>
        <text x="257" y="126" fill="#0F172A" font-size="9.8">• Gán Custom Inventor Parts</text>
        <text x="257" y="148" fill="#0F766E" font-size="9.5" font-weight="700">Publish Civil Structures →</text>

        <path d="M415 105 L460 105" stroke="#4F46E5" stroke-width="2.5" class="svg-flow"/>
        <polygon points="460,100 470,105 460,110" fill="#4F46E5"/>

        <rect x="470" y="45" width="150" height="120" rx="12" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="545" y="68" text-anchor="middle" fill="#3730A3" font-size="11.5" font-weight="800">3. AUTODESK REVIT</text>
        <text x="482" y="90" fill="#0F172A" font-size="9.8">• Import Civil Structures</text>
        <text x="482" y="108" fill="#0F172A" font-size="9.8">• Native Bridge Categories</text>
        <text x="482" y="126" fill="#0F172A" font-size="9.8">• Cốt thép 3D, BBS &amp; Sheet</text>
        <text x="482" y="148" fill="#4338CA" font-size="9.5" font-weight="700">Cập nhật tự động khi đổi tuyến</text>

        <rect x="95" y="178" width="450" height="26" rx="8" fill="#0F172A"/>
        <text x="320" y="195" text-anchor="middle" fill="#A7F3D0" font-size="10" font-weight="700">Đồng bộ 2 chiều qua ACC / BIM 360: Đổi đường đỏ Civil 3D → Update Bridge Revit 1 click!</text>
    </svg>`,

    bearing_pedestal: `<svg viewBox="0 0 640 230" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="230" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">CHUỖI TÍNH CAO ĐỘ ĐÁ KÊ GỐI (BEARING PEDESTAL) CÓ BÙ SIÊU CAO &amp; CAMBER</text>
        <!-- Deck sloped -->
        <g transform="translate(310,75) rotate(-4)">
            <rect x="-200" y="-22" width="400" height="10" fill="#334155"/>
            <text x="0" y="-27" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">Cao độ mặt đường đỏ Z_road (Siêu cao ic%)</text>
            <rect x="-200" y="-12" width="400" height="16" fill="#99F6E4" stroke="#0F766E" stroke-width="1.5"/>
            <text x="-170" y="-1" fill="#0F172A" font-size="8.2" font-weight="700">Lớp phủ BT nhựa (h_ac)</text>
            <text x="15" y="-1" fill="#0F766E" font-size="8.2" font-weight="700">Bản mặt cầu (h_deck) + Lớp vát</text>
        </g>
        <!-- Left & Right Girders -->
        <rect x="155" y="92" width="54" height="44" rx="2" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
        <text x="182" y="117" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="800">Dầm G1</text>
        <rect x="405" y="75" width="54" height="44" rx="2" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
        <text x="432" y="100" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="800">Dầm Gn</text>
        <!-- Bearings -->
        <rect x="163" y="136" width="38" height="14" rx="2" fill="#1E293B"/>
        <rect x="413" y="119" width="38" height="14" rx="2" fill="#1E293B"/>
        <text x="182" y="146" text-anchor="middle" fill="#FDE68A" font-size="7.5" font-weight="700">Gối cầu</text>
        <text x="432" y="129" text-anchor="middle" fill="#FDE68A" font-size="7.5" font-weight="700">Gối cầu</text>
        <!-- Grout + Pedestal -->
        <rect x="157" y="150" width="50" height="5" fill="#F59E0B"/>
        <rect x="407" y="133" width="50" height="5" fill="#F59E0B"/>
        <rect x="148" y="155" width="68" height="22" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
        <rect x="394" y="138" width="76" height="39" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
        <text x="182" y="169" text-anchor="middle" fill="#075985" font-size="8.5" font-weight="700">Đá kê H1</text>
        <text x="432" y="155" text-anchor="middle" fill="#075985" font-size="8.5" font-weight="800">Đá kê Hn</text>
        <text x="432" y="168" text-anchor="middle" fill="#0369A1" font-size="7.8" font-weight="700">(Cao hơn!)</text>
        <!-- Pier cap -->
        <polygon points="105,177 515,177 495,204 125,204" fill="#E2E8F0" stroke="#475569" stroke-width="1.8"/>
        <text x="310" y="194" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">ĐỈNH XÀ MŨ TRỤ / BỆ MỐ (Dốc thoát nước 2%)</text>
        <!-- Formula callout -->
        <rect x="224" y="106" width="168" height="56" rx="8" fill="#0F172A"/>
        <text x="308" y="122" text-anchor="middle" fill="#34D399" font-size="9" font-weight="700">Z_pedestal = Z_road ± y·ic</text>
        <text x="308" y="136" text-anchor="middle" fill="#E2E8F0" font-size="8.5">- h_ac - h_deck - h_girder</text>
        <text x="308" y="150" text-anchor="middle" fill="#FDE68A" font-size="8.5">- h_bearing - h_grout - Δ_camber</text>
    </svg>`,

    pt_tendon_3d: `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="215" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">QUỸ ĐẠO CÁP DỰ ỨNG LỰC 3D (PT TENDON), HỐC NEO &amp; THÉP CHỐNG NỨT CỤC BỘ</text>
        <!-- Girder elevation -->
        <rect x="35" y="45" width="570" height="105" rx="6" fill="#E2E8F0" stroke="#475569" stroke-width="2"/>
        <!-- Anchor pockets -->
        <rect x="35" y="65" width="24" height="22" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <rect x="35" y="100" width="24" height="22" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <rect x="581" y="65" width="24" height="22" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <rect x="581" y="100" width="24" height="22" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <!-- Bursting spiral reinforcement -->
        <g stroke="#DC2626" stroke-width="1.8" fill="none">
            <rect x="64" y="60" width="38" height="32" stroke-dasharray="3 2"/>
            <rect x="64" y="96" width="38" height="32" stroke-dasharray="3 2"/>
            <rect x="538" y="60" width="38" height="32" stroke-dasharray="3 2"/>
            <rect x="538" y="96" width="38" height="32" stroke-dasharray="3 2"/>
        </g>
        <!-- Parabolic PT ducts -->
        <path d="M59 76 Q320 148 581 76" fill="none" stroke="#EA580C" stroke-width="4"/>
        <path d="M59 111 Q320 162 581 111" fill="none" stroke="#2563EB" stroke-width="4"/>
        <text x="320" y="138" text-anchor="middle" fill="#9A3412" font-size="9.5" font-weight="800">Ống gen PT Sweep 3D (Bán kính cong R_min ≥ 6–8m)</text>
        <text x="108" y="55" fill="#DC2626" font-size="9" font-weight="700">Thép xoắn chống nứt cục bộ (Bursting Rebar)</text>
        <text x="485" y="55" fill="#EA580C" font-size="9" font-weight="700">Vùng neo Live/Dead End</text>
        <rect x="45" y="165" width="550" height="34" rx="8" fill="#0F172A"/>
        <text x="320" y="186" text-anchor="middle" fill="#FDE68A" font-size="10" font-weight="700">QA/QC 3D: Kiểm tra khoảng hở đầm dùi ≥ 50mm giữa Ống gen PT, Thép xoắn neo &amp; Thép đai bầu đầu dầm!</text>
    </svg>`,

    steel_composite_bridge: `<svg viewBox="0 0 640 225" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="225" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">CẦU DẦM THÉP LIÊN HỢP (FHWA 3-SPAN COMPOSITE STEEL I-GIRDER)</text>
        <!-- Concrete Deck -->
        <rect x="50" y="42" width="540" height="26" rx="3" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
        <text x="320" y="59" text-anchor="middle" fill="#075985" font-size="10" font-weight="800">Bản mặt cầu BTCT liên hợp dày 215–250mm (C35/C40)</text>
        <!-- Shear Studs -->
        <g stroke="#DC2626" stroke-width="2">
            <line x1="120" y1="68" x2="120" y2="57"/><line x1="130" y1="68" x2="130" y2="57"/>
            <line x1="250" y1="68" x2="250" y2="57"/><line x1="260" y1="68" x2="260" y2="57"/>
            <line x1="380" y1="68" x2="380" y2="57"/><line x1="390" y1="68" x2="390" y2="57"/>
            <line x1="510" y1="68" x2="510" y2="57"/><line x1="520" y1="68" x2="520" y2="57"/>
        </g>
        <!-- 4 Steel I-Girders -->
        <g fill="#334155" stroke="#0F172A" stroke-width="1.5">
            <path d="M105 68 H145 V76 H130 V142 H147 V152 H103 V142 H120 V76 H105 Z"/>
            <path d="M235 68 H275 V76 H260 V142 H277 V152 H233 V142 H250 V76 H235 Z"/>
            <path d="M365 68 H405 V76 H390 V142 H407 V152 H363 V142 H380 V76 H365 Z"/>
            <path d="M495 68 H535 V76 H520 V142 H537 V152 H493 V142 H510 V76 H495 Z"/>
        </g>
        <!-- Cross-Frames (K-Bracing) -->
        <g stroke="#F59E0B" stroke-width="2.2" fill="none">
            <line x1="130" y1="84" x2="250" y2="84"/><line x1="130" y1="136" x2="250" y2="136"/>
            <line x1="130" y1="136" x2="190" y2="84"/><line x1="250" y1="136" x2="190" y2="84"/>
            <line x1="260" y1="84" x2="380" y2="84"/><line x1="260" y1="136" x2="380" y2="136"/>
            <line x1="260" y1="136" x2="320" y2="84"/><line x1="380" y1="136" x2="320" y2="84"/>
            <line x1="390" y1="84" x2="510" y2="84"/><line x1="390" y1="136" x2="510" y2="136"/>
            <line x1="390" y1="136" x2="450" y2="84"/><line x1="510" y1="136" x2="450" y2="84"/>
        </g>
        <text x="190" y="172" text-anchor="middle" fill="#B45309" font-size="9.5" font-weight="700">Hệ liên kết ngang K-Frame</text>
        <text x="385" y="172" text-anchor="middle" fill="#DC2626" font-size="9.5" font-weight="700">Đinh neo chống cắt Shear Studs D22</text>
        <rect x="45" y="184" width="550" height="28" rx="8" fill="#0F172A"/>
        <text x="320" y="202" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-weight="700">Revit Steel Tab: Structural Framing + Sườn tăng cứng (Plates) + Mối nối Bu-lông (Splice Bolts) + Camber chế tạo</text>
    </svg>`,

    segmental_box: `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="215" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">CẦU CẠN METRO: DẦM HỘP ĐÚC SẴN LẮP GHÉP (PRECAST SEGMENTAL &amp; SHEAR KEYS)</text>
        <!-- 3D-like Segmental Box Cross Section -->
        <polygon points="75,55 305,55 305,72 260,82 245,155 135,155 120,82 75,72" fill="#CCFBF1" stroke="#0F766E" stroke-width="2.2"/>
        <polygon points="145,78 235,78 225,136 155,136" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.6"/>
        <!-- Shear Keys on webs -->
        <polygon points="128,96 138,101 138,113 128,118" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
        <polygon points="131,122 141,127 141,139 131,144" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
        <polygon points="252,96 242,101 242,113 252,118" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
        <polygon points="249,122 239,127 239,139 249,144" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
        <!-- External PT tendons inside box -->
        <circle cx="166" cy="122" r="4.5" fill="#DC2626"/>
        <circle cx="214" cy="122" r="4.5" fill="#DC2626"/>
        <text x="190" y="176" text-anchor="middle" fill="#0F766E" font-size="9.5" font-weight="800">Khóa chống cắt (Shear Keys) + Cáp DƯL ngoài</text>
        <!-- Casting Yard Sequence -->
        <rect x="345" y="48" width="270" height="145" rx="10" fill="#0F172A"/>
        <text x="480" y="70" text-anchor="middle" fill="#34D399" font-size="10.5" font-weight="800">CHUỖI ĐỐT ĐÚC SẴN (MATCH-CAST)</text>
        <g font-size="9.5" fill="#E2E8F0">
            <text x="360" y="92">1. S0 (Pier Segment): Vách ngăn dày + Hốc neo</text>
            <text x="360" y="112">2. S1..Sn (Typical): Dài 2.5–3.2m, nặng 45–65t</text>
            <text x="360" y="132">3. S_dev (Deviator): Khối chuyển hướng cáp ngoài</text>
            <text x="360" y="152">4. Geometry Control: Khóa tọa độ 4 chốt kiểm soát</text>
            <text x="360" y="174" fill="#FDE68A" font-weight="700">→ Mã WBS: SPAN01-SEG01..14 (4D Lắp ghép)</text>
        </g>
    </svg>`,

    box_culvert_wall: `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="215" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">CÔNG TRÌNH TRÊN TUYẾN: CỐNG HỘP 2 CỬA, HẦM CHUI &amp; TƯỜNG CHẮN BTCT</text>
        <!-- Double Box Culvert -->
        <rect x="35" y="48" width="250" height="120" rx="4" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
        <polygon points="60,72 145,72 145,144 60,144" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>
        <polygon points="175,72 260,72 260,144 175,144" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>
        <!-- Haunches -->
        <polygon points="60,72 74,72 60,86" fill="#94A3B8"/><polygon points="145,72 131,72 145,86" fill="#94A3B8"/>
        <polygon points="175,72 189,72 175,86" fill="#94A3B8"/><polygon points="260,72 246,72 260,86" fill="#94A3B8"/>
        <text x="160" y="188" text-anchor="middle" fill="#0F172A" font-size="10" font-weight="800">Cống hộp 2×(B×H) — Nách vát + Băng cản nước</text>
        <!-- Retaining Wall L-Shape -->
        <path d="M375 55 H395 V142 H495 V165 H375 Z" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>
        <line x1="395" y1="78" x2="495" y2="78" stroke="#D97706" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="445" y="102" text-anchor="middle" fill="#B45309" font-size="9" font-weight="700">Đất đắp + Ống thoát nước</text>
        <text x="445" y="116" text-anchor="middle" fill="#B45309" font-size="8.5">Weep Holes D100 @2.0m</text>
        <rect x="520" y="55" width="100" height="110" rx="8" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.5"/>
        <text x="570" y="75" text-anchor="middle" fill="#3730A3" font-size="9.5" font-weight="800">BIẾN FAMILY</text>
        <text x="528" y="95" fill="#1E293B" font-size="8.8">• B_Clear, H_Clear</text>
        <text x="528" y="111" fill="#1E293B" font-size="8.8">• Skew_Angle (°)</text>
        <text x="528" y="127" fill="#1E293B" font-size="8.8">• Slope_Invert (%)</text>
        <text x="528" y="143" fill="#1E293B" font-size="8.8">• H_Wall (Instance)</text>
        <text x="440" y="188" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="800">Tường chắn đất BTCT chữ L / T</text>
    </svg>`,

    ga_drawing_tcvn: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">BỐ CỤC BẢN VẼ BỐ TRÍ CHUNG CẦU (GA DRAWING) CHUẨN TCVN &amp; XUẤT DWG</text>
        <rect x="28" y="34" width="584" height="158" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
        <rect x="38" y="44" width="380" height="66" rx="4" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.2"/>
        <text x="228" y="62" text-anchor="middle" fill="#0F766E" font-size="10" font-weight="800">1. CẮT DỌC CẦU (LONGITUDINAL ELEVATION 1:200)</text>
        <line x1="55" y1="86" x2="400" y2="80" stroke="#0F172A" stroke-width="2.5"/>
        <rect x="75" y="85" width="16" height="18" fill="#64748B"/><rect x="220" y="83" width="14" height="20" fill="#64748B"/><rect x="365" y="81" width="16" height="22" fill="#64748B"/>
        <rect x="38" y="116" width="380" height="66" rx="4" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.2"/>
        <text x="228" y="134" text-anchor="middle" fill="#3730A3" font-size="10" font-weight="800">2. BÌNH ĐỒ ĐỊNH VỊ (PLAN VIEW — VN-2000 &amp; LÝ TRÌNH KM)</text>
        <path d="M55 160 Q228 142 400 162" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="6 3"/>
        <rect x="428" y="44" width="174" height="84" rx="4" fill="#FFFBEB" stroke="#D97706" stroke-width="1.2"/>
        <text x="515" y="61" text-anchor="middle" fill="#92400E" font-size="9.5" font-weight="800">3. BẢNG TỌA ĐỘ &amp; GHI CHÚ</text>
        <text x="436" y="79" fill="#1E293B" font-size="8.5">• Bảng X, Y, Z cọc/mố/trụ</text>
        <text x="436" y="95" fill="#1E293B" font-size="8.5">• Tóm tắt Vật liệu C30/C50</text>
        <text x="436" y="111" fill="#1E293B" font-size="8.5">• DWG Export Layer Mapping</text>
        <rect x="428" y="134" width="174" height="48" rx="4" fill="#0F172A"/>
        <text x="515" y="154" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-weight="800">KHUNG TÊN TCVN A1</text>
        <text x="515" y="170" text-anchor="middle" fill="#94A3B8" font-size="8">Label Auto + Mã QR CDE</text>
    </svg>`,

    dynamo_workflow: `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="215" rx="12" fill="#0F172A"/>
        <text x="320" y="22" text-anchor="middle" fill="#F8FAFC" font-size="11.5" font-weight="800">KIẾN TRÚC DYNAMO GRAPH CHO CẦU ĐƯỜNG: EXCEL/CIVIL 3D → REVIT</text>
        <!-- Node 1 -->
        <rect x="22" y="48" width="132" height="88" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="1.8"/>
        <rect x="22" y="48" width="132" height="22" rx="6" fill="#0284C7"/>
        <text x="88" y="63" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="800">Data.ImportExcel</text>
        <text x="30" y="86" fill="#CBD5E1" font-size="8.5">• Station, X, Y, Z</text>
        <text x="30" y="102" fill="#CBD5E1" font-size="8.5">• Superelevation (%)</text>
        <text x="30" y="118" fill="#7DD3FC" font-size="8.5">→ List.Transpose</text>
        <!-- Wire 1 -->
        <path d="M154 92 C175 92 175 92 195 92" stroke="#38BDF8" stroke-width="2.2" fill="none" class="svg-flow"/>
        <!-- Node 2 -->
        <rect x="195" y="48" width="142" height="88" rx="8" fill="#1E293B" stroke="#34D399" stroke-width="1.8"/>
        <rect x="195" y="48" width="142" height="22" rx="6" fill="#059669"/>
        <text x="266" y="63" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="800">NurbsCurve.ByPoints</text>
        <text x="203" y="86" fill="#CBD5E1" font-size="8.5">• CoordinateSystemAtParam</text>
        <text x="203" y="102" fill="#CBD5E1" font-size="8.5">• Vector.Rotate (Skew)</text>
        <text x="203" y="118" fill="#6EE7B7" font-size="8.5">• Tilt = Math.Atan(ic/100)</text>
        <!-- Wire 2 -->
        <path d="M337 92 C358 92 358 92 378 92" stroke="#34D399" stroke-width="2.2" fill="none" class="svg-flow"/>
        <!-- Node 3 -->
        <rect x="378" y="48" width="128" height="88" rx="8" fill="#1E293B" stroke="#F59E0B" stroke-width="1.8"/>
        <rect x="378" y="48" width="128" height="22" rx="6" fill="#D97706"/>
        <text x="442" y="63" text-anchor="middle" fill="#FFF" font-size="9.5" font-weight="800">Adaptive.ByPoints</text>
        <text x="386" y="86" fill="#CBD5E1" font-size="8.5">• FamilyType: Dầm/Trụ</text>
        <text x="386" y="102" fill="#CBD5E1" font-size="8.5">• Lacing: Longest @L2</text>
        <text x="386" y="118" fill="#FDE68A" font-size="8.5">• SetParameterByName</text>
        <!-- Wire 3 -->
        <path d="M506 92 C520 92 520 92 532 92" stroke="#F59E0B" stroke-width="2.2" fill="none" class="svg-flow"/>
        <!-- Node 4 -->
        <rect x="532" y="48" width="90" height="88" rx="8" fill="#312E81" stroke="#A5B4FC" stroke-width="1.8"/>
        <text x="577" y="76" text-anchor="middle" fill="#FFF" font-size="10" font-weight="800">REVIT 3D</text>
        <text x="577" y="96" text-anchor="middle" fill="#C7D2FE" font-size="8.5">100% Native</text>
        <text x="577" y="112" text-anchor="middle" fill="#34D399" font-size="8.5">WBS + BOQ</text>

        <rect x="45" y="156" width="550" height="38" rx="8" fill="#1E293B" stroke="#475569"/>
        <text x="320" y="179" text-anchor="middle" fill="#A5B4FC" font-size="10" font-weight="700">Chạy lại bằng Dynamo Player: Thay file CSV tim tuyến mới → Toàn bộ cầu tự cập nhật sau 5 giây!</text>
    </svg>`,

    dynamo_pier_array: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">DYNAMO RẢI TỰ ĐỘNG TRỤ XIÊN SKEW, ĐÁ KÊ GỐI &amp; ĐỐT DẦM HỘP PARABOL</text>
        <path d="M40 140 Q320 40 600 135" fill="none" stroke="#4F46E5" stroke-width="3" stroke-dasharray="6 4"/>
        <g transform="translate(110,113) rotate(-18)"><rect x="-10" y="-26" width="20" height="52" rx="3" fill="#0D9488"/><circle cx="0" cy="-14" r="3" fill="#FDE68A"/><circle cx="0" cy="14" r="3" fill="#FDE68A"/></g>
        <g transform="translate(245,81) rotate(-6)"><rect x="-10" y="-26" width="20" height="52" rx="3" fill="#0D9488"/><circle cx="0" cy="-14" r="3" fill="#FDE68A"/><circle cx="0" cy="14" r="3" fill="#FDE68A"/></g>
        <g transform="translate(390,80) rotate(8)"><rect x="-10" y="-26" width="20" height="52" rx="3" fill="#0D9488"/><circle cx="0" cy="-14" r="3" fill="#FDE68A"/><circle cx="0" cy="14" r="3" fill="#FDE68A"/></g>
        <g transform="translate(525,112) rotate(18)"><rect x="-10" y="-26" width="20" height="52" rx="3" fill="#0D9488"/><circle cx="0" cy="-14" r="3" fill="#FDE68A"/><circle cx="0" cy="14" r="3" fill="#FDE68A"/></g>
        <text x="110" y="160" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="700">M1 (Skew -18°)</text>
        <text x="245" y="130" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="700">T1 (ic=+3.5%)</text>
        <text x="390" y="130" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="700">T2 (ic=+4.0%)</text>
        <text x="525" y="160" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="700">M2 (Skew +18°)</text>
        <rect x="55" y="172" width="530" height="26" rx="7" fill="#0F172A"/>
        <text x="320" y="189" text-anchor="middle" fill="#34D399" font-size="9.5" font-weight="700">CoordinateSystem.ByOriginVectors → Xoay chuẩn Tiếp tuyến + Skew → Gán H_Pedestal từng gối tự động</text>
    </svg>`,

    dynamo_geology_wbs: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">DYNAMO ĐỊA TẦNG 3D NGÀM MŨI CỌC + ĐỒNG BỘ WBS &amp; DYNAMO PLAYER</text>
        <!-- Soil strata -->
        <path d="M30 70 Q200 60 360 76 T610 66 L610 105 L30 105 Z" fill="#FDE68A" opacity="0.8"/>
        <path d="M30 105 Q220 116 400 100 T610 112 L610 146 L30 146 Z" fill="#CBD5E1"/>
        <path d="M30 146 Q240 138 420 154 T610 142 L610 185 L30 185 Z" fill="#94A3B8"/>
        <!-- Piles penetrating into bearing rock layer -->
        <rect x="115" y="46" width="16" height="122" fill="#0F172A"/>
        <rect x="145" y="46" width="16" height="124" fill="#0F172A"/>
        <rect x="305" y="46" width="16" height="118" fill="#0F172A"/>
        <rect x="335" y="46" width="16" height="120" fill="#0F172A"/>
        <rect x="495" y="46" width="16" height="116" fill="#0F172A"/>
        <!-- Labels -->
        <text x="55" y="92" fill="#92400E" font-size="9" font-weight="700">Lớp 1: Sét pha</text>
        <text x="55" y="132" fill="#334155" font-size="9" font-weight="700">Lớp 2: Cát chặt vừa</text>
        <text x="55" y="172" fill="#0F172A" font-size="9.5" font-weight="800">Lớp 3: Đá/Sét cứng (Ngàm mũi ≥ 3D)</text>
        <rect x="380" y="34" width="230" height="44" rx="8" fill="#0F172A"/>
        <text x="495" y="52" text-anchor="middle" fill="#34D399" font-size="9.5" font-weight="800">Geometry.Intersect(Pile, Toposolid)</text>
        <text x="495" y="68" text-anchor="middle" fill="#E2E8F0" font-size="8.5">→ Tự tính Pile_Len &amp; gán WBS_PourSeq!</text>
    </svg>`,

    cable_stayed_pylon: `<svg viewBox="0 0 640 220" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="220" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">CẦU DÂY VĂNG (CABLE-STAYED): THÁP PYLON, HỘP NEO CÁP &amp; DẦM CHỦ</text>
        <!-- Pylon A-frame -->
        <polygon points="320,34 334,34 366,196 346,196 320,76 294,196 274,196 306,34" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
        <rect x="285" y="132" width="70" height="12" fill="#64748B"/>
        <!-- Stay cables -->
        <g stroke="#2563EB" stroke-width="1.6">
            <line x1="312" y1="48" x2="70" y2="144"/><line x1="311" y1="62" x2="120" y2="144"/>
            <line x1="309" y1="76" x2="170" y2="144"/><line x1="308" y1="90" x2="220" y2="144"/>
            <line x1="328" y1="48" x2="570" y2="144"/><line x1="329" y1="62" x2="520" y2="144"/>
            <line x1="331" y1="76" x2="470" y2="144"/><line x1="332" y1="90" x2="420" y2="144"/>
        </g>
        <!-- Main deck -->
        <rect x="35" y="144" width="570" height="14" rx="2" fill="#0F766E"/>
        <!-- Anchor zone highlight -->
        <rect x="303" y="42" width="34" height="54" rx="4" fill="none" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="3 2"/>
        <text x="455" y="54" fill="#DC2626" font-size="9.5" font-weight="800">Hộp neo thép (Steel Anchor Box)</text>
        <text x="155" y="182" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="700">Adaptive 2 điểm cho từng bó cáp văng (Stay Cable)</text>
        <text x="485" y="182" text-anchor="middle" fill="#0F766E" font-size="9.5" font-weight="700">Khớp tọa độ điểm neo trên Pylon &amp; Dầm chủ</text>
    </svg>`,

    interchange_corridor: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">PHỐI HỢP NÚT GIAO KHÁC MỨC: CIVIL 3D CORRIDOR ↔ REVIT CẦU VƯỢT</text>
        <!-- Lower Highway -->
        <rect x="30" y="112" width="580" height="44" fill="#CBD5E1" stroke="#475569" stroke-width="1.5"/>
        <line x1="30" y1="134" x2="610" y2="134" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 8"/>
        <text x="110" y="150" fill="#0F172A" font-size="9" font-weight="700">Tuyến chính Cao tốc (Civil 3D Corridor)</text>
        <!-- Curved Overpass Ramp -->
        <path d="M120 190 Q320 42 520 190" fill="none" stroke="#0D9488" stroke-width="22" opacity="0.88"/>
        <path d="M120 190 Q320 42 520 190" fill="none" stroke="#FDE68A" stroke-width="1.8" stroke-dasharray="6 4"/>
        <!-- Clearance check arrow -->
        <line x1="320" y1="90" x2="320" y2="112" stroke="#DC2626" stroke-width="2.2"/>
        <rect x="242" y="42" width="156" height="32" rx="6" fill="#DC2626"/>
        <text x="320" y="61" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="800">Kiểm tra Tĩnh không H ≥ 5.0m!</text>
        <text x="515" y="88" text-anchor="middle" fill="#0F766E" font-size="9.5" font-weight="700">Nhánh Ramp cong (Revit)</text>
        <text x="515" y="102" text-anchor="middle" fill="#64748B" font-size="8.5">Tứ nón + Bản quá độ + Taluy</text>
    </svg>`,

    analytical_midas: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">LIÊN KẾT MÔ HÌNH VẬT LÝ ↔ PHÂN TÍCH KẾT CẤU (MIDAS CIVIL / SOFISTIK / ETABS)</text>
        <rect x="24" y="48" width="175" height="118" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8"/>
        <text x="111" y="68" text-anchor="middle" fill="#3730A3" font-size="10.5" font-weight="800">REVIT PHYSICAL MODEL</text>
        <text x="34" y="90" fill="#1E293B" font-size="9.2">• Mô hình 3D LOD 350</text>
        <text x="34" y="108" fill="#1E293B" font-size="9.2">• Analytical Members &amp; Panels</text>
        <text x="34" y="126" fill="#1E293B" font-size="9.2">• SOFiSTiK SBIM / CSiXRevit</text>
        <text x="34" y="148" fill="#4338CA" font-size="9" font-weight="700">Khớp trục trung hòa &amp; gối tựa</text>

        <path d="M199 95 L252 95" stroke="#0D9488" stroke-width="2.4" class="svg-flow"/>
        <path d="M252 125 L199 125" stroke="#D97706" stroke-width="2.4" class="svg-flow"/>
        <text x="225" y="88" text-anchor="middle" fill="#0F766E" font-size="8.5" font-weight="700">Export Hình học</text>
        <text x="225" y="140" text-anchor="middle" fill="#B45309" font-size="8.5" font-weight="700">Nội lực &amp; Thép</text>

        <rect x="252" y="48" width="166" height="118" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>
        <text x="335" y="68" text-anchor="middle" fill="#92400E" font-size="10.5" font-weight="800">MIDAS / SOFISTIK / ETABS</text>
        <text x="262" y="90" fill="#1E293B" font-size="9.2">• HL-93 / TCVN 11823</text>
        <text x="262" y="108" fill="#1E293B" font-size="9.2">• Giai đoạn thi công (CS)</text>
        <text x="262" y="126" fill="#1E293B" font-size="9.2">• Độ vồng ngược Camber</text>
        <text x="262" y="148" fill="#B45309" font-size="9" font-weight="700">Xuất As yêu cầu &amp; Quỹ đạo PT</text>

        <path d="M418 108 L452 108" stroke="#0284C7" stroke-width="2.4" class="svg-flow"/>
        <rect x="452" y="48" width="164" height="118" rx="10" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.8"/>
        <text x="534" y="68" text-anchor="middle" fill="#115E59" font-size="10.5" font-weight="800">REVIT DETAILING LOD 400</text>
        <text x="462" y="90" fill="#1E293B" font-size="9.2">• Bố trí Rebar &amp; Coupler</text>
        <text x="462" y="108" fill="#1E293B" font-size="9.2">• Kiểm tra Clash 3D</text>
        <text x="462" y="126" fill="#1E293B" font-size="9.2">• Xuất Shop Drawing + BBS</text>
        <text x="462" y="148" fill="#0F766E" font-size="9" font-weight="700">1 Nguồn dữ liệu duy nhất!</text>
    </svg>`,

    temp_works_4d: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">KẾT CẤU TẠM &amp; BIỆN PHÁP THI CÔNG CẦU (TEMPORARY WORKS BIM)</text>
        <!-- Cofferdam Sheet Pile -->
        <rect x="40" y="55" width="230" height="118" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
        <rect x="65" y="75" width="10" height="82" fill="#475569"/><rect x="235" y="75" width="10" height="82" fill="#475569"/>
        <line x1="75" y1="95" x2="235" y2="95" stroke="#DC2626" stroke-width="4"/>
        <line x1="75" y1="120" x2="235" y2="120" stroke="#DC2626" stroke-width="4"/>
        <rect x="95" y="132" width="120" height="24" fill="#94A3B8" stroke="#0F172A"/>
        <text x="155" y="148" text-anchor="middle" fill="#0F172A" font-size="9" font-weight="800">Bệ trụ trong Vòng vây</text>
        <text x="155" y="69" text-anchor="middle" fill="#0369A1" font-size="9.5" font-weight="800">1. Cọc ván thép Larsen &amp; Hệ chống Strut</text>

        <!-- Form Traveller / Launching Gantry -->
        <rect x="300" y="55" width="305" height="118" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
        <text x="452" y="72" text-anchor="middle" fill="#92400E" font-size="9.5" font-weight="800">2. Xe Đúc Hẫng (Form Traveller) / Giá Lao Dầm</text>
        <rect x="430" y="110" width="44" height="54" fill="#94A3B8" stroke="#334155"/>
        <polygon points="340,100 564,100 544,122 360,122" fill="#CBD5E1" stroke="#334155" stroke-width="1.6"/>
        <path d="M330 100 L355 78 L380 100 M524 100 L549 78 L574 100" fill="none" stroke="#DC2626" stroke-width="2.5"/>
        <text x="452" y="189" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="700">Check Clash 4D: Tránh đụng cần cẩu, trụ tạm, dây điện &amp; tĩnh không giao thông!</text>
    </svg>`,

    rebar_k0_lod400: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">CỐT THÉP LOD 400 ĐỐT K0 — KIỂM SOÁT KHOẢNG HỞ ĐẦM DÙI (CLEAR SPACING)</text>
        <rect x="55" y="42" width="260" height="135" rx="8" fill="#E2E8F0" stroke="#334155" stroke-width="2"/>
        <!-- Congested zone bars -->
        <g stroke="#2563EB" stroke-width="2.6">
            <line x1="75" y1="58" x2="295" y2="58"/><line x1="75" y1="70" x2="295" y2="70"/>
            <line x1="75" y1="158" x2="295" y2="158"/>
        </g>
        <g stroke="#059669" stroke-width="2.2">
            <line x1="95" y1="50" x2="95" y2="168"/><line x1="125" y1="50" x2="125" y2="168"/>
            <line x1="245" y1="50" x2="245" y2="168"/><line x1="275" y1="50" x2="275" y2="168"/>
        </g>
        <!-- PT Ducts -->
        <circle cx="155" cy="95" r="10" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <circle cx="215" cy="95" r="10" fill="#F97316" stroke="#9A3412" stroke-width="1.5"/>
        <!-- Vibrator poke clearance -->
        <rect x="176" y="42" width="18" height="135" fill="#10B981" opacity="0.3"/>
        <text x="185" y="138" text-anchor="middle" fill="#065F46" font-size="8.5" font-weight="800">Lỗ đầm</text>
        <!-- Right rules panel -->
        <rect x="340" y="42" width="265" height="135" rx="10" fill="#0F172A"/>
        <text x="472" y="64" text-anchor="middle" fill="#34D399" font-size="10.5" font-weight="800">QUY TẮC THI CÔNG LOD 400</text>
        <text x="355" y="86" fill="#E2E8F0" font-size="9.5">• Khoảng hở thông thủy ≥ max(1.5d, 1.5·D_max, 40mm)</text>
        <text x="355" y="106" fill="#E2E8F0" font-size="9.5">• Chừa hành lang ống đầm dùi ≥ 75–100mm</text>
        <text x="355" y="126" fill="#E2E8F0" font-size="9.5">• Dùng Rebar Constraints khóa chặt lớp bảo vệ</text>
        <text x="355" y="146" fill="#FDE68A" font-size="9.5" font-weight="700">• Free-Form Surface cho vát nghiêng 2 phương</text>
        <text x="355" y="164" fill="#FCA5A5" font-size="9">• 0 va chạm giữa Ống gen PT, Thép chủ &amp; Coupler!</text>
    </svg>`,

    ifc43_schema: `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="215" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">CÂY PHÂN CẤP OPENBIM IFC 4.3 (BUILDINGSMART INFRASTRUCTURE)</text>
        <rect x="245" y="34" width="150" height="28" rx="6" fill="#0F172A"/>
        <text x="320" y="52" text-anchor="middle" fill="#FFF" font-size="10" font-weight="800">IfcProject → IfcSite</text>
        <line x1="320" y1="62" x2="320" y2="80" stroke="#64748B" stroke-width="2"/>
        <line x1="115" y1="80" x2="525" y2="80" stroke="#64748B" stroke-width="2"/>
        <line x1="115" y1="80" x2="115" y2="95" stroke="#64748B" stroke-width="2"/>
        <line x1="320" y1="80" x2="320" y2="95" stroke="#64748B" stroke-width="2"/>
        <line x1="525" y1="80" x2="525" y2="95" stroke="#64748B" stroke-width="2"/>

        <rect x="35" y="95" width="160" height="98" rx="8" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.8"/>
        <text x="115" y="114" text-anchor="middle" fill="#0F766E" font-size="10.5" font-weight="800">IfcBridge</text>
        <text x="45" y="133" fill="#1E293B" font-size="8.8">• IfcBridgePart.SUBSTRUCTURE</text>
        <text x="45" y="149" fill="#1E293B" font-size="8.8">• IfcBridgePart.SUPERSTRUCTURE</text>
        <text x="45" y="165" fill="#1E293B" font-size="8.8">• IfcBearing / IfcBeam</text>
        <text x="45" y="181" fill="#0F766E" font-size="8.5" font-weight="700">Pset_BridgeCommon</text>

        <rect x="240" y="95" width="160" height="98" rx="8" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8"/>
        <text x="320" y="114" text-anchor="middle" fill="#3730A3" font-size="10.5" font-weight="800">IfcAlignment</text>
        <text x="250" y="133" fill="#1E293B" font-size="8.8">• IfcAlignmentHorizontal</text>
        <text x="250" y="149" fill="#1E293B" font-size="8.8">• IfcAlignmentVertical</text>
        <text x="250" y="165" fill="#1E293B" font-size="8.8">• IfcAlignmentCant (Siêu cao)</text>
        <text x="250" y="181" fill="#4338CA" font-size="8.5" font-weight="700">IfcLinearPlacement (Station)</text>

        <rect x="445" y="95" width="160" height="98" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>
        <text x="525" y="114" text-anchor="middle" fill="#92400E" font-size="10.5" font-weight="800">IfcRoad &amp; Geotech</text>
        <text x="455" y="133" fill="#1E293B" font-size="8.8">• IfcRoadPart.ROADWAY</text>
        <text x="455" y="149" fill="#1E293B" font-size="8.8">• IfcCourse / IfcPavement</text>
        <text x="455" y="165" fill="#1E293B" font-size="8.8">• IfcBorehole / IfcGeotechStratum</text>
        <text x="455" y="181" fill="#B45309" font-size="8.5" font-weight="700">IfcProjectedCRS (VN-2000)</text>
    </svg>`,

    industrial_steel_zamil: `<svg viewBox="0 0 640 210" class="w-full max-w-[640px] h-auto font-sans">
        <rect x="0" y="0" width="640" height="210" rx="12" fill="#F8FAFC"/>
        <text x="320" y="20" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800">NHÀ CÔNG NGHIỆP KẾT CẤU THÉP (KHUNG ZAMIL, CẦU TRỤC &amp; STEEL CONNECTIONS)</text>
        <!-- Portal Frame -->
        <polygon points="85,170 100,170 108,82 320,46 532,82 540,170 555,170 546,72 320,34 94,72" fill="#334155" stroke="#0F172A" stroke-width="1.5"/>
        <!-- Haunch & Knee Joint Highlight -->
        <circle cx="105" cy="78" r="14" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 2"/>
        <circle cx="320" cy="40" r="14" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 2"/>
        <!-- Crane Corbel & Girder -->
        <rect x="106" y="106" width="22" height="14" fill="#F59E0B" stroke="#92400E"/>
        <rect x="512" y="106" width="22" height="14" fill="#F59E0B" stroke="#92400E"/>
        <line x1="128" y1="106" x2="512" y2="106" stroke="#0284C7" stroke-width="5"/>
        <text x="320" y="100" text-anchor="middle" fill="#0369A1" font-size="9.5" font-weight="800">Dầm cầu trục (Crane Runway Beam) &amp; Vai cột</text>
        <!-- Base plates -->
        <rect x="74" y="170" width="38" height="7" fill="#DC2626"/><rect x="528" y="170" width="38" height="7" fill="#DC2626"/>
        <text x="320" y="192" text-anchor="middle" fill="#0F172A" font-size="9.5" font-weight="700">Revit Steel Connections: Base Plate (Bu-lông neo) · Knee of Frame Bolted Haunch · Apex Haunch · Xà gồ Z/C</text>
    </svg>`
};
