import React, { useMemo } from "react";
import { SavingsGroup } from "../types";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, LineChart, Line
} from "recharts";
import { Users, CheckCircle, HelpCircle, XOctagon, TrendingUp, Landmark } from "lucide-react";

interface DashboardProps {
  data: SavingsGroup[];
}

export default function Dashboard({ data }: DashboardProps) {
  // 1. Calculations for key stat cards
  const stats = useMemo(() => {
    const total = data.length;
    const active = data.filter(g => g.status === "ดำเนินการปกติ").length;
    const newGroups = data.filter(g => g.status === "กลุ่มจัดตั้งใหม่").length;
    const cancelled = data.filter(g => g.status === "ยกเลิกกลุ่ม").length;
    
    return { total, active, newGroups, cancelled };
  }, [data]);

  // 2. Data for Status distribution
  const statusChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    data.forEach(g => {
      counts[g.status] = (counts[g.status] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [data]);

  const COLORS = ["#4f46e5", "#10b981", "#ef4444", "#f59e0b", "#3b82f6"];

  // 3. Data for Potential Levels
  const potentialChartData = useMemo(() => {
    const counts = { "ระดับ1": 0, "ระดับ2": 0, "ระดับ3": 0, "ไม่มีข้อมูล": 0 };
    data.forEach(g => {
      const level = g.potentialLevel || "ไม่มีข้อมูล";
      if (level in counts) {
        counts[level as keyof typeof counts] += 1;
      } else {
        counts["ไม่มีข้อมูล"] += 1;
      }
    });
    return Object.entries(counts)
      .filter(([_, val]) => val > 0)
      .map(([name, value]) => ({ name, value }));
  }, [data]);

  // 4. Data for District distribution
  const districtChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    data.forEach(g => {
      if (g.district) {
        counts[g.district] = (counts[g.district] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 7); // Top 7 districts
  }, [data]);

  // 5. Year established trend chart
  const establishmentTrendData = useMemo(() => {
    const counts: Record<number, number> = {};
    data.forEach(g => {
      const yr = g.yearEstablished;
      if (yr && yr > 2500) { // Valid Buddhist Era years
        counts[yr] = (counts[yr] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([year, count]) => ({ year: parseInt(year), count }))
      .sort((a, b) => a.year - b.year);
  }, [data]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 4 Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">กลุ่มออมทรัพย์ทั้งหมด</span>
            <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-white mt-1">
              {stats.total.toLocaleString()} <span className="text-xs font-normal text-slate-400">กลุ่ม</span>
            </h3>
          </div>
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <Landmark className="w-6 h-6" />
          </div>
        </div>

        {/* Active Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">ดำเนินการปกติ</span>
            <h3 className="text-2xl font-bold font-display text-emerald-600 dark:text-emerald-400 mt-1">
              {stats.active.toLocaleString()} <span className="text-xs font-normal text-slate-400">กลุ่ม</span>
            </h3>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        {/* New Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">กลุ่มจัดตั้งใหม่</span>
            <h3 className="text-2xl font-bold font-display text-amber-500 mt-1">
              {stats.newGroups.toLocaleString()} <span className="text-xs font-normal text-slate-400">กลุ่ม</span>
            </h3>
          </div>
          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 text-amber-500 rounded-xl">
            <HelpCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Cancelled Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">ยกเลิกกลุ่ม</span>
            <h3 className="text-2xl font-bold font-display text-rose-600 dark:text-rose-400 mt-1">
              {stats.cancelled.toLocaleString()} <span className="text-xs font-normal text-slate-400">กลุ่ม</span>
            </h3>
          </div>
          <div className="p-3 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 rounded-xl">
            <XOctagon className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Potential Level & Status Donut */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6 lg:col-span-1">
          <div>
            <h4 className="text-sm font-bold font-display text-slate-700 dark:text-slate-200">สัดส่วนสถานะกลุ่มออมทรัพย์</h4>
            <p className="text-xs text-slate-400">ภาพรวมสถานะการดำเนินการ</p>
          </div>
          <div className="h-[200px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {statusChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(15, 23, 42, 0.9)", 
                    borderRadius: "12px", 
                    border: "none", 
                    color: "#fff",
                    fontSize: "12px"
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text inside Donut */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-slate-400 font-medium">ทั้งหมด</span>
              <span className="text-xl font-bold text-slate-800 dark:text-white font-display">{stats.total}</span>
            </div>
          </div>
          {/* Status Legends */}
          <div className="grid grid-cols-3 gap-1 pt-2">
            {statusChartData.map((item, index) => (
              <div key={item.name} className="flex flex-col items-center text-center p-2 rounded-xl bg-slate-50 dark:bg-slate-950">
                <span className="w-2.5 h-2.5 rounded-full inline-block mb-1" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-full font-medium">{item.name}</span>
                <span className="text-xs font-bold text-slate-800 dark:text-white mt-0.5">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Middle: Potential Levels Bar Chart */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm lg:col-span-1 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold font-display text-slate-700 dark:text-slate-200">ผลการประเมินศักยภาพกลุ่ม</h4>
            <p className="text-xs text-slate-400">ระดับศักยภาพตามการประเมินมาตรฐาน</p>
          </div>
          <div className="h-[220px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={potentialChartData} barSize={36}>
                <XAxis 
                  dataKey="name" 
                  stroke="#94a3b8" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <Tooltip 
                  cursor={{ fill: "rgba(148, 163, 184, 0.05)" }}
                  contentStyle={{ 
                    backgroundColor: "rgba(15, 23, 42, 0.9)", 
                    borderRadius: "12px", 
                    border: "none", 
                    color: "#fff",
                    fontSize: "12px"
                  }} 
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {potentialChartData.map((entry, index) => {
                    const levelColors = { "ระดับ1": "#e11d48", "ระดับ2": "#f59e0b", "ระดับ3": "#10b981", "ไม่มีข้อมูล": "#64748b" };
                    const fill = levelColors[entry.name as keyof typeof levelColors] || "#4f46e5";
                    return <Cell key={`cell-${index}`} fill={fill} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center text-[11px] text-slate-400 font-light mt-1">
            * เกณฑ์การประเมิน: ระดับ 3 เป็นระดับสูงสุดของกลุ่มศักยภาพที่มีความพร้อมสูงสุด
          </div>
        </div>

        {/* Right: Top Districts by Count */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm lg:col-span-1 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold font-display text-slate-700 dark:text-slate-200">อำเภอที่มีกลุ่มออมทรัพย์สูงสุด</h4>
            <p className="text-xs text-slate-400">7 อันดับอำเภอที่มีกลุ่มจัดตั้งมากที่สุด</p>
          </div>
          <div className="h-[220px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtChartData} layout="vertical" barSize={12}>
                <XAxis type="number" stroke="#94a3b8" fontSize={10} hide />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  stroke="#94a3b8" 
                  fontSize={10} 
                  width={75}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(15, 23, 42, 0.9)", 
                    borderRadius: "12px", 
                    border: "none", 
                    color: "#fff",
                    fontSize: "12px"
                  }} 
                />
                <Bar dataKey="value" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between items-center text-xs text-indigo-600 dark:text-indigo-400 font-semibold px-1">
            <span>สะสมรวมในอำเภอหลัก</span>
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Establishment Trend Line/Area Chart */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="mb-4">
          <h4 className="text-sm font-bold font-display text-slate-700 dark:text-slate-200">แนวโน้มการจัดตั้งกลุ่มออมทรัพย์เพื่อการผลิต</h4>
          <p className="text-xs text-slate-400">ความก้าวหน้าและการเติบโตสะสมตามปี พ.ศ. ที่ริเริ่มโครงการ</p>
        </div>
        <div className="h-[240px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={establishmentTrendData}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="year" 
                stroke="#94a3b8" 
                fontSize={10} 
                tickLine={false}
                tickFormatter={(val) => `พ.ศ. ${val}`}
              />
              <YAxis 
                stroke="#94a3b8" 
                fontSize={10} 
                tickLine={false} 
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "rgba(15, 23, 42, 0.9)", 
                  borderRadius: "12px", 
                  border: "none", 
                  color: "#fff",
                  fontSize: "12px"
                }} 
              />
              <Area type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorCount)" name="จำนวนกลุ่มจัดตั้ง" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
