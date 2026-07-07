import React, { useState, useEffect } from "react";
import { SavingsGroup } from "../types";
import { X, Landmark, MapPin, Award, CheckCircle } from "lucide-react";

interface EditGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  group: SavingsGroup | null; // Null means creating new group
  onSave: (groupData: Omit<SavingsGroup, "id" | "createdAt">) => Promise<void>;
}

export default function EditGroupModal({ isOpen, onClose, group, onSave }: EditGroupModalProps) {
  const [name, setName] = useState("");
  const [province, setProvince] = useState("แม่ฮ่องสอน");
  const [district, setDistrict] = useState("");
  const [subdistrict, setSubdistrict] = useState("");
  const [moo, setMoo] = useState("");
  const [yearEstablished, setYearEstablished] = useState<number>(2540);
  const [potentialLevel, setPotentialLevel] = useState("ระดับ2");
  const [status, setStatus] = useState("ดำเนินการปกติ");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Populate data if editing
  useEffect(() => {
    if (group) {
      setName(group.name || "");
      setProvince(group.province || "แม่ฮ่องสอน");
      setDistrict(group.district || "");
      setSubdistrict(group.subdistrict || "");
      setMoo(group.moo || "");
      setYearEstablished(group.yearEstablished || 2540);
      setPotentialLevel(group.potentialLevel || "ระดับ2");
      setStatus(group.status || "ดำเนินการปกติ");
    } else {
      // Clear forms for new group
      setName("");
      setProvince("แม่ฮ่องสอน");
      setDistrict("");
      setSubdistrict("");
      setMoo("");
      setYearEstablished(2565);
      setPotentialLevel("ระดับ1");
      setStatus("กลุ่มจัดตั้งใหม่");
    }
    setError("");
  }, [group, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("โปรดกรอกชื่อกลุ่มออมทรัพย์");
      return;
    }
    if (!district.trim()) {
      setError("โปรดกรอกอำเภอ");
      return;
    }
    if (!subdistrict.trim()) {
      setError("โปรดกรอกตำบล");
      return;
    }

    setLoading(true);
    try {
      await onSave({
        name,
        province,
        district,
        subdistrict,
        moo,
        yearEstablished: Number(yearEstablished) || 0,
        potentialLevel,
        status
      });
      onClose();
    } catch (err: any) {
      console.error(err);
      setError("ไม่สามารถบันทึกข้อมูลได้: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-fade-in">
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center gap-2">
            <Landmark className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-bold font-display text-slate-800 dark:text-slate-100">
              {group ? "แก้ไขข้อมูลกลุ่มออมทรัพย์" : "เพิ่มกลุ่มออมทรัพย์เพื่อการผลิตใหม่"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 rounded-xl text-xs">
              {error}
            </div>
          )}

          <div className="space-y-3">
            {/* Name */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">ชื่อกลุ่มออมทรัพย์</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ชื่อกลุ่มออมทรัพย์เพื่อการผลิตบ้าน..."
                className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Location row 1 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">อำเภอ</label>
                <div className="relative">
                  <MapPin className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="ปาย"
                    className="w-full pl-8 pr-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">ตำบล</label>
                <input
                  type="text"
                  required
                  value={subdistrict}
                  onChange={(e) => setSubdistrict(e.target.value)}
                  placeholder="ทุ่งยาว"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Location row 2 */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">หมู่ที่</label>
                <input
                  type="text"
                  value={moo}
                  onChange={(e) => setMoo(e.target.value)}
                  placeholder="2"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs focus:outline-none"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">จังหวัด</label>
                <input
                  type="text"
                  disabled
                  value={province}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-500 text-xs cursor-not-allowed"
                />
              </div>
            </div>

            {/* Established & Potential & Status */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">ปีจัดตั้ง (พ.ศ.)</label>
                <input
                  type="number"
                  min="2500"
                  max="2600"
                  value={yearEstablished}
                  onChange={(e) => setYearEstablished(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">ศักยภาพกลุ่ม</label>
                <div className="relative">
                  <Award className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={potentialLevel}
                    onChange={(e) => setPotentialLevel(e.target.value)}
                    className="w-full pl-8 pr-2 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs focus:outline-none"
                  >
                    <option value="ระดับ1">ระดับ 1</option>
                    <option value="ระดับ2">ระดับ 2</option>
                    <option value="ระดับ3">ระดับ 3</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">สถานะ</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-2 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-xs focus:outline-none"
                >
                  <option value="ดำเนินการปกติ">ดำเนินการปกติ</option>
                  <option value="กลุ่มจัดตั้งใหม่">กลุ่มจัดตั้งใหม่</option>
                  <option value="ยกเลิกกลุ่ม">ยกเลิกกลุ่ม</option>
                </select>
              </div>
            </div>
          </div>

          {/* Buttons footer */}
          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 text-xs font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
            >
              {loading ? (
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <CheckCircle className="w-3.5 h-3.5" />
              )}
              <span>{loading ? "กำลังบันทึก..." : "บันทึกข้อมูล"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
