import React from "react";
import { Notification } from "../types";
import { Bell, BellOff, CheckCheck, Clock, AlertCircle } from "lucide-react";
import { markNotificationAsReadInDb } from "../lib/firebase";

interface NotificationsPanelProps {
  notifications: Notification[];
  onRefresh: () => void;
}

export default function NotificationsPanel({ notifications, onRefresh }: NotificationsPanelProps) {
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllAsRead = async () => {
    const unread = notifications.filter(n => !n.read);
    for (const notif of unread) {
      await markNotificationAsReadInDb(notif.id);
    }
    onRefresh();
  };

  const handleMarkAsRead = async (id: string) => {
    await markNotificationAsReadInDb(id);
    onRefresh();
  };

  const getRelativeTime = (isoString: string) => {
    const date = new Date(isoString);
    const diffMs = Date.now() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "เมื่อครู่นี้";
    if (diffMins < 60) return `เมื่อ ${diffMins} นาทีที่แล้ว`;
    if (diffHours < 24) return `เมื่อ ${diffHours} ชั่วโมงที่แล้ว`;
    return `เมื่อ ${diffDays} วันที่แล้ว`;
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm animate-fade-in space-y-4">
      {/* Header section */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Bell className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold font-display text-slate-800 dark:text-slate-200">การแจ้งเตือนระบบ</h4>
            <p className="text-[10px] text-slate-400">ประวัติการปรับปรุงและอัปเดตสถานะโครงการล่าสุด</p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 rounded-lg transition-colors"
          >
            <CheckCheck className="w-3 h-3" />
            อ่านทั้งหมดแล้ว
          </button>
        )}
      </div>

      {/* Notifications lists */}
      <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
        {notifications.length === 0 ? (
          <div className="text-center py-12 text-slate-400 space-y-2">
            <BellOff className="w-8 h-8 mx-auto stroke-1" />
            <p className="text-xs font-light">ยังไม่มีการแจ้งเตือนในระบบขณะนี้</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => !notif.read && handleMarkAsRead(notif.id)}
              className={`p-3 rounded-xl border transition-all text-left relative flex items-start gap-3 cursor-pointer ${
                notif.read
                  ? "bg-slate-50/50 dark:bg-slate-900/10 border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/10"
                  : "bg-indigo-50/20 dark:bg-indigo-950/10 border-indigo-100/60 dark:border-indigo-950 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20"
              }`}
            >
              {/* Unread indicator dot */}
              {!notif.read && (
                <span className="absolute top-3.5 right-3.5 w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400"></span>
              )}

              {/* Icon indicator */}
              <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                notif.newStatus === "ลบกลุ่ม" 
                  ? "bg-rose-50 dark:bg-rose-950/40 text-rose-500" 
                  : notif.newStatus === "เริ่มต้นระบบ"
                  ? "bg-blue-50 dark:bg-blue-950/40 text-blue-500"
                  : "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500"
              }`}>
                <AlertCircle className="w-4 h-4" />
              </div>

              {/* Message */}
              <div className="space-y-1 pr-4">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {notif.groupName}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-light leading-relaxed">
                  {notif.newStatus === "ลบกลุ่ม" ? (
                    <span>กลุ่มนี้ถูกย้ายออกหรือถูกลบออกจากการจัดเก็บข้อมูลระบบ</span>
                  ) : notif.newStatus === "เริ่มต้นระบบ" ? (
                    <span>เปิดใช้งานฐานข้อมูลกลุ่มออมทรัพย์เพื่อการผลิตเรียบร้อย</span>
                  ) : (
                    <span>
                      เปลี่ยนสถานะจาก <strong className="text-slate-600 dark:text-slate-300 font-semibold">{notif.oldStatus || "-"}</strong> เป็น <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">{notif.newStatus}</strong>
                    </span>
                  )}
                </p>
                
                {/* Meta details */}
                <div className="flex items-center gap-3 pt-1 text-[10px] text-slate-400 font-light">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {getRelativeTime(notif.timestamp)}
                  </span>
                  <span>•</span>
                  <span>โดย: {notif.userName || "ไม่ระบุ"}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
