// 30 November 2026, 15:36: holding hands by the bed. got chose to keep this day, told only through the hands.
import { place } from './together/ward-place.js';
import { railScene } from './together/rail-scene.js';

const none = () => {}; // drawn by the place itself
export default {
  id: 'holding-on',
  date: '2026-11-30',
  title: 'จับมือกันไว้',
  theme: 'day',
  music: 'musicbox',
  place,
  preload() { place.preload(); },
  drawBack: none,
  drawFront: none,
  objects: [
    { id: 'ward-bed', label: 'มือที่จับกัน', x: 206, y: 100, w: 152, h: 72, solid: false, sortY: 0, draw: none, inspect: { title: 'มือที่จับกัน', text: '30 พฤศจิกายน เวลา 15:36 น.', scene: railScene, sceneLabel: 'จับมือกัน' } },
    { id: 'ward-chair', label: 'เก้าอี้ข้างเตียง', x: 252, y: 168, w: 36, h: 46, solid: false, sortY: 0, draw: none, inspect: { title: 'เก้าอี้ข้างเตียง', text: 'ลากมาให้ใกล้ที่สุด จะได้เอื้อมมือถึงกัน' } },
    { id: 'ward-window', label: 'หน้าต่าง', x: 190, y: 12, w: 128, h: 46, solid: false, sortY: 0, draw: none, inspect: { title: 'หน้าต่าง', text: 'บ่ายวันนั้นแดดอุ่นดี' } },
    { id: 'ward-flowers', label: 'ดอกไม้', x: 162, y: 56, w: 36, h: 66, solid: false, sortY: 0, draw: none, inspect: { title: 'ดอกไม้', text: 'ดอกไม้เล็กๆ วางไว้ให้ห้องสดใส' } },
  ],
};
