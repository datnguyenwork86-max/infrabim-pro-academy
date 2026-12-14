// InfraBIM Pro Academy v3.0 — Zero-Dependency Interactive 3D BIM & IFC 4.3 / DXF Inspector
// Supports 360° Orbit, Pitch, Zoom, X-Ray Concrete, 4D Construction Playback,
// Click-to-Inspect IFC 4.3 Properties, Live .IFC STEP IDS 1.0 QA/QC Audit & .DXF Vector Preview!
(function initInfraBIM3DViewer() {
    const state = {
        open: false,
        preset: 'ho_voi',
        yaw: -0.62,
        pitch: 0.42,
        zoom: 1.0,
        panX: 0,
        panY: 0,
        xray: false,
        phase4D: 5,
        playing4D: false,
        playTimer: null,
        selectedId: null,
        hoveredId: null,
        visibleCats: { pile: true, sub: true, bearing: true, girder: true, deck: true, geo: true },
        elements: [],
        screenPolys: [],
        dragging: false,
        dragMoved: false,
        lastX: 0,
        lastY: 0,
        mode: '3d', // '3d' | 'dxf' | 'ifc_audit'
        dxfEntities: null,
        dxfTitle: '',
        ifcAuditResult: null
    };

    // --- 3D Box Mesh Generator (6 quads with outward face normals) ---
    function makeBox(id, name, cat, phase, color, cx, cy, cz, sx, sy, sz, props) {
        const hx = sx / 2, hy = sy / 2, hz = sz / 2;
        const v = [
            [cx - hx, cy - hy, cz - hz], [cx + hx, cy - hy, cz - hz],
            [cx + hx, cy + hy, cz - hz], [cx - hx, cy + hy, cz - hz],
            [cx - hx, cy - hy, cz + hz], [cx + hx, cy - hy, cz + hz],
            [cx + hx, cy + hy, cz + hz], [cx - hx, cy + hy, cz + hz]
        ];
        const faces = [
            { idx: [4, 5, 6, 7], n: [0, 0, 1] },  // Top (+Z)
            { idx: [0, 3, 2, 1], n: [0, 0, -1] }, // Bottom (-Z)
            { idx: [0, 1, 5, 4], n: [0, -1, 0] }, // Front (-Y)
            { idx: [2, 3, 7, 6], n: [0, 1, 0] },  // Back (+Y)
            { idx: [1, 2, 6, 5], n: [1, 0, 0] },  // Right (+X)
            { idx: [3, 0, 4, 7], n: [-1, 0, 0] }  // Left (-X)
        ];
        return { id, name, cat, phase, color, verts: v, faces, props };
    }

    // --- Parametric Model 1: Cầu Hố Voi (1×33m, B=25m, 28 Piles, 16 I33 Girders, 32 Bearings) ---
    function buildHoVoiModel() {
        const els = [];
        // 1. Geotechnical 3D Rock/Soil Stratum (Phase 1)
        els.push(makeBox('GEO-01', 'Địa tầng Sét pha & Đá phong hóa (Toposolid)', 'geo', 1, '#92400E', 0, 0, -9.2, 46, 30, 2.2, {
            spatial: 'IfcSite → IfcGeotechnicalStratum',
            entity: 'IfcGeotechnicalStratum.SOLID',
            wbs: 'BR01-GEO-LAYER04',
            uniclass: 'Ss_15_10_30',
            grade: 'SPT N > 50 (Ngàm mũi ≥ 3D)',
            vol: '3,036.0 m³'
        }));
        // 2. 28 Bored Piles D1000 (14 M1 + 14 M2)
        const pileXs = [-18.0, -15.0, 15.0, 18.0];
        const pileYs = [-10.8, -7.2, -3.6, 0, 3.6, 7.2, 10.8];
        pileXs.forEach((px, xi) => {
            pileYs.forEach((py, yi) => {
                const ab = xi < 2 ? 'M1' : 'M2';
                const pNum = (xi % 2) * 7 + yi + 1;
                const pid = `${ab}-P${String(pNum).padStart(2, '0')}`;
                els.push(makeBox(pid, `Cọc Khoan Nhồi D1000 (${pid})`, 'pile', 1, '#64748B', px, py, -4.8, 1.0, 1.0, 8.4, {
                    spatial: `IfcBridgePart.ABUTMENT (${ab})`,
                    entity: 'IfcPile.BORED',
                    wbs: `BR01-${ab}-PILE-${String(pNum).padStart(2, '0')}`,
                    uniclass: 'Ss_20_10_60',
                    grade: 'C30 (3×D65.1 + 1×D114 Sonic)',
                    vol: ab === 'M1' ? '29.8 m³ (L=38.0m)' : '31.8 m³ (L=40.5m)'
                }));
            });
        });
        // 3. Abutments M1 & M2 (Footing + Stem + Backwall) — Phase 2
        [[-16.5, 'M1'], [16.5, 'M2']].forEach(([ax, ab]) => {
            els.push(makeBox(`${ab}-FOOT`, `Bệ móng Mố ${ab} (6.0×25.0×1.5m)`, 'sub', 2, '#0F766E', ax, 0, -0.1, 6.0, 25.0, 1.5, {
                spatial: `IfcBridgePart.ABUTMENT (${ab})`,
                entity: 'IfcFooting.PILE_CAP',
                wbs: `BR01-${ab}-FOOT-01`,
                uniclass: 'Ss_20_20',
                grade: 'C30',
                vol: '196.5 m³'
            }));
            els.push(makeBox(`${ab}-STEM`, `Tường thân Mố ${ab} (Vát dốc 2% thoát nước)`, 'sub', 2, '#14B8A6', ax, 0, 2.5, 2.2, 25.0, 3.7, {
                spatial: `IfcBridgePart.ABUTMENT (${ab})`,
                entity: 'IfcWall.RETAININGWALL',
                wbs: `BR01-${ab}-STEM-01`,
                uniclass: 'Ss_20_20_05',
                grade: 'C30',
                vol: '164.2 m³'
            }));
            // Wingwalls
            [-12.1, 12.1].forEach((wy, wi) => {
                const wx = ax + (ab === 'M1' ? -2.8 : 2.8);
                els.push(makeBox(`${ab}-WING${wi + 1}`, `Tường cánh Mố ${ab}-${wi + 1} (Vát 22°)`, 'sub', 2, '#0D9488', wx, wy, 2.5, 3.6, 0.7, 3.4, {
                    spatial: `IfcBridgePart.ABUTMENT (${ab})`,
                    entity: 'IfcWall.RETAININGWALL',
                    wbs: `BR01-${ab}-WING-0${wi + 1}`,
                    uniclass: 'Ss_20_20_10',
                    grade: 'C30',
                    vol: '28.4 m³'
                }));
            });
        });
        // 4. Bearing Pedestals & Elastomeric Bearings (8 visual pairs per abutment representing 16 girders) — Phase 3
        [-15.7, 15.7].forEach((bx, bi) => {
            const ab = bi === 0 ? 'M1' : 'M2';
            for (let i = 0; i < 8; i++) {
                const by = -10.5 + i * 3.0;
                els.push(makeBox(`${ab}-BRG${i + 1}`, `Đá kê gối & Gối Cao Su ${ab}-G${i * 2 + 1} (H≥150mm)`, 'bearing', 3, '#F59E0B', bx, by, 4.65, 0.9, 0.9, 0.55, {
                    spatial: `IfcBridgePart.ABUTMENT (${ab})`,
                    entity: 'IfcBearing.ELASTOMERIC',
                    wbs: `BR01-${ab}-BEARING-0${i + 1}`,
                    uniclass: 'Pr_20_85_09',
                    grade: 'SikaGrout + Cao su 350×450×78',
                    vol: '0.24 m³ (H_ped=220mm OK)'
                }));
            }
        });
        // 5. 8 Representative Double-I33 Precast Girders (representing 16 I33 girders L=33m) — Phase 4
        for (let i = 0; i < 8; i++) {
            const gy = -10.5 + i * 3.0;
            els.push(makeBox(`G-I33-${i + 1}`, `Cặp Dầm I33 Dự Ứng Lực G${i * 2 + 1}–G${i * 2 + 2} (L=33.0m)`, 'girder', 4, '#4F46E5', 0, gy, 5.75, 32.6, 0.72, 1.65, {
                spatial: 'IfcBridgePart.SUPERSTRUCTURE (SP01)',
                entity: 'IfcBeam.GIRDER_SEGMENT',
                wbs: `BR01-SP01-G${String(i * 2 + 1).padStart(2, '0')}`,
                uniclass: 'Ss_30_10_08',
                grade: 'C50 (68.4 Tấn/dầm)',
                vol: '42.3 m³ (2 phiến)'
            }));
        }
        // 6. Bridge Deck Slab & Jersey Barriers — Phase 5
        els.push(makeBox('DECK-SP01', 'Bản Mặt Cầu BTCT C35 (B=25.0m × L=33.0m × t=220mm)', 'deck', 5, '#0284C7', 0, 0, 6.82, 33.4, 25.0, 0.45, {
            spatial: 'IfcBridgePart.DECK (SP01)',
            entity: 'IfcSlab.BRIDGEDECK',
            wbs: 'BR01-SP01-DECK-P01',
            uniclass: 'Ss_30_12_10',
            grade: 'C35 (Siêu cao 2%)',
            vol: '212.0 m³'
        }));
        [-12.2, 12.2].forEach((ry, ri) => {
            els.push(makeBox(`RAIL-0${ri + 1}`, `Lan Can Phòng Hộ Jersey ${ri === 0 ? 'Trái' : 'Phải'} (H=1.1m)`, 'deck', 5, '#38BDF8', 0, ry, 7.6, 33.4, 0.55, 1.1, {
                spatial: 'IfcBridgePart.DECK (SP01)',
                entity: 'IfcRailing.GUARDRAIL',
                wbs: `BR01-SP01-BARR-0${ri + 1}`,
                uniclass: 'Ss_30_30_35',
                grade: 'C30 (Khe co ngót @6m)',
                vol: '18.4 m³'
            }));
        });
        return els;
    }

    // --- Parametric Model 2: Cầu Đúc Hẫng Cân Bằng (Trụ T1 + Đốt K0..K4 Parabol + PT Ducts) ---
    function buildCantileverModel() {
        const els = [];
        els.push(makeBox('GEO-C', 'Tầng Đá Gốc Chịu Lực (Ngàm ≥ 3D)', 'geo', 1, '#92400E', 0, 0, -10.5, 36, 22, 2.0, {
            spatial: 'IfcSite → IfcGeotechnicalStratum', entity: 'IfcGeotechnicalStratum.SOLID',
            wbs: 'BR02-GEO-ROCK', uniclass: 'Ss_15_10_30', grade: 'Đá phong hóa vừa', vol: '1,584 m³'
        }));
        // 8 Bored Piles D1500 under Pier T1
        [-4.5, -1.5, 1.5, 4.5].forEach((px, xi) => {
            [-3.5, 3.5].forEach((py, yi) => {
                const id = `T1-P${xi * 2 + yi + 1}`;
                els.push(makeBox(id, `Cọc Khoan Nhồi D1500 (${id})`, 'pile', 1, '#64748B', px, py, -5.5, 1.4, 1.4, 9.0, {
                    spatial: 'IfcBridgePart.PIER (T1)', entity: 'IfcPile.BORED',
                    wbs: `BR02-T1-PILE-0${xi * 2 + yi + 1}`, uniclass: 'Ss_20_10_60', grade: 'C35', vol: '79.5 m³ (L=45m)'
                }));
            });
        });
        // Pier Footing & Pier Stem
        els.push(makeBox('T1-FOOT', 'Bệ Trụ T1 (12.0×10.0×2.2m)', 'sub', 2, '#0F766E', 0, 0, -0.2, 12.0, 10.0, 2.2, {
            spatial: 'IfcBridgePart.PIER (T1)', entity: 'IfcFooting.PILE_CAP',
            wbs: 'BR02-T1-FOOT-01', uniclass: 'Ss_20_20', grade: 'C35', vol: '264.0 m³'
        }));
        els.push(makeBox('T1-STEM', 'Thân Trụ Hộp T1 (Chịu Đúc Hẫng)', 'sub', 2, '#14B8A6', 0, 0, 4.4, 4.2, 7.6, 7.0, {
            spatial: 'IfcBridgePart.PIER (T1)', entity: 'IfcColumn.PIERSTEM',
            wbs: 'BR02-T1-STEM-01', uniclass: 'Ss_20_30', grade: 'C45', vol: '185.0 m³'
        }));
        // Pier Table K0 (Phase 3)
        els.push(makeBox('SEG-K0', 'Đốt Đỉnh Trụ K0 (Pier Table H=5.50m)', 'girder', 3, '#6366F1', 0, 0, 10.65, 6.0, 12.5, 5.5, {
            spatial: 'IfcBridgePart.SUPERSTRUCTURE', entity: 'IfcBeam.GIRDER_SEGMENT',
            wbs: 'BR02-T1-SEG-K0', uniclass: 'Ss_30_10_12', grade: 'C50 (Vách ngăn đặc + PT)', vol: '148.5 m³'
        }));
        // Symmetric Cantilever Parabolic Segments K1..K4 (Phase 4 & 5)
        const heights = [4.91, 4.38, 3.92, 3.52];
        heights.forEach((h, i) => {
            const xOff = 5.0 + i * 4.05;
            const topZ = 13.4;
            const cz = topZ - h / 2;
            const ph = i < 2 ? 4 : 5;
            [-1, 1].forEach(dir => {
                const side = dir < 0 ? 'L' : 'R';
                els.push(makeBox(`SEG-K${i + 1}-${side}`, `Đốt Đúc Hẫng K${i + 1}-${side} (H=${h.toFixed(2)}m Parabol)`, 'girder', ph, i % 2 === 0 ? '#4F46E5' : '#4338CA', dir * xOff, 0, cz, 3.9, 12.5, h, {
                    spatial: 'IfcBridgePart.SUPERSTRUCTURE', entity: 'IfcBeam.GIRDER_SEGMENT',
                    wbs: `BR02-T1-SEG-K${i + 1}${side}`, uniclass: 'Ss_30_10_12', grade: 'C50 (Parabol ^2)', vol: `${(74 - i * 5.2).toFixed(1)} m³`
                }));
            });
        });
        // Internal PT Tendon Ducts (Highlighted in Red/Amber — visible cleanly in X-Ray!)
        [-3.4, 3.4].forEach((py, idx) => {
            els.push(makeBox(`PT-TOP-${idx + 1}`, `Bó Cáp DƯL Đúc Hẫng Bản Nắp 19T15.2 (#${idx + 1})`, 'bearing', 4, '#EF4444', 0, py, 12.9, 36.0, 0.42, 0.42, {
                spatial: 'IfcBridgePart.SUPERSTRUCTURE', entity: 'IfcTendon.POST_TENSIONING',
                wbs: `BR02-T1-PT-TOP0${idx + 1}`, uniclass: 'Pr_20_76_88', grade: '19T15.2 (fpu=1860 MPa)', vol: '36.0m / bó'
            }));
        });
        // Deck Wearing Surface (Phase 5)
        els.push(makeBox('DECK-CAN', 'Mặt Cầu & Lan Can Chuỗi Đúc Hẫng K0–K4', 'deck', 5, '#0284C7', 0, 0, 13.65, 38.4, 12.5, 0.4, {
            spatial: 'IfcBridgePart.DECK', entity: 'IfcSlab.BRIDGEDECK',
            wbs: 'BR02-SP01-DECK', uniclass: 'Ss_30_12_10', grade: 'BT Nhựa + C35', vol: '192.0 m³'
        }));
        return els;
    }

    // --- Parametric Model 3: Tháp Cao Tầng VNC-TW01 (Hầm B2-B1, Lõi Cứng C50, Dầm Chuyển L04, Sàn PT) ---
    function buildTowerModel() {
        const els = [];
        // Diaphragm Wall & Mat Foundation (Phase 1)
        els.push(makeBox('MAT-B2', 'Đài Móng Bè Hầm B2 (C45, t=2.2m)', 'pile', 1, '#475569', 0, 0, -6.5, 26, 20, 2.2, {
            spatial: 'IfcBuildingStorey (B2)', entity: 'IfcFooting.MAT',
            wbs: 'VNC-SUB-MAT-B2', uniclass: 'Ss_20_10_50', grade: 'C45 (Chống thấm B10)', vol: '1,144.0 m³'
        }));
        els.push(makeBox('DWALL-N', 'Tường Vây Diaphragm Wall B2–B1 (Panel Primary/Sec, t=800mm)', 'sub', 1, '#0F766E', 0, -10.4, -3.2, 26.8, 0.8, 8.8, {
            spatial: 'IfcBuildingStorey (B2-B1)', entity: 'IfcWall.RETAININGWALL',
            wbs: 'VNC-SUB-DWALL-01', uniclass: 'Ss_20_20_25', grade: 'C40 (Waterstop + Coupler Box)', vol: '188.6 m³'
        }));
        els.push(makeBox('DWALL-S', 'Tường Vây Mặt Sau (t=800mm)', 'sub', 1, '#0F766E', 0, 10.4, -3.2, 26.8, 0.8, 8.8, {
            spatial: 'IfcBuildingStorey (B2-B1)', entity: 'IfcWall.RETAININGWALL',
            wbs: 'VNC-SUB-DWALL-02', uniclass: 'Ss_20_20_25', grade: 'C40', vol: '188.6 m³'
        }));
        // Core Wall C50 -> C40 -> C35 (Phase 2)
        els.push(makeBox('CORE-LOW', 'Vách Lõi Cứng C50 (Tầng B2–L04, cắt theo tầng SSL)', 'sub', 2, '#0284C7', 0, 0, 1.8, 7.2, 6.4, 14.4, {
            spatial: 'IfcBuildingStorey (B2–L04)', entity: 'IfcWall.SHEAR',
            wbs: 'VNC-CORE-C50-L01', uniclass: 'Ss_25_11_16', grade: 'C50 (210 kg/m³ thép)', vol: '420.5 m³'
        }));
        els.push(makeBox('CORE-HIGH', 'Vách Lõi Cứng C40/C35 (Tầng L05–Mái)', 'sub', 4, '#0EA5E9', 0, 0, 16.0, 6.8, 6.0, 14.0, {
            spatial: 'IfcBuildingStorey (L05–L25)', entity: 'IfcWall.SHEAR',
            wbs: 'VNC-CORE-C40-L05', uniclass: 'Ss_25_11_16', grade: 'C40 → C35', vol: '385.0 m³'
        }));
        // Perimeter Columns (Phase 2 & 4)
        [-10, -3.5, 3.5, 10].forEach((cx, xi) => {
            [-7.5, 7.5].forEach((cy, yi) => {
                els.push(makeBox(`COL-${xi}${yi}`, `Cột Biên C50 (${cx < 0 ? 'Trục A' : 'Trục D'}-${yi + 1}) · Coupler D32`, 'sub', 2, '#6366F1', cx, cy, 1.8, 1.0, 1.0, 14.4, {
                    spatial: 'IfcBuildingStorey (B2–L04)', entity: 'IfcColumn.COLUMN',
                    wbs: `VNC-COL-C0${xi * 2 + yi + 1}`, uniclass: 'Ss_20_30_15', grade: 'C50 (Coupler so le 50%)', vol: '14.4 m³'
                }));
            });
        });
        // Transfer Girder L04 (Phase 3 — Highlighted in Amber/Red!)
        [-7.5, 7.5].forEach((ty, ti) => {
            els.push(makeBox(`TG-L04-${ti + 1}`, `Dầm Chuyển Transfer Girder L04 (1.6×2.6m · 48D36 + Cooling Pipe)`, 'bearing', 3, '#F59E0B', 0, ty, 9.2, 22.0, 1.6, 2.4, {
                spatial: 'IfcBuildingStorey (L04)', entity: 'IfcBeam.BEAM',
                wbs: `VNC-L04-TG0${ti + 1}`, uniclass: 'Ss_20_30_10', grade: 'C50 (285 kg/m³ · ΔT≤20°C)', vol: '84.5 m³'
            }));
        });
        // Typical PT Floor Slabs (Phase 4 & 5)
        [1.2, 5.2, 13.5, 17.5, 21.5].forEach((sz, idx) => {
            els.push(makeBox(`SLAB-L${idx + 1}`, `Sàn Phẳng Cáp DƯL PT Slab (Tầng ${idx < 2 ? 'Khối Đế' : 'Tháp ' + (idx * 5)})`, 'deck', idx < 2 ? 3 : 5, '#38BDF8', 0, 0, sz, 22.5, 16.5, 0.35, {
                spatial: `IfcBuildingStorey (L${idx + 1})`, entity: 'IfcSlab.FLOOR',
                wbs: `VNC-SLAB-PT-0${idx + 1}`, uniclass: 'Ss_30_12_30', grade: 'C35 (Live End ≥ 1.2m)', vol: '112.0 m³'
            }));
        });
        return els;
    }

    function loadPreset(presetKey) {
        state.preset = presetKey;
        state.mode = '3d';
        state.selectedId = null;
        state.phase4D = 5;
        stop4DPlay();
        if (presetKey === 'ho_voi') {
            state.elements = buildHoVoiModel();
            state.zoom = 1.05; state.yaw = -0.62; state.pitch = 0.42; state.panX = 0; state.panY = 20;
        } else if (presetKey === 'cantilever') {
            state.elements = buildCantileverModel();
            state.zoom = 1.05; state.yaw = -0.55; state.pitch = 0.32; state.panX = 0; state.panY = 55;
        } else {
            state.elements = buildTowerModel();
            state.zoom = 1.05; state.yaw = -0.70; state.pitch = 0.38; state.panX = 0; state.panY = 65;
        }
        syncViewerControls();
        render3D();
    }

    // --- Pure JS 3D Projection + Directional Lighting + Painter's Algorithm ---
    function shadeColor(hex, factor) {
        const c = hex.replace('#', '');
        const r = Math.min(255, Math.max(0, Math.round(parseInt(c.slice(0, 2), 16) * factor)));
        const g = Math.min(255, Math.max(0, Math.round(parseInt(c.slice(2, 4), 16) * factor)));
        const b = Math.min(255, Math.max(0, Math.round(parseInt(c.slice(4, 6), 16) * factor)));
        return `rgb(${r},${g},${b})`;
    }

    function projectPoint(p, w, h) {
        const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
        const cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);
        // Rotate around Z (yaw)
        const x1 = p[0] * cy - p[1] * sy;
        const y1 = p[0] * sy + p[1] * cy;
        const z1 = p[2];
        // Rotate around X (pitch)
        const y2 = y1 * cp - z1 * sp;
        const z2 = y1 * sp + z1 * cp;
        const camDist = 92;
        const persp = camDist / Math.max(12, camDist - y2);
        const scale = Math.min(w, h) * 0.0175 * state.zoom * persp;
        return {
            sx: w / 2 + state.panX + x1 * scale,
            sy: h / 2 + state.panY - z2 * scale,
            depth: y2
        };
    }

    function render3D() {
        const canvas = document.getElementById('bim3d-canvas');
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(320, Math.round(rect.width));
        const h = Math.max(260, Math.round(rect.height));
        if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
            canvas.width = w * dpr;
            canvas.height = h * dpr;
        }
        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Engineering blueprint gradient background
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#0F172A');
        bg.addColorStop(1, '#1E293B');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Subtle grid
        ctx.strokeStyle = 'rgba(148,163,184,0.08)';
        ctx.lineWidth = 1;
        for (let gx = 0; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
        for (let gy = 0; gy < h; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

        if (state.mode === 'dxf' && state.dxfEntities) {
            renderDXFOverlay(ctx, w, h);
            return;
        }

        // Light vector (normalized)
        const light = [0.45, -0.55, 0.70];
        const polys = [];

        state.elements.forEach(el => {
            if (!state.visibleCats[el.cat]) return;
            if (el.phase > state.phase4D) return;
            const proj = el.verts.map(v => projectPoint(v, w, h));
            const isSel = state.selectedId === el.id;
            const isHov = state.hoveredId === el.id;
            const isGeo = el.cat === 'geo';
            const isPT = el.cat === 'bearing' && el.id.startsWith('PT-');

            el.faces.forEach(f => {
                const pts = f.idx.map(i => proj[i]);
                // Backface cull in 2D screen space (signed area)
                const area = (pts[1].sx - pts[0].sx) * (pts[2].sy - pts[0].sy) - (pts[2].sx - pts[0].sx) * (pts[1].sy - pts[0].sy);
                if (!state.xray && !isGeo && area > 0) return;

                const avgDepth = (pts[0].depth + pts[1].depth + pts[2].depth + pts[3].depth) / 4;
                const dot = Math.max(0, f.n[0] * light[0] + f.n[1] * light[1] + f.n[2] * light[2]);
                const shade = 0.58 + 0.52 * dot;
                let alpha = isGeo ? 0.32 : (state.xray ? (isPT || isSel ? 0.96 : 0.24) : 0.96);
                if (isSel) alpha = 0.98;

                polys.push({
                    el, pts, avgDepth,
                    fill: isSel ? shadeColor('#FBBF24', shade) : (isHov ? shadeColor('#38BDF8', shade) : shadeColor(el.color, shade)),
                    stroke: isSel ? '#FEF08A' : (state.xray ? 'rgba(226,232,240,0.45)' : 'rgba(15,23,42,0.5)'),
                    lineWidth: isSel ? 2.0 : 0.85,
                    alpha
                });
            });
        });

        // Painter's sort: back-to-front (smaller depth drawn first)
        polys.sort((a, b) => a.avgDepth - b.avgDepth);
        state.screenPolys = polys;

        polys.forEach(p => {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.moveTo(p.pts[0].sx, p.pts[0].sy);
            ctx.lineTo(p.pts[1].sx, p.pts[1].sy);
            ctx.lineTo(p.pts[2].sx, p.pts[2].sy);
            ctx.lineTo(p.pts[3].sx, p.pts[3].sy);
            ctx.closePath();
            ctx.fillStyle = p.fill;
            ctx.fill();
            ctx.strokeStyle = p.stroke;
            ctx.lineWidth = p.lineWidth;
            ctx.stroke();
            ctx.restore();
        });

        // Coordinate Triad (bottom-left)
        const ox = 46, oy = h - 42;
        const axes = [
            { v: [10, 0, 0], col: '#F87171', lbl: 'E(+X)' },
            { v: [0, 10, 0], col: '#34D399', lbl: 'N(+Y)' },
            { v: [0, 0, 10], col: '#60A5FA', lbl: 'Z' }
        ];
        const oProj = projectPoint([0, 0, 0], w, h);
        axes.forEach(a => {
            const pA = projectPoint(a.v, w, h);
            const dx = (pA.sx - oProj.sx) * 0.28, dy = (pA.sy - oProj.sy) * 0.28;
            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + dx, oy + dy);
            ctx.strokeStyle = a.col; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = a.col; ctx.font = 'bold 10px monospace';
            ctx.fillText(a.lbl, ox + dx + 3, oy + dy + 3);
        });

        // HUD Overlay
        const phaseNames = ['', 'Phase 1: Cọc khoan nhồi & Địa tầng', 'Phase 2: Bệ, Thân Mố/Trụ & Lõi cứng', 'Phase 3: Đá kê gối, Đốt K0 / Dầm chuyển', 'Phase 4: Lao lắp Dầm I33 / Đúc hẫng & PT', 'Phase 5: Đổ Bản mặt cầu, Lan can & Hoàn thiện'];
        ctx.fillStyle = 'rgba(15,23,42,0.78)';
        ctx.fillRect(12, 12, Math.min(w - 24, 345), 28);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '600 11px Inter, sans-serif';
        ctx.fillText(`4D: ${phaseNames[state.phase4D]} · ${state.xray ? 'X-Ray ON' : 'Solid'}`, 20, 30);
    }

    // --- Real AutoCAD R12 DXF Parser & Renderer ---
    function parseDXF(text) {
        const lines = text.split(/\r?\n/).map(s => s.trim());
        const ents = [];
        let i = 0;
        while (i < lines.length - 1) {
            if (lines[i] === '0' && (lines[i + 1] === 'LINE' || lines[i + 1] === 'CIRCLE' || lines[i + 1] === 'ARC')) {
                const type = lines[i + 1];
                const e = { type, layer: '0', x1: 0, y1: 0, x2: 0, y2: 0, r: 0, a1: 0, a2: 360 };
                i += 2;
                while (i < lines.length - 1 && lines[i] !== '0') {
                    const code = lines[i], val = lines[i + 1];
                    if (code === '8') e.layer = val;
                    else if (code === '10') e.x1 = parseFloat(val) || 0;
                    else if (code === '20') e.y1 = parseFloat(val) || 0;
                    else if (code === '11') e.x2 = parseFloat(val) || 0;
                    else if (code === '21') e.y2 = parseFloat(val) || 0;
                    else if (code === '40') e.r = parseFloat(val) || 0;
                    else if (code === '50') e.a1 = parseFloat(val) || 0;
                    else if (code === '51') e.a2 = parseFloat(val) || 360;
                    i += 2;
                }
                ents.push(e);
            } else { i++; }
        }
        return ents;
    }

    function renderDXFOverlay(ctx, w, h) {
        const ents = state.dxfEntities || [];
        if (!ents.length) return;
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        const addB = (x, y) => { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; };
        ents.forEach(e => {
            if (e.type === 'LINE') { addB(e.x1, e.y1); addB(e.x2, e.y2); }
            else { addB(e.x1 - e.r, e.y1 - e.r); addB(e.x1 + e.r, e.y1 + e.r); }
        });
        const spanX = Math.max(1, maxX - minX), spanY = Math.max(1, maxY - minY);
        const pad = 55;
        const s = Math.min((w - pad * 2) / spanX, (h - pad * 2) / spanY) * state.zoom;
        const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
        const tx = x => w / 2 + state.panX + (x - cx) * s;
        const ty = y => h / 2 + state.panY - (y - cy) * s;

        const layerColors = { REBAR: '#F87171', PT_DUCT: '#FB7185', PILES: '#FBBF24', I33: '#34D399', OUTER: '#34D399', VOID: '#F87171', ALIGN: '#38BDF8', CURVE: '#38BDF8', CL: '#94A3B8', CONCRETE: '#2DD4BF', DECK: '#38BDF8', GIRDERS: '#818CF8' };
        ents.forEach(e => {
            ctx.strokeStyle = layerColors[e.layer] || '#38BDF8';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            if (e.type === 'LINE') {
                ctx.moveTo(tx(e.x1), ty(e.y1));
                ctx.lineTo(tx(e.x2), ty(e.y2));
            } else if (e.type === 'CIRCLE') {
                ctx.arc(tx(e.x1), ty(e.y1), Math.max(1.5, e.r * s), 0, Math.PI * 2);
            } else if (e.type === 'ARC') {
                ctx.arc(tx(e.x1), ty(e.y1), Math.max(1.5, e.r * s), -e.a2 * Math.PI / 180, -e.a1 * Math.PI / 180);
            }
            ctx.stroke();
        });
        ctx.fillStyle = 'rgba(15,23,42,0.85)';
        ctx.fillRect(12, 12, Math.min(w - 24, 420), 28);
        ctx.fillStyle = '#34D399';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`DXF VECTOR VIEWER: ${state.dxfTitle} (${ents.length} entities)`, 20, 30);
    }

    // --- Real Client-Side IFC STEP (.ifc) QA/QC & IDS 1.0 Auditor ---
    function auditIFCStepFile(filename, text) {
        const schemaMatch = text.match(/FILE_SCHEMA\s*\(\s*\(\s*'([^']+)'/i);
        const schema = schemaMatch ? schemaMatch[1] : 'UNKNOWN';
        const counts = {};
        const regex = /=\s*(IFC[A-Z0-9_]+)\s*\(/gi;
        let m, totalEnt = 0;
        while ((m = regex.exec(text)) !== null) {
            const name = m[1].toUpperCase();
            counts[name] = (counts[name] || 0) + 1;
            totalEnt++;
        }
        const proxies = counts['IFCBUILDINGELEMENTPROXY'] || 0;
        const hasCRS = !!(counts['IFCPROJECTEDCRS'] || counts['IFCMAPCONVERSION']);
        const hasBridge = !!(counts['IFCBRIDGE'] || counts['IFCBRIDGEPART']);
        const hasPsets = (counts['IFCPROPERTYSET'] || 0) > 0;
        const hasWBS = /HTC_WBS_PourSeq|WBS_Pour/i.test(text);
        const hasUniclass = /HTC_Uniclass_Ss|Ss_[0-9]{2}_[0-9]{2}/i.test(text);

        let score = 40;
        if (/IFC4X3/i.test(schema)) score += 15; else if (/IFC4/i.test(schema)) score += 8;
        if (proxies === 0 && totalEnt > 0) score += 15;
        if (hasCRS) score += 10;
        if (hasPsets) score += 10;
        if (hasWBS || hasUniclass) score += 10;

        const topEntities = Object.entries(counts)
            .filter(([k]) => /BRIDGE|PILE|FOOTING|COLUMN|BEAM|WALL|SLAB|BEARING|RAILING|PROXY|PROPERTYSET|CRS|ALIGNMENT/i.test(k))
            .sort((a, b) => b[1] - a[1]).slice(0, 12);

        return { filename, schema, totalEnt, proxies, hasCRS, hasBridge, hasPsets, hasWBS, hasUniclass, score: Math.min(100, score), topEntities };
    }

    function pointInPoly(px, py, pts) {
        let inside = false;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
            const xi = pts[i].sx, yi = pts[i].sy, xj = pts[j].sx, yj = pts[j].sy;
            if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi + 1e-9) + xi)) inside = !inside;
        }
        return inside;
    }

    function pickElementAt(mx, my) {
        for (let i = state.screenPolys.length - 1; i >= 0; i--) {
            if (pointInPoly(mx, my, state.screenPolys[i].pts)) return state.screenPolys[i].el;
        }
        return null;
    }

    function updateInspectorPanel() {
        const box = document.getElementById('bim3d-inspector');
        if (!box) return;
        if (state.ifcAuditResult) {
            const r = state.ifcAuditResult;
            const col = r.score >= 85 ? 'text-emerald-600' : (r.score >= 65 ? 'text-amber-600' : 'text-rose-600');
            box.innerHTML = `
                <div class="space-y-2.5 text-xs">
                    <div class="flex items-center justify-between"><span class="font-extrabold text-slate-900">Báo cáo Kiểm định .IFC (IDS 1.0)</span><span class="font-mono font-extrabold text-base ${col}">${r.score}/100</span></div>
                    <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 font-mono text-[11px]">
                        <div>File: <strong>${r.filename}</strong></div>
                        <div>Schema: <strong class="text-indigo-700">${r.schema}</strong></div>
                        <div>Tổng thực thể STEP: <strong>${r.totalEnt}</strong></div>
                        <div>IfcBuildingElementProxy: <strong class="${r.proxies === 0 ? 'text-emerald-600' : 'text-rose-600'}">${r.proxies} ${r.proxies === 0 ? '✔ Đạt' : '✘ Cần ánh xạ lại'}</strong></div>
                        <div>IfcProjectedCRS (VN-2000): <strong>${r.hasCRS ? '✔ Có' : '⚠ Thiếu'}</strong></div>
                        <div>PropertySets / WBS: <strong>${r.hasPsets ? '✔ Có Pset' : '⚠ Thiếu'} · ${r.hasWBS ? '✔ Có WBS' : 'Chưa thấy WBS'}</strong></div>
                    </div>
                    <div class="font-bold text-slate-700">Top Thực thể BIM phát hiện:</div>
                    <div class="space-y-1 max-h-40 overflow-y-auto">
                        ${r.topEntities.map(([k, v]) => `<div class="flex justify-between px-2 py-1 rounded bg-white border border-slate-200 font-mono text-[11px]"><span>${k}</span><span class="font-bold text-indigo-700">${v}</span></div>`).join('') || '<div class="text-slate-400 italic">Không tìm thấy thực thể cầu/nhà chuẩn.</div>'}
                    </div>
                </div>`;
            return;
        }
        const el = state.elements.find(e => e.id === state.selectedId);
        if (!el) {
            box.innerHTML = `<div class="text-xs text-slate-500 space-y-2">
                <div class="font-extrabold text-slate-800"><i class="fa-solid fa-hand-pointer text-indigo-600 mr-1"></i> Bấm chọn 1 cấu kiện 3D bất kỳ</div>
                <p class="leading-relaxed">Kéo chuột để xoay 360°, cuộn để thu phóng, bật <strong>X-Ray</strong> để nhìn xuyên bê tông soi <strong>Ống gen cáp PT</strong>, hoặc kéo thanh <strong>Tiến độ 4D</strong> để xem trình tự thi công.</p>
                <div class="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-semibold">
                    Đang hiển thị: <strong>${state.elements.filter(e => state.visibleCats[e.cat] && e.phase <= state.phase4D).length}</strong> cấu kiện BIM
                </div>
            </div>`;
            return;
        }
        box.innerHTML = `
            <div class="space-y-2.5 text-xs">
                <div class="flex items-center justify-between gap-2">
                    <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono font-bold text-[10px]">${el.id}</span>
                    <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Phase 4D: #${el.phase}</span>
                </div>
                <div class="font-extrabold text-slate-900 text-sm leading-snug">${el.name}</div>
                <div class="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden text-[11px]">
                    <div class="p-2 flex justify-between gap-2"><span class="text-slate-500">Spatial Container</span><span class="font-mono font-bold text-indigo-700 text-right">${el.props.spatial}</span></div>
                    <div class="p-2 flex justify-between gap-2"><span class="text-slate-500">IFC 4.3 Entity</span><span class="font-mono font-bold text-teal-700 text-right">${el.props.entity}</span></div>
                    <div class="p-2 flex justify-between gap-2"><span class="text-slate-500">HTC_WBS_PourSeq</span><span class="font-mono font-bold text-slate-800 text-right">${el.props.wbs}</span></div>
                    <div class="p-2 flex justify-between gap-2"><span class="text-slate-500">HTC_Uniclass_Ss</span><span class="font-mono font-bold text-purple-700 text-right">${el.props.uniclass}</span></div>
                    <div class="p-2 flex justify-between gap-2"><span class="text-slate-500">HTC_Concrete_Grade</span><span class="font-bold text-slate-800 text-right">${el.props.grade}</span></div>
                    <div class="p-2 flex justify-between gap-2"><span class="text-slate-500">Khối lượng BOQ</span><span class="font-mono font-extrabold text-emerald-700 text-right">${el.props.vol}</span></div>
                </div>
            </div>`;
    }

    function syncViewerControls() {
        document.querySelectorAll('.bim3d-preset-btn').forEach(b => {
            const active = b.dataset.preset === state.preset && state.mode === '3d';
            b.className = `bim3d-preset-btn px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${active ? 'bg-indigo-600 text-white shadow-xs' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'}`;
        });
        const xrBtn = document.getElementById('bim3d-xray-btn');
        if (xrBtn) xrBtn.className = `px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${state.xray ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'}`;
        const sl = document.getElementById('bim3d-phase-slider');
        if (sl) sl.value = state.phase4D;
        const pl = document.getElementById('bim3d-phase-label');
        if (pl) pl.textContent = `Phase ${state.phase4D}/5`;
        updateInspectorPanel();
    }

    function stop4DPlay() {
        state.playing4D = false;
        if (state.playTimer) { clearInterval(state.playTimer); state.playTimer = null; }
        const btn = document.getElementById('bim3d-play4d-btn');
        if (btn) btn.innerHTML = '<i class="fa-solid fa-play"></i> Chạy 4D';
    }

    function bindCanvasEvents() {
        const canvas = document.getElementById('bim3d-canvas');
        if (!canvas || canvas.dataset.bound) return;
        canvas.dataset.bound = '1';

        canvas.addEventListener('mousedown', e => {
            state.dragging = true; state.dragMoved = false;
            state.lastX = e.clientX; state.lastY = e.clientY;
        });
        window.addEventListener('mousemove', e => {
            if (!state.open) return;
            if (state.dragging) {
                const dx = e.clientX - state.lastX, dy = e.clientY - state.lastY;
                if (Math.abs(dx) + Math.abs(dy) > 3) state.dragMoved = true;
                state.lastX = e.clientX; state.lastY = e.clientY;
                if (state.mode === 'dxf' || e.shiftKey) {
                    state.panX += dx; state.panY += dy;
                } else {
                    state.yaw += dx * 0.01;
                    state.pitch = Math.max(-1.2, Math.min(1.45, state.pitch + dy * 0.01));
                }
                render3D();
            }
        });
        window.addEventListener('mouseup', e => {
            if (!state.dragging) return;
            state.dragging = false;
            if (!state.dragMoved && state.mode === '3d') {
                const rect = canvas.getBoundingClientRect();
                const hit = pickElementAt(e.clientX - rect.left, e.clientY - rect.top);
                state.selectedId = hit ? hit.id : null;
                state.ifcAuditResult = null;
                updateInspectorPanel();
                render3D();
            }
        });
        canvas.addEventListener('wheel', e => {
            e.preventDefault();
            state.zoom = Math.max(0.45, Math.min(3.5, state.zoom * (e.deltaY < 0 ? 1.12 : 0.89)));
            render3D();
        }, { passive: false });
        // Touch support for mobile
        canvas.addEventListener('touchstart', e => {
            if (e.touches.length === 1) {
                state.dragging = true; state.dragMoved = false;
                state.lastX = e.touches[0].clientX; state.lastY = e.touches[0].clientY;
            }
        }, { passive: true });
        canvas.addEventListener('touchmove', e => {
            if (state.dragging && e.touches.length === 1) {
                const dx = e.touches[0].clientX - state.lastX, dy = e.touches[0].clientY - state.lastY;
                state.dragMoved = true;
                state.lastX = e.touches[0].clientX; state.lastY = e.touches[0].clientY;
                state.yaw += dx * 0.012;
                state.pitch = Math.max(-1.2, Math.min(1.45, state.pitch + dy * 0.012));
                render3D();
            }
        }, { passive: true });
        canvas.addEventListener('touchend', () => { state.dragging = false; });
        window.addEventListener('resize', () => { if (state.open) render3D(); });
    }

    // --- Public Global API ---
    window.open3DBimViewer = function (presetKey = 'ho_voi') {
        const modal = document.getElementById('bim3d-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        state.open = true;
        state.ifcAuditResult = null;
        bindCanvasEvents();
        loadPreset(presetKey);
    };
    window.close3DBimViewer = function () {
        stop4DPlay();
        state.open = false;
        const modal = document.getElementById('bim3d-modal');
        if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); }
    };
    window.switch3DBimPreset = function (presetKey) {
        state.ifcAuditResult = null;
        loadPreset(presetKey);
    };
    window.set3DCameraView = function (view) {
        if (view === 'iso') { state.yaw = -0.62; state.pitch = 0.42; state.zoom = 1.05; }
        else if (view === 'top') { state.yaw = 0; state.pitch = 1.45; state.zoom = 1.0; }
        else if (view === 'front') { state.yaw = 0; state.pitch = 0.05; state.zoom = 1.1; }
        else if (view === 'side') { state.yaw = Math.PI / 2; state.pitch = 0.08; state.zoom = 1.15; }
        state.panX = 0;
        render3D();
    };
    window.toggle3DXRay = function () {
        state.xray = !state.xray;
        syncViewerControls();
        render3D();
    };
    window.set3DPhase4D = function (val) {
        state.phase4D = parseInt(val, 10) || 5;
        syncViewerControls();
        render3D();
    };
    window.toggle3DPlay4D = function () {
        if (state.playing4D) { stop4DPlay(); return; }
        state.playing4D = true;
        state.phase4D = 1;
        syncViewerControls();
        render3D();
        const btn = document.getElementById('bim3d-play4d-btn');
        if (btn) btn.innerHTML = '<i class="fa-solid fa-stop"></i> Dừng 4D';
        state.playTimer = setInterval(() => {
            state.phase4D = state.phase4D >= 5 ? 1 : state.phase4D + 1;
            syncViewerControls();
            render3D();
        }, 1250);
    };
    window.toggle3DCatFilter = function (cat, checked) {
        state.visibleCats[cat] = checked;
        updateInspectorPanel();
        render3D();
    };
    window.previewCourseDXFIn3D = function (courseId, lessonId) {
        if (typeof COURSES === 'undefined') return;
        const c = COURSES.find(x => x.id === courseId);
        const l = c && c.modules.flatMap(m => m.lessons).find(x => x.id === lessonId);
        const inp = l && (l.inputs || []).find(i => (i.name || '').endsWith('.dxf'));
        if (!inp) return;
        state.mode = 'dxf';
        state.dxfTitle = inp.name;
        state.dxfEntities = parseDXF(inp.content || '');
        state.zoom = 1.0; state.panX = 0; state.panY = 0;
        state.ifcAuditResult = null;
        syncViewerControls();
        render3D();
    };
    window.handle3DFileUpload = function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
            const txt = ev.target.result || '';
            if (file.name.toLowerCase().endsWith('.dxf')) {
                state.mode = 'dxf';
                state.dxfTitle = file.name;
                state.dxfEntities = parseDXF(txt);
                state.zoom = 1.0; state.panX = 0; state.panY = 0;
                state.ifcAuditResult = null;
                syncViewerControls();
                render3D();
            } else {
                state.ifcAuditResult = auditIFCStepFile(file.name, txt);
                updateInspectorPanel();
            }
        };
        reader.readAsText(file, 'UTF-8');
        e.target.value = '';
    };
    window.runSampleIFC43AuditIn3D = function () {
        const sampleIfc = `ISO-10303-21;\nHEADER;\nFILE_SCHEMA(('IFC4X3_ADD2'));\nENDSEC;\nDATA;\n#1=IFCPROJECT('01',$,'Cau_Ho_Voi_v3',$,$,$,$,$,#2);\n#10=IFCPROJECTEDCRS('EPSG:3405','VN-2000 UTM Zone 48N',$,$,$,$,$);\n#20=IFCBRIDGE('02',$,'Cau_Ho_Voi_1x33m',$,$,$,$,$,.GIRDER.);\n#21=IFCBRIDGEPART('03',$,'Mo_M1',$,$,$,$,$,.ABUTMENT.);\n#22=IFCBRIDGEPART('04',$,'KetCauPhanTren_SP01',$,$,$,$,$,.SUPERSTRUCTURE.);\n#30=IFCPILE('p1',$,'M1-P01',$,$,$,$,$,.BORED.);\n#31=IFCPILE('p2',$,'M1-P02',$,$,$,$,$,.BORED.);\n#32=IFCFOOTING('f1',$,'M1-FOOT',$,$,$,$,$,.PILE_CAP.);\n#33=IFCWALL('w1',$,'M1-STEM',$,$,$,$,$,.RETAININGWALL.);\n#34=IFCBEAM('g1',$,'SP01-G01',$,$,$,$,$,.GIRDER_SEGMENT.);\n#35=IFCSLAB('s1',$,'SP01-DECK',$,$,$,$,$,.BRIDGEDECK.);\n#36=IFCBEARING('b1',$,'M1-BRG01',$,$,$,$,$,.ELASTOMERIC.);\n#40=IFCPROPERTYSET('ps1',$,'Pset_InfraBIM_BridgeCommon',$,(#41,#42));\n#41=IFCPROPERTYSINGLEVALUE('HTC_WBS_PourSeq',$,IFCTEXT('BR01-M1-PILE-01'),$);\n#42=IFCPROPERTYSINGLEVALUE('HTC_Uniclass_Ss',$,IFCTEXT('Ss_20_10_60'),$);\nENDSEC;\nEND-ISO-10303-21;`;
        state.ifcAuditResult = auditIFCStepFile('HTC-BCM-BR01-ZZ-M3-S-0001_IFC43.ifc', sampleIfc);
        updateInspectorPanel();
    };
})();
