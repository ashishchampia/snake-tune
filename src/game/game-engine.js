import Board from "./board";
import Snake from "./snake";
import Food from "./food";

class GameEngine {
    constructor(ctx, gameMode, onScoreChange) {
        this.ctx = ctx;
        this.mode = gameMode;
        this.onScoreChange = onScoreChange;

        this.board = new Board();
        this.snake = new Snake();
        this.food = new Food();

        this.obstacles = [];

        this.gameLoop = null;
        this.isGameOver = false;
        this.score = 0;
       this.onGameOver = null;
 
       this.spawnObstacles();
    }

    render() {
        this.ctx.clearRect(0, 0, this.board.width, this.board.height);

        this.board.draw(this.ctx);
        this.food.draw(this.ctx, this.board.cellSize);

        this.ctx.fillStyle = "gray";
        this.obstacles.forEach((obstacle) => {
            this.ctx.fillRect(
                obstacle.x * this.board.cellSize,
                obstacle.y * this.board.cellSize,
                this.board.cellSize,
                this.board.cellSize
            );
        });

        this.snake.draw(this.ctx, this.board.cellSize);
    }

    update() {
        this.snake.move();

        if (this.mode.wrapAround) {
            this.applyWrapAround();
        }

        if (this.checkWallCollision()) {
            this.gameOver();
            return;
        }

        if (this.checkObstacleCollision()) {
            this.gameOver();
            return;
        }

        if (this.mode.selfCollisionEnabled && this.checkSelfCollision()) {
            this.gameOver();
            return;
        }

        const head = this.snake.body[0];

        if (
            head.x === this.food.x &&
            head.y === this.food.y
        ) {

            this.snake.grow();

            this.score++;

            if (this.onScoreChange) {
                this.onScoreChange(this.score);
            }

            this.spawnFood();
        }
    }

    start() {
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
        }

        this.render();

        this.gameLoop = setInterval(() => {
            this.update();
            this.render();
        }, this.mode.speed);
    }

    stop() {
        clearInterval(this.gameLoop);
    }

    spawnFood() {
        let randomX;
        let randomY;
        let isOnSnake;

        let isOnObstacle;

        do {
            randomX = Math.floor(Math.random() * this.board.cols);
            randomY = Math.floor(Math.random() * this.board.rows);

            isOnSnake = this.snake.body.some(segment => {
                return (
                    segment.x === randomX &&
                    segment.y === randomY
                );
            });

            isOnObstacle = this.obstacles.some(obstacle => {
                return (
                    obstacle.x === randomX &&
                    obstacle.y === randomY
                );
            });

        } while (isOnSnake || isOnObstacle);

        this.food.setPosition(randomX, randomY);
    }

    changeDirection(direction) {
        this.snake.changeDirection(direction);
    }

    checkWallCollision() {
        const head = this.snake.body[0];

        return (
            head.x < 0 ||
            head.x >= this.board.cols ||
            head.y < 0 ||
            head.y >= this.board.rows
        );
    }

    applyWrapAround() {
        const head = this.snake.body[0];

        if (head.x < 0) {
            head.x = this.board.cols - 1;
        } else if (head.x >= this.board.cols) {
            head.x = 0;
        }

        if (head.y < 0) {
            head.y = this.board.rows - 1;
        } else if (head.y >= this.board.rows) {
            head.y = 0;
        }
    }

    checkSelfCollision() {
        const head = this.snake.body[0];

        return this.snake.body
            .slice(1)
            .some(segment => {
                return (
                    segment.x === head.x &&
                    segment.y === head.y
                );
            });
    }

    checkObstacleCollision() {
        const head = this.snake.body[0];

        return this.obstacles.some(obstacle => {
            return (
                obstacle.x === head.x &&
                obstacle.y === head.y
            );
        });
    }

    spawnObstacles() {
        const obstacleCount = Math.max(0, this.mode.obstacleCount || 0);
        this.obstacles = [];

        while (this.obstacles.length < obstacleCount) {
            const randomX = Math.floor(Math.random() * this.board.cols);
            const randomY = Math.floor(Math.random() * this.board.rows);

            const isOnSnake = this.snake.body.some(segment => {
                return (
                    segment.x === randomX &&
                    segment.y === randomY
                );
            });

            const isOnFood = this.food.x === randomX && this.food.y === randomY;

            const isOnObstacle = this.obstacles.some(obstacle => {
                return (
                    obstacle.x === randomX &&
                    obstacle.y === randomY
                );
            });

            if (!isOnSnake && !isOnFood && !isOnObstacle) {
                this.obstacles.push({ x: randomX, y: randomY });
            }
        }
    }

    gameOver() {
        if (this.isGameOver) {
            return;
        }
 
        this.isGameOver = true;
 
        this.stop();
 
        if (typeof this.onGameOver === "function") {
            this.onGameOver({ score: this.score });
        }
    }

    restart() {
        this.stop();

        this.snake = new Snake();
        this.food = new Food();

        this.score = 0;

        if (this.onScoreChange) {
            this.onScoreChange(this.score);
        }

        this.isGameOver = false;

        this.spawnObstacles();
        this.spawnFood();

        this.start();
    }

    getScore() {
        return this.score;
    }

}

export default GameEngine;