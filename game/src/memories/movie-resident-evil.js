// 26 September 2026: Resident Evil at the cinema.
import { movieMemory, drawTypewriter, drawHerbs, ON_TABLE, ON_RUG } from './movies/room.js';

export default movieMemory({
  id: 'movie-resident-evil', date: '2026-09-26', title: 'ดู Resident Evil ด้วยกัน',
  film: 'residentEvil', music: 'horror', light: '#8fb0e8', scary: true,
  table: ['#1a2142', '#222b52', '#8a5a44', '#a06c50'],
  keepsake(ctx) { drawHerbs(ctx, 20, 22, 0); drawTypewriter(ctx, 122, 35, 0); },
  ticket: { movie: 'RESIDENT EVIL', date: '26/09/2026', time: '11:00', hall: '1', seats: ['AA8', 'AA7'] },
  details: 'วันเสาร์ที่ 26 กันยายน 2569 รอบ 11:00 น.\nโรง 1 ที่นั่ง AA7 กับ AA8',
  signText: 'วันนี้ฉาย Resident Evil รอบ 11 โมงเช้า',
  moment: 'ซอมบี้วิ่งมาแล้ว! สะดุ้งพร้อมกันเลย',
  finale: 'รอดจากเมืองซอมบี้มาได้ทั้งคู่',
  extras: [
    {
      id: 'typewriter', label: 'เครื่องพิมพ์ดีด', x: 386, y: 170, w: 36, h: 35, ...ON_TABLE,
      draw(ctx, t) { drawTypewriter(ctx, this.x, this.y, t); },
      inspect: { title: 'เครื่องพิมพ์ดีด', text: 'เจอเครื่องพิมพ์ดีดแบบนี้แปลว่าถึงห้องปลอดภัยแล้ว\nบันทึกความทรงจำของวันนี้เรียบร้อย' },
    },
    {
      id: 'herbs', label: 'สมุนไพรสามสี', x: 55, y: 192, w: 74, h: 48, ...ON_RUG, collider: { x: 60, y: 222, w: 64, h: 18 },
      draw(ctx, t) { drawHerbs(ctx, this.x, this.y, t); },
      inspect: { title: 'สมุนไพรสามสี', text: 'เขียว แดง น้ำเงิน ผสมกันแล้วเติมพลังเต็มหลอด' },
    },
  ],
});
