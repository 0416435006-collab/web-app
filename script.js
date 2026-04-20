let canvas = document.getElementById('drawingCanvas');
let ctx = canvas.getContext('2d');
let clearButton = document.getElementById('clearButton');
let isDrawing = false;

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function startDrawing(event) {
    isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(event.offsetX, event.offsetY);
}

function draw(event) {
    if (isDrawing) {
        ctx.lineTo(event.offsetX, event.offsetY);
        ctx.stroke();
    }
}

function stopDrawing() {
    isDrawing = false;
}

clearButton.addEventListener('click', clearCanvas);
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
