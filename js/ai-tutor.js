// InfraBIM Pro Academy v2.0 — Hybrid Open-Source + Senior BIM Expert AI Tutor
        // =====================================================================
        const AI_CHAT_STORAGE_KEY = 'infrabim_local_ai_chat_v2';
        const AI_CFG_STORAGE_KEY = 'infrabim_ai_cfg_v1';
        let aiChatHistory = [];
        let aiChatOpen = false;
        let aiBusy = false;
        let webllmEngine = null;

        let aiConfig = {
            provider: 'smart_local', // smart_local | webllm | ollama | groq | gemini | openrouter
            apiKey: '',
            customModel: 'llama-3.3-70b-versatile',
            ollamaUrl: 'http://localhost:11434',
            ollamaModel: 'qwen2.5:7b'
        };

        // Deep Expert BIM Knowledge Base (trả lời ĐÚNG TRỌNG TÂM đối tượng được hỏi + gợi ý mở rộng ở cuối)
        const PARAM_PROFILES = {
            shared: {
                name: 'Shared Parameter',
                where: 'Lưu ngoài dự án trong duy nhất **1 file `.txt` gốc** (mỗi biến có mã **GUID duy nhất**).',
                tag: '**Gắn được Tag** trên bản vẽ (Shop Drawing, BBS).',
                sched: '**Hiện được trên Schedule** và **gom được BOQ xuyên nhiều file Link** (Sub/Super/Rebar).',
                reuse: 'Dùng chung nhất quán giữa nhiều Family, nhiều dự án và xuất được sang **IFC / COBie**.',
                when: 'Dùng khi cần gắn Tag, gom bảng thống kê đa file Link hoặc bàn giao dữ liệu chuẩn (vd: `HTC_ISO_Uniclass_Ss`, `HTC_WBS_PourSeq`).'
            },
            project: {
                name: 'Project Parameter',
                where: 'Tạo và lưu trực tiếp **bên trong duy nhất 1 file `.rvt`** (không có file `.txt` ngoài, không chia sẻ GUID).',
                tag: '**KHÔNG gắn được Tag** lên bản vẽ.',
                sched: '**Hiện được trên Schedule** nhưng **chỉ trong phạm vi 1 file dự án đó** (không gom đồng bộ xuyên nhiều file Link).',
                reuse: 'Không dùng lại được trong Family Editor.',
                when: 'Dùng nhanh để lọc View Filter hoặc nhóm nội bộ trong 1 file duy nhất (vd: `QA_Temp_Note`, `Check_Status`).'
            },
            family: {
                name: 'Family Parameter',
                where: 'Tạo và tồn tại **cục bộ bên trong 1 file Family `.rfa`**.',
                tag: '**KHÔNG gắn được Tag** trên bản vẽ dự án.',
                sched: '**KHÔNG hiện được trên Schedule** dự án.',
                reuse: 'Chỉ điều khiển hình học/công thức nội bộ của riêng Family đó.',
                when: 'Dùng cho các biến kích thước hình học không cần bóc khối lượng (vd: `L_Wing`, `Skew_Angle`, `Camber_Z`).'
            },
            global: {
                name: 'Global Parameter',
                where: 'Lưu ở cấp **toàn file dự án** để điều khiển hàng loạt kích thước/ràng buộc giữa nhiều cấu kiện.',
                tag: '**KHÔNG gắn được Tag** trực tiếp.',
                sched: '**KHÔNG hiện được trên Schedule**.',
                reuse: 'Khóa đồng bộ 1 giá trị cho nhiều cấu kiện khác nhau trong cùng file dự án.',
                when: 'Dùng khi muốn đổi 1 chỗ mà nhiều cấu kiện tự nhảy theo (vd: khóa khe co giãn = `40mm`, chiều dày lớp bảo vệ bê tông).'
            }
        };

        function buildFocusedParamAnswer(q) {
            const mentioned = [];
            if (/shared/.test(q)) mentioned.push('shared');
            if (/project/.test(q)) mentioned.push('project');
            if (/family/.test(q)) mentioned.push('family');
            if (/global/.test(q)) mentioned.push('global');

            // Case A: Exact 2-item comparison (e.g. Shared vs Project)
            if (mentioned.length === 2) {
                const a = PARAM_PROFILES[mentioned[0]];
                const b = PARAM_PROFILES[mentioned[1]];
                const others = Object.keys(PARAM_PROFILES).filter(k => !mentioned.includes(k)).map(k => PARAM_PROFILES[k].name);
                return `**So sánh trực tiếp ${a.name} và ${b.name}:**\n\n` +
                    `• **Nơi lưu trữ & GUID:**\n  - **${a.name}:** ${a.where}\n  - **${b.name}:** ${b.where}\n` +
                    `• **Khả năng gắn Tag bản vẽ:**\n  - **${a.name}:** ${a.tag}\n  - **${b.name}:** ${b.tag}\n` +
                    `• **Thống kê Schedule & Liên kết đa file:**\n  - **${a.name}:** ${a.sched}\n  - **${b.name}:** ${b.sched}\n` +
                    `• **Khi nào nên chọn cái nào?**\n  - Chọn **${a.name}:** ${a.when}\n  - Chọn **${b.name}:** ${b.when}\n\n` +
                    `💡 *Gợi ý mở rộng:* Ngoài 2 loại trên, trong Revit còn có **${others.join(' và ')}** (cùng nguyên tắc **Instance vs Type**). Nếu cần so sánh thêm, bạn cứ hỏi tiếp nhé!`;
            }
            // Case B: Single parameter explanation
            if (mentioned.length === 1) {
                const a = PARAM_PROFILES[mentioned[0]];
                const others = Object.keys(PARAM_PROFILES).filter(k => k !== mentioned[0]).map(k => PARAM_PROFILES[k].name);
                return `**Trọng tâm về ${a.name} trong Revit:**\n` +
                    `• **Lưu trữ:** ${a.where}\n` +
                    `• **Gắn Tag:** ${a.tag}\n` +
                    `• **Schedule:** ${a.sched}\n` +
                    `• **Ứng dụng thực chiến:** ${a.when}\n\n` +
                    `💡 *Gợi ý mở rộng:* Bạn có thể hỏi thêm so sánh với **${others.join(', ')}** khi cần.`;
            }
            // Case C: Asking for overview of all 4 parameter types
            return `**Tổng quan 4 loại Parameter trong Revit (Bài 2.11):**\n` +
                `• **Family Parameter:** Hình học nội bộ Family — không Tag, không Schedule.\n` +
                `• **Project Parameter:** Lọc/Schedule trong 1 file dự án — không Tag, không đa Link.\n` +
                `• **Shared Parameter:** File \`.txt\` chuẩn GUID — gắn được Tag, gom BOQ đa Link & xuất IFC.\n` +
                `• **Global Parameter:** Khóa kích thước dùng chung nhiều cấu kiện trong dự án.\n\n` +
                `💡 *Gợi ý mở rộng:* Bạn có thể hỏi chi tiết từng cặp như *"So sánh Shared Parameter và Project Parameter"* hoặc *"Instance vs Type"*.`;
        }

        const LOD_PROFILES = {
            '300': '**LOD 300 (Thiết kế kỹ thuật — TKKT):** Đúng hình học, kích thước, vị trí & cao độ chính xác để bóc tách khối lượng bê tông cơ bản (chưa bắt buộc chi tiết thép 3D/liên kết).',
            '350': '**LOD 350 (Phối hợp đa bộ môn — Coordination):** Bổ sung đầy đủ cấu kiện giao thoa (gối cầu, đá kê gối, khe co giãn, ống gen DƯL, lỗ mở MEP) để chạy **Clash Detection** chính xác.',
            '400': '**LOD 400 (Chế tạo & Thi công — Shop Drawing):** Chi tiết tới từng thanh cốt thép 3D, bán kính uốn TCVN/BS 8666, **ống nối Coupler**, bản mã, bu lông để xuất **BBS** và gia công ngoài công trường.',
            '500': '**LOD 500 (Hoàn công — As-Built / AIM):** Mô hình cập nhật đúng thực tế nghiệm thu ngoài hiện trường, gắn đầy đủ dữ liệu tài sản **COBie/IFC** phục vụ vận hành bảo trì.'
        };

        const BIM_EXPERT_KB = [
            {
                id: 'instance_vs_type',
                match: (q) => /instance/.test(q) && /type/.test(q),
                answer: `**So sánh trực tiếp Instance Parameter và Type Parameter:**\n\n• **Instance Parameter (Tham biến cá thể):**\n  - Thay đổi **riêng lẻ cho từng đối tượng** dù cùng 1 loại Family/Type.\n  - *Ví dụ thực chiến:* Mã đợt đổ bê tông \`HTC_WBS_PourSeq\` (Mố M1 đợt 1 khác đợt 2), \`Rebar Partition\` (Cọc C1 khác C2), cao độ đáy bệ.\n\n• **Type Parameter (Tham biến theo loại):**\n  - Thay đổi **1 lần sẽ cập nhật đồng loạt toàn bộ** cấu kiện dùng chung Type đó.\n  - *Ví dụ thực chiến:* Kích thước gối cao su \`350×450×78\`, nhà sản xuất gối/coupler, mác bê tông chuẩn của Type dầm I33.\n\n💡 *Gợi ý mở rộng:* Bạn có thể hỏi thêm *"So sánh Shared Parameter và Project Parameter"* để biết cách tạo biến có thể gắn Tag.`
            },
            {
                id: 'params_scoped',
                match: (q) => /(shared|project|family|global).*(param|tham bien)|(4 loai|cac loai).*(param|tham bien)/.test(q),
                answer: (q) => buildFocusedParamAnswer(q)
            },
            {
                id: 'eir_vs_bep',
                match: (q) => /eir/.test(q) && /bep/.test(q),
                answer: `**So sánh trực tiếp EIR và BEP (theo ISO 19650-2):**\n\n• **EIR (Exchange Information Requirements — Yêu cầu trao đổi thông tin):**\n  - **Ai lập:** **Chủ đầu tư** phát hành trong hồ sơ mời thầu.\n  - **Trọng tâm:** Nêu rõ *"Chủ đầu tư CẦN GÌ?"* — mục tiêu BIM, tiêu chuẩn, định dạng bàn giao (RVT/IFC/COBie), mốc LOD/LOIN & thời hạn.\n\n• **BEP (BIM Execution Plan — Kế hoạch thực hiện BIM):**\n  - **Ai lập:** **Nhà thầu / Tư vấn thiết kế** lập để phản hồi EIR.\n  - **Trọng tâm:** Trả lời *"Sẽ LÀM NHƯ THẾ NÀO?"* — nhân sự, phần mềm, hệ tọa độ VN-2000, chiến lược chia file, quy trình Clash & tiến độ MIDP.\n  - **2 bản:** *Pre-Contract BEP* (khi đấu thầu) → *Post-Contract BEP* (sau khi trúng thầu).\n\n**Tóm tắt 1 dòng:** **EIR = Đề bài** (Chủ đầu tư ra) | **BEP = Kế hoạch giải bài** (Tư vấn/Nhà thầu cam kết).\n\n💡 *Gợi ý mở rộng:* Bạn có thể hỏi thêm về **TIDP vs MIDP** hoặc **Ma trận LOIN** trong cùng quy trình ISO 19650-2.`
            },
            {
                id: 'tidp_vs_midp',
                match: (q) => /tidp/.test(q) && /midp/.test(q),
                answer: `**So sánh trực tiếp TIDP và MIDP (ISO 19650-2):**\n\n• **TIDP (Task Information Delivery Plan):** Kế hoạch giao nộp chi tiết của **từng bộ môn riêng lẻ** (vd: Team Phần dưới Cầu Hố Voi tự liệt kê danh mục file Mố/Cọc, ngày nộp, người phụ trách).\n• **MIDP (Master Information Delivery Plan):** Kế hoạch giao nộp **tổng hợp toàn dự án**, do BIM Coordinator/Manager gom từ toàn bộ TIDP của các bộ môn (Cầu, Đường, Kết cấu, MEP) để kiểm soát tiến độ chung với Chủ đầu tư.\n\n💡 *Gợi ý mở rộng:* Liên quan trực tiếp tới lịch nộp này là **EIR vs BEP** và quy trình duyệt file trên **CDE 4 vùng**.`
            },
            {
                id: 'lod_scoped',
                match: (q) => /lod/.test(q) && /(300|350|400|500|khac|la gi|phan biet|so sanh)/.test(q),
                answer: (q) => {
                    const nums = ['300','350','400','500'].filter(n => q.includes(n));
                    if (nums.length >= 1 && nums.length < 4) {
                        const rest = ['300','350','400','500'].filter(n => !nums.includes(n)).map(n => 'LOD ' + n);
                        return `**So sánh trực tiếp ${nums.map(n => 'LOD ' + n).join(' và ')}:**\n\n` +
                            nums.map(n => `• ${LOD_PROFILES[n]}`).join('\n') +
                            `\n\n💡 *Gợi ý mở rộng:* Nếu cần xem thêm mốc **${rest.join(', ')}**, bạn cứ hỏi tiếp nhé!`;
                    }
                    return `**Phân biệt các mức độ chi tiết LOD 300 – 350 – 400 – 500:**\n\n` + Object.values(LOD_PROFILES).map(v => `• ${v}`).join('\n');
                }
            },
            {
                id: 'cde_iso19650',
                match: (q) => /(cde|wip|shared|published|archived)/.test(q) && /(la gi|vung|phan quyen|khac|quy trinh|iso)/.test(q),
                answer: `**Cấu trúc 4 vùng CDE chuẩn ISO 19650 (ACC / BIM 360):**\n\n1. **WIP (Mã S0):** Nội bộ từng bộ môn dựng hình — bộ môn khác không thấy, không Link.\n2. **SHARED (Mã S1–S4):** Đã qua QA/QC nội bộ — bộ môn khác chỉ **View/Download** để Link phối hợp.\n3. **PUBLISHED (Mã A1–A3, vd: \`[A2][C01]\`):** Chủ đầu tư/TVGS đã duyệt phát hành thi công.\n4. **ARCHIVED:** Lưu vết lịch sử phiên bản phục vụ đối chứng pháp lý.\n\n💡 *Gợi ý mở rộng:* Xem thêm quy trình **Xuất IFC 4.3 / COBie** khi chuyển sang giai đoạn bàn giao As-Built.`
            },
            {
                id: 'link_vs_import_cad',
                match: (q) => /(link cad|import cad)/.test(q),
                answer: `**So sánh trực tiếp Link CAD và Import CAD trong Revit:**\n\n• **Link CAD (Nên dùng):** Chỉ liên kết tham chiếu tới file DWG gốc → file Revit nhẹ, dễ *Reload* khi CAD đổi và gỡ sạch khi bàn giao.\n• **Import CAD (Cấm dùng trong dự án):** Nhúng toàn bộ Line Styles, Hatch, Layer rác vào database \`.rvt\` → phình dung lượng, lag nặng và rất khó dọn sạch.\n\n💡 *Gợi ý mở rộng:* Ở **Bài 1.11**, bạn có thể viết pyRevit Event Hook chặn tự động lệnh Import CAD cho cả công ty.`
            },
            {
                id: 'lap_vs_coupler',
                match: (q) => /(coupler|coc noi|noi chong|45d)/.test(q) && /(khac|so sanh|khi nao|gap|so le|tai sao)/.test(q),
                answer: `**So sánh trực tiếp Nối chồng (40d–45d) và Nối Coupler:**\n\n• **Nối chồng (Lap Splice):** Hợp thép nhỏ \`D <= 20mm\`. Với thép lớn \`D25–D32\`, nối chồng gây dày đặc thép, kẹt đá khi đổ bê tông và tốn 1.1–1.5m thép/mối nối.\n• **Nối Coupler (Ren song song):** Tối ưu cho \`D >= 22mm / D25–D32\`. Giảm tắc bê tông, truyền lực 100%, bố trí **so le <= 50%** (khoảng cách \`>= 600–700mm\`) và khai báo \`Gap_Center = 4mm\` trong Revit để trừ đúng \`-2mm\`/đầu thanh trên bảng BBS.\n\n💡 *Gợi ý mở rộng:* Bạn có thể tải sẵn bảng **Coupler_Catalogue_Lookup_HTC.csv** (đủ 5 cỡ nối của Cầu Hố Voi & Suối Chợ N2) ở tab Hồ Sơ Dự Án.`
            },
            {
                id: 'vn2000_coords',
                match: (q) => /(vn-?2000|internal origin|survey point|project base point|33\s*km)/.test(q),
                answer: `**Quy tắc xử lý Hệ tọa độ VN-2000 trong Revit:**\n\n• **Internal Origin (0,0,0):** Cố định, toàn bộ hình học cầu phải nằm trong bán kính **< 33 km** quanh gốc này để không bị vỡ hình 3D.\n• **Cách thiết lập chuẩn:** Dựng Mố M1 gần Internal Origin, sau đó dùng *Specify Coordinates at Point* nhập tọa độ VN-2000 thật rồi *Publish Coordinates* sang các file Link.\n• **Trong pyRevit API:** Dùng \`doc.ActiveProjectLocation.GetTotalTransform()\` và đổi đơn vị \`mét ÷ 0.3048 = feet\`.`
            },
            {
                id: 'ironpython_vs_cpython',
                match: (q) => /ironpython/.test(q) && /cpython|python3/.test(q),
                answer: `**So sánh trực tiếp IronPython và CPython 3 trong pyRevit:**\n\n• **IronPython (Mặc định):** Khởi chạy siêu nhanh (<0.3s), gọi .NET/WPF XAML mượt nhất; nhưng không chạy được thư viện C như \`pandas\`, \`numpy\`.\n• **CPython 3 (thêm \`#! python3\` ở dòng đầu):** Dùng được \`pandas\`, \`numpy\`, \`openpyxl\`, \`requests\`; nhưng khởi động chậm hơn một chút.\n\n💡 *Gợi ý mở rộng:* Bạn có thể hỏi thêm **so sánh pyRevit và Dynamo** hoặc cách đóng gói \`.extension\`.`
            },
            {
                id: 'pyrevit_vs_dynamo',
                match: (q) => /pyrevit/.test(q) && /dynamo/.test(q),
                answer: `**So sánh trực tiếp pyRevit và Dynamo:**\n\n• **Dynamo:** Kéo thả node trực quan, dễ học lúc đầu; nhưng khó quản lý phiên bản Git, hay gãy package khi nâng cấp phiên bản Revit và chạy chậm trên mô hình cầu lớn.\n• **pyRevit (Python + Revit API):** Tốc độ nhanh hơn nhiều, kiểm soát chặt bằng Git, tạo nút bấm + giao diện WPF chuyên nghiệp và triển khai 1 lệnh cho 50+ kỹ sư.\n\n💡 *Gợi ý mở rộng:* Bạn có thể hỏi thêm về **IronPython vs CPython** trong pyRevit.`
            },
            {
                id: 'transaction_api',
                match: (q) => /(transaction|subtransaction|transactiongroup)/.test(q),
                answer: `**Phân biệt Transaction, SubTransaction và TransactionGroup trong Revit API:**\n\n• **Transaction:** Bắt buộc bọc mọi thao tác **tạo/sửa/xóa** mô hình (chỉ đọc dữ liệu thì không cần).\n• **SubTransaction:** Dùng bên trong 1 Transaction lớn để gom hoặc hoàn tác (RollBack) một bước thử nghiệm nhỏ mà không hủy cả Transaction chính.\n• **TransactionGroup:** Gộp nhiều Transaction liên tiếp thành **1 thao tác Undo duy nhất** cho người dùng.\n\n💡 *Gợi ý mở rộng:* Hỏi thêm về **FilteredElementCollector** để tối ưu tốc độ lọc đối tượng.`
            },
            {
                id: 'ifc_cobie',
                match: (q) => /(ifc|cobie|pset|property set|as-?built|aim)/.test(q),
                answer: `**Quy trình Xuất IFC 4.3 & Bàn giao COBie (Bài 3.12):**\n\n1. **Thanh lọc As-Built:** Xóa Working Views, *Purge Unused*, sạch 0 Import CAD, khóa tọa độ VN-2000.\n2. **Giữ Shared Parameters:** Bật *Export user defined property sets* và nạp file ánh xạ \`Pset\` khi xuất IFC.\n3. **Kiểm tra chéo:** Mở file \`.ifc\` trên **BIMcollab Zoom / Solibri** để kiểm tra hình học & tọa độ.\n4. **COBie → AIM:** Xuất bảng dữ liệu tài sản (Gối cầu, Khe co giãn, MEP) cho đơn vị vận hành bảo trì.`
            },
            {
                id: 'clash_ice',
                match: (q) => /(clash|ice meeting)/.test(q) && /(la gi|quy trinh|cach|phan loai|p1|p2)/.test(q),
                answer: `**Quy trình Clash Detection & Họp ICE thực chiến:**\n\n• **Phân loại:** **P1 (Critical)** — va chạm cứng ảnh hưởng kết cấu/an toàn; **P2 (Major)** — cần chỉnh tuyến kỹ thuật; **P3 (Minor)** — xử lý ngoài hiện trường.\n• **Họp ICE (45 phút):** Gom nhóm Clash theo tầng/nhịp trước khi họp, chỉ xử lý P1/P2 và chốt **Action Log** có đủ *Owner + Due Date*.\n\n💡 *Gợi ý mở rộng:* Bạn có thể hỏi thêm về **4D Tiến độ (Timeliner) & 5D BOQ**.`
            },
            {
                id: '4d_5d_timeliner',
                match: (q) => /(4d|5d|timeliner|synchro)/.test(q) && /(la gi|quy trinh|cach|lien ket|boq|wbs)/.test(q),
                answer: `**Quy trình liên kết 4D Tiến độ & 5D Khối lượng (Bài 3.11):**\n\n• **4D (Timeliner / Synchro):** Không Attach từng cấu kiện bằng tay — dùng mã khóa chung \`HTC_WBS_PourSeq\` kết hợp **Search Sets + Auto-Attach Rules** để tự động cập nhật mỗi khi thay file NWC mới.\n• **5D (BOQ):** Xuất khối lượng theo đúng đợt đổ WBS, đối soát với mốc \`06.THKL\` đảm bảo sai số **< 2%**.\n\n💡 *Gợi ý mở rộng:* Bạn có thể hỏi thêm về **Clash Detection & Họp ICE** hoặc **Xuất IFC 4.3**.`
            }
        ];

        function stripVN(str) {
            return (str || '').toLowerCase()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd').replace(/[^a-z0-9\s._-]/g, ' ')
                .replace(/\s+/g, ' ').trim();
        }

        function loadAISettings() {
            try {
                const raw = localStorage.getItem(AI_CFG_STORAGE_KEY);
                if (raw) aiConfig = Object.assign(aiConfig, JSON.parse(raw));
            } catch (e) {}
            const sel = document.getElementById('ai-provider-select');
            if (sel) sel.value = aiConfig.provider;
            const kInp = document.getElementById('ai-apikey-input');
            if (kInp) kInp.value = aiConfig.apiKey || '';
            const mInp = document.getElementById('ai-custom-model');
            if (mInp) mInp.value = aiConfig.customModel || 'llama-3.3-70b-versatile';
            const oUrl = document.getElementById('ai-ollama-url');
            if (oUrl) oUrl.value = aiConfig.ollamaUrl || 'http://localhost:11434';
            const oMod = document.getElementById('ai-ollama-model');
            if (oMod) oMod.value = aiConfig.ollamaModel || 'qwen2.5:7b';
            onAIProviderChange();
            updateAIModeBadge();
        }

        function updateAIModeBadge() {
            const b = document.getElementById('ai-mode-badge');
            if (!b) return;
            const labels = {
                smart_local: 'EXPERT LOCAL',
                webllm: webllmEngine ? 'WEBLLM READY' : 'WEBLLM (OPEN)',
                ollama: 'OLLAMA LOCAL',
                groq: 'GROQ LLAMA 70B',
                gemini: 'GEMINI FLASH',
                openrouter: 'OPENROUTER'
            };
            b.textContent = labels[aiConfig.provider] || 'EXPERT LOCAL';
        }

        function toggleAISettings() {
            const p = document.getElementById('ai-settings-panel');
            if (p) p.classList.toggle('hidden');
        }

        function onAIProviderChange() {
            const sel = document.getElementById('ai-provider-select');
            if (!sel) return;
            const v = sel.value;
            document.getElementById('ai-cfg-webllm')?.classList.toggle('hidden', v !== 'webllm');
            document.getElementById('ai-cfg-ollama')?.classList.toggle('hidden', v !== 'ollama');
            const needKey = (v === 'groq' || v === 'gemini' || v === 'openrouter');
            document.getElementById('ai-cfg-apikey')?.classList.toggle('hidden', !needKey);
            document.getElementById('ai-model-row')?.classList.toggle('hidden', !(v === 'groq' || v === 'openrouter'));
            const lbl = document.getElementById('ai-apikey-label');
            const mInp = document.getElementById('ai-custom-model');
            if (lbl) {
                if (v === 'groq') { lbl.textContent = 'Groq API Key (Miễn phí tại console.groq.com):'; if (mInp && !mInp.value) mInp.value = 'llama-3.3-70b-versatile'; }
                else if (v === 'gemini') { lbl.textContent = 'Google Gemini API Key (Miễn phí tại aistudio.google.com):'; }
                else if (v === 'openrouter') { lbl.textContent = 'OpenRouter API Key (openrouter.ai):'; if (mInp && mInp.value === 'llama-3.3-70b-versatile') mInp.value = 'meta-llama/llama-3.3-70b-instruct:free'; }
            }
        }

        function saveAISettings() {
            aiConfig.provider = document.getElementById('ai-provider-select')?.value || 'smart_local';
            aiConfig.apiKey = (document.getElementById('ai-apikey-input')?.value || '').trim();
            aiConfig.customModel = (document.getElementById('ai-custom-model')?.value || 'llama-3.3-70b-versatile').trim();
            aiConfig.ollamaUrl = (document.getElementById('ai-ollama-url')?.value || 'http://localhost:11434').trim().replace(/\/$/, '');
            aiConfig.ollamaModel = (document.getElementById('ai-ollama-model')?.value || 'qwen2.5:7b').trim();
            try { localStorage.setItem(AI_CFG_STORAGE_KEY, JSON.stringify(aiConfig)); } catch (e) {}
            updateAIModeBadge();
            toggleAISettings();
            if (typeof showToast === 'function') showToast('Đã lưu cấu hình Động cơ AI!');
        }

        async function initWebLLMEngine() {
            const st = document.getElementById('ai-webllm-status');
            if (!navigator.gpu) {
                if (st) st.textContent = 'Trình duyệt/Máy của bạn chưa hỗ trợ WebGPU. Hãy dùng Chrome/Edge mới nhất hoặc chọn Groq/Ollama/Expert Local.';
                return;
            }
            try {
                if (st) st.textContent = 'Đang nạp thư viện mã nguồn mở @mlc-ai/web-llm...';
                const webllm = await import('https://esm.run/@mlc-ai/web-llm');
                const modelId = 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC';
                webllmEngine = await webllm.CreateMLCEngine(modelId, {
                    initProgressCallback: (report) => {
                        if (st) st.textContent = report.text || 'Đang tải mô hình Qwen2.5-1.5B...';
                    }
                });
                aiConfig.provider = 'webllm';
                const sel = document.getElementById('ai-provider-select');
                if (sel) sel.value = 'webllm';
                try { localStorage.setItem(AI_CFG_STORAGE_KEY, JSON.stringify(aiConfig)); } catch (e) {}
                updateAIModeBadge();
                if (st) st.textContent = '✔ Đã sẵn sàng! Qwen2.5-1.5B đang chạy trực tiếp trên GPU trình duyệt của bạn.';
            } catch (err) {
                if (st) st.textContent = 'Không thể khởi tạo WebLLM (' + (err.message || err) + '). Hệ thống sẽ tự động dùng Chuyên gia Nội bộ.';
            }
        }

        function loadLocalAIChat() {
            loadAISettings();
            try {
                const raw = localStorage.getItem(AI_CHAT_STORAGE_KEY);
                if (raw) aiChatHistory = JSON.parse(raw);
            } catch (e) { aiChatHistory = []; }
            if (!Array.isArray(aiChatHistory) || aiChatHistory.length === 0) {
                aiChatHistory = [{
                    role: 'ai',
                    text: 'Chào bạn! Mình là **Trợ lý AI InfraBIM** (nâng cấp **Kiến thức Chuyên gia BIM + Động cơ AI Mã nguồn mở**).\n• Mặc định mình trả lời **thẳng trọng tâm** các câu hỏi so sánh/kỹ thuật (EIR vs BEP, Parameter, VN-2000, Coupler, pyRevit API, ISO 19650...) và **soi bài làm** trực tiếp.\n• Bấm biểu tượng **⚙️ (góc trên hộp chat)** nếu bạn muốn bật mô hình **AI Mã nguồn mở thực thụ** (**WebLLM Qwen2.5** chạy ngay trên trình duyệt, **Ollama Local**, **Groq Llama 3.3 70B** hoặc **Gemini Flash**)!'
                }];
            }
            renderAIChatMessages();
        }

        function saveLocalAIChat() {
            try { localStorage.setItem(AI_CHAT_STORAGE_KEY, JSON.stringify(aiChatHistory.slice(-30))); } catch (e) {}
        }

        function updateAIContextPill() {
            const pill = document.getElementById('ai-context-pill');
            if (!pill) return;
            if (activeCourseId && activeLessonId) {
                const c = getCourse(activeCourseId);
                const found = c ? getFlatLessons(c).find(x => x.lesson.id === activeLessonId) : null;
                if (found) {
                    pill.textContent = `Đang hỗ trợ: Bài ${found.lesson.id} · ${found.lesson.title}`;
                    return;
                }
            }
            pill.textContent = `Sẵn sàng hỗ trợ ${COURSES.length} khóa · ${getAllFlat().length} bài học thực chiến`;
        }

        function toggleAIChat() {
            aiChatOpen = !aiChatOpen;
            const drawer = document.getElementById('ai-chat-drawer');
            if (!drawer) return;
            drawer.classList.toggle('hidden', !aiChatOpen);
            if (aiChatOpen) {
                if (aiChatHistory.length === 0) loadLocalAIChat();
                else renderAIChatMessages();
                updateAIContextPill();
                const inp = document.getElementById('ai-chat-input');
                if (inp) setTimeout(() => inp.focus(), 60);
            }
        }

        function clearLocalAIChat() {
            aiChatHistory = [];
            try { localStorage.removeItem(AI_CHAT_STORAGE_KEY); } catch (e) {}
            loadLocalAIChat();
        }

        function formatAIText(txt) {
            let safe = (txt || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            safe = safe.replace(/```([\s\S]*?)```/g, '<pre class="mt-1.5 mb-1.5 p-2.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] overflow-x-auto whitespace-pre-wrap">$1</pre>');
            safe = safe.replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-indigo-100/80 text-indigo-900 font-mono text-[11px]">$1</code>');
            safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-extrabold text-slate-900">$1</strong>');
            safe = safe.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>');
            return safe.replace(/\n/g, '<br>');
        }

        function renderAIChatMessages() {
            const box = document.getElementById('ai-chat-messages');
            if (!box) return;
            box.innerHTML = aiChatHistory.map(m => {
                if (m.role === 'user') {
                    return `<div class="flex justify-end"><div class="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-br-sm bg-indigo-600 text-white leading-relaxed shadow-xs">${(m.text || '').replace(/</g, '&lt;')}</div></div>`;
                }
                return `<div class="flex justify-start items-start gap-2"><div class="w-6 h-6 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-[10px]"><i class="fa-solid fa-robot"></i></div><div class="max-w-[88%] px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white border border-slate-200 text-slate-700 leading-relaxed shadow-xs">${formatAIText(m.text)}</div></div>`;
            }).join('');
            box.scrollTop = box.scrollHeight;
        }

        function sendQuickAI(text) {
            if (!aiChatOpen) toggleAIChat();
            askLocalAI(text);
        }

        function handleAIChatSubmit(e) {
            e.preventDefault();
            const inp = document.getElementById('ai-chat-input');
            if (!inp) return;
            const q = inp.value.trim();
            if (!q || aiBusy) return;
            inp.value = '';
            askLocalAI(q);
        }

        function buildRAGSystemPrompt() {
            const curCourse = activeCourseId ? getCourse(activeCourseId) : null;
            const curFound = (curCourse && activeLessonId) ? getFlatLessons(curCourse).find(x => x.lesson.id === activeLessonId) : null;
            const curLesson = curFound ? curFound.lesson : null;
            const ed = document.getElementById('submit-editor');
            const draft = ed ? ed.value.trim().slice(0, 800) : '';
            let ctx = 'Bạn là Chuyên gia BIM Kết cấu & Cầu đường (20 năm kinh nghiệm) trợ giảng tại InfraBIM Pro Academy. Trả lời bằng tiếng Việt rõ ràng, đi thẳng vào trọng tâm câu hỏi của học viên, có ví dụ thực tế (Cầu Hố Voi 1x33m, Cầu Suối Chợ Nhánh 2 3 nhịp T1-T2, chuẩn ISO 19650, pyRevit API). QUY TẮC QUAN TRỌNG: Chỉ trả lời đúng trọng tâm những đối tượng học viên hỏi (vd: hỏi so sánh A và B thì chỉ so sánh trực tiếp A với B, không liệt kê dàn trải C và D); nếu có khái niệm liên quan mở rộng thì chỉ gợi ý ngắn 1 dòng ở cuối câu trả lời.';
            if (curLesson) {
                ctx += `\nHọc viên đang mở Bài ${curLesson.id}: ${curLesson.title}. Yêu cầu bài tập: ${(curLesson.reqs || []).join(' | ')}.`;
            }
            if (draft) ctx += `\nBài làm hiện tại trong ô thực hành:\n${draft}`;
            return ctx;
        }

        async function callExternalOrOpenSourceLLM(query) {
            const sysPrompt = buildRAGSystemPrompt();
            const recentMsgs = aiChatHistory.slice(-6).map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }));

            if (aiConfig.provider === 'webllm') {
                if (!webllmEngine) return null;
                const resp = await webllmEngine.chat.completions.create({
                    messages: [{ role: 'system', content: sysPrompt }, ...recentMsgs],
                    temperature: 0.3,
                    max_tokens: 600
                });
                return resp.choices?.[0]?.message?.content || null;
            }

            if (aiConfig.provider === 'ollama') {
                const res = await fetch(`${aiConfig.ollamaUrl}/api/chat`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        model: aiConfig.ollamaModel,
                        stream: false,
                        messages: [{ role: 'system', content: sysPrompt }, ...recentMsgs]
                    })
                });
                if (!res.ok) throw new Error(`Ollama HTTP ${res.status}`);
                const data = await res.json();
                return data.message?.content || null;
            }

            if ((aiConfig.provider === 'groq' || aiConfig.provider === 'openrouter') && aiConfig.apiKey) {
                const endpoint = aiConfig.provider === 'groq'
                    ? 'https://api.groq.com/openai/v1/chat/completions'
                    : 'https://openrouter.ai/api/v1/chat/completions';
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${aiConfig.apiKey}` },
                    body: JSON.stringify({
                        model: aiConfig.customModel || (aiConfig.provider === 'groq' ? 'llama-3.3-70b-versatile' : 'meta-llama/llama-3.3-70b-instruct:free'),
                        temperature: 0.3,
                        messages: [{ role: 'system', content: sysPrompt }, ...recentMsgs]
                    })
                });
                if (!res.ok) throw new Error(`API HTTP ${res.status}`);
                const data = await res.json();
                return data.choices?.[0]?.message?.content || null;
            }

            if (aiConfig.provider === 'gemini' && aiConfig.apiKey) {
                const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(aiConfig.apiKey)}`;
                const res = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        systemInstruction: { parts: [{ text: sysPrompt }] },
                        contents: [{ role: 'user', parts: [{ text: query }] }]
                    })
                });
                if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
                const data = await res.json();
                return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
            }
            return null;
        }

        function generateLocalAIResponse(query) {
            const nq = stripVN(query);
            const curCourse = activeCourseId ? getCourse(activeCourseId) : null;
            const curFound = (curCourse && activeLessonId) ? getFlatLessons(curCourse).find(x => x.lesson.id === activeLessonId) : null;
            const curLesson = curFound ? curFound.lesson : null;

            // 1. Live exercise submission check
            if (/(kiem tra|soi|cham|sua|loi).*(bai lam|code|bai tap cua toi)|check.*code/.test(nq)) {
                if (!curLesson) return 'Bạn hãy mở một bài học bất kỳ trước, nhập bài làm ở tab **Thực hành & Nộp bài**, rồi hỏi lại mình nhé — mình sẽ soi chi tiết từng tiêu chí Rubric cho bạn!';
                const ed = document.getElementById('submit-editor');
                const val = ed ? ed.value.trim() : '';
                if (!val || val === (curLesson.starter || '').trim()) {
                    return `Mình thấy ô bài làm của **Bài ${curLesson.id}** vẫn đang là khung khởi tạo (Starter). Bạn hãy thử viết theo các gợi ý sau rồi bấm hỏi lại mình:\n` + curLesson.reqs.map((r, i) => `${i+1}. ${r}`).join('\n');
                }
                const cleaned = typeof stripCommentLines === 'function' ? stripCommentLines(val) : val;
                const passed = [], missing = [];
                let score = 0;
                (curLesson.rubric || []).forEach(r => {
                    let ok = false;
                    try { ok = !!r.fn(cleaned); } catch (e) {}
                    if (ok) { score += r.w; passed.push(`✔ ${r.l} (+${r.w}đ)`); }
                    else { missing.push(`✘ **${r.l}**: ${r.h}`); }
                });
                if (missing.length === 0) {
                    return `Xuất sắc! Bài làm hiện tại của bạn cho **Bài ${curLesson.id}** ước tính đạt **${score}/100 điểm** — khớp đủ mọi tiêu chí Rubric:\n${passed.join('\n')}\nBạn có thể bấm nút **Chấm điểm & Nộp bài** ngay!`;
                }
                return `Mình vừa soi nhanh bài làm **Bài ${curLesson.id}** của bạn (ước tính **${score}/100đ**):\n${passed.length ? '**Đã đạt:**\n' + passed.join('\n') + '\n' : ''}**Cần bổ sung để đạt >= 80đ:**\n${missing.join('\n')}`;
            }

            // 2. Summarize / Hint / Pitfalls for CURRENT lesson
            if (/(tom tat|trong tam|noi dung|bai nay hoc gi|giai thich bai)/.test(nq) && curLesson) {
                const plainTheory = (curLesson.theory || '').replace(/<[^>]+>/g, '');
                return `**Tóm tắt Bài ${curLesson.id}: ${curLesson.title}**\n• **Mục tiêu:** ${curLesson.subtitle}\n• **Cách làm chuyên nghiệp:** ${curLesson.pro}\n• **Cốt lõi kỹ thuật:** ${plainTheory.slice(0, 340)}${plainTheory.length > 340 ? '...' : ''}\n• **Bẫy hay gặp (Pitfall):** ${curLesson.pitfall}`;
            }
            if (/(goi y|cach lam|huong dan).*(bai tap|bai nay|thuc hanh)/.test(nq) && curLesson) {
                return `**Gợi ý làm Bài tập ${curLesson.id} (${curLesson.title}):**\n` +
                    curLesson.reqs.map((r, i) => `${i+1}. ${r}`).join('\n') +
                    `\n\n**Checklist kiểm tra trước khi nộp:**\n` +
                    (curLesson.qaqc || []).map(x => `• ${x}`).join('\n');
            }
            if (/(loi hay gap|bay|pitfall|canh bao)/.test(nq) && curLesson) {
                return `**Kinh nghiệm hiện trường & Lỗi hay gặp ở Bài ${curLesson.id}:**\n⚠️ ${curLesson.pitfall}\n\n**3 điểm QA/QC bắt buộc kiểm tra:**\n` + (curLesson.qaqc || []).map(x => `• ${x}`).join('\n');
            }

            // 3. PRIORITY: Deep Expert BIM Knowledge Base (trả lời trực diện câu hỏi so sánh / định nghĩa!)
            for (const entry of BIM_EXPERT_KB) {
                if (entry.match(nq)) return typeof entry.answer === 'function' ? entry.answer(nq) : entry.answer;
            }

            // 4. Real project numbers (Cầu Hố Voi & Cầu Suối Chợ N2)
            if (/(ho voi|suoi cho|so lieu|thong so|thkl|boq)/.test(nq) && /(cau|du an|so lieu|thkl|boq|coc|dam|tru|mo)/.test(nq)) {
                return `**Số liệu gốc 2 Dự án Cầu thật trên tuyến Cao tốc TP.HCM – Chơn Thành:**\n\n**1. Cầu Hố Voi (Km13+593.52 · 1×33.0m · L=56.858m · B=25.0m):**\n• 16 Dầm I33 C50: \`233.789 m³\` · \`25.137t\` thép · \`2.505t\` cáp 12.7mm · 32 gối cao su \`350×450×78\`\n• BMC C35: \`152.999 m³\` (\`26.404t\` thép) · Dầm ngang C35: \`20.44 m³\`\n• 2 Mố M1–M2 C30: \`1,551.16 m³\` (\`147.07t\` thép) · 28 Cọc D1000: \`994.73 m³\` (\`110.23t\` thép)\n• Cóc nối thép: **5,376 bộ** (528 D32-32-25, 816 D32-25, 1,344 D25-20, 2,688 D20-20)\n\n**2. Cầu Suối Chợ Nhánh 2 (Km7+677.65 · 18.6+24.54+18.6m · L=75.592m · B=10.5m):**\n• 21 Dầm I C50 (7×I24.54 + 14×I18.6): \`131.094 m³\` · 42 gối cao su · BMC + Bản LT nhiệt: \`114.544 m³\` C35\n• **2 Trụ giữa T1–T2 C30:** \`279.546 m³\` (Bệ 150.26 + Thân 59.74 + Xà mũ 68.97) · \`21.001t\` thép · 16 chốt U5-R32\n• 2 Mố M1–M2: \`468.852 m³\` · 20 Cọc: \`804.420 m³\` · **4,128 cóc nối** (có thêm cỡ D28-D25).`;
            }

            // 5. Curriculum search across all 76 lessons (includes all 3 quizzes + pro + snippet)
            const tokens = nq.split(' ').filter(t => t.length >= 2 && !['cho','hoi','toi','ban','la','gi','nhu','the','nao','cua','trong','voi','ve','khong','duoc','lam','sao','co','mot','cac','giua','su','khac','nhau'].includes(t));
            let bestMatches = [];
            COURSES.forEach(c => {
                getFlatLessons(c).forEach(({ lesson }) => {
                    const quizTxt = (lesson.quizzes || (lesson.quiz ? [lesson.quiz] : [])).map(qz => (qz.q || '') + ' ' + (qz.exp || '')).join(' ');
                    const hay = stripVN(`${lesson.id} ${lesson.title} ${lesson.subtitle} ${lesson.theory} ${lesson.pitfall} ${lesson.pro} ${lesson.snippet} ${quizTxt}`);
                    let sc = 0;
                    if (nq.includes(lesson.id)) sc += 25;
                    tokens.forEach(tk => {
                        if (hay.includes(tk)) sc += (stripVN(lesson.title).includes(tk) ? 5 : 2);
                    });
                    if (sc > 0) bestMatches.push({ c, lesson, sc });
                });
            });
            bestMatches.sort((a, b) => b.sc - a.sc);

            if (bestMatches.length > 0 && bestMatches[0].sc >= 4) {
                const top = bestMatches[0];
                const plain = (top.lesson.theory || '').replace(/<[^>]+>/g, '');
                let reply = `**Liên quan đến ${top.c.shortTitle} · Bài ${top.lesson.id} (${top.lesson.title}):**\n\n${plain.slice(0, 380)}${plain.length > 380 ? '...' : ''}\n\n• **Cách làm chuẩn:** ${top.lesson.pro}\n• **Lưu ý hiện trường:** ${top.lesson.pitfall}`;
                if (top.lesson.snippet && /(code|mau|vi du|viet|ham|script|lenh|yaml|csv)/.test(nq)) {
                    reply += `\n\n**Mẫu chuẩn tham khảo:**\n\`\`\`${top.lesson.snippet.slice(0, 320)}\`\`\``;
                }
                reply += `\n\n*Mẹo:* Để hỏi các câu mở rộng sâu hơn ngoài giáo trình, bấm biểu tượng **⚙️** ở góc trên hộp chat để bật **WebLLM (Qwen2.5 mã nguồn mở)**, **Ollama Local** hoặc **Groq/Gemini miễn phí**.`;
                return reply;
            }

            return `Câu hỏi *"${query}"* nằm ngoài bộ tri thức ngoại tuyến cố định. Bạn có thể bấm biểu tượng **⚙️ (góc trên hộp chat)** để bật **WebLLM mã nguồn mở (Qwen2.5 chạy trực tiếp trên trình duyệt)**, **Ollama Local** hoặc **Groq Llama 70B / Gemini miễn phí** để AI trả lời mọi câu hỏi mở rộng không giới hạn!`;
        }

        async function askLocalAI(query) {
            if (aiBusy) return;
            aiChatHistory.push({ role: 'user', text: query });
            saveLocalAIChat();
            renderAIChatMessages();

            // If an Open-Source / Cloud LLM is configured, call it first with RAG context!
            if (aiConfig.provider !== 'smart_local') {
                aiBusy = true;
                aiChatHistory.push({ role: 'ai', text: '⏳ *Đang suy luận bằng mô hình AI mã nguồn mở...*' });
                renderAIChatMessages();
                try {
                    const llmReply = await callExternalOrOpenSourceLLM(query);
                    aiChatHistory.pop();
                    if (llmReply) {
                        aiChatHistory.push({ role: 'ai', text: llmReply });
                        aiBusy = false;
                        saveLocalAIChat();
                        renderAIChatMessages();
                        return;
                    }
                } catch (err) {
                    aiChatHistory.pop();
                    const fallback = generateLocalAIResponse(query);
                    aiChatHistory.push({ role: 'ai', text: `*(Chưa kết nối được ${aiConfig.provider.toUpperCase()}: ${err.message} — chuyển về Chuyên gia Nội bộ)*\n\n${fallback}` });
                    aiBusy = false;
                    saveLocalAIChat();
                    renderAIChatMessages();
                    return;
                }
                aiBusy = false;
            }

            const reply = generateLocalAIResponse(query);
            aiChatHistory.push({ role: 'ai', text: reply });
            saveLocalAIChat();
            renderAIChatMessages();
        }

        // Hybrid AI Chat is initialized on DOMContentLoaded after DOM elements exist

// v2.0 Expanded Senior Bridge & Structural BIM Expert Knowledge Base
BIM_EXPERT_KB.push(
    {
        id: 'bearing_pedestal',
        match: (q) => /(da ke goi|pedestal|goi chau|sole plate|ban thep vat)/.test(q),
        answer: `**Công thức & Lưu ý Hiện trường Đá Kê Gối (Bài 2.3B):**\n\n• **Chuỗi trừ cao độ:** \`Z_Pedestal(i) = Z_Road_CL + y_i*(ic/100) - h_AC - h_Deck - h_Haunch - H_Girder - H_Bearing - h_Grout\`.\n• **Ngưỡng an toàn:** Chiều cao đá kê gối tối thiểu **H_Pedestal ≥ 150 mm** (đủ đặt lưới thép chống nứt cục bộ và kích nâng thay gối).\n• **Cầu dốc dọc > 1%:** Bắt buộc đặt **Bản thép vát (Tapered Sole Plate)** để mặt gối cao su/gối chậu luôn nằm ngang 0°.\n\n💡 **Mẹo:** Mở ngay **Bridge Simulator Pro → Tab 3 (Tính Đá Kê Gối)** để tính hàng loạt và xuất CSV cho đội trắc đạc!`
    },
    {
        id: 'infraworks_civil3d_revit',
        match: (q) => /(infraworks|imx|civil structures|aec collection)/.test(q),
        answer: `**Luồng Autodesk AEC Collection (Civil 3D → InfraWorks → Revit — Bài 2.2B):**\n\n1. **Civil 3D:** Hoàn thiện Alignment, Profile, Superelevation → **Export .IMX**.\n2. **InfraWorks:** Import .IMX tạo Component Road → **Add Bridge** (tùy biến tiết diện I33/Super-T bằng *Infrastructure Parts Editor*).\n3. **Publish Civil Structures → Revit:** Import vào Bridge Template \`.rte\` nhận **Native Bridge Categories** bật sẵn *Can Host Rebar*.\n4. Khi đội Đường đổi đường đỏ → bấm **Update Civil Structures** để đồng bộ tự động cả hình học và cốt thép!`
    },
    {
        id: 'dynamo_bridge_lacing',
        match: (q) => /(lacing|cross product|azimuth|working range|dynamo player|unwrap)/.test(q),
        answer: `**Bí quyết Dynamo cho Kỹ sư Cầu Đường (Khóa 5):**\n\n• **VN-2000 & Scaling:** Luôn giữ \`Geometry Scaling = Medium\`, **trừ tọa độ gốc Survey Point** trước khi tạo Point (KHÔNG chuyển Extra Large!).\n• **Đổi góc phương vị Azimuth:** \`Revit_Rot = 90 - Azimuth + Skew\` (hàm \`Math.Atan()\` trong Dynamo trả về **Độ**, không phải Radian!).\n• **Lacing:** Dùng \`Longest\` để gán 1 FamilyType cho 28 cọc; dùng \`Cross Product\` để tổ hợp M trụ × N dầm tạo lưới gối cầu.\n• **Python Node:** Bắt buộc gọi \`UnwrapElement(IN[0])\` và bọc \`TransactionManager.Instance.EnsureInTransaction(doc)\`.`
    },
    {
        id: 'steel_composite_bridge',
        match: (q) => /(dam thep|lien hop|shear stud|field splice|cross frame|zamil)/.test(q),
        answer: `**Cầu Dầm Thép Liên Hợp & Nhà Xưởng Thép (Bài 2.8B & 4.10):**\n\n• **Mối nối Field Splice:** Đặt gần điểm uốn mô-men (**~0.2L** từ trụ) để tối ưu số lượng bu-lông M24/M27 cấp 10.9.\n• **Đinh neo chống cắt (Shear Studs D22):** Khóa trượt giữa bản mặt cầu BTCT và cánh trên dầm thép — luôn check Clash giữa bản ghép Splice/Studs với lớp thép đáy bản mặt cầu!\n• **BOQ & Chế tạo:** Tính thép theo tỷ trọng \`7,850 kg/m³\` (+5–8% dự phòng bản mã/hàn nếu mới ở LOD 300) và xuất \`.SMLX\` sang Advance Steel / Tekla.`
    },
    {
        id: 'culvert_retaining_wall',
        match: (q) => /(cong hop|culvert|ham chui|tuong chan|weep hole|haunch)/.test(q),
        answer: `**Công trình trên tuyến: Cống Hộp & Tường Chắn Đất (Bài 2.9B):**\n\n• **Cống hộp 1–3 cửa:** Bắt buộc có **nách vát góc (Haunch 200–300mm)** giảm tập trung ứng suất, cắt vát tường đầu/cánh theo góc Skew & mái taluy 1:1.5, và tính cao độ đáy ra \`Z_out = Z_in - L*(Slope/100)\`.\n• **Tường chắn chữ L/T:** Dùng Adaptive 2 điểm biến thiên \`H_Start → H_End\`, chia phân đoạn khe lún **6–10m** và bắt buộc bố trí lỗ thoát nước **Weep Holes Ø100 @1.5–2.0m**.`
    },
    {
        id: 'midas_sofistik_sbim',
        match: (q) => /(midas|mct|sofistik|sbim|unroll|trai phang|analytical)/.test(q),
        answer: `**Liên kết Phân tích Kết cấu (Midas Civil / SOFiSTiK SBIM — Bài 6.3 & 6.4):**\n\n• **Revit → Midas Civil:** Trích tọa độ nút & phần tử thanh từ Dynamo/pyRevit xuất thẳng file kịch bản văn bản **\`.MCT\`** (\`*NODE\`, \`*ELEMENT\`) mở trực tiếp trên Midas Civil.\n• **SOFiSTiK SBIM:** Chạy ngay trong Revit — nhập trục **LandXML**, điều khiển tiết diện biến thiên bằng **Variables** và đặc biệt có tính năng **Unrolled Longitudinal View** trải phẳng mặt cắt dọc cầu cong chuẩn bản vẽ!`
    }
);
