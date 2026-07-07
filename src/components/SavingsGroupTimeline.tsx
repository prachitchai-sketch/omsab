import React, { useMemo } from "react";
import { SavingsGroup } from "../types";
import { Calendar, MapPin, Award, CheckCircle2 } from "lucide-react";

interface SavingsGroupTimelineProps {
  data: SavingsGroup[];
}

export default function SavingsGroupTimeline({ data }: SavingsGroupTimelineProps) {
  // Group and sort data by Year Established (Buddhist Era)
  const groupedTimeline = useMemo(() => {
    const groups: Record<number, SavingsGroup[]> = {};
    data.forEach(g => {
      const year = g.yearEstablished || 0;
      if (year && year > 2500) {
        if (!groups[year]) {
          groups[year] = [];
        }
        groups[year].push(g);
      }
    });

    // Sort years descending
    return Object.entries(groups)
      .map(([year, items]) => ({
        year: parseInt(year),
        items: items.sort((a, b) => a.name.localeCompare(b.name, "th"))
      }))
      .sort((a, b) => b.year - a.year)
      .slice(0, 15); // Show top 15 years with active establishment events for better viewport layout
  }, [data]);

  return (
    <div className="space-y-8 animate-fade-in py-4 max-w-4xl mx-auto">
      <div className="text-center max-w-md mx-auto mb-6">
        <h4 className="text-sm font-bold font-display text-slate-800 dark:text-slate-200 uppercase tracking-wider">ลำดับเวลาการก่อตั้งโครงการประวัติศาสตร์</h4>
        <p className="text-xs text-slate-400 mt-1">แสดงข้อมูลกลุ่มออมทรัพย์เพื่อการผลิต เรียงตาม ลำดับปี พ.ศ. ที่ริเริ่มการจัดตั้งกลุ่ม</p>
      </div>

      {groupedTimeline.length === 0 ? (
        <div className="text-center py-12 text-slate-400 text-sm font-light">
          ไม่มีข้อมูลปีจัดตั้งสำหรับกลุ่มออมทรัพย์
        </div>
      ) : (
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-32 space-y-8">
          {groupedTimeline.map((group) => (
            <div key={group.year} className="relative group pl-6">
              {/* Timeline Year Marker on the left */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white dark:border-slate-950 group-hover:scale-125 transition-transform shadow-sm"></div>
              
              {/* Year display block */}
              <div className="md:absolute md:-left-28 md:top-1 md:w-24 md:text-right font-display font-bold text-lg text-indigo-600 dark:text-indigo-400">
                พ.ศ. {group.year}
              </div>

              {/* Sub items lists */}
              <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 p-4 space-y-3.5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800 pb-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                    ริเริ่มก่อตั้งร่วมกัน <strong className="text-indigo-600 dark:text-indigo-400">{group.items.length}</strong> กลุ่มออมทรัพย์
                  </span>
                  <Calendar className="w-4 h-4 text-indigo-500" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {group.items.map((item) => (
                    <div 
                      key={item.id} 
                      className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-xl hover:border-indigo-100 dark:hover:border-slate-700 hover:shadow-sm transition-all"
                    >
                      <h5 className="text-xs font-bold text-slate-800 dark:text-white line-clamp-1 mb-1.5">
                        {item.name}
                      </h5>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-2">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>ต.{item.subdistrict} อ.{item.district} (ม.{item.moo || "-"})</span>
                      </div>
                      <div className="flex items-center justify-between mt-1 pt-1.5 border-t border-slate-50 dark:border-slate-800/50">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          item.status === "ดำเนินการปกติ"
                            ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600"
                            : "bg-amber-50 dark:bg-amber-950/40 text-amber-500"
                        }`}>
                          {item.status}
                        </span>
                        
                        <div className="flex items-center gap-0.5 text-[10px] text-slate-500 font-bold">
                          <Award className="w-3 h-3 text-amber-500" />
                          <span>{item.potentialLevel || "ไม่มีข้อมูล"}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
