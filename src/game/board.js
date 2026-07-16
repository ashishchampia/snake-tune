// src/game/Board.js

class Board {
  constructor(rows = 20, cols = 20, cellSize = 25) {
    this.rows = rows;
    this.cols = cols;
    this.cellSize = cellSize;

    this.width = this.cols * this.cellSize;
    this.height = this.rows * this.cellSize;
  }

  draw(ctx) {
    ctx.strokeStyle = "#666";
    ctx.lineWidth = 1;

    // Vertical lines
    for (let col = 0; col <= this.cols; col++) {
      ctx.beginPath();
      ctx.moveTo(col * this.cellSize, 0);
      ctx.lineTo(col * this.cellSize, this.height);
      ctx.stroke();
    }

    // Horizontal lines
    for (let row = 0; row <= this.rows; row++) {
      ctx.beginPath();
      ctx.moveTo(0, row * this.cellSize);
      ctx.lineTo(this.width, row * this.cellSize);
      ctx.stroke();
    }
  }
}

export default Board;