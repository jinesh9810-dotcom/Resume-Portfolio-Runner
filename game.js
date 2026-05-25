const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ui = {
  intro: document.getElementById("introPanel"),
  gameOver: document.getElementById("gameOverPanel"),
  resume: document.getElementById("resumePanel"),
  resumeContent: document.getElementById("resumeContent"),
  resumeTitle: document.getElementById("resumeTitle"),
  endTitle: document.getElementById("endTitle"),
  endCopy: document.getElementById("endCopy"),
  distance: document.getElementById("distanceLabel"),
  unlocks: document.getElementById("unlockLabel"),
  start: document.getElementById("startButton"),
  pause: document.getElementById("pauseButton"),
  closeResume: document.getElementById("resumeCloseButton"),
  viewResume: document.getElementById("viewResumeButton"),
  restart: document.getElementById("restartButton"),
  unlockNotice: document.getElementById("unlockNotice"),
};

const palette = {
  skyTop: "#020307",
  skyMid: "#070a10",
  skyLow: "#11151b",
  road: "#11100f",
  roadEdge: "#24262a",
  lane: "rgba(28, 205, 255, 0.5)",
  cyan: "#16d9ff",
  cyanHot: "#6df4ff",
  violet: "#7a5cff",
  pink: "#ff3f95",
  amber: "#ffc84d",
  red: "#8c251c",
  skin: "#c99073",
  ink: "#05070a",
  smoke: "rgba(140, 180, 205, 0.08)",
  concrete: "#171819",
  concreteLight: "#2b2c2d",
};

const resumeSections = [
  {
    id: "profile",
    title: "Intro",
    links: [
      { label: "GitHub", href: "https://github.com/jinesh9810-dotcom" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/jinesh-patel-600447287/" },
      { label: "Email", href: "mailto:jinesh9810@gmail.com" },
    ],
    items: [
      "Jinesh Patel",
      "+91-9316418409 | jinesh9810@gmail.com | Ankleshwar, Gujarat 393001",
      "Computer Science Engineering student building backend, cloud, DevOps, data, and AI/ML systems.",
    ],
  },
  {
    id: "education",
    title: "Education",
    items: [
      "B.Tech Computer Science Engineering, Vellore Institute of Technology, Andhra Pradesh. Expected graduation: May 2026. CGPA: 8.08/10.",
      "Senior Secondary School (XII), Chanderbala Modi Academy, Ankleshwar. Graduated April 2022. Percentage: 88.8%.",
      "Secondary School (X), Chanderbala Modi Academy, Ankleshwar. Graduated May 2020. Percentage: 80%.",
    ],
  },
  {
    id: "skills",
    title: "Skills",
    items: [
      "Backend and Programming: Java, Spring Boot, REST APIs, Microservices, Distributed Systems.",
      "Frontend: Angular, HTML, CSS, React.",
      "Cloud and DevOps: Azure, Docker, Kubernetes, Jenkins, CI/CD Pipelines.",
      "Data and Databases: SQL, ETL Pipelines, Apache Spark, MongoDB.",
      "AI/ML and Additional: Python, Machine Learning, TensorFlow, Hugging Face, LangChain.",
      "Core CS: Data Structures and Algorithms, OOPs, Agile/Scrum, Operating Systems, DBMS, Computer Networks, SDLC.",
      "Soft Skills: Self-driven, Collaborative, Effective Communication, Fast-paced Learner, Leadership, Problem Solving, Critical Thinking.",
    ],
  },
  {
    id: "experience",
    title: "Experience",
    items: [
      "Artificial Intelligence Intern, Microsoft Azure Internship | Edunet Foundation | May 2025 - June 2025.",
      "Engineered scalable cloud-based data pipelines and backend workflows using Azure Data Factory, improving processing efficiency by 35%.",
      "Monitored system performance using telemetry, logging, and metrics dashboards to ensure reliability of production systems.",
      "Boosted ML model F1-score by 0.05 through feature engineering and hyperparameter tuning; built an Azure ML Studio and Streamlit solution achieving 15% route optimization improvement.",
      "Documented software workflows and data pipelines using structured software design control practices for reproducibility, maintainability, and cross-team collaboration.",
    ],
  },
  {
    id: "projects",
    title: "Projects",
    items: [
      "Microservices E-Commerce Order Management System: Java, Spring Boot, Docker, Kubernetes, Jenkins, REST APIs; scalable distributed back-end services, low-latency service communication, CI/CD deployment, logging, monitoring, and fault tolerance.",
      "Real-Time Credit Card Fraud Detection System: Python, Flask, REST APIs, SQL; live transaction risk scoring, data validation, preprocessing, hybrid rule-based plus ML classification, secure APIs, and high-throughput processing.",
      "Emotion AI Companion: Python, Flask, REST APIs, Hugging Face API; GenAI conversational backend, RAG pipeline, memory management, session handling, personalized context, latency optimization, and caching.",
    ],
  },
  {
    id: "leadership",
    title: "Leadership",
    items: [
      "Team Leader, National Service Scheme, Vellore Institute of Technology | May 2023 - May 2024. Managed 15-member cross-functional team executing 5 community initiatives impacting 500 participants.",
      "Achieved 100% on-time delivery using project management methodologies and performance tracking.",
      "Technical Event Coordinator, V-TAPP Technology Festival | February 2024. Organized IoT competition for 120 participants and oversaw festival operations for 1000 attendees as disciplinary committee member.",
      "Program Committee Coordinator, VITOPIA Cultural Festival | February 2024. Coordinated 15 stage performances with scheduling optimization and resource allocation for 3000 attendees.",
      "Collaborated with 50 performers and technical teams to deliver programs within budget and timeline constraints.",
    ],
  },
  {
    id: "certifications",
    title: "Certifications",
    items: [
      "Oracle Cloud Infrastructure GenAI Professional Certification | September 2025.",
      "Oracle Cloud Infrastructure Data Science Professional Certification | August 2025.",
      "AWS Academy Cloud Architecting Graduate Certificate | October 2024.",
      "JavaScript Essentials 1 (JSE), Cisco Networking Academy | May 2024.",
    ],
  },
];

const sectionCloudLabels = {
  profile: ["Jinesh", "9316418409", "Ankleshwar"],
  education: ["B.Tech", "VIT AP", "CGPA 8.08"],
  skills: ["Java", "Python", "SQL"],
  experience: ["AI", "ML", "Streamlit"],
  projects: ["E-Commerce", "Fraud Detect", "Emotion AI"],
  leadership: ["NSS", "V-TAPP", "VITOPIA"],
  certifications: ["OCI GenAI", "OCI Data Science", "AWS"],
};

let width = 0;
let height = 0;
let scale = 1;
let lastTime = 0;
let gameState = "intro";
let distance = 0;
let speed = 28;
let spawnTimer = 0;
let tokenTimer = 0;
let shake = 0;
let unlocked = new Set();
let obstacles = [];
let tokens = [];
let particles = [];
let keys = new Set();
let skyline = [];
let rooftopProps = [];
let rainDrops = [];

const lanes = [-1, 0, 1];
const camera = {
  horizon: 0,
  ground: 0,
  focal: 880,
  laneWidth: 2.05,
};

const player = {
  lane: 1,
  y: 0,
  vy: 0,
  slideTimer: 0,
  sliding: false,
  invincible: 0,
};

function resize() {
  scale = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  width = Math.floor(window.innerWidth);
  height = Math.floor(window.innerHeight);
  canvas.width = Math.floor(width * scale);
  canvas.height = Math.floor(height * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  camera.horizon = height * 0.18;
  camera.ground = height * 0.92;
  camera.focal = Math.max(760, width * 0.92);
  buildSkyline();
}

function buildSkyline() {
  skyline = [];
  rooftopProps = [];
  rainDrops = [];
  for (let i = 0; i < 64; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    skyline.push({
      side,
      z: 8 + i * 3.7,
      x: side * (4.25 + Math.random() * 1.75),
      w: 2.1 + Math.random() * 2.25,
      h: 7.5 + Math.random() * 15,
      d: 2.2 + Math.random() * 3.6,
      tone: Math.random() > 0.5 ? "#111214" : "#1a1b1e",
      lit: Math.random() > 0.28,
    });
  }
  for (let i = 0; i < 28; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    rooftopProps.push({
      side,
      z: 10 + i * 6.2,
      x: side * (3.5 + Math.random() * 0.9),
      kind: Math.random() > 0.55 ? "vent" : "tank",
    });
  }
  for (let i = 0; i < 180; i += 1) {
    rainDrops.push({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 10 + Math.random() * 24,
      speed: 260 + Math.random() * 420,
      alpha: 0.08 + Math.random() * 0.22,
    });
  }
}

function project(x, y, z) {
  const depth = Math.max(1.1, z + 8);
  const perspective = camera.focal / depth;
  return {
    x: width * 0.5 + x * perspective,
    y: camera.horizon + (camera.ground - camera.horizon) * (7.5 / depth) - y * perspective,
    s: perspective,
  };
}

function resetGame() {
  distance = 0;
  speed = 28;
  spawnTimer = 0.75;
  tokenTimer = 1.15;
  shake = 0;
  obstacles = [];
  tokens = [];
  particles = [];
  unlocked = new Set();
  player.lane = 1;
  player.y = 0;
  player.vy = 0;
  player.slideTimer = 0;
  player.sliding = false;
  player.invincible = 0;
  gameState = "playing";
  ui.pause.textContent = "II";
  hideUnlockNotice();
  ui.intro.classList.remove("is-visible");
  ui.gameOver.classList.remove("is-visible");
  closeResume();
}

function pauseGame() {
  if (gameState !== "playing") return;
  gameState = "paused";
  ui.pause.textContent = ">";
  openResume();
}

function resumeGame() {
  if (gameState !== "paused") return;
  gameState = "playing";
  ui.pause.textContent = "II";
  hideUnlockNotice();
  closeResume();
}

function finishGame() {
  gameState = "finished";
  ui.endTitle.textContent = "Full resume unlocked";
  ui.endCopy.textContent = "You completed the resume run. Every section is available in the resume drawer.";
  ui.gameOver.classList.add("is-visible");
  ui.pause.textContent = "II";
  showUnlockNotice({
    title: "Full resume",
    items: ["Every section is now available in the resume drawer."],
  });
  openResume(true);
}

function failGame() {
  gameState = "finished";
  ui.endTitle.textContent = "Run ended";
  ui.endCopy.textContent = "You hit an obstacle. Review the sections unlocked so far, or run again to unlock more.";
  ui.gameOver.classList.add("is-visible");
  ui.pause.textContent = "II";
  openResume();
}

function openResume(forceAll = false) {
  const count = forceAll ? resumeSections.length : unlocked.size;
  ui.resumeTitle.textContent = `${count}/${resumeSections.length} sections`;
  ui.resumeContent.innerHTML = "";
  const sections = forceAll ? resumeSections : resumeSections.filter((section) => unlocked.has(section.id));

  if (!sections.length) {
    const empty = document.createElement("div");
    empty.className = "resume-card";
    empty.innerHTML = "<h3>No sections unlocked yet</h3><p>Collect the neon resume chips on the track to reveal resume content.</p>";
    ui.resumeContent.appendChild(empty);
  }

  for (const section of sections) {
    const card = document.createElement("article");
    card.className = "resume-card";
    const links = section.links
      ? `<div class="link-row">${section.links.map((link) => `<a class="resume-link" href="${link.href}">${link.label}</a>`).join("")}</div>`
      : "";
    card.innerHTML = `<h3>${section.title}</h3>${links}<ul>${section.items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
    ui.resumeContent.appendChild(card);
  }
  ui.resume.classList.add("is-open");
}

function closeResume() {
  ui.resume.classList.remove("is-open");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}

function showUnlockNotice(section) {
  const previewItems = section.items.slice(0, 2);
  ui.unlockNotice.innerHTML = `
    <p class="unlock-kicker">Unlocked section</p>
    <h2>${escapeHtml(section.title)}</h2>
    <ul>
      ${previewItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
    </ul>
  `;
  ui.unlockNotice.classList.add("is-visible");
  window.clearTimeout(showUnlockNotice.timer);
  showUnlockNotice.timer = window.setTimeout(hideUnlockNotice, 3600);
}

function hideUnlockNotice() {
  ui.unlockNotice.classList.remove("is-visible");
}

function moveLane(delta) {
  player.lane = Math.max(0, Math.min(lanes.length - 1, player.lane + delta));
}

function jump() {
  if (player.y <= 0.02) {
    player.vy = 10.8;
    player.sliding = false;
    player.slideTimer = 0;
  }
}

function slide() {
  if (player.y <= 0.02) {
    player.sliding = true;
    player.slideTimer = 0.48;
  }
}

function spawnObstacle() {
  obstacles.push({
    lane: Math.floor(Math.random() * lanes.length),
    z: 72,
    kind: Math.random() > 0.48 ? "gate" : "block",
    wobble: Math.random() * Math.PI * 2,
  });
}

function spawnToken() {
  const section = resumeSections.find((item) => !unlocked.has(item.id));
  if (!section) return;
  tokens.push({
    lane: Math.floor(Math.random() * lanes.length),
    z: 78,
    section,
    spin: Math.random() * Math.PI * 2,
  });
}

function update(dt) {
  if (gameState !== "playing") return;

  distance += speed * dt;
  speed = Math.min(44, speed + dt * 0.42);
  spawnTimer -= dt;
  tokenTimer -= dt;
  shake = Math.max(0, shake - dt * 12);
  player.invincible = Math.max(0, player.invincible - dt);

  if (spawnTimer <= 0) {
    spawnObstacle();
    spawnTimer = Math.max(0.7, 1.42 - distance / 1900) + Math.random() * 0.36;
  }

  if (tokenTimer <= 0) {
    spawnToken();
    tokenTimer = 2.15;
  }

  player.vy -= 24 * dt;
  player.y = Math.max(0, player.y + player.vy * dt);
  if (player.y === 0) player.vy = 0;
  if (player.slideTimer > 0) player.slideTimer -= dt;
  else player.sliding = false;

  for (const obstacle of obstacles) obstacle.z -= speed * dt;
  for (const token of tokens) {
    token.z -= speed * dt;
    token.spin += dt * 4.2;
  }

  const hitWindow = player.sliding ? 0.78 : 0.62;
  for (const token of tokens) {
    if (!token.collected && token.lane === player.lane && token.z < 6.2 && token.z > 2.1 && player.y < 1.9) {
      token.collected = true;
      unlocked.add(token.section.id);
      burst(lanes[token.lane] * camera.laneWidth, 1.1, 5, palette.cyan);
      if (unlocked.size === resumeSections.length) {
        finishGame();
        return;
      }
      showUnlockNotice(token.section);
    }
  }

  for (const obstacle of obstacles) {
    const sameLane = obstacle.lane === player.lane;
    const near = obstacle.z < 5.5 && obstacle.z > 2.6;
    const clearsGate = obstacle.kind === "gate" && player.sliding;
    const clearsBlock = obstacle.kind === "block" && player.y > hitWindow;
    if (sameLane && near && player.invincible <= 0 && !clearsGate && !clearsBlock) {
      player.invincible = 1;
      shake = 12;
      burst(lanes[player.lane] * camera.laneWidth, 1, 4, palette.pink);
      failGame();
      return;
    }
  }

  obstacles = obstacles.filter((item) => item.z > -6);
  tokens = tokens.filter((item) => item.z > -6 && !item.collected);
  particles = particles.filter((p) => (p.life -= dt) > 0);
  for (const p of particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.z += p.vz * dt;
    p.vy -= 4 * dt;
  }

  ui.distance.textContent = `${Math.floor(distance)}m`;
  ui.unlocks.textContent = `${unlocked.size}/${resumeSections.length}`;
}

function burst(x, y, z, color) {
  for (let i = 0; i < 26; i += 1) {
    particles.push({
      x,
      y,
      z,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 5,
      vz: (Math.random() - 0.55) * 9,
      life: 0.55 + Math.random() * 0.35,
      color,
    });
  }
}

function poly(points, fill, stroke = null, widthPx = 1) {
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i].x, points[i].y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = widthPx;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function shade(hex, amount) {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (n & 255) + amount));
  return `rgb(${r}, ${g}, ${b})`;
}

function drawBox(x, y, z, w, h, d, color) {
  const x0 = x - w / 2;
  const x1 = x + w / 2;
  const z0 = z - d / 2;
  const z1 = z + d / 2;
  const p000 = project(x0, y, z0);
  const p100 = project(x1, y, z0);
  const p010 = project(x0, y + h, z0);
  const p110 = project(x1, y + h, z0);
  const p001 = project(x0, y, z1);
  const p101 = project(x1, y, z1);
  const p011 = project(x0, y + h, z1);
  const p111 = project(x1, y + h, z1);

  poly([p001, p101, p111, p011], shade(color, 4));
  poly([p000, p001, p011, p010], shade(color, -28));
  poly([p100, p101, p111, p110], shade(color, -14));
  poly([p010, p110, p111, p011], shade(color, 24));
  poly([p000, p100, p110, p010], color, "rgba(255,255,255,0.08)");
}

function drawBackground(t) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, palette.skyTop);
  sky.addColorStop(0.48, palette.skyMid);
  sky.addColorStop(1, palette.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const haze = ctx.createRadialGradient(width * 0.52, height * 0.2, 0, width * 0.52, height * 0.2, Math.max(width, height) * 0.62);
  haze.addColorStop(0, "rgba(26, 217, 255, 0.14)");
  haze.addColorStop(0.38, "rgba(255, 63, 149, 0.055)");
  haze.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, width, height);

  const fog = ctx.createLinearGradient(0, camera.horizon - 80, 0, camera.ground);
  fog.addColorStop(0, "rgba(62, 231, 213, 0)");
  fog.addColorStop(1, "rgba(22, 217, 255, 0.16)");
  ctx.fillStyle = fog;
  ctx.fillRect(0, camera.horizon - 80, width, camera.ground - camera.horizon + 80);

  drawCity(t);
  drawRoad();
  drawRain(t);
}

function getNextSection() {
  return resumeSections.find((item) => !unlocked.has(item.id)) || resumeSections[resumeSections.length - 1];
}

function drawCity(t) {
  const recycleZ = 200;
  for (const building of skyline) {
    const z = ((building.z - distance * 0.18) % recycleZ + recycleZ) % recycleZ + 16;
    drawBox(building.x, -1.35, z, building.w, building.h, building.d, building.tone);
    if (building.lit) {
      const p = project(building.x - building.side * 0.18, building.h * 0.48, z - 1.2);
      ctx.fillStyle = building.side < 0 ? "rgba(255, 200, 77, 0.5)" : "rgba(22, 217, 255, 0.42)";
      const w = Math.max(2, p.s * 0.045);
      const h = Math.max(4, p.s * 0.09);
      for (let row = -5; row <= 3; row += 1) {
        if ((row + Math.floor(building.z)) % 2 === 0) ctx.fillRect(p.x - w / 2, p.y + row * h * 1.8, w, h);
      }
    }
  }

  for (const prop of rooftopProps) {
    const z = ((prop.z - distance * 0.54) % 150 + 150) % 150 + 6;
    const color = prop.kind === "vent" ? "#292a2c" : "#24272b";
    if (prop.kind === "vent") {
      drawBox(prop.x, 0, z, 0.65, 0.48, 0.9, color);
      drawBox(prop.x, 0.48, z, 0.78, 0.12, 1.02, palette.cyan);
    } else {
      drawBox(prop.x, 0, z, 0.92, 0.82, 0.92, color);
      drawBox(prop.x, 0.82, z, 0.76, 0.22, 0.76, "#1c2436");
    }
  }
}

function drawRoad() {
  const nearLeft = project(-4.15, 0, 1.35);
  const nearRight = project(4.15, 0, 1.35);
  const farLeft = project(-0.9, 0, 92);
  const farRight = project(0.9, 0, 92);
  poly([nearLeft, nearRight, farRight, farLeft], palette.road, "rgba(180,220,255,0.12)", 1);

  for (let z = 2 - (distance % 2); z < 88; z += 2) {
    const left = project(-4.05, 0.012, z);
    const right = project(4.05, 0.012, z + 0.08);
    ctx.strokeStyle = z % 4 < 1 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.16)";
    ctx.lineWidth = Math.max(0.5, left.s * 0.0018);
    ctx.beginPath();
    ctx.moveTo(left.x, left.y);
    ctx.lineTo(right.x, right.y);
    ctx.stroke();
  }

  for (let z = 3 - (distance % 3); z < 88; z += 3) {
    for (let x = -3.4; x < 3.5; x += 0.72) {
      const a = project(x, 0.018, z);
      const b = project(x + 0.38, 0.018, z + 0.9);
      ctx.strokeStyle = "rgba(255,255,255,0.055)";
      ctx.lineWidth = Math.max(0.5, a.s * 0.0016);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }

  for (let i = 1; i < lanes.length; i += 1) {
    const x = (lanes[i - 1] + lanes[i]) * 0.5 * camera.laneWidth;
    const a = project(x, 0.025, 2);
    const b = project(x * 0.36, 0.025, 82);
    ctx.strokeStyle = palette.lane;
    ctx.shadowColor = palette.cyan;
    ctx.shadowBlur = 8;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  for (let z = 8 - (distance % 8); z < 88; z += 8) {
    const left = project(-0.08, 0.035, z);
    const right = project(0.08, 0.035, z + 2.6);
    ctx.strokeStyle = "rgba(139,107,255,0.48)";
    ctx.lineWidth = Math.max(1, left.s * 0.004);
    ctx.beginPath();
    ctx.moveTo(left.x, left.y);
    ctx.lineTo(right.x, right.y);
    ctx.stroke();
  }

  drawWetReflections();
  drawBox(-4.65, 0, 34, 0.22, 0.56, 76, palette.roadEdge);
  drawBox(4.65, 0, 34, 0.22, 0.56, 76, palette.roadEdge);
}

function drawWetReflections() {
  const glow = [
    { x: -2.6, color: "rgba(255, 200, 77, 0.12)" },
    { x: 0.2, color: "rgba(22, 217, 255, 0.16)" },
    { x: 2.3, color: "rgba(255, 63, 149, 0.11)" },
  ];
  for (const item of glow) {
    const near = project(item.x, 0.03, 4);
    const far = project(item.x * 0.36, 0.03, 46);
    const grd = ctx.createLinearGradient(far.x, far.y, near.x, near.y);
    grd.addColorStop(0, "rgba(0,0,0,0)");
    grd.addColorStop(1, item.color);
    ctx.strokeStyle = grd;
    ctx.lineWidth = Math.max(18, near.s * 0.04);
    ctx.beginPath();
    ctx.moveTo(far.x, far.y);
    ctx.lineTo(near.x, near.y);
    ctx.stroke();
  }
}

function drawCyberCubeTrail() {
  ctx.save();
  ctx.shadowColor = palette.cyan;
  ctx.shadowBlur = 14;
  for (let z = 7 - (distance % 3.1); z < 70; z += 3.1) {
    const laneX = camera.laneWidth * 0.92;
    const p = project(laneX, 0.22, z);
    const r = Math.max(4, p.s * 0.044);
    ctx.strokeStyle = "rgba(109, 244, 255, 0.92)";
    ctx.lineWidth = Math.max(1, r * 0.18);
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const a = Math.PI / 6 + i * Math.PI / 3;
      const px = p.x + Math.cos(a) * r * 1.6;
      const py = p.y + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = "rgba(22, 217, 255, 0.12)";
    ctx.fill();
  }
  ctx.restore();
}

function drawRain(t) {
  ctx.save();
  ctx.strokeStyle = "rgba(170, 220, 255, 0.22)";
  ctx.lineWidth = 1;
  for (const drop of rainDrops) {
    const y = (drop.y + t * drop.speed * 0.001) % (height + 80) - 40;
    ctx.globalAlpha = drop.alpha;
    ctx.beginPath();
    ctx.moveTo(drop.x, y);
    ctx.lineTo(drop.x - drop.len * 0.22, y + drop.len);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawProgressWall() {
  const sign = project(-3.45, 1.85, 9.4);
  const w = Math.max(105, sign.s * 0.52);
  const h = Math.max(96, sign.s * 0.48);
  ctx.save();
  ctx.translate(sign.x, sign.y);
  ctx.fillStyle = "rgba(235, 238, 224, 0.92)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.shadowColor = "rgba(255, 200, 77, 0.35)";
  ctx.shadowBlur = 18;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 3);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(20, 22, 18, 0.82)";
  ctx.font = `800 ${Math.max(10, Math.min(15, sign.s * 0.042))}px Inter, Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("RESUME", 0, -h * 0.22);
  ctx.fillStyle = "rgba(80, 180, 60, 0.72)";
  ctx.beginPath();
  ctx.ellipse(-w * 0.03, h * 0.02, w * 0.2, h * 0.18, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = palette.amber;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(w * 0.05, -h * 0.42);
  ctx.lineTo(w * 0.38, h * 0.38);
  ctx.stroke();
  ctx.fillStyle = "#141612";
  ctx.font = `900 ${Math.max(18, Math.min(28, sign.s * 0.075))}px Inter, Arial, sans-serif`;
  ctx.fillText(`${unlocked.size}/${resumeSections.length}`, -w * 0.22, h * 0.34);
  ctx.restore();
}

function drawLimb(points, color, widthPx, glow = null) {
  ctx.save();
  if (glow) {
    ctx.shadowColor = glow;
    ctx.shadowBlur = widthPx * 0.9;
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = widthPx;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i].x, points[i].y);
  ctx.stroke();
  ctx.restore();
}

function drawPlayer(t) {
  const x = lanes[player.lane] * camera.laneWidth;
  const z = 4.1;
  const y = player.y;
  const stride = Math.sin(t / 82);
  const counter = Math.cos(t / 82);
  const crouch = player.sliding ? 0.45 : 0;
  const shadow = project(x, 0.01, z);
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(shadow.x, shadow.y, shadow.s * 0.65, shadow.s * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();

  if (player.sliding) {
    const shoulder = project(x, y + 0.94, z + 0.03);
    const hip = project(x, y + 0.52, z - 0.03);
    const head = project(x, y + 1.12, z + 0.02);
    const legA = [hip, project(x - 0.34, y + 0.32, z + 0.08), project(x - 0.52, y + 0.16, z - 0.08)];
    const legB = [hip, project(x + 0.34, y + 0.32, z - 0.08), project(x + 0.52, y + 0.16, z + 0.08)];
    drawLimb(legA, "#20232b", Math.max(7, shoulder.s * 0.018));
    drawLimb(legB, "#20232b", Math.max(7, shoulder.s * 0.018));
    drawLimb([shoulder, hip], "#1d5d9f", Math.max(20, shoulder.s * 0.05), "rgba(22,217,255,0.45)");
    ctx.fillStyle = palette.skin;
    ctx.beginPath();
    ctx.arc(head.x, head.y, Math.max(10, head.s * 0.04), 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  const head = project(x, y + 1.86 - crouch, z - 0.04);
  const neck = project(x, y + 1.58 - crouch, z);
  const chest = project(x, y + 1.18 - crouch, z + 0.02);
  const hip = project(x, y + 0.72 - crouch * 0.5, z);
  const shoulderLeft = project(x - 0.34, y + 1.34 - crouch, z);
  const shoulderRight = project(x + 0.34, y + 1.34 - crouch, z);
  const hipLeft = project(x - 0.24, y + 0.76 - crouch * 0.5, z);
  const hipRight = project(x + 0.24, y + 0.76 - crouch * 0.5, z);
  const armFront = [
    shoulderLeft,
    project(x - 0.5, y + 1.0 + counter * 0.11 - crouch, z - stride * 0.18),
    project(x - 0.24, y + 0.75 - counter * 0.1 - crouch, z - stride * 0.28),
  ];
  const armBack = [
    shoulderRight,
    project(x + 0.5, y + 1.0 - counter * 0.11 - crouch, z + stride * 0.18),
    project(x + 0.24, y + 0.75 + counter * 0.1 - crouch, z + stride * 0.28),
  ];
  const legFront = [
    hipLeft,
    project(x - 0.26, y + 0.34 + Math.max(0, counter) * 0.16, z - stride * 0.28),
    project(x - 0.2, y + 0.04 + Math.max(0, counter) * 0.08, z - stride * 0.48),
  ];
  const legBack = [
    hipRight,
    project(x + 0.26, y + 0.34 + Math.max(0, -counter) * 0.16, z + stride * 0.28),
    project(x + 0.2, y + 0.04 + Math.max(0, -counter) * 0.08, z + stride * 0.48),
  ];
  const limbWidth = Math.max(8, chest.s * 0.018);

  drawLimb(legBack, "#181b22", limbWidth + 2);
  drawLimb(legFront, "#222734", limbWidth + 2);
  drawLimb(armBack, "#1a528c", limbWidth);
  ctx.save();
  ctx.fillStyle = "#1d5d9f";
  ctx.shadowColor = "rgba(22,217,255,0.4)";
  ctx.shadowBlur = Math.max(12, chest.s * 0.04);
  ctx.beginPath();
  ctx.moveTo(shoulderLeft.x, shoulderLeft.y);
  ctx.lineTo(shoulderRight.x, shoulderRight.y);
  ctx.lineTo(hipRight.x, hipRight.y);
  ctx.lineTo(hipLeft.x, hipLeft.y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  drawLimb([neck, chest], "#2e79bd", Math.max(7, chest.s * 0.016));
  drawLimb(armFront, "#2e79bd", limbWidth);

  ctx.fillStyle = "#e7e7e7";
  for (const foot of [legFront[2], legBack[2]]) {
    ctx.beginPath();
    ctx.ellipse(foot.x, foot.y + 2, Math.max(8, foot.s * 0.034), Math.max(3, foot.s * 0.01), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = palette.skin;
  ctx.beginPath();
  ctx.arc(head.x, head.y, Math.max(11, head.s * 0.043), 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#11131d";
  ctx.beginPath();
  ctx.ellipse(head.x, head.y - Math.max(8, head.s * 0.032), Math.max(12, head.s * 0.048), Math.max(5, head.s * 0.019), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = palette.cyanHot;
  ctx.beginPath();
  ctx.moveTo(chest.x - 9, chest.y - 10);
  ctx.lineTo(chest.x, chest.y + 7);
  ctx.lineTo(chest.x + 9, chest.y - 10);
  ctx.strokeStyle = palette.cyanHot;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawObstacle(obstacle) {
  const x = lanes[obstacle.lane] * camera.laneWidth;
  if (obstacle.kind === "gate") {
    drawBox(x - 0.7, 0, obstacle.z, 0.2, 1.65, 0.42, "#4d1f3e");
    drawBox(x + 0.7, 0, obstacle.z, 0.2, 1.65, 0.42, "#4d1f3e");
    drawBox(x, 1.42, obstacle.z, 1.7, 0.24, 0.44, palette.pink);
  } else {
    drawBox(x, 0, obstacle.z, 1.28, 0.76, 0.86, "#6c231c");
    drawBox(x, 0.1, obstacle.z - 0.02, 1.38, 0.16, 0.92, "#9f3426");
    drawBox(x, 0.52, obstacle.z - 0.02, 1.38, 0.16, 0.92, "#9f3426");
  }
}

function drawCloudBlock(cx, cy, label, size, color) {
  const w = Math.max(62, size * (2.4 + label.length * 0.09));
  const h = Math.max(32, size * 0.96);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.shadowColor = color;
  ctx.shadowBlur = size * 0.78;
  ctx.fillStyle = "rgba(6, 16, 22, 0.86)";
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.4, size * 0.045);
  ctx.beginPath();
  ctx.ellipse(-w * 0.22, h * 0.02, w * 0.32, h * 0.42, 0, 0, Math.PI * 2);
  ctx.ellipse(w * 0.03, -h * 0.12, w * 0.38, h * 0.52, 0, 0, Math.PI * 2);
  ctx.ellipse(w * 0.28, h * 0.05, w * 0.3, h * 0.39, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(-w * 0.42, -h * 0.28, w * 0.84, h * 0.58, h * 0.28);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#f7fbff";
  ctx.shadowBlur = size * 0.3;
  ctx.font = `900 ${Math.max(10, Math.min(18, size * 0.34))}px Inter, Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 0, 0);
  ctx.restore();
}

function drawSectionCloudPanel() {
  const section = getNextSection();
  const labels = (sectionCloudLabels[section.id] || [section.title]).slice(0, 3);
  const size = Math.max(22, Math.min(36, width * 0.03));
  const centerX = width * 0.5;
  const centerY = Math.max(86, height * 0.16);
  const offsets = [
    { x: -size * 1.55, y: size * 0.2 },
    { x: 0, y: -size * 0.28 },
    { x: size * 1.55, y: size * 0.2 },
  ];

  for (let i = 0; i < labels.length; i += 1) {
    const color = [palette.cyanHot, palette.amber, palette.pink][i % 3];
    drawCloudBlock(centerX + offsets[i].x, centerY + offsets[i].y, labels[i], size, color);
  }
}

function drawToken(token) {
  const x = lanes[token.lane] * camera.laneWidth;
  const y = 1.05 + Math.sin(token.spin) * 0.12;
  const z = token.z;
  const center = project(x, y, z);
  const r = Math.max(8, Math.min(28, center.s * 0.075));

  ctx.save();
  ctx.translate(center.x, center.y);
  ctx.rotate(token.spin);
  ctx.shadowColor = palette.cyan;
  ctx.shadowBlur = r * 1.8;
  ctx.fillStyle = "rgba(22, 217, 255, 0.72)";
  ctx.strokeStyle = palette.cyanHot;
  ctx.lineWidth = Math.max(2, r * 0.16);
  ctx.beginPath();
  ctx.moveTo(0, -r * 1.35);
  ctx.lineTo(r * 1.15, 0);
  ctx.lineTo(0, r * 1.35);
  ctx.lineTo(-r * 1.15, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#05070a";
  ctx.fillRect(-r * 0.36, -r * 0.08, r * 0.72, r * 0.16);
  ctx.restore();
}

function drawParticles() {
  for (const p of particles) {
    const point = project(p.x, p.y, p.z);
    ctx.globalAlpha = Math.max(0, p.life * 1.8);
    ctx.fillStyle = p.color;
    ctx.fillRect(point.x - 3, point.y - 3, 6, 6);
  }
  ctx.globalAlpha = 1;
}

function drawPostProcessing() {
  const vignette = ctx.createRadialGradient(width * 0.5, height * 0.54, width * 0.18, width * 0.5, height * 0.54, width * 0.7);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(0.72, "rgba(0,0,0,0.2)");
  vignette.addColorStop(1, "rgba(0,0,0,0.72)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(160,221,255,0.028)";
  for (let y = 0; y < height; y += 3) ctx.fillRect(0, y, width, 1);

  ctx.fillStyle = "rgba(255,255,255,0.06)";
  for (let i = 0; i < 22; i += 1) {
    const x = (i * 97 + distance * 1.7) % width;
    const y = camera.ground + Math.sin(i + distance * 0.03) * 6;
    ctx.beginPath();
    ctx.ellipse(x, y, 18 + (i % 4) * 7, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function draw() {
  const t = performance.now();
  ctx.save();
  if (shake > 0) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
  drawBackground(t);
  drawSectionCloudPanel();

  const entities = [
    ...obstacles.map((item) => ({ z: item.z, draw: () => drawObstacle(item) })),
    ...tokens.map((item) => ({ z: item.z, draw: () => drawToken(item) })),
  ].sort((a, b) => b.z - a.z);
  for (const entity of entities) entity.draw();

  drawPlayer(t);
  drawParticles();
  drawPostProcessing();
  ctx.restore();
}

function loop(now) {
  const dt = Math.min(0.033, (now - lastTime) / 1000 || 0);
  lastTime = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

window.addEventListener("resize", resize);
window.addEventListener("keydown", (event) => {
  if (keys.has(event.code)) return;
  keys.add(event.code);
  if (event.code === "KeyP") (gameState === "paused" ? resumeGame() : pauseGame());
  if (gameState !== "playing") return;
  if (event.code === "ArrowLeft" || event.code === "KeyA") moveLane(-1);
  if (event.code === "ArrowRight" || event.code === "KeyD") moveLane(1);
  if (event.code === "Space" || event.code === "KeyW" || event.code === "ArrowUp") jump();
  if (event.code === "ArrowDown" || event.code === "KeyS") slide();
});
window.addEventListener("keyup", (event) => keys.delete(event.code));

let touchStartX = 0;
let touchStartY = 0;
window.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });
window.addEventListener("touchend", (event) => {
  if (gameState !== "playing") return;
  const dx = event.changedTouches[0].clientX - touchStartX;
  const dy = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 24) moveLane(dx > 0 ? 1 : -1);
  else if (dy < -24) jump();
  else if (dy > 24) slide();
}, { passive: true });

ui.start.addEventListener("click", resetGame);
ui.restart.addEventListener("click", resetGame);
ui.pause.addEventListener("click", () => (gameState === "paused" ? resumeGame() : pauseGame()));
ui.closeResume.addEventListener("click", () => (gameState === "paused" ? resumeGame() : closeResume()));
ui.viewResume.addEventListener("click", () => openResume(unlocked.size === resumeSections.length));

resize();
requestAnimationFrame(loop);
