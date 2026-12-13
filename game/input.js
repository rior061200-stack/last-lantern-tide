// Keyboard and mouse, one shared state the game loop reads. Space and
// mouse hold are the same hand: charge the cast, strike, reel.

export class Input {
  constructor(canvas) {
    this.held = false;
    this.pressed = false;
    this.released = false;
    this.rodAngle = 0;
    this.keys = new Set();
    this.clicks = [];
    this.wheelSteps = 0;

    window.addEventListener('keydown', (event) => {
      if (event.repeat) return;
      this.keys.add(event.key.toLowerCase());
      if (event.key === ' ') {
        this.held = true;
        this.pressed = true;
        event.preventDefault();
      }
      if (event.key === 'Tab') event.preventDefault();
    });
    window.addEventListener('keyup', (event) => {
      this.keys.delete(event.key.toLowerCase());
      if (event.key === ' ') {
        this.held = false;
        this.released = true;
      }
    });

    canvas.addEventListener('pointerdown', (event) => {
      const point = this.toCanvas(canvas, event);
      this.held = true;
      this.pressed = true;
      this.clicks.push(point);
    });
    window.addEventListener('pointerup', () => {
      if (this.held) this.released = true;
      this.held = false;
    });
    canvas.addEventListener('wheel', (event) => {
      this.wheelSteps += event.deltaY > 0 ? 1 : -1;
      event.preventDefault();
    }, { passive: false });
  }

  toCanvas(canvas, event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  key(name) {
    return this.keys.has(name);
  }

  // Called once per frame after the game has read the edges.
  endFrame() {
    this.pressed = false;
    this.released = false;
    this.clicks = [];
    this.wheelSteps = 0;
    let angle = 0;
    if (this.key('arrowleft') || this.key('a')) angle -= 1;
    if (this.key('arrowright') || this.key('d')) angle += 1;
    this.rodAngle += (angle - this.rodAngle) * 0.18;
  }
}

export function hitBox(point, box) {
  return point.x >= box.x && point.x <= box.x + box.w
    && point.y >= box.y && point.y <= box.y + box.h;
}
