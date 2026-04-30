const canvas = document.getElementById("canvas-bg");
const ctx = canvas.getContext("2d");
let W,
  H,
  particles = [];
const PARTICLE_COUNT = 100;
const CONNECTION_DIST = 120;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r = Math.random() * 1.5 + 0.5;
    this.a = Math.random() * 0.4 + 0.1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = W;
    if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H;
    if (this.y > H) this.y = 0;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,255,204,${this.a})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
}

function loop() {
  ctx.clearRect(0, 0, W, H);

  particles.forEach((p) => {
    p.update();
    p.draw();
  });

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < CONNECTION_DIST) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,255,204,${0.1 * (1 - d / CONNECTION_DIST)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(loop);
}

resize();
initParticles();
loop();
window.addEventListener("resize", () => {
  resize();
  initParticles();
});

const phrases = [
  "Backend Developer | C# e .NET",
  "Experiência com APIs REST e SQL",
  "Conhecimento em React e TypeScript",
  "Praticante de Clean Code",
  "Em constante evolução como desenvolvedor",
];

let phraseIndex = 0,
  charIndex = 0,
  deleting = false;
const typingEl = document.querySelector("#typing span");

function typeEffect() {
  const phrase = phrases[phraseIndex];
  if (!deleting) {
    typingEl.textContent = phrase.slice(0, charIndex++);
    if (charIndex > phrase.length) {
      deleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    typingEl.textContent = phrase.slice(0, charIndex--);
    if (charIndex < 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      charIndex = 0;
    }
  }
  setTimeout(typeEffect, deleting ? 35 : 75);
}

typeEffect();

const GITHUB_USERNAME = "elielmumbarra";

const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  "C#": "#178600",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  PHP: "#4F5D95",
  Ruby: "#701516",
  "C++": "#f34b7d",
  C: "#555555",
  Shell: "#89e051",
  Vue: "#41b883",
  Dart: "#00B4AB",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
  default: "#00ffcc",
};

function fmt(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toLocaleString("pt-BR");
}

function animateCount(el, target, isDecimal = false) {
  let cur = 0;
  const step = target / 60;
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = isDecimal
      ? (cur / 1000).toFixed(1) + "K"
      : Math.floor(cur).toLocaleString("pt-BR");
    if (cur >= target) clearInterval(t);
  }, 25);
}

function makeStatCard(label, value, rawNum) {
  const card = document.createElement("div");
  card.className = "stat-card";
  const num = document.createElement("span");
  num.className = "stat-number";
  num.textContent = "0";
  const lbl = document.createElement("span");
  lbl.className = "stat-label";
  lbl.textContent = label;
  card.append(num, lbl);

  new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      if (typeof rawNum === "number") {
        animateCount(num, rawNum);
      } else {
        num.textContent = value;
      }
    },
    { threshold: 0.3 },
  ).observe(card);

  return card;
}

function makeLangBar(name, pct, color) {
  const row = document.createElement("div");
  row.style.cssText =
    "display:grid;grid-template-columns:120px 1fr 48px;align-items:center;gap:12px;";
  row.innerHTML = `
      <span style="font-family:'Share Tech Mono',monospace;font-size:11px;color:#888;letter-spacing:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${name}</span>
      <div style="height:4px;background:rgba(255,255,255,0.05);overflow:hidden;border-radius:2px;">
        <div style="height:100%;width:0;background:${color};border-radius:2px;transition:width 1.2s ease;" data-pct="${pct}"></div>
      </div>
      <span style="font-family:'Share Tech Mono',monospace;font-size:11px;color:${color};text-align:right;">${pct.toFixed(1)}%</span>
    `;
  setTimeout(() => {
    row.querySelector("[data-pct]").style.width = pct + "%";
  }, 300);
  return row;
}

function makeRepoCard(repo) {
  const card = document.createElement("div");
  card.className = "project-card";
  card.style.cursor = "pointer";
  card.onclick = () => window.open(repo.html_url, "_blank");
  const lang = repo.language || "N/A";
  const color = LANG_COLORS[lang] || LANG_COLORS.default;
  card.innerHTML = `
      <div class="project-number">// ${repo.stargazers_count} ★ · ${repo.forks_count} FORKS</div>
      <div class="project-title">${repo.name.toUpperCase()}</div>
      <p class="project-desc">${repo.description || "Sem descrição disponível."}</p>
      <div class="project-tags">
        ${lang !== "N/A" ? `<span class="tag" style="color:${color};border-color:${color}44;background:${color}11;">${lang}</span>` : ""}
        ${
          repo.topics
            ?.slice(0, 2)
            .map((t) => `<span class="tag tag-blue">${t}</span>`)
            .join("") || ""
        }
      </div>
      <span class="project-link">VER NO GITHUB</span>
    `;
  return card;
}

async function loadGitHubStats() {
  const statusEl = document.getElementById("stats-status");
  const loadingEl = document.getElementById("stats-loading");
  const errorEl = document.getElementById("stats-error");
  const gridEl = document.getElementById("stats-grid-real");
  const langsSection = document.getElementById("langs-section");
  const langsGrid = document.getElementById("langs-grid");
  const reposSection = document.getElementById("repos-section");
  const reposGrid = document.getElementById("repos-grid");

  try {
    const userRes = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}`,
    );
    if (!userRes.ok) throw new Error("Usuário não encontrado");
    const user = await userRes.json();

    const reposRes = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=stars&direction=desc`,
    );
    const repos = await reposRes.json();

    if (!Array.isArray(repos)) throw new Error("Erro ao buscar repositórios");

    const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
    const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);
    const publicRepos = user.public_repos;
    const followers = user.followers;

    const langCount = {};
    repos.forEach((r) => {
      if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
    });

    loadingEl.style.display = "none";
    gridEl.style.display = "grid";
    statusEl.textContent = `DADOS AO VIVO — @${GITHUB_USERNAME}`;

    const statsData = [
      { label: "REPOSITÓRIOS PÚBLICOS", value: publicRepos },
      { label: "TOTAL DE ESTRELAS ★", value: totalStars },
      { label: "TOTAL DE FORKS", value: totalForks },
      { label: "SEGUIDORES", value: followers },
      { label: "SEGUINDO", value: user.following },
      { label: "GISTS PÚBLICOS", value: user.public_gists },
    ];

    statsData.forEach(({ label, value }) => {
      gridEl.appendChild(makeStatCard(label, fmt(value), value));
    });

    const totalLangRepos = Object.values(langCount).reduce((a, b) => a + b, 0);
    const sortedLangs = Object.entries(langCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    if (sortedLangs.length > 0) {
      langsSection.style.display = "block";
      sortedLangs.forEach(([name, count]) => {
        const pct = (count / totalLangRepos) * 100;
        const color = LANG_COLORS[name] || LANG_COLORS.default;
        langsGrid.appendChild(makeLangBar(name, pct, color));
      });
    }

    const topRepos = repos
      .filter((r) => !r.fork && r.stargazers_count > 0)
      .slice(0, 6);

    if (topRepos.length > 0) {
      reposSection.style.display = "block";
      topRepos.forEach((r) => reposGrid.appendChild(makeRepoCard(r)));
    }
  } catch (err) {
    loadingEl.style.display = "none";
    errorEl.style.display = "block";
    statusEl.textContent = "ERRO NA CONEXÃO COM GITHUB";
    console.error("GitHub API error:", err);
  }
}

loadGitHubStats();

const counterEls = document.querySelectorAll("[data-target]");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      const isShort = el.dataset.format === "short";
      let current = 0;
      const step = target / 60;
      const interval = setInterval(() => {
        current = Math.min(current + step, target);
        if (isShort && current >= 1000) {
          el.textContent = (current / 1000).toFixed(1) + "K";
        } else {
          el.textContent = Math.floor(current).toLocaleString("pt-BR");
        }
        if (current >= target) clearInterval(interval);
      }, 25);
      observer.unobserve(el);
    });
  },
  { threshold: 0.3 },
);
counterEls.forEach((el) => observer.observe(el));

document.querySelectorAll(".tech-card").forEach((card) => {
  const fill = card.querySelector(".skill-fill");
  const width = getComputedStyle(fill).getPropertyValue("--skill-width").trim();
  card.addEventListener("mouseenter", () => {
    fill.style.width = width;
  });
  card.addEventListener("mouseleave", () => {
    fill.style.width = "0";
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
