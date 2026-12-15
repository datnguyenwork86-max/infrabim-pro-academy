// InfraBIM Pro Academy v3.5 — Course 7: C# .NET 8 Revit API & Commercial Bridge Add-in Development (12 Lessons: 7.1 -> 7.12)
// 100% Bridge-Adapted on Vietnam Real Bridge Dossiers (Cầu Hố Voi 1x33m B=25m, Cầu Suối Chợ Nhánh 2, Cầu Hộp Đúc Hẫng)
// Built strictly for Revit 2024–2027 (.NET 8.0-windows + multi-target net48, ElementId.Value Int64, UnitTypeId, SpecTypeId, Floor.Create, BarModelDiameter)
(function injectCourse7CSharpBridgeAPI() {
    if (typeof COURSES === 'undefined') return;
    if (COURSES.some(c => c.id === 'csharp_api')) return;

    // -------------------------------------------------------------------------
    // 1. Add 3 Bespoke C# .NET 8 Bridge API SVG Diagrams onto window.EXTRA_SVGS
    // -------------------------------------------------------------------------
    window.EXTRA_SVGS = window.EXTRA_SVGS || {};
    window.EXTRA_SVGS.csharp_net8_arch = `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
            <rect width="640" height="215" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="320" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">KIẾN TRÚC MULTI-TARGET C# ADD-IN CẦU ĐƯỜNG (REVIT 2024–2027)</text>
            <rect x="20" y="42" width="180" height="150" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
            <text x="110" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">1. SDK-STYLE .CSPROJ</text>
            <text x="32" y="86" font-size="10" fill="#334155">• TargetFrameworks:</text>
            <text x="40" y="102" font-size="10" font-weight="700" fill="#0f766e">net48 (Revit 2024)</text>
            <text x="40" y="118" font-size="10" font-weight="700" fill="#047857">net8.0-windows (25–27)</text>
            <text x="32" y="140" font-size="10" fill="#334155">• Nice3point.Revit.Api</text>
            <text x="32" y="156" font-size="10" fill="#334155">• UseWPF = true</text>
            <text x="32" y="172" font-size="10" fill="#334155">• #if REVIT2025_OR_GREATER</text>
            <path d="M204 115 L228 115" stroke="#059669" stroke-width="2" marker-end="url(#arr)"/>
            <rect x="232" y="42" width="176" height="150" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
            <text x="320" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">2. INFRABIM.CORE.DLL</text>
            <text x="244" y="86" font-size="10" fill="#334155">• VN-2000 Transform Utils</text>
            <text x="244" y="103" font-size="10" fill="#334155">• BridgeSelectionFilters</text>
            <text x="244" y="120" font-size="10" fill="#334155">• Solid Boolean Formwork</text>
            <text x="244" y="137" font-size="10" fill="#334155">• Pier/Cap Rebar Engine</text>
            <text x="244" y="154" font-size="10" fill="#334155">• IFailuresPreprocessor</text>
            <text x="244" y="171" font-size="10" fill="#1e40af" font-weight="700">100% UnitTypeId / Int64</text>
            <path d="M412 115 L436 115" stroke="#2563eb" stroke-width="2"/>
            <rect x="440" y="42" width="180" height="150" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
            <text x="530" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">3. RIBBON &amp; .BUNDLE</text>
            <text x="452" y="86" font-size="10" fill="#334155">• IExternalApplication</text>
            <text x="452" y="103" font-size="10" fill="#334155">• WPF MVVM + ProgressBar</text>
            <text x="452" y="120" font-size="10" fill="#334155">• IUpdater + ExternalEvent</text>
            <text x="452" y="137" font-size="10" fill="#334155">• PackageContents.xml</text>
            <text x="452" y="154" font-size="10" fill="#334155">• Inno Setup / WiX MSI</text>
            <text x="452" y="171" font-size="10" fill="#92400e" font-weight="700">Chạy 1-click mọi máy BIM</text>
        </svg>`;

    window.EXTRA_SVGS.csharp_bridge_formwork = `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
            <rect width="640" height="215" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="320" y="23" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">THUẬT TOÁN BÓC VÁN KHUÔN XÀ MŨ TRỤ T1 BẰNG FACE NORMAL + BOOLEAN</text>
            <rect x="28" y="46" width="210" height="44" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
            <text x="133" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Xà mũ Trụ T1 (Pier Cap)</text>
            <line x1="28" y1="46" x2="238" y2="46" stroke="#ef4444" stroke-width="3.5" stroke-dasharray="6,3"/>
            <text x="133" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Mặt đỉnh: Normal.Z &gt; 0.1 → LOẠI (Không ván khuôn)</text>
            <rect x="65" y="90" width="46" height="92" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
            <rect x="155" y="90" width="46" height="92" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
            <text x="88" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Thân 1</text>
            <text x="178" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Thân 2</text>
            <line x1="28" y1="90" x2="65" y2="90" stroke="#10b981" stroke-width="4"/>
            <line x1="111" y1="90" x2="155" y2="90" stroke="#10b981" stroke-width="4"/>
            <line x1="201" y1="90" x2="238" y2="90" stroke="#10b981" stroke-width="4"/>
            <line x1="65" y1="90" x2="111" y2="90" stroke="#f59e0b" stroke-width="4.5"/>
            <line x1="155" y1="90" x2="201" y2="90" stroke="#f59e0b" stroke-width="4.5"/>
            <text x="133" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">Xanh: Đáy hẫng (TÍNH) | Cam: Vùng tiếp xúc 2 thân trụ (TRỪ ĐI)</text>
            <rect x="268" y="46" width="348" height="148" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
            <text x="282" y="68" font-size="11" font-weight="800" fill="#065f46">Pipeline Revit API C# .NET 8 (Sai số &lt; 0.5%):</text>
            <text x="282" y="88" font-size="10" fill="#1e293b">1. Trích Solid thực (ComputeReferences = true) của Xà mũ</text>
            <text x="282" y="106" font-size="10" fill="#1e293b">2. Lọc PlanarFace / CylindricalFace: Normal.Z &lt;= 0.01</text>
            <text x="282" y="124" font-size="10" fill="#1e293b">3. Tìm cấu kiện chạm qua BoundingBoxIntersectsFilter</text>
            <text x="282" y="142" font-size="10" fill="#1e293b">4. ExecuteBooleanOperation(SolidCap, SolidStem, Difference)</text>
            <text x="282" y="160" font-size="10" fill="#1e293b">5. Đổi ft² → m² bằng UnitTypeId.SquareMeters</text>
            <text x="282" y="180" font-size="10" font-weight="800" fill="#047857">→ Ghi HTC_Formwork_m2 + DirectShape kiểm chứng trực quan!</text>
        </svg>`;

    window.EXTRA_SVGS.csharp_dmu_modeless = `<svg viewBox="0 0 640 215" class="w-full max-w-[640px] h-auto font-sans">
            <rect width="640" height="215" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="320" y="23" text-anchor="middle" font-size="13" font-weight="800" fill="#1e1b4b">CƠ CHẾ ĐỒNG BỘ THỜI GIAN THỰC: IUPDATER (DMU) &amp; MODELESS EXTERNAL EVENT</text>
            <rect x="20" y="42" width="286" height="152" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/>
            <text x="163" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">A. IUpdater (Dynamic Model Update)</text>
            <text x="32" y="84" font-size="10" fill="#334155">1. Kỹ sư dịch chuyển Mố M1 / đổi cao độ Đá kê gối</text>
            <text x="32" y="102" font-size="10" fill="#334155">2. Revit Trigger phát sự kiện ChangeTypeGeometry</text>
            <text x="32" y="120" font-size="10" fill="#334155">3. Execute(UpdaterData) tự động chạy TRONG Transaction</text>
            <text x="32" y="138" font-size="10" fill="#334155">4. Cập nhật ngay VN2000_E, VN2000_N &amp; H_Pedestal</text>
            <text x="32" y="160" font-size="10" font-weight="700" fill="#4338ca">⚠ Bắt buộc lưu trạng thái ON/OFF vào JSON Settings</text>
            <text x="32" y="177" font-size="10" font-weight="700" fill="#4338ca">⚠ KHÔNG mở Transaction mới bên trong Execute()!</text>
            <rect x="334" y="42" width="286" height="152" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
            <text x="477" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">B. Modeless WPF + IExternalEventHandler</text>
            <text x="346" y="84" font-size="10" fill="#334155">1. Cửa sổ WPF Show() nổi tự do (vẫn xoay 3D Cầu được)</text>
            <text x="346" y="102" font-size="10" fill="#334155">2. Nút bấm trên WPF KHÔNG gọi Transaction trực tiếp!</text>
            <text x="346" y="120" font-size="10" fill="#334155">3. WPF gán tham số → gọi ExternalEvent.Raise()</text>
            <text x="346" y="138" font-size="10" fill="#334155">4. Revit gọi Handler.Execute(UIApplication) an toàn</text>
            <text x="346" y="160" font-size="10" font-weight="700" fill="#047857">✔ Tránh 100% crash InvalidOperationException</text>
            <text x="346" y="177" font-size="10" font-weight="700" fill="#047857">✔ Trải nghiệm mượt như Add-in thương mại Autodesk</text>
        </svg>`;

    // -------------------------------------------------------------------------
    // 2. Self-Generated Bridge C# .NET 8 / WPF / Bundle Assets (shared with Starter Pack v3.5)
    // -------------------------------------------------------------------------
    const CSPROJ_MULTI_TARGET = `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <!-- InfraBIM Pro Academy v3.5 — Multi-Target Bridge Add-in (Revit 2024 net48 + Revit 2025/2026/2027 net8.0-windows) -->
    <TargetFrameworks>net48;net8.0-windows</TargetFrameworks>
    <UseWPF>true</UseWPF>
    <PlatformTarget>x64</PlatformTarget>
    <LangVersion>latest</LangVersion>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <AssemblyName>InfraBIM.BridgeSuite</AssemblyName>
    <RootNamespace>InfraBIM.BridgeSuite</RootNamespace>
    <Configurations>Debug_R24;Debug_R25;Debug_R26;Debug_R27;Release_All</Configurations>
  </PropertyGroup>

  <PropertyGroup Condition="'$(TargetFramework)' == 'net48'">
    <DefineConstants>$(DefineConstants);REVIT2024</DefineConstants>
  </PropertyGroup>
  <PropertyGroup Condition="'$(TargetFramework)' == 'net8.0-windows'">
    <DefineConstants>$(DefineConstants);REVIT2025_OR_GREATER</DefineConstants>
  </PropertyGroup>

  <ItemGroup Condition="'$(TargetFramework)' == 'net48'">
    <PackageReference Include="Nice3point.Revit.Api.RevitAPI" Version="2024.*" PrivateAssets="all" />
    <PackageReference Include="Nice3point.Revit.Api.RevitAPIUI" Version="2024.*" PrivateAssets="all" />
  </ItemGroup>

  <ItemGroup Condition="'$(TargetFramework)' == 'net8.0-windows'">
    <PackageReference Include="Nice3point.Revit.Api.RevitAPI" Version="2026.*" PrivateAssets="all" />
    <PackageReference Include="Nice3point.Revit.Api.RevitAPIUI" Version="2026.*" PrivateAssets="all" />
  </ItemGroup>
</Project>
`;

    const ADDIN_MANIFEST = `<?xml version="1.0" encoding="utf-8"?>
<RevitAddIns>
  <AddIn Type="Application">
    <Name>InfraBIM Bridge Suite v3.5</Name>
    <Assembly>InfraBIM_BridgeSuite\\InfraBIM.BridgeSuite.dll</Assembly>
    <FullClassName>InfraBIM.BridgeSuite.App.InfraBIMRibbonApp</FullClassName>
    <AddInId>8F4A9C21-3B7D-4E62-A915-7C8E2F41B350</AddInId>
    <VendorId>INFRABIM</VendorId>
    <VendorDescription>InfraBIM Pro Academy - Bridge BIM Automation Suite</VendorDescription>
  </AddIn>
</RevitAddIns>
`;

    const CORE_HELPERS_CS = `using System;
using System.Collections.Generic;
using System.Linq;
using Autodesk.Revit.DB;

namespace InfraBIM.BridgeSuite.Core
{
    /// <summary>
    /// InfraBIM Pro Academy v3.5 — Core Extension Methods &amp; Compatibility Layer (Revit 2024–2027)
    /// Khong dung DisplayUnitType, khong dung ElementId.IntegerValue, khong dung NewFloor!
    /// </summary>
    public static class BridgeCoreExtensions
    {
        // 1. Cross-version ElementId Int64 (Revit 2024–2027 safe)
        public static long GetIdValue(this ElementId id)
        {
#if REVIT2025_OR_GREATER
            return id.Value;
#else
            return id.Value; // Revit 2024+ da ho tro .Value (Int64)
#endif
        }

        // 2. UnitUtils chuan Revit 2022–2027 (UnitTypeId)
        public static double MmToFeet(this double mm)
            => UnitUtils.ConvertToInternalUnits(mm, UnitTypeId.Millimeters);

        public static double MetersToFeet(this double meters)
            => UnitUtils.ConvertToInternalUnits(meters, UnitTypeId.Meters);

        public static double FeetToMeters(this double feet)
            => UnitUtils.ConvertFromInternalUnits(feet, UnitTypeId.Meters);

        public static double SqFeetToSqMeters(this double sqFeet)
            => UnitUtils.ConvertFromInternalUnits(sqFeet, UnitTypeId.SquareMeters);

        public static double CuFeetToCuMeters(this double cuFeet)
            => UnitUtils.ConvertFromInternalUnits(cuFeet, UnitTypeId.CubicMeters);

        // 3. Quy doi toa do VN-2000 (East_Y, North_X, Elev_Z in meters) -> Internal XYZ (feet)
        public static XYZ Vn2000ToInternal(this Document doc, double eastMeters, double northMeters, double elevMeters)
        {
            var sharedPt = new XYZ(eastMeters.MetersToFeet(), northMeters.MetersToFeet(), elevMeters.MetersToFeet());
            Transform totalTf = doc.ActiveProjectLocation.GetTotalTransform();
            return totalTf.OfPoint(sharedPt);
        }

        // 4. Trich tat ca Solid co the tich > 0 cua cau kien Cau (ke ca FamilyInstance co GeometryInstance)
        public static List<Solid> GetAllSolids(this Element elem, View? view = null)
        {
            var result = new List<Solid>();
            var opt = new Options
            {
                ComputeReferences = true,
                IncludeNonVisibleObjects = false,
                DetailLevel = ViewDetailLevel.Fine
            };
            if (view != null) opt.View = view;

            GeometryElement? geom = elem.get_Geometry(opt);
            if (geom == null) return result;

            foreach (GeometryObject gObj in geom)
            {
                if (gObj is Solid s && s.Volume > 1e-6) result.Add(s);
                else if (gObj is GeometryInstance gi)
                {
                    foreach (GeometryObject instObj in gi.GetInstanceGeometry())
                    {
                        if (instObj is Solid s2 && s2.Volume > 1e-6) result.Add(s2);
                    }
                }
            }
            return result;
        }
    }
}
`;

    const PACKAGE_CONTENTS_XML = `<?xml version="1.0" encoding="utf-8"?>
<ApplicationPackage SchemaVersion="1.0" AutodeskProduct="Revit"
  ProductType="Application" Name="InfraBIM Bridge Suite"
  AppVersion="3.5.0" ProductCode="{6A2E8F10-4D31-4B55-9E12-3501ABCD9026}"
  Author="InfraBIM Pro Academy" Description="Bo Add-in C# .NET 8 Tu Dong Hoa BIM Cau Duong (Revit 2024-2027)">
  <CompanyDetails Name="InfraBIM Pro Academy" Url="https://infrabim.netlify.app/" Email="support@infrabim.vn"/>
  <Components Description="Revit 2024 (.NET Framework 4.8)">
    <RuntimeRequirements OS="Win64" Platform="Revit" SeriesMin="R2024" SeriesMax="R2024"/>
    <ComponentEntry AppName="InfraBIMBridge2024" Version="3.5.0"
      ModuleName="./Contents/2024/InfraBIM_BridgeSuite.addin" AppDescription="Bridge Add-in R2024"/>
  </Components>
  <Components Description="Revit 2025-2027 (.NET 8.0-windows)">
    <RuntimeRequirements OS="Win64" Platform="Revit" SeriesMin="R2025" SeriesMax="R2027"/>
    <ComponentEntry AppName="InfraBIMBridgeNet8" Version="3.5.0"
      ModuleName="./Contents/Net8/InfraBIM_BridgeSuite.addin" AppDescription="Bridge Add-in R2025-2027"/>
  </Components>
</ApplicationPackage>
`;

    const BRIDGE_DMU_JSON = JSON.stringify({
        updaterGuid: "9C31B04E-7F12-4A88-B521-4098E2A6D711",
        enabled: true,
        bridgeProject: "Cau_Ho_Voi_1x33m_B25m",
        syncParameters: {
            eastParam: "HTC_VN2000_East_Y",
            northParam: "HTC_VN2000_North_X",
            elevParam: "HTC_Elev_HonDau_Z",
            pedestalHeightParam: "H_Pedestal_mm"
        },
        toleranceMm: 0.5,
        autoWarnIfExceedsMm: 10.0
    }, null, 2);

    window.V35_CSHARP_ASSETS = {
        CSPROJ_MULTI_TARGET,
        ADDIN_MANIFEST,
        CORE_HELPERS_CS,
        PACKAGE_CONTENTS_XML,
        BRIDGE_DMU_JSON
    };

    const bridgeDxf = () => (window.V35_BRIDGE_API_ASSETS && window.V35_BRIDGE_API_ASSETS.BRIDGE_CAD_DXF) || '0\nEOF\n';
    const bridgeGenPy = () => (window.V35_BRIDGE_API_ASSETS && window.V35_BRIDGE_API_ASSETS.GENERATE_BRIDGE_TEST_MODEL_PY) || '# Run Lesson 1.0 script';
    const bridgeFwCsv = () => (window.V35_BRIDGE_API_ASSETS && window.V35_BRIDGE_API_ASSETS.EXPECTED_BRIDGE_FORMWORK_CSV) || '';
    const pierRebarCsv = () => (window.V35_BRIDGE_API_ASSETS && window.V35_BRIDGE_API_ASSETS.PIER_T1_REBAR_SPECS_CSV) || '';

    // -------------------------------------------------------------------------
    // 3. COURSE 7 DEFINITION: 4 MODULES · 12 LESSONS (7.1 -> 7.12)
    // -------------------------------------------------------------------------
    const course7CSharp = {
        id: 'csharp_api',
        badge: 'KHÓA 7 · C# .NET 8 ADD-IN CẦU ĐƯỜNG',
        title: 'C# .NET 8 Revit API & Phát Triển Add-in Cầu Đường Thương Mại',
        shortTitle: 'C# .NET 8 Add-in Cầu',
        level: 'pyRevit / Kỹ sư Cầu → BIM Software Engineer',
        theme: 'emerald',
        icon: 'fa-code',
        desc: 'Khóa học lập trình Add-in C# .NET 8 chuyên sâu 100% Cầu Đường ({lessonCount} bài · Revit 2024–2027): biên dịch Multi-target DLL, giao diện WPF MVVM + ProgressBar, 4 đồ án Add-in dựng Cọc/Trụ từ CAD Cầu, rải Thép Thân Trụ & Xà mũ, bóc Ván khuôn Boolean, Auto-Tag VN-2000, DMU/Modeless và đóng gói .bundle thương mại.',
        tags: ['C# .NET 8 Multi-Target', 'WPF MVVM & ProgressBar', 'CAD → Cọc/Trụ Cầu', 'Thép Trụ & Xà Mũ C#', 'Ván Khuôn Boolean', 'IUpdater & .bundle'],
        sandboxSub: 'Mô phỏng Multi-Target .NET 8 & Ván Khuôn / Thép Trụ Cầu C#',
        refSub: '10 Giao diện C# Revit API 2025–2027 Cốt Lõi',
        reference: [
            { name: 'IExternalCommand + [Transaction(Manual)]', desc: 'Điểm vào chuẩn cho mọi lệnh Add-in Cầu Đường chạy trong Transaction kiểm soát tường minh.', snippet: 'public Result Execute(ExternalCommandData data, ref string msg, ElementSet els)' },
            { name: 'ElementId.Value (Int64 — Revit 2024–2027)', desc: 'Thay thế hoàn toàn thuộc tính IntegerValue đã bị xóa bỏ từ Revit 2024+.', snippet: 'long id = elem.Id.Value; // Int64 an toàn tuyệt đối' },
            { name: 'UnitUtils + UnitTypeId', desc: 'Quy đổi chính xác mét/mm/m²/m³ sang đơn vị nội bộ Feet của Revit.', snippet: 'UnitUtils.ConvertToInternalUnits(mm, UnitTypeId.Millimeters)' },
            { name: 'Floor.Create(doc, loops, typeId, levelId)', desc: 'Hàm dựng Bê tông lót / Bệ móng / Bản mặt cầu chuẩn Revit 2022–2027.', snippet: 'Floor.Create(doc, new List<CurveLoop>{ loop }, floorTypeId, levelId)' },
            { name: 'ISelectionFilter + PickObjects', desc: 'Khóa vùng chọn chỉ nhận đúng Mố/Trụ/Dầm/Cọc cầu hoặc ImportInstance CAD.', snippet: 'uidoc.Selection.PickObjects(ObjectType.Element, new BridgePierFilter())' },
            { name: 'IFailuresPreprocessor', desc: 'Tự động nuốt cảnh báo Join/Duplicate khi chạy Auto-Join hàng nghìn cấu kiện cầu.', snippet: 'failuresAccessor.DeleteWarning(fmsg); return FailureProcessingResult.Continue;' },
            { name: 'BooleanOperationsUtils (Difference)', desc: 'Trừ chính xác diện tích tiếp xúc giữa Xà mũ Trụ T1 và 2 Thân trụ khi bóc ván khuôn.', snippet: 'BooleanOperationsUtils.ExecuteBooleanOperation(capSolid, stemSolid, BooleanOperationsType.Difference)' },
            { name: 'Rebar.CreateFromCurves + BarModelDiameter', desc: 'Tạo cốt thép dọc/đai 3D có tính đường kính gân thực tế để không đụng Cover.', snippet: 'double dModel = barType.BarModelDiameter; // Chuẩn Revit 2022–2027' },
            { name: 'IUpdater (Dynamic Model Update)', desc: 'Tự động cập nhật tọa độ VN-2000 & cao độ Đá kê gối ngay khi kỹ sư dịch chuyển trụ.', snippet: 'UpdaterRegistry.RegisterUpdater(updater); UpdaterRegistry.AddTrigger(...)' },
            { name: 'IExternalEventHandler (Modeless WPF)', desc: 'Gửi lệnh an toàn từ cửa sổ WPF không khóa (Show) vào Main Thread của Revit.', snippet: 'externalEvent.Raise(); // Gọi từ ViewModel WPF, chạy trong Execute(UIApplication)' }
        ],
        modules: [
            // =================================================================
            // MODULE 1: NỀN TẢNG C# .NET 8 & KIẾN TRÚC ADD-IN CẦU ĐƯỜNG (7.1 - 7.3)
            // =================================================================
            {
                name: 'Module 1: Nền Tảng C# .NET 8, Multi-Target & Kiến Trúc Add-in Cầu Đường',
                lessons: [
                    {
                        id: '7.1',
                        title: 'Cài đặt Visual Studio Community, Multi-Target .csproj (net48;net8.0-windows), RevitLookup & GitHub',
                        subtitle: 'Chấm dứt cảnh biên dịch thủ công từng bản Revit: thiết lập giải pháp C# SDK-style tự build song song cho cả Revit 2024 (.NET 4.8) và Revit 2025–2027 (.NET 8.0-windows), gắn RevitLookup soi API và chuẩn hóa Git.',
                        manual: 'Tạo project .NET Framework 4.8 cũ bằng template 2019, copy tay file RevitAPI.dll từ ổ C:\\Program Files khiến đồng đội mở Solution bị lỗi đỏ toàn bộ và Add-in crash ngay trên Revit 2025/2026/2027.',
                        pro: 'Dùng SDK-style .csproj kết hợp NuGet Nice3point.Revit.Api biên dịch Multi-target (net48 + net8.0-windows) chỉ với 1 lệnh dotnet build, phân nhánh #if REVIT2025_OR_GREATER sạch đẹp và đồng bộ 100% qua GitHub.',
                        svg: 'csharp_net8_arch',
                        svgCap: 'Kiến trúc Solution C# Multi-Target chuẩn công nghiệp: 1 mã nguồn → chạy từ Revit 2024 đến Revit 2027',
                        shortcuts: ['dotnet build', 'F5 (Attach Revit)', 'Add-Ins → RevitLookup', 'GitHub .gitignore'],
                        theory: `<p><strong>1. Cuộc cách mạng .NET 8 từ Revit 2025–2027:</strong> Trước Revit 2024, mọi Add-in đều chạy trên <code>.NET Framework 4.8</code> (chỉ Windows, công nghệ cũ 20 năm). Từ <strong>Revit 2025, 2026 và 2027</strong>, Autodesk đã chuyển hoàn toàn lõi Revit sang <strong><code>.NET 8.0-windows</code></strong> (C# 12/13, hiệu năng nhanh gấp 2–3×, hỗ trợ NuGet hiện đại). Một kỹ sư BIM Cầu Đường chuyên nghiệp bắt buộc phải thiết kế <code>.csproj</code> chạy được song song cả 2 thế hệ (<strong>Multi-Target</strong>) vì văn phòng vẫn có thể đang dùng Revit 2024 song song với Revit 2026/2027!</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2 text-xs">
                            <div class="font-extrabold text-emerald-900">Bảng Kiểm Soát 5 Khác Biệt Bắt Buộc Khi Lên Revit 2025–2027:</div>
                            <div class="overflow-x-auto rounded-lg"><table class="w-full text-left border-collapse text-[11px] bg-white rounded-lg overflow-hidden">
                                <thead class="bg-emerald-100 text-emerald-950">
                                    <tr><th class="p-2 border">Hạng mục API</th><th class="p-2 border">Cách cũ (CHẾT ở R2025+)</th><th class="p-2 border">Chuẩn InfraBIM v3.5 (R2024–2027)</th></tr>
                                </thead>
                                <tbody class="text-slate-700">
                                    <tr><td class="p-2 border font-semibold">Runtime</td><td class="p-2 border text-rose-700">net48 only</td><td class="p-2 border text-emerald-700 font-semibold">&lt;TargetFrameworks&gt;net48;net8.0-windows&lt;/TargetFrameworks&gt;</td></tr>
                                    <tr><td class="p-2 border font-semibold">ElementId</td><td class="p-2 border text-rose-700">id.IntegerValue (Int32)</td><td class="p-2 border text-emerald-700 font-semibold">id.Value (Int64) + new ElementId(long)</td></tr>
                                    <tr><td class="p-2 border font-semibold">Đơn vị đo</td><td class="p-2 border text-rose-700">DisplayUnitType.DUT_METERS</td><td class="p-2 border text-emerald-700 font-semibold">UnitTypeId.Meters / SquareMeters / Millimeters</td></tr>
                                    <tr><td class="p-2 border font-semibold">Tạo Sàn / Bệ</td><td class="p-2 border text-rose-700">doc.Create.NewFloor(...)</td><td class="p-2 border text-emerald-700 font-semibold">Floor.Create(doc, curveLoops, typeId, levelId)</td></tr>
                                    <tr><td class="p-2 border font-semibold">Shared Parameter</td><td class="p-2 border text-rose-700">ParameterType &amp; BuiltInParameterGroup</td><td class="p-2 border text-emerald-700 font-semibold">SpecTypeId.Length &amp; GroupTypeId.Data / Structural</td></tr>
                                </tbody>
                            </table></div>
                        </div>
                        <p class="mt-3"><strong>2. Nạp Add-in không cần quyền Admin &amp; Quản lý mã nguồn bằng Git:</strong> Đặt file <code>InfraBIM_BridgeSuite.addin</code> vào <code>%AppData%\\Autodesk\\Revit\\Addins\\2026\\</code> (thư mục User không bị IT khóa). Luôn dùng gói NuGet <code>Nice3point.Revit.Api.RevitAPI</code> với thuộc tính <code>PrivateAssets="all"</code> để KHÔNG copy thừa file DLL nặng 50MB của Revit vào thư mục đầu ra và không bao giờ commit thư mục <code>bin/</code>, <code>obj/</code>, <code>.vs/</code> lên GitHub.</p>`,
                        pitfall: 'Lỗi kinh điển khi cài NuGet RevitAPI mà quên PrivateAssets="all" (hoặc Copy Local = True): thư mục đầu ra sinh ra bản sao RevitAPI.dll làm Revit xung đột bộ nhớ và báo lỗi Cannot cast Element ngay khi mở bản vẽ Cầu Hố Voi!',
                        snippetTitle: 'InfraBIM_Bridge_Addin.csproj',
                        snippet: CSPROJ_MULTI_TARGET,
                        quiz: { q: 'Trong file .csproj Multi-Target cho Add-in Cầu Đường chạy từ Revit 2024 đến Revit 2027, thẻ TargetFrameworks đúng là gì?', opts: ['<TargetFrameworks>net48;net8.0-windows</TargetFrameworks>', '<TargetFramework>net45</TargetFramework>', '<TargetFramework>netstandard2.0</TargetFramework>', '<TargetFramework>net6.0</TargetFramework>'], ans: 0, exp: 'Revit 2024 chạy .NET Framework 4.8 (net48), còn Revit 2025/2026/2027 chạy .NET 8.0-windows với WPF.' },
                        quizzes: [
                            { q: 'Thuộc tính nào trên PackageReference Nice3point.Revit.Api ngăn không cho copy thừa file RevitAPI.dll ra thư mục build?', opts: ['CopyAlways="true"', 'PrivateAssets="all"', 'Exclude="none"', 'PublicKey="true"'], ans: 1, exp: 'PrivateAssets="all" giữ RevitAPI ở mức tham chiếu biên dịch mà không copy DLL trùng lặp vào thư mục Add-in.' },
                            { q: 'Thay vì id.IntegerValue (đã bị xóa ở Revit 2024+), thuộc tính nào trả về mã số 64-bit của ElementId?', opts: ['id.ToInt32()', 'id.Value (kiểu long / Int64)', 'id.RawNumber', 'id.HashCode'], ans: 1, exp: 'Từ Revit 2024 đến 2027, ElementId.Value trả về kiểu Int64 (long) giúp tương thích mô hình cầu lớn.' },
                            { q: 'Thư mục nào nên dùng khi cài file .addin trong lúc lập trình để không bị chặn quyền Administrator của máy công ty?', opts: ['C:\\Windows\\System32\\', '%AppData%\\Autodesk\\Revit\\Addins\\2026\\', 'C:\\Program Files\\Autodesk\\', 'Desktop'], ans: 1, exp: '%AppData%\\Autodesk\\Revit\\Addins\\<Year>\\ nằm trong hồ sơ người dùng nên không đòi quyền Admin.' }
                        ],
                        qaqc: ['Build thành công đồng thời 2 target net48 và net8.0-windows (0 error)', 'File .addin có AddInId GUID duy nhất và trỏ đúng DLL', 'Đã cài RevitLookup cho Revit 2026/2027 và chạy thử script sinh mô hình Cầu test'],
                        video: [
                            { t: '1. Cài Visual Studio 2022 Community (.NET Desktop)', d: 'Chọn đúng Workload .NET Desktop Development, bỏ các gói không cần thiết cho nhẹ ổ đĩa.' },
                            { t: '2. Tạo Solution Multi-Target net48 + net8.0-windows', d: 'Viết file SDK-style .csproj nạp NuGet Nice3point.Revit.Api sạch không phụ thuộc ổ C.' },
                            { t: '3. Khai báo Manifest .addin & Cài RevitLookup', d: 'Tạo GUID mới, đặt vào %AppData%\\Autodesk\\Revit\\Addins\\ và kiểm chứng bằng RevitLookup.' },
                            { t: '4. Chạy Script sinh Mô hình Test Cầu Hố Voi', d: 'Chạy Generate_Bridge_API_TestModel.py để có sẵn mô hình chuẩn phục vụ toàn bộ 12 bài K7.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.1: Khởi tạo Solution C# Multi-Target & Mô hình Lab Cầu Đường',
                            scenario: 'Phòng BIM Cầu của bạn dùng song song Revit 2024 ở văn phòng và Revit 2026/2027 trên máy cá nhân. Hãy dựng khung dự án C# biên dịch 1 lần chạy cả 2 môi trường.',
                            requirements: [
                                'Tải file InfraBIM_Bridge_Addin.csproj và InfraBIM_BridgeSuite.addin, mở bằng Visual Studio 2022 Community.',
                                'Tạo 1 lệnh IExternalCommand đơn giản hiện TaskDialog hiển thị tên dự án cầu hiện tại (doc.Title) và số lượng cấu kiện kết cấu.',
                                'Chạy script Generate_Bridge_API_TestModel.py để sinh mô hình Cầu Test và lưu thành InfraBIM_Bridge_API_Lab_2026.rvt.',
                                'Nộp file .csproj hoặc mã nguồn Command kèm chụp kết quả TaskDialog.'
                            ],
                            deliverable: 'File .csproj + Command C# đầu tiên (hoặc giải trình kiểm chứng .NET 8 Multi-Target).',
                            inputs: [
                                { name: 'InfraBIM_Bridge_Addin.csproj', desc: 'Cấu hình Multi-Target net48 + net8.0-windows chuẩn Revit 2024–2027', content: CSPROJ_MULTI_TARGET },
                                { name: 'InfraBIM_BridgeSuite.addin', desc: 'File Manifest đăng ký Add-in với Revit', content: ADDIN_MANIFEST },
                                { name: 'Generate_Bridge_API_TestModel.py', desc: 'Script pyRevit 1-click sinh mô hình test Cầu Hố Voi / Suối Chợ', content: bridgeGenPy() }
                            ],
                            rubric: {
                                required: ['net8.0-windows', 'UseWPF', 'Nice3point', 'UnitTypeId|ElementId|Value'],
                                forbidden: ['DisplayUnitType', 'IntegerValue', 'NewFloor'],
                                minLength: 140
                            }
                        }
                    },
                    {
                        id: '7.2',
                        title: 'C# OOP, LINQ, Extension Methods & Xây Dựng Thư Viện Lõi InfraBIM.Core.dll cho Cầu Đường',
                        subtitle: 'Chuyển hóa tư duy kỹ sư cầu thành kỹ sư phần mềm: đóng gói mô hình dữ liệu BridgePierInfo / PileCoordinate, lọc dữ liệu siêu tốc bằng LINQ và viết Extension Methods dùng chung toàn bộ 12 bài Add-in.',
                        manual: 'Mỗi khi viết Add-in mới lại copy-paste lại 200 dòng hàm đổi Feet ↔ Mét, đổi VN-2000 và trích Solid từ dự án cũ, khi sửa 1 lỗi phải sửa tay ở 15 file khác nhau.',
                        pro: 'Thiết kế thư viện lõi InfraBIM.Core.dll chuẩn OOP + Static Extension Methods (mm.MmToFeet(), elem.GetAllSolids(), doc.Vn2000ToInternal()) và truy vấn LINQ (Where/GroupBy/OrderBy) gom nhóm BOQ Cầu theo WBS trong 3 dòng code.',
                        svg: 'csharp_net8_arch',
                        svgCap: 'Kiến trúc thư viện lõi InfraBIM.Core.dll tái sử dụng cho toàn bộ chuỗi Add-in Cầu Đường',
                        shortcuts: ['Ctrl+. (Quick Actions)', 'using System.Linq;', 'this double mm (Extension)', 'record / class'],
                        theory: `<p><strong>1. Tại sao C# OOP &amp; LINQ là vũ khí tối thượng cho dự án cầu lớn?</strong> Một cầu dài 1.5km có hơn 80,000 thanh thép và 12,000 cấu kiện bê tông. Viết vòng lặp <code>for</code> lồng nhau kiểu thủ tục sẽ cực kỳ rối rắm và dễ lỗi. C# cung cấp 3 trụ cột giúp mã nguồn Cầu Đường vừa ngắn vừa dễ kiểm toán:</p>
                        <ul class="list-disc pl-5 mt-2 space-y-1.5 text-slate-700 text-xs leading-relaxed">
                            <li><strong>Đóng gói Domain Model (OOP Class / Record):</strong> Tạo các lớp đại diện trực tiếp cho thực thể cầu như <code>BridgePierInfo</code> (chứa <code>PierName</code>, <code>SkewDeg</code>, <code>CapSolid</code>, <code>StemSolids</code>, <code>NetFormworkM2</code>) hay <code>BridgePileSpec</code> (<code>Mark</code>, <code>EastVn2000</code>, <code>NorthVn2000</code>, <code>LengthM</code>).</li>
                            <li><strong>Extension Methods (<code>static class</code> + từ khóa <code>this</code>):</strong> Cho phép gọi tự nhiên như hàm có sẵn của Revit: thay vì viết dài dòng <code>UnitUtils.ConvertToInternalUnits(500.0, UnitTypeId.Millimeters)</code>, bạn chỉ cần viết <code>500.0.MmToFeet()</code> hoặc <code>pier.GetAllSolids()</code>!</li>
                            <li><strong>LINQ (<code>Where</code>, <code>Select</code>, <code>GroupBy</code>, <code>Sum</code>):</strong> Gom tổng thể tích bê tông cầu theo tham biến <code>HTC_WBS_PourSeq</code> chỉ bằng 1 biểu thức LINQ duy nhất, chạy nhanh gấp 10× so với xuất Schedule thủ công.</li>
                        </ul>
                        <div class="mt-3 p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] leading-relaxed">
                            // Gom tổng m3 bê tông Cầu Hố Voi theo WBS bằng 4 dòng LINQ sạch:<br/>
                            var boqByWbs = bridgeElems<br/>
                            &nbsp;&nbsp;.GroupBy(e => e.LookupParameter("HTC_WBS_PourSeq")?.AsString() ?? "UNASSIGNED")<br/>
                            &nbsp;&nbsp;.Select(g => new { Wbs = g.Key, Count = g.Count(), VolM3 = g.Sum(x => x.get_Parameter(BuiltInParameter.HOST_VOLUME_COMPUTED)?.AsDouble().CuFeetToCuMeters() ?? 0) })<br/>
                            &nbsp;&nbsp;.OrderBy(x => x.Wbs).ToList();
                        </div>`,
                        pitfall: 'Bẫy NullReferenceException kinh điển khi dùng LINQ với Revit API: gọi thẳng e.LookupParameter("HTC_WBS_PourSeq").AsString() mà không dùng toán tử null-conditional ?. sẽ làm văng Add-in ngay khi gặp 1 cấu kiện quên gán Shared Parameter!',
                        snippetTitle: 'InfraBIM_Core_Helpers_Revit2026.cs',
                        snippet: CORE_HELPERS_CS,
                        quiz: { q: 'Từ khóa nào trong C# đặt trước tham số đầu tiên của một static method để biến nó thành Extension Method (ví dụ: 500.0.MmToFeet())?', opts: ['ref', 'this', 'out', 'virtual'], ans: 1, exp: 'Đặt từ khóa this trước kiểu dữ liệu tham số đầu tiên (public static double MmToFeet(this double mm)) giúp gọi trực tiếp trên biến double.' },
                        quizzes: [
                            { q: 'Khi trích Solid của một FamilyInstance (như Trụ cầu hoặc Dầm I33), ngoài kiểm tra gObj is Solid ta cần xử lý thêm kiểu hình học nào?', opts: ['GeometryInstance → GetInstanceGeometry()', 'Chỉ cần gObj is Line', 'TextNote', 'ViewPlan'], ans: 0, exp: 'FamilyInstance lưu hình học bên trong GeometryInstance; cần gọi GetInstanceGeometry() để lấy đúng Solid đã biến đổi theo vị trí thực tế.' },
                            { q: 'Cách tránh NullReferenceException an toàn nhất khi đọc Shared Parameter bằng LINQ trong C# là gì?', opts: ['Bỏ qua Try/Catch', 'Dùng toán tử null-conditional ?. và null-coalescing ?? (ví dụ: p?.AsString() ?? "")', 'Ép kiểu (string)p', 'Chỉ chạy trên 1 cấu kiện'], ans: 1, exp: 'Toán tử ?. và ?? xử lý gọn trường hợp tham biến không tồn tại hoặc chưa có giá trị.' },
                            { q: 'Lợi ích lớn nhất của việc tách thư viện lõi InfraBIM.Core.dll dùng chung cho toàn bộ Add-in Cầu Đường là gì?', opts: ['Tăng dung lượng ổ cứng', 'Đóng gói tập trung VN-2000, UnitUtils, Solid Helpers ở 1 nơi — sửa 1 lần cập nhật toàn bộ 12 Add-in', 'Bắt buộc để Revit khởi động', 'Thay thế hoàn toàn Transaction'], ans: 1, exp: 'Tái sử dụng mã lõi giúp bảo trì nhanh, đồng nhất công thức quy đổi đơn vị và giảm 70% mã lặp.' }
                        ],
                        qaqc: ['Mọi hàm quy đổi đơn vị dùng UnitTypeId (0 dùng hằng số chia 304.8 cứng)', 'GetAllSolids() xử lý đủ cả Solid trực tiếp lẫn GeometryInstance', 'Truy vấn LINQ có bảo vệ null ?. / ?? và sắp xếp theo mã WBS'],
                        video: [
                            { t: '1. Thiết kế Lớp Domain Model Cầu Đường', d: 'Định nghĩa BridgeElementDto & PierGeometryInfo chứa đầy đủ thông số kỹ thuật.' },
                            { t: '2. Viết BridgeCoreExtensions.cs (UnitUtils + Int64)', d: 'Tạo tập Extension Methods MmToFeet, CuFeetToCuMeters, GetIdValue an toàn Revit 2024–2027.' },
                            { t: '3. Hàm trích Solid đa tầng cho Family Cầu', d: 'Duyệt GeometryElement kết hợp GeometryInstance lấy trọn vẹn khối 3D của Dầm/Trụ.' },
                            { t: '4. Thực chiến LINQ GroupBy tổng hợp BOQ Cầu Hố Voi', d: 'Tính nhanh tổng m³ từng đợt đổ và phát hiện ngay cấu kiện trống mã WBS.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.2: Xây dựng Extension Methods & LINQ BOQ Cầu Hố Voi',
                            scenario: 'Viết lớp tĩnh BridgeCoreExtensions chuẩn Revit 2026 và viết hàm LINQ tổng hợp thể tích bê tông (m³) phân theo mã HTC_WBS_PourSeq, tự lọc bỏ cấu kiện có Volume == 0.',
                            requirements: [
                                'Dùng UnitUtils + UnitTypeId.CubicMeters (không chia tay cho 35.3147).',
                                'Cài đặt phương thức mở rộng GetAllSolids(this Element elem) lấy được cả Solid của FamilyInstance.',
                                'Dùng LINQ GroupBy + Sum có toán tử ?. và ?? chống NullReferenceException.'
                            ],
                            deliverable: 'Mã nguồn C# BridgeCoreExtensions.cs + hàm LINQ tổng hợp BOQ Cầu.',
                            inputs: [
                                { name: 'InfraBIM_Core_Helpers_Revit2026.cs', desc: 'Bộ Extension Methods lõi chuẩn Revit 2024–2027', content: CORE_HELPERS_CS },
                                { name: 'starter_7_2.cs', desc: 'Khung bài tập LINQ BOQ Cầu Hố Voi', content: `using System.Linq;\nusing Autodesk.Revit.DB;\nusing InfraBIM.BridgeSuite.Core;\n\n// TODO: Viet ham GetBridgeBoqByWbs(Document doc) dung LINQ GroupBy theo HTC_WBS_PourSeq\n` }
                            ],
                            rubric: {
                                required: ['UnitTypeId', 'GroupBy', 'GetAllSolids|GeometryInstance', 'this '],
                                forbidden: ['DisplayUnitType', 'IntegerValue'],
                                minLength: 140
                            }
                        }
                    },
                    {
                        id: '7.3',
                        title: 'IExternalCommand, ISelectionFilter, FilteredElementCollector & Debug Attach to Process trên Cầu Hố Voi',
                        subtitle: 'Làm chủ 4 kỹ năng thao tác mô hình tốc độ cao trong C#: khóa vùng chọn đúng cấu kiện cầu bằng ISelectionFilter, lọc 50,000 đối tượng dưới 50ms bằng Quick Filter, Debug đặt Breakpoint trực tiếp trong Revit đang chạy.',
                        manual: 'Gọi FilteredElementCollector rồi kéo toàn bộ mô hình lên RAM bằng .ToElements() trước khi lọc, hoặc không có ISelectionFilter để người dùng bấm nhầm vào đường nét CAD/Grid làm crash lệnh.',
                        pro: 'Phân tách rõ Quick Filter (OfCategory, WhereElementIsNotElementType, BoundingBoxIntersectsFilter) chạy ở tầng C++ lõi Revit trước Slow Filter, khóa chọn bằng ISelectionFilter và Debug nóng bằng Attach to Process (Revit.exe) / Edit & Continue.',
                        svg: 'param_lifecycle',
                        svgCap: 'Luồng xử lý chuẩn IExternalCommand: SelectionFilter → Quick/Slow Collector → Transaction → Result.Succeeded',
                        shortcuts: ['F9 (Breakpoint)', 'Ctrl+Alt+P (Attach to Process)', 'F10 (Step Over)', 'F11 (Step Into)'],
                        theory: `<p><strong>1. Kiến trúc lọc siêu tốc 2 tầng của <code>FilteredElementCollector</code>:</strong> Trong một file dự án cầu quy mô lớn (Cầu Hố Voi + Cầu Suối Chợ N2 hợp nhất), Revit lưu hàng chục nghìn Element. Nếu bạn gọi <code>.Where(e => ...)</code> bằng LINQ quá sớm, Revit phải tải toàn bộ hình học từ lõi C++ sang bộ nhớ C# (.NET). Quy tắc tốc độ 100×:</p>
                        <ol class="list-decimal pl-5 mt-2 space-y-1.5 text-slate-700 text-xs leading-relaxed">
                            <li><strong>Tầng 1 — Quick Filters (chạy trực tiếp trong C++ lõi Revit, cực nhanh):</strong> <code>OfCategory(BuiltInCategory.OST_StructuralColumns)</code>, <code>OfClass(typeof(FamilyInstance))</code>, <code>WhereElementIsNotElementType()</code>, <code>ElementMulticategoryFilter</code>, <code>BoundingBoxIntersectsFilter</code>.</li>
                            <li><strong>Tầng 2 — Slow Filters (kiểm tra tham biến / hình học sâu):</strong> <code>ElementIntersectsSolidFilter</code>, <code>ElementParameterFilter</code> — chỉ chạy trên tập nhỏ đã thu gọn ở Tầng 1!</li>
                            <li><strong>Tầng 3 — LINQ C# (tinh lọc cuối cùng):</strong> Lọc theo chuỗi tên <code>HTC_WBS_PourSeq.StartsWith("BR01-T1")</code> hoặc sắp xếp theo lý trình <code>Station</code>.</li>
                        </ol>
                        <p class="mt-3"><strong>2. Khóa chọn an toàn với <code>ISelectionFilter</code> &amp; Debug trực tiếp:</strong> Cài đặt <code>BridgeCategorySelectionFilter</code> cho phép chọn đúng Mố/Trụ/Dầm/Cọc cầu (và bắt ngoại lệ <code>Autodesk.Revit.Exceptions.OperationCanceledException</code> khi người dùng bấm phím <code>ESC</code> để trả về <code>Result.Cancelled</code> êm ái thay vì hiện bảng báo lỗi đỏ!). Khi Debug trong Visual Studio, bấm <code>Ctrl+Alt+P → Revit.exe</code> (hoặc cấu hình <code>StartAction = Program</code> trỏ tới <code>Revit.exe</code>) và đặt Breakpoint <code>F9</code> để soi giá trị từng biến XYZ, BoundingBox theo thời gian thực.</p>`,
                        pitfall: 'Không bắt ngoại lệ Autodesk.Revit.Exceptions.OperationCanceledException khi gọi uidoc.Selection.PickObjects(): hễ kỹ sư bấm phím ESC để hủy chọn là Revit lập tức bung hộp thoại Crash lỗi đỏ trông cực kỳ thiếu chuyên nghiệp!',
                        snippetTitle: 'BridgeSelectionFilters.cs',
                        snippet: `using System.Collections.Generic;
using Autodesk.Revit.DB;
using Autodesk.Revit.UI.Selection;

namespace InfraBIM.BridgeSuite.Core
{
    /// <summary>Bo loc chon an toan chi cho phep chon cau kien Cau theo danh sach BuiltInCategory.</summary>
    public sealed class BridgeCategoryFilter : ISelectionFilter
    {
        private readonly HashSet<long> _allowedCatIds;

        public BridgeCategoryFilter(params BuiltInCategory[] categories)
        {
            _allowedCatIds = new HashSet<long>();
            foreach (var c in categories)
                _allowedCatIds.Add(new ElementId(c).Value); // Int64 chuan R2024-2027
        }

        public bool AllowElement(Element elem)
            => elem?.Category != null && _allowedCatIds.Contains(elem.Category.Id.Value);

        public bool AllowReference(Reference reference, XYZ position) => false;
    }

    /// <summary>Bo loc chi cho phep chon file CAD Link/Import (ImportInstance) cho Bai 7.7.</summary>
    public sealed class BridgeCadImportFilter : ISelectionFilter
    {
        public bool AllowElement(Element elem) => elem is ImportInstance;
        public bool AllowReference(Reference reference, XYZ position) => false;
    }
}`,
                        quiz: { q: 'Ngoại lệ (Exception) nào BẮT BUỘC phải bắt bằng khối catch khi gọi uidoc.Selection.PickObjects() để người dùng bấm phím ESC không bị bảng báo lỗi đỏ?', opts: ['DivideByZeroException', 'Autodesk.Revit.Exceptions.OperationCanceledException', 'FileNotFoundException', 'StackOverflowException'], ans: 1, exp: 'Khi người dùng nhấn ESC thoát chế độ Pick, Revit ném OperationCanceledException; bắt ngoại lệ này và trả về Result.Cancelled.' },
                        quizzes: [
                            { q: 'Thứ tự kết hợp bộ lọc nào đạt hiệu năng cao nhất khi tìm cấu kiện chạm vào Xà mũ Trụ T1 trên mô hình 50,000 đối tượng?', opts: ['LINQ Where → OfClass → BoundingBoxIntersectsFilter', 'Quick Filters (ElementMulticategoryFilter + BoundingBoxIntersectsFilter) → Slow Filter (ElementIntersectsSolidFilter) → LINQ', 'Chuyển toàn bộ sang ToList() rồi duyệt 2 vòng for', 'Chỉ dùng ElementIntersectsSolidFilter trên toàn Document'], ans: 1, exp: 'Quick Filters chạy trên C++ loại ngay 99% đối tượng không liên quan trước khi gọi phép giao Solid tốn tài nguyên.' },
                            { q: 'Trong ISelectionFilter, phương thức nào quyết định xem con trỏ chuột có được phép sáng và chọn vào 1 đối tượng Revit hay không?', opts: ['AllowElement(Element elem)', 'Execute()', 'OnStartup()', 'Dispose()'], ans: 0, exp: 'AllowElement trả về true cho phép chọn Element đó, false sẽ khóa con trỏ kèm biểu tượng cấm.' },
                            { q: 'Phím tắt nào trong Visual Studio dùng để gắn trình gỡ lỗi vào tiến trình Revit.exe đang mở sẵn?', opts: ['Ctrl+S', 'Ctrl+Alt+P (Attach to Process)', 'Alt+F4', 'Ctrl+Shift+N'], ans: 1, exp: 'Ctrl+Alt+P mở cửa sổ Attach to Process cho phép bắt Breakpoint ngay trên phiên Revit đang chạy.' }
                        ],
                        qaqc: ['Có ISelectionFilter khóa đúng Category Cầu (Foundation/Column/Framing/GenericModel)', 'Bắt OperationCanceledException trả về Result.Cancelled khi bấm ESC', 'Dùng Quick Filter trước Slow Filter, không gọi .ToList() sớm'],
                        video: [
                            { t: '1. Cấu trúc chuẩn IExternalCommand & TransactionMode.Manual', d: 'Tách riêng UIDocument, Document và bắt lỗi tường minh bằng try/catch.' },
                            { t: '2. Viết BridgeCategoryFilter & BridgeCadImportFilter', d: 'Dùng HashSet<long> với ElementId.Value (Int64) lọc tức thì khi di chuột.' },
                            { t: '3. Phối hợp ElementMulticategoryFilter + BoundingBoxIntersectsFilter', d: 'Tìm nhanh mọi cấu kiện tiếp xúc với Mố M1 dưới 20 mili-giây.' },
                            { t: '4. Debug nóng trên Revit.exe bằng Breakpoint & Watch', d: 'Đặt Breakpoint F9, kiểm tra tọa độ XYZ và giá trị Parameter trực tiếp.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.3: Lệnh Chọn & Audit Nhanh Cấu Kiện Mố M1 Cầu Hố Voi',
                            scenario: 'Viết một IExternalCommand cho phép kỹ sư quét chọn các cấu kiện cầu bằng BridgeCategoryFilter (chỉ nhận Foundations, Columns, Framing, Floors), đếm số cấu kiện thiếu mã HTC_WBS_PourSeq và báo cáo gọn qua TaskDialog.',
                            requirements: [
                                'Dùng [Transaction(TransactionMode.ReadOnly)] vì lệnh chỉ đọc kiểm tra.',
                                'Áp dụng BridgeCategoryFilter với PickObjects và bắt OperationCanceledException.',
                                'Lọc danh sách bằng LINQ kiểm tra tham biến HTC_WBS_PourSeq bị null hoặc rỗng.'
                            ],
                            deliverable: 'Mã nguồn C# lệnh AuditBridgeSelectionCommand.cs.',
                            inputs: [
                                { name: 'BridgeSelectionFilters.cs', desc: 'Bộ lọc ISelectionFilter chuẩn Cầu Đường', content: `// Xem snippet bai 7.3\nusing Autodesk.Revit.DB;\nusing Autodesk.Revit.UI.Selection;\n` },
                                { name: 'starter_7_3.cs', desc: 'Khung IExternalCommand Audit Mố M1', content: `using Autodesk.Revit.Attributes;\nusing Autodesk.Revit.DB;\nusing Autodesk.Revit.UI;\n\n[Transaction(TransactionMode.ReadOnly)]\npublic class AuditBridgeSelectionCommand : IExternalCommand\n{\n    public Result Execute(ExternalCommandData data, ref string message, ElementSet elements)\n    {\n        // TODO: PickObjects voi BridgeCategoryFilter + catch OperationCanceledException\n        return Result.Succeeded;\n    }\n}\n` }
                            ],
                            rubric: {
                                required: ['ISelectionFilter', 'OperationCanceledException', 'PickObjects', 'Result.Cancelled'],
                                forbidden: ['IntegerValue', 'DisplayUnitType'],
                                minLength: 150
                            }
                        }
                    }
                ]
            },

            // =================================================================
            // MODULE 2: GIAO DIỆN WPF, MVVM & TRẢI NGHIỆM PRODUCTION (7.4 - 7.6)
            // =================================================================
            {
                name: 'Module 2: Giao Diện WPF, Kiến Trúc MVVM & Xử Lý Lỗi Production',
                lessons: [
                    {
                        id: '7.4',
                        title: 'WPF XAML, Kiến trúc MVVM (INotifyPropertyChanged, d:DataContext) & Cô lập Xung đột AppDomain DLL',
                        subtitle: 'Thiết kế hộp thoại nhập thông số Cầu đẹp như phần mềm thương mại: tách hoàn toàn Giao diện (XAML) khỏi Logic Revit (ViewModel), thiết lập OwnerHandle bám cửa sổ Revit và phòng tránh xung đột phiên bản thư viện DLL.',
                        manual: 'Viết toàn bộ logic Revit nhồi vào sự kiện btnRun_Click trong file code-behind .xaml.cs, không gán Owner cho cửa sổ khiến hộp thoại bị chìm mất sau màn hình Revit và cài gói UI bên thứ 3 gây lỗi đụng phiên bản DLL với pyRevit/Enscape.',
                        pro: 'Áp dụng chuẩn MVVM sạch (ViewModelBase : INotifyPropertyChanged + RelayCommand), gắn WindowInteropHelper để cửa sổ luôn nổi đúng trên Revit và tối ưu XAML thuần gọn nhẹ không phụ thuộc thư viện nặng dễ xung đột AppDomain.',
                        svg: 'wpf_failures',
                        svgCap: 'Luồng kết nối WPF View (XAML) ⇄ BridgeViewModel (INotifyPropertyChanged) ⇄ Revit Transaction Service',
                        shortcuts: ['d:DataContext (Design Preview)', 'Binding Mode=TwoWay', 'WindowInteropHelper', 'RelayCommand'],
                        theory: `<p><strong>1. Tại sao Add-in Cầu Đường chuyên nghiệp dùng WPF + MVVM thay vì WinForms cũ?</strong> Các công cụ tính Đá kê gối, rải Thép thân trụ T1 hay lọc Ván khuôn cần hiển thị hình minh họa trực quan, bảng <code>DataGrid</code>, cây <code>TreeView</code> và cập nhật tức thì giá trị tính toán khi kỹ sư đổi góc xiên Skew hay mác bê tông. WPF hỗ trợ Scaling màn hình 4K sắc nét và cơ chế <strong>Data Binding hai chiều (Two-Way)</strong> vượt trội.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2 text-xs">
                            <div class="font-extrabold text-emerald-900">4 Quy Tắc Vàng Khi Viết WPF Cho Revit Add-in (Kinh Nghiệm 20+ Năm):</div>
                            <ol class="list-decimal pl-4 space-y-1.5 text-slate-700 leading-relaxed">
                                <li><strong>Bắt buộc gán <code>WindowInteropHelper(win).Owner = uiApp.MainWindowHandle</code>:</strong> Đảm bảo hộp thoại Add-in luôn nằm trên Revit, không bao giờ bị mất hút khi kỹ sư bấm Alt+Tab sang Excel hồ sơ cầu!</li>
                                <li><strong>Tách biệt <code>View (XAML)</code> và <code>ViewModel</code>:</strong> File <code>.xaml.cs</code> gần như rỗng (chỉ <code>InitializeComponent()</code>). Mọi dữ liệu ComboBox (Mác BT C30/C35/C50, Đường kính D16–D32, Lớp bảo vệ Cover) được bind qua <code>INotifyPropertyChanged</code>.</li>
                                <li><strong>Dùng <code>d:DataContext</code> xem trước thiết kế ngay trong Visual Studio</strong> mà không cần mở Revit chạy thử 100 lần.</li>
                                <li><strong>Phòng chống xung đột AppDomain DLL (DLL Hell):</strong> Revit nạp tất cả Add-in (pyRevit, DiRoots, Enscape, Add-in của bạn) vào cùng một tiến trình. Nếu 2 Add-in nạp cùng tên DLL khác phiên bản (ví dụ <code>MaterialDesignThemes.dll</code> hoặc <code>Newtonsoft.Json.dll</code>), Add-in tải sau sẽ văng lỗi <code>FileLoadException</code>! <strong>Giải pháp vàng:</strong> ưu tiên dùng WPF Control chuẩn + ResourceDictionary tự viết siêu nhẹ, và dùng <code>System.Text.Json</code> có sẵn trong .NET 8 (hoặc nạp trong AssemblyLoadContext riêng trên Revit 2025+).</li>
                            </ol>
                        </div>`,
                        pitfall: 'Quên cài WindowInteropHelper.Owner hoặc dùng quá nhiều thư viện UI NuGet cồng kềnh trùng tên với Add-in khác trong máy khách hàng khiến Add-in chạy ngon trên máy dev nhưng crash ngay trên máy công ty!',
                        snippetTitle: 'BridgePedestalViewModel.cs',
                        snippet: `using System.ComponentModel;
using System.Runtime.CompilerServices;
using System.Windows;
using System.Windows.Interop;

namespace InfraBIM.BridgeSuite.ViewModels
{
    public class ViewModelBase : INotifyPropertyChanged
    {
        public event PropertyChangedEventHandler? PropertyChanged;
        protected void OnPropertyChanged([CallerMemberName] string? prop = null)
            => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(prop));
    }

    public sealed class BridgePedestalViewModel : ViewModelBase
    {
        private double _deckTopElevM = 12.850;
        private double _girderHeightM = 1.650;
        private double _bearingTotalM = 0.145;
        private double _capTopElevM = 10.650;

        public double DeckTopElevM { get => _deckTopElevM; set { _deckTopElevM = value; OnPropertyChanged(); OnPropertyChanged(nameof(PedestalHeightMm)); } }
        public double GirderHeightM { get => _girderHeightM; set { _girderHeightM = value; OnPropertyChanged(); OnPropertyChanged(nameof(PedestalHeightMm)); } }
        public double BearingTotalM { get => _bearingTotalM; set { _bearingTotalM = value; OnPropertyChanged(); OnPropertyChanged(nameof(PedestalHeightMm)); } }
        public double CapTopElevM { get => _capTopElevM; set { _capTopElevM = value; OnPropertyChanged(); OnPropertyChanged(nameof(PedestalHeightMm)); } }

        // Tu dong tinh chieu cao Da ke goi (mm) theo thoi gian thuc tren WPF!
        public double PedestalHeightMm => System.Math.Round((DeckTopElevM - GirderHeightM - BearingTotalM - CapTopElevM) * 1000.0, 1);

        public static void AttachToRevit(Window win, System.IntPtr revitMainHandle)
            => new WindowInteropHelper(win).Owner = revitMainHandle;
    }
}`,
                        quiz: { q: 'Lớp nào của WPF giúp gắn hộp thoại Add-in làm cửa sổ con của cửa sổ Revit chính (không bị chìm khi Alt+Tab)?', opts: ['FileDialogHelper', 'WindowInteropHelper(win).Owner = uiApp.MainWindowHandle', 'TaskDialog.Show', 'AppDomain.CurrentDomain'], ans: 1, exp: 'WindowInteropHelper liên kết cửa sổ WPF với handle Win32 của Revit.exe giúp dialog luôn nổi đúng vị trí.' },
                        quizzes: [
                            { q: 'Giao diện (Interface) nào trong C# là trái tim của cơ chế Binding MVVM, thông báo cho WPF tự cập nhật UI khi giá trị thuộc tính thay đổi?', opts: ['IDisposable', 'INotifyPropertyChanged', 'IComparable', 'ISelectionFilter'], ans: 1, exp: 'Khi ViewModel kích hoạt sự kiện PropertyChanged, WPF tự động cập nhật TextBox/TextBlock đang Binding.' },
                            { q: 'Vì sao nên ưu tiên dùng System.Text.Json (có sẵn trong .NET 8) và WPF Style tự viết thay vì cài nhiều gói NuGet UI ngoài?', opts: ['Để tăng dung lượng file DLL', 'Tránh xung đột phiên bản DLL (AppDomain DLL Hell) với các Add-in khác như pyRevit/DiRoots/Enscape', 'Revit cấm dùng NuGet', 'WPF không hỗ trợ màu sắc'], ans: 1, exp: 'Giảm phụ thuộc DLL bên thứ 3 giúp Add-in ổn định tuyệt đối trên mọi máy trạm đã cài nhiều plugin khác nhau.' },
                            { q: 'Với Cầu Hố Voi có Cao độ mặt cầu 12.850m, Dầm I33 + bản 1.650m, Gối + bản đệm 0.145m, Đỉnh xà mũ 10.650m, thuộc tính PedestalHeightMm tính ra bao nhiêu?', opts: ['355.0 mm', '405.0 mm', '505.0 mm', '255.0 mm'], ans: 1, exp: '(12.850 - 1.650 - 0.145 - 10.650) * 1000 = 0.405 * 1000 = 405.0 mm.' }
                        ],
                        qaqc: ['ViewModel kế thừa INotifyPropertyChanged dùng [CallerMemberName]', 'Đã gán WindowInteropHelper.Owner = uiApp.MainWindowHandle', 'Hộp thoại cập nhật tức thì H_Pedestal (mm) khi thay đổi cao độ dầm/xà mũ'],
                        video: [
                            { t: '1. Thiết kế Layout WPF Grid chuẩn UX cho Kỹ sư Cầu', d: 'Dùng Grid + StackPanel + Border bo góc, hỗ trợ Resize và màn hình 4K DPI.' },
                            { t: '2. Cài đặt ViewModelBase & Data Binding 2 chiều', d: 'Tự tính ngay chiều cao Đá kê gối H_Pedestal mỗi khi gõ số vào TextBox.' },
                            { t: '3. Gắn OwnerHandle với Revit MainWindow', d: 'Giữ hộp thoại luôn nổi chuẩn xác phía trên mô hình 3D Cầu.' },
                            { t: '4. Phòng chống xung đột DLL trên Revit 2024–2027', d: 'So sánh AppDomain net48 và AssemblyLoadContext trên .NET 8.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.4: Thiết kế Hộp thoại WPF MVVM Tính Đá Kê Gối Cầu Hố Voi',
                            scenario: 'Xây dựng cặp file BridgePedestalWindow.xaml & BridgePedestalViewModel.cs tự động tính chiều cao Đá kê gối (mm) và tô đỏ cảnh báo nếu H_Pedestal < 150mm hoặc > 600mm theo tiêu chuẩn TCVN 11823.',
                            requirements: [
                                'Khai báo Binding TwoWay với UpdateSourceTrigger=PropertyChanged cho 4 ô cao độ.',
                                'Tính PedestalHeightMm và thuộc tính IsHeightWarning (true nếu < 150 hoặc > 600).',
                                'Gắn WindowInteropHelper.Owner trước khi gọi win.ShowDialog().'
                            ],
                            deliverable: 'Mã nguồn XAML + ViewModel C# chuẩn MVVM.',
                            inputs: [
                                { name: 'BridgePedestalViewModel.cs', desc: 'ViewModel MVVM tính Đá kê gối thực thời', content: `// Xem snippet bai 7.4\n` },
                                { name: 'BridgePedestalWindow.xaml', desc: 'Giao diện WPF XAML mẫu không phụ thuộc thư viện ngoài', content: `<Window x:Class="InfraBIM.BridgeSuite.Views.BridgePedestalWindow"\n        xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"\n        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"\n        Title="InfraBIM — Tính Đá Kê Gối Cầu (TCVN 11823)" Height="320" Width="440" WindowStartupLocation="CenterOwner">\n  <Grid Margin="16">\n    <StackPanel>\n      <TextBlock Text="Cao độ đỉnh mặt cầu (m):" FontWeight="SemiBold"/>\n      <TextBox Text="{Binding DeckTopElevM, UpdateSourceTrigger=PropertyChanged}" Margin="0,4,0,10"/>\n      <TextBlock Text="Chiều cao Đá kê gối H_Pedestal (mm):" FontWeight="Bold" Foreground="#047857"/>\n      <TextBlock Text="{Binding PedestalHeightMm}" FontSize="22" FontWeight="ExtraBold" Foreground="#065f46"/>\n    </StackPanel>\n  </Grid>\n</Window>\n` }
                            ],
                            rubric: {
                                required: ['INotifyPropertyChanged', 'WindowInteropHelper', 'UpdateSourceTrigger', 'PedestalHeightMm'],
                                forbidden: ['MessageBox.Show', 'DisplayUnitType'],
                                minLength: 140
                            }
                        }
                    },
                    {
                        id: '7.5',
                        title: 'WPF ProgressBar Hủy Ngang (Dispatcher), IFailuresPreprocessor & Auto-Join Cầu (Mố/Trụ/Dầm/BMC)',
                        subtitle: 'Chấm dứt cảnh Revit treo trắng màn hình "Not Responding" khi xử lý hàng nghìn cấu kiện cầu: dựng thanh ProgressBar mượt với nút Cancel hủy ngang an toàn, tự động nuốt cảnh báo Join bằng IFailuresPreprocessor và viết Add-in Auto-Join chuẩn thứ tự ưu tiên kết cấu Cầu.',
                        manual: 'Bấm lệnh Join Geometry bằng tay cho từng nút giao Bệ mố – Thân mố – Tường cánh – Dầm ngang – Bản mặt cầu, mất cả buổi chiều và cứ 5 phút lại phải bấm OK đóng bảng cảnh báo "Highlighted elements are joined but do not intersect".',
                        pro: 'Chạy Add-in C# Auto-Join Cầu bằng BoundingBoxIntersectsFilter + SwitchJoinOrder theo đúng thứ tự ưu tiên (Trụ/Mố C35/C40 cắt Dầm/Bản C30), kèm IFailuresPreprocessor tự nuốt cảnh báo rác và thanh ProgressBar bấm Cancel là RollBack sạch 100%!',
                        svg: 'wpf_failures',
                        svgCap: 'Cơ chế Auto-Join Cầu chuẩn Production: TransactionGroup + IFailuresPreprocessor + WPF ProgressBar (Cancel → RollBack)',
                        shortcuts: ['Dispatcher.Invoke (Background)', 'IFailuresPreprocessor', 'JoinGeometryUtils', 'TransactionGroup.Assimilate()'],
                        theory: `<p><strong>1. Tại sao Auto-Join Cầu rất hay làm treo Revit và tính sai BOQ 06.THKL?</strong> Khi dựng mô hình Cầu Hố Voi và Cầu Suối Chợ N2, nếu Bệ mố, Thân mố, Tường cánh, Xà mũ, Đá kê gối, Dầm ngang và Bản mặt cầu chưa được <code>JoinGeometryUtils.JoinGeometry()</code> đúng thứ tự cắt, tổng thể tích bê tông trên Schedule có thể bị <strong>tính đúp từ 2.5% đến 6%</strong>! Tuy nhiên, nếu chạy vòng lặp Join 1,500 cặp cấu kiện trong 1 lệnh thông thường:</p>
                        <ul class="list-disc pl-5 mt-2 space-y-1.5 text-slate-700 text-xs leading-relaxed">
                            <li><strong>Revit đơ trắng màn hình (UI Thread bị khóa):</strong> Phải dùng cửa sổ <code>ProgressBarWindow.Show()</code> cập nhật qua <code>Dispatcher.Invoke(DispatcherPriority.Background, ...)</code> để thanh % trượt mượt mà và lắng nghe nút <strong>Cancel</strong> ngay lập tức.</li>
                            <li><strong>Bão bảng cảnh báo màu vàng (Warnings):</strong> Gắn <code>IFailuresPreprocessor</code> vào <code>FailureHandlingOptions</code> của Transaction để tự động gọi <code>failuresAccessor.DeleteWarning(msg)</code> với các cảnh báo vô hại như <em>Joined elements do not intersect</em>.</li>
                            <li><strong>Hủy ngang sạch sẽ bằng <code>TransactionGroup</code>:</strong> Bọc toàn bộ quá trình trong <code>using (var tg = new TransactionGroup(doc, "Auto-Join Cầu"))</code>. Nếu kỹ sư bấm <strong>Hủy (Cancel)</strong> ở 45%, gọi <code>tg.RollBack()</code> để trả mô hình về nguyên trạng; nếu chạy xong 100%, gọi <code>tg.Assimilate()</code> để gộp thành <strong>1 bước Undo duy nhất</strong>!</li>
                        </ul>`,
                        pitfall: 'Gọi Thread.Sleep hoặc chạy API Revit trên Background Thread (Task.Run): Revit API là Single-Threaded (STA)! Mọi lệnh JoinGeometryUtils vẫn phải chạy trên Main Thread, chỉ cập nhật UI thanh tiến độ qua Dispatcher.Invoke(DispatcherPriority.Background)!',
                        snippetTitle: 'AutoJoinBridge_FailuresPreprocessor.cs',
                        snippet: `using System;
using System.Collections.Generic;
using Autodesk.Revit.DB;

namespace InfraBIM.BridgeSuite.Commands
{
    /// <summary>Tu dong nuot canh bao Join vo hai (khong hien popup lam gian doan vong lap Auto-Join Cau).</summary>
    public sealed class BridgeJoinWarningSwallower : IFailuresPreprocessor
    {
        public FailureProcessingResult PreprocessFailures(FailuresAccessor accessor)
        {
            foreach (FailureMessageAccessor fmsg in accessor.GetFailureMessages())
            {
                if (fmsg.GetSeverity() == FailureSeverity.Warning)
                    accessor.DeleteWarning(fmsg);
                else if (fmsg.GetSeverity() == FailureSeverity.Error && fmsg.HasResolutions())
                    accessor.ResolveFailure(fmsg);
            }
            return FailureProcessingResult.Continue;
        }
    }

    public static class BridgeAutoJoinEngine
    {
        // Thu tu uu tien cat (Priority cao cat Priority thap): Mong/Coc -> Than Tru/Mo -> Xa Mu -> Dam -> Ban Mat Cau
        public static void JoinWithPriority(Document doc, Element cutter, Element cuttee)
        {
            if (cutter.Id == cuttee.Id) return;
            if (!JoinGeometryUtils.AreElementsJoined(doc, cutter, cuttee))
                JoinGeometryUtils.JoinGeometry(doc, cutter, cuttee);

            if (!JoinGeometryUtils.IsCuttingElementInJoin(doc, cutter, cuttee))
                JoinGeometryUtils.SwitchJoinOrder(doc, cutter, cuttee);
        }
    }
}`,
                        quiz: { q: 'Để khi kỹ sư bấm Cancel giữa chừng thanh ProgressBar mà toàn bộ các bước Join đã chạy trước đó được hoàn tác sạch sẽ, ta phải bọc quy trình trong lớp nào?', opts: ['TransactionGroup (RollBack khi hủy, Assimilate khi xong)', 'SubTransaction duy nhất', 'ViewSchedule', 'TaskDialog'], ans: 0, exp: 'TransactionGroup cho phép chạy từng Transaction con (để cập nhật UI & bắt lỗi từng cặp) rồi Assimilate thành 1 Undo duy nhất hoặc RollBack toàn bộ khi hủy.' },
                        quizzes: [
                            { q: 'Phương thức nào kiểm tra xem cấu kiện A (Thân trụ C40) có đang là đối tượng CẮT cấu kiện B (Xà mũ C35) hay chưa?', opts: ['JoinGeometryUtils.IsCuttingElementInJoin(doc, A, B)', 'JoinGeometryUtils.UnjoinGeometry(doc, A, B)', 'A.Intersect(B)', 'doc.Regenerate()'], ans: 0, exp: 'IsCuttingElementInJoin trả về true nếu tham số đầu (A) đang cắt tham số thứ hai (B); nếu false thì gọi SwitchJoinOrder.' },
                            { q: 'Trong IFailuresPreprocessor.PreprocessFailures, phương thức nào dùng để xóa bỏ các cảnh báo mức Warning mà không làm dừng Transaction?', opts: ['accessor.DeleteWarning(fmsg)', 'accessor.RollBackPendingTransaction()', 'throw new Exception()', 'Environment.Exit(0)'], ans: 0, exp: 'accessor.DeleteWarning(fmsg) loại bỏ gọn cảnh báo mức Warning và trả về FailureProcessingResult.Continue.' },
                            { q: 'Vì sao KHÔNG ĐƯỢC gọi JoinGeometryUtils bên trong Task.Run() ở luồng phụ (Background Thread)?', opts: ['Vì C# không có Task.Run', 'Vì Revit API là Single-Threaded (STA), gọi API từ luồng phụ sẽ ném ngoại lệ crash Revit', 'Vì chạy quá nhanh', 'Vì chỉ chạy được trên Linux'], ans: 1, exp: 'Mọi lời gọi Revit API phải nằm trên luồng chính; chỉ dùng Dispatcher.Invoke để làm mới thanh ProgressBar WPF.' }
                        ],
                        qaqc: ['Có IFailuresPreprocessor tự xóa Warning trong FailureHandlingOptions', 'Có TransactionGroup hỗ trợ nút Cancel → RollBack và hoàn tất → Assimilate', 'Thứ tự ưu tiên cắt chuẩn Cầu: Bệ/Thân Trụ → Xà mũ → Dầm ngang → Bản mặt cầu'],
                        video: [
                            { t: '1. Vấn đề tính đúp thể tích khi Mố/Trụ/Dầm chưa Join', d: 'Soi sai lệch BOQ 06.THKL trước và sau khi thiết lập SwitchJoinOrder.' },
                            { t: '2. Dựng cửa sổ ProgressBarWindow có nút Cancel', d: 'Dùng Dispatcher.Invoke(DispatcherPriority.Background) để UI mượt không đơ.' },
                            { t: '3. Cài đặt BridgeJoinWarningSwallower (IFailuresPreprocessor)', d: 'Gắn vào tx.SetFailureHandlingOptions() triệt tiêu 100% popup cảnh báo.' },
                            { t: '4. Chạy thực tế trên Mô hình Test Cầu Hố Voi', d: 'Tự động tìm cặp chạm bằng BoundingBoxIntersectsFilter và Join sạch trong 1.2 giây.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.5: Add-in Auto-Join Cầu Có ProgressBar Hủy Ngang',
                            scenario: 'Mở mô hình InfraBIM_Bridge_API_Lab_2026.rvt (có sẵn các cấu kiện cố tình chưa Join). Viết lệnh C# tự động tìm các cặp cấu kiện giao nhau qua BoundingBoxIntersectsFilter, Join đúng thứ tự ưu tiên, gắn IFailuresPreprocessor và cập nhật ProgressBar.',
                            requirements: [
                                'Cài đặt lớp IFailuresPreprocessor xử lý Warning và gắn vào Transaction.',
                                'Kiểm tra JoinGeometryUtils.AreElementsJoined & IsCuttingElementInJoin / SwitchJoinOrder.',
                                'Hỗ trợ cờ IsCancelled từ WPF ProgressBar để gọi TransactionGroup.RollBack().'
                            ],
                            deliverable: 'Mã nguồn C# AutoJoinBridgeCommand.cs + AutoJoinBridgeWindow.xaml.',
                            inputs: [
                                { name: 'AutoJoinBridgeWindow.xaml', desc: 'Cửa sổ thanh ProgressBar + nút Cancel chuẩn WPF', content: `<Window x:Class="InfraBIM.BridgeSuite.Views.AutoJoinBridgeWindow"\n        xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"\n        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"\n        Title="InfraBIM — Auto-Join Kết Cấu Cầu" Height="175" Width="460" ResizeMode="NoResize" WindowStartupLocation="CenterOwner">\n  <StackPanel Margin="18">\n    <TextBlock x:Name="TxtStatus" Text="Đang kiểm tra cặp giao cắt Mố/Trụ/Dầm..." FontWeight="SemiBold"/>\n    <ProgressBar x:Name="PbMain" Height="22" Margin="0,10,0,12" Minimum="0" Maximum="100" Foreground="#059669"/>\n    <Button Content="Hủy ngang (RollBack)" Width="160" Height="30" HorizontalAlignment="Right" Click="BtnCancel_Click"/>\n  </StackPanel>\n</Window>\n` },
                                { name: 'starter_7_5.cs', desc: 'Khung mã nguồn Auto-Join + IFailuresPreprocessor', content: `// TODO: Tich hop BridgeJoinWarningSwallower + TransactionGroup + BoundingBoxIntersectsFilter\n` }
                            ],
                            rubric: {
                                required: ['IFailuresPreprocessor', 'JoinGeometryUtils', 'TransactionGroup', 'SwitchJoinOrder|IsCuttingElementInJoin'],
                                forbidden: ['DisplayUnitType', 'IntegerValue'],
                                minLength: 150
                            }
                        }
                    },
                    {
                        id: '7.6',
                        title: 'WPF Nâng Cao: TreeView (ObservableCollection) Đổi Tên Bản Vẽ Cầu & DataGrid Lọc View Filter C30/C35/C50',
                        subtitle: 'Chinh phục 2 công cụ quản trị hồ sơ Cầu đắt giá nhất trong dự án lớn: đổi tên hàng loạt 150 Sheet/View theo chuẩn ISO 19650 bằng cây TreeView đa cấp và tô màu QA/QC mác bê tông Cầu (C30/C35/C50) trên DataGrid với 1 click.',
                        manual: 'Bấm chuột phải F2 đổi tên thủ công 150 bản vẽ Mố/Trụ/Dầm khi Chủ đầu tư đổi ký hiệu gói thầu (từ BR01 → BR02) và vào từng View mở bảng VV (Visibility/Graphics) tích màu Filter C30/C35/C50 mất nguyên ngày.',
                        pro: 'Xây dựng bộ công cụ WPF TreeView (HierarchicalDataTemplate + ObservableCollection) xem trước (Live Preview) tên cũ → tên mới tránh trùng lặp và DataGrid quản lý ParameterFilterElement đồng bộ màu mác bê tông cho toàn bộ View 3D/Section Cầu.',
                        svg: 'model_health',
                        svgCap: 'Quản trị đồng loạt Hồ sơ Bản vẽ ISO 19650 (TreeView) & Bộ lọc Màu Mác Bê tông C30/C35/C50 (DataGrid)',
                        shortcuts: ['ObservableCollection<T>', 'HierarchicalDataTemplate', 'ParameterFilterElement', 'OverrideGraphicSettings'],
                        theory: `<p><strong>1. WPF <code>TreeView</code> đa cấp với <code>ObservableCollection</code> cho Quản lý Bản vẽ Cầu:</strong> Một dự án cầu lớn có hàng trăm View (Mặt bằng Mố M1, Mặt cắt Trụ T1..T10, Triển khai Thép Dầm I33, Mặt cắt Đốt đúc hẫng K0..K12). Để đổi tiền tố/hậu tố, Tìm &amp; Thay thế (<code>Find &amp; Replace</code>) hoặc đánh số thứ tự tự động mà không bao giờ bị lỗi trùng tên View (Revit cấm 2 View cùng tên!), ta cấu trúc cây dữ liệu 2 cấp: <code>BridgeViewGroupNode</code> (Mố / Trụ / Kết cấu nhịp) → <code>BridgeViewLeafNode</code> (chứa <code>OldName</code>, <code>NewName</code>, <code>IsSelected</code>, <code>HasConflict</code>).</p>
                        <p class="mt-2"><strong>2. WPF <code>DataGrid</code> điều khiển <code>ParameterFilterElement</code> tô màu Mác Bê tông Cầu (C30/C35/C50):</strong> Kỹ sư kiểm toán (BIM Coordinator) cần nhìn lướt 3D biết ngay cấu kiện nào đang gán nhầm mác (ví dụ Cọc nhồi phải C30, Thân trụ C35, Dầm I33/Hộp C50). Với Revit API C#, ta tạo tự động <code>ParameterFilterElement</code> bằng <code>ParameterFilterRuleFactory.CreateEqualsRule</code> kết hợp <code>OverrideGraphicSettings.SetSurfaceForegroundPatternColor()</code> rồi gán đồng loạt lên mọi View đã chọn trên DataGrid!</p>`,
                        pitfall: 'Khi đổi tên hàng loạt Sheet Number (ví dụ hoán đổi S-01 ↔ S-02 hoặc tăng số thứ tự), nếu đổi trực tiếp sẽ văng lỗi Duplicate Sheet Number. Mẹo thương mại: chạy 2 lượt trong cùng 1 Transaction — Lượt 1 gắn hậu tố tạm "__TMP", Lượt 2 gán tên đích chính thức!',
                        snippetTitle: 'BridgeConcreteFilterService.cs',
                        snippet: `using System.Collections.Generic;
using System.Linq;
using Autodesk.Revit.DB;

namespace InfraBIM.BridgeSuite.Services
{
    public sealed class ConcreteFilterRow
    {
        public string FilterName { get; set; } = "";
        public string ConcreteGrade { get; set; } = "C30";
        public byte R { get; set; }
        public byte G { get; set; }
        public byte B { get; set; }
        public bool IsEnabled { get; set; } = true;
    }

    public static class BridgeConcreteFilterService
    {
        public static void ApplyConcreteGradeFilters(Document doc, View targetView, IEnumerable<ConcreteFilterRow> rows)
        {
            var cats = new List<ElementId>
            {
                new ElementId(BuiltInCategory.OST_StructuralFoundation),
                new ElementId(BuiltInCategory.OST_StructuralColumns),
                new ElementId(BuiltInCategory.OST_StructuralFraming),
                new ElementId(BuiltInCategory.OST_Floors)
            };

            ElementId solidFillId = new FilteredElementCollector(doc)
                .OfClass(typeof(FillPatternElement)).Cast<FillPatternElement>()
                .First(fp => fp.GetFillPattern().IsSolidFill).Id;

            foreach (var row in rows.Where(r => r.IsEnabled))
            {
                var pfe = new FilteredElementCollector(doc).OfClass(typeof(ParameterFilterElement))
                    .Cast<ParameterFilterElement>().FirstOrDefault(f => f.Name == row.FilterName);

                if (pfe == null)
                {
                    // Loc theo Comments / HTC_Concrete_Grade chua mac BT (C30 / C35 / C50)
                    var rule = ParameterFilterRuleFactory.CreateContainsRule(
                        new ElementId(BuiltInParameter.ALL_MODEL_INSTANCE_COMMENTS), row.ConcreteGrade);
                    pfe = ParameterFilterElement.Create(doc, row.FilterName, cats, new ElementParameterFilter(rule));
                }

                if (!targetView.GetFilters().Contains(pfe.Id)) targetView.AddFilter(pfe.Id);
                var ogs = new OverrideGraphicSettings();
                ogs.SetSurfaceForegroundPatternId(solidFillId);
                ogs.SetSurfaceForegroundPatternColor(new Color(row.R, row.G, row.B));
                targetView.SetFilterOverrides(pfe.Id, ogs);
            }
        }
    }
}`,
                        quiz: { q: 'Mẹo chuẩn thương mại nào giải quyết triệt để lỗi "Duplicate Sheet Number" khi đổi tên/đánh lại số thứ tự hàng loạt Sheet Cầu trong 1 Transaction?', opts: ['Xóa hết Sheet cũ tạo lại', 'Chạy 2 lượt trong cùng Transaction: Lượt 1 thêm hậu tố tạm "__TMP", Lượt 2 gán mã số đích', 'Mở 100 Transaction rời', 'Bỏ qua Sheet trùng'], ans: 1, exp: 'Gắn hậu tố tạm ở lượt 1 giải phóng hoàn toàn các số hiệu cũ, sau đó lượt 2 gán chính xác số hiệu mới không bao giờ bị đụng.' },
                        quizzes: [
                            { q: 'Kiểu danh sách (Collection) nào trong WPF tự động báo cho TreeView/DataGrid vẽ lại ngay khi thêm hoặc xóa phần tử?', opts: ['Array[]', 'ObservableCollection<T>', 'HashSet<T>', 'Stack<T>'], ans: 1, exp: 'ObservableCollection<T> triển khai INotifyCollectionChanged giúp UI WPF tự động cập nhật.' },
                            { q: 'Để tô màu đặc (Solid Fill) cho các cấu kiện Cầu mác C50 bằng OverrideGraphicSettings, ngoài Color ta cần gán thêm ID nào?', opts: ['LinePatternId', 'FillPatternElement có GetFillPattern().IsSolidFill == true', 'LevelId', 'PhaseId'], ans: 1, exp: 'Nếu chỉ gán màu mà không gán Solid FillPatternId, bề mặt cấu kiện sẽ không hiển thị màu tô trên 3D View.' },
                            { q: 'Lưu ý quan trọng về tham số cuối của ParameterFilterRuleFactory.CreateContainsRule trong Revit 2023–2027 là gì?', opts: ['Tham số caseSensitive (bool) đã bị bỏ ở Revit 2023+ — chỉ còn 2 tham số (paramId, value)', 'Phải truyền thêm UnitTypeId', 'Chỉ dùng cho tường kiến trúc', 'Bắt buộc viết hoa'], ans: 0, exp: 'Từ Revit 2023 trở đi, các hàm CreateContainsRule / CreateEqualsRule đã bỏ tham số bool caseSensitive cũ.' }
                        ],
                        qaqc: ['TreeView hỗ trợ tick chọn cha tự tick tất cả View/Sheet con', 'Đổi tên có Live Preview cột OldName → NewName & kỹ thuật 2-pass tránh trùng tên', 'DataGrid tô đúng 3 màu phân biệt C30 (Xanh lá), C35 (Xanh dương), C50 (Cam/Đỏ) trên 3D View'],
                        video: [
                            { t: '1. Dựng TreeView phân nhóm Bản vẽ Mố / Trụ / Nhịp', d: 'Dùng HierarchicalDataTemplate & ObservableCollection hiển thị cây Project Browser.' },
                            { t: '2. Thuật toán Đổi Tên 2-Pass không bao giờ đụng tên', d: 'Find/Replace, Prefix/Suffix, đánh số tăng dần 01..99 chuẩn ISO 19650.' },
                            { t: '3. Dựng DataGrid cấu hình Bộ lọc Mác Bê tông Cầu', d: 'Liên kết màu RGB cho C30 (Cọc/Bệ), C35 (Thân trụ/Xà mũ), C50 (Dầm I33/Hộp).' },
                            { t: '4. Áp dụng tự động ParameterFilterElement lên 3D QA/QC', d: 'Kiểm chứng tức thì trên mô hình Cầu Hố Voi / Suối Chợ N2.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.6: Công cụ TreeView Đổi Tên Sheet & DataGrid Tô Màu Mác Bê Tông Cầu',
                            scenario: 'Viết dịch vụ C# áp dụng 3 bộ lọc màu (C30, C35, C50) lên View 3D hiện hành và viết hàm đổi tên 2-pass thay tiền tố "BR01-" thành "BR02-" cho các Sheet được tích chọn.',
                            requirements: [
                                'Sử dụng ParameterFilterElement.Create với CreateContainsRule 2 tham số chuẩn Revit 2023–2027.',
                                'Tìm Solid FillPatternElement và gán SetSurfaceForegroundPatternId + Color.',
                                'Triển khai hàm RenameSheetsTwoPass tránh lỗi trùng SheetNumber.'
                            ],
                            deliverable: 'Mã nguồn BridgeConcreteFilterService.cs + RenameSheetsTwoPass.',
                            inputs: [
                                { name: 'RenameBridgeViewsTree.xaml', desc: 'Mẫu TreeView HierarchicalDataTemplate', content: `<TreeView ItemsSource="{Binding ViewGroups}">\n  <TreeView.ItemTemplate>\n    <HierarchicalDataTemplate ItemsSource="{Binding Children}">\n      <CheckBox IsChecked="{Binding IsSelected}" Content="{Binding DisplayLabel}"/>\n    </HierarchicalDataTemplate>\n  </TreeView.ItemTemplate>\n</TreeView>\n` },
                                { name: 'BridgeFilterDataGrid.xaml', desc: 'Mẫu DataGrid lọc Mác Bê Tông C30/C35/C50', content: `<DataGrid ItemsSource="{Binding FilterRows}" AutoGenerateColumns="False">\n  <DataGrid.Columns>\n    <DataGridCheckBoxColumn Header="Bật" Binding="{Binding IsEnabled}"/>\n    <DataGridTextColumn Header="Tên Filter" Binding="{Binding FilterName}"/>\n    <DataGridTextColumn Header="Mác BT" Binding="{Binding ConcreteGrade}"/>\n  </DataGrid.Columns>\n</DataGrid>\n` }
                            ],
                            rubric: {
                                required: ['ParameterFilterElement', 'OverrideGraphicSettings', 'IsSolidFill', 'ObservableCollection|__TMP'],
                                forbidden: ['DisplayUnitType', 'IntegerValue'],
                                minLength: 150
                            }
                        }
                    }
                ]
            },

            // =================================================================
            // MODULE 3: 4 ĐỒ ÁN ADD-IN C# CẦU ĐƯỜNG THỰC CHIẾN (7.7 - 7.10)
            // =================================================================
            {
                name: 'Module 3: 4 Đồ Án Add-in C# Cầu Đường Thực Chiến (Hố Voi & Suối Chợ N2)',
                lessons: [
                    {
                        id: '7.7',
                        title: 'Đồ án Add-in 1: Dựng Tự Động 28 Cọc, Thân Trụ Xiên & Bê Tông Lót từ AutoCAD Cầu (ImportInstance + Floor.Create)',
                        subtitle: 'Biến bản vẽ mặt bằng CAD Cầu Hố Voi / Suối Chợ thành mô hình 3D Native Revit trong 3 giây: giải nén hình học ImportInstance theo Layer CAD, tự động nhận tâm/bán kính Cọc D1000, dựng thân trụ xoay xiên 15° và đổ lớp Bê tông lót dày 100mm bằng Floor.Create.',
                        manual: 'Link file CAD vào Revit rồi dùng mắt ước lượng Pick từng tim cọc (28 lần), tự đo góc xoay xiên 15° của 2 thân trụ và vẽ tay đường biên Bê tông lót offset 100mm cho từng bệ mố mất hơn 2 giờ.',
                        pro: 'Add-in C# chọn file CAD DXF Cầu Hố Voi, lọc chính xác 3 Layer (01_COC_D1000, 02_BE_MO_M1, 03_THAN_TRU_T1), tự nhận hình tròn Arc/Circle đặt Cọc, dựng khối Bê tông lót tự mở rộng 100mm bằng CurveLoop.CreateViaOffset + Floor.Create (Revit 2022–2027) và xoay thân trụ đúng góc vector biên CAD.',
                        svg: 'vn2000',
                        svgCap: 'Luồng CAD-to-Revit Cầu Đường C#: ImportInstance → Lọc Layer DXF → Arc (Cọc) & PolyLine (Bệ/Trụ Xiên) → Native Revit 3D',
                        shortcuts: ['ImportInstance.get_Geometry', 'GraphicsStyle.GraphicsStyleCategory.Name', 'CurveLoop.CreateViaOffset', 'Floor.Create'],
                        theory: `<p><strong>1. Giải phẫu hình học <code>ImportInstance</code> (File DWG/DXF Cầu) trong Revit API C#:</strong> Mọi bản vẽ khảo sát và mặt bằng cọc/mố/trụ tại Việt Nam đều bắt đầu từ AutoCAD. Khi Link file <code>input_MatBang_Coc_BeMo_HoVoi_CAD.dxf</code> vào Revit, toàn bộ nét vẽ nằm bên trong <code>GeometryInstance.GetInstanceGeometry()</code>. Để đọc tên Layer AutoCAD của từng nét <code>Line</code>, <code>Arc</code> hay <code>PolyLine</code>:</p>
                        <div class="mt-2 p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] leading-relaxed">
                            GraphicsStyle? gs = doc.GetElement(geomObj.GraphicsStyleId) as GraphicsStyle;<br/>
                            string cadLayer = gs?.GraphicsStyleCategory?.Name ?? "";
                        </div>
                        <p class="mt-2"><strong>2. Nhận diện 3 đối tượng đặc thù Cầu Đường trên bản vẽ CAD:</strong></p>
                        <ul class="list-disc pl-5 mt-1.5 space-y-1.5 text-slate-700 text-xs leading-relaxed">
                            <li><strong>Layer <code>01_COC_D1000</code> (Hình tròn <code>Arc</code> khép kín):</strong> Lấy tâm <code>arc.Center</code> và đường kính <code>2 * arc.Radius</code> → tự động tìm/kích hoạt <code>FamilySymbol</code> Cọc D1000 và gọi <code>NewFamilyInstance(center, sym, level, StructuralType.Footing)</code>.</li>
                            <li><strong>Layer <code>02_BE_MO_M1</code> (Đa giác kín Bệ mố):</strong> Gom các đoạn <code>Line</code> cùng lớp tạo <code>CurveLoop</code> → dựng <strong>Bệ mố</strong> bằng <code>Floor.Create()</code>, đồng thời gọi <code>CurveLoop.CreateViaOffset(loop, 100.0.MmToFeet(), XYZ.BasisZ)</code> để tự động đổ lớp <strong>Bê tông lót dày 100mm mở rộng mỗi cạnh 100mm</strong> ngay dưới đáy bệ!</li>
                            <li><strong>Layer <code>03_THAN_TRU_T1</code> (Hình chữ nhật xoay xiên 15°):</strong> Từ 4 đỉnh cạnh chữ nhật tính tâm <code>center</code>, kích thước <code>B × L</code> và góc xoay <code>Math.Atan2(dir.Y, dir.X)</code> → đặt Thân trụ và gọi <code>ElementTransformUtils.RotateElement()</code> xoay khớp 0.001° với bản vẽ CAD!</li>
                        </ul>`,
                        pitfall: 'Bẫy CurveLoop ngược chiều khi dùng CurveLoop.CreateViaOffset(): nếu vòng kín các đoạn Line từ CAD đi theo chiều kim đồng hồ (Clockwise), Offset dương +100mm có thể co VÀO TRONG thay vì mở rộng RA NGOÀI! Luôn kiểm tra hướng pháp tuyến bằng loop.IsCounterclockwise(XYZ.BasisZ) trước khi Offset!',
                        snippetTitle: 'BridgeCadToRevitEngine.cs',
                        snippet: `using System;
using System.Collections.Generic;
using System.Linq;
using Autodesk.Revit.DB;
using InfraBIM.BridgeSuite.Core;

namespace InfraBIM.BridgeSuite.Services
{
    public static class BridgeCadToRevitEngine
    {
        public static string GetCadLayerName(Document doc, GeometryObject obj)
            => (doc.GetElement(obj.GraphicsStyleId) as GraphicsStyle)?.GraphicsStyleCategory?.Name ?? string.Empty;

        public static (List<XYZ> PileCenters, List<Line> FootingLines, List<Line> PierLines) ExtractBridgeCad(Document doc, ImportInstance cad)
        {
            var piles = new List<XYZ>();
            var footing = new List<Line>();
            var piers = new List<Line>();

            GeometryElement geom = cad.get_Geometry(new Options());
            foreach (GeometryObject gObj in geom)
            {
                if (gObj is not GeometryInstance gi) continue;
                foreach (GeometryObject item in gi.GetInstanceGeometry())
                {
                    string layer = GetCadLayerName(doc, item);
                    if (layer == "01_COC_D1000" && item is Arc arc)
                        piles.Add(new XYZ(arc.Center.X, arc.Center.Y, 0));
                    else if (layer == "02_BE_MO_M1" && item is Line l1)
                        footing.Add(l1);
                    else if (layer == "03_THAN_TRU_T1" && item is Line l2)
                        piers.Add(l2);
                }
            }
            return (piles, footing, piers);
        }

        // Tao lop Be tong lot day 100mm mo rong 100mm bang Floor.Create (CHUAN REVIT 2022-2027)
        public static Floor CreateLeanConcreteUnderFooting(Document doc, CurveLoop footingLoop, ElementId leanTypeId, ElementId baseLevelId)
        {
            double offsetFt = 100.0.MmToFeet();
            // Dam bao luon mo rong RA NGOAI bat ke CAD ve nguoc hay thuan chieu kim dong ho
            double signedOffset = footingLoop.IsCounterclockwise(XYZ.BasisZ) ? offsetFt : -offsetFt;
            CurveLoop expanded = CurveLoop.CreateViaOffset(footingLoop, signedOffset, XYZ.BasisZ);
            Floor lean = Floor.Create(doc, new List<CurveLoop> { expanded }, leanTypeId, baseLevelId);
            lean.get_Parameter(BuiltInParameter.FLOOR_HEIGHTABOVELEVEL_PARAM)?.Set(-1500.0.MmToFeet());
            return lean;
        }
    }
}`,
                        quiz: { q: 'Vì sao phải kiểm tra footingLoop.IsCounterclockwise(XYZ.BasisZ) trước khi gọi CurveLoop.CreateViaOffset để tạo Bê tông lót mở rộng 100mm?', opts: ['Để đổi màu đường nét', 'Vì hướng Offset phụ thuộc vào chiều đi (thuận/ngược kim đồng hồ) của CurveLoop trích từ CAD — nếu ngược chiều sẽ bị co vào trong!', 'Vì Revit yêu cầu đường tròn', 'Để giảm chiều dày sàn'], ans: 1, exp: 'Kiểm tra IsCounterclockwise giúp xác định đúng dấu +/- của offsetFt để Bê tông lót luôn nở ra ngoài 100mm.' },
                        quizzes: [
                            { q: 'Để đọc tên Layer AutoCAD của một nét vẽ (Line/Arc) trích từ ImportInstance, ta truy vấn thuộc tính nào?', opts: ['(doc.GetElement(item.GraphicsStyleId) as GraphicsStyle).GraphicsStyleCategory.Name', 'item.ToString()', 'cad.Name', 'doc.Title'], ans: 0, exp: 'Mỗi nét CAD mang GraphicsStyleId trỏ tới GraphicsStyleCategory có Name chính là tên Layer AutoCAD.' },
                            { q: 'Hàm chuẩn dựng Bê tông lót / Bệ móng trên Revit 2022–2027 là gì?', opts: ['doc.Create.NewFloor(...)', 'Floor.Create(doc, curveLoops, floorTypeId, levelId)', 'Wall.Create(...)', 'Slab.New()'], ans: 1, exp: 'doc.Create.NewFloor đã bị xóa từ Revit 2023; Floor.Create là hàm chuẩn duy nhất từ Revit 2022 đến 2027.' },
                            { q: 'Khi đặt hàng loạt 14 cọc từ Layer 01_COC_D1000, thao tác nào bắt buộc gọi trên FamilySymbol trước khi gọi NewFamilyInstance?', opts: ['if (!symbol.IsActive) symbol.Activate();', 'symbol.Dispose();', 'doc.Close();', 'symbol.Delete();'], ans: 0, exp: 'FamilySymbol chưa kích hoạt sẽ ném ngoại lệ FamilySymbol is not active khi tạo thực thể đầu tiên.' }
                        ],
                        qaqc: ['Trích xuất thành công đủ 14 tim Cọc D1000, 2 Bệ mố và 2 Thân trụ xiên 15° từ file DXF input', 'Dùng Floor.Create + IsCounterclockwise đảm bảo Bê tông lót nở ra ngoài 100mm', 'Đặt toàn bộ trong 1 Transaction duy nhất và gọi symbol.Activate()'],
                        video: [
                            { t: '1. Import file input_MatBang_Coc_BeMo_HoVoi_CAD.dxf vào Revit', d: 'Kiểm tra 4 Layer chuẩn Cầu Đường bằng RevitLookup trước khi code.' },
                            { t: '2. Trích GeometryInstance & Lọc theo tên Layer CAD', d: 'Phân loại tự động Arc (Cọc D1000) và Line (Bệ mố + Thân trụ xiên 15°).' },
                            { t: '3. Tự động đặt 14 Cọc + Bê tông lót mở rộng 100mm', d: 'Dùng CurveLoop.CreateViaOffset có kiểm tra chiều và Floor.Create chuẩn R2026.' },
                            { t: '4. Tính góc xiên 15° từ cạnh chữ nhật & Xoay Thân trụ T1', d: 'Dùng Math.Atan2 và ElementTransformUtils.RotateElement đạt sai số 0.001°.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.7: Add-in Dựng Tự Động Cọc, Trụ Xiên & Bê Tông Lót từ DXF Cầu Hố Voi',
                            scenario: 'Tải file CAD DXF thực tế input_MatBang_Coc_BeMo_HoVoi_CAD.dxf (đã tạo sẵn đủ 4 Layer Cầu Hố Voi), link vào mô hình Lab và chạy Add-in C# dựng tự động Cọc D1000 + Bệ mố + Bê tông lót mở rộng 100mm.',
                            requirements: [
                                'Lọc đúng 3 Layer 01_COC_D1000, 02_BE_MO_M1, 03_THAN_TRU_T1 qua GraphicsStyleCategory.Name.',
                                'Dùng Floor.Create (tuyệt đối không dùng NewFloor) và kiểm tra IsCounterclockwise trước khi Offset.',
                                'Bọc toàn bộ bước tạo trong 1 Transaction và kích hoạt FamilySymbol trước khi đặt cọc.'
                            ],
                            deliverable: 'Mã nguồn C# BridgeCadToRevitCommand.cs hoàn chỉnh.',
                            inputs: [
                                { name: 'input_MatBang_Coc_BeMo_HoVoi_CAD.dxf', desc: 'File CAD DXF chuẩn 4 Layer: 01_COC_D1000, 02_BE_MO_M1, 03_THAN_TRU_T1, 04_TIM_CAU', content: bridgeDxf() },
                                { name: 'starter_7_7.cs', desc: 'Khung lệnh CAD-to-Revit Cầu Hố Voi', content: `// TODO: Ket hop BridgeCadImportFilter + BridgeCadToRevitEngine.ExtractBridgeCad + Floor.Create\n` }
                            ],
                            rubric: {
                                required: ['ImportInstance', 'GraphicsStyle', 'Floor.Create', 'IsCounterclockwise'],
                                forbidden: ['NewFloor', 'DisplayUnitType', 'IntegerValue'],
                                minLength: 150
                            }
                        }
                    },
                    {
                        id: '7.8',
                        title: 'Đồ án Add-in 2: Tạo Cốt Thép Thân Trụ T1 & Xà Mũ Cầu Suối Chợ N2 (PierSolidInfo + Rebar.CreateFromCurves + BarModelDiameter)',
                        subtitle: 'Chinh phục bài toán khó nhất của Revit API Kết cấu Cầu: tách dữ liệu hình học Thân trụ & Xà mũ (PierSolidInfo), rải cốt thép đai 3 vùng mật độ (@100/@200/@100 theo TCVN 11823), dựng thép dọc D25/D32 uốn neo bằng Rebar.CreateFromCurves và dùng BarModelDiameter chống đâm thủng lớp Cover.',
                        manual: 'Rải tay từng thanh thép dọc D25/D32, thép đai chữ nhật + đai móc C cho 10 thân trụ cầu khác nhau chiều cao, mỗi khi chỉnh lớp bảo vệ Cover từ 50mm sang 75mm lại phải kéo chỉnh hàng trăm thanh thép.',
                        pro: 'Xây dựng lớp PierSolidInfo đọc tự động tiết diện (B, H, chiều cao thân trụ, vector phương X/Y từ Transform của Trụ xiên), tự tính vùng tăng cường đai đầu/chân trụ (L_zone = max(B, H, L/6)), tạo thanh thép 3D bằng Rebar.CreateFromCurves dùng BarModelDiameter chuẩn Revit 2022–2027 và gán ngay Partition + Unobscured 3D.',
                        svg: 'rebar_k0_lod400',
                        svgCap: 'Kiến trúc Add-in Cốt Thép Thân Trụ Cầu Suối Chợ N2: PierSolidInfo → Đai 3 vùng (@100/@200/@100) + Thép dọc D25 + Partition',
                        shortcuts: ['Rebar.CreateFromCurves', 'barType.BarModelDiameter', 'SetLayoutAsMaximumSpacing', 'SetUnobscuredInView'],
                        theory: `<p><strong>1. Bài toán hình học <code>PierSolidInfo</code> cho Trụ Cầu Suối Chợ Nhánh 2 (1.8m × 2.6m, Cao 6.2m, Skew 15°):</strong> Không giống cột nhà vuông vắn theo trục XY, thân trụ cầu thường xoay theo góc xiên <code>Skew</code> hoặc bám cung cong tim tuyến. Vì vậy <strong>KHÔNG BAO GIỜ dùng <code>BoundingBoxXYZ</code> toàn cục</strong> (vì hộp bao trục XY của trụ xoay 15° sẽ bị phình to hơn tiết diện thực tế!). Thay vào đó, lớp <code>PierSolidInfo</code> trích trực tiếp hệ trục cục bộ từ <code>pierInstance.GetTransform()</code> (<code>Origin</code>, <code>BasisX</code>, <code>BasisY</code>, <code>BasisZ</code>) và chiều rộng <code>B</code>, chiều dài <code>L</code>, chiều cao <code>H</code> thật của khối Solid.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2 text-xs">
                            <div class="font-extrabold text-emerald-900">Công Thức Tọa Độ Chính Xác Từng Milimet (Không Đụng Cover — Không Va Chạm):</div>
                            <ul class="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>Lớp bảo vệ bê tông cầu (<code>Cover</code>):</strong> Tối thiểu <code>50 mm</code> (thân trụ trên cạn) hoặc <code>75 mm</code> (vùng ngập nước/ven biển theo TCVN 11823).</li>
                                <li><strong>Đường kính gân thực tế <code>BarModelDiameter</code> (Revit 2022–2027):</strong> Luôn thay <code>BarDiameter</code> cũ bằng <code>barType.BarModelDiameter</code> (ví dụ thép D25 có đường kính danh nghĩa 25mm nhưng đường kính gân thực tế ≈ 28mm!).</li>
                                <li><strong>Khoảng lùi tim thép đai:</strong> <code>offsetStirrup = Cover + dStirrup_Model / 2</code>.</li>
                                <li><strong>Khoảng lùi tim thép chủ D25:</strong> <code>offsetMain = Cover + dStirrup_Model + dMain_Model / 2</code> (luôn nằm gọn bên trong lòng đai, 0 va chạm 3D!).</li>
                                <li><strong>Chia 3 vùng đai kháng chấn TCVN 11823:</strong> Vùng chân trụ (<code>H_bot = 1,500mm</code>, đai D12 @100mm) → Vùng giữa thân (<code>H_mid = 3,200mm</code>, đai D12 @200mm) → Vùng đỉnh trụ ngàm xà mũ (<code>H_top = 1,500mm</code>, đai D12 @100mm).</li>
                            </ul>
                        </div>`,
                        pitfall: 'Lỗi kinh điển khi tạo cốt thép bằng Rebar.CreateFromCurves: dùng nhầm BoundingBox toàn cục cho trụ xiên 15° (làm thép bay ra ngoài bê tông!) hoặc dùng BarDiameter cũ khiến gân thép chạm/xuyên qua thanh đai khi soi Clash LOD 400.',
                        snippetTitle: 'PierRebarEngine.cs',
                        snippet: `using System.Collections.Generic;
using Autodesk.Revit.DB;
using Autodesk.Revit.DB.Structure;
using InfraBIM.BridgeSuite.Core;

namespace InfraBIM.BridgeSuite.Services
{
    public static class PierRebarEngine
    {
        public static Rebar CreatePierStirrupZone(
            Document doc, Element pierHost, Transform pierTf,
            double bMm, double lMm, double zStartMm, double zoneHeightMm,
            double coverMm, double spacingMm, RebarBarType stirrupType, RebarHookType hook135, string partition)
        {
            // CHUAN REVIT 2022-2027: Dung BarModelDiameter tinh dung duong kinh gan thep!
            double dModelFt = stirrupType.BarModelDiameter;
            double off = coverMm.MmToFeet() + dModelFt * 0.5;
            double hx = bMm.MmToFeet() * 0.5 - off;
            double hy = lMm.MmToFeet() * 0.5 - off;
            double z0 = zStartMm.MmToFeet();

            // 4 goc dai trong he truc cuc bo cua Tru xien (Transform.OfPoint)
            XYZ p1 = pierTf.OfPoint(new XYZ(-hx, -hy, z0));
            XYZ p2 = pierTf.OfPoint(new XYZ( hx, -hy, z0));
            XYZ p3 = pierTf.OfPoint(new XYZ( hx,  hy, z0));
            XYZ p4 = pierTf.OfPoint(new XYZ(-hx,  hy, z0));

            var curves = new List<Curve>
            {
                Line.CreateBound(p1, p2), Line.CreateBound(p2, p3),
                Line.CreateBound(p3, p4), Line.CreateBound(p4, p1)
            };

            Rebar stirrup = Rebar.CreateFromCurves(
                doc, RebarStyle.StirrupTie, stirrupType, hook135, hook135,
                pierHost, pierTf.BasisZ, curves,
                RebarHookOrientation.Left, RebarHookOrientation.Left, true, true);

            stirrup.GetShapeDrivenAccessor().SetLayoutAsMaximumSpacing(
                spacingMm.MmToFeet(), zoneHeightMm.MmToFeet(), true, true, true);
            stirrup.get_Parameter(BuiltInParameter.NUMBER_PARTITION_PARAM)?.Set(partition);
            return stirrup;
        }
    }
}`,
                        quiz: { q: 'Vì sao khi bố trí cốt thép cho Thân Trụ xoay xiên 15° (Cầu Suối Chợ N2), ta KHÔNG ĐƯỢC tính 4 góc thanh đai từ BoundingBoxXYZ toàn cục?', opts: ['BoundingBox toàn cục luôn căn theo trục XY thế giới nên bị phình to và sai góc xoay của Trụ xiên', 'BoundingBox không có tọa độ Z', 'Revit không cho đọc BoundingBox', 'Vì thép đai không cần tọa độ'], ans: 0, exp: 'Phải dùng hệ trục cục bộ pierInstance.GetTransform() (BasisX, BasisY, BasisZ) rồi ánh xạ bằng pierTf.OfPoint() để khung thép khớp chính xác góc xiên 15°.' },
                        quizzes: [
                            { q: 'Thuộc tính nào của RebarBarType trên Revit 2022–2027 trả về đường kính có gân thực tế để tính khe hở không va chạm giữa thép chủ và thép đai?', opts: ['BarDiameter', 'BarModelDiameter', 'RadiusMm', 'NominalSize'], ans: 1, exp: 'BarModelDiameter phản ánh đường kính ngoài cả gân thép (khắc phục cảnh báo obsolete của BarDiameter cũ).' },
                            { q: 'Với Cover = 50mm, đai D12 (BarModelDiameter = 14mm) và thép chủ D25 (BarModelDiameter = 28mm), tim thép chủ cần lùi vào từ mép bê tông bao nhiêu mm?', opts: ['50 mm', '78 mm (= 50 + 14 + 28/2)', '62 mm', '92 mm'], ans: 1, exp: 'offsetMain = Cover (50) + dStirrup_Model (14) + dMain_Model/2 (14) = 78 mm.' },
                            { q: 'Phương thức nào điều khiển rải hàng loạt thanh đai theo bước tối đa (ví dụ @100mm trên đoạn 1,500mm) của một đối tượng Rebar?', opts: ['rebar.GetShapeDrivenAccessor().SetLayoutAsMaximumSpacing(...)', 'rebar.SetSpacing()', 'Array.Create()', 'MoveElement()'], ans: 0, exp: 'GetShapeDrivenAccessor().SetLayoutAsMaximumSpacing thiết lập bước rải chuẩn cho vùng tăng cường đầu/chân trụ.' }
                        ],
                        qaqc: ['Dùng pierTf.OfPoint() theo hệ trục cục bộ Trụ xiên (0 dùng BoundingBox toàn cục)', 'Dùng BarModelDiameter cho cả thép đai lẫn thép chủ', 'Chia đúng 3 vùng đai (@100/@200/@100) và gán Partition BR02-T1-PIER'],
                        video: [
                            { t: '1. Phân tích Hồ sơ Thép Trụ T1 Cầu Suối Chợ N2', d: 'Đọc bảng pier_T1_rebar_specs.csv: 36 thanh chủ D25, đai 3 vùng D12 @100/@200/@100, Cover 50mm.' },
                            { t: '2. Xây dựng PierSolidInfo bằng Transform cục bộ', d: 'Xử lý chuẩn cả trụ thẳng lẫn trụ xiên 15° không bao giờ bung Cover.' },
                            { t: '3. Gọi Rebar.CreateFromCurves & BarModelDiameter', d: 'Sinh tự động 3 vùng đai móc 135° và dàn thép chủ uốn neo chữ L vào bệ móng.' },
                            { t: '4. Gán Partition & Kiểm tra 3D View Unobscured', d: 'Bật hiển thị rõ nét 3D LOD 400 và đối chiếu khối lượng thép với 06.THKL.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.8: Add-in Tạo Cốt Thép 3 Vùng Thân Trụ T1 Cầu Suối Chợ N2',
                            scenario: 'Đọc thông số từ file pier_T1_rebar_specs.csv và viết lệnh C# tự động tạo 3 vùng đai D12 (@100 chân / @200 giữa / @100 đỉnh) + gán Partition "BR02-T1-PIER" cho Thân trụ xoay xiên 15°.',
                            requirements: [
                                'Sử dụng BarModelDiameter để tính chính xác tọa độ tim đai và tim thép chủ.',
                                'Dùng Transform cục bộ (pierTf.OfPoint) và Rebar.CreateFromCurves.',
                                'Rải 3 vùng đai bằng GetShapeDrivenAccessor().SetLayoutAsMaximumSpacing().'
                            ],
                            deliverable: 'Mã nguồn C# PierRebarEngine.cs + PierRebarCommand.cs.',
                            inputs: [
                                { name: 'pier_T1_rebar_specs.csv', desc: 'Bảng thông số cốt thép Trụ T1 Cầu Suối Chợ Nhánh 2', content: pierRebarCsv() },
                                { name: 'PierRebarWindow.xaml', desc: 'Hộp thoại nhập đường kính, Cover, 3 vùng bước đai Trụ T1', content: `<Window x:Class="InfraBIM.BridgeSuite.Views.PierRebarWindow"\n        xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"\n        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"\n        Title="InfraBIM — Rải Cốt Thép Thân Trụ Cầu (TCVN 11823)" Height="340" Width="460" WindowStartupLocation="CenterOwner">\n  <StackPanel Margin="16">\n    <TextBlock Text="Cầu Suối Chợ N2 — Thân Trụ T1 (1.8m x 2.6m x 6.2m)" FontWeight="Bold" Foreground="#065f46" Margin="0,0,0,10"/>\n    <TextBlock Text="Lớp bảo vệ Cover (mm):"/><TextBox Text="{Binding CoverMm}" Margin="0,2,0,8"/>\n    <TextBlock Text="Bước đai vùng đầu/chân (mm):"/><TextBox Text="{Binding EndZoneSpacingMm}" Margin="0,2,0,8"/>\n    <TextBlock Text="Bước đai vùng giữa (mm):"/><TextBox Text="{Binding MidZoneSpacingMm}" Margin="0,2,0,12"/>\n    <Button Content="Tạo Cốt Thép 3D LOD 400" Height="34" Background="#059669" Foreground="White" FontWeight="Bold"/>\n  </StackPanel>\n</Window>\n` },
                                { name: 'starter_7_8.cs', desc: 'Khung lệnh gọi 3 vùng đai cho Trụ T1', content: `// TODO: Goi PierRebarEngine.CreatePierStirrupZone cho 3 vung chan (1.5m @100), giua (3.2m @200), dinh (1.5m @100)\n` }
                            ],
                            rubric: {
                                required: ['BarModelDiameter', 'Rebar.CreateFromCurves', 'SetLayoutAsMaximumSpacing', 'OfPoint'],
                                forbidden: ['BarDiameter', 'DisplayUnitType', 'IntegerValue'],
                                minLength: 150
                            }
                        }
                    },
                    {
                        id: '7.9',
                        title: 'Đồ án Add-in 3: Tính Diện Tích Ván Khuôn Mố/Trụ/Dầm Cầu (FaceNormal + BooleanOperationsUtils + DirectShape)',
                        subtitle: 'Bóc tách tự động khối lượng ván khuôn (m²) chính xác đến từng phần tiếp xúc cho Bệ mố, Thân trụ, Xà mũ và Dầm cầu: phân loại mặt đứng/đáy bằng vector pháp tuyến FaceNormal, trừ chính xác vùng giao cắt bằng BooleanOperationsUtils và vẽ lớp vỏ DirectShape tô màu kiểm toán trực quan!',
                        manual: 'Đo tay từng mặt bên và mặt đáy xà mũ bằng công cụ Measure rồi tự trừ diện tích 2 đầu thân trụ trên bảng tính Excel, mất nguyên ngày cho 1 cây cầu và rất dễ nhầm khi xà mũ vát nghiêng.',
                        pro: 'Add-in C# duyệt mọi Face của Solid cấu kiện cầu, lọc theo quy tắc FaceNormal (Móng/Thân: mặt đứng |Z| < 0.05; Xà mũ/Dầm: cả mặt đứng & mặt đáy Z <= 0.05), tự động trừ vùng tiếp xúc với cấu kiện lân cận qua BooleanOperationsUtils.Difference, ghi vào tham biến HTC_Formwork_m2 và tạo lớp kiểm chứng DirectShape!',
                        svg: 'csharp_bridge_formwork',
                        svgCap: 'Thuật toán bóc ván khuôn Xà mũ Trụ T1: Lọc mặt đứng + đáy hẫng, trừ 2 vùng tiếp xúc Thân trụ bằng Solid Boolean',
                        shortcuts: ['face.ComputeNormal(uv)', 'BooleanOperationsUtils', 'UnitTypeId.SquareMeters', 'DirectShape.CreateElement'],
                        theory: `<p><strong>1. Tại sao Bóc Ván Khuôn Cầu bằng C# Revit API có giá trị thương mại rất cao?</strong> Revit mặc định KHÔNG có tham biến diện tích ván khuôn (<code>Formwork Area</code>) chính xác cho kết cấu cầu! Nếu dùng tham biến <code>Area</code> thông thường sẽ bị tính cả <strong>mặt đỉnh đổ bê tông</strong> (không đóng ván khuôn) và tính đúp cả <strong>vùng đáy xà mũ đang gác trực tiếp lên 2 thân trụ</strong>. Đây chính là bài toán thực tế làm nên giá trị của Add-in Cầu Đường chuyên nghiệp.</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2 text-xs">
                            <div class="font-extrabold text-emerald-900">Quy Tắc Vector Pháp Tuyến (FaceNormal) &amp; Trừ Giao Cắt Cho 4 Bộ Phận Cầu:</div>
                            <div class="overflow-x-auto rounded-lg"><table class="w-full text-left border-collapse text-[11px] bg-white rounded-lg overflow-hidden">
                                <thead class="bg-emerald-100 text-emerald-950">
                                    <tr><th class="p-2 border">Cấu kiện Cầu</th><th class="p-2 border">Điều kiện FaceNormal.Z</th><th class="p-2 border">Vùng cần trừ (Contact Deduction)</th></tr>
                                </thead>
                                <tbody class="text-slate-700">
                                    <tr><td class="p-2 border font-semibold">Bệ mố / Bệ trụ</td><td class="p-2 border"><code>Math.Abs(n.Z) &lt; 0.05</code> (Chỉ mặt thành đứng)</td><td class="p-2 border">Không (mặt đáy đặt lên BT lót)</td></tr>
                                    <tr><td class="p-2 border font-semibold">Thân trụ / Thân mố</td><td class="p-2 border"><code>Math.Abs(n.Z) &lt; 0.05</code> (Mặt đứng / vát nghiêng)</td><td class="p-2 border">Trừ phần tiếp xúc tường cánh / gờ giảm tải</td></tr>
                                    <tr><td class="p-2 border font-semibold">Xà mũ Trụ T1</td><td class="p-2 border"><code>n.Z &lt;= 0.05</code> (Mặt đứng + Mặt đáy hẫng)</td><td class="p-2 border"><strong>Trừ 2 tiết diện đỉnh Thân trụ (2 × 1.8 × 2.6 = 9.36 m²)</strong></td></tr>
                                    <tr><td class="p-2 border font-semibold">Dầm I33 / Dầm hộp</td><td class="p-2 border"><code>n.Z &lt;= 0.05</code> (Thành dầm + Đáy dầm)</td><td class="p-2 border">Trừ diện tích đệm gối cầu tiếp xúc</td></tr>
                                </tbody>
                            </table></div>
                        </div>
                        <p class="mt-3"><strong>2. Kiểm toán trực quan bằng <code>DirectShape</code> (Transparent Audit):</strong> Khi thanh toán khối lượng với Tư vấn Giám sát (TVGS), con số trong Schedule chưa đủ thuyết phục — hãy xuất thêm các mặt ván khuôn đã lọc thành 1 lớp vỏ mỏng <code>DirectShape</code> tô màu xanh lá bán trong suốt (hoặc ẩn/hiện trên View <code>3D_Formwork_QAQC</code>) để TVGS nhìn bằng mắt thường thấy ngay Add-in đã <strong>trừ sạch 9.36 m² vùng đỉnh thân trụ</strong>!</p>`,
                        pitfall: 'Bẫy BooleanOperationsUtils khi 2 cấu kiện chỉ chạm bề mặt (Touching) chứ không xuyên lồng (Overlapping): phép Difference trực tiếp lên 2 khối chỉ chạm mặt sẽ không trừ được diện tích! Giải pháp vàng: tịnh tiến bản sao Solid cấu kiện lân cận (ví dụ Thân trụ) lên +5mm (Transform.CreateTranslation) trước khi chạy Boolean Difference (hoặc tính giao cắt 2D mặt đáy bằng Face.Intersect) để trừ sạch 100% vùng tiếp xúc!',
                        snippetTitle: 'BridgeFormworkCalculator.cs',
                        snippet: `using System;
using System.Collections.Generic;
using System.Linq;
using Autodesk.Revit.DB;
using InfraBIM.BridgeSuite.Core;

namespace InfraBIM.BridgeSuite.Services
{
    public static class BridgeFormworkCalculator
    {
        public static double ComputeNetFormworkM2(Document doc, Element target, bool includeSoffit)
        {
            List<Solid> targetSolids = target.GetAllSolids();
            if (targetSolids.Count == 0) return 0.0;

            // Tim cac cau kien lan can cham vao target bang Quick Filter (BoundingBox mo rong 20mm)
            BoundingBoxXYZ bb = target.get_BoundingBox(null);
            double pad = 20.0.MmToFeet();
            var outline = new Outline(bb.Min - new XYZ(pad, pad, pad), bb.Max + new XYZ(pad, pad, pad));
            var neighbors = new FilteredElementCollector(doc)
                .WherePasses(new BoundingBoxIntersectsFilter(outline))
                .WhereElementIsNotElementType()
                .Where(e => e.Id != target.Id && e.Category != null)
                .ToList();

            double netSqFt = 0.0;
            foreach (Solid rawSolid in targetSolids)
            {
                Solid working = SolidUtils.Clone(rawSolid);
                foreach (Element nb in neighbors)
                {
                    foreach (Solid nbSolid in nb.GetAllSolids())
                    {
                        try
                        {
                            // Dich nhe +5mm theo phuong Z de bat vung tiep xuc (touching) giua Xa mu va Than tru
                            Solid shifted = SolidUtils.CreateTransformed(nbSolid, Transform.CreateTranslation(new XYZ(0, 0, 5.0.MmToFeet())));
                            working = BooleanOperationsUtils.ExecuteBooleanOperation(working, shifted, BooleanOperationsType.Difference);
                        }
                        catch { /* Bo qua neu khong giao nhau */ }
                    }
                }

                foreach (Face face in working.Faces)
                {
                    BoundingBoxUV uvBox = face.GetBoundingBox();
                    UV mid = (uvBox.Min + uvBox.Max) * 0.5;
                    XYZ normal = face.ComputeNormal(mid);

                    // Loai mat dinh do be tong (normal.Z > 0.05)
                    if (normal.Z > 0.05) continue;
                    // Neu la Be mong / Than tru: chi tinh mat thanh dung (|Z| <= 0.05)
                    if (!includeSoffit && normal.Z < -0.05) continue;

                    netSqFt += face.Area;
                }
            }
            return netSqFt.SqFeetToSqMeters();
        }
    }
}`,
                        quiz: { q: 'Với Xà mũ Trụ T1 Cầu Suối Chợ N2 (14.5m × 2.4m × 1.8m) gác lên 2 Thân trụ (1.8m × 2.6m), diện tích ván khuôn thực tế (m²) sau khi trừ 2 đầu thân trụ là bao nhiêu?', opts: ['95.70 m² (chưa trừ)', '86.34 m² (= 2*(14.5+2.4)*1.8 + 14.5*2.4 - 2*1.8*2.6)', '60.84 m² (chỉ mặt bên)', '130.50 m² (tính cả mặt đỉnh)'], ans: 1, exp: 'Mặt thành = 60.84 m², Mặt đáy tổng = 34.80 m² → Tổng thô = 95.64 m², trừ 2 tiếp xúc thân trụ (9.36 m²) ≈ 86.28–86.34 m².' },
                        quizzes: [
                            { q: 'Điều kiện lọc vector pháp tuyến face.ComputeNormal(mid) nào giúp loại bỏ chính xác mặt đỉnh đổ bê tông (không cần ván khuôn)?', opts: ['if (normal.Z > 0.05) continue;', 'if (normal.Z < 0) continue;', 'if (normal.X == 0) continue;', 'if (normal.Y > 0) continue;'], ans: 0, exp: 'Mặt đỉnh hướng lên trên có vector pháp tuyến Z ≈ +1.0 (> 0.05) nên được loại khỏi tổng diện tích ván khuôn.' },
                            { q: 'Vì sao trước khi chạy BooleanOperationsUtils.Difference giữa Xà mũ và Thân trụ, ta nên Clone Solid và dịch nhẹ bản sao Thân trụ lên +5mm?', opts: ['Để làm vỡ mô hình Revit', 'Vì 2 khối chỉ tiếp xúc bề mặt (Touching) sẽ không tạo giao thể tích để phép Difference cắt bỏ phần mặt đáy tiếp xúc', 'Để tăng diện tích ván khuôn lên 5%', 'Vì Revit bắt buộc dịch chuyển mọi Solid'], ans: 1, exp: 'Dịch nhẹ bản sao (không sửa Element thật!) tạo phần lồng 5mm để Boolean Difference loại sạch chính xác diện tích đáy tiếp xúc.' },
                            { q: 'Đối tượng Revit API nào cho phép tạo lớp hình học kiểm chứng màu bán trong suốt cho các mặt ván khuôn mà không tạo Family nặng?', opts: ['DirectShape.CreateElement(doc, categoryId)', 'Wall.Create()', 'Grid.Create()', 'Level.Create()'], ans: 0, exp: 'DirectShape tạo hình học nhẹ ngay trong Project để TVGS soi trực quan các mặt đã tính ván khuôn.' }
                        ],
                        qaqc: ['Lọc chính xác mặt đứng/đáy bằng Face.ComputeNormal(mid)', 'Trừ sạch diện tích tiếp xúc Xà mũ – Thân trụ (sai số so với expected_Bridge_Formwork_SuoiCho.csv < 0.5%)', 'Quy đổi ft² → m² bằng UnitTypeId.SquareMeters và ghi vào tham biến HTC_Formwork_m2'],
                        video: [
                            { t: '1. Mở bảng chuẩn expected_Bridge_Formwork_SuoiCho.csv', d: 'Đối chiếu 5 cấu kiện cầu: Bệ M1 (93.00 m²), Thân M1 (188.88 m²), Trụ T1 (54.56 m²), Xà mũ T1 (86.34 m²).' },
                            { t: '2. Viết bộ lọc FaceNormal cho Thành đứng & Đáy hẫng', d: 'Phân biệt chính xác includeSoffit = false (Móng/Thân) vs true (Xà mũ/Dầm).' },
                            { t: '3. Thực thi SolidUtils.Clone + BooleanOperationsUtils.Difference', d: 'Tự động trừ sạch 9.36 m² vùng đáy xà mũ gác lên 2 thân trụ mà không làm hỏng mô hình gốc.' },
                            { t: '4. Ghi tham biến HTC_Formwork_m2 & Dựng DirectShape QA/QC', d: 'Xuất bảng BOQ ván khuôn 1-click sẵn sàng trình TVGS duyệt thanh toán.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.9: Add-in Tính Ván Khuôn Cầu Có Trừ Giao Cắt Boolean',
                            scenario: 'Viết lệnh C# tính diện tích ván khuôn thực (m²) cho Xà mũ Trụ T1 và Bệ Mố M1, ghi kết quả vào tham biến HTC_Formwork_m2 và đối chiếu với file expected_Bridge_Formwork_SuoiCho.csv (yêu cầu sai số < 0.5%).',
                            requirements: [
                                'Dùng Face.ComputeNormal(mid) loại mặt đỉnh (normal.Z > 0.05).',
                                'Dùng SolidUtils.Clone + BooleanOperationsUtils.ExecuteBooleanOperation(..., Difference) để trừ vùng tiếp xúc.',
                                'Quy đổi sang m² bằng UnitTypeId.SquareMeters.'
                            ],
                            deliverable: 'Mã nguồn C# BridgeFormworkCalculator.cs + kết quả đối chiếu CSV.',
                            inputs: [
                                { name: 'expected_Bridge_Formwork_SuoiCho.csv', desc: 'Bảng khối lượng ván khuôn chuẩn kiểm chứng Cầu Hố Voi & Suối Chợ N2', content: bridgeFwCsv() },
                                { name: 'starter_7_9.cs', desc: 'Khung lệnh bóc ván khuôn Cầu C#', content: `// TODO: Goi BridgeFormworkCalculator.ComputeNetFormworkM2 va ghi vao HTC_Formwork_m2\n` }
                            ],
                            rubric: {
                                required: ['ComputeNormal', 'BooleanOperationsUtils', 'UnitTypeId.SquareMeters|SqFeetToSqMeters', 'SolidUtils.Clone'],
                                forbidden: ['DisplayUnitType', 'IntegerValue'],
                                minLength: 150
                            }
                        }
                    },
                    {
                        id: '7.10',
                        title: 'Đồ án Add-in 4: Auto-Tag Tọa Độ VN-2000 (IndependentTag căn BoundingBox), NewDimension Lưới Trụ & Xuất BOQ 2 Chiều',
                        subtitle: 'Hoàn thiện khâu ra bản vẽ thi công Cầu Đường siêu tốc: tự gắn Tag tọa độ VN-2000 28 tim cọc không chồng chữ bằng kiểm tra va chạm BoundingBox 2D, tự bắn chuỗi Dim kích thước khoảng cách tim cọc/trụ bằng doc.Create.NewDimension và đồng bộ 2 chiều BOQ sang CSV/Excel.',
                        manual: 'Gắn tay 28 Tag cọc + 16 Tag dầm I33 rồi ngồi kéo từng nhãn bị chồng chữ lên nhau, bắn tay từng chuỗi Dim khoảng cách tim cọc trên 15 bản vẽ mặt bằng mố trụ.',
                        pro: 'Add-in C# gọi IndependentTag.Create (Revit 2022–2027), chạy vòng lặp kiểm tra giao cắt BoundingBox 2D tự dịch chuyển Leader tránh đè chữ 100%, thu thập ReferenceArray từ lưới trục/tâm cọc gọi doc.Create.NewDimension() và xuất/nhập BOQ Cầu 2 chiều khớp 06.THKL.',
                        svg: 'auto_sheet_tag',
                        svgCap: 'Tự động hóa Shop Drawing Cầu: IndependentTag (Anti-Overlap BoundingBox) + NewDimension ReferenceArray + BOQ CSV 2 Chiều',
                        shortcuts: ['IndependentTag.Create', 'doc.Create.NewDimension', 'ReferenceArray', 'tag.TagHeadPosition'],
                        theory: `<p><strong>1. Thuật toán Auto-Tag không chồng chữ (Anti-Overlap BoundingBox) cho Mặt bằng 28 Cọc Cầu Hố Voi:</strong> Các cọc khoan nhồi D1000 đặt cách nhau 3.0m–3.6m trên mặt bằng tỷ lệ 1:100 rất dễ bị nhãn Tag tọa độ VN-2000 đè lên nhau. Giải pháp C# thương mại gồm 3 bước gọn gàng:</p>
                        <ol class="list-decimal pl-5 mt-2 space-y-1.5 text-slate-700 text-xs leading-relaxed">
                            <li>Gọi <code>IndependentTag.Create(doc, tagTypeId, view.Id, new Reference(pile), true, TagOrientation.Horizontal, headPt)</code>.</li>
                            <li>Gọi <code>doc.Regenerate()</code> để Revit tính toán xong kích thước thực tế <code>BoundingBoxXYZ</code> của hộp chữ Tag trên View đó.</li>
                            <li>Kiểm tra giao cắt 2D (<code>X, Y</code>) với danh sách các <code>BoundingBox</code> Tag đã đặt trước đó; nếu đè nhau, tự động dịch chuyển <code>tag.TagHeadPosition</code> theo 8 hướng đồng hồ với bước nhảy <code>400 mm</code> tỷ lệ bản vẽ cho tới khi hết chồng lấn!</li>
                        </ol>
                        <p class="mt-3"><strong>2. Tự động bắn chuỗi kích thước <code>doc.Create.NewDimension</code>:</strong> Để bắn chuỗi Dim khoảng cách giữa các Lưới trục Cầu (<code>M1 → T1 → M2</code>) hoặc khoảng cách tim cọc <code>P01 → P07</code>, ta thu thập đối tượng <code>Reference</code> thật (từ <code>new Reference(grid)</code> hoặc <code>fi.GetReferences(FamilyInstanceReferenceType.CenterLeftRight)</code>) nạp vào <code>ReferenceArray</code> (phải có ≥ 2 phần tử song song nhau!) và truyền đường gióng <code>Line</code> vuông góc với các mặt tham chiếu đó vào <code>doc.Create.NewDimension(activeView, dimLine, refArray)</code>.</p>`,
                        pitfall: 'Lỗi phổ biến khi gọi doc.Create.NewDimension(): truyền ReferenceArray chỉ có 1 phần tử, hoặc đường gióng dimLine bị SONG SONG với các lưới trục (phải VUÔNG GÓC với lưới trục mới bắn Dim được!), hoặc không gọi doc.Regenerate() trước khi đọc BoundingBox của IndependentTag vừa tạo (sẽ trả về null!).',
                        snippetTitle: 'BridgeAutoTagAndDimService.cs',
                        snippet: `using System.Collections.Generic;
using System.Linq;
using Autodesk.Revit.DB;
using InfraBIM.BridgeSuite.Core;

namespace InfraBIM.BridgeSuite.Services
{
    public static class BridgeAutoTagAndDimService
    {
        public static Dimension? CreateGridChainDimension(Document doc, View view, IList<Grid> parallelGrids, double offsetMeters)
        {
            if (parallelGrids.Count < 2) return null;

            // Lay huong vuong goc voi Luoi truc (vi du cac luoi M1, T1, M2 song song truc Y -> dimLine nam ngang truc X)
            Line firstLine = (Line)parallelGrids[0].Curve;
            XYZ gridDir = firstLine.Direction.Normalize();
            XYZ dimDir = XYZ.BasisZ.CrossProduct(gridDir).Normalize();

            var ordered = parallelGrids.OrderBy(g => ((Line)g.Curve).Origin.DotProduct(dimDir)).ToList();
            XYZ pStart = ((Line)ordered.First().Curve).GetEndPoint(1) + gridDir * offsetMeters.MetersToFeet();
            XYZ pEnd   = pStart + dimDir * 10.0;
            Line dimLine = Line.CreateBound(pStart, pEnd);

            var refs = new ReferenceArray();
            foreach (Grid g in ordered) refs.Append(new Reference(g));

            return doc.Create.NewDimension(view, dimLine, refs);
        }

        public static bool BoxesOverlap2D(BoundingBoxXYZ a, BoundingBoxXYZ b)
            => !(a.Max.X < b.Min.X || a.Min.X > b.Max.X || a.Max.Y < b.Min.Y || a.Min.Y > b.Max.Y);
    }
}`,
                        quiz: { q: 'Để gọi doc.Create.NewDimension(view, dimLine, refs) bắn chuỗi Dim cho các Lưới trục Cầu M1, T1, M2 thành công, hướng của dimLine phải như thế nào so với lưới trục?', opts: ['Song song với lưới trục', 'Vuông góc với các lưới trục (dimDir = XYZ.BasisZ.CrossProduct(gridDir))', 'Nghiêng 45 độ bất kỳ', 'Thẳng đứng theo trục Z'], ans: 1, exp: 'Đường kích thước Dim phải vuông góc với các mặt/đường tham chiếu song song trong ReferenceArray.' },
                        quizzes: [
                            { q: 'Vì sao phải gọi doc.Regenerate() sau khi tạo IndependentTag.Create() nếu muốn đọc ngay BoundingBoxXYZ của nhãn Tag để tránh chồng chữ?', opts: ['Để lưu file .rvt', 'Vì Revit chưa tính toán hình học hộp chữ của Tag mới tạo cho đến khi Regenerate() được gọi (get_BoundingBox sẽ trả về null)', 'Để đóng Revit', 'Để xóa Tag cũ'], ans: 1, exp: 'Regenerate() buộc Revit dựng xong khung chữ Tag trên View hiện tại để thuật toán Anti-Overlap đo chính xác tọa độ.' },
                            { q: 'Hàm nào lấy đúng mặt tham chiếu tâm của FamilyInstance Cọc khoan nhồi để nạp vào ReferenceArray bắn Dim?', opts: ['fi.GetReferences(FamilyInstanceReferenceType.CenterLeftRight)', 'fi.Location.ToString()', 'fi.Id.ToString()', 'fi.Name'], ans: 0, exp: 'GetReferences với FamilyInstanceReferenceType.CenterLeftRight / CenterFrontBack trả về mặt phẳng tham chiếu tim chuẩn của Family.' },
                            { q: 'Tham số ReferenceArray truyền vào NewDimension yêu cầu tối thiểu bao nhiêu Reference hợp lệ?', opts: ['0', '1', 'Ít nhất 2 Reference song song nhau', 'Đúng 10 Reference'], ans: 2, exp: 'Một chuỗi Dim cần ít nhất 2 điểm/mặt tham chiếu trở lên.' }
                        ],
                        qaqc: ['Tự động bắn chuỗi Dim lưới trục M1–T1–M2 đúng phương vuông góc', 'Tag 28 cọc có thuật toán kiểm tra BoxesOverlap2D chống đè chữ', 'Xuất và nhập ngược CSV UTF-8 BOM đồng bộ 2 chiều tham biến Mark & WBS'],
                        video: [
                            { t: '1. Tự động gắn IndependentTag 28 Cọc Cầu Hố Voi', d: 'Đọc vị trí thực và truyền Reference hợp lệ vào IndependentTag.Create.' },
                            { t: '2. Cài đặt Thuật toán Anti-Overlap BoundingBox 2D', d: 'Gọi Regenerate() và tự dịch TagHeadPosition khi phát hiện chồng nhãn.' },
                            { t: '3. Tự động bắn chuỗi NewDimension cho Hệ Lưới Trụ Cầu', d: 'Dùng CrossProduct tìm phương vuông góc và nạp ReferenceArray.' },
                            { t: '4. Đồng bộ 2 chiều BOQ Cầu sang CSV UTF-8 mở thẳng Excel', d: 'Xuất bảng BOQ, chỉnh sửa tên WBS trên Excel rồi Import ngược cập nhật Revit.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.10: Auto-Tag Chống Chồng Chữ & Auto-Dim Lưới Trụ Cầu',
                            scenario: 'Sử dụng dữ liệu input_BOQ_Sync_HoVoi_7_10.csv và mô hình Lab có sẵn 4 lưới trục (M1, T1, M2, CL). Viết lệnh C# tự động bắn chuỗi Dim các lưới dọc cầu (M1–T1–M2) và gắn IndependentTag chống chồng chữ.',
                            requirements: [
                                'Lọc các Grid song song nhau và tính vector dimDir vuông góc bằng CrossProduct.',
                                'Tạo chuỗi Dim bằng doc.Create.NewDimension(view, dimLine, refs).',
                                'Cài đặt kiểm tra giao cắt BoxesOverlap2D sau khi gọi doc.Regenerate().'
                            ],
                            deliverable: 'Mã nguồn C# BridgeAutoTagAndDimService.cs + Command.',
                            inputs: [
                                { name: 'input_BOQ_Sync_HoVoi_7_10.csv', desc: 'Bảng dữ liệu đồng bộ 2 chiều Mark, WBS & Mác BT Cầu Hố Voi', content: 'Element_Mark,HTC_WBS_PourSeq,HTC_Concrete_Grade,VN2000_Note\nM1-P01,BR01-M1-PILE,C30,Coc khoan nhoi D1000\nM1-FOOT,BR01-M1-FOOT,C30,Be mong Mo M1\nT1-CAP,BR02-T1-CAP,C35,Xa mu Tru T1\nSP01-G01,BR01-SP01-I33,C50,Dam I33 DUL\n' },
                                { name: 'starter_7_10.cs', desc: 'Khung lệnh Auto-Tag & Auto-Dim Cầu', content: `// TODO: Ket hop IndependentTag.Create + doc.Regenerate() + CreateGridChainDimension\n` }
                            ],
                            rubric: {
                                required: ['NewDimension', 'ReferenceArray', 'IndependentTag.Create', 'Regenerate'],
                                forbidden: ['DisplayUnitType', 'IntegerValue'],
                                minLength: 140
                            }
                        }
                    }
                ]
            },

            // =================================================================
            // MODULE 4: TỰ ĐỘNG HÓA THỜI GIAN THỰC & PHÁT HÀNH THƯƠNG MẠI (7.11 - 7.12)
            // =================================================================
            {
                name: 'Module 4: Dynamic Model Update (DMU), Modeless WPF & Phát Hành Thương Mại',
                lessons: [
                    {
                        id: '7.11',
                        title: 'Dynamic Model Update (IUpdater + JSON Settings) & Modeless WPF (IExternalEventHandler) cho Cầu Đường',
                        subtitle: 'Bước lên đẳng cấp Senior BIM Developer: cài đặt bộ lắng nghe IUpdater tự động cập nhật ngay tọa độ VN-2000 & chiều cao Đá kê gối mỗi khi kỹ sư dịch chuyển trụ cầu, kết hợp bảng điều khiển WPF Modeless (IExternalEventHandler) nổi song song để vừa xoay 3D Cầu vừa bấm lệnh tức thì!',
                        manual: 'Mỗi lần kỹ sư sửa vị trí 1 trụ cầu hoặc đổi cao độ đỉnh xà mũ, toàn bộ bảng tọa độ VN-2000 bị lạc hậu và phải nhớ chạy lại script; hộp thoại Modal cũ khóa cứng màn hình khiến không thể zoom kiểm tra trụ cầu khi đang nhập thông số.',
                        pro: 'Triển khai IUpdater (DMU) lắng nghe ChangeTypeGeometry tự cập nhật tức thì tham biến tọa độ VN-2000 bên trong chính Transaction đang diễn ra (có nút bật/tắt lưu JSON để không làm chậm máy), kèm cửa sổ Modeless WPF Show() kết nối IExternalEventHandler cực mượt!',
                        svg: 'csharp_dmu_modeless',
                        svgCap: 'Kiến trúc thời gian thực: IUpdater tự đồng bộ VN-2000 & Modeless WPF gửi lệnh an toàn qua ExternalEvent.Raise()',
                        shortcuts: ['IUpdater.Execute', 'UpdaterRegistry.AddTrigger', 'IExternalEventHandler', 'ExternalEvent.Raise()'],
                        theory: `<p><strong>1. Dynamic Model Update (<code>IUpdater</code>) — Tự động hóa vô hình ngay khi mô hình thay đổi:</strong> Khi kỹ sư cầu di chuyển 1 cọc khoan nhồi hoặc thay đổi cao độ đỉnh trụ, Revit kích hoạt Trigger của <code>IUpdater</code> đã đăng ký lúc khởi động (<code>OnStartup</code>). Hàm <code>Execute(UpdaterData data)</code> chạy ngay <strong>bên trong chính Transaction mà người dùng vừa thực hiện</strong>, tự tính lại ngay <code>HTC_VN2000_East_Y</code>, <code>HTC_VN2000_North_X</code>, <code>HTC_Elev_HonDau_Z</code>!</p>
                        <div class="mt-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5 text-xs">
                            <div class="font-extrabold text-amber-900">3 Nguyên Tắc Sống Còn Khi Dùng IUpdater Trong Dự Án Cầu Thực Tế:</div>
                            <ul class="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                                <li><strong>TUYỆT ĐỐI KHÔNG mở <code>new Transaction(doc)</code> bên trong <code>IUpdater.Execute()</code>:</strong> Vì bạn đã đang ở sẵn trong Transaction của người dùng! Mở Transaction mới sẽ crash ngay.</li>
                                <li><strong>Chống vòng lặp vô tận (Infinite Loop):</strong> Chỉ ghi lại Parameter nếu giá trị mới chênh lệch &gt; <code>0.5 mm</code> so với giá trị cũ, và chỉ đăng ký Trigger cho đúng Category (ví dụ <code>OST_StructuralFoundation</code>), KHÔNG đăng ký cho toàn bộ Document!</li>
                                <li><strong>Lưu trạng thái ON/OFF ra file <code>bridge_dmu_settings.json</code>:</strong> Để kỹ sư có thể tạm tắt DMU khi chạy lệnh hàng loạt 10,000 đối tượng cho nhẹ máy.</li>
                            </ul>
                        </div>
                        <p class="mt-3"><strong>2. Giao diện Modeless WPF với <code>IExternalEventHandler</code>:</strong> Khác với <code>win.ShowDialog()</code> khóa cứng Revit, cửa sổ Modeless mở bằng <code>win.Show()</code> cho phép kỹ sư tự do xoay 3D kiểm tra gối cầu, chọn từng trụ rồi bấm nút trên bảng nổi. Vì sự kiện bấm nút trên cửa sổ Modeless nằm ngoài ngữ cảnh API Revit, ta phải đóng gói hành động vào lớp kế thừa <code>IExternalEventHandler</code>, đăng ký <code>ExternalEvent.Create(handler)</code> một lần trong <code>IExternalCommand</code>, rồi từ nút bấm WPF chỉ gọi <code>_extEvent.Raise()</code>!</p>`,
                        pitfall: 'Tạo ExternalEvent.Create(handler) bên trong sự kiện Click của nút WPF hoặc gọi thẳng new Transaction(doc) từ cửa sổ Modeless Show(): Revit sẽ ném ngay InvalidOperationException ("Starting a transaction from an external application running outside of API context is not allowed")!',
                        snippetTitle: 'BridgeModelessHandler.cs',
                        snippet: `using Autodesk.Revit.DB;
using Autodesk.Revit.UI;
using InfraBIM.BridgeSuite.Core;

namespace InfraBIM.BridgeSuite.Events
{
    /// <summary>Bo xu ly lenh an toan cho cua so WPF Modeless (Show) — Chay tren Main Thread Revit.</summary>
    public sealed class BridgePedestalUpdateHandler : IExternalEventHandler
    {
        public ElementId? TargetElementId { get; set; }
        public double NewPedestalHeightMm { get; set; } = 350.0;

        public void Execute(UIApplication app)
        {
            UIDocument? uidoc = app.ActiveUIDocument;
            if (uidoc == null || TargetElementId == null) return;
            Document doc = uidoc.Document;

            Element? el = doc.GetElement(TargetElementId);
            if (el == null) return;

            using var tx = new Transaction(doc, "InfraBIM Modeless: Cap nhat H_Pedestal");
            tx.Start();
            Parameter? p = el.LookupParameter("H_Pedestal_mm") ?? el.LookupParameter("Comments");
            p?.Set($"H_Pedestal={NewPedestalHeightMm:F1}mm");
            tx.Commit();
        }

        public string GetName() => "InfraBIM Bridge Modeless Pedestal Handler";
    }
}`,
                        quiz: { q: 'Vì sao nút bấm trên cửa sổ WPF Modeless (mở bằng Show() thay vì ShowDialog()) KHÔNG được mở Transaction trực tiếp mà phải gọi ExternalEvent.Raise()?', opts: ['Để chậm hơn cho dễ nhìn', 'Vì sự kiện Click của cửa sổ Modeless chạy ngoài API Context của Revit — gọi Transaction trực tiếp sẽ ném InvalidOperationException', 'Vì WPF không có nút Button', 'Vì chỉ áp dụng cho Revit 2020'], ans: 1, exp: 'ExternalEvent.Raise() xếp hàng yêu cầu để Revit tự gọi IExternalEventHandler.Execute(UIApplication) vào thời điểm API Context hợp lệ.' },
                        quizzes: [
                            { q: 'Trong hàm IUpdater.Execute(UpdaterData data), ta có cần khởi tạo new Transaction(doc) để cập nhật tham biến tọa độ VN-2000 không?', opts: ['Có, bắt buộc mở Transaction mới', 'KHÔNG — IUpdater.Execute chạy sẵn bên trong Transaction hiện hành của Revit; mở thêm Transaction sẽ gây lỗi!', 'Phải mở TransactionGroup', 'Phải đóng file Revit'], ans: 1, exp: 'Dynamic Model Update thực thi nguyên tử ngay trong Transaction đang kích hoạt nó.' },
                            { q: 'Nên đăng ký ExternalEvent.Create(handler) ở đâu để không bị lỗi InvalidOperationException?', opts: ['Trong sự kiện btnClick của cửa sổ Modeless', 'Trong IExternalCommand.Execute() (nơi có sẵn API Context hợp lệ) rồi truyền vào ViewModel/Window', 'Trong hàm destructor ~Window()', 'Trong file JSON'], ans: 1, exp: 'ExternalEvent.Create phải được gọi trong ngữ cảnh Revit API hợp lệ như IExternalCommand.Execute hoặc OnStartup.' },
                            { q: 'Để IUpdater không làm chậm hiệu năng mô hình cầu lớn, thực hành tốt nhất là gì?', opts: ['Đăng ký Trigger cho toàn bộ mọi đối tượng trong file', 'Chỉ đăng ký Trigger cho đúng Category cần theo dõi + cung cấp công tắc ON/OFF lưu trong JSON Settings', 'Chạy vòng lặp while(true)', 'Tắt hoàn toàn Undo'], ans: 1, exp: 'Giới hạn phạm vi Category Filter và cho phép người dùng bật/tắt DMU qua JSON giúp mô hình lớn luôn mượt.' }
                        ],
                        qaqc: ['Cửa sổ Modeless dùng win.Show() kết hợp ExternalEvent.Raise() (0 crash khi xoay 3D)', 'IUpdater không mở Transaction bên trong Execute() và có kiểm tra ngưỡng sai số 0.5mm', 'Có file cấu hình bridge_dmu_settings.json đọc/ghi bằng System.Text.Json'],
                        video: [
                            { t: '1. Kiến trúc IUpdater & Đăng ký UpdaterRegistry trong OnStartup', d: 'Gắn GUID định danh và Trigger chỉ theo dõi Cọc/Mố/Trụ cầu.' },
                            { t: '2. Đọc/Ghi công tắc ON/OFF bằng System.Text.Json', d: 'Nạp file bridge_dmu_settings.json không cần gói NuGet ngoài.' },
                            { t: '3. Xây dựng BridgePedestalUpdateHandler (IExternalEventHandler)', d: 'Gửi dữ liệu từ bảng điều khiển Modeless vào Main Thread Revit an toàn.' },
                            { t: '4. Demo trực tiếp: Vừa xoay 3D Cầu Hố Voi vừa chỉnh Đá kê gối', d: 'Trải nghiệm mượt mà chuẩn phần mềm thương mại Autodesk.' }
                        ],
                        practice: {
                            title: 'Thực hành 7.11: Cửa Sổ Modeless WPF & Bộ Lắng Nghe IUpdater VN-2000',
                            scenario: 'Viết một IExternalEventHandler cập nhật tham biến cao độ Đá kê gối từ cửa sổ WPF Modeless và viết khung lớp BridgeVn2000Updater kế thừa IUpdater đọc cấu hình từ bridge_dmu_settings.json.',
                            requirements: [
                                'Cài đặt IExternalEventHandler với Execute(UIApplication) và GetName().',
                                'Tạo ExternalEvent.Create(handler) trong IExternalCommand trước khi gọi win.Show().',
                                'Trong IUpdater.Execute(UpdaterData) tuyệt đối không mở Transaction mới.'
                            ],
                            deliverable: 'Mã nguồn BridgeModelessHandler.cs + BridgeVn2000Updater.cs.',
                            inputs: [
                                { name: 'bridge_dmu_settings.json', desc: 'File cấu hình JSON bật/tắt & ánh xạ tham biến VN-2000 DMU', content: BRIDGE_DMU_JSON },
                                { name: 'BridgeModelessHandler.cs', desc: 'Lớp IExternalEventHandler chuẩn Modeless WPF', content: `// Xem snippet bai 7.11\n` }
                            ],
                            rubric: {
                                required: ['IExternalEventHandler', 'ExternalEvent.Create', 'Raise()', 'IUpdater'],
                                forbidden: ['DisplayUnitType', 'IntegerValue'],
                                minLength: 150
                            }
                        }
                    },
                    {
                        id: '7.12',
                        title: 'Tạo Ribbon (IExternalApplication), Đóng Gói .bundle/MSI & Phát Hành Add-in Cầu Đường Thương Mại',
                        subtitle: 'Chạm đích Kỹ sư Phần mềm BIM Thương mại: dựng thanh Tab Ribbon "InfraBIM Bridge" chuyên nghiệp có SplitButton, Icon 32×32 PNG nhúng Embedded Resource, đóng gói bộ cài chuẩn Autodesk .bundle (PackageContents.xml) hỗ trợ tự nhận diện Revit 2024–2027 và hoàn thiện bộ cài 1-click Inno Setup / MSI.',
                        manual: 'Gửi đồng đội file .dll rời kèm hướng dẫn 10 bước copy tay vào thư mục ẩn %AppData%, dễ sai đường dẫn, mất icon nút bấm và mỗi lần nâng cấp phiên bản phải đi từng máy copy lại.',
                        pro: 'Triển khai IExternalApplication tạo Tab Ribbon "InfraBIM Bridge" với 3 Panel (CAD-to-Bridge, Rebar & Formwork, QA/QC & BOQ), nhúng toàn bộ Icon vào DLL bằng Embedded Resource, đóng gói chuẩn Autodesk ApplicationPlugins (.bundle + PackageContents.xml) chạy tự động từ Revit 2024 đến 2027 và đóng bộ cài Setup .exe/.msi chuyên nghiệp!',
                        svg: 'pyrevit_git_deploy',
                        svgCap: 'Đóng gói & Phát hành thương mại: IExternalApplication Ribbon → InfraBIM_Bridge.bundle (PackageContents.xml) → Bộ cài 1-click',
                        shortcuts: ['IExternalApplication', 'CreateRibbonTab', 'PackageContents.xml', 'ApplicationPlugins\\.bundle'],
                        theory: `<p><strong>1. Xây dựng Thanh Ribbon Thương Mại bằng <code>IExternalApplication</code>:</strong> Thay vì giấu lệnh trong menu <em>Add-Ins → External Tools</em>, bộ công cụ Cầu Đường của bạn xứng đáng có một Tab riêng tên <strong><code>InfraBIM Bridge</code></strong> nằm ngang hàng với Structure và Steel, chia làm 3 Panel khoa học:</p>
                        <ul class="list-disc pl-5 mt-2 space-y-1.5 text-slate-700 text-xs leading-relaxed">
                            <li><strong>Panel 1 — Modeling &amp; CAD:</strong> Nút <em>CAD → Cọc/Trụ/BT Lót (7.7)</em> + <em>Auto-Join Cầu (7.5)</em>.</li>
                            <li><strong>Panel 2 — Rebar &amp; Formwork:</strong> Nút <em>Thép Thân Trụ T1 (7.8)</em> + <em>Ván Khuôn Boolean (7.9)</em> + <em>Đá Kê Gối Modeless (7.11)</em>.</li>
                            <li><strong>Panel 3 — Docs &amp; QA/QC:</strong> Nút <em>TreeView Đổi Tên &amp; Filter C30/C50 (7.6)</em> + <em>Auto-Tag VN-2000 &amp; Dim (7.10)</em>.</li>
                        </ul>
                        <p class="mt-2"><strong>2. Chuẩn đóng gói <code>.bundle</code> (Autodesk App Store &amp; Triển khai Doanh nghiệp):</strong> Thay vì rải file <code>.addin</code> vào từng thư mục năm <code>2024/</code>, <code>2025/</code>, <code>2026/</code>, <code>2027/</code>, chuẩn vàng của Autodesk là đặt duy nhất 1 thư mục <code>InfraBIM_BridgeSuite.bundle</code> vào <code>%ProgramData%\\Autodesk\\ApplicationPlugins\\</code> chứa file <code>PackageContents.xml</code> khai báo rõ nhánh <code>SeriesMin="R2024" SeriesMax="R2024"</code> trỏ vào bản <code>net48</code> và nhánh <code>SeriesMin="R2025" SeriesMax="R2027"</code> trỏ vào bản <code>net8.0-windows</code>! Sau đó nén toàn bộ bằng <strong>Inno Setup</strong> hoặc <strong>WiX Toolset</strong> thành 1 file <code>InfraBIM_BridgeSuite_v3.5_Setup.exe</code> cài 1 click trong 5 giây — tuyệt đối chỉ dùng công cụ bản quyền/mã nguồn mở sạch, ký số Code Signing Certificate nếu phân phối thương mại.</p>`,
                        pitfall: 'Trỏ đường dẫn Icon nút Ribbon bằng chuỗi ổ cứng cứng (như "C:\\Users\\Dat\\Icons\\pier.png"): sang máy đồng đội nút bấm sẽ trắng trơn hoặc crash OnStartup! Bắt buộc nhúng Icon PNG 32×32 (LargeImage) & 16×16 (Image) dạng Embedded Resource và đọc qua Assembly.GetExecutingAssembly().GetManifestResourceStream()!',
                        snippetTitle: 'InfraBIMRibbonApp.cs',
                        snippet: `using System;
using System.IO;
using System.Reflection;
using System.Windows.Media.Imaging;
using Autodesk.Revit.UI;

namespace InfraBIM.BridgeSuite.App
{
    public sealed class InfraBIMRibbonApp : IExternalApplication
    {
        private const string TabName = "InfraBIM Bridge";

        public Result OnStartup(UIControlledApplication app)
        {
            try { app.CreateRibbonTab(TabName); } catch { /* Tab da ton tai */ }

            string dllPath = Assembly.GetExecutingAssembly().Location;
            RibbonPanel pModel = app.CreateRibbonPanel(TabName, "1. CAD & Auto-Join");
            RibbonPanel pRebar = app.CreateRibbonPanel(TabName, "2. Rebar & Formwork");
            RibbonPanel pDocs  = app.CreateRibbonPanel(TabName, "3. Docs & VN-2000");

            AddPushButton(pModel, "BtnCadBridge", "CAD →\nCọc/Trụ", dllPath, "InfraBIM.BridgeSuite.Commands.BridgeCadToRevitCommand", "Dựng tự động Cọc D1000, Trụ xiên & BT lót từ DXF Cầu.");
            AddPushButton(pModel, "BtnAutoJoin",  "Auto-Join\nCầu",     dllPath, "InfraBIM.BridgeSuite.Commands.AutoJoinBridgeCommand",   "Tự động Join Mố/Trụ/Dầm chuẩn thứ tự ưu tiên + ProgressBar.");
            AddPushButton(pRebar, "BtnPierRebar", "Thép Trụ\nT1 LOD400",dllPath, "InfraBIM.BridgeSuite.Commands.PierRebarCommand",        "Tạo 3 vùng đai & thép chủ Thân trụ xiên dùng BarModelDiameter.");
            AddPushButton(pRebar, "BtnFormwork",  "Ván Khuôn\nBoolean", dllPath, "InfraBIM.BridgeSuite.Commands.BridgeFormworkCommand",   "Tính ván khuôn Mố/Trụ/Xà mũ có trừ tiếp xúc Boolean.");
            AddPushButton(pDocs,  "BtnTagDim",    "Tag VN2000\n& Dim",  dllPath, "InfraBIM.BridgeSuite.Commands.BridgeAutoTagDimCommand", "Auto-Tag chống chồng chữ & Auto-Dim lưới trục Cầu.");

            return Result.Succeeded;
        }

        public Result OnShutdown(UIControlledApplication app) => Result.Succeeded;

        private static void AddPushButton(RibbonPanel panel, string id, string text, string dll, string cls, string tip)
        {
            var data = new PushButtonData(id, text, dll, cls) { ToolTip = tip };
            panel.AddItem(data);
        }

        public static BitmapImage? LoadEmbeddedPng(string resourceName)
        {
            using Stream? s = Assembly.GetExecutingAssembly().GetManifestResourceStream(resourceName);
            if (s == null) return null;
            var bmp = new BitmapImage();
            bmp.BeginInit(); bmp.StreamSource = s; bmp.CacheOption = BitmapCacheOption.OnLoad; bmp.EndInit();
            return bmp;
        }
    }
}`,
                        quiz: { q: 'Thư mục chuẩn Autodesk để đặt gói .bundle chứa PackageContents.xml giúp Revit 2024–2027 tự nhận đúng phiên bản Add-in (net48 vs net8.0) là gì?', opts: ['C:\\Windows\\Fonts\\', '%ProgramData%\\Autodesk\\ApplicationPlugins\\', 'Desktop\\Revit\\', 'C:\\Temp\\'], ans: 1, exp: 'Revit tự động quét %ProgramData%\\Autodesk\\ApplicationPlugins\\*.bundle\\PackageContents.xml mỗi khi khởi động.' },
                        quizzes: [
                            { q: 'Cách nạp Icon PNG 32×32 an toàn nhất cho PushButton trên Ribbon để không bao giờ bị mất hình khi cài sang máy khách hàng là gì?', opts: ['Trỏ đường dẫn tuyệt đối C:\\Users\\...\\icon.png', 'Nhúng file PNG dạng Embedded Resource vào DLL và đọc bằng GetManifestResourceStream()', 'Tải trực tiếp từ Google Images mỗi lần bấm', 'Không dùng Icon'], ans: 1, exp: 'Embedded Resource đóng gói icon thẳng vào file DLL nên không phụ thuộc đường dẫn đĩa cục bộ.' },
                            { q: 'Trong PackageContents.xml, cặp thuộc tính nào giới hạn một thành phần DLL (.NET 8) chỉ nạp từ Revit 2025 đến Revit 2027?', opts: ['MinYear="2025" MaxYear="2027"', 'SeriesMin="R2025" SeriesMax="R2027"', 'VersionStart="25" VersionEnd="27"', 'OnlyNet8="true"'], ans: 1, exp: 'Autodesk Autoloader sử dụng SeriesMin="R2025" và SeriesMax="R2027" trong thẻ RuntimeRequirements.' },
                            { q: 'Khi gọi app.CreateRibbonTab(TabName) nếu có 2 Add-in cùng công ty đều tạo chung 1 Tab "InfraBIM Bridge", cần xử lý thế nào?', opts: ['Để văng lỗi crash Revit', 'Bọc CreateRibbonTab trong try/catch để Add-in thứ 2 tự dùng tiếp Tab đã tạo mà không lỗi', 'Đặt tên ngẫu nhiên mỗi lần mở', 'Xóa Tab Structure của Revit'], ans: 1, exp: 'Bọc try/catch quanh CreateRibbonTab cho phép nhiều Add-in độc lập cùng gắn Panel vào chung 1 Tab thương hiệu.' }
                        ],
                        qaqc: ['Có IExternalApplication tạo Tab Ribbon "InfraBIM Bridge" với 3 Panel rõ ràng', 'Icon PNG 32×32 nạp qua Embedded Resource (0 đường dẫn cứng ổ C:)', 'PackageContents.xml phân nhánh chuẩn R2024 (net48) và R2025–R2027 (net8.0-windows)'],
                        video: [
                            { t: '1. Dựng Tab Ribbon "InfraBIM Bridge" bằng IExternalApplication', d: 'Bố trí 3 Panel, SplitButton, ToolTip và ContextualHelp trỏ tới tài liệu hướng dẫn.' },
                            { t: '2. Nhúng Icon 32×32 / 16×16 dạng Embedded Resource', d: 'Đảm bảo giao diện nút bấm sắc nét trên mọi máy trạm Windows.' },
                            { t: '3. Viết PackageContents.xml đa phiên bản (R2024 + R2025–2027)', d: 'Cấu trúc thư mục InfraBIM_BridgeSuite.bundle chuẩn Autodesk App Store.' },
                            { t: '4. Đóng gói Bộ cài 1-Click & Checklist Bàn Giao Thương Mại', d: 'Kiểm thử cài sạch trên máy mới và nghiệm thu hoàn thành Khóa 7 (Capstone)!' }
                        ],
                        practice: {
                            title: 'Capstone Khóa 7 (7.12): Đóng Gói Trọn Bộ InfraBIM Bridge Suite v3.5 (.bundle)',
                            scenario: 'Tổng hợp 4 đồ án Add-in (7.7 CAD-to-Bridge, 7.8 Thép Trụ T1, 7.9 Ván Khuôn Boolean, 7.10 Tag VN-2000 & Dim) cùng công cụ Modeless (7.11) lên 1 thanh Ribbon duy nhất và viết file PackageContents.xml đa phiên bản Revit 2024–2027.',
                            requirements: [
                                'Triển khai IExternalApplication với CreateRibbonTab (bọc try/catch) và ít nhất 3 RibbonPanel.',
                                'Viết hàm đọc Icon PNG từ Embedded Resource (GetManifestResourceStream).',
                                'Cung cấp file PackageContents.xml tách riêng RuntimeRequirements R2024 và R2025–R2027.'
                            ],
                            deliverable: 'InfraBIMRibbonApp.cs + PackageContents.xml hoàn chỉnh cho bộ cài .bundle.',
                            inputs: [
                                { name: 'PackageContents.xml', desc: 'File cấu hình Autoloader .bundle chuẩn Revit 2024–2027', content: PACKAGE_CONTENTS_XML },
                                { name: 'InfraBIMRibbonApp.cs', desc: 'Lớp IExternalApplication dựng Ribbon 3 Panel', content: `// Xem snippet bai 7.12\n` }
                            ],
                            rubric: {
                                required: ['IExternalApplication', 'CreateRibbonTab', 'PackageContents|SeriesMin', 'GetManifestResourceStream'],
                                forbidden: ['DisplayUnitType', 'IntegerValue'],
                                minLength: 150
                            }
                        }
                    }
                ]
            }
        ]
    };

    // Normalize Course 7 practice metadata into native app.js schema (inputs, reqs, starter, perfect, rubric[], yt[])
    const extBadge = (name) => {
        const ext = (name.split('.').pop() || 'TXT').toUpperCase();
        const map = { CS: 'C# .NET 8', CSPROJ: 'MSBUILD', ADDIN: 'MANIFEST', XAML: 'WPF XAML', DXF: 'CAD DXF', CSV: 'CSV DATA', JSON: 'JSON', XML: 'BUNDLE XML', PY: 'PYTHON' };
        return map[ext] || ext;
    };
    const extMime = (name) => {
        if (name.endsWith('.csv')) return 'text/csv;charset=utf-8';
        if (name.endsWith('.json')) return 'application/json;charset=utf-8';
        if (name.endsWith('.xml') || name.endsWith('.xaml') || name.endsWith('.csproj') || name.endsWith('.addin')) return 'application/xml;charset=utf-8';
        return 'text/plain;charset=utf-8';
    };

    course7CSharp.modules.forEach(mod => {
        mod.lessons.forEach(l => {
            const pr = l.practice || {};
            if (!l.inputs && Array.isArray(pr.inputs)) {
                l.inputs = pr.inputs.map(inp => ({
                    name: inp.name,
                    type: extBadge(inp.name),
                    mime: extMime(inp.name),
                    bom: inp.name.endsWith('.csv'),
                    content: (inp.content && inp.content.startsWith('// Xem snippet')) ? (l.snippet || inp.content) : (inp.content || '')
                }));
            }
            if (!l.reqs && Array.isArray(pr.requirements)) {
                l.reqs = [
                    ...(pr.scenario ? [`Bối cảnh dự án Cầu: ${pr.scenario}`] : []),
                    ...pr.requirements
                ];
            }
            if (!l.starter) {
                const stInp = (l.inputs || []).find(i => i.name.startsWith('starter_') || i.name.endsWith('.cs'));
                l.starter = stInp ? stInp.content : `// Bai ${l.id}: ${l.title}\nusing Autodesk.Revit.DB;\n// Viet ma nguon C# .NET 8 (Revit 2024-2027) tai day...\n`;
            }
            if (!l.perfect && l.snippet) l.perfect = l.snippet;
            if (!l.rubric && pr.rubric) {
                const reqs = pr.rubric.required || [];
                const forbs = pr.rubric.forbidden || [];
                const wEach = reqs.length ? Math.floor(80 / reqs.length) : 80;
                const built = reqs.map((pat, idx) => {
                    const alts = pat.split('|').map(s => s.trim()).filter(Boolean);
                    const rx = new RegExp(alts.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'i');
                    return {
                        l: `Sử dụng đúng API/Kỹ thuật chuẩn: ${alts.join(' hoặc ')}`,
                        w: idx === reqs.length - 1 ? (80 - wEach * (reqs.length - 1)) : wEach,
                        fn: code => rx.test(code),
                        h: `Thiếu từ khóa/API bắt buộc (${alts.join(' / ')}) chuẩn Revit 2024–2027.`
                    };
                });
                const forbRx = forbs.length
                    ? new RegExp(forbs.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'i')
                    : null;
                built.push({
                    l: `Không dùng API lỗi thời (${forbs.join(', ') || 'Revit 2020–2021'})`,
                    w: 20,
                    fn: code => !forbRx || !forbRx.test(code),
                    h: `Phát hiện API cũ đã bị xóa trên Revit 2024–2027 (${forbs.join(', ')}). Hãy đổi sang UnitTypeId / ElementId.Value / Floor.Create / BarModelDiameter!`
                });
                l.rubric = built;
            }
            if (!l.yt) {
                l.yt = [
                    { t: `Revit API C# .NET 8 — ${l.title.split(':')[0]}`, q: `Revit API C# .NET 8 ${l.id} ${l.title.slice(0, 48)}` },
                    { t: 'RevitLookup (Open Source GitHub — Jeremy Tammik)', src: 'GitHub', url: 'https://github.com/jeremytammik/RevitLookup' },
                    { t: 'Autodesk Revit API Docs (2024–2027)', src: 'Docs', url: 'https://www.revitapidocs.com/' }
                ];
            }
        });
    });

    COURSES.push(course7CSharp);

    // -------------------------------------------------------------------------
    // 4. Append +7 Core 6-Step Studio Walkthroughs for Key v3.5 Bridge API Lessons
    // -------------------------------------------------------------------------
    window.EXTRA_DETAILED_VIDEO_SCRIPTS = Object.assign(window.EXTRA_DETAILED_VIDEO_SCRIPTS || {}, {
        'pyrevit:1.4B': [
            { t: 'Bước 1: Liên kết file DXF Mặt bằng Cầu Hố Voi', at: 0, menu: 'Insert → Link CAD → input_MatBang_Coc_BeMo_HoVoi_CAD.dxf', action: 'Link CAD Cầu', clicks: ['1. Chọn đơn vị Millimeters, Auto - Origin to Internal Origin', '2. Chọn file DXF có 4 Layer Cầu Hố Voi', '3. Kiểm tra bằng RevitLookup đối tượng ImportInstance'], props: [['4 Layer chuẩn', '01_COC..04_TIM_CAU'], ['Đơn vị', 'Millimeters']], browser: 'Plan View', d: 'Chuẩn bị nền bản vẽ CAD Cầu sạch với đúng tên Layer để script giải nén không lỗi.' },
            { t: 'Bước 2: Chọn ImportInstance an toàn bằng ISelectionFilter', at: 16, menu: 'uidoc.Selection.PickObject(Element, CadFilter)', action: 'Pick CAD Only', clicks: ['1. Cài CadImportFilter chỉ nhận DB.ImportInstance', '2. Bắt OperationCanceledException khi bấm ESC', '3. Gọi cad.get_Geometry(DB.Options())'], props: [['Bộ lọc', 'ImportInstance'], ['Bấm ESC', 'Thoát êm ✔']], browser: 'pyRevit Script', d: 'Khóa con trỏ chỉ cho chọn đúng file CAD Link, tránh bấm nhầm sang Grid hay Level.' },
            { t: 'Bước 3: Đọc tên Layer CAD qua GraphicsStyleCategory', at: 32, menu: 'doc.GetElement(item.GraphicsStyleId).GraphicsStyleCategory.Name', action: 'Read CAD Layer', clicks: ['1. Duyệt GeometryInstance → GetInstanceGeometry()', '2. Lấy GraphicsStyle của từng Arc / Line', '3. Phân nhóm đúng 3 danh sách Cọc / Bệ / Trụ xiên'], props: [['01_COC_D1000', '14 hình tròn Arc'], ['03_THAN_TRU_T1', '2 hình chữ nhật xiên 15°']], browser: 'pyRevit Console', d: 'Tách sạch dữ liệu hình học theo đúng lớp bản vẽ AutoCAD Cầu.' },
            { t: 'Bước 4: Đặt tự động 14 Cọc D1000 trong 1 Transaction', at: 48, menu: 'NewFamilyInstance(arc.Center, pile_sym, lvl, Footing)', action: 'Place 14 Piles', clicks: ['1. Kiểm tra if not sym.IsActive: sym.Activate()', '2. Lấy tâm arc.Center (X, Y, 0)', '3. Đặt toàn bộ 14 cọc & gán Mark tự động'], props: [['Số cọc', '14 cọc M1'], ['Tốc độ', '< 0.3 giây']], browser: '3D View', d: 'Đặt chính xác tuyệt đối tâm từng cọc khớp với bản vẽ CAD khảo sát.' },
            { t: 'Bước 5: Tạo Bê Tông Lót mở rộng 100mm bằng Floor.Create', at: 64, menu: 'CurveLoop.CreateViaOffset + DB.Floor.Create()', action: 'Floor.Create R2026', clicks: ['1. Kiểm tra chiều IsCounterclockwise(XYZ.BasisZ)', '2. Offset ra ngoài +100mm bằng UnitTypeId.Millimeters', '3. Gọi DB.Floor.Create (KHÔNG dùng NewFloor!)'], props: [['Mở rộng', '+100 mm mỗi cạnh'], ['API chuẩn', 'Revit 2022–2027 ✔']], browser: '3D Section', d: 'Sinh tự động lớp bê tông lót 100mm mở rộng đều dưới bệ mố không bị co ngược vào trong.' },
            { t: 'Bước 6: Xoay Thân Trụ T1 khớp 15° & Kiểm chứng QA/QC', at: 80, menu: 'ElementTransformUtils.RotateElement(doc, id, axis, rad)', action: 'Skew 15.00°', clicks: ['1. Tính góc xoay bằng math.atan2(dir.Y, dir.X)', '2. Xoay thân trụ quanh trục Z qua tâm hình chữ nhật', '3. Soi trên mặt bằng khớp 0.000mm với nét CAD'], props: [['Góc xiên Skew', '15.00° ✔'], ['Tiết kiệm', '2 giờ → 3 giây']], browser: 'Plan QA/QC', d: 'Hoàn tất chuyển đổi toàn bộ nền móng Cầu từ bản vẽ 2D CAD sang mô hình Native 3D Revit.' }
        ],
        'pyrevit:1.5B': [
            { t: 'Bước 1: Trích Solid thực của Xà mũ Trụ T1 (Cầu Suối Chợ N2)', at: 0, menu: 'elem.get_Geometry(opt) → GetInstanceGeometry()', action: 'Extract Solid', clicks: ['1. Bật ComputeReferences = True, DetailLevel = Fine', '2. Duyệt Solid trực tiếp & GeometryInstance', '3. Kiểm tra Volume > 1e-6'], props: [['Xà mũ T1', '14.5 × 2.4 × 1.8 m'], ['Mác BT', 'C35']], browser: '3D Selection', d: 'Lấy trọn vẹn khối hình học 3D chính xác của Xà mũ Trụ T1 và 2 Thân trụ bên dưới.' },
            { t: 'Bước 2: Lọc Mặt đứng & Mặt đáy bằng Vector Pháp Tuyến FaceNormal', at: 16, menu: 'normal = face.ComputeNormal(mid_uv)', action: 'Normal.Z <= 0.05', clicks: ['1. Tính tâm mid_uv của từng Face', '2. Loại ngay mặt đỉnh đổ bê tông (normal.Z > 0.05)', '3. Giữ mặt thành đứng + mặt đáy hẫng cho Xà mũ'], props: [['Mặt đỉnh', 'LOẠI (Z ≈ +1)'], ['Mặt đáy + thành', 'GIỮ (Z ≤ 0.05)']], browser: 'Geometry Engine', d: 'Phân biệt chính xác mặt cần đóng ván khuôn và mặt đổ bê tông lộ thiên.' },
            { t: 'Bước 3: Tìm 2 Thân Trụ tiếp xúc bằng BoundingBoxIntersectsFilter', at: 32, menu: 'FilteredElementCollector → BoundingBoxIntersectsFilter', action: 'Find Neighbors', clicks: ['1. Nới rộng Outline của Xà mũ thêm ±20mm', '2. Lọc nhanh tìm ra 2 Thân trụ T1-STEM-L & T1-STEM-R', '3. Trích Solid của 2 Thân trụ'], props: [['Số cấu kiện chạm', '2 Thân trụ'], ['Thời gian lọc', '< 10 ms']], browser: 'Quick Filter', d: 'Chỉ chạy phép toán hình học trên đúng 2 cấu kiện tiếp xúc thực tế thay vì cả cầu.' },
            { t: 'Bước 4: Clone Solid & Trừ vùng tiếp xúc bằng BooleanOperationsUtils', at: 48, menu: 'BooleanOperationsUtils.ExecuteBooleanOperation(..., Difference)', action: 'Boolean Difference', clicks: ['1. Gọi SolidUtils.Clone(cap_solid) bảo vệ mô hình gốc', '2. Dịch nhẹ bản sao 2 Thân trụ lên +5mm theo Z', '3. Thực thi phép Difference trừ sạch 9.36 m² vùng gác trụ'], props: [['Trừ tiếp xúc', '2 × 1.8 × 2.6 = 9.36 m²'], ['Mô hình gốc', 'An toàn 100% ✔']], browser: 'Solid Boolean', d: 'Khắc phục triệt để bài toán trừ diện tích đáy tiếp xúc mà Revit Schedule mặc định không làm được.' },
            { t: 'Bước 5: Đổi sang m² bằng UnitTypeId.SquareMeters & Ghi Parameter', at: 64, menu: 'UnitUtils.ConvertFromInternalUnits(area, UnitTypeId.SquareMeters)', action: 'Ghi HTC_Formwork_m2', clicks: ['1. Cộng tổng diện tích net_sqft các Face đạt chuẩn', '2. Đổi sang m² bằng UnitTypeId.SquareMeters', '3. Ghi vào HTC_Formwork_m2 trong Transaction'], props: [['Thô', '95.70 m²'], ['Thực (Net)', '86.34 m² ✔']], browser: 'Properties', d: 'Khớp sai số dưới 0.5% so với bảng kiểm toán chuẩn expected_Bridge_Formwork_SuoiCho.csv.' },
            { t: 'Bước 6: Xuất lớp DirectShape & Báo cáo CSV trình TVGS', at: 80, menu: 'DirectShape + Export Formwork BOQ CSV', action: 'Audit DirectShape', clicks: ['1. Vẽ vỏ kiểm chứng DirectShape trên View 3D_Formwork_QAQC', '2. Xuất bảng CSV tổng hợp toàn bộ Mố/Trụ/Dầm', '3. Trình TVGS đối chiếu thanh toán 5D'], props: [['Sai số', '< 0.5% ✔'], ['Minh bạch', 'DirectShape 3D']], browser: 'QA/QC Report', d: 'Cung cấp bằng chứng trực quan 3D thuyết phục tuyệt đối khi nghiệm thu khối lượng ván khuôn.' }
        ],
        'csharp_api:7.1': [
            { t: 'Bước 1: Cài Visual Studio 2022 Community & .NET 8 SDK', at: 0, menu: 'Visual Studio Installer → .NET Desktop Development', action: 'Cài VS 2022 + .NET 8', clicks: ['1. Tải bản Visual Studio Community miễn phí bản quyền', '2. Tích Workload .NET Desktop Development + .NET 8 SDK', '3. Kiểm tra dotnet --list-sdks trong Terminal'], props: [['Bản quyền', '100% Miễn phí chính hãng'], ['SDK', '.NET 8.0 + net48']], browser: 'VS Installer', d: 'Thiết lập môi trường phát triển C# sạch, nhẹ và hợp chuẩn doanh nghiệp.' },
            { t: 'Bước 2: Cấu hình SDK-Style Multi-Target .csproj', at: 16, menu: 'InfraBIM_Bridge_Addin.csproj → TargetFrameworks', action: 'net48;net8.0-windows', clicks: ['1. Khai báo <TargetFrameworks>net48;net8.0-windows</TargetFrameworks>', '2. Bật <UseWPF>true</UseWPF> và <PlatformTarget>x64</PlatformTarget>', '3. Gắn điều kiện biên dịch #if REVIT2025_OR_GREATER'], props: [['Revit 2024', 'net48'], ['Revit 2025–2027', 'net8.0-windows']], browser: 'Visual Studio', d: 'Biên dịch song song cả 2 thế hệ Revit từ duy nhất một mã nguồn C#.' },
            { t: 'Bước 3: Nạp NuGet Nice3point.Revit.Api (PrivateAssets="all")', at: 32, menu: 'NuGet → Nice3point.Revit.Api.RevitAPI', action: 'NuGet PrivateAssets', clicks: ['1. Không copy tay DLL từ C:\\Program Files!', '2. Thêm PackageReference theo từng TargetFramework', '3. Đặt PrivateAssets="all" chống copy rác 50MB'], props: [['Phụ thuộc ổ C', '0% ✔'], ['DLL rác', '0 MB ✔']], browser: 'NuGet Manager', d: 'Giúp cả team tải repo GitHub về là bấm Build chạy ngay không lỗi tham chiếu.' },
            { t: 'Bước 4: Khai báo Manifest .addin vào thư mục %AppData%', at: 48, menu: '%AppData%\\Autodesk\\Revit\\Addins\\2026\\InfraBIM_BridgeSuite.addin', action: 'Addin Manifest', clicks: ['1. Sinh AddInId GUID duy nhất', '2. Trỏ đường dẫn Assembly DLL đầu ra', '3. Kiểm tra không đòi quyền Admin IT'], props: [['Vị trí', '%AppData% (User)'], ['GUID', 'Unique ✔']], browser: 'File Explorer', d: 'Đăng ký Add-in gọn sạch để Revit tự nạp ngay lúc khởi động.' },
            { t: 'Bước 5: Cài RevitLookup cho Revit 2026/2027', at: 64, menu: 'Add-Ins → RevitLookup → Snoop Selection', action: 'Cài RevitLookup', clicks: ['1. Tải bản Release chuẩn từ GitHub jeremytammik/RevitLookup', '2. Thử Snoop một Bệ mố trên mô hình Cầu Test', '3. Kiểm tra ElementId.Value (Int64) và BuiltInParameter'], props: [['Công cụ X-Ray', 'RevitLookup'], ['Bắt buộc', '100% Dev BIM']], browser: 'Revit 2026', d: 'Trang bị kính hiển vi soi mọi tham biến, Geometry và Transform bên trong Revit.' },
            { t: 'Bước 6: Sinh Mô hình Lab Cầu Đường & Commit GitHub đầu tiên', at: 80, menu: 'Generate_Bridge_API_TestModel.py + git commit', action: 'Bridge Lab + Git', clicks: ['1. Chạy script sinh 3 Level, 4 Grid, Bệ M1, TextNotes', '2. Lưu file InfraBIM_Bridge_API_Lab_2026.rvt', '3. Thêm .gitignore (bin/, obj/, .vs/) và push Git'], props: [['Lab File', 'Sẵn sàng cho 7.1–7.12'], ['Git sạch', '0 file rác ✔']], browser: 'GitHub', d: 'Hoàn tất nền móng vững chắc cho toàn bộ lộ trình 12 bài C# .NET 8 Add-in Cầu Đường.' }
        ],
        'csharp_api:7.5': [
            { t: 'Bước 1: Đánh giá sai số BOQ do Mố/Trụ/Dầm chưa Join', at: 0, menu: '3D Section → Kiểm tra nút giao Bệ/Thân/Xà mũ', action: 'Audit Unjoined', clicks: ['1. Mở mô hình Lab Cầu Hố Voi', '2. Ghi nhận thể tích bê tông trước khi Join', '3. Xác định thứ tự cắt ưu tiên theo mác bê tông'], props: [['Ưu tiên 1', 'Cọc/Bệ/Thân Trụ'], ['Ưu tiên 2', 'Xà mũ → Dầm → BMC']], browser: '3D QA/QC', d: 'Thiết lập quy tắc ưu tiên cắt đảm bảo khối lượng 06.THKL không bao giờ bị tính đúp.' },
            { t: 'Bước 2: Dựng hộp thoại WPF ProgressBarWindow có nút Cancel', at: 16, menu: 'AutoJoinBridgeWindow.xaml → ProgressBar + BtnCancel', action: 'WPF ProgressBar', clicks: ['1. Tạo thanh ProgressBar 0..100% + TextBlock trạng thái', '2. Gắn cờ public bool IsCancelled', '3. Gắn WindowInteropHelper.Owner vào Revit'], props: [['Hủy ngang', 'IsCancelled = true'], ['UI mượt', 'Không Not Responding']], browser: 'WPF Designer', d: 'Tạo trải nghiệm phản hồi trực quan khi xử lý hàng nghìn cặp giao cắt cầu.' },
            { t: 'Bước 3: Cài đặt BridgeJoinWarningSwallower (IFailuresPreprocessor)', at: 32, menu: 'IFailuresPreprocessor → DeleteWarning(fmsg)', action: 'Swallow Warnings', clicks: ['1. Duyệt accessor.GetFailureMessages()', '2. Xóa mọi cảnh báo mức Warning (Join không cắt)', '3. Gắn vào tx.SetFailureHandlingOptions()'], props: [['Popup rác', '0 bảng ✔'], ['Tự động hóa', '100% Unattended']], browser: 'Visual Studio', d: 'Triệt tiêu hoàn toàn các hộp thoại cảnh báo chặn giữa vòng lặp tự động.' },
            { t: 'Bước 4: Lọc cặp cấu kiện giao nhau bằng BoundingBoxIntersectsFilter', at: 48, menu: 'Quick Filter → BoundingBoxIntersectsFilter', action: 'Fast Pair Find', clicks: ['1. Duyệt từng cấu kiện ưu tiên cao (Cutter)', '2. Tìm cấu kiện chạm qua Quick Filter C++', '3. Bỏ qua các cặp đã kiểm tra (HashSet)'], props: [['Tốc độ', 'Nhanh gấp 50×'], ['Độ phức tạp', 'O(N log N)']], browser: 'Engine C#', d: 'Tránh vòng lặp N² gây treo máy khi cầu dài nhiều nhịp.' },
            { t: 'Bước 5: Bọc TransactionGroup & Cập nhật UI qua Dispatcher', at: 64, menu: 'TransactionGroup → Dispatcher.Invoke(Background)', action: 'RollBack / Assimilate', clicks: ['1. Mở TransactionGroup("Auto-Join Cầu")', '2. Chạy JoinWithPriority và cập nhật thanh %', '3. Nếu bấm Cancel → gọi tg.RollBack() sạch 100%!'], props: [['Cancel', 'tg.RollBack()'], ['Xong 100%', 'tg.Assimilate() (1 Undo)']], browser: 'Runtime', d: 'Bảo vệ tuyệt đối tính toàn vẹn mô hình ngay cả khi kỹ sư hủy ngang ở 50%.' },
            { t: 'Bước 6: Nghiệm thu BOQ sau Auto-Join trên Cầu Hố Voi', at: 80, menu: 'Schedules → Concrete BOQ Compare', action: 'Verify 0% Double', clicks: ['1. Soi mặt cắt nút giao sạch nét', '2. Kiểm tra lại tổng m³ từng đợt đổ WBS', '3. Xác nhận 1 bước Ctrl+Z hoàn tác trọn gói'], props: [['Tính đúp BOQ', '0.00% ✔'], ['Undo Stack', 'Gọn 1 bước ✔']], browser: 'Schedules', d: 'Hoàn thiện công cụ Auto-Join Cầu đạt chuẩn sản xuất thương mại.' }
        ],
        'csharp_api:7.8': [
            { t: 'Bước 1: Đọc thông số Thép Trụ T1 Cầu Suối Chợ N2', at: 0, menu: 'pier_T1_rebar_specs.csv → 1.8m × 2.6m × 6.2m', action: 'Đọc Spec Trụ T1', clicks: ['1. Kiểm tra 36 thanh chủ D25 + 3 vùng đai D12', '2. Kiểm tra Cover = 50mm (TCVN 11823)', '3. Xác định góc xiên trụ Skew = 15°'], props: [['Thép chủ', '36 D25'], ['3 vùng đai', '@100 / @200 / @100']], browser: 'CSV Specs', d: 'Chốt đầy đủ dữ liệu đầu vào chuẩn hồ sơ TKKT Cầu Suối Chợ Nhánh 2.' },
            { t: 'Bước 2: Trích hệ trục cục bộ Transform của Trụ Xiên 15°', at: 16, menu: 'pierInstance.GetTransform() → Origin, BasisX, BasisY, BasisZ', action: 'Local Transform', clicks: ['1. Tuyệt đối KHÔNG dùng BoundingBoxXYZ toàn cục!', '2. Lấy pierTf = pier.GetTransform()', '3. Ánh xạ mọi đỉnh thép qua pierTf.OfPoint()'], props: [['Góc xiên', '15.0° khớp 100%'], ['Bung Cover', '0 lỗi ✔']], browser: 'Geometry', d: 'Đảm bảo lồng thép bám khít thân trụ xoay ở mọi góc Skew trên cầu cong.' },
            { t: 'Bước 3: Tính tọa độ chuẩn bằng BarModelDiameter (Revit 2022–2027)', at: 32, menu: 'barType.BarModelDiameter', action: 'BarModelDiameter', clicks: ['1. Đọc đường kính gân thực tế đai D12 (≈14mm) & chủ D25 (≈28mm)', '2. Lùi tim đai = Cover + dStirrup/2', '3. Lùi tim thép chủ = Cover + dStirrup + dMain/2'], props: [['Tim chủ', '78 mm từ mép BT'], ['Clash đai-chủ', '0 va chạm ✔']], browser: 'Math Check', d: 'Khắc phục triệt để lỗi va chạm gân thép khi soi Clash LOD 400.' },
            { t: 'Bước 4: Tạo 3 vùng đai kháng chấn bằng Rebar.CreateFromCurves', at: 48, menu: 'Rebar.CreateFromCurves + SetLayoutAsMaximumSpacing', action: '3 Vùng Đai D12', clicks: ['1. Vùng chân 1.5m: D12 @100mm móc 135°', '2. Vùng giữa 3.2m: D12 @200mm', '3. Vùng đỉnh 1.5m: D12 @100mm'], props: [['Móc đai', '135° Seismic'], ['Tổng số bộ', '3 Rebar Sets']], browser: '3D Rebar', d: 'Tự động bố trí đúng vùng tăng cường kháng chấn theo TCVN 11823.' },
            { t: 'Bước 5: Gán Partition chuẩn & Bật hiển thị 3D Unobscured', at: 64, menu: 'NUMBER_PARTITION_PARAM + SetUnobscuredInView', action: 'BR02-T1-PIER', clicks: ['1. Gán Partition = "BR02-T1-PIER" tự đánh số thanh', '2. Gọi rebar.SetUnobscuredInView(view3d, true)', '3. Bật Solid hiển thị thanh 3D trên mức Fine'], props: [['Partition', 'BR02-T1-PIER'], ['Hiển thị 3D', 'Solid Unobscured ✔']], browser: '3D LOD 400', d: 'Giúp kỹ sư và công trường soi rõ từng thanh thép bên trong khối bê tông bán trong suốt.' },
            { t: 'Bước 6: Đối chiếu khối lượng thép Trụ T1 với 06.THKL', at: 80, menu: 'Schedules → Structural Rebar BBS', action: 'Verify BBS Weight', clicks: ['1. Kiểm tra không có thanh dài > 11.7m', '2. Đối chiếu hàm lượng thép (kg/m³) của Trụ T1', '3. Xuất bảng BBS sẵn sàng thi công'], props: [['Hàm lượng', '115–145 kg/m³'], ['Đạt chuẩn', 'LOD 400 ✔']], browser: 'BBS Schedule', d: 'Hoàn thành Add-in cốt thép trụ cầu chạy 1 click thay thế hàng giờ dựng tay.' }
        ],
        'csharp_api:7.9': [
            { t: 'Bước 1: Đọc Bảng Kiểm Chứng expected_Bridge_Formwork_SuoiCho.csv', at: 0, menu: 'expected_Bridge_Formwork_SuoiCho.csv', action: 'Target Benchmark', clicks: ['1. Xem định mức chuẩn 5 cấu kiện Cầu Hố Voi & Suối Chợ N2', '2. Chú ý Xà mũ T1: Thô 95.70 m² → Thực 86.34 m²', '3. Đặt mục tiêu sai số thuật toán < 0.5%'], props: [['Xà mũ T1 Net', '86.34 m²'], ['Vùng trừ', '9.36 m² (2 thân trụ)']], browser: 'Benchmark CSV', d: 'Xác lập bộ số liệu kiểm toán chuẩn trước khi chạy thuật toán hình học.' },
            { t: 'Bước 2: Trích Solid thực bằng Extension GetAllSolids()', at: 16, menu: 'target.GetAllSolids() (ComputeReferences = true)', action: 'GetAllSolids()', clicks: ['1. Trích toàn bộ Solid > 1e-6 ft³ của Xà mũ & Mố', '2. Xử lý cả Solid trực tiếp lẫn GeometryInstance', '3. Clone bản sao SolidUtils.Clone() trước khi xử lý'], props: [['Bảo toàn gốc', 'SolidUtils.Clone ✔'], ['Độ mịn', 'ViewDetailLevel.Fine']], browser: 'Core Engine', d: 'Lấy chính xác hình học 3D mà không bao giờ tác động lên khối bê tông thật.' },
            { t: 'Bước 3: Quét cấu kiện lân cận bằng BoundingBoxIntersectsFilter', at: 32, menu: 'Outline ±20mm → BoundingBoxIntersectsFilter', action: 'Find Contact Elems', clicks: ['1. Tạo hộp Outline nới ±20mm quanh Xà mũ T1', '2. Tìm tức thì 2 Thân trụ bên dưới', '3. Bỏ qua chính đối tượng target'], props: [['Lọc nhanh', 'C++ Quick Filter'], ['Kết quả', '2 Thân trụ T1']], browser: 'Collector', d: 'Xác định nhanh chính xác các đối tượng đang tiếp xúc với bề mặt ván khuôn.' },
            { t: 'Bước 4: Xử lý bẫy Touching bằng Dịch +5mm & Boolean Difference', at: 48, menu: 'CreateTransformed(+5mm Z) → BooleanOperationsType.Difference', action: 'Solid Difference', clicks: ['1. Dịch nhẹ bản sao Solid 2 Thân trụ lên +5mm', '2. Chạy BooleanOperationsUtils.Difference cắt lõm 5mm vào đáy Xà mũ', '3. Loại sạch 2 vùng diện tích 1.8×2.6m tiếp xúc'], props: [['Cắt tiếp xúc', '9.36 m² sạch 100%'], ['Crash', '0 lỗi (try/catch)']], browser: 'Boolean Engine', d: 'Mẹo kỹ thuật cao cấp giải quyết triệt để lỗi 2 khối chỉ chạm mặt không cắt được.' },
            { t: 'Bước 5: Lọc FaceNormal & Quy đổi UnitTypeId.SquareMeters', at: 64, menu: 'face.ComputeNormal(mid) → UnitTypeId.SquareMeters', action: 'Filter FaceNormal', clicks: ['1. Loại mặt đỉnh (normal.Z > 0.05)', '2. Với Móng/Thân loại thêm mặt đáy (normal.Z < -0.05)', '3. Cộng face.Area và đổi sang m² bằng UnitTypeId'], props: [['Kết quả Xà mũ', '86.34 m²'], ['Sai số', '0.00% ✔']], browser: 'Properties', d: 'Tính ra đúng từng chữ số thập phân diện tích ván khuôn thực tế.' },
            { t: 'Bước 6: Ghi HTC_Formwork_m2 & Dựng vỏ DirectShape QA/QC', at: 80, menu: 'DirectShape.CreateElement + Export BOQ', action: 'DirectShape 3D', clicks: ['1. Ghi giá trị vào Shared Parameter HTC_Formwork_m2', '2. Tạo vỏ màu kiểm chứng DirectShape cho TVGS soi', '3. Xuất bảng tổng hợp ván khuôn toàn cầu'], props: [['Nghiệm thu TVGS', 'Trực quan 100%'], ['Chuẩn 5D', 'PASS ✔']], browser: '3D Formwork View', d: 'Hoàn thiện công cụ bóc ván khuôn Cầu tự động có độ tin cậy cao nhất.' }
        ],
        'csharp_api:7.11': [
            { t: 'Bước 1: Phân biệt Modal (ShowDialog) vs Modeless (Show)', at: 0, menu: 'WPF Window Lifecycle trong Revit', action: 'Modal vs Modeless', clicks: ['1. Modal ShowDialog(): khóa cứng Revit cho tới khi đóng', '2. Modeless Show(): cửa sổ nổi tự do, vẫn xoay 3D & chọn Trụ cầu', '3. Mọi lệnh sửa Revit từ Modeless phải qua IExternalEventHandler'], props: [['Trải nghiệm', 'Chuyên nghiệp 10/10'], ['Khóa màn hình', 'Không ✔']], browser: 'Architecture', d: 'Hiểu đúng ranh giới API Context để thiết kế giao diện nổi không bao giờ văng lỗi.' },
            { t: 'Bước 2: Tạo BridgePedestalUpdateHandler (IExternalEventHandler)', at: 16, menu: 'IExternalEventHandler → Execute(UIApplication)', action: 'ExternalEventHandler', clicks: ['1. Khai báo thuộc tính TargetElementId & NewPedestalHeightMm', '2. Mở Transaction hợp lệ bên trong Execute(UIApplication)', '3. Cập nhật tham biến Đá kê gối tức thì'], props: [['Thread', 'Revit Main Thread'], ['Crash', '0 lỗi ✔']], browser: 'Visual Studio', d: 'Đóng gói an toàn thao tác ghi dữ liệu Revit bên trong Handler chuyên biệt.' },
            { t: 'Bước 3: Đăng ký ExternalEvent.Create trong IExternalCommand', at: 32, menu: 'ExternalEvent.Create(handler) → win.Show()', action: 'Create & Show', clicks: ['1. Khởi tạo handler & extEvent ngay trong Command.Execute()', '2. Truyền extEvent vào ViewModel cửa sổ WPF', '3. Mở cửa sổ bằng win.Show() (nhớ gắn OwnerHandle!)'], props: [['Gọi từ WPF', '_extEvent.Raise()'], ['Owner', 'MainWindowHandle']], browser: 'Command C#', d: 'Kết nối liền mạch giữa nút bấm giao diện nổi và luồng thực thi của Revit.' },
            { t: 'Bước 4: Cài đặt IUpdater tự động cập nhật tọa độ VN-2000', at: 48, menu: 'IUpdater → UpdaterRegistry.RegisterUpdater & AddTrigger', action: 'Register DMU', clicks: ['1. Gán GUID cố định trong OnStartup()', '2. Đăng ký Trigger chỉ cho OST_StructuralFoundation + ChangeTypeGeometry', '3. Cập nhật VN2000_E/N ngay trong Execute(UpdaterData)'], props: [['Transaction mới', 'KHÔNG mở!'], ['Phản hồi', 'Real-time 0ms']], browser: 'IUpdater', d: 'Mỗi khi dịch chuyển cọc hoặc bệ mố, tọa độ VN-2000 tự nhảy số chuẩn xác lập tức.' },
            { t: 'Bước 5: Thêm công tắc ON/OFF lưu JSON (bridge_dmu_settings.json)', at: 64, menu: 'System.Text.Json → bridge_dmu_settings.json', action: 'JSON Settings', clicks: ['1. Đọc cờ enabled trước khi chạy logic trong Execute()', '2. Thêm nút Toggle DMU trên thanh Ribbon', '3. Chặn vòng lặp vô tận bằng ngưỡng toleranceMm = 0.5mm'], props: [['Thư viện', 'System.Text.Json (.NET 8)'], ['Hiệu năng', 'Tắt/bật 1 click ✔']], browser: 'JSON Config', d: 'Cho phép kỹ sư làm chủ hoàn toàn hiệu năng khi thao tác trên cầu dài.' },
            { t: 'Bước 6: Kiểm thử thực tế đồng bộ thời gian thực trên Cầu Hố Voi', at: 80, menu: '3D View → Kéo dịch Cọc M1-P01 & Bấm Modeless', action: 'Live Real-Time Demo', clicks: ['1. Dịch chuyển Cọc M1-P01 thêm 500mm → tọa độ VN-2000 tự nhảy ngay', '2. Xoay 3D soi gối cầu, chọn Trụ T1, bấm Cập nhật trên bảng Modeless', '3. Xác nhận 0 lỗi, 0 giật lag'], props: [['Đồng bộ', '100% Real-time'], ['Đẳng cấp', 'Senior BIM Dev ✔']], browser: 'Revit 2026', d: 'Hoàn tất bộ đôi kỹ thuật cao cấp nhất của Revit API C# .NET 8.' }
        ]
    });
})();
