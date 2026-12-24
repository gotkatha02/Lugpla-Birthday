// 14 November: the drive out and the glass front of the tulip garden. The year is a guess.
import { garden } from './trips/garden-place.js';
import { morning } from './trips/drive.js';
import { parked, shade } from './trips/things.js';

export default {
  id: 'tulips-1114', date: '2026-11-14', title: 'ขับรถไปดูทิวลิป', theme: 'day', music: 'home',
  place: garden('door'),
  outfit: { me: 'seaMe', partner: 'gardenHer' },
  objects: [
    {
      id: 'drive', label: 'รถของเรา', x: 6, y: 200, w: 124, h: 60, solid: true, collider: { x: 8, y: 240, w: 120, h: 18 },
      draw(g) { shade(g, 10, 257, 118); g.drawImage(parked(), 6, 200); },
      inspect: { scene: morning },
    },
    { id: 'glass', label: 'เงาในกระจก', x: 128, y: 72, w: 44, h: 58, solid: false, sortY: 0,
      draw(g, t) { // the two of them reflected, faintly
        g.save(); g.globalAlpha = 0.34; for (const [x, c, d] of [[141, '#f3cfca', '#2c2027'], [156, '#fffaf0', '#1f1823']]) { const b = Math.sin(t * 1.5 + x) > 0.5 ? 1 : 0; g.fillStyle = d; g.fillRect(x, 88 + b, 9, 9); g.fillStyle = '#f2c39b'; g.fillRect(x + 2, 91 + b, 5, 5); g.fillStyle = c; g.fillRect(x - 1, 97 + b, 11, 14); g.fillStyle = '#eff1ec'; g.fillRect(x, 111, 4, 15); g.fillRect(x + 5, 111, 4, 15); } g.restore();
      },
      inspect: { title: 'เงาในกระจก', text: 'ถ่ายผ่านประตูกระจก เห็นเงาเราสองคนซ้อนอยู่กับแปลงดอกไม้ข้างใน' } },
    { id: 'orange-bed', label: 'แปลงทิวลิปสีส้ม', x: 250, y: 96, w: 110, h: 40, solid: false, sortY: 0, draw() {}, inspect: { title: 'แปลงทิวลิปสีส้ม', text: 'สีส้มสดเป็นแถวยาว เห็นตั้งแต่ยังไม่เปิดประตูเข้าไป' } },
    { id: 'dome', label: 'กระถางทิวลิป', x: 384, y: 172, w: 92, h: 56, solid: false, sortY: 0, draw() {}, inspect: { title: 'กระถางทิวลิป', text: 'ทิวลิปสีขาวกับสีส้มในกระถางใบใหญ่ ใต้หลังคาโดมลายสามเหลี่ยม' } },
  ],
};
