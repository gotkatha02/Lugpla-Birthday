// 21 April, in the car at night with the shark. The year is a guess (the photo only shows day and month).
import { carPark } from './trips/car-place.js';
import { car, onBench } from './trips/things.js';
import { scene } from './trips/shark-ride.js';

export default {
  id: 'car-0421', date: '2026-04-21', title: 'ฉลามนอนหลับบนรถ', theme: 'evening', music: 'home',
  place: carPark('night', 'ลานจอดรถตอนกลางคืน'),
  outfit: { me: 'redMe' },
  objects: [
    car('ขึ้นรถ', scene),
    onBench('shark', 6, 'ตุ๊กตาฉลาม', { title: 'ตุ๊กตาฉลาม', text: 'ตัวนุ่ม สีเทาขาว หลับตาพริ้มตลอดเวลา', scene, sceneLabel: 'พาขึ้นรถ' }),
    { id: 'red-car', label: 'รถสีแดงคันข้างๆ', x: 58, y: 138, w: 124, h: 62, solid: false, sortY: 0, draw() {}, inspect: { title: 'รถสีแดงคันข้างๆ', text: 'คันที่เห็นนอกหน้าต่างในรูปคืนนั้น' } },
  ],
};
