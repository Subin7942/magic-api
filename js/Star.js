class Star {
  x;
  y;
  size;
  color;

  constructor(x, y, size, color) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
  }

  draw() {
    fill(this.color);
    ellipse(this.x, this.y, this.size, this.size);
  }

  update() {
    this.size += random(-1, 0.5);
    this.size = Math.max(this.size, 2);
  }
}
