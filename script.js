const scenes = document.querySelectorAll(".scene");
let currentScene = 0;

/* ============================================================
   SCENE 1–7 – efecte simple
   ============================================================ */
document.querySelector(".scene1").appendChild(
    Object.assign(document.createElement("div"), { className: "colorShift" })
);

document.querySelector(".scene2").appendChild(
    Object.assign(document.createElement("div"), { className: "colorPulse" })
);

document.querySelector(".scene3").appendChild(
    Object.assign(document.createElement("div"), { className: "vortex1" })
);

document.querySelector(".scene4").appendChild(
    Object.assign(document.createElement("div"), { className: "vortex2" })
);

document.querySelector(".scene5").appendChild(
    Object.assign(document.createElement("div"), { className: "vortex3" })
);

document.querySelector(".scene6").appendChild(
    Object.assign(document.createElement("div"), { className: "waves" })
);

document.querySelector(".scene7").appendChild(
    Object.assign(document.createElement("div"), { className: "circles" })
);

/* ============================================================
   SCENA 8 – PLOAIE DIAGONALĂ
   ============================================================ */
for (let i = 0; i < 150; i++) {
    const d = document.createElement("div");
    d.className = "diag";
    d.style.left = Math.random() * 100 + "%";
    d.style.animationDelay = (Math.random() * -1) + "s";
    document.querySelector(".scene8").appendChild(d);
}

/* ============================================================
   SCENA 9 – EXPLOZIE RADIALĂ
   ============================================================ */
for (let i = 0; i < 100; i++) {
    const p = document.createElement("div");
    p.className = "radial";
    p.style.left = "50%";
    p.style.top = "50%";
    p.style.setProperty("--x", (Math.random() * 800 - 400) + "px");
    p.style.setProperty("--y", (Math.random() * 800 - 400) + "px");
    p.style.animationDelay = (Math.random() * -1.2) + "s";
    document.querySelector(".scene9").appendChild(p);
}

/* ============================================================
   SCENA 10 – RIPPLE
   ============================================================ */
document.querySelector(".scene10").appendChild(
    Object.assign(document.createElement("div"), { className: "ripple" })
);

/* ============================================================
   SCENA 11 – PLASMĂ FLUIDĂ
   ============================================================ */
document.querySelector(".scene11").appendChild(
    Object.assign(document.createElement("div"), { className: "plasma1" })
);

/* ============================================================
   SCENA 12 – PLASMĂ ENERGICĂ
   ============================================================ */
document.querySelector(".scene12").appendChild(
    Object.assign(document.createElement("div"), { className: "plasma2" })
);

/* ============================================================
   SCENE 13–18 – SPIRALE
   ============================================================ */
document.querySelector(".scene13").appendChild(
    Object.assign(document.createElement("div"), { className: "spiral1" })
);

document.querySelector(".scene14").appendChild(
    Object.assign(document.createElement("div"), { className: "spiral2" })
);

document.querySelector(".scene15").appendChild(
    Object.assign(document.createElement("div"), { className: "spiralGalaxy" })
);

document.querySelector(".scene16").appendChild(
    Object.assign(document.createElement("div"), { className: "spiralHypno" })
);

document.querySelector(".scene17").appendChild(
    Object.assign(document.createElement("div"), { className: "spiralIn" })
);

document.querySelector(".scene18").appendChild(
    Object.assign(document.createElement("div"), { className: "spiralOut" })
);

/* ============================================================
   SCENA 19 – SPIRALĂ MULTI-BRAȚE
   ============================================================ */
document.querySelector(".scene19").appendChild(
    Object.assign(document.createElement("div"), { className: "spiralArms" })
);

/* ============================================================
   SCENA 20 – COMBO: VORTEX + SPIRALĂ + RIPPLE
   ============================================================ */
document.querySelector(".scene20").appendChild(
    Object.assign(document.createElement("div"), { className: "combo" })
);

/* ============================================================
   SCHIMBARE SCENE AUTOMAT
   ============================================================ */
function switchScene() {
    scenes.forEach(s => s.classList.remove("active"));
    scenes[currentScene].classList.add("active");
    currentScene = (currentScene + 1) % scenes.length;
}

switchScene();
setInterval(switchScene, 3500);