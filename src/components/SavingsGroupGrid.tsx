import React, { useState, useMemo } from "react";
import { SavingsGroup } from "../types";
import { Search, Calendar, MapPin, Award, CheckCircle, HelpCircle, XOctagon, Edit, Trash2 } from "lucide-react";

interface SavingsGroupGridProps {
  data: SavingsGroup[];
  userRole: "Viewer" | "Editor" | "Admin";
  onEdit: (group: SavingsGroup) => void;
  onDelete: (id: string, name: string) => void;
}

export default function SavingsGroupGrid({ data, userRole, onEdit, onDelete }: SavingsGroupGridProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  // Filter Logic
  const filteredData = useMemo(() => {
    let result = [...data];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(g => 
        g.name.toLowerCase().includes(q) ||
        g.district.toLowerCase().includes(q) ||
        g.subdistrict.toLowerCase().includes(q)
      );
    }
    if (statusFilter) {
      result = result.filter(g => g.status === statusFilter);
    }
    return result;
  }, [data, search, statusFilter]);

  // Pagination Logic
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, currentPage]);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "ดำเนินการปกติ":
        return {
          bg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
          dot: "bg-emerald-500",
          icon: <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
        };
      case "กลุ่มจัดตั้งใหม่":
        return {
          bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
          dot: "bg-amber-500",
          icon: <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
        };
      case "ยกเลิกกลุ่ม":
        return {
          bg: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
          dot: "bg-rose-500",
          icon: <XOctagon className="w-3.5 h-3.5 text-rose-500" />
        };
      default:
        return {
          bg: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
          dot: "bg-slate-500",
          icon: <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
        };
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Mini Controls bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            placeholder="ค้นหาด่วนตามชื่อ..."
            className="w-full pl-9 pr-4 py-1.5 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">ตัวกรองสถานะ:</span>
          <div className="flex gap-1.5">
            {["", "ดำเนินการปกติ", "กลุ่มจัดตั้งใหม่", "ยกเลิกกลุ่ม"].map((status) => (
              <button
                key={status}
                onClick={() => { setStatusFilter(status); setCurrentPage(1); }}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  statusFilter === status
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-100 dark:shadow-none"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {status || "ทั้งหมด"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {paginatedData.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-slate-400 font-light text-sm">
            ไม่พบกลุ่มออมทรัพย์ที่ต้องการค้นหา
          </div>
        ) : (
          paginatedData.map((group) => {
            const statusStyle = getStatusStyle(group.status);
            return (
              <div
                key={group.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-indigo-100 dark:hover:border-slate-700 transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Background Accent glow on Hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full -mr-6 -mt-6 blur-lg group-hover:scale-150 transition-transform duration-500"></div>

                <div className="space-y-3.5 relative">
                  {/* Card Header: Location & Action buttons */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 tracking-wide uppercase flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      อ.{group.district}
                    </span>
                    
                    {/* Action buttons on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      {(userRole === "Editor" || userRole === "Admin") && (
                        <button
                          onClick={() => onEdit(group)}
                          className="p-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-md hover:scale-105 transition-transform"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                      )}
                      {userRole === "Admin" && (
                        <button
                          onClick={() => onDelete(group.id, group.name)}
                          className="p-1 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 rounded-md hover:scale-105 transition-transform"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Group Name */}
                  <h4 className="text-sm font-bold font-display text-slate-900 dark:text-white line-clamp-2 min-h-[40px] pr-4">
                    {group.name}
                  </h4>

                  {/* Badges Row */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>ตั้งเมื่อ {group.yearEstablished || "ไม่ระบุ"}</span>
                    </div>
                  </div>

                  {/* Subdivision specs */}
                  <div className="text-[11px] text-slate-400 space-y-0.5">
                    <div>ต.{group.subdistrict} หมู่ที่ {group.moo || "-"}</div>
                    <div>จ.{group.province}</div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  {/* Status Indicator */}
                  <div className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold flex items-center gap-1 ${statusStyle.bg}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`}></span>
                    {group.status}
                  </div>

                  {/* Potential level */}
                  <div className="flex items-center gap-0.5 text-slate-500" title="ประเมินศักยภาพ">
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                      {group.potentialLevel || "ไม่มีข้อมูล"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Grid Pagination footer */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 pt-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-500 disabled:opacity-40"
          >
            ก่อนหน้า
          </button>
          <span className="text-xs text-slate-500 font-medium px-2">หน้า {currentPage} จาก {totalPages}</span>
          <button
            onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-500 disabled:opacity-40"
          >
            ถัดไป
          </button>
        </div>
      )}
    </div>
  );
}
