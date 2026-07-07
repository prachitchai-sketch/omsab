import React, { useState, useMemo } from "react";
import { SavingsGroup } from "../types";
import { 
  Search, SlidersHorizontal, ChevronDown, ChevronUp, ChevronsUpDown, 
  Trash2, Edit, Check, EyeOff, Eye, ChevronLeft, ChevronRight, RefreshCw, Plus
} from "lucide-react";

interface SavingsGroupTableProps {
  data: SavingsGroup[];
  userRole: "Viewer" | "Editor" | "Admin";
  onEdit: (group: SavingsGroup) => void;
  onDelete: (id: string, name: string) => void;
  onAdd: () => void;
}

export default function SavingsGroupTable({ data, userRole, onEdit, onDelete, onAdd }: SavingsGroupTableProps) {
  // 1. Filter States
  const [search, setSearch] = useState("");
  const [districtFilter, setDistrictFilter] = useState("");
  const [subdistrictFilter, setSubdistrictFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [potentialFilter, setPotentialFilter] = useState("");

  // 2. Sorting States
  const [sortField, setSortField] = useState<keyof SavingsGroup>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // 3. Custom Column Visibility States
  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>({
    province: false, // Hide province by default since it is all Mae Hong Son to keep it compact
    district: true,
    subdistrict: true,
    moo: true,
    name: true,
    status: true,
    yearEstablished: true,
    potentialLevel: true,
    actions: true
  });
  const [showColumnDropdown, setShowColumnDropdown] = useState(false);

  // 4. Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  // Unique lists for Select Dropdowns
  const districts = useMemo(() => {
    return Array.from(new Set(data.map(g => g.district).filter(Boolean))).sort();
  }, [data]);

  const subdistricts = useMemo(() => {
    const filtered = districtFilter ? data.filter(g => g.district === districtFilter) : data;
    return Array.from(new Set(filtered.map(g => g.subdistrict).filter(Boolean))).sort();
  }, [data, districtFilter]);

  const statuses = useMemo(() => {
    return Array.from(new Set(data.map(g => g.status).filter(Boolean))).sort();
  }, [data]);

  const potentialLevels = useMemo(() => {
    return Array.from(new Set(data.map(g => g.potentialLevel).filter(Boolean))).sort();
  }, [data]);

  // Handle Sort Toggle
  const handleSort = (field: keyof SavingsGroup) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // 5. Filter & Sort Logic
  const processedData = useMemo(() => {
    let result = [...data];

    // Search filter (name or subdistrict or district)
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(g => 
        (g.name && g.name.toLowerCase().includes(q)) ||
        (g.subdistrict && g.subdistrict.toLowerCase().includes(q)) ||
        (g.district && g.district.toLowerCase().includes(q)) ||
        (g.moo && g.moo.includes(q))
      );
    }

    // Dropdown filters
    if (districtFilter) {
      result = result.filter(g => g.district === districtFilter);
    }
    if (subdistrictFilter) {
      result = result.filter(g => g.subdistrict === subdistrictFilter);
    }
    if (statusFilter) {
      result = result.filter(g => g.status === statusFilter);
    }
    if (potentialFilter) {
      result = result.filter(g => g.potentialLevel === potentialFilter);
    }

    // Sorting
    result.sort((a, b) => {
      let valA = a[sortField] ?? "";
      let valB = b[sortField] ?? "";

      if (typeof valA === "number" && typeof valB === "number") {
        return sortDirection === "asc" ? valA - valB : valB - valA;
      }

      const strA = String(valA).toLowerCase();
      const strB = String(valB).toLowerCase();
      
      return sortDirection === "asc" 
        ? strA.localeCompare(strB, "th") 
        : strB.localeCompare(strA, "th");
    });

    return result;
  }, [data, search, districtFilter, subdistrictFilter, statusFilter, potentialFilter, sortField, sortDirection]);

  // 6. Pagination Calculations
  const totalItems = processedData.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return processedData.slice(startIndex, startIndex + pageSize);
  }, [processedData, currentPage, pageSize]);

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [search, districtFilter, subdistrictFilter, statusFilter, potentialFilter, pageSize]);

  // Clear filters
  const handleResetFilters = () => {
    setSearch("");
    setDistrictFilter("");
    setSubdistrictFilter("");
    setStatusFilter("");
    setPotentialFilter("");
  };

  const toggleColumn = (col: string) => {
    setVisibleColumns(prev => ({ ...prev, [col]: !prev[col] }));
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "ดำเนินการปกติ":
        return "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900";
      case "กลุ่มจัดตั้งใหม่":
        return "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900";
      case "ยกเลิกกลุ่ม":
        return "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-900";
      default:
        return "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700";
    }
  };

  const getPotentialClass = (level: string) => {
    switch (level) {
      case "ระดับ3":
        return "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900";
      case "ระดับ2":
        return "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-900";
      case "ระดับ1":
        return "bg-slate-50 dark:bg-slate-950/40 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Search and Column visibility section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาชื่อกลุ่ม, หมู่บ้าน, หรือตำบล..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow shadow-sm"
          />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          {/* Custom Columns Dropdown Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowColumnDropdown(!showColumnDropdown)}
              className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>ปรับแต่งคอลัมน์</span>
            </button>
            
            {showColumnDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-30 p-2 animate-fade-in">
                <div className="text-[10px] font-bold text-slate-400 uppercase px-2 py-1 mb-1 border-b border-slate-100 dark:border-slate-800">
                  แสดงผลคอลัมน์
                </div>
                <div className="space-y-1 max-h-60 overflow-y-auto">
                  {Object.entries({
                    province: "จังหวัด",
                    district: "อำเภอ",
                    subdistrict: "ตำบล",
                    moo: "หมู่ที่",
                    name: "ชื่อกลุ่มออมทรัพย์",
                    status: "สถานะกลุ่ม",
                    yearEstablished: "ปีจัดตั้ง (พ.ศ.)",
                    potentialLevel: "ศักยภาพกลุ่ม"
                  }).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => toggleColumn(key)}
                      className="w-full text-left px-2 py-1.5 text-xs rounded-lg flex items-center justify-between text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <span>{label}</span>
                      {visibleColumns[key] ? (
                        <Eye className="w-3.5 h-3.5 text-indigo-500" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reset Filters */}
          <button
            onClick={handleResetFilters}
            className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 rounded-xl text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
            title="ล้างตัวกรองทั้งหมด"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ล้างตัวกรอง</span>
          </button>

          {/* Add Group (Only for Editors & Admins) */}
          {(userRole === "Editor" || userRole === "Admin") && (
            <button
              onClick={onAdd}
              className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-medium transition-colors shadow-sm shadow-indigo-100 dark:shadow-none"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>เพิ่มกลุ่มออมทรัพย์</span>
            </button>
          )}
        </div>
      </div>

      {/* Structured Category Filters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
        {/* District Filter */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">อำเภอ</label>
          <select
            value={districtFilter}
            onChange={(e) => {
              setDistrictFilter(e.target.value);
              setSubdistrictFilter(""); // reset subdistrict when district changes
            }}
            className="w-full text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">ทั้งหมด</option>
            {districts.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Subdistrict Filter */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">ตำบล</label>
          <select
            value={subdistrictFilter}
            onChange={(e) => setSubdistrictFilter(e.target.value)}
            className="w-full text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">ทั้งหมด</option>
            {subdistricts.map(sd => (
              <option key={sd} value={sd}>{sd}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">สถานะกลุ่ม</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">ทั้งหมด</option>
            {statuses.map(st => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </div>

        {/* Potential Level Filter */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">ประเมินศักยภาพ</label>
          <select
            value={potentialFilter}
            onChange={(e) => setPotentialFilter(e.target.value)}
            className="w-full text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">ทั้งหมด</option>
            {potentialLevels.map(pl => (
              <option key={pl} value={pl}>{pl}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Data Count Indicator */}
      <div className="text-xs text-slate-400 font-light flex justify-between items-center px-1">
        <span>ค้นพบข้อมูลทั้งหมด <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">{totalItems}</strong> รายการ จาก {data.length} รายการ</span>
        <span>หน้า {currentPage} ของ {totalPages}</span>
      </div>

      {/* Main Table Container */}
      <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
              {visibleColumns.province && <th className="px-4 py-3">จังหวัด</th>}
              {visibleColumns.district && (
                <th className="px-4 py-3 cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200" onClick={() => handleSort("district")}>
                  <div className="flex items-center gap-1">
                    <span>อำเภอ</span>
                    {sortField === "district" ? (sortDirection === "asc" ? <ChevronUp className="w-3 h-3 text-indigo-500" /> : <ChevronDown className="w-3 h-3 text-indigo-500" />) : <ChevronsUpDown className="w-3 h-3 opacity-40" />}
                  </div>
                </th>
              )}
              {visibleColumns.subdistrict && (
                <th className="px-4 py-3 cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200" onClick={() => handleSort("subdistrict")}>
                  <div className="flex items-center gap-1">
                    <span>ตำบล</span>
                    {sortField === "subdistrict" ? (sortDirection === "asc" ? <ChevronUp className="w-3 h-3 text-indigo-500" /> : <ChevronDown className="w-3 h-3 text-indigo-500" />) : <ChevronsUpDown className="w-3 h-3 opacity-40" />}
                  </div>
                </th>
              )}
              {visibleColumns.moo && <th className="px-3 py-3 text-center">หมู่ที่</th>}
              {visibleColumns.name && (
                <th className="px-4 py-3 cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200" onClick={() => handleSort("name")}>
                  <div className="flex items-center gap-1">
                    <span>ชื่อกลุ่มออมทรัพย์เพื่อการผลิต</span>
                    {sortField === "name" ? (sortDirection === "asc" ? <ChevronUp className="w-3 h-3 text-indigo-500" /> : <ChevronDown className="w-3 h-3 text-indigo-500" />) : <ChevronsUpDown className="w-3 h-3 opacity-40" />}
                  </div>
                </th>
              )}
              {visibleColumns.yearEstablished && (
                <th className="px-4 py-3 text-center cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200" onClick={() => handleSort("yearEstablished")}>
                  <div className="flex items-center justify-center gap-1">
                    <span>ปีจัดตั้ง</span>
                    {sortField === "yearEstablished" ? (sortDirection === "asc" ? <ChevronUp className="w-3 h-3 text-indigo-500" /> : <ChevronDown className="w-3 h-3 text-indigo-500" />) : <ChevronsUpDown className="w-3 h-3 opacity-40" />}
                  </div>
                </th>
              )}
              {visibleColumns.potentialLevel && (
                <th className="px-4 py-3 text-center cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200" onClick={() => handleSort("potentialLevel")}>
                  <div className="flex items-center justify-center gap-1">
                    <span>ผลศักยภาพ</span>
                    {sortField === "potentialLevel" ? (sortDirection === "asc" ? <ChevronUp className="w-3 h-3 text-indigo-500" /> : <ChevronDown className="w-3 h-3 text-indigo-500" />) : <ChevronsUpDown className="w-3 h-3 opacity-40" />}
                  </div>
                </th>
              )}
              {visibleColumns.status && (
                <th className="px-4 py-3 cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200" onClick={() => handleSort("status")}>
                  <div className="flex items-center gap-1">
                    <span>สถานะกลุ่ม</span>
                    {sortField === "status" ? (sortDirection === "asc" ? <ChevronUp className="w-3 h-3 text-indigo-500" /> : <ChevronDown className="w-3 h-3 text-indigo-500" />) : <ChevronsUpDown className="w-3 h-3 opacity-40" />}
                  </div>
                </th>
              )}
              {visibleColumns.actions && (userRole === "Editor" || userRole === "Admin") && <th className="px-4 py-3 text-center">จัดการ</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs text-slate-700 dark:text-slate-300">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={10} className="text-center py-12 text-slate-400 font-light">
                  ไม่พบข้อมูลตามตัวเลือกตัวกรองที่กำหนด
                </td>
              </tr>
            ) : (
              paginatedData.map((group) => (
                <tr key={group.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                  {visibleColumns.province && <td className="px-4 py-3 font-medium">{group.province}</td>}
                  {visibleColumns.district && <td className="px-4 py-3 font-medium">{group.district}</td>}
                  {visibleColumns.subdistrict && <td className="px-4 py-3">{group.subdistrict}</td>}
                  {visibleColumns.moo && <td className="px-3 py-3 text-center text-slate-500">{group.moo || "-"}</td>}
                  {visibleColumns.name && (
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white font-display">
                      {group.name}
                    </td>
                  )}
                  {visibleColumns.yearEstablished && (
                    <td className="px-4 py-3 text-center text-slate-500 dark:text-slate-400">
                      {group.yearEstablished ? `พ.ศ. ${group.yearEstablished}` : "-"}
                    </td>
                  )}
                  {visibleColumns.potentialLevel && (
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getPotentialClass(group.potentialLevel)}`}>
                        {group.potentialLevel || "ไม่มีข้อมูล"}
                      </span>
                    </td>
                  )}
                  {visibleColumns.status && (
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusClass(group.status)}`}>
                        {group.status}
                      </span>
                    </td>
                  )}
                  {visibleColumns.actions && (userRole === "Editor" || userRole === "Admin") && (
                    <td className="px-4 py-3 text-center">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => onEdit(group)}
                          className="p-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          title="แก้ไขรายละเอียด"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        {userRole === "Admin" && (
                          <button
                            onClick={() => onDelete(group.id, group.name)}
                            className="p-1.5 bg-rose-50 dark:bg-rose-950/20 text-rose-500 dark:text-rose-400 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-950/40 transition-colors"
                            title="ลบกลุ่มออมทรัพย์"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
          {/* Page Sizes Option */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">แสดงผล:</span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1 focus:outline-none"
            >
              {[10, 15, 25, 50, 100].map(sz => (
                <option key={sz} value={sz}>{sz} แถว</option>
              ))}
            </select>
          </div>

          {/* Page selectors */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            {/* Generate elegant truncated page indicators */}
            {Array.from({ length: Math.min(5, totalPages) }).map((_, index) => {
              // Sliding window of page index
              let pageNum = index + 1;
              if (currentPage > 3 && totalPages > 5) {
                if (currentPage + 2 <= totalPages) {
                  pageNum = currentPage - 2 + index;
                } else {
                  pageNum = totalPages - 4 + index;
                }
              }
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-all ${
                    currentPage === pageNum
                      ? "bg-indigo-600 text-white shadow-sm shadow-indigo-100 dark:shadow-none"
                      : "border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
