// 13 December, the silly selfie in the car. The year is a guess.
import { carPark } from './trips/car-place.js';
import { car, onBench } from './trips/things.js';
import { scene } from './trips/selfie.js';

export default {
  id: 'car-1213', date: '2026-12-13', title: 'เซลฟี่หน้าตลกในรถ', theme: 'day', music: 'home',
  place: carPark('day', 'ลานจอดรถใต้ต้นไม้'),
  outfit: { me: 'blueMe', partner: 'pinkHer' },
  objects: [
    car('ขึ้นรถไปเซลฟี่', scene),
    onBench('cup', 24, 'แก้วสีชมพู', { title: 'แก้วสีชมพู', text: 'เครื่องดื่มแก้วใหญ่ที่ถือติดมือมาในรูป แบ่งกันคนละอึก' }),
    { id: 'tree', label: 'ต้นไม้ร่มๆ', x: 334, y: 44, w: 66, h: 92, solid: false, sortY: 0, draw() {}, inspect: { title: 'ต้นไม้ร่มๆ', text: 'จอดรถใต้ต้นไม้ แดดไม่ส่อง ถ่ายรูปได้สบาย' } },
  ],
};
