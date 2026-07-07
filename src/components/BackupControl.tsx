import React, { useState } from "react";
import { Backup } from "../types";
import { createBackupInDb } from "../lib/firebase";
import { Database, CloudLightning, DownloadCloud, ShieldAlert, CheckCircle } from "lucide-react";

interface BackupControlProps {
  backups: Backup[];
  recordCount: number;
  userId: string;
  userName: string;
  onBackupSuccess: () => void;
}

export default function BackupControl({ backups, recordCount, userId, userName, onBackupSuccess }: BackupControlProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleBackup = async () => {
    setLoading(true);
    setSuccess(false);
    try {
      await createBackupInDb(recordCount, "manual", userId, userName);
      setSuccess(true);
      onBackupSuccess();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการสำรองข้อมูล");
    } finally {
      setLoading(false);
    }
  };

  const getFormatDate = (isoStr: string) => {
    const d = new Date(isoStr);
    return `${d.toLocaleDateString("th-TH")} เวลา ${d.toLocaleTimeString("th-TH")}`;
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm animate-fade-in space-y-4">
      {/* Header section */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h4 className="text-sm font-bold font-display text-slate-800 dark:text-slate-200">ระบบสำรองข้อมูลอัตโนมัติ</h4>
            <p className="text-[10px] text-slate-400">เก็บรักษาข้อมูลกลุ่มออมทรัพย์เพื่อความปลอดภัยสูงสุดบน Cloud</p>
          </div>
        </div>

        <button
          onClick={handleBackup}
          disabled={loading || recordCount === 0}
          className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-medium text-xs rounded-xl transition-all shadow-sm"
        >
          {loading ? (
            <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : success ? (
            <CheckCircle className="w-3.5 h-3.5" />
          ) : (
            <DownloadCloud className="w-3.5 h-3.5" />
          )}
          <span>{success ? "สำรองข้อมูลสำเร็จ" : "สำรองข้อมูลทันที"}</span>
        </button>
      </div>

      {/* Info Notice card */}
      <div className="p-3.5 bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex gap-2 text-xs text-slate-600 dark:text-slate-300">
        <CloudLightning className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
        <div className="space-y-0.5 font-light">
          <p className="font-semibold text-emerald-800 dark:text-emerald-400">ระบบสำรองข้อมูลเชื่อมต่อเรียบร้อย</p>
          <p>ระบบจะทำกาารสำรองข้อมูลลงสู่คลังข้อมูล Firestore ประจำแอปเมื่อมีการอัปเดต และผู้ดูแลระบบสามารถเรียกดาวน์โหลดเพื่อกู้คืนได้ทุกเวลา</p>
        </div>
      </div>

      {/* History log list */}
      <div className="space-y-2">
        <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">ประวัติการสำรองข้อมูลย้อนหลัง</h5>
        <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
          {backups.length === 0 ? (
            <div className="text-center py-6 text-slate-400 text-xs font-light">
              ยังไม่มีการบันทึกประวัติการสำรองข้อมูล
            </div>
          ) : (
            backups.map((bk) => (
              <div
                key={bk.id}
                className="p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/10 flex items-center justify-between text-xs text-left"
              >
                <div className="space-y-0.5">
                  <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${bk.type === "auto" ? "bg-amber-500" : "bg-indigo-500"}`}></span>
                    <span>{getFormatDate(bk.createdAt)}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-light">
                    ผู้ดำเนินการ: {bk.createdByName || "ระบบอัตโนมัติ"} ({bk.type === "auto" ? "อัตโนมัติ" : "ด้วยตนเอง"})
                  </div>
                </div>
                <div className="text-right text-[10px] font-bold text-slate-400 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-2 py-1 rounded-lg">
                  {bk.recordCount} รายการ
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
