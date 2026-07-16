// src/game/Snake.js

class Snake {
  constructor() {
    this.body = [
      { x: 5, y: 10 },
      { x: 4, y: 10 },
      { x: 3, y: 10 },
    ];
    this.direction = "RIGHT";
    this.shouldGrow = false;
  }

  grow() {
    this.shouldGrow = true;
}

  move() {
  const head = this.body[0];

  let newHead;

  switch (this.direction) {
    case "RIGHT":
      newHead = { x: head.x + 1, y: head.y };
      break;

    case "LEFT":
      newHead = { x: head.x - 1, y: head.y };
      break;

    case "UP":
      newHead = { x: head.x, y: head.y - 1 };
      break;

    case "DOWN":
      newHead = { x: head.x, y: head.y + 1 };
      break;

    default:
      return;
  }

  this.body.unshift(newHead);
 if (this.shouldGrow) {
    this.shouldGrow = false;
} else {
    this.body.pop();
}
  
}



changeDirection(newDirection) {
  const oppositeDirections = {
    UP: "DOWN",
    DOWN: "UP",
    LEFT: "RIGHT",
    RIGHT: "LEFT",
  };

  if (oppositeDirections[this.direction] === newDirection) {
    return;
  }

  this.direction = newDirection;
}

  draw(ctx, cellSize) {
    ctx.fillStyle = "limegreen";

    this.body.forEach((segment) => {
      ctx.fillRect(
        segment.x * cellSize,
        segment.y * cellSize,
        cellSize,
        cellSize
      );
    });
  }
}

export default Snake;