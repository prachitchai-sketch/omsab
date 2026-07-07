export interface SavingsGroup {
  id?: string;
  province: string;
  district: string;
  subdistrict: string;
  moo: string;
  name: string;
  status: "ดำเนินการปกติ" | "ยกเลิกกลุ่ม" | "กลุ่มจัดตั้งใหม่" | string;
  yearEstablished: number;
  potentialLevel: "ระดับ1" | "ระดับ2" | "ระดับ3" | string;
}

export const INITIAL_SAVINGS_GROUPS: SavingsGroup[] = [
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "ทุ่งยาว",
    "moo": "2",
    "name": "บ้านทุ่งยาวเหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2549,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "ทุ่งยาว",
    "moo": "5",
    "name": "บ้านแพมกลาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2544,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "ทุ่งยาว",
    "moo": "6",
    "name": "บ้านแพมบก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2549,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "ทุ่งยาว",
    "moo": "9",
    "name": "บ้านตีนธาตุ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2541,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "โป่งสา",
    "moo": "3",
    "name": "บ้านห้วยเดื่อ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2554,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เมืองแปง",
    "moo": "4",
    "name": "บ้านสบสา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2529,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่นาเติง",
    "moo": "3",
    "name": "บ้านป่ายาง(บริวารบ้านม่วงสร้อย)",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2560,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่นาเติง",
    "moo": "8",
    "name": "บ้านแม่นะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2544,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่ฮี้",
    "moo": "1",
    "name": "บ้านแม่เย็น",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2561,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่ฮี้",
    "moo": "3",
    "name": "บ้านท่าปาย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่ฮี้",
    "moo": "4",
    "name": "บ้านแม่ปิง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2527,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่ฮี้",
    "moo": "5",
    "name": "บ้านแม่ฮี้",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่ฮี้",
    "moo": "6",
    "name": "บ้านห้วยแก้ว",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2531,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เวียงเหนือ",
    "moo": "8",
    "name": "บ้านศรีดอนชัย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2549,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "ทุ่งยาว",
    "moo": "9",
    "name": "บ้านทุ่งโป่ง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "โป่งสา",
    "moo": "2",
    "name": "บ้านห้วยไร่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เมืองแปง",
    "moo": "1",
    "name": "บ้านเมืองแปง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่ฮี้",
    "moo": "2",
    "name": "บ้านทรายขาว",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "ทุ่งยาว",
    "moo": "4",
    "name": "บ้านสบแพม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "ทุ่งยาว",
    "moo": "11",
    "name": "บ้านกุงแกง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "โป่งสา",
    "moo": "4",
    "name": "บ้านแม่เหมืองหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "โป่งสา",
    "moo": "6",
    "name": "บ้านโป่งทาก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "โป่งสา",
    "moo": "7",
    "name": "บ้านปางตอง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เมืองแปง",
    "moo": "2",
    "name": "บ้านใหม่ดอนตัน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เมืองแปง",
    "moo": "8",
    "name": "บ้านห้วยหมี",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่นาเติง",
    "moo": "2",
    "name": "บ้านแม่นาเติงใน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่นาเติง",
    "moo": "6",
    "name": "บ้านนาจลอง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่นาเติง",
    "moo": "11",
    "name": "บ้านนาจลองใหม่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เวียงใต้",
    "moo": "5",
    "name": "บ้านน้ำฮู",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เวียงเหนือ",
    "moo": "2",
    "name": "บ้านใหม่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เวียงเหนือ",
    "moo": "3",
    "name": "บ้านตาลเจ็ดต้น",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เวียงเหนือ",
    "moo": "4",
    "name": "บ้านเมืองน้อย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เวียงเหนือ",
    "moo": "5",
    "name": "บ้านโฮ่ง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เวียงเหนือ",
    "moo": "9",
    "name": "บ้านกิ่วหน่อ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "เวียงเหนือ",
    "moo": "10",
    "name": "บ้านห้วยเฮี๊ยะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปาย",
    "subdistrict": "แม่นาเติง",
    "moo": "1",
    "name": "แม่นาเติงนอก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ท่าผาปุ้ม",
    "moo": "4",
    "name": "บ้านท่าผาปุ้ม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2535,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ท่าผาปุ้ม",
    "moo": "5",
    "name": "บ้านแม่เตี๋ย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2540,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่โถ",
    "moo": "5",
    "name": "บ้านอุมพาย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2540,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "5",
    "name": "บ้านวังคัน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2543,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "8",
    "name": "บ้านท่าสองแคว",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2543,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "10",
    "name": "บ้านทุ่งรวงทอง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2541,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "14",
    "name": "บ้านห้วยริน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2543,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาหลวง",
    "moo": "1",
    "name": "บ้านแม่ลาหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2543,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาหลวง",
    "moo": "5",
    "name": "บ้านสันติสุข",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2539,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาหลวง",
    "moo": "6",
    "name": "บ้านห้วยไก่ป่า",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2536,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาหลวง",
    "moo": "7",
    "name": "บ้านสันติพัฒนา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2539,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาหลวง",
    "moo": "8",
    "name": "บ้านทุ่งป่าคา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2537,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาหลวง",
    "moo": "9",
    "name": "บ้านสุขใจ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2537,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "สันติคีรี",
    "moo": "1",
    "name": "บ้านแม่ปาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2543,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ท่าผาปุ้ม",
    "moo": "2",
    "name": "บ้านห้วยผึ้ง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "12",
    "name": "บ้านแม่ลางิ้ว",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "สันติคีรี",
    "moo": "7",
    "name": "บ้านหัวลา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ห้วยห้อม",
    "moo": "4",
    "name": "บ้านตุน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ท่าผาปุ้ม",
    "moo": "3",
    "name": "บ้านห้วยหมากหนุน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ท่าผาปุ้ม",
    "moo": "6",
    "name": "บ้านแม่สะกั๊วะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่โถ",
    "moo": "1",
    "name": "บ้านหัวแม่โถ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่โถ",
    "moo": "2",
    "name": "บ้านผาแดงหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่โถ",
    "moo": "3",
    "name": "บ้านแม่โถกลาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่โถ",
    "moo": "4",
    "name": "แม่โถใต้",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่โถ",
    "moo": "8",
    "name": "ห้วยไม้ซาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่นาจาง",
    "moo": "6",
    "name": "บ้านแม่สะแมง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "3",
    "name": "บ้านแม่สะปึ๋งเหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "4",
    "name": "บ้านห้วยตึง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "7",
    "name": "บ้านแม่งะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "11",
    "name": "บ้านแม่ละมอง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาน้อย",
    "moo": "15",
    "name": "บ้านสะปึ๋งกลาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาหลวง",
    "moo": "2",
    "name": "บ้านแม่สุ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาหลวง",
    "moo": "3",
    "name": "บ้านห้วยกองเป๊าะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่ลาหลวง",
    "moo": "4",
    "name": "บ้านห้วยกู่ป๊ะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "สันติคีรี",
    "moo": "2",
    "name": "บ้านแม่แป",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "สันติคีรี",
    "moo": "3",
    "name": "บ้านแม่ฮุ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "สันติคีรี",
    "moo": "4",
    "name": "บ้านห้วยมะกอก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "สันติคีรี",
    "moo": "5",
    "name": "บ้านหัวดอย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "สันติคีรี",
    "moo": "6",
    "name": "บ้านกะริคี",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "สันติคีรี",
    "moo": "8",
    "name": "บ้านหัวตาด",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ห้วยห้อม",
    "moo": "1",
    "name": "บ้านห้วยห้อม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ห้วยห้อม",
    "moo": "2",
    "name": "บ้านห้วยห้า",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ห้วยห้อม",
    "moo": "8",
    "name": "บ้านดงใหม่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ท่าผาปุ้ม",
    "moo": "1",
    "name": "บ้านแม่สะกึ๊ด",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "ท่าผาปุ้ม",
    "moo": "7",
    "name": "บ้านแม่กวาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่โถ",
    "moo": "6",
    "name": "บ้านแม่จอ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่ลาน้อย",
    "subdistrict": "แม่นาจาง",
    "moo": "7",
    "name": "บ้านแม่นาจาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ถ้ำลอด",
    "moo": "1",
    "name": "บ้านถ้ำลอด",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2553,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ถ้ำลอด",
    "moo": "2",
    "name": "บ้านแสนคำลือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ถ้ำลอด",
    "moo": "3",
    "name": "บ้านวนาหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ถ้ำลอด",
    "moo": "5",
    "name": "บ้านเมืองแพม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2560,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ถ้ำลอด",
    "moo": "6",
    "name": "บ้านถ้ำลอด",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ถ้ำลอด",
    "moo": "7",
    "name": "บ้านแอลา",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "นาปู่ป้อม",
    "moo": "1",
    "name": "บ้านนาปู่ป้อม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "นาปู่ป้อม",
    "moo": "4",
    "name": "บ้านน้ำฮูผาเสื่อ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "นาปู่ป้อม",
    "moo": "5",
    "name": "บ้านปุงยาม",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "นาปู่ป้อม",
    "moo": "7",
    "name": "บ้านโท้งสาแล",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "นาปู่ป้อม",
    "moo": "8",
    "name": "บ้านซอแบะ",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "นาปู่ป้อม",
    "moo": "9",
    "name": "บ้านโท้งหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "นาปู่ป้อม",
    "moo": "10",
    "name": "บ้านโท้งกองเต้า",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "นาปู่ป้อม",
    "moo": "11",
    "name": "บ้านป่าโหล",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2560,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ปางมะผ้า",
    "moo": "1",
    "name": "บ้านแม่ละนา",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ปางมะผ้า",
    "moo": "2",
    "name": "บ้านปางคาม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2561,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ปางมะผ้า",
    "moo": "3",
    "name": "บ้านไม้ฮุง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ปางมะผ้า",
    "moo": "4",
    "name": "บ้านจ่าโบ่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ปางมะผ้า",
    "moo": "6",
    "name": "บ้านผาแดง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ปางมะผ้า",
    "moo": "9",
    "name": "บ้านลุกข้าวหลาม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ปางมะผ้า",
    "moo": "10",
    "name": "บ้านผาเผือก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "ปางมะผ้า",
    "moo": "11",
    "name": "บ้านบ่อไคร้",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "สบป่อง",
    "moo": "1",
    "name": "บ้านสบป่อง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "สบป่อง",
    "moo": "2",
    "name": "บ้านน้ำริน",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "สบป่อง",
    "moo": "3",
    "name": "บ้านไร่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2552,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "สบป่อง",
    "moo": "4",
    "name": "บ้านหนองผาจ้ำ",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "สบป่อง",
    "moo": "6",
    "name": "บ้านกึดสามสิบ",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "สบป่อง",
    "moo": "7",
    "name": "บ้านหนองตอง",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ปางมะผ้า",
    "subdistrict": "สบป่อง",
    "moo": "8",
    "name": "บ้านแม่หมูลีซอ",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยผา",
    "moo": "2",
    "name": "บ้านแม่สุยะ (น้ำกัด)",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2544,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยผา",
    "moo": "3",
    "name": "บ้านห้วยผึ้ง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยผา",
    "moo": "6",
    "name": "บ้านแม่สุยะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยผา",
    "moo": "7",
    "name": "บ้านห้วยส้านใหม่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "หมอกจำแป่",
    "moo": "3",
    "name": "บ้านห้วยขาน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "หมอกจำแป่",
    "moo": "4",
    "name": "บ้านนาป่าแปก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "หมอกจำแป่",
    "moo": "7",
    "name": "บ้านห้วยโป่่งอ่อน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "หมอกจำแป่",
    "moo": "8",
    "name": "บ้านทบศอก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ปางหมู",
    "moo": "4",
    "name": "บ้านในสอย",
    "status": "กลุ่มจัดตั้งใหม่",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ปางหมู",
    "moo": "5",
    "name": "บ้านใหม่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ปางหมู",
    "moo": "7",
    "name": "บ้านสบสอย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ปางหมู",
    "moo": "11",
    "name": "บ้านขุนกลาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ปางหมู",
    "moo": "13",
    "name": "บ้านดอยแสง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ผาบ่อง",
    "moo": "1",
    "name": "บ้านผาบ่อง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2562,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ผาบ่อง",
    "moo": "2",
    "name": "บ้านป่าปุ๊",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ผาบ่อง",
    "moo": "4",
    "name": "บ้านแม่สะกึด",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ผาบ่อง",
    "moo": "6",
    "name": "บ้านห้วยโป่งกาน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ผาบ่อง",
    "moo": "7",
    "name": "บ้านห้วยแก้ว",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ผาบ่อง",
    "moo": "9",
    "name": "บ้านน้ำส่อม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ผาบ่อง",
    "moo": "11",
    "name": "บ้านม่อนตะแลง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยโป่ง",
    "moo": "2",
    "name": "แก่นฟ้า",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2555,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยโป่ง",
    "moo": "3",
    "name": "บ้านป่าลาน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2530,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยโป่ง",
    "moo": "4",
    "name": "บ้านห้วยหมากลาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยโป่ง",
    "moo": "5",
    "name": "บ้านไม้ฮุง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2532,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยโป่ง",
    "moo": "6",
    "name": "บ้านไม้ซางหนาม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยโป่ง",
    "moo": "7",
    "name": "บ้านกลาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยโป่ง",
    "moo": "15",
    "name": "บ้านทุ่งมะขามป้อม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยปูลิง",
    "moo": "1",
    "name": "บ้านห้วยปูลิง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยปูลิง",
    "moo": "3",
    "name": "บ้านหนองขาวกลาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยปูลิง",
    "moo": "6",
    "name": "บ้านห้วยปมฝาด",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยปูลิง",
    "moo": "9",
    "name": "บ้านห้วยไม้ดำ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2549,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "เมืองแม่ฮ่องสอน",
    "subdistrict": "ห้วยปูลิง",
    "moo": "10",
    "name": "บ้านห้วยปูเลย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "1",
    "name": "บ้านท่าข้าม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2541,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "2",
    "name": "บ้านสบหาร",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2542,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "5",
    "name": "บ้านแม่ต้อบใต้",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2542,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "8",
    "name": "บ้านท่าข้ามเหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2545,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "9",
    "name": "บ้านพะมอลอ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2543,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "12",
    "name": "บ้านโป่ง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2549,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่คง",
    "moo": "8",
    "name": "บ้านแม่สะลาบ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่ยวม",
    "moo": "2",
    "name": "บ้านห้วยวอก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2539,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่ยวม",
    "moo": "4",
    "name": "บ้านห้วยสิงห์เหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2539,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่ยวม",
    "moo": "6",
    "name": "บ้านห้วยโผ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2538,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่ยวม",
    "moo": "11",
    "name": "บ้านห้วยบง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2541,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่สะเรียง",
    "moo": "7",
    "name": "บ้านหนองผักหนาม (ใต้)",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2533,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่สะเรียง",
    "moo": "7",
    "name": "บ้านหนองผักหนาม (เหนือ)",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2546,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "4",
    "name": "บ้านแม่หาร",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2522,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "10",
    "name": "บ้านขุนแม่ต้อบ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "ป่าแป๋",
    "moo": "10",
    "name": "บ้านห้วยงู",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "2",
    "name": "บ้านแม่ลิดหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "7",
    "name": "บ้านแม่่ต๊อบเหนือ",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "บ้านกาศ",
    "moo": "11",
    "name": "บ้านป่าหมาก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "ป่าแป๋",
    "moo": "2",
    "name": "บ้านแม่อุมลองน้อย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "ป่าแป๋",
    "moo": "3",
    "name": "บ้านป่าแป๋",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "ป่าแป๋",
    "moo": "6",
    "name": "บ้านแม่ละ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "ป่าแป๋",
    "moo": "7",
    "name": "บ้านฮากไม้ใต้",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่คง",
    "moo": "2",
    "name": "บ้านห้วยห้อม",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่คง",
    "moo": "3",
    "name": "บ้านห้วยกองแป",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่ยวม",
    "moo": "3",
    "name": "บ้านทุ่งแพม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่ยวม",
    "moo": "5",
    "name": "บ้านห้วยทราย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่ยวม",
    "moo": "7",
    "name": "บ้านท่าตาฝั่ง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่ยวม",
    "moo": "10",
    "name": "บ้านแม่กองคา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่สะเรียง",
    "moo": "4",
    "name": "บ้านทุ่งพร้าว",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่สะเรียง",
    "moo": "5",
    "name": "บ้านไร่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่สะเรียง",
    "moo": "8",
    "name": "บ้านป่ากล้วย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "1",
    "name": "บ้านแม่ริดน้อย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "4",
    "name": "บ้านแม่เหาะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "5",
    "name": "บ้านแม่จ้าง",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "6",
    "name": "บ้านดงกู่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "7",
    "name": "บ้านดงหลวง",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "10",
    "name": "บ้านแม่เหาะใต้",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "12",
    "name": "บ้านแม่สวรรค์น้อย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "เสาหิน",
    "moo": "5",
    "name": "บ้านโพซอ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "เสาหิน",
    "moo": "6",
    "name": "บ้านสล่าเชียงตอง",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่สะเรียง",
    "moo": "6",
    "name": "บ้านดงสงัด",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "ป่าแป๋",
    "moo": "5",
    "name": "บ้านห้วยเดื่อ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "11",
    "name": "บ้านขุนวงเหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่เหาะ",
    "moo": "3",
    "name": "บ้านแม่สวรรค์หลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "ป่าแป๋",
    "moo": "9",
    "name": "บ้านแม่ปุ๋น",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่คง",
    "moo": "6",
    "name": "บ้านกองสุม",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "เสาหิน",
    "moo": "2",
    "name": "บ้านแม่เหลอ",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "แม่สะเรียง",
    "subdistrict": "แม่ยวม",
    "moo": "4",
    "name": "บ้านห้วยสิงห์ใต้",
    "status": "กลุ่มจัดตั้งใหม่",
    "yearEstablished": 2552,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "ขุนยวม",
    "moo": "3",
    "name": "บ้านแม่สุริน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2561,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "เมืองปอน",
    "moo": "3",
    "name": "บ้านหางปอน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "เมืองปอน",
    "moo": "4",
    "name": "บ้านป่าฝาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "เมืองปอน",
    "moo": "9",
    "name": "บ้านหนองแห้ง",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2560,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่กิ๊",
    "moo": "5",
    "name": "บ้านเปียงหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่เงา",
    "moo": "1",
    "name": "บ้านต่อแพ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่เงา",
    "moo": "4",
    "name": "บ้านห้วยต้นนุ่น",
    "status": "ยกเลิกกลุ่ม",
    "yearEstablished": 2546,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่เงา",
    "moo": "7",
    "name": "บ้านนาหัวแหลม",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2562,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่เงา",
    "moo": "8",
    "name": "บ้านหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2549,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่ยวมน้อย",
    "moo": "6",
    "name": "บ้านแม่หาด",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "เมืองปอน",
    "moo": "5",
    "name": "บ้านแม่ซอ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่ยวมน้อย",
    "moo": "1",
    "name": "บ้านหัวปอน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่อูคอ",
    "moo": "2",
    "name": "บ้านหัวแม่สุริน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "ขุนยวม",
    "moo": "4",
    "name": "บ้านแม่สะเป่่ใต้",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "ขุนยวม",
    "moo": "5",
    "name": "บ้านห้วยฟาน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "ขุนยวม",
    "moo": "6",
    "name": "บ้านแม่สะเป่เหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "เมืองปอน",
    "moo": "6",
    "name": "บ้านแม่ลาก๊ะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "เมืองปอน",
    "moo": "8",
    "name": "บ้านมะหินหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่กิ๊",
    "moo": "1",
    "name": "บ้านแม่กิ๊",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่กิ๊",
    "moo": "4",
    "name": "บ้านห้วยโปงเลา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่เงา",
    "moo": "2",
    "name": "บ้านหัวเงา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่เงา",
    "moo": "3",
    "name": "บ้านประตูเมือง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่เงา",
    "moo": "5",
    "name": "บ้านห้วยนา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่เงา",
    "moo": "6",
    "name": "บ้านสวนอ้อย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่ยวมน้อย",
    "moo": "5",
    "name": "บ้านแม่แจ๊ะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่อูคอ",
    "moo": "1",
    "name": "บ้านคำสุข",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่อูคอ",
    "moo": "4",
    "name": "บ้านใหม่พัฒนา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "ขุนยวม",
    "subdistrict": "แม่อูคอ",
    "moo": "5",
    "name": "บ้านแม่อูคอหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2567,
    "potentialLevel": "ระดับ2"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "กองก๋อย",
    "moo": "1",
    "name": "บ้านกองก๋อย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2542,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "กองก๋อย",
    "moo": "3",
    "name": "บ้านแม่แพหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "ป่าโปง",
    "moo": "1",
    "name": "บ้านป่าโป่ง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2548,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่คะตวน",
    "moo": "1",
    "name": "บ้านผาผ่า",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2555,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่คะตวน",
    "moo": "5",
    "name": "บ้านคอนผึ้ง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่คะตวน",
    "moo": "7",
    "name": "บ้านแพะหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2538,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่สวด",
    "moo": "7",
    "name": "บ้านแม่หาด",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2552,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "1",
    "name": "บ้านเลโค๊ะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2550,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "2",
    "name": "บ้านแม่คะตวน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2541,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "10",
    "name": "บ้านห้วยทีชะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2552,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่สามแลบ",
    "moo": "7",
    "name": "บ้านแม่ลามาน้อย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "5",
    "name": "บ้านแม่ทะลุ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2565,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "กองก๋อย",
    "moo": "2",
    "name": "บ้านผาเยอร์",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "กองก๋อย",
    "moo": "4",
    "name": "บ้านห้วยเกี๋ยง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "กองก๋อย",
    "moo": "5",
    "name": "บ้านแม่แพน้อย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "กองก๋อย",
    "moo": "7",
    "name": "บ้านท่าฝาย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ3"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "ป่าโปง",
    "moo": "2",
    "name": "บ้านแม่กองแปเหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "ป่าโปง",
    "moo": "3",
    "name": "บ้านต้นงิ้วเหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "ป่าโปง",
    "moo": "4",
    "name": "บ้านห้วยหมูเหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "ป่าโปง",
    "moo": "6",
    "name": "บ้านแม่ลายจอลา",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "ป่าโปง",
    "moo": "7",
    "name": "บ้านห้วยกุ้ง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่คะตวน",
    "moo": "2",
    "name": "บ้านไหม้",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่คะตวน",
    "moo": "3",
    "name": "บ้านแม่เกาะ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่คะตวน",
    "moo": "6",
    "name": "บ้านแม่ออกกลาง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่สวด",
    "moo": "1",
    "name": "บ้านแม่สวด",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่สวด",
    "moo": "4",
    "name": "บ้านแม่หลุยหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่สวด",
    "moo": "5",
    "name": "บ้านอุมโละเหนือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่สวด",
    "moo": "8",
    "name": "บ้านแม่สวดใหม่",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "แม่สวด",
    "moo": "9",
    "name": "บ้านนาดอย",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "3",
    "name": "บ้านขุนแม่คะตวน",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "4",
    "name": "บ้านห้วยกองมูล",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "6",
    "name": "บ้านซื่อมื่อ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "7",
    "name": "บ้านแม่ลามาหลวง",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "8",
    "name": "บ้านทียาเพอ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "11",
    "name": "บ้านทีฮือลือ",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "กองก๋อย",
    "moo": "6",
    "name": "บ้านห้วยวอก",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  },
  {
    "province": "แม่ฮ่องสอน",
    "district": "สบเมย",
    "subdistrict": "สบเมย",
    "moo": "9",
    "name": "บ้านน้ำออกฮู",
    "status": "ดำเนินการปกติ",
    "yearEstablished": 2566,
    "potentialLevel": "ระดับ1"
  }
];
