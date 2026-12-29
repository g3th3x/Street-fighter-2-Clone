import { SCREEN_HEIGHT, SCREEN_WIDTH } from "../../constants/game.js";

export class FpsCounter {
  constructor() {
    this.fps = 0;
  }

  update(time) {
    // Пропускаем первый кадр и зависания (>1 c между кадрами)
    if (time.secondPassed <= 0 || time.secondPassed > 1) return;

    const instantFps = 1 / time.secondPassed;
    this.fps = this.fps
      ? Math.trunc(this.fps * 0.9 + instantFps * 0.1)
      : Math.trunc(instantFps);
  }

  draw(ctx) {
    ctx.font = "14px Arial";
    ctx.fillStyle = "#00FF00";
    ctx.textAlign = "right";
    ctx.fillText(`${this.fps}`, SCREEN_WIDTH - 2, SCREEN_HEIGHT - 2);
  }
}
