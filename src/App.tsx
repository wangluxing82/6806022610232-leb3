// App: component แม่ เก็บข้อมูลและส่งลงไปให้ลูก
//
// CP1 หน้าจอนิ่ง (ยังไม่มี state)
//   - const items = loadItems();
//   - ใส่ <EquipmentList items={items} />
//   - แสดงบรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" นับที่ว่างด้วย listAvailable(items)
//
// CP2 ยืม คืน ลบ
//   - เปลี่ยน items เป็น useState<Equipment[]>(loadItems)
//   - เขียน handleBorrow, handleReturn, handleRemove
//     แต่ละตัว: เรียกกฎจาก borrowRules.ts ได้ array ใหม่ → setItems → saveItems
//   - ส่งฟังก์ชันลงไปทาง props: onBorrow, onReturn, onRemove
//
// CP3 ฟอร์มและข้อความ error
//   - เพิ่ม state message แล้วแสดงด้วย <p role="alert"> เมื่อมีข้อความ
//   - เขียน handleAdd ส่งให้ <AddForm> คืน true เมื่อเพิ่มสำเร็จ
//   - ครอบด้วย try/catch คำนวณค่าใหม่ให้เสร็จก่อน แล้วค่อย set
//
// CP4 ชื่อแท็บ และซ่อนฟอร์ม
//   1. useEffect ตั้ง document.title เป็น "ว่าง 2 ชิ้น" ตามจำนวนที่ว่าง
//   2. เพิ่ม state open (เริ่มที่ true) กับปุ่ม "ซ่อนฟอร์ม" / "เปิดฟอร์ม"
//      แล้วแสดงฟอร์มด้วย {open && <AddForm ... />}
//   3. หลังเรียนช่วง F: ย้าย useEffect จากข้อ 1 ไปไว้ที่ src/hooks/useDocumentTitle.ts
// ผู้ยืมของแอปนี้ ลบ // ข้างหน้าเมื่อเริ่ม CP2
// const USER_ID = "ก้อง";
//CP1
//import { EquipmentList } from "./components/EquipmentList";
//import { loadItems } from "./data/store";
//import { listAvailable } from "./domain/borrowRules";
//export function App() {
  //const items = loadItems();
  //const availableCount = listAvailable(items).length;

  //return (
    //<div>
      //<p>
        //มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}
      //</p>
      //<EquipmentList items={items} />
    //</div>
  //);
//}
//export default App;

import { EquipmentList } from "./components/EquipmentList";
import { useState } from "react";
import { loadItems, saveItems } from "./data/store";
import { borrowItem, removeItem, returnItem, listAvailable, addItem } from "./domain/borrowRules";
import type { Equipment } from "./types";
import { AddForm } from "./components/AddForm";
import { useDocumentTitle } from "./hooks/useDocumentTitle";


const USER_ID = "ก้อง";




// ผู้ยืมของแอปนี้ ลบ // ข้างหน้าเมื่อเริ่ม CP2
// const USER_ID = "ก้อง";




export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);
  const available = listAvailable(items);





  useDocumentTitle(`ว่าง ${available.length} ชิ้น`);




  function handleBorrow(id: number) {
    try {
      const next = borrowItem(items, id, USER_ID);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "เกิดข้อผิดพลาด"
      );
    }
  }




  function handleReturn(id: number) {
    try {
      const next = returnItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "เกิดข้อผิดพลาด"
      );
    }
  }




  function handleRemove(id: number) {
    const next = removeItem(items, id);
    setItems(next);
    saveItems(next);
  };




  function handleAdd(name: string): boolean {
    try {
      const next = addItem(items, name);
      setItems(next);
      saveItems(next);
      setMessage("");
      return true;
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "เกิดข้อผิดพลาด"
      );
      return false;
    }
  }




  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <button onClick={() => setOpen(!open)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>




      {open && <AddForm onAdd={handleAdd} />}
      {message && <p role="alert">{message}</p>}
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {available.length}
      </p>




      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}
