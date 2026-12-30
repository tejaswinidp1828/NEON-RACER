
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #080b16;
    color: white;
    font-family: Arial, sans-serif;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.game-container {
    width: 100%;
    max-width: 500px;
    padding: 15px;
    text-align: center;
}

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}

header h1 {
    font-size: 22px;
    color: #00e5ff;
}

header h1 span {
    color: #ff3c70;
    display: block;
    font-size: 12px;
    letter-spacing: 5px;
}

.score-box {
    background: #171e32;
    padding: 12px;
    border-radius: 8px;
    font-weight: bold;
}

#score {
    color: #00ff99;
}

.game-area {
    position: relative;
    width: 100%;
    max-width: 400px;
    margin: auto;
    border: 3px solid #00e5ff;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 0 25px #00e5ff55;
}

canvas {
    display: block;
    width: 100%;
    height: auto;
    background: #222;
}

.overlay {
    position: absolute;
    inset: 0;
    background: #000b;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    padding: 20px;
}

.overlay h2 {
    font-size: 30px;
    color: #00e5ff;
}

.overlay p {
    color: #ddd;
}

.overlay button {
    padding: 15px 30px;
    background: #ff3366;
    border: none;
    border-radius: 8px;
    color: white;
    font-weight: bold;
    font-size: 17px;
    cursor: pointer;
}

.overlay button:hover {
    background: #ff0055;
    transform: scale(1.05);
}

.controls {
    display: flex;
    justify-content: center;
    gap: 40px;
    margin: 20px 0;
}

.controls button {
    width: 85px;
    height: 60px;
    border: 2px solid #00e5ff;
    background: #17243c;
    color: white;
    font-size: 28px;
    border-radius: 12px;
    cursor: pointer;
    touch-action: none;
    user-select: none;
}

.controls button:active {
    background: #00aacc;
}

.instructions {
    color: #888;
    font-size: 12px;
}

@media(max-width: 450px) {
    .game-container {
        padding: 10px;
    }

    header h1 {
        font-size: 18px;
    }

    .controls button {
        width: 100px;
        height: 65px;
    }
}
