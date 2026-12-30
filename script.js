
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const overlay = document.getElementById("overlay");
const message = document.getElementById("message");
const description = document.getElementById("description");
const startBtn = document.getElementById("startBtn");

let player;
let enemies;
let score = 0;
let speed = 4;
let roadOffset = 0;
let gameRunning = false;
let animationId;
let spawnTimer = 0;

const keys = {
    left: false,
    right: false
};

function resetGame() {
    player = {
        x: 180,
        y: 490,
        width: 40,
        height: 70,
        speed: 6
    };

    enemies = [];
    score = 0;
    speed = 4;
    roadOffset = 0;
    spawnTimer = 0;

    scoreText.textContent = score;
}

function drawRoad() {
    // Grass
    ctx.fillStyle = "#17652d";
    ctx.fillRect(0, 0, 400, 600);

    // Road
    ctx.fillStyle = "#343434";
    ctx.fillRect(50, 0, 300, 600);

    // Road edges
    ctx.fillStyle = "white";
    ctx.fillRect(55, 0, 5, 600);
    ctx.fillRect(340, 0, 5, 600);

    // Moving lane markings
    ctx.fillStyle = "#ffffff";

    for (let y = -60; y < 650; y += 120) {
        let position = (y + roadOffset) % 720;

        ctx.fillRect(147, position, 7, 55);
        ctx.fillRect(247, position, 7, 55);
    }
}

function drawCar(car, color) {
    ctx.fillStyle = "#111";

    // Wheels
    ctx.fillRect(car.x - 5, car.y + 12, 8, 20);
    ctx.fillRect(car.x + car.width - 3, car.y + 12, 8, 20);
    ctx.fillRect(car.x - 5, car.y + 43, 8, 20);
    ctx.fillRect(car.x + car.width - 3, car.y + 43, 8, 20);

    // Body
    ctx.fillStyle = color;
    ctx.fillRect(car.x, car.y, car.width, car.height);

    // Windows
    ctx.fillStyle = "#8deaff";
    ctx.fillRect(car.x + 7, car.y + 12, 26, 16);
    ctx.fillRect(car.x + 7, car.y + 43, 26, 12);

    // Headlights
    ctx.fillStyle = "#ffff99";
    ctx.fillRect(car.x + 4, car.y + 2, 9, 5);
    ctx.fillRect(car.x + 27, car.y + 2, 9, 5);
}

function spawnEnemy() {
    const lanes = [80, 180, 280];
    const lane = lanes[Math.floor(Math.random() * lanes.length)];

    enemies.push({
        x: lane,
        y: -80,
        width: 40,
        height: 70,
        color: ["#ff3333", "#ff9900", "#cc44ff"][
            Math.floor(Math.random() * 3)
        ]
    });
}

function collision(a, b) {
    const padding = 7;

    return (
        a.x + padding < b.x + b.width - padding &&
        a.x + a.width - padding > b.x + padding &&
        a.y + padding < b.y + b.height - padding &&
        a.y + a.height - padding > b.y + padding
    );
}

function gameOver() {
    gameRunning = false;

    cancelAnimationFrame(animationId);

    message.textContent = "GAME OVER!";
    description.textContent = "Your Score: " + score;
    startBtn.textContent = "PLAY AGAIN";

    overlay.style.display = "flex";
}

function update() {
    if (!gameRunning) return;

    // Player movement
    if (keys.left) {
        player.x -= player.speed;
    }

    if (keys.right) {
        player.x += player.speed;
    }

    // Keep car on road
    player.x = Math.max(65, Math.min(295, player.x));

    // Road movement
    roadOffset += speed;

    // Spawn enemies
    spawnTimer++;

    if (spawnTimer > 65) {
        spawnEnemy();
        spawnTimer = 0;
    }

    // Move enemies
    enemies.forEach(enemy => {
        enemy.y += speed;

        if (collision(player, enemy)) {
            gameOver();
        }
    });

    // Remove passed enemies
    enemies = enemies.filter(enemy => {
        if (enemy.y > 620) {
            score += 10;
            scoreText.textContent = score;

            speed = Math.min(10, 4 + score / 250);

            return false;
        }

        return true;
    });
}

function draw() {
    drawRoad();

    enemies.forEach(enemy => {
        drawCar(enemy, enemy.color);
    });

    if (player) {
        drawCar(player, "#00d9ff");
    }
}

function gameLoop() {
    if (!gameRunning) return;

    update();
    draw();

    if (gameRunning) {
        animationId = requestAnimationFrame(gameLoop);
    }
}

function startGame() {
    cancelAnimationFrame(animationId);

    resetGame();

    overlay.style.display = "none";
    gameRunning = true;

    gameLoop();
}

// Keyboard controls
document.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
    }

    if (event.key === "ArrowLeft" || event.key === "a") {
        keys.left = true;
    }

    if (event.key === "ArrowRight" || event.key === "d") {
        keys.right = true;
    }
});

document.addEventListener("keyup", event => {
    if (event.key === "ArrowLeft" || event.key === "a") {
        keys.left = false;
    }

    if (event.key === "ArrowRight" || event.key === "d") {
        keys.right = false;
    }
});

// Mobile button controls
function setupButton(id, direction) {
    const button = document.getElementById(id);

    button.addEventListener("pointerdown", event => {
        event.preventDefault();
        keys[direction] = true;
    });

    button.addEventListener("pointerup", () => {
        keys[direction] = false;
    });

    button.addEventListener("pointerleave", () => {
        keys[direction] = false;
    });

    button.addEventListener("pointercancel", () => {
        keys[direction] = false;
    });
}

setupButton("leftBtn", "left");
setupButton("rightBtn", "right");

startBtn.addEventListener("click", startGame);

// Initial screen
resetGame();
draw();
