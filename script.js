
// ==========================================
// CONFIGURACIÓN DEL ÁRBOL
// ==========================================

const canvas = document.getElementById("christmasTree");
const ctx = canvas.getContext("2d");

const W = 900;
const H = 900;

let stars = [];
let startTime = null;

function resizeTree() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(
        canvas.width / W, 0,
        0, canvas.height / H,
        0, 0
    );
}

window.addEventListener("resize", resizeTree);
resizeTree();


// ==========================================
// ESTRELLAS DEL CIELO
// ==========================================

for (let i = 0; i < 130; i++) {
    stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        size: Math.random() * 2 + 0.5,
        phase: Math.random() * Math.PI * 2
    });
}

function drawStars(time) {
    stars.forEach(star => {

        const glow = 0.3 + 0.7 *
            Math.abs(
                Math.sin(time * 0.0015 + star.phase)
            );

        ctx.globalAlpha = glow;

        ctx.fillStyle = "#fff5ce";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ffe5a0";

        ctx.beginPath();
        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fill();
    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}


// ==========================================
// ESTRELLA SUPERIOR
// ==========================================

function drawStar(x, y, outer, inner, rotation, alpha) {

    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;

    ctx.shadowBlur = 35;
    ctx.shadowColor = "#ffd54f";
    ctx.fillStyle = "#ffe58a";

    ctx.beginPath();

    for (let i = 0; i < 10; i++) {

        const radius = i % 2 === 0 ? outer : inner;
        const angle = i * Math.PI / 5 - Math.PI / 2;

        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;

        if (i === 0) {
            ctx.moveTo(px, py);
        } else {
            ctx.lineTo(px, py);
        }
    }

    ctx.closePath();
    ctx.fill();

    // Centro luminoso
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#ffffff";

    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}


// ==========================================
// ILUMINACIÓN DEL ÁRBOL
// ==========================================

function drawTreeGlow() {

    const glow = ctx.createRadialGradient(
        450, 480, 20,
        450, 480, 390
    );

    glow.addColorStop(
        0,
        "rgba(38,150,76,0.22)"
    );

    glow.addColorStop(
        1,
        "rgba(0,0,0,0)"
    );

    ctx.fillStyle = glow;
    ctx.fillRect(30, 80, 840, 800);
}


// ==========================================
// CAPAS DEL ÁRBOL
// ==========================================

function drawTreeLayers() {

    const layers = [
        [450, 150, 335, 350],
        [450, 270, 390, 490],
        [450, 405, 440, 635],
        [450, 550, 490, 790]
    ];

    layers.forEach((layer, index) => {

        const [x, y, width, bottomY] = layer;

        const gradient = ctx.createLinearGradient(
            x - width,
            y,
            x + width,
            bottomY
        );

        gradient.addColorStop(0, "#0a492b");
        gradient.addColorStop(0.45, "#08703b");
        gradient.addColorStop(1, "#034322");

        // Cuerpo del árbol
        ctx.fillStyle = gradient;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - width, bottomY);

        ctx.quadraticCurveTo(
            x,
            bottomY - 35,
            x + width,
            bottomY
        );

        ctx.closePath();
        ctx.fill();

        // Bordes de las ramas
        ctx.strokeStyle = "rgba(102,225,133,0.65)";
        ctx.lineWidth = 3;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#1bdf76";

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - width, bottomY);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + width, bottomY);
        ctx.stroke();

        ctx.shadowBlur = 0;
    });
}


// ==========================================
// TRONCO
// ==========================================

function drawTrunk() {

    const gradient = ctx.createLinearGradient(
        410, 0, 490, 0
    );

    gradient.addColorStop(0, "#663817");
    gradient.addColorStop(0.5, "#bd8040");
    gradient.addColorStop(1, "#57300e");

    ctx.fillStyle = gradient;
    ctx.fillRect(410, 750, 80, 100);

    // Detalles del tronco
    ctx.strokeStyle = "#59300f";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(430, 770);
    ctx.lineTo(430, 840);
    ctx.moveTo(470, 770);
    ctx.lineTo(470, 840);
    ctx.stroke();
}


// ==========================================
// GUIRNALDAS DORADAS
// ==========================================

function drawGarlands() {

    for (let i = 0; i < 4; i++) {

        const y = 260 + i * 135;
        const width = 140 + i * 75;

        ctx.beginPath();

        ctx.moveTo(450 - width, y);

        ctx.quadraticCurveTo(
            450,
            y + 105,
            450 + width,
            y
        );

        ctx.strokeStyle = "#e8bd48";
        ctx.lineWidth = 7;

        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ffcf45";

        ctx.stroke();
    }

    ctx.shadowBlur = 0;
}


// ==========================================
// ESFERAS NAVIDEÑAS
// ==========================================

const ornaments = [
    [350, 300, "#ff3434"],
    [540, 350, "#f8d45c"],
    [280, 440, "#e83d3d"],
    [620, 470, "#54d9ed"],
    [420, 500, "#ffdb65"],
    [340, 590, "#54d9ed"],
    [540, 630, "#ff4040"],
    [230, 670, "#f8d45c"],
    [670, 700, "#ed4242"],
    [450, 690, "#ffdf70"]
];

function drawOrnaments(time) {

    ornaments.forEach((ornament, i) => {

        const [x, y, color] = ornament;

        const pulse = 0.7 + 0.3 *
            Math.sin(time * 0.003 + i);

        // Gancho de la esfera
        ctx.strokeStyle = "#d8bd72";
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(x, y - 13);
        ctx.lineTo(x, y - 8);
        ctx.stroke();

        // Esfera
        ctx.globalAlpha = pulse;

        ctx.fillStyle = color;
        ctx.shadowBlur = 20;
        ctx.shadowColor = color;

        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.fill();

        // Reflejo
        ctx.fillStyle = "rgba(255,255,255,0.8)";

        ctx.beginPath();
        ctx.arc(x - 4, y - 4, 3, 0, Math.PI * 2);
        ctx.fill();

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}


// ==========================================
// LUCES NAVIDEÑAS
// ==========================================

const lights = [];

for (let i = 0; i < 55; i++) {

    const y = 230 + Math.random() * 490;

    const width = 100 + (y - 230) * 0.55;

    lights.push({
        x: 450 + (Math.random() * 2 - 1) * width,
        y: y,
        color: ["#ff4040", "#ffe56b", "#63e9ff", "#ffffff"][
            Math.floor(Math.random() * 4)
        ],
        phase: Math.random() * Math.PI * 2
    });
}

function drawLights(time) {

    lights.forEach(light => {

        const intensity = 0.25 + 0.75 *
            Math.abs(
                Math.sin(time * 0.004 + light.phase)
            );

        ctx.globalAlpha = intensity;

        ctx.fillStyle = light.color;
        ctx.shadowBlur = 17;
        ctx.shadowColor = light.color;

        ctx.beginPath();
        ctx.arc(light.x, light.y, 5, 0, Math.PI * 2);
        ctx.fill();

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}


// ==========================================
// SUELO ILUMINADO
// ==========================================

function drawGround() {

    const gradient = ctx.createRadialGradient(
        450, 810, 10,
        450, 810, 400
    );

    gradient.addColorStop(
        0,
        "rgba(255,255,255,0.18)"
    );

    gradient.addColorStop(
        1,
        "rgba(255,255,255,0)"
    );

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 750, W, 150);
}


// ==========================================
// DIBUJO PROGRESIVO DEL ÁRBOL
// ==========================================

function drawTree(progress, time) {

    const top = 125;
    const bottom = 850;

    const reveal = top + (bottom - top) * progress;

    ctx.save();

    // Recorte progresivo
    ctx.beginPath();
    ctx.rect(0, top, W, reveal - top);
    ctx.clip();

    drawTreeGlow();
    drawTreeLayers();
    drawGarlands();
    drawTrunk();
    drawOrnaments(time);
    drawLights(time);

    ctx.restore();

    // Estrella superior
    if (progress > 0.9) {

        const alpha = Math.min(
            1,
            (progress - 0.9) * 10
        );

        const rotation = Math.sin(time * 0.001) * 0.08;

        drawStar(
            450,
            120,
            42,
            18,
            rotation,
            alpha
        );
    }
}


// ==========================================
// ANIMACIÓN DEL ÁRBOL
// ==========================================

function animateTree(timestamp) {

    if (!startTime) startTime = timestamp;

    const elapsed = timestamp - startTime;

    ctx.clearRect(0, 0, W, H);

    drawStars(elapsed);
    drawGround();

    // Comienza después de 700 ms.
    // Se dibuja durante 6 segundos.
    const progress = Math.min(
        1,
        Math.max(0, (elapsed - 700) / 6000)
    );

    drawTree(progress, elapsed);

    requestAnimationFrame(animateTree);
}

requestAnimationFrame(animateTree);


// ==========================================
// NEVADA GLOBAL: TODA LA PANTALLA
// ==========================================

const snowCanvas = document.getElementById("snowCanvas");
const snowCtx = snowCanvas.getContext("2d");

let snowflakes = [];

function resizeSnow() {

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    snowCanvas.width = window.innerWidth * dpr;
    snowCanvas.height = window.innerHeight * dpr;

    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    snowflakes = [];

    const amount = Math.min(
        450,
        Math.floor(
            window.innerWidth * window.innerHeight / 3000
        )
    );

    for (let i = 0; i < amount; i++) {

        snowflakes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,

            radius: Math.random() * 2.5 + 0.8,

            speed: Math.random() * 1.5 + 0.5,

            wind: Math.random() * 0.8 - 0.4,

            opacity: Math.random() * 0.6 + 0.3
        });
    }
}

window.addEventListener("resize", resizeSnow);
resizeSnow();

function animateSnow() {

    snowCtx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    snowflakes.forEach(flake => {

        flake.y += flake.speed;
        flake.x += flake.wind;

        if (flake.y > window.innerHeight + 5) {

            flake.y = -5;
            flake.x = Math.random() * window.innerWidth;
        }

        if (flake.x > window.innerWidth + 5) {
            flake.x = -5;
        }

        if (flake.x < -5) {
            flake.x = window.innerWidth + 5;
        }

        snowCtx.beginPath();

        snowCtx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        snowCtx.fillStyle =
            `rgba(255,255,255,${flake.opacity})`;

        snowCtx.shadowBlur = 8;
        snowCtx.shadowColor = "white";

        snowCtx.fill();
    });

    snowCtx.shadowBlur = 0;

    requestAnimationFrame(animateSnow);
}

animateSnow();

const musica = document.getElementById("musicaNavidad");

document.addEventListener("click", () => {
    musica.play();
}, { once: true });