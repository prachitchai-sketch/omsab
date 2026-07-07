import React, { useState, useEffect, useMemo } from "react";
import { 
  seedInitialDataIfEmpty, auth, db, getSavingsGroupsFromDb,
  getNotificationsFromDb, getBackupsFromDb, addSavingsGroupToDb,
  updateSavingsGroupInDb, deleteSavingsGroupFromDb,
  createBackupInDb
} from "./lib/firebase";
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { SavingsGroup, UserProfile, Notification, Backup } from "./types";
import Dashboard from "./components/Dashboard";
import SavingsGroupTable from "./components/SavingsGroupTable";
import SavingsGroupGrid from "./components/SavingsGroupGrid";
import SavingsGroupTimeline from "./components/SavingsGroupTimeline";
import NotificationsPanel from "./components/NotificationsPanel";
import BackupControl from "./components/BackupControl";
import EditGroupModal from "./components/EditGroupModal";

import { 
  LayoutDashboard, Database, DownloadCloud, Bell, Moon, Sun, 
  ShieldCheck, Play, HelpCircle, Laptop,
  Settings, Columns, Eye
} from "lucide-react";

export default function App() {
  // Navigation & Preferences
  const [activeTab, setActiveTab] = useState<"dashboard" | "database" | "backups" | "notifications">("dashboard");
  const [viewMode, setViewMode] = useState<"table" | "grid" | "timeline">("table");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Data Collections State
  const [savingsGroups, setSavingsGroups] = useState<SavingsGroup[]>([]);
  const [backups, setBackups] = useState<Backup[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Modals & Temp States
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<SavingsGroup | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize: Load preferences from localStorage & Subscribe to Firestore real-time snapshots
  useEffect(() => {
    const savedTheme = localStorage.getItem("savings_group_theme") as "light" | "dark" || "light";
    const savedViewMode = localStorage.getItem("savings_group_view_mode") as "table" | "grid" | "timeline" || "table";
    setTheme(savedTheme);
    setViewMode(savedViewMode);

    let unsubGroups: () => void;
    let unsubNotifications: () => void;
    let unsubBackups: () => void;

    const setupRealtimeListeners = async () => {
      setLoading(true);
      try {
        // Run seed check in background so it never blocks the UI/rendering
        seedInitialDataIfEmpty().then(() => {
          console.log("Database seed check completed.");
        }).catch(console.error);

        // 1. Subscribe to Savings Groups
        const groupsQuery = collection(db, "savingsGroups");
        unsubGroups = onSnapshot(groupsQuery, (snapshot) => {
          const groups: SavingsGroup[] = [];
          const seenKeys = new Set<string>();
          snapshot.forEach((doc) => {
            const data = doc.data() as Omit<SavingsGroup, "id">;
            const uniqueKey = `${data.district || ""}-${data.subdistrict || ""}-${data.moo || ""}-${data.name || ""}`;
            if (!seenKeys.has(uniqueKey)) {
              seenKeys.add(uniqueKey);
              groups.push({ id: doc.id, ...data } as SavingsGroup);
            }
          });
          setSavingsGroups(groups);
          setLoading(false); // Instantly ready once cached/real-time snap arrives!
        }, (err) => {
          console.error("Error in savingsGroups snapshot listener:", err);
          setLoading(false);
        });

        // 2. Subscribe to Notifications (limit 50, descending by timestamp)
        const notificationsQuery = query(collection(db, "notifications"), orderBy("timestamp", "desc"), limit(50));
        unsubNotifications = onSnapshot(notificationsQuery, (snapshot) => {
          const notifs: Notification[] = [];
          snapshot.forEach((doc) => {
            notifs.push({ id: doc.id, ...doc.data() } as Notification);
          });
          setNotifications(notifs);
        }, (err) => {
          console.error("Error in notifications snapshot listener:", err);
        });

        // 3. Subscribe to Backups (limit 20, descending by createdAt)
        const backupsQuery = query(collection(db, "backups"), orderBy("createdAt", "desc"), limit(20));
        unsubBackups = onSnapshot(backupsQuery, (snapshot) => {
          const bkps: Backup[] = [];
          snapshot.forEach((doc) => {
            bkps.push({ id: doc.id, ...doc.data() } as Backup);
          });
          setBackups(bkps);
        }, (err) => {
          console.error("Error in backups snapshot listener:", err);
        });

      } catch (error) {
        console.error("Error setting up real-time subscriptions:", error);
        setLoading(false);
      }
    };

    setupRealtimeListeners();

    return () => {
      if (unsubGroups) unsubGroups();
      if (unsubNotifications) unsubNotifications();
      if (unsubBackups) unsubBackups();
    };
  }, []);

  // Handle HTML document theme synchronization
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Global Data fetch helper (kept for manual refresh buttons if needed, though real-time is automated)
  const refreshAllData = async () => {
    try {
      const [groups, notifs, bkps] = await Promise.all([
        getSavingsGroupsFromDb(),
        getNotificationsFromDb(),
        getBackupsFromDb()
      ]);
      setSavingsGroups(groups);
      setNotifications(notifs);
      setBackups(bkps);
    } catch (error) {
      console.error("Error refreshing data:", error);
    }
  };

  // Switch Theme Toggle
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("savings_group_theme", nextTheme);
  };

  // Change View Mode Toggle
  const handleViewModeChange = (mode: "table" | "grid" | "timeline") => {
    setViewMode(mode);
    localStorage.setItem("savings_group_view_mode", mode);
  };

  // Save Group Action (Edit / Create)
  const handleSaveGroup = async (groupData: Omit<SavingsGroup, "id" | "createdAt">) => {
    const uId = "public_user";
    const uName = "ผู้ใช้ทั่วไป";

    if (selectedGroup) {
      // Edit mode
      await updateSavingsGroupInDb(selectedGroup.id, groupData, selectedGroup.status, uId, uName);
    } else {
      // Create mode
      await addSavingsGroupToDb(groupData, uId, uName);
    }

    // Auto backup on status change/group updates
    await createBackupInDb(savingsGroups.length, "auto", "system", "ระบบสำรองข้อมูลอัตโนมัติ");
  };

  // Delete Group Action
  const handleDeleteGroup = async (id: string, name: string) => {
    if (confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบกลุ่มออมทรัพย์ "${name}"?`)) {
      const uId = "public_user";
      const uName = "ผู้ใช้ทั่วไป";
      await deleteSavingsGroupFromDb(id, name, uId, uName);
      
      // Auto backup on delete
      await createBackupInDb(savingsGroups.length - 1, "auto", "system", "ระบบสำรองข้อมูลอัตโนมัติ");
    }
  };

  // Everyone is Admin in public mode
  const currentRole = "Admin";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200">
      
      {/* Sleek Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/80 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo / Title */}
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-100 dark:shadow-none">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-md font-bold font-display tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>ระบบจัดการกลุ่มออมทรัพย์เพื่อการผลิต</span>
                <span className="text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-full">
                  แม่ฮ่องสอน
                </span>
              </h1>
              <p className="text-[10px] text-slate-400 hidden sm:block">
                วิเคราะห์ข้อมูล วางแผนศักยภาพ และจัดประเภทกลุ่มออมทรัพย์ในพื้นที่
              </p>
            </div>
          </div>

          {/* Quick Configs / Login section */}
          <div className="flex items-center gap-2">
            
            {/* Quick Dark Mode Toggler */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm"
              title={theme === "dark" ? "เปิดโหมดกลางวัน" : "เปิดโหมดกลางคืน"}
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-500" />}
            </button>

            {/* Public Indicator */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400 rounded-xl text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>เข้าใช้งานแบบสาธารณะ</span>
            </div>

          </div>

        </div>
      </header>

      {/* Main Container Layout */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        
        {/* Navigation & Display Mode preferences controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800 pb-3">
          {/* Main App Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
            {[
              { id: "dashboard", label: "แผงควบคุม", icon: <LayoutDashboard className="w-4 h-4" /> },
              { id: "database", label: "ฐานข้อมูลกลุ่มออมทรัพย์", icon: <Database className="w-4 h-4" /> },
              { id: "backups", label: "ข้อมูลสำรอง", icon: <DownloadCloud className="w-4 h-4" /> },
              { id: "notifications", label: "แจ้งเตือนระบบ", icon: <Bell className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-100 dark:shadow-none"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.id === "notifications" && notifications.filter(n => !n.read).length > 0 && (
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                )}
              </button>
            ))}
          </div>

          {/* Flexible Display mode settings (only applicable when browsing Database tab) */}
          {activeTab === "database" && (
            <div className="flex items-center gap-1.5 self-end md:self-auto bg-slate-100/80 dark:bg-slate-900/60 p-1 rounded-xl border border-slate-200/40 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider px-2">โหมดการแสดงผล</span>
              {[
                { id: "table", label: "ตาราง" },
                { id: "grid", label: "การ์ด" },
                { id: "timeline", label: "ลำดับเวลา" }
              ].map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => handleViewModeChange(mode.id as any)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    viewMode === mode.id
                      ? "bg-white dark:bg-slate-850 text-indigo-600 dark:text-indigo-400 shadow-sm font-bold"
                      : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loader Spinner */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <div className="w-10 h-10 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-xs text-slate-400 font-light">กำลังเชื่อมต่อฐานข้อมูลระบบแบบเรียลไทม์...</p>
          </div>
        ) : (
          /* Active tab router view content */
          <div className="space-y-6">
            {activeTab === "dashboard" && (
              <Dashboard data={savingsGroups} />
            )}

            {activeTab === "database" && (
              <>
                {viewMode === "table" && (
                  <SavingsGroupTable
                    data={savingsGroups}
                    userRole={currentRole}
                    onEdit={(group) => { setSelectedGroup(group); setIsEditOpen(true); }}
                    onDelete={handleDeleteGroup}
                    onAdd={() => { setSelectedGroup(null); setIsEditOpen(true); }}
                  />
                )}
                {viewMode === "grid" && (
                  <SavingsGroupGrid
                    data={savingsGroups}
                    userRole={currentRole}
                    onEdit={(group) => { setSelectedGroup(group); setIsEditOpen(true); }}
                    onDelete={handleDeleteGroup}
                  />
                )}
                {viewMode === "timeline" && (
                  <SavingsGroupTimeline data={savingsGroups} />
                )}
              </>
            )}

            {activeTab === "backups" && (
              <div className="max-w-2xl mx-auto">
                <BackupControl
                  backups={backups}
                  recordCount={savingsGroups.length}
                  userId="public_user"
                  userName="ผู้ใช้ทั่วไป"
                  onBackupSuccess={refreshAllData}
                />
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="max-w-2xl mx-auto">
                <NotificationsPanel
                  notifications={notifications}
                  onRefresh={refreshAllData}
                />
              </div>
            )}
          </div>
        )}

      </main>

      {/* Footer credits and details */}
      <footer className="max-w-7xl mx-auto border-t border-slate-200/50 dark:border-slate-800 text-center py-8 px-4 text-xs text-slate-400 font-light space-y-1">
        <p>© 2026 ระบบการบริหารข้อมูลกลุ่มออมทรัพย์เพื่อการผลิต จังหวัดแม่ฮ่องสอน</p>
        <p>ขับเคลื่อนด้วย React, Tailwind CSS และระบบเก็บรักษาฐานข้อมูล Cloud Firestore</p>
      </footer>

      {/* Edit / Create modal overlay */}
      <EditGroupModal
        isOpen={isEditOpen}
        onClose={() => { setIsEditOpen(false); setSelectedGroup(null); }}
        group={selectedGroup}
        onSave={handleSaveGroup}
      />

    </div>
  );
}
