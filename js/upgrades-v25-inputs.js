// InfraBIM Pro Academy v2.5 — 16 Distinct AutoCAD R12 DXF Geometry Files,
// 6 Valid Dynamo 2.x/3.x .dyn Schemas, & Rich Realistic Bridge/Building INPUT Datasets (Step 3)
(function applyV25InputUpgrades() {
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

    function upsertInput(lesson, matchNameOrFn, newObj) {
        if (!lesson) return;
        lesson.inputs = lesson.inputs || [];
        const idx = lesson.inputs.findIndex(inp =>
            typeof matchNameOrFn === 'function' ? matchNameOrFn(inp) : inp.name === matchNameOrFn
        );
        if (idx >= 0) {
            lesson.inputs[idx] = Object.assign({}, lesson.inputs[idx], newObj);
        } else {
            lesson.inputs.unshift(newObj);
        }
    }

    // =========================================================================
    // 1. REAL AUTOCAD R12 DXF GENERATOR (Distinct Engineering Geometry per Lesson)
    // =========================================================================
    function buildRealDXF(title, layers, entities) {
        const out = [
            '0', 'SECTION', '2', 'HEADER',
            '9', '$ACADVER', '1', 'AC1009',
            '9', '$INSUNITS', '70', '4', // Millimeters
            '0', 'ENDSEC',
            '0', 'SECTION', '2', 'TABLES',
            '0', 'TABLE', '2', 'LAYER', '70', String(layers.length)
        ];
        layers.forEach(([name, color]) => {
            out.push('0', 'LAYER', '2', name, '70', '0', '62', String(color), '6', 'CONTINUOUS');
        });
        out.push('0', 'ENDTAB', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES');

        const addLine = (layer, x1, y1, x2, y2, z1 = 0, z2 = 0) => {
            out.push('0', 'LINE', '8', layer,
                '10', x1.toFixed(3), '20', y1.toFixed(3), '30', z1.toFixed(3),
                '11', x2.toFixed(3), '21', y2.toFixed(3), '31', z2.toFixed(3));
        };
        const addCircle = (layer, cx, cy, r, cz = 0) => {
            out.push('0', 'CIRCLE', '8', layer,
                '10', cx.toFixed(3), '20', cy.toFixed(3), '30', cz.toFixed(3),
                '40', r.toFixed(3));
        };
        const addArc = (layer, cx, cy, r, a1, a2) => {
            out.push('0', 'ARC', '8', layer,
                '10', cx.toFixed(3), '20', cy.toFixed(3), '30', '0.000',
                '40', r.toFixed(3), '50', a1.toFixed(2), '51', a2.toFixed(2));
        };
        const addPoly = (layer, pts, closed = true) => {
            for (let i = 0; i < pts.length - 1; i++) {
                addLine(layer, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
            }
            if (closed && pts.length > 2) {
                addLine(layer, pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]);
            }
        };
        const addText = (layer, x, y, h, txt) => {
            out.push('0', 'TEXT', '8', layer,
                '10', x.toFixed(3), '20', y.toFixed(3), '30', '0.000',
                '40', h.toFixed(2), '1', txt);
        };

        addText('ANNO', 0, -2500, 350, `INFRABIM PRO ACADEMY v2.5 - ${title}`);
        entities({ addLine, addCircle, addArc, addPoly, addText });
        out.push('0', 'ENDSEC', '0', 'EOF', '');
        return out.join('\n');
    }

    const DXF_BUILDERS = {
        // K1 pyRevit (7 distinct DXFs)
        'pyrevit:1.1': () => buildRealDXF('VN2000_CAU_HO_VOI_BASE',
            [['ALIGN', 1], ['ABUT', 3], ['SURVEY', 5], ['ANNO', 7]],
            ({ addLine, addCircle, addPoly, addText }) => {
                // Bridge alignment 33,000mm & Abutments M1/M2 footprints
                addLine('ALIGN', 0, 0, 33000, 0);
                addLine('ALIGN', 0, 12500, 33000, 12500);
                addLine('ALIGN', 0, -12500, 33000, -12500);
                addPoly('ABUT', [[-2800, -12500], [1200, -12500], [1200, 12500], [-2800, 12500]]);
                addPoly('ABUT', [[31800, -12500], [35800, -12500], [35800, 12500], [31800, 12500]]);
                // Survey Point marker + True North arrow
                addCircle('SURVEY', 0, 0, 800);
                addLine('SURVEY', -1200, 0, 1200, 0);
                addLine('SURVEY', 0, -1200, 0, 1200);
                addLine('SURVEY', -5000, 6000, -5000, 11000);
                addText('ANNO', 200, 1000, 400, 'SURVEY_PT M1: E=605910.000 N=1223534.000');
                addText('ANNO', 33200, 1000, 400, 'M2: L=33.0m B=25.0m');
            }),
        'pyrevit:1.2': () => buildRealDXF('28_PILES_D1000_CAU_HO_VOI',
            [['PILES', 2], ['CAP', 3], ['GRID', 8], ['ANNO', 7]],
            ({ addLine, addCircle, addPoly, addText }) => {
                // 28 bored piles D1000 (14 M1 + 14 M2: 2 rows x 7 piles @ 3.6m transverse, 3.0m longitudinal)
                const xs = [-1500, 1500, 31500, 34500];
                const ys = [-10800, -7200, -3600, 0, 3600, 7200, 10800];
                addPoly('CAP', [[-3000, -12500], [3000, -12500], [3000, 12500], [-3000, 12500]]);
                addPoly('CAP', [[30000, -12500], [36000, -12500], [36000, 12500], [30000, 12500]]);
                xs.forEach((x, xi) => ys.forEach((y, yi) => {
                    addCircle('PILES', x, y, 500);
                    addText('ANNO', x + 550, y - 150, 220, `${xi < 2 ? 'M1' : 'M2'}-P${(xi % 2) * 7 + yi + 1}`);
                }));
                addLine('GRID', -4000, 0, 37000, 0);
            }),
        'pyrevit:1.3': () => buildRealDXF('CURVED_ALIGNMENT_TANGENT_NORMAL',
            [['CURVE', 1], ['TANGENT', 3], ['NORMAL', 5], ['ANNO', 7]],
            ({ addLine, addArc, addCircle, addText }) => {
                // Circular curve R = 150,000mm from 60 deg to 120 deg with local Frenet T/N vectors
                const R = 150000;
                addArc('CURVE', 0, -R, R, 60, 120);
                for (let deg = 65; deg <= 115; deg += 10) {
                    const rad = deg * Math.PI / 180;
                    const px = R * Math.cos(rad), py = -R + R * Math.sin(rad);
                    const tx = -Math.sin(rad) * 4000, ty = Math.cos(rad) * 4000;
                    const nx = Math.cos(rad) * 4000, ny = Math.sin(rad) * 4000;
                    addCircle('CURVE', px, py, 350);
                    addLine('TANGENT', px, py, px + tx, py + ty);
                    addLine('NORMAL', px - nx, py - ny, px + nx, py + ny);
                    addText('ANNO', px + 400, py + 400, 300, `STA_${deg}DEG`);
                }
            }),
        'pyrevit:1.4': () => buildRealDXF('CURVED_VIADUCT_PIERS_BEARINGS',
            [['ALIGN', 1], ['PIER', 4], ['BEARING', 2], ['ANNO', 7]],
            ({ addLine, addArc, addCircle, addText }) => {
                const R = 200000;
                addArc('ALIGN', 0, -R, R, 72, 108);
                [76, 84, 92, 100, 106].forEach((deg, idx) => {
                    const rad = deg * Math.PI / 180;
                    const px = R * Math.cos(rad), py = -R + R * Math.sin(rad);
                    const nx = Math.cos(rad), ny = Math.sin(rad);
                    addLine('PIER', px - nx * 7000, py - ny * 7000, px + nx * 7000, py + ny * 7000);
                    [-4500, -1500, 1500, 4500].forEach(off => {
                        addCircle('BEARING', px + nx * off, py + ny * off, 300);
                    });
                    addText('ANNO', px + nx * 7500, py + ny * 7500, 350, `PIER_T${idx + 1}`);
                });
            }),
        'pyrevit:1.5': () => buildRealDXF('BOX_GIRDER_CROSS_SECTION',
            [['OUTER', 3], ['VOID', 1], ['CL', 8], ['ANNO', 7]],
            ({ addLine, addPoly, addText }) => {
                // Single-cell PSC box girder B=12,500mm, H=3,200mm
                addPoly('OUTER', [
                    [-6250, 0], [6250, 0], [6250, -250], [3400, -550],
                    [2900, -3200], [-2900, -3200], [-3400, -550], [-6250, -250]
                ]);
                // Inner hollow cell void with haunches
                addPoly('VOID', [
                    [-2600, -300], [2600, -300], [2900, -600],
                    [2450, -2550], [2150, -2850], [-2150, -2850], [-2450, -2550], [-2900, -600]
                ]);
                addLine('CL', 0, 500, 0, -3800);
                addText('ANNO', -5800, 450, 300, 'BOX GIRDER B=12.5m H=3.2m (ADAPTIVE PROFILE)');
            }),
        'pyrevit:1.6': () => buildRealDXF('TAPERED_PIER_PT_DUCTS_FREEFORM',
            [['CONCRETE', 3], ['PT_DUCT', 1], ['REBAR', 5], ['ANNO', 7]],
            ({ addLine, addPoly, addCircle, addText }) => {
                // Hammerhead pier cap elevation with parabolic PT ducts & variable stirrup zone
                addPoly('CONCRETE', [
                    [-7200, 2200], [7200, 2200], [7200, 1200], [1800, 0],
                    [1600, -5000], [-1600, -5000], [-1800, 0], [-7200, 1200]
                ]);
                for (let x = -6500; x < 6500; x += 650) {
                    const y1 = 1950 - 0.000018 * x * x;
                    const y2 = 1950 - 0.000018 * (x + 650) * (x + 650);
                    addLine('PT_DUCT', x, y1, x + 650, y2);
                    addLine('PT_DUCT', x, y1 - 280, x + 650, y2 - 280);
                }
                for (let x = -6800; x <= 6800; x += 400) {
                    const bot = Math.abs(x) <= 1800 ? 80 : 1200 - (1200 * (7200 - Math.abs(x)) / 5400);
                    addLine('REBAR', x, bot + 75, x, 2125);
                }
                addCircle('PT_DUCT', -7200, 1200, 180);
                addCircle('PT_DUCT', 7200, 1200, 180);
                addText('ANNO', -6800, 2450, 280, 'PIER CAP PT DUCTS + FREE-FORM VARYING STIRRUPS');
            }),
        'pyrevit:1.7': () => buildRealDXF('SKEW_28DEG_PIER_VIEWSECTION',
            [['PIER', 3], ['SEC_BOX', 1], ['AXIS', 5], ['ANNO', 7]],
            ({ addLine, addPoly, addText }) => {
                const a = 28 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
                const rot = (x, y) => [x * c - y * s, x * s + y * c];
                // Rotated Pier Cap 14m x 2.4m at 28 deg skew
                addPoly('PIER', [rot(-7000, -1200), rot(7000, -1200), rot(7000, 1200), rot(-7000, 1200)]);
                // Aligned ViewSection BoundingBoxXYZ crop box
                addPoly('SEC_BOX', [rot(-8500, -3500), rot(8500, -3500), rot(8500, 0), rot(-8500, 0)]);
                // Local BasisX & -BasisZ arrows
                const o = rot(0, 0), bx = rot(5000, 0), bz = rot(0, -3000);
                addLine('AXIS', o[0], o[1], bx[0], bx[1]);
                addLine('AXIS', o[0], o[1], bz[0], bz[1]);
                addText('ANNO', bx[0] + 200, bx[1], 300, '+BasisX (XY Projected)');
                addText('ANNO', bz[0] + 200, bz[1], 300, '-BasisZ (View Dir)');
            }),

        // K2 Bridge (9 distinct DXFs)
        'bridge:2.1': () => buildRealDXF('CAU_HO_VOI_GA_PLAN_1x33m_B25m',
            [['DECK', 3], ['GIRDERS', 2], ['ABUT', 4], ['CL', 1], ['ANNO', 7]],
            ({ addLine, addPoly, addText }) => {
                addPoly('DECK', [[0, -12500], [33000, -12500], [33000, 12500], [0, 12500]]);
                addPoly('ABUT', [[-3500, -12500], [0, -12500], [0, 12500], [-3500, 12500]]);
                addPoly('ABUT', [[33000, -12500], [36500, -12500], [36500, 12500], [33000, 12500]]);
                // 16 I33 Girders spaced evenly across B=25m
                for (let i = 0; i < 16; i++) {
                    const y = -11250 + i * 1500;
                    addLine('GIRDERS', 300, y, 32700, y);
                }
                addLine('CL', -5000, 0, 38000, 0);
                addText('ANNO', 6000, 13200, 450, 'CAU HO VOI: 1x33m | B=25.0m | 16 DAM I33');
            }),
        'bridge:2.2': () => buildRealDXF('ALIGNMENT_PROFILE_SUPERELEVATION',
            [['PROFILE', 1], ['DATUM', 8], ['STATION', 3], ['ANNO', 7]],
            ({ addLine, addText }) => {
                // Vertical Profile 0m -> 120m with 2.5% upgrade & parabolic crest curve
                addLine('DATUM', 0, 0, 120000, 0);
                for (let x = 0; x < 120000; x += 5000) {
                    const z1 = 12500 + 0.025 * x - 0.00000012 * x * x;
                    const x2 = x + 5000;
                    const z2 = 12500 + 0.025 * x2 - 0.00000012 * x2 * x2;
                    addLine('PROFILE', x, z1, x2, z2);
                    if (x % 20000 === 0) {
                        addLine('STATION', x, 0, x, z1);
                        addText('ANNO', x + 200, z1 + 400, 350, `KM0+${(x / 1000).toFixed(0)} Z=+${(z1 / 1000).toFixed(2)}m`);
                    }
                }
            }),
        'bridge:2.3': () => buildRealDXF('BRIDGE_ABUTMENT_M1_ELEVATION',
            [['CONCRETE', 3], ['SLOPE_2PCT', 1], ['WINGWALL', 5], ['ANNO', 7]],
            ({ addLine, addPoly, addText }) => {
                // Side elevation of U-Abutment M1: footing + stem + bridge seat (2% slope) + backwall + corbel
                addPoly('CONCRETE', [
                    [0, 0], [5200, 0], [5200, 1500], [3400, 1500],
                    [3400, 5600], [1600, 5636], [1600, 7400], [900, 7400],
                    [900, 6800], [400, 6800], [400, 6300], [900, 6300],
                    [900, 1500], [0, 1500]
                ]);
                // Wingwall 22 deg sloped top
                addPoly('WINGWALL', [[-4200, 5200], [900, 7400], [900, 1500], [-4200, 1500]]);
                addLine('SLOPE_2PCT', 1600, 5636, 3400, 5600);
                addText('ANNO', 1650, 5850, 220, 'BRIDGE SEAT 2% DRAINAGE SLOPE');
            }),
        'bridge:2.4': () => buildRealDXF('HAMMERHEAD_PIER_T1_ELEVATION',
            [['CONCRETE', 3], ['PEDESTAL', 2], ['CL', 8], ['ANNO', 7]],
            ({ addLine, addPoly, addText }) => {
                // Footing + Tapered Column + Cantilevered Hammerhead Pier Cap (14.5m wide)
                addPoly('CONCRETE', [[-4500, 0], [4500, 0], [4500, 1800], [-4500, 1800]]);
                addPoly('CONCRETE', [
                    [-1600, 1800], [1600, 1800], [1900, 7500], [7250, 8600],
                    [7250, 9800], [-7250, 9800], [-7250, 8600], [-1900, 7500]
                ]);
                [-5400, -2700, 0, 2700, 5400].forEach(x => {
                    addPoly('PEDESTAL', [[x - 400, 9800], [x + 400, 9800], [x + 400, 10050], [x - 400, 10050]]);
                });
                addLine('CL', 0, -500, 0, 10800);
                addText('ANNO', -6800, 10300, 300, 'PIER T1 CAP W=14.5m + 5 BEARING PEDESTALS');
            }),
        'bridge:2.5': () => buildRealDXF('BS8666_SHAPE21_UBAR_D32',
            [['REBAR', 1], ['DIM', 3], ['ANNO', 7]],
            ({ addLine, addArc, addText }) => {
                // Shape 21 U-Bar: A=1200, B=8400, C=1200, d=32mm, r=3.5*d=112mm -> L=10,624mm
                const r = 112;
                addLine('REBAR', 0, 1200, 0, r);
                addArc('REBAR', r, r, r, 180, 270);
                addLine('REBAR', r, 0, 8400 - r, 0);
                addArc('REBAR', 8400 - r, r, r, 270, 360);
                addLine('REBAR', 8400, r, 8400, 1200);
                addLine('DIM', 0, -500, 8400, -500);
                addText('ANNO', 1800, -900, 260, 'BS 8666 SHAPE 21: D32 A=1200 B=8400 C=1200 r=112 -> L=10624mm');
            }),
        'bridge:2.6': () => buildRealDXF('REBAR_COUPLER_D32_DETAIL',
            [['SLEEVE', 4], ['REBAR', 1], ['GAP', 2], ['ANNO', 7]],
            ({ addLine, addPoly, addText }) => {
                // D32 bars (r=16mm) + Mechanical Coupler OD=46mm, Len=92mm, Center Gap=4mm
                addPoly('REBAR', [[-120, -16], [-2, -16], [-2, 16], [-120, 16]]);
                addPoly('REBAR', [[2, -16], [120, -16], [120, 16], [2, 16]]);
                addPoly('SLEEVE', [[-46, -23], [46, -23], [46, 23], [-46, 23]]);
                addLine('GAP', 0, -30, 0, 30);
                addText('ANNO', -95, 32, 8, 'D32 STANDARD COUPLER: OD=46mm L=92mm GAP=4mm');
            }),
        'bridge:2.7': () => buildRealDXF('PRECAST_I33_GIRDER_SECTION',
            [['I33', 3], ['STRANDS', 1], ['CL', 8], ['ANNO', 7]],
            ({ addLine, addPoly, addCircle, addText }) => {
                // Vietnam Standard I33 Precast PSC Girder: H=1650, Top=600, Bot=700, Web=200
                addPoly('I33', [
                    [-350, 0], [350, 0], [350, 220], [100, 380],
                    [100, 1370], [300, 1480], [300, 1650], [-300, 1650],
                    [-300, 1480], [-100, 1370], [-100, 380], [-350, 220]
                ]);
                // 3 PT duct circles in bottom bulb
                addCircle('STRANDS', -140, 150, 42);
                addCircle('STRANDS', 0, 150, 42);
                addCircle('STRANDS', 140, 150, 42);
                addCircle('STRANDS', 0, 310, 42);
                addLine('CL', 0, -150, 0, 1850);
                addText('ANNO', -550, 1780, 90, 'DAM I33 (TCVN): H=1650 TOP=600 BOT=700 WEB=200');
            }),
        'bridge:2.8': () => buildRealDXF('CANTILEVER_BOX_PARABOLIC_PROFILE',
            [['BOX', 3], ['SOFFIT', 1], ['SEG', 5], ['ANNO', 7]],
            ({ addLine, addText }) => {
                // Half cantilever span 40m: H_Pier=5.50m -> H_Mid=2.40m parabolic soffit
                const L = 40000, H0 = 5500, Hm = 2400;
                addLine('BOX', 0, 0, L, 0);
                for (let x = 0; x < L; x += 4000) {
                    const h1 = Hm + (H0 - Hm) * Math.pow((L - x) / L, 2);
                    const h2 = Hm + (H0 - Hm) * Math.pow((L - (x + 4000)) / L, 2);
                    addLine('SOFFIT', x, -h1, x + 4000, -h2);
                    addLine('SEG', x, 0, x, -h1);
                    addText('ANNO', x + 400, -h1 - 450, 260, `K${x / 4000}: H=${(h1 / 1000).toFixed(2)}m`);
                }
                addLine('SEG', L, 0, L, -Hm);
            }),
        'bridge:2.9': () => buildRealDXF('JERSEY_BARRIER_EXP_JOINT_SCUPPER',
            [['BARRIER', 3], ['JOINT', 1], ['DRAIN', 5], ['ANNO', 7]],
            ({ addLine, addPoly, addCircle, addText }) => {
                // Jersey Barrier profile (H=1100mm, base=500mm, top=200mm)
                addPoly('BARRIER', [[0, 0], [500, 0], [500, 1100], [300, 1100], [220, 330], [75, 100], [0, 100]]);
                // Expansion Joint recess block (800 x 180mm) at X=1500
                addPoly('JOINT', [[1500, 0], [2300, 0], [2300, -180], [1500, -180]]);
                addLine('JOINT', 1860, 0, 1860, -180);
                addLine('JOINT', 1940, 0, 1940, -180);
                // Scupper Drain D150 at X=3200
                addCircle('DRAIN', 3200, -75, 75);
                addPoly('DRAIN', [[3125, -75], [3275, -75], [3275, -650], [3125, -650]]);
                addText('ANNO', 0, 1250, 95, 'JERSEY H=1100 | EXPANSION JOINT RECESS | SCUPPER D150');
            })
    };

    // Apply all 16 distinct DXFs
    Object.keys(DXF_BUILDERS).forEach(key => {
        const [cid, lid] = key.split(':');
        const l = findLesson(cid, lid);
        if (!l) return;
        const idx = (l.inputs || []).findIndex(x => (x.name || '').endsWith('.dxf'));
        if (idx >= 0) {
            l.inputs[idx].content = DXF_BUILDERS[key]();
            l.inputs[idx].type = 'AutoCAD R12 DXF (Hình học thật)';
        }
    });

    // =========================================================================
    // 2. 6 VALID DYNAMO 2.x/3.x .DYN JSON GRAPH SCHEMAS (K5 Dynamo)
    // =========================================================================
    function makeValidDynGraph(meta) {
        const nodes = meta.nodes.map((n, idx) => {
            const base = {
                ConcreteType: n.concreteType,
                NodeType: n.nodeType || 'FunctionNode',
                Id: n.id,
                Inputs: (n.inputs || []).map(p => ({
                    Id: p.id, Name: p.name, Description: p.desc || '',
                    UsingDefaultValue: false, Level: 2, UseLevels: !!p.useLevels, KeepListStructure: false
                })),
                Outputs: (n.outputs || []).map(p => ({
                    Id: p.id, Name: p.name, Description: p.desc || '',
                    UsingDefaultValue: false, Level: 2, UseLevels: false, KeepListStructure: false
                })),
                Replication: n.replication || 'Auto',
                Description: n.desc || ''
            };
            if (n.code !== undefined) base.Code = n.code;
            if (n.sig !== undefined) base.FunctionSignature = n.sig;
            if (n.inputValue !== undefined) {
                base.InputValue = n.inputValue;
                base.Value = n.inputValue;
            }
            return base;
        });

        const nodeViews = meta.nodes.map((n, idx) => ({
            Name: n.label,
            ShowGeometry: true,
            Id: n.id,
            IsSetAsInput: !!n.isInput,
            IsSetAsOutput: !!n.isOutput,
            Excluded: false,
            X: 120 + idx * 320,
            Y: 220 + (idx % 2) * 90
        }));

        const graph = {
            Uuid: meta.uuid,
            IsCustomNode: false,
            Description: meta.description,
            Name: meta.name,
            ElementResolver: { ResolutionMap: {} },
            Inputs: meta.nodes.filter(n => n.isInput).map(n => ({
                Id: n.id, Name: n.label, Type: n.inputType || 'string', Value: n.inputValue || '', Description: n.desc || ''
            })),
            Outputs: meta.nodes.filter(n => n.isOutput).map(n => ({
                Id: n.id, Name: n.label, Type: 'unknown', Description: n.desc || ''
            })),
            Nodes: nodes,
            Connectors: meta.connectors.map((c, i) => ({
                Start: c[0], End: c[1], Id: `conn-${meta.shortId}-${i + 1}`, IsHidden: 'False'
            })),
            Dependencies: [],
            NodeLibraryDependencies: [],
            EnableLegacyPolyCurveBehavior: null,
            Thumbnail: '',
            GraphDocumentationURL: null,
            ExtensionWorkspaceData: [{
                ExtensionGuid: '28992e1d-abb9-417f-8b1b-05e053bee670',
                Name: 'Properties',
                Version: '2.19',
                Data: {}
            }],
            Author: 'InfraBIM Pro Academy v2.5',
            Linting: { activeLinter: 'None', activeLinterId: '7b75fb44-43fd-4631-a878-29f4d5d8399a', warningCount: 0, errorCount: 0 },
            Bindings: [],
            View: {
                Dynamo: { ScaleFactor: 1.0, HasRunWithoutCrash: true, IsVisibleInDynamoLibrary: true, Version: '2.19.3.6394', RunType: 'Manual', RunPeriod: '1000' },
                Camera: { Name: '_Background Preview', EyeX: -17.0, EyeY: 24.0, EyeZ: 50.0, LookX: 12.0, LookY: -13.0, LookZ: -58.0, UpX: 0.0, UpY: 1.0, UpZ: 0.0 },
                ConnectorPins: [],
                NodeViews: nodeViews,
                Annotations: [{ Id: `ann-${meta.shortId}`, Title: meta.name, DescriptionText: meta.description, Nodes: meta.nodes.map(n => n.id), Left: 80, Top: 140, Width: meta.nodes.length * 330, Height: 340, FontSize: 24, InitialTop: 190, InitialHeight: 280, TextblockHeight: 44, Background: '#FFC1D676' }],
                X: 0.0, Y: 0.0, Zoom: 0.85
            }
        };
        return JSON.stringify(graph, null, 2);
    }

    const DYN_GRAPHS = {
        'dynamo:5.1': {
            filename: '01_Dynamo_VN2000_Starter.dyn',
            content: makeValidDynGraph({
                shortId: '51', uuid: 'a1b2c3d4-5101-4a9b-8c1d-100000000051',
                name: '01_Dynamo_VN2000_Shift_Origin',
                description: 'Trừ tọa độ gốc VN-2000 (East_Y -> X, North_X -> Y) tránh lỗi Geometry Working Range & Scaling trong Dynamo 2.19/3.x.',
                nodes: [
                    { id: 'n51-1', label: '01. VN2000 Origin & Point (m)', isInput: true, inputType: 'string', concreteType: 'Dynamo.Graph.Nodes.CodeBlockNodeModel, DynamoCore', nodeType: 'CodeBlockNode', code: 'east_y0 = 605910.0;\nnorth_x0 = 1223534.0;\neast_pt = 605926.814;\nnorth_pt = 1223541.340;\nz_pt = -2.5;', outputs: [{ id: 'p51-1a', name: 'east_y0' }, { id: 'p51-1b', name: 'north_x0' }, { id: 'p51-1c', name: 'east_pt' }, { id: 'p51-1d', name: 'north_pt' }, { id: 'p51-1e', name: 'z_pt' }] },
                    { id: 'n51-2', label: 'Shift VN2000 to Local (mm)', concreteType: 'Dynamo.Graph.Nodes.CodeBlockNodeModel, DynamoCore', nodeType: 'CodeBlockNode', code: 'x_mm = (e - e0) * 1000;\ny_mm = (n - n0) * 1000;\nz_mm = z * 1000;', inputs: [{ id: 'p51-2a', name: 'e' }, { id: 'p51-2b', name: 'e0' }, { id: 'p51-2c', name: 'n' }, { id: 'p51-2d', name: 'n0' }, { id: 'p51-2e', name: 'z' }], outputs: [{ id: 'p51-2x', name: 'x_mm' }, { id: 'p51-2y', name: 'y_mm' }, { id: 'p51-2z', name: 'z_mm' }] },
                    { id: 'n51-3', label: 'Point.ByCoordinates', concreteType: 'Dynamo.Graph.Nodes.ZeroTouch.DSFunction, DynamoCore', sig: 'Autodesk.DesignScript.Geometry.Point.ByCoordinates@double,double,double', inputs: [{ id: 'p51-3x', name: 'x' }, { id: 'p51-3y', name: 'y' }, { id: 'p51-3z', name: 'z' }], outputs: [{ id: 'p51-3o', name: 'Point' }] },
                    { id: 'n51-4', label: 'Local Point Output', isOutput: true, concreteType: 'CoreNodeModels.Watch, CoreNodeModels', nodeType: 'ExtensionNode', inputs: [{ id: 'p51-4i', name: '' }], outputs: [{ id: 'p51-4o', name: '' }] }
                ],
                connectors: [['p51-1c', 'p51-2a'], ['p51-1a', 'p51-2b'], ['p51-1d', 'p51-2c'], ['p51-1b', 'p51-2d'], ['p51-1e', 'p51-2e'], ['p51-2x', 'p51-3x'], ['p51-2y', 'p51-3y'], ['p51-2z', 'p51-3z'], ['p51-3o', 'p51-4i']]
            })
        },
        'dynamo:5.3': {
            filename: '03_Dynamo_PlacePiles_Starter.dyn',
            content: makeValidDynGraph({
                shortId: '53', uuid: 'a1b2c3d4-5303-4a9b-8c1d-100000000053',
                name: '03_Dynamo_PlacePiles_From_CSV',
                description: 'Đọc CSV tọa độ cọc VN-2000 (East_Y -> X, North_X -> Y), đặt FamilyInstance.ByPointAndLevel, xoay theo Azimuth+Skew và gán Mark/Pile_Length.',
                nodes: [
                    { id: 'n53-1', label: '01. Chọn File CSV Cọc', isInput: true, inputType: 'string', inputValue: 'input_toado_coc_HoVoi_28.csv', concreteType: 'CoreNodeModels.Input.Filename, CoreNodeModels', nodeType: 'ExtensionNode', outputs: [{ id: 'p53-1o', name: '' }] },
                    { id: 'n53-2', label: 'Data.ImportCSV', concreteType: 'Dynamo.Graph.Nodes.ZeroTouch.DSFunction, DynamoCore', sig: 'DSOffice.Data.ImportCSV@string,bool', inputs: [{ id: 'p53-2a', name: 'filePath' }], outputs: [{ id: 'p53-2o', name: 'data' }] },
                    { id: 'n53-3', label: 'Parse VN2000 & Azimuth Rotation', concreteType: 'Dynamo.Graph.Nodes.CodeBlockNodeModel, DynamoCore', nodeType: 'CodeBlockNode', code: 'rows = List.RestOfItems(raw);\ncols = List.Transpose(rows);\nids = cols[0];\npts = Point.ByCoordinates((cols[1]-605910)*1000, (cols[2]-1223534)*1000, cols[3]*1000);\nlens = cols[4] * 1000;\nrot = 90.0 - cols[5];', inputs: [{ id: 'p53-3i', name: 'raw' }], outputs: [{ id: 'p53-3id', name: 'ids' }, { id: 'p53-3pt', name: 'pts' }, { id: 'p53-3ln', name: 'lens' }, { id: 'p53-3rt', name: 'rot' }] },
                    { id: 'n53-4', label: 'FamilyInstance.ByPointAndLevel', concreteType: 'Dynamo.Graph.Nodes.ZeroTouch.DSFunction, DynamoCore', sig: 'Revit.Elements.FamilyInstance.ByPointAndLevel@Revit.Elements.FamilyType,Autodesk.DesignScript.Geometry.Point,Revit.Elements.Level', inputs: [{ id: 'p53-4t', name: 'familyType' }, { id: 'p53-4p', name: 'point' }, { id: 'p53-4l', name: 'level' }], outputs: [{ id: 'p53-4o', name: 'FamilyInstance' }] },
                    { id: 'n53-5', label: 'Element.SetParameterByName (Mark)', isOutput: true, concreteType: 'Dynamo.Graph.Nodes.ZeroTouch.DSFunction, DynamoCore', sig: 'Revit.Elements.Element.SetParameterByName@string,var', inputs: [{ id: 'p53-5e', name: 'element' }, { id: 'p53-5n', name: 'parameterName' }, { id: 'p53-5v', name: 'value' }], outputs: [{ id: 'p53-5o', name: 'Element' }] }
                ],
                connectors: [['p53-1o', 'p53-2a'], ['p53-2o', 'p53-3i'], ['p53-3pt', 'p53-4p'], ['p53-4o', 'p53-5e'], ['p53-3id', 'p53-5v']]
            })
        },
        'dynamo:5.4': {
            filename: '04_Dynamo_Pedestals_Starter.dyn',
            content: makeValidDynGraph({
                shortId: '54', uuid: 'a1b2c3d4-5404-4a9b-8c1d-100000000054',
                name: '04_Dynamo_Bearing_Pedestal_Superelevation',
                description: 'Tính cao độ Z_Pedestal bù siêu cao + Sole Plate, kiểm tra cảnh báo H_Pedestal < 150mm và gán tham biến Instance cho toàn bộ gối cầu.',
                nodes: [
                    { id: 'n54-1', label: '01. Thông số Cầu & Siêu Cao', isInput: true, concreteType: 'Dynamo.Graph.Nodes.CodeBlockNodeModel, DynamoCore', nodeType: 'CodeBlockNode', code: 'z_cl = 15000; ic = 4.0; offsets = [-9000,-6000,-3000,0,3000,6000,9000];\nstack = 100 + 220 + 40 + 1650 + 25 + 78 + 25;\nz_cap = 12300 - Math.Abs(offsets) * 0.02;', outputs: [{ id: 'p54-1a', name: 'z_cl' }, { id: 'p54-1b', name: 'ic' }, { id: 'p54-1c', name: 'offsets' }, { id: 'p54-1d', name: 'stack' }, { id: 'p54-1e', name: 'z_cap' }] },
                    { id: 'n54-2', label: 'Calc H_Pedestal & QA/QC >=150mm', concreteType: 'Dynamo.Graph.Nodes.CodeBlockNodeModel, DynamoCore', nodeType: 'CodeBlockNode', code: 'z_road = z_cl + offsets * (ic / 100);\nz_ped  = z_road - stack;\nh_ped  = z_ped - z_cap;\nstatus = h_ped < 150 ? "FAIL <150mm" : (h_ped > 600 ? "CHECK >600mm" : "OK");', inputs: [{ id: 'p54-2a', name: 'z_cl' }, { id: 'p54-2b', name: 'ic' }, { id: 'p54-2c', name: 'offsets' }, { id: 'p54-2d', name: 'stack' }, { id: 'p54-2e', name: 'z_cap' }], outputs: [{ id: 'p54-2h', name: 'h_ped' }, { id: 'p54-2s', name: 'status' }] },
                    { id: 'n54-3', label: 'Element.SetParameterByName (H_Pedestal)', concreteType: 'Dynamo.Graph.Nodes.ZeroTouch.DSFunction, DynamoCore', sig: 'Revit.Elements.Element.SetParameterByName@string,var', inputs: [{ id: 'p54-3e', name: 'element' }, { id: 'p54-3v', name: 'value' }], outputs: [{ id: 'p54-3o', name: 'Element' }] },
                    { id: 'n54-4', label: 'QA/QC Pedestal Status', isOutput: true, concreteType: 'CoreNodeModels.Watch, CoreNodeModels', nodeType: 'ExtensionNode', inputs: [{ id: 'p54-4i', name: '' }], outputs: [{ id: 'p54-4o', name: '' }] }
                ],
                connectors: [['p54-1a', 'p54-2a'], ['p54-1b', 'p54-2b'], ['p54-1c', 'p54-2c'], ['p54-1d', 'p54-2d'], ['p54-1e', 'p54-2e'], ['p54-2h', 'p54-3v'], ['p54-2s', 'p54-4i']]
            })
        },
        'dynamo:5.5': {
            filename: '05_Dynamo_CantileverBox_Starter.dyn',
            content: makeValidDynGraph({
                shortId: '55', uuid: 'a1b2c3d4-5505-4a9b-8c1d-100000000055',
                name: '05_Dynamo_Adaptive_Cantilever_Box_Parabolic',
                description: 'Tạo danh sách cặp điểm nối tiếp [[P0,P1],[P1,P2]...] và nội suy chiều cao dầm hộp Parabol bậc 2 rải chuỗi đốt K1..K10 bằng AdaptiveComponent.ByPoints.',
                nodes: [
                    { id: 'n55-1', label: '01. Parabolic Box Inputs', isInput: true, concreteType: 'Dynamo.Graph.Nodes.CodeBlockNodeModel, DynamoCore', nodeType: 'CodeBlockNode', code: 'L_half = 40000; H_pier = 5500; H_mid = 2400;\nxs = 0..L_half..4000;\npts = Point.ByCoordinates(xs, 0, 15000);', outputs: [{ id: 'p55-1x', name: 'xs' }, { id: 'p55-1p', name: 'pts' }, { id: 'p55-1l', name: 'L_half' }, { id: 'p55-1h1', name: 'H_pier' }, { id: 'p55-1h2', name: 'H_mid' }] },
                    { id: 'n55-2', label: 'Pair Segments & Parabolic H(x)', concreteType: 'Dynamo.Graph.Nodes.CodeBlockNodeModel, DynamoCore', nodeType: 'CodeBlockNode', code: 'p_start = List.DropItems(pts, -1);\np_end   = List.DropItems(pts, 1);\npairs   = List.Transpose([p_start, p_end]);\nh_vals  = H_mid + (H_pier - H_mid) * Math.Pow((L_half - xs) / L_half, 2);\nh_start = List.DropItems(h_vals, -1);\nh_end   = List.DropItems(h_vals, 1);', inputs: [{ id: 'p55-2p', name: 'pts' }, { id: 'p55-2x', name: 'xs' }, { id: 'p55-2l', name: 'L_half' }, { id: 'p55-2h1', name: 'H_pier' }, { id: 'p55-2h2', name: 'H_mid' }], outputs: [{ id: 'p55-2pr', name: 'pairs' }, { id: 'p55-2hs', name: 'h_start' }, { id: 'p55-2he', name: 'h_end' }] },
                    { id: 'n55-3', label: 'AdaptiveComponent.ByPoints', isOutput: true, concreteType: 'Dynamo.Graph.Nodes.ZeroTouch.DSFunction, DynamoCore', sig: 'Revit.Elements.AdaptiveComponent.ByPoints@Autodesk.DesignScript.Geometry.Point[][],Revit.Elements.FamilyType', inputs: [{ id: 'p55-3p', name: 'points', useLevels: true }, { id: 'p55-3t', name: 'familyType' }], outputs: [{ id: 'p55-3o', name: 'AdaptiveComponent' }] }
                ],
                connectors: [['p55-1p', 'p55-2p'], ['p55-1x', 'p55-2x'], ['p55-1l', 'p55-2l'], ['p55-1h1', 'p55-2h1'], ['p55-1h2', 'p55-2h2'], ['p55-2pr', 'p55-3p']]
            })
        },
        'dynamo:5.7': {
            filename: '07_Dynamo_Railing_Lights.dyn',
            content: makeValidDynGraph({
                shortId: '57', uuid: 'a1b2c3d4-5707-4a9b-8c1d-100000000057',
                name: '07_Dynamo_Bridge_Railing_And_Lighting',
                description: 'Rải tự động trụ lan can @2.0m và cột đèn chiếu sáng @30.0m dọc theo cạnh bản mặt cầu cong 3D (Always Vertical = True).',
                nodes: [
                    { id: 'n57-1', label: '01. Bước rải Lan can & Đèn (mm)', isInput: true, concreteType: 'Dynamo.Graph.Nodes.CodeBlockNodeModel, DynamoCore', nodeType: 'CodeBlockNode', code: 'rail_step = 2000;\nlight_step = 30000;', outputs: [{ id: 'p57-1r', name: 'rail_step' }, { id: 'p57-1l', name: 'light_step' }] },
                    { id: 'n57-2', label: 'Curve.PointsAtEqualSegmentLength', concreteType: 'Dynamo.Graph.Nodes.ZeroTouch.DSFunction, DynamoCore', sig: 'Autodesk.DesignScript.Geometry.Curve.PointsAtSegmentLengthFromPoint@Autodesk.DesignScript.Geometry.Point,double', inputs: [{ id: 'p57-2c', name: 'curve' }, { id: 'p57-2d', name: 'segmentLength' }], outputs: [{ id: 'p57-2o', name: 'Point[]' }] },
                    { id: 'n57-3', label: 'FamilyInstance.ByPoint', isOutput: true, concreteType: 'Dynamo.Graph.Nodes.ZeroTouch.DSFunction, DynamoCore', sig: 'Revit.Elements.FamilyInstance.ByPoint@Revit.Elements.FamilyType,Autodesk.DesignScript.Geometry.Point', inputs: [{ id: 'p57-3t', name: 'familyType' }, { id: 'p57-3p', name: 'point' }], outputs: [{ id: 'p57-3o', name: 'FamilyInstance' }] }
                ],
                connectors: [['p57-1r', 'p57-2d'], ['p57-2o', 'p57-3p']]
            })
        },
        'dynamo:5.9': {
            filename: '09_DynamoPlayer_AutoNumberPiles.dyn',
            content: makeValidDynGraph({
                shortId: '59', uuid: 'a1b2c3d4-5909-4a9b-8c1d-100000000059',
                name: '09_DynamoPlayer_AutoNumberPiles_And_Sections',
                description: 'Script chuẩn Dynamo Player (Is Input / Is Output): Gom hàng bằng List.GroupByKey (không tràn số), đánh số cọc M1-P01..P14 và tạo mặt cắt cầu.',
                nodes: [
                    { id: 'n59-1', label: '01. Chọn Tiền tố Mark (vd M1-P)', isInput: true, inputType: 'string', inputValue: 'M1-P', concreteType: 'CoreNodeModels.Input.StringInput, CoreNodeModels', nodeType: 'StringInputNode', outputs: [{ id: 'p59-1o', name: '' }] },
                    { id: 'n59-2', label: '02. Dung sai gom hàng Y (mm)', isInput: true, inputType: 'number', inputValue: '500', concreteType: 'CoreNodeModels.Input.DoubleInput, CoreNodeModels', nodeType: 'NumberInputNode', outputs: [{ id: 'p59-2o', name: '' }] },
                    { id: 'n59-3', label: 'GroupByKey (Y desc) -> SortByKey (X asc)', concreteType: 'Dynamo.Graph.Nodes.CodeBlockNodeModel, DynamoCore', nodeType: 'CodeBlockNode', code: 'pts = Element.GetLocation(piles);\ny_band = Math.Round(pts.Y / tol) * tol;\ngrp = List.GroupByKey(piles, -y_band);\nrows = List.SortByKey(grp["groups"], grp["unique keys"])["sorted list"];\nsorted = List.Flatten(List.SortByKey(rows@L2, Element.GetLocation(rows@L2).X)["sorted list"]);\nmarks = prefix + String.PadLeft((1..List.Count(sorted)) + "", 2, "0");', inputs: [{ id: 'p59-3p', name: 'piles' }, { id: 'p59-3t', name: 'tol' }, { id: 'p59-3pf', name: 'prefix' }], outputs: [{ id: 'p59-3s', name: 'sorted' }, { id: 'p59-3m', name: 'marks' }] },
                    { id: 'n59-4', label: 'Element.SetParameterByName (Mark)', concreteType: 'Dynamo.Graph.Nodes.ZeroTouch.DSFunction, DynamoCore', sig: 'Revit.Elements.Element.SetParameterByName@string,var', inputs: [{ id: 'p59-4e', name: 'element' }, { id: 'p59-4v', name: 'value' }], outputs: [{ id: 'p59-4o', name: 'Element' }] },
                    { id: 'n59-5', label: 'Kết quả Đánh số Cọc (Output)', isOutput: true, concreteType: 'CoreNodeModels.Watch, CoreNodeModels', nodeType: 'ExtensionNode', inputs: [{ id: 'p59-5i', name: '' }], outputs: [{ id: 'p59-5o', name: '' }] }
                ],
                connectors: [['p59-1o', 'p59-3pf'], ['p59-2o', 'p59-3t'], ['p59-3s', 'p59-4e'], ['p59-3m', 'p59-4v'], ['p59-4o', 'p59-5i']]
            })
        }
    };

    Object.keys(DYN_GRAPHS).forEach(key => {
        const [cid, lid] = key.split(':');
        const l = findLesson(cid, lid);
        if (!l) return;
        const g = DYN_GRAPHS[key];
        upsertInput(l, inp => (inp.name || '').includes('.dyn'), {
            name: g.filename,
            type: 'Dynamo Graph (.dyn chuẩn 2.x/3.x)',
            content: g.content,
            mime: 'application/json',
            bom: false
        });
    });

    // =========================================================================
    // 3. REALISTIC BRIDGE/BUILDING CSV, MIDAS .MCT, SHARED PARAMS & IDS 1.0 XML
    // =========================================================================
    // Full 28 Piles of Cầu Hố Voi (consistent VN-2000 coordinates: 14 M1 + 14 M2)
    function buildHoVoi28PilesCSV() {
        const rows = ['Pile_ID,Abutment,East_Y_VN2000,North_X_VN2000,Cutoff_Z_m,Length_m,Dia_mm,Sonic_Tubes'];
        const baseE = 605910.000, baseN = 1223534.000;
        const offsetsY = [-10.8, -7.2, -3.6, 0.0, 3.6, 7.2, 10.8];
        const configs = [
            { ab: 'M1', rowIdx: 0, dx: -1.5, len: 38.0, z: 2.150 },
            { ab: 'M1', rowIdx: 1, dx: 1.5, len: 38.0, z: 2.150 },
            { ab: 'M2', rowIdx: 0, dx: 31.5, len: 40.5, z: 2.350 },
            { ab: 'M2', rowIdx: 1, dx: 34.5, len: 40.5, z: 2.350 }
        ];
        configs.forEach(cfg => {
            offsetsY.forEach((dy, i) => {
                const idx = cfg.rowIdx * 7 + i + 1;
                const id = `${cfg.ab}-P${String(idx).padStart(2, '0')}`;
                rows.push(`${id},${cfg.ab},${(baseE + cfg.dx).toFixed(3)},${(baseN + dy).toFixed(3)},${cfg.z.toFixed(3)},${cfg.len.toFixed(1)},1000,3xD65.1+1xD114`);
            });
        });
        return rows.join('\n') + '\n';
    }

    const HOVOI_28_CSV = buildHoVoi28PilesCSV();
    upsertInput(findLesson('pyrevit', '1.1'), inp => (inp.name || '').endsWith('.csv'), {
        name: 'input_toado_coc_HoVoi_28.csv',
        type: 'CSV Tọa độ 28 Cọc VN-2000',
        content: HOVOI_28_CSV
    });
    upsertInput(findLesson('pyrevit', '1.2'), inp => (inp.name || '').endsWith('.csv'), {
        name: 'input_toado_coc_HoVoi_28.csv',
        type: 'CSV Tọa độ 28 Cọc VN-2000',
        content: HOVOI_28_CSV
    });

    // Fix Bridge 2.2 alignment CSV (zero 930 km jump!)
    upsertInput(findLesson('bridge', '2.2'), inp => (inp.name || '').endsWith('.csv'), {
        name: 'input_TimTuyen_HoVoi_2_2.csv',
        type: 'CSV Tim Tuyến & Siêu Cao',
        content: [
            'Station_m,East_Y_VN2000_m,North_X_VN2000_m,Design_Z_m,Grade_Pct,Super_Left_Pct,Super_Right_Pct',
            '0.000,605910.000,1223534.000,12.500,2.50,-2.00,-2.00',
            '5.000,605914.894,1223535.024,12.625,2.50,-1.00,-2.00',
            '10.000,605919.788,1223536.048,12.750,2.50,0.00,-2.00',
            '16.500,605926.150,1223537.380,12.912,2.50,2.00,-2.00',
            '22.000,605931.533,1223538.506,13.050,2.50,3.00,-3.00',
            '28.000,605937.405,1223539.736,13.200,2.50,4.00,-4.00',
            '33.000,605942.300,1223540.760,13.325,2.50,4.00,-4.00'
        ].join('\n') + '\n'
    });

    // Expand tiny Bridge CSVs (2.3, 2.4, 2.7, 2.8, 2.9, 2.12, 2.13) & fix filenames _2_12 / _2_13
    upsertInput(findLesson('bridge', '2.3'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Param,Value,Unit,Description',
            'B_Abutment,25000,mm,Bề rộng toàn mố Cầu Hố Voi',
            'H_Stem,5600,mm,Chiều cao thân mố từ đỉnh bệ đến xà mũ',
            'T_Stem,1800,mm,Bề dày tường thân mố',
            'H_Backwall,1800,mm,Chiều cao tường đỉnh mố chắn đất',
            'T_Backwall,700,mm,Bề dày tường đỉnh mố',
            'L_Wing,4200,mm,Chiều dài tường cánh mố',
            'H_Wing_Start,6500,mm,Chiều cao tường cánh tại nút giao thân mố',
            'Slope_Angle,22.0,deg,Góc vát tường cánh theo taluy đường đầu cầu',
            'Seat_Drain_Slope,2.0,pct,Độ dốc ngang thoát nước đỉnh bệ kê gối'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('bridge', '2.4'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Point,Station_X_m,Offset_Y_m,Elev_Z_m,Duct_Dia_mm,Strands_Type,Tendon_Group',
            'PT-01,-7.000,0.000,1.150,90,12T15.2,T1_Top_Left',
            'PT-02,-4.500,0.000,1.620,90,12T15.2,T1_Top_Left',
            'PT-03,-2.000,0.000,1.920,90,12T15.2,T1_Top_Left',
            'PT-04,0.000,0.000,2.020,90,12T15.2,T1_Peak_CL',
            'PT-05,2.000,0.000,1.920,90,12T15.2,T1_Top_Right',
            'PT-06,4.500,0.000,1.620,90,12T15.2,T1_Top_Right',
            'PT-07,7.000,0.000,1.150,90,12T15.2,T1_Top_Right'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('bridge', '2.7'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Param,Value,Unit,Notes',
            'Girder_Type,I33_TCVN,Text,Dầm BTCT DƯL kéo sau tiêu chuẩn 33m',
            'Length,33000,mm,Tổng chiều dài phiến dầm I33',
            'Span_Bearing,32200,mm,Khoảng cách tim gối hai đầu',
            'Height,1650,mm,Chiều cao toàn tiết diện dầm',
            'TopFlange_W,600,mm,Bề rộng cánh trên',
            'BotFlange_W,700,mm,Bề rộng bầu đáy chứa bó cáp PT',
            'Web_T,200,mm,Bề dày sườn dầm giữa nhịp (đầu dầm dày 700mm)',
            'Concrete_Grade,C50,MPa,Bê tông cường độ cao C50',
            'Self_Weight,68.4,Ton,Trọng lượng 1 phiến dầm phục vụ chọn cẩu 4D'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('bridge', '2.8'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Seg_ID,Dist_From_Mid_X_m,Seg_Len_m,H_Start_m,H_End_m,t_Bot_mm,Super_Pct,Concrete_m3',
            'K0,40.0,6.0,5.500,5.500,900,4.0,148.5',
            'K1,36.0,4.0,5.500,4.911,820,4.0,74.2',
            'K2,32.0,4.0,4.911,4.384,740,4.0,68.6',
            'K3,28.0,4.0,4.384,3.919,660,3.5,63.4',
            'K4,24.0,4.0,3.919,3.516,580,3.0,58.5',
            'K5,20.0,4.0,3.516,3.175,500,2.5,54.1',
            'K6,16.0,4.0,3.175,2.896,420,2.0,50.2',
            'K7,12.0,4.0,2.896,2.679,360,2.0,46.8',
            'K8,8.0,4.0,2.679,2.524,320,2.0,44.1',
            'K9,4.0,4.0,2.524,2.431,280,2.0,42.3',
            'K_CL,0.0,2.0,2.431,2.400,280,2.0,20.8'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('bridge', '2.9'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Bridge,Support,Pile_Count,Pile_Dia_mm,Pile_Len_m,Sonic_D65_m,Sonic_D114_m,Concrete_Grade',
            'Cau_Ho_Voi,M1,14,1000,38.0,1617.0,539.0,C30',
            'Cau_Ho_Voi,M2,14,1000,40.5,1722.0,574.0,C30',
            'Cau_Suoi_Cho_N2,M1,5,1000,28.0,427.5,0.0,C30',
            'Cau_Suoi_Cho_N2,T1,5,1000,30.0,457.5,0.0,C30',
            'Cau_Suoi_Cho_N2,T2,5,1000,30.0,457.5,0.0,C30',
            'Cau_Suoi_Cho_N2,M2,5,1000,28.0,427.5,0.0,C30'
        ].join('\n') + '\n'
    });

    const SYNCED_SHARED_PARAMS = [
        '# This is a Revit shared parameter file — InfraBIM Pro Academy v2.5 (Read-Only on CDE)',
        '*META\tVERSION\tMINVERSION',
        'META\t2\t1',
        '*GROUP\tID\tNAME',
        'GROUP\t1\tInfraBIM_ISO19650_WBS_BOQ',
        '*PARAM\tGUID\tNAME\tDATATYPE\tDATACATEGORY\tGROUP\tVISIBLE\tDESCRIPTION\tUSERMODIFIABLE',
        'PARAM\t8f1c9a01-2b4d-4e6f-9a10-000000000001\tHTC_Uniclass_Ss\tTEXT\t\t1\t1\tMã phân loại Uniclass 2015 chuẩn ISO 19650\t1',
        'PARAM\t8f1c9a01-2b4d-4e6f-9a10-000000000002\tHTC_WBS_PourSeq\tTEXT\t\t1\t1\tMã WBS đợt đổ liên kết 4D/5D\t1',
        'PARAM\t8f1c9a01-2b4d-4e6f-9a10-000000000003\tHTC_Concrete_Grade\tTEXT\t\t1\t1\tMác bê tông (C10/C25/C30/C35/C50)\t1',
        'PARAM\t8f1c9a01-2b4d-4e6f-9a10-000000000004\tHTC_Host_Vol_m3\tNUMBER\t\t1\t1\tThể tích Host bê tông phục vụ tính hàm lượng thép kg/m3\t1',
        'PARAM\t8f1c9a01-2b4d-4e6f-9a10-000000000005\tHTC_QAQC_Status\tTEXT\t\t1\t1\tTrạng thái kiểm duyệt QA/QC (WIP/PASSED/HOLD)\t1'
    ].join('\n') + '\n';

    upsertInput(findLesson('bridge', '2.11'), inp => (inp.name || '').includes('SharedParameters'), {
        content: SYNCED_SHARED_PARAMS
    });
    upsertInput(findLesson('bridge', '2.12'), inp => (inp.name || '').endsWith('.csv'), {
        name: 'input_WBS_Uniclass_2_12.csv',
        content: [
            'Component,HTC_Uniclass_Ss,HTC_WBS_PourSeq,HTC_Concrete_Grade,IFC43_Entity',
            'Cọc khoan nhồi M1,Ss_20_10_60,BR01-M1-PILE-01,C30,IfcPile.BORED',
            'Bệ móng Mố M1,Ss_20_20,BR01-M1-FOOT-01,C30,IfcFooting.PILE_CAP',
            'Thân Mố M1,Ss_20_20_05,BR01-M1-STEM-01,C30,IfcWall.RETAININGWALL',
            'Dầm I33 Nhịp 1,Ss_30_10_08,BR01-SP01-G01,C50,IfcBeam.GIRDER_SEGMENT',
            'Bản mặt cầu Nhịp 1,Ss_30_12_10,BR01-SP01-DECK-01,C35,IfcSlab.BRIDGEDECK',
            'Gối cao su cốt bản thép,Pr_20_85_09,BR01-M1-BEARING,Neoprene,IfcBearing'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('bridge', '2.13'), inp => (inp.name || '').endsWith('.csv'), {
        name: 'input_BOQ_Bridge_2_13.csv',
        content: [
            'HTC_WBS_PourSeq,HTC_Concrete_Grade,Concrete_m3,Rebar_kg,Couplers_ea,Ratio_kg_m3,QAQC_Range',
            'BR01-M1-PILE,C30,417.8,45958,168,110.0,OK (90-140)',
            'BR01-M1-FOOT,C30,196.5,22598,96,115.0,OK (95-135)',
            'BR01-M1-STEM,C30,164.2,20525,64,125.0,OK (95-135)',
            'BR01-SP01-GIRD,C50,338.4,71064,0,210.0,OK (180-240)',
            'BR01-SP01-DECK,C35,212.0,33920,0,160.0,OK (140-185)',
            'BR01-SP01-BARR,C30,36.8,4416,0,120.0,OK (100-140)'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('bridge', '2.13'), inp => (inp.name || '').includes('SharedParameters'), {
        name: 'InfraBIM_SharedParameters_2_13.txt',
        content: SYNCED_SHARED_PARAMS
    });

    // K3 Coordinator expanded CSVs + fixed 7-field ISO filename in 3.9 + unified thresholds in 3.5
    upsertInput(findLesson('coord', '3.2'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'RawFileName,ISO19650_Valid,Error_Reason,Corrected_7Field_Name',
            'Cau_MoiNhat_Final.rvt,INVALID,Thiếu 7 trường & dùng chữ Final,HTC-BCM-BR01-ZZ-M3-S-0001.rvt',
            'HTC-BCM-BR01-ZZ-M3-S-0001.rvt,VALID,Đủ 7 trường chuẩn ISO 19650,HTC-BCM-BR01-ZZ-M3-S-0001.rvt',
            'HTC-BCM-BR01-M3-S-0002.rvt,INVALID,Thiếu trường Level (ZZ),HTC-BCM-BR01-ZZ-M3-S-0002.rvt',
            'VNC-STR-TW01-05-DR-S-0102.pdf,VALID,Bản vẽ 2D tầng 05 chuẩn ISO,VNC-STR-TW01-05-DR-S-0102.pdf',
            'Mo_Cau_M1 v3 (sua).rvt,INVALID,Có khoảng trắng & dấu ngoặc,HTC-BCM-BR01-FN-M3-S-0003.rvt'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('coord', '3.3'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'TestID,SetA,SetB,ClashType,Tolerance_mm,Priority,Owner_To_Resolve',
            'CL01,STR_Beams_Columns,MEP_Drainage_Pipes,Hard,10,P1,MEP_Lead',
            'CL02,STR_Rebar_PierCap,STR_PT_Ducts,Hard,25,P1,STR_Lead',
            'CL03,STR_Deck_Edge,INFRA_Clearance_Envelope,Hard,0,P1,Bridge_Lead',
            'CL04,STR_Walls_Core,MEP_HVAC_Ducts,Hard,15,P1,MEP_Lead',
            'CL05,MEP_CableTrays,MEP_FireFighting,Hard,20,P2,ELE_Lead',
            'CL06,STR_Girders_Edge,DRN_Scupper_Pipes,Hard,10,P1,Bridge_Lead'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('coord', '3.4'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'IssueID,Group_Name,Grid_Location,Discipline_A,Discipline_B,Owner,Priority,Status,DueDate',
            'ISS-001,HVAC Duct xuyên Dầm B12,Grid A-B / L05,STR,HVAC,MEP_Lead,P1,Open,2026-12-18',
            'ISS-002,Ống thoát nước đụng Cánh Dầm biên I33,Mố M1 / G16,STR,DRN,Bridge_Lead,P1,InReview,2026-12-16',
            'ISS-003,Thép chủ D32 cấn Ống gen PT xà mũ,Trụ T1 / Cap,REBAR,PT,STR_Lead,P1,Open,2026-12-19',
            'ISS-004,Máng cáp điện vướng Ống chữa cháy,Hầm B1 / C-D,ELE,FP,ELE_Lead,P2,Closed,2026-12-12'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('coord', '3.5'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Metric,CurrentValue,Green_Target,Yellow_Warn,Red_Fail,Status',
            'FileSize_MB,480,<250,250-350,>350,FAIL_RED',
            'Warnings_Count,720,<100,100-250,>250,FAIL_RED',
            'Imported_CAD_Count,6,0,1,>=2,FAIL_RED',
            'InPlace_Families,19,<=5,6-15,>15,FAIL_RED',
            'Unplaced_Views_Pct,42,<15,15-30,>30,FAIL_RED',
            'Missing_WBS_Pct,18,0,<5,>=5,FAIL_RED'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('coord', '3.6'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Week,New_Clashes,Total_Open_P1,Closed_Clashes,Health_Score,WBS_Complete_Pct,BOQ_Delta_Pct',
            'W01,180,45,35,68,72.0,4.8',
            'W02,65,38,95,78,84.5,3.1',
            'W03,24,14,112,86,93.2,1.9',
            'W04,8,3,138,91,98.6,1.2',
            'W05,0,0,145,95,100.0,0.8'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('coord', '3.8'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Task_Deliverable,Modeler,BIM_Coordinator,BIM_Manager,Design_Lead,Client_CĐT',
            '3D_LOD350_Modeling,R,A,I,C,I',
            'Model_Health_Audit,C,R,A,I,I',
            'Clash_Coordination_ICE,C,R,A,C,I',
            'Post_Contract_BEP_Approval,I,C,R,C,A',
            '5D_BOQ_Verification,C,R,A,C,I',
            'IFC43_AsBuilt_Handover,R,R,A,C,A'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('coord', '3.9'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Doc_Code_7Field_ISO19650,Discipline,LOIN_Geo,LOIN_Info,Owner,Due_Date,CDE_Status',
            'HTC-BCM-BR01-FN-M3-S-0001.rvt,Bridge_Substructure,LOD350,WBS+Uniclass+Grade,STR_Sub_Lead,2026-12-20,S2',
            'HTC-BCM-BR01-SP-M3-S-0002.rvt,Bridge_Superstructure,LOD350,WBS+Uniclass+Grade,STR_Sup_Lead,2026-12-25,S2',
            'HTC-BCM-BR01-ZZ-M3-R-0003.rvt,Bridge_Rebar_LOD400,LOD400,Partition+BBS+Coupler,Rebar_Lead,2027-01-05,S1',
            'HTC-BCM-RD01-ZZ-M3-C-0001.dwg,Highway_Civil3D,LOD300,Alignment+Superelev,Road_Lead,2026-12-10,S3',
            'HTC-BCM-BR01-ZZ-SH-S-0001.xlsx,BOQ_5D_CrossCheck,N/A,Delta<2pct,BIM_Coord,2027-01-12,S2'
        ].join('\n') + '\n'
    });

    // K4 Building expanded CSVs + NEW CSV inputs for 4.7, 4.8, 4.9
    upsertInput(findLesson('building', '4.2'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'PanelID,Panel_Type,Width_m,Depth_m,Thick_m,Waterstop,CouplerBox_Levels,Concrete_m3',
            'DW-01,Primary,6.0,32.0,0.80,2_Sides,B1;B2;B3,153.6',
            'DW-02,Secondary,2.8,32.0,0.80,0_Join,B1;B2;B3,71.7',
            'DW-03,Primary,6.0,32.0,0.80,2_Sides,B1;B2;B3,153.6',
            'DW-04,Corner_L,4.5,32.0,0.80,2_Sides,B1;B2;B3,115.2',
            'DW-05,Secondary,3.0,32.0,0.80,0_Join,B1;B2;B3,76.8'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('building', '4.3'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Level,ColID,Section_mm,Concrete_Grade,Dia_mm,BarCount,Stagger_Zone_mm,Couplers_50pct,Crank_Slope',
            'B2-B1,C01,1000x1000,C50,32,28,650,28,Vertical',
            'L01-L05,C01,900x900,C50,32,24,650,24,1:8_OK',
            'L06-L10,C01,800x800,C45,28,24,600,24,1:7_OK',
            'L11-L18,C01,700x700,C40,25,20,600,20,1:6_OK',
            'L19-L25,C01,600x600,C35,22,16,600,0_Lap,1:6_OK'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('building', '4.4'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Partition,Element,BarNo,Dia_mm,ShapeCode,CutLen_mm,Qty,Weight_kg,Max11700_Check',
            'L02-BEAM-MAIN,BM01,01,25,00,11400,6,263.5,PASS',
            'L02-BEAM-MAIN,BM01,02,25,21,8650,4,133.3,PASS',
            'L02-BEAM-SEC,BS01,03,20,00,9200,4,90.8,PASS_OFFSET_+25mm',
            'L02-BEAM-MAIN,BM01,04,10,51,2240,48,66.3,PASS',
            'L02-SLAB-STUD,S01,05,12,99,220,96,18.7,SHEAR_STUD_RAIL'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('building', '4.6'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'WBS_Category,Floor_Zone,Concrete_m3,Rebar_kg,Couplers_ea,Ratio_kg_m3,RuleOfThumb_Check',
            'Foundation_Mat,B2,1450.0,188500,620,130.0,OK (110-150)',
            'Diaphragm_Wall,B2-B1,1120.0,151200,0,135.0,OK (110-150)',
            'CoreWall_Columns,L01-L10,840.5,176505,960,210.0,OK (160-250)',
            'Transfer_Girder,L04,310.0,88350,440,285.0,OK (240-330)',
            'Typical_Beams_Slabs,L05-L25,3920.0,490000,0,125.0,OK (110-145)'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('building', '4.7'), 'VNC_TW01_PT_Tendons_4_7.csv', {
        name: 'VNC_TW01_PT_Tendons_4_7.csv',
        type: 'CSV Quỹ đạo Cáp PT & Con kê',
        content: [
            'Tendon_ID,Direction,Strands_12.7mm,Span_m,Chair_Support_mm,Chair_Midspan_mm,LiveEnd_Pocket_m,NoDrill_Zone_mm',
            'PT-B01,Banded_X,4x12.7,8.4,185,35,1.25,+-150',
            'PT-B02,Banded_X,4x12.7,8.4,185,35,1.25,+-150',
            'PT-D01,Distributed_Y,3x12.7,8.0,165,55,1.20,+-150',
            'PT-D02,Distributed_Y,3x12.7,8.0,165,55,1.20,+-150',
            'PT-D03,Distributed_Y,3x12.7,8.0,165,55,1.20,+-150'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('building', '4.8'), 'VNC_TW01_TransferGirder_4_8.csv', {
        name: 'VNC_TW01_TransferGirder_4_8.csv',
        type: 'CSV Dầm Chuyển & Cooling Pipe',
        content: [
            'Girder_ID,Section_BxH_mm,Main_Rebar,Layers,Clear_Spacing_mm,Vibrator_Slot_mm,Coupler_Qty,Cooling_Pipe_Dia,Max_DeltaT_C',
            'TG-01,1600x2600,48D36,4,65,120,96,D42,20.0',
            'TG-02,1600x2600,48D36,4,65,120,96,D42,20.0',
            'TG-03,1400x2400,40D32,4,60,110,80,D34,20.0',
            'TG-04,1800x2800,56D40,5,70,120,112,D42,20.0'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('building', '4.9'), 'VNC_TW01_TopDown_4D_4_9.csv', {
        name: 'VNC_TW01_TopDown_4D_4_9.csv',
        type: 'CSV Trình tự Đào Top-Down 4D',
        content: [
            'Phase_ID,Activity_Name,Excavation_Elev_m,Task_Type,WBS_Code,GloryHole_Status,Kingpost_Check',
            'P01,Thi công Tường vây & Cọc Barrett + Cắm Kingpost H400,-32.0,Construct,VNC-SUB-DW-BARR,N/A,Socket 3.0m OK',
            'P02,Đổ Sàn Tầng Trệt B0 (chừa Glory Hole 8x12m),-0.5,Construct,VNC-SUB-SLAB-B0,OPEN_8x12m,0 Clash',
            'P03,Đào đất đợt 1 dưới sàn B0 xuống cốt đáy B1,-4.5,Demolish,VNC-EXC-STAGE1,ACTIVE_CLAMSHELL,0 Clash',
            'P04,Đổ Sàn Hầm B1 & nối Coupler Box tường vây,-4.2,Construct,VNC-SUB-SLAB-B1,OPEN_8x12m,0 Clash',
            'P05,Đào đất đợt 2 xuống cốt đáy B2 & Đài móng,-12.5,Demolish,VNC-EXC-STAGE2,ACTIVE_CLAMSHELL,0 Clash',
            'P06,Đổ Đài móng B3 + Bịt Glory Hole + Bọc cột Kingpost,-12.5,Construct,VNC-SUB-MAT-B3,CLOSED,Permanent Col'
        ].join('\n') + '\n'
    });

    // K6 Advanced Infra upgrades: 6.1 CSV, 6.3 full MCT, 6.5 Temporary Task Type, 6.7 TAB Pset + IDS 1.0 XML, 6.8 full G1–G8
    upsertInput(findLesson('advanced_infra', '6.1'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Cable_ID,Strands_15.2mm,WP_Pylon_X_m,WP_Pylon_Y_m,WP_Pylon_Z_m,WP_Deck_X_m,WP_Deck_Y_m,WP_Deck_Z_m,Chord_Len_m,Unstressed_Cut_Len_m',
            'C01-L,31T15,0.000,6.500,82.400,28.000,11.200,18.500,69.922,69.748',
            'C02-L,37T15,0.000,6.420,84.600,40.000,11.200,18.750,77.193,76.985',
            'C03-L,43T15,0.000,6.340,86.800,52.000,11.200,19.000,85.004,84.762',
            'C04-L,49T15,0.000,6.260,89.000,64.000,11.200,19.250,93.199,92.910'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('advanced_infra', '6.3'), inp => (inp.name || '').endsWith('.mct'), {
        type: 'Midas Civil .MCT (Chạy thật)',
        content: [
            '; InfraBIM Pro Academy v2.5 — Complete Runnable Midas Civil MCT (Cau Ho Voi I33)',
            '*UNIT',
            '  KN, M, KJ, C',
            '*MATERIAL',
            '  1, CONC, C50_I33_Girder, 0, 0, , C, NO, 0.05, 1, USER, 0, 0, 3.70e7, 0.20, 1.0e-5, 25.0, 0',
            '  2, CONC, C35_DeckSlab,   0, 0, , C, NO, 0.05, 1, USER, 0, 0, 3.35e7, 0.20, 1.0e-5, 25.0, 0',
            '*SECTION',
            '  1, PSC, I33_Precast, CC, 0, 0, 0, 0, 0, 0, YES, USER, 0.642, 0.215, 0.042, 0.018',
            '*NODE',
            '  1,  0.000, 0.000, 12.500',
            '  2,  8.250, 0.000, 12.706',
            '  3, 16.500, 0.000, 12.912',
            '  4, 24.750, 0.000, 13.119',
            '  5, 33.000, 0.000, 13.325',
            '  101,  0.000, 0.000, 11.450',
            '  105, 33.000, 0.000, 12.275',
            '*ELEMENT',
            '  1, BEAM, 1, 1, 1, 2, 0',
            '  2, BEAM, 1, 1, 2, 3, 0',
            '  3, BEAM, 1, 1, 3, 4, 0',
            '  4, BEAM, 1, 1, 4, 5, 0',
            '*CONSTRAINT',
            '  101, 111000, ',
            '  105, 011000, ',
            '*RIGIDLINK',
            '  1, 111111, 101',
            '  5, 111111, 105',
            '*ENDDATA'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('advanced_infra', '6.5'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Task_ID,Task_Name,Task_Type,WBS_SearchSet,Planned_Start,Planned_End,Equipment_Check',
            'TW-01,Đóng vòng vây Cừ Larsen IV Mố M1,Temporary,TEMP-M1-COFFERDAM,2026-10-01,2026-11-25,Rộng >=1.2m ngoài bệ',
            'TW-02,Lắp hệ khung chống Strut H350,Temporary,TEMP-M1-STRUT,2026-10-10,2026-11-20,0 Clash thép chờ thân mố',
            'TW-03,Đổ bê tông Bệ & Thân Mố M1,Construct,BR01-M1-SUB,2026-10-18,2026-11-15,C30 Bê tông thương phẩm',
            'TW-04,Lao lắp 16 phiến Dầm I33 (68T),Temporary,TEMP-CRANE-250T,2026-12-01,2026-12-08,Boom Radius <= 18m',
            'TW-05,Lắp đặt Dầm I33 Nhịp 1,Construct,BR01-SP01-GIRD,2026-12-01,2026-12-08,Khớp gối cao su',
            'TW-06,Tháo dỡ cầu tạm & Phá dỡ cầu cũ,Demolish,DEMO-OLD-BRIDGE,2027-01-05,2027-01-20,An toàn tĩnh không'
        ].join('\n') + '\n'
    });
    upsertInput(findLesson('advanced_infra', '6.7'), inp => (inp.name || '').endsWith('.txt'), {
        name: 'Pset_Bridge_IFC43_Mapping_6_7.txt',
        type: 'TXT Mapping IFC 4.3 (Chuẩn TAB)',
        content: [
            '# Revit User-Defined Property Set Mapping (TAB-delimited — IFC 4.3 ADD2)',
            'PropertySet:\tPset_InfraBIM_BridgeCommon\tI\tIfcPile,IfcFooting,IfcColumn,IfcBeam,IfcWall,IfcSlab,IfcBearing',
            '\tHTC_WBS_PourSeq\tText\tHTC_WBS_PourSeq',
            '\tHTC_Uniclass_Ss\tText\tHTC_Uniclass_Ss',
            '\tHTC_Concrete_Grade\tText\tHTC_Concrete_Grade',
            '\tDesign_Standard\tText\tTCVN_11823_2017'
        ].join('\n') + '\n',
        mime: 'text/plain',
        bom: false
    });
    upsertInput(findLesson('advanced_infra', '6.7'), 'InfraBIM_Bridge_Audit_6_7.ids', {
        name: 'InfraBIM_Bridge_Audit_6_7.ids',
        type: 'buildingSMART IDS 1.0 (.ids XML)',
        content: `<?xml version="1.0" encoding="UTF-8"?>
<ids xmlns="http://standards.buildingsmart.org/IDS" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://standards.buildingsmart.org/IDS http://standards.buildingsmart.org/IDS/1.0/ids.xsd">
  <info>
    <title>InfraBIM Pro Academy v2.5 — IFC 4.3 Bridge QA/QC Audit Rules</title>
    <copyright>InfraBIM Pro Academy</copyright>
    <version>1.0</version>
    <description>Kiểm định tự động mã WBS, Uniclass và Mác Bê tông trên mô hình cầu IFC 4.3 (BIMcollab Zoom / Solibri / Bonsai).</description>
    <date>2026-12-14</date>
  </info>
  <specifications>
    <specification name="01_No_BuildingElementProxy" ifcVersion="IFC4X3_ADD2" description="Cấm sử dụng IfcBuildingElementProxy cho các cấu kiện cầu chính">
      <applicability minOccurs="0" maxOccurs="unbounded">
        <entity><name><simpleValue>IFCPILE</simpleValue></name></entity>
      </applicability>
      <requirements>
        <property dataType="IFCTEXT" cardinality="required">
          <propertySet><simpleValue>Pset_InfraBIM_BridgeCommon</simpleValue></propertySet>
          <baseName><simpleValue>HTC_WBS_PourSeq</simpleValue></baseName>
          <value><xs:restriction base="xs:string"><xs:pattern value="BR[0-9]{2}-[A-Z0-9]+-[A-Z0-9-]+"/></xs:pattern></xs:restriction></value>
        </property>
        <property dataType="IFCTEXT" cardinality="required">
          <propertySet><simpleValue>Pset_InfraBIM_BridgeCommon</simpleValue></propertySet>
          <baseName><simpleValue>HTC_Uniclass_Ss</simpleValue></baseName>
          <value><xs:restriction base="xs:string"><xs:pattern value="Ss_[0-9]{2}_[0-9]{2}.*"/></xs:pattern></xs:restriction></value>
        </property>
        <property dataType="IFCTEXT" cardinality="required">
          <propertySet><simpleValue>Pset_InfraBIM_BridgeCommon</simpleValue></propertySet>
          <baseName><simpleValue>HTC_Concrete_Grade</simpleValue></baseName>
        </property>
      </requirements>
    </specification>
  </specifications>
</ids>\n`,
        mime: 'application/xml',
        bom: false
    });

    // Restore missing Gate G3 in 6.8 Capstone Checklist (full G1 -> G8!)
    upsertInput(findLesson('advanced_infra', '6.8'), inp => (inp.name || '').endsWith('.csv'), {
        content: [
            'Gate,Deliverable,Target_KPI,Status',
            'G1,BEP + MIDP + Bridge_Template.rte + HTC_SharedParameters.txt,100% chuẩn ISO 19650-2 (7-field naming),TODO',
            'G2,Federated Model (Master_VN2000 + Sub + Super + Rebar),Dung lượng <250MB/file; Warnings <100; 0 Imported CAD,TODO',
            'G3,Mô hình LOD 350 khớp tọa độ VN-2000 + Đá kê gối + Địa tầng Toposolid,Sai số tọa độ <=1mm; H_Pedestal >=150mm; Ngàm đá >=3D,TODO',
            'G4,Cốt thép LOD 400 + Coupler + Ống gen PT,0 Clash PT-Rebar; khe đầm dùi đạt chuẩn; Bar Length <=11.7m,TODO',
            'G5,01 Công cụ Dynamo Player (.dyn) hoặc pyRevit (.pushbutton),Chạy thành công thực tế không lỗi Engine/Transaction,TODO',
            'G6,Báo cáo Clash Navisworks (BCF) + Video 4D TimeLiner,0 Clash P1 tồn đọng; đủ Construct/Temporary Task Types,TODO',
            'G7,Bộ Bản vẽ Thi công PDF/DWG (Shared Coords) + Đối soát BOQ 5D,Sai số BOQ <2% so với 06.THKL; đủ nhãn WBS/Uniclass,TODO',
            'G8,Hồ sơ OpenBIM IFC 4.3 + IDS 1.0 Audit + Model Health,0 Proxy; 100% Psets PASS IDS 1.0; Health Score >=90/100,TODO'
        ].join('\n') + '\n'
    });
})();
