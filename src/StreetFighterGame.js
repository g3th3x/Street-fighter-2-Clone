import {
  registerKeyboardEvents,
  registerGamepadEvents,
  pollGamepads,
} from "./engine/InputHandler.js";
import { getContext } from "./utils/context.js";
import { BattleScene } from "./scenes/BattleScene.js";

export class StreetFighterGame {
  ctx = getContext();

  frameTime = {
    previous: 0,
    secondPassed: 0,
  };

  constructor() {
    this.scene = new BattleScene();
    this.boundFrame = this.frame.bind(this);
  }

  frame(time) {
    window.requestAnimationFrame(this.boundFrame);

    this.frameTime.secondPassed = (time - this.frameTime.previous) / 1000;
    this.frameTime.previous = time;

    pollGamepads();
    this.scene.update(this.frameTime, this.ctx);
    this.scene.draw(this.ctx);
  }

  start() {
    registerKeyboardEvents();
    registerGamepadEvents();
    window.requestAnimationFrame(this.boundFrame);
  }
}
