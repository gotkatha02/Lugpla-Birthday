// 20 November 2026: INHERIT at the cinema.
import { movieMemory, drawSnacks, drawPet, ON_TABLE, ON_RUG } from './movies/room.js';

export default movieMemory({
  id: 'movie-inherit', date: '2026-11-20', title: 'ดู INHERIT ด้วยกัน',
  film: 'inherit', music: 'horror', light: '#f0a060', scary: true,
  table: ['#3a3440', '#443d4b', '#dcd5d6', '#c4bbc0'],
  keepsake(ctx) { drawSnacks(ctx, 72, 33, 0.2); },
  ticket: { movie: 'INHERIT', date: '20/11/2026', time: '17:45', hall: '2', seats: ['AA2', 'AA1'] },
  details: 'วันศุกร์ที่ 20 พฤศจิกายน 2569 รอบ 17:45 น.\nโรง 2 ที่นั่ง AA1 กับ AA2',
  signText: 'วันนี้ฉาย INHERIT คุณยายวรนาฏ รอบ 17:45 น.',
  moment: 'ตะขาบยักษ์มาแล้ว! จับมือกันไว้แน่นๆ',
  finale: 'ออกจากบ้านคุณยายมาได้ทั้งคู่',
  extras: [
    {
      id: 'snacks', label: 'ป๊อปคอร์นกับน้ำ', x: 381, y: 167, w: 46, h: 39, ...ON_TABLE,
      draw(ctx, t) { drawSnacks(ctx, this.x, this.y, t); },
      inspect: { title: 'ป๊อปคอร์นกับน้ำ', text: 'ป๊อปคอร์นถังใหญ่กับน้ำแก้วใหญ่ของวันนั้น วางคู่กับตั๋วบนโต๊ะ' },
    },
    {
      id: 'centipede', label: 'น้องตะขาบ', x: 50, y: 200, w: 84, h: 46, ...ON_RUG, collider: { x: 56, y: 214, w: 72, h: 26 }, sortY: 238,
      draw(ctx, t) { drawPet(ctx, this.x, this.y, t); },
      inspect: { title: 'น้องตะขาบ', text: 'ตัวนี้ใจดี ใส่หมวกเดินวนรอบพรมเฉยๆ ไม่กัดใคร' },
    },
  ],
});
