// 15 November: taking the tulips' picture. The year is a guess.
import { garden } from './trips/garden-place.js';
import { scene } from './trips/tulips.js';

export default {
  id: 'tulips-1115', date: '2026-11-15', title: 'ถ่ายรูปทิวลิป', theme: 'day', music: 'home',
  place: garden('beds'),
  outfit: { me: 'seaMe', partner: 'gardenHer' },
  objects: [
    { id: 'white-bed', label: 'แปลงทิวลิปสีขาว', x: 296, y: 100, w: 100, h: 38, solid: false, sortY: 0, draw() {}, inspect: { scene } },
    { id: 'purple-bed', label: 'แปลงดอกสีม่วง', x: 474, y: 84, w: 100, h: 50, solid: false, sortY: 0, draw() {}, inspect: { title: 'แปลงดอกสีม่วง', text: 'แถวหลังสุดเป็นสีม่วงอมชมพู ตัดกับสีส้มและสีขาวข้างหน้า' } },
    { id: 'planter', label: 'กระถางทิวลิป', x: 532, y: 192, w: 92, h: 56, solid: false, sortY: 0, draw() {}, inspect: { title: 'กระถางทิวลิป', text: 'สีม่วงสลับขาว ดอกตูมกำลังจะบาน' } },
    { id: 'bench', label: 'ม้านั่งในสวน', x: 212, y: 218, w: 66, h: 28, solid: false, sortY: 0, draw() {}, inspect: { title: 'ม้านั่งในสวน', text: 'นั่งพักดูดอกไม้ด้วยกันสักพัก แล้วค่อยเดินต่อ' } },
  ],
};
