// Variables del logo 
let x, y;
let vx, vy;
let logoW = 110;
let logoH = 110;
let c;

// Fondo del canvas
let fondoR = 20;
let fondoG = 20;
let fondoB = 60;

// Barra central
let barX;
let barY;
let barW = 40;
let barH;

function setup() {
  let canvas = createCanvas(windowWidth - 80, 450);
  canvas.parent("canvas");

  frameRate(60);

  // Posición inicial estrella
  x = width / 4;
  y = height / 2;

  vx = 3.5;
  vy = 2.8;

  // Color estrella
  c = color(255, 80, 200);

  // --- BARRA EXACTAMENTE EN EL MEDIO ---
  barX = width / 2;
  barY = height / 2;
  barH = height * 0.50; // un poco más alta, puedes ajustarlo

  rectMode(CENTER);
  textAlign(CENTER, CENTER);
}

function draw() {
  // Fondo dinámico + estela
  background(fondoR, fondoG, fondoB, 30);

  // Movimiento estrella
  x += vx;
  y += vy;

  // Colisiones laterales
  if (x > width - logoW / 2 || x < logoW / 2) {
    vx = -vx;
    cambiarColor();
  }

  // Colisiones verticales
  if (y > height - logoH / 2 || y < logoH / 2) {
    vy = -vy;
    cambiarColor();
  }

  // --- DIBUJAR BARRA EN EL MEDIO ---
  noStroke();
  fill(80, 160, 255);
  rect(barX, barY, barW, barH, 12);

  // Colisión de estrella con barra
  let arriba = barY - barH / 2;
  let abajo = barY + barH / 2;
  let izquierda = barX - barW / 2;
  let derecha = barX + barW / 2;

  let colV = y + logoH / 2 > arriba && y - logoH / 2 < abajo;
  let colH = x + logoW / 2 > izquierda && x - logoW / 2 < derecha;

  if (colV && colH) {
    vx = -vx;
    cambiarColor();
  }

  // Estrella
  noStroke();
  fill(c);
  estrella(x, y, 25, 55, 5);

  fill(20);
  textSize(18);
  text("SWT", x, y + 2);
}

function estrella(x, y, r1, r2, puntos) {
  let ang = TWO_PI / puntos;
  let mitad = ang / 2;

  beginShape();
  for (let a = 0; a < TWO_PI; a += ang) {
    vertex(x + cos(a) * r2, y + sin(a) * r2);
    vertex(x + cos(a + mitad) * r1, y + sin(a + mitad) * r1);
  }
  endShape(CLOSE);
}

// Cambiar colores vibrantes
function cambiarColor() {
  // Estrella brillante
  c = color(random(150, 255), random(50, 255), random(150, 255));

  // Fondo vibrante estilo neón
  fondoR = random(0, 80);
  fondoG = random(0, 80);
  fondoB = random(100, 255);
}