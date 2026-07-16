class Food {
  constructor() {
    this.x = 12;
    this.y = 8;
  }

  setPosition(x, y) {
    this.x = x;
    this.y = y;
}

  draw(ctx, cellSize) {
    ctx.fillStyle = "red";

    ctx.fillRect(
      this.x * cellSize,
      this.y * cellSize,
      cellSize,
      cellSize
    );
  }
}

export default Food;