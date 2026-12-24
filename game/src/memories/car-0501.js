// 1 May, on the highway with Kuromi on the dashboard. The year is a guess.
import { carPark } from './trips/car-place.js';
import { car, onBench } from './trips/things.js';
import { highway } from './trips/drive.js';

export default {
  id: 'car-0501', date: '2026-05-01', title: 'ขับรถทางไกลกับคุโรมิ', theme: 'day', music: 'home',
  place: carPark('road', 'จุดพักรถริมทางหลวง'),
  objects: [
    car('ออกเดินทาง', highway),
    onBench('kuromi', 18, 'ตุ๊กตาคุโรมิ', { title: 'ตุ๊กตาคุโรมิ', text: 'ผู้โดยสารประจำหน้ารถ นั่งดูถนนไปด้วยกันตลอดทาง', scene: highway, sceneLabel: 'ออกเดินทาง' }),
    { id: 'road-sign', label: 'ป้ายบอกทาง', x: 108, y: 28, w: 88, h: 84, solid: false, sortY: 0, draw() {}, inspect: { title: 'ป้ายบอกทาง', text: 'ทางนี้ไปชลบุรี / กรุงเทพฯ' } },
  ],
};
