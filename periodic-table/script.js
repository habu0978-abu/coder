const symbols = `
H He Li Be B C N O F Ne
Na Mg Al Si P S Cl Ar
K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr
Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe
Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu
Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn
Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr
Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og
`.trim().split(/\s+/);

const positions = [
  [1, 1], [18, 1],

  [1, 2], [2, 2],
  [13, 2], [14, 2], [15, 2],
  [16, 2], [17, 2], [18, 2],

  [1, 3], [2, 3],
  [13, 3], [14, 3], [15, 3],
  [16, 3], [17, 3], [18, 3]
];

/* Period 4 and period 5 */

for (let row = 4; row <= 5; row++) {
  for (let column = 1; column <= 18; column++) {
    positions.push([column, row]);
  }
}

/* Period 6 */

positions.push([1, 6], [2, 6]);

for (let column = 4; column <= 18; column++) {
  positions.push([column, 9]);
}

for (let column = 4; column <= 18; column++) {
  positions.push([column, 6]);
}

/* Period 7 */

positions.push([1, 7], [2, 7]);

for (let column = 4; column <= 18; column++) {
  positions.push([column, 10]);
}

for (let column = 4; column <= 18; column++) {
  positions.push([column, 7]);
}

const world = document.querySelector("#world");
const scene = document.querySelector("#scene");
const cards = [];

let rotateX = -8;
let rotateY = 0;

let zoom;

if (window.innerWidth < 700) {
  zoom = 0.42;
} else {
  zoom = 0.42;
}

let dragging = false;
let startX = 0;
let startY = 0;
let previousRotateX = 0;
let previousRotateY = 0;

/* Create all 118 element cards */

symbols.forEach(function (symbol, index) {
  const element = document.createElement("div");

  element.className = "element g" + (index % 5);

  const atomicNumber = index + 1;
  const atomicWeight = (1 + index * 1.77).toFixed(3);

  element.innerHTML = `
    <div class="number">${atomicNumber}</div>

    <div class="symbol">
      ${symbol}
    </div>

    <div class="details">
      ${symbol}<br>
      ${atomicWeight}
    </div>
  `;

  world.appendChild(element);
  cards.push(element);
});

/* Normal periodic-table layout */

function tablePosition(index) {
  const position = positions[index];

  const column = position[0];
  const row = position[1];

  const x = (column - 9.5) * 90;
  const y = (row - 5.5) * 115;

  return `translate3d(${x}px, ${y}px, 0px)`;
}

/* Sphere layout */

function spherePosition(index) {
  const total = symbols.length;

  const phi = Math.acos(-1 + (2 * index) / total);
  const theta = Math.sqrt(total * Math.PI) * phi;

  const radius = 800;

  const x = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.cos(theta);

  const rotateCardY = theta * 57.3;
  const rotateCardX = phi * 57.3 - 90;

  return `
    translate3d(${x}px, ${y}px, ${z}px)
    rotateY(${rotateCardY}deg)
    rotateX(${rotateCardX}deg)
  `;
}

/* Helix layout */

function helixPosition(index) {
  const angle = index * 0.175 + Math.PI;

  const radius = 900;

  const x = radius * Math.sin(angle);
  const y = 450 - index * 8;
  const z = radius * Math.cos(angle);

  const cardRotation = angle * 57.3;

  return `
    translate3d(${x}px, ${y}px, ${z}px)
    rotateY(${cardRotation}deg)
  `;
}

/* Grid layout */

function gridPosition(index) {
  const x = (index % 5) * 400 - 800;
  const y = -(Math.floor(index / 5) % 5) * 400 + 800;
  const z = Math.floor(index / 25) * 1000 - 2000;

  return `translate3d(${x}px, ${y}px, ${z}px)`;
}

/* Change the formation */

function changeLayout(layoutName) {
  cards.forEach(function (card, index) {
    if (layoutName === "table") {
      card.style.transform = tablePosition(index);
    }

    if (layoutName === "sphere") {
      card.style.transform = spherePosition(index);
    }

    if (layoutName === "helix") {
      card.style.transform = helixPosition(index);
    }

    if (layoutName === "grid") {
      card.style.transform = gridPosition(index);
    }
  });
}

/* Update camera rotation and zoom */

function updateCamera() {
  world.style.transform = `
    translate(-50%, -50%)
    scale(${zoom})
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
  `;
}

/* Layout buttons */

const buttons = document.querySelectorAll("#menu button");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const activeButton = document.querySelector("#menu .active");

    if (activeButton) {
      activeButton.classList.remove("active");
    }

    button.classList.add("active");

    changeLayout(button.dataset.layout);
  });
});

/* Start dragging */

scene.addEventListener("pointerdown", function (event) {
  dragging = true;

  startX = event.clientX;
  startY = event.clientY;

  previousRotateX = rotateX;
  previousRotateY = rotateY;

  scene.setPointerCapture(event.pointerId);
});

/* Rotate while dragging */

scene.addEventListener("pointermove", function (event) {
  if (!dragging) {
    return;
  }

  rotateY =
    previousRotateY + (event.clientX - startX) * 0.25;

  rotateX =
    previousRotateX - (event.clientY - startY) * 0.25;

  updateCamera();
});

/* Stop dragging */

scene.addEventListener("pointerup", function () {
  dragging = false;
});

scene.addEventListener("pointercancel", function () {
  dragging = false;
});

/* Zoom with mouse wheel */

scene.addEventListener(
  "wheel",
  function (event) {
    zoom = zoom - event.deltaY * 0.0005;

    zoom = Math.max(0.2, Math.min(1.5, zoom));

    updateCamera();
  },
  { passive: true }
);

/* Display the table when the page opens */

changeLayout("table");
updateCamera();

function autoRotate() {
  if (!dragging) {
    rotateY += 0.12;
    updateCamera();
  }

  requestAnimationFrame(autoRotate);
}

autoRotate();