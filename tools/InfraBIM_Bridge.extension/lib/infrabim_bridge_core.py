# -*- coding: utf-8 -*-
"""
InfraBIM Bridge Core Library (Revit 2024 - 2027 | IronPython & CPython Safe)
Chuan hoa 100% API hien dai:
  - DB.UnitUtils + DB.UnitTypeId (Khong dung DisplayUnitType)
  - ElementId.Value (Int64)
  - VN-2000 Shared Coordinates (East_Y -> +X, North_X -> +Y) qua GetTotalTransform()
  - Solid extraction (bao gom GeometryInstance), SelectionFilters & IFailuresPreprocessor
"""
from __future__ import division, print_function

import csv
import io
import math
import os

try:
    from System.Collections.Generic import List as NetList
    from Autodesk.Revit.UI.Selection import ISelectionFilter
    from Autodesk.Revit.DB import IFailuresPreprocessor, FailureProcessingResult, FailureSeverity
    from pyrevit import DB
except Exception:
    # Cho phep import module de kiem thu cu phap / unit test ben ngoai Revit (Linux CI)
    NetList = list
    ISelectionFilter = object
    IFailuresPreprocessor = object
    FailureProcessingResult = None
    FailureSeverity = None
    DB = None


# ---------------------------------------------------------------------------
# 1. PATHS & RESOURCES
# ---------------------------------------------------------------------------
def get_extension_root():
    return os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def get_resource_path(filename):
    return os.path.join(get_extension_root(), "resources", filename)


# ---------------------------------------------------------------------------
# 2. UNITS (UnitTypeId — Revit 2022 - 2027) & 64-BIT ELEMENT ID
# ---------------------------------------------------------------------------
def get_id_val(element_id):
    """Tra ve ma 64-bit Int64 cua ElementId (Revit 2024-2027)."""
    if element_id is None:
        return -1
    return int(element_id.Value)


def mm_to_ft(val_mm):
    return DB.UnitUtils.ConvertToInternalUnits(float(val_mm), DB.UnitTypeId.Millimeters)


def ft_to_mm(val_ft):
    return DB.UnitUtils.ConvertFromInternalUnits(float(val_ft), DB.UnitTypeId.Millimeters)


def m_to_ft(val_m):
    return DB.UnitUtils.ConvertToInternalUnits(float(val_m), DB.UnitTypeId.Meters)


def ft_to_m(val_ft):
    return DB.UnitUtils.ConvertFromInternalUnits(float(val_ft), DB.UnitTypeId.Meters)


def sqft_to_sqm(val_sqft):
    return DB.UnitUtils.ConvertFromInternalUnits(float(val_sqft), DB.UnitTypeId.SquareMeters)


def cuft_to_cum(val_cuft):
    return DB.UnitUtils.ConvertFromInternalUnits(float(val_cuft), DB.UnitTypeId.CubicMeters)


# ---------------------------------------------------------------------------
# 3. VN-2000 COORDINATES & AZIMUTH / SKEW ROTATION MATH
# ---------------------------------------------------------------------------
def vn2000_to_internal_xyz(doc, east_y_m, north_x_m, elev_z_m):
    """
    Quy doi toa do VN-2000 (don vi met) sang Revit Internal Origin (don vi feet).
    QUY UOC BAT BUOC TAI VIET NAM:
      - X_VN2000 la Bac (North)  -> +Y trong Revit
      - Y_VN2000 la Dong (East)  -> +X trong Revit
    """
    shared_pt = DB.XYZ(m_to_ft(east_y_m), m_to_ft(north_x_m), m_to_ft(elev_z_m))
    total_tf = doc.ActiveProjectLocation.GetTotalTransform()
    return total_tf.OfPoint(shared_pt)


def internal_xyz_to_vn2000(doc, internal_pt):
    """Quy doi tu Revit Internal Origin (feet) ra (east_y_m, north_x_m, elev_z_m)."""
    inv_tf = doc.ActiveProjectLocation.GetTotalTransform().Inverse
    shared_pt = inv_tf.OfPoint(internal_pt)
    return (ft_to_m(shared_pt.X), ft_to_m(shared_pt.Y), ft_to_m(shared_pt.Z))


def azimuth_skew_to_revit_rad(azimuth_deg, skew_deg=0.0):
    """
    Azimuth do theo chieu kim dong ho tu huong Bac (+Y).
    Goc xoay Revit nguoc chieu kim dong ho tu huong Dong (+X):
      revit_rot_deg = 90.0 - azimuth_deg + skew_deg
    """
    rot_deg = 90.0 - float(azimuth_deg) + float(skew_deg)
    return math.radians(rot_deg)


def check_internal_origin_safety_m(internal_pt):
    """Tra ve khoang cach (m) tu diem dat den Internal Origin (nguong an toan Revit < 33,000 m)."""
    dist_ft = math.sqrt(internal_pt.X ** 2 + internal_pt.Y ** 2 + internal_pt.Z ** 2)
    return ft_to_m(dist_ft)


# ---------------------------------------------------------------------------
# 4. SAFE CSV UTF-8-SIG READER / WRITER (KHONG LOI BOM TIENG VIET)
# ---------------------------------------------------------------------------
def read_csv_dicts(filepath):
    """Doc file CSV UTF-8 (co hoac khong co BOM) thanh danh sach dict da strip khoang trang."""
    rows = []
    with io.open(filepath, mode="r", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        for raw_row in reader:
            clean = {}
            for k, v in raw_row.items():
                if k is None:
                    continue
                clean[k.strip()] = v.strip() if isinstance(v, (str,)) else (v.strip() if hasattr(v, "strip") else v)
            if any(clean.values()):
                rows.append(clean)
    return rows


def write_csv_rows(filepath, headers, rows):
    """Ghi file CSV UTF-8 BOM (utf-8-sig) de mo thang bang Excel khong vo font tieng Viet."""
    with io.open(filepath, mode="w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        for r in rows:
            writer.writerow(r)


def parse_float(val, default=0.0):
    if val is None or val == "":
        return default
    try:
        return float(str(val).replace(",", ".").strip())
    except Exception:
        return default


# ---------------------------------------------------------------------------
# 5. PARAMETER HELPERS
# ---------------------------------------------------------------------------
def set_param_value(elem, param_name, value):
    """Gan gia tri an toan cho Instance Parameter theo StorageType."""
    if elem is None or value is None or value == "":
        return False
    p = elem.LookupParameter(param_name)
    if p is None or p.IsReadOnly:
        return False
    st = p.StorageType
    try:
        if st == DB.StorageType.String:
            p.Set(str(value))
            return True
        if st == DB.StorageType.Double:
            p.Set(float(value))
            return True
        if st == DB.StorageType.Integer:
            p.Set(int(round(float(value))))
            return True
    except Exception:
        return False
    return False


def get_param_str(elem, param_name, default=""):
    if elem is None:
        return default
    p = elem.LookupParameter(param_name)
    if p is None or not p.HasValue:
        return default
    if p.StorageType == DB.StorageType.String:
        return (p.AsString() or "").strip()
    return (p.AsValueString() or "").strip()


def get_element_volume_m3(elem):
    p = elem.get_Parameter(DB.BuiltInParameter.HOST_VOLUME_COMPUTED)
    if p and p.HasValue:
        return cuft_to_cum(p.AsDouble())
    return 0.0


# ---------------------------------------------------------------------------
# 6. GEOMETRY / SOLID EXTRACTION (BAO GOM GEOMETRYINSTANCE)
# ---------------------------------------------------------------------------
def get_all_solids(elem, view=None):
    """Trich tat ca Solid hop le (Volume > 1e-6 ft3) cua Element hoac FamilyInstance."""
    solids = []
    opt = DB.Options()
    opt.ComputeReferences = True
    opt.IncludeNonVisibleObjects = False
    if view is not None:
        opt.View = view
    else:
        opt.DetailLevel = DB.ViewDetailLevel.Fine

    geom = elem.get_Geometry(opt)
    if geom is None:
        return solids

    for g_obj in geom:
        if isinstance(g_obj, DB.Solid) and g_obj.Volume > 1e-6:
            solids.append(g_obj)
        elif isinstance(g_obj, DB.GeometryInstance):
            inst_geom = g_obj.GetInstanceGeometry()
            if inst_geom is None:
                continue
            for ig in inst_geom:
                if isinstance(ig, DB.Solid) and ig.Volume > 1e-6:
                    solids.append(ig)
    return solids


# ---------------------------------------------------------------------------
# 7. SELECTION FILTERS & FAILURES PREPROCESSOR
# ---------------------------------------------------------------------------
class CategorySelectionFilter(ISelectionFilter):
    """Khoa con tro chuot chi cho chon dung cac BuiltInCategory cua Cau Duong."""

    def __init__(self, bic_list):
        self.allowed_ids = set(get_id_val(DB.ElementId(bic)) for bic in bic_list)

    def AllowElement(self, elem):
        if elem is None or elem.Category is None:
            return False
        return get_id_val(elem.Category.Id) in self.allowed_ids

    def AllowReference(self, reference, position):
        return False


class CadImportSelectionFilter(ISelectionFilter):
    """Chi cho phep chon file CAD Link / Import (DB.ImportInstance)."""

    def AllowElement(self, elem):
        return isinstance(elem, DB.ImportInstance)

    def AllowReference(self, reference, position):
        return False


class BridgeWarningSwallower(IFailuresPreprocessor):
    """Tu dong xoa cac canh bao Warning (vi du: Joined elements do not intersect) khi chay Auto-Join."""

    def __init__(self):
        self.swallowed_count = 0

    def PreprocessFailures(self, failures_accessor):
        for fmsg in failures_accessor.GetFailureMessages():
            sev = fmsg.GetSeverity()
            if sev == FailureSeverity.Warning:
                failures_accessor.DeleteWarning(fmsg)
                self.swallowed_count += 1
            elif sev == FailureSeverity.Error and fmsg.HasResolutions():
                failures_accessor.ResolveFailure(fmsg)
        return FailureProcessingResult.Continue


def to_net_id_list(id_iterable):
    net_list = NetList[DB.ElementId]()
    for eid in id_iterable:
        net_list.Add(eid)
    return net_list


def to_net_curveloop_list(loops):
    net_list = NetList[DB.CurveLoop]()
    for lp in loops:
        net_list.Add(lp)
    return net_list
