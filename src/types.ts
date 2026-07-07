export interface SavingsGroup {
  id: string;
  province: string;
  district: string;
  subdistrict: string;
  moo: string;
  name: string;
  status: "ดำเนินการปกติ" | "ยกเลิกกลุ่ม" | "กลุ่มจัดตั้งใหม่" | string;
  yearEstablished: number;
  potentialLevel: "ระดับ1" | "ระดับ2" | "ระดับ3" | string;
  createdAt?: string;
  updatedAt?: string;
  updatedBy?: string;
  updatedByName?: string;
}

export interface Notification {
  id: string;
  groupId: string;
  groupName: string;
  oldStatus: string;
  newStatus: string;
  timestamp: string;
  userId: string;
  userName: string;
  read?: boolean;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: "Viewer" | "Editor" | "Admin";
  createdAt: string;
  updatedAt: string;
  displayMode: "table" | "grid" | "timeline";
  theme: "light" | "dark";
}

export interface Backup {
  id: string;
  createdAt: string;
  recordCount: number;
  type: "auto" | "manual";
  createdBy: string;
  createdByName: string;
}
