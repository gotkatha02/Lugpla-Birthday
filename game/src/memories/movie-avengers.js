// 18 December 2026: Avengers: Doomsday at the cinema.
import { movieMemory, drawCase, drawHeroes, ON_TABLE, ON_RUG } from './movies/room.js';

export default movieMemory({
  id: 'movie-avengers', date: '2026-12-18', title: 'ดู Avengers: Doomsday ด้วยกัน',
  film: 'doomsday', music: 'heroes', light: '#8fdc78', scary: false,
  table: ['#20302f', '#2a3f3c', '#c9a878', '#b08e60'],
  keepsake(ctx) { drawCase(ctx, 76, 25, 0); },
  ticket: { movie: 'AVENGERS: DOOMSDAY', date: '18/12/2026', time: '19:10', hall: '1', seats: ['AA2', 'AA1'] },
  details: 'วันศุกร์ที่ 18 ธันวาคม 2569 รอบ 19:10 น.\nโรง 1 ที่นั่ง AA1 กับ AA2',
  signText: 'วันนี้ฉาย Avengers: Doomsday รอบ 19:10 น.',
  moment: 'ฮีโร่รวมพลัง! ลุยเลย',
  finale: 'ช่วยโลกสำเร็จ แล้วกลับบ้านด้วยกัน',
  extras: [
    {
      id: 'bucket', label: 'ถังป๊อปคอร์นในตู้โชว์', x: 385, y: 157, w: 38, h: 49, ...ON_TABLE,
      draw(ctx, t) { drawCase(ctx, this.x, this.y, t); },
      inspect: { title: 'ถังป๊อปคอร์นในตู้โชว์', text: 'ถังป๊อปคอร์นลายพิเศษในตู้กระจกหน้าโรง ที่เห็นวันไปดูหนัง' },
    },
    {
      id: 'heroes', label: 'ฟิกเกอร์ฮีโร่', x: 50, y: 192, w: 84, h: 48, ...ON_RUG, collider: { x: 56, y: 212, w: 72, h: 28 }, sortY: 238,
      draw(ctx, t) { drawHeroes(ctx, this.x, this.y, t); },
      inspect: { title: 'ฟิกเกอร์ฮีโร่', text: 'หกคนล้อมไว้หมดแล้ว ตัวร้ายไม่มีทางหนี' },
    },
  ],
});
