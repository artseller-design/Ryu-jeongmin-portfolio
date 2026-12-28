const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = document.querySelector("#theme-label");
const savedTheme = localStorage.getItem("theme");

const applyTheme = (theme) => {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeLabel.textContent = isDark ? "Light" : "Dark";
  themeToggle.setAttribute("aria-label", isDark ? "라이트 모드 전환" : "다크 모드 전환");
};

applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});

const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
});

navMenu.addEventListener("click", (event) => {
  const link = event.target.closest("a");

  if (!link || !navMenu.contains(link)) {
    return;
  }

  navMenu.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "메뉴 열기");
});

const koreanText = "예술과 행정, 복지와 기술을 연결하는 사람.";
const englishText = "Connecting art, public administration, welfare and technology.";
const koreanElement = document.querySelector("#typing-korean");
const englishElement = document.querySelector("#typing-english");
const signatureElement = document.querySelector("#hero-signature");
const typingSpeed = 100;
const signatureText = "Ryu Jeongmin";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function typeKorean(text, index = 0) {
  if (index >= Array.from(text).length) {
    setTimeout(() => typeEnglish(englishText), 500);
    return;
  }

  koreanElement.textContent += Array.from(text)[index];
  setTimeout(() => typeKorean(text, index + 1), typingSpeed);
}

function typeEnglish(text, index = 0) {
  if (index >= text.length) {
    return;
  }

  englishElement.textContent += text[index];
  setTimeout(() => typeEnglish(text, index + 1), typingSpeed);
}

function typeSignature(text, index = 0) {
  if (index >= text.length) {
    return;
  }

  signatureElement.textContent += text[index];
  setTimeout(() => typeSignature(text, index + 1), 120);
}

typeKorean(koreanText);

if (reduceMotion.matches) {
  signatureElement.textContent = signatureText;
} else {
  typeSignature(signatureText);
}

const STATE = {
  scrollFrame: null,
  galleryIndex: 0,
  galleryTimer: null,
  gallerySweepTimer: null
};
const header = document.querySelector("header");
const backToTopButton = document.querySelector("#back-to-top");
const navScrollThreshold = 60;
const backToTopScrollThreshold = 300;
const particleObserverThreshold = 0.1;

function updateScrollUI() {
  const scrollPosition = window.scrollY;
  const hasScrolledPastNavThreshold = scrollPosition >= navScrollThreshold;
  const shouldShowBackToTop = scrollPosition >= backToTopScrollThreshold;

  header.classList.toggle("scrolled", hasScrolledPastNavThreshold);
  backToTopButton.classList.toggle("visible", shouldShowBackToTop);
  backToTopButton.setAttribute("aria-hidden", String(!shouldShowBackToTop));
  backToTopButton.tabIndex = shouldShowBackToTop ? 0 : -1;
}

window.addEventListener("scroll", () => {
  if (STATE.scrollFrame) {
    return;
  }

  STATE.scrollFrame = requestAnimationFrame(() => {
    updateScrollUI();
    STATE.scrollFrame = null;
  });
}, { passive: true });

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: reduceMotion.matches ? "auto" : "smooth"
  });
});

updateScrollUI();

function createParticleSystem(section, canvas, originXRatio) {
  const context = canvas.getContext("2d");
  let particles = [];
  let animationFrame;
  let burstTimer;
  let width = 0;
  let height = 0;

  function resizeCanvas() {
    const bounds = section.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function createBurst() {
    const originX = width * originXRatio;
    const originY = height * 0.72;
    const particleCount = width < 768 ? 92 : 150;

    particles = Array.from({ length: particleCount }, (_, index) => {
      const angle = (Math.PI * 2 * index) / particleCount + Math.random() * 0.2;
      const speed = 1.6 + Math.random() * 3.8;
      const velocityX = Math.cos(angle) * speed;
      const velocityY = Math.sin(angle) * speed;
      const life = Math.random() * 48;
      const x = originX + velocityX * life;
      const y = originY + velocityY * life;

      return {
        x,
        y,
        previousX: x - velocityX,
        previousY: y - velocityY,
        velocityX,
        velocityY,
        life,
        maxLife: 126 + Math.random() * 116,
        size: 1 + Math.random() * 2.6,
        glow: Math.random() > 0.72
      };
    });
  }

  function drawParticles() {
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";

    const originX = width * originXRatio;
    const originY = height * 0.72;
    const sourceGlow = context.createRadialGradient(
      originX,
      originY,
      0,
      originX,
      originY,
      Math.min(width, height) * 0.11
    );
    sourceGlow.addColorStop(0, "rgba(114, 214, 255, 0.28)");
    sourceGlow.addColorStop(0.32, "rgba(23, 105, 170, 0.12)");
    sourceGlow.addColorStop(1, "rgba(23, 105, 170, 0)");
    context.fillStyle = sourceGlow;
    context.beginPath();
    context.arc(
      originX,
      originY,
      Math.min(width, height) * 0.11,
      0,
      Math.PI * 2
    );
    context.fill();

    particles.forEach((particle) => {
      particle.previousX = particle.x;
      particle.previousY = particle.y;
      particle.x += particle.velocityX;
      particle.y += particle.velocityY;
      particle.velocityX *= 0.997;
      particle.velocityY = particle.velocityY * 0.997 + 0.0005;
      particle.life += 1;

      const progress = particle.life / particle.maxLife;
      const opacity = Math.sin(Math.PI * Math.min(progress, 1)) * 0.72;

      if (opacity <= 0) {
        return;
      }

      context.beginPath();
      context.moveTo(particle.previousX, particle.previousY);
      context.lineTo(particle.x, particle.y);
      context.strokeStyle = `rgba(90, 193, 239, ${opacity})`;
      context.lineWidth = particle.size * 0.55;
      context.stroke();

      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fillStyle = `rgba(114, 214, 255, ${opacity})`;
      context.fill();

      if (particle.glow) {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size * 3.2, 0, Math.PI * 2);
        context.fillStyle = `rgba(185, 239, 255, ${opacity * 0.18})`;
        context.fill();
      }
    });

    particles = particles.filter((particle) => particle.life < particle.maxLife);

    if (particles.length > 0) {
      animationFrame = requestAnimationFrame(drawParticles);
    }
  }

  function startBurst() {
    cancelAnimationFrame(animationFrame);
    createBurst();
    drawParticles();
  }

  function start() {
    if (reduceMotion.matches) {
      return;
    }

    resizeCanvas();
    startBurst();
    clearInterval(burstTimer);
    burstTimer = setInterval(startBurst, 3200);
  }

  function stop() {
    cancelAnimationFrame(animationFrame);
    clearInterval(burstTimer);
    context.clearRect(0, 0, width, height);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        start();
      } else {
        stop();
      }
    },
    { threshold: particleObserverThreshold }
  );

  observer.observe(section);
  window.addEventListener("resize", resizeCanvas);

  return { start, stop };
}

const aboutParticles = createParticleSystem(
  document.querySelector("#about"),
  document.querySelector(".about-particles"),
  0.78
);
const contactParticles = createParticleSystem(
  document.querySelector("#contact"),
  document.querySelector(".contact-particles"),
  0.22
);

reduceMotion.addEventListener("change", () => {
  aboutParticles.stop();
  contactParticles.stop();
  if (!reduceMotion.matches) {
    aboutParticles.start();
    contactParticles.start();
  }
});

const galleryPhotos = Array.from({ length: 8 }, (_, index) => ({
  src: `assets/gallery/photo-${String(index + 1).padStart(2, "0")}.jpg?v=20261222`,
  alt: `류정민 사진 ${index + 1}`
}));
const gallery = document.querySelector(".hero-gallery");
const galleryImage = document.querySelector("#gallery-image");
const gallerySweep = document.querySelector(".gallery-sweep");


const galleryPreloads = galleryPhotos.map((photo) => {
  const preload = new Image();
  const promise = new Promise((resolve, reject) => {
    preload.onload = () => resolve(preload);
    preload.onerror = () => reject(new Error(`사진을 불러오지 못했습니다: ${photo.src}`));
  });
  preload.src = photo.src;
  return promise;
});

async function showGalleryPhoto(index) {
  galleryImage.classList.add("is-changing");

  try {
    await galleryPreloads[index];

    setTimeout(() => {
      STATE.galleryIndex = index;
      galleryImage.src = galleryPhotos[index].src;
      galleryImage.alt = galleryPhotos[index].alt;

      requestAnimationFrame(() => {
        galleryImage.classList.remove("is-changing");
      });
    }, 350);
  } catch (error) {
    console.error(error);
    galleryImage.classList.remove("is-changing");
  }
}

function startGallery() {
  clearInterval(STATE.galleryTimer);
  STATE.galleryTimer = setInterval(() => {
    showGalleryPhoto((STATE.galleryIndex + 1) % galleryPhotos.length);
  }, 3200);
}

gallery.addEventListener("mouseenter", () => clearInterval(STATE.galleryTimer));
gallery.addEventListener("mouseleave", startGallery);
gallery.addEventListener("focusin", () => clearInterval(STATE.galleryTimer));
gallery.addEventListener("focusout", startGallery);

function triggerGallerySweep() {
  gallerySweep.classList.remove("is-sweeping");
  void gallerySweep.offsetWidth;
  gallerySweep.classList.add("is-sweeping");
}

gallerySweep.addEventListener("animationend", () => {
  gallerySweep.classList.remove("is-sweeping");
});

function startGallerySweep() {
  clearInterval(STATE.gallerySweepTimer);
  triggerGallerySweep();
  STATE.gallerySweepTimer = setInterval(triggerGallerySweep, 4200);
}

gallery.addEventListener("mouseenter", () => clearInterval(STATE.gallerySweepTimer));
gallery.addEventListener("mouseleave", startGallerySweep);
gallery.addEventListener("focusin", () => clearInterval(STATE.gallerySweepTimer));
gallery.addEventListener("focusout", startGallerySweep);

startGallery();
startGallerySweep();

const projectList = document.querySelector("#project-list");
const githubUsername = "artseller-design";
const projectAccents = ["sage", "sand", "clay"];
const projectOrder = [
  "Ryu-jeongmin-portfolio",
  "mini_npu_complete",
  "docker-workspace",
  "all-in-one",
  "python-quiz-game",
  "changwon-weather-analysis"
];

function renderProjectState(type) {
  projectList.replaceChildren();
  projectList.className = `project-state-${type}`;
  projectList.setAttribute("aria-busy", type === "loading" ? "true" : "false");
  projectList.setAttribute("aria-live", "polite");

  const state = document.createElement("div");
  state.className = "project-state";

  if (type === "loading") {
    const spinner = document.createElement("span");
    spinner.className = "loading-spinner";
    spinner.setAttribute("aria-hidden", "true");

    const text = document.createElement("p");
    text.textContent = "프로젝트를 불러오는 중...";

    state.append(spinner, text);
  } else if (type === "empty") {
    const icon = document.createElement("span");
    icon.className = "state-icon";
    icon.textContent = "◇";
    icon.setAttribute("aria-hidden", "true");

    const title = document.createElement("h3");
    title.textContent = "표시할 프로젝트가 없습니다.";

    const text = document.createElement("p");
    text.textContent = "공개 저장소가 추가되면 이곳에 표시됩니다.";

    state.append(icon, title, text);
  } else {
    const icon = document.createElement("span");
    icon.className = "state-icon";
    icon.textContent = "!";
    icon.setAttribute("aria-hidden", "true");

    const title = document.createElement("h3");
    title.textContent = "프로젝트를 불러오지 못했습니다.";

    const text = document.createElement("p");
    text.textContent = "네트워크 연결을 확인하고 다시 시도해 주세요.";

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.textContent = "다시 시도";
    retryButton.addEventListener("click", loadGitHubProjects);

    state.append(icon, title, text, retryButton);
  }

  projectList.appendChild(state);
}

function createProjectCard(repository, index) {
  const { html_url, language, name } = repository;
  const article = document.createElement("article");
  article.className = `project-card project-${projectAccents[index % projectAccents.length]}`;

  const card = document.createElement("a");
  card.className = "project-card-link";
  card.href = html_url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";

  const top = document.createElement("div");
  top.className = "project-top";

  const number = document.createElement("span");
  number.textContent = String(index + 1).padStart(2, "0");

  const arrow = document.createElement("span");
  arrow.className = "project-arrow";
  arrow.textContent = "↗";
  arrow.setAttribute("aria-hidden", "true");

  top.append(number, arrow);

  const body = document.createElement("div");

  const category = document.createElement("p");
  category.textContent = language || "GitHub Repository";

  const title = document.createElement("h3");
  title.textContent = name;

  body.append(category, title);
  card.append(top, body);
  article.appendChild(card);

  return article;
}

async function loadGitHubProjects() {
  renderProjectState("loading");

  try {
    const response = await fetch(
      `https://api.github.com/users/${githubUsername}/repos?sort=updated&direction=desc&per_page=100&type=owner`,
      {
        headers: {
          Accept: "application/vnd.github+json"
        }
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API 오류: ${response.status}`);
    }

    const repositories = await response.json();
    const repositoriesByName = new Map(
      repositories
        .filter((repository) => !repository.fork && !repository.archived)
        .map((repository) => [repository.name, repository])
    );
    const visibleRepositories = projectOrder
      .map((name) => repositoriesByName.get(name))
      .filter(Boolean);

    projectList.replaceChildren();
    projectList.className = "";
    projectList.setAttribute("aria-busy", "false");

    if (visibleRepositories.length === 0) {
      renderProjectState("empty");
      return;
    }

    const projectCards = visibleRepositories.map(createProjectCard);
    projectList.append(...projectCards);
  } catch (error) {
    console.error(error);
    renderProjectState("error");
  }
}

loadGitHubProjects();

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const formFields = ["name", "email", "message"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getFieldError(field) {
  const value = field.value.trim();

  if (!value) {
    return {
      name: "이름을 입력해 주세요.",
      email: "이메일을 입력해 주세요.",
      message: "메시지를 입력해 주세요."
    }[field.name];
  }

  if (field.name === "email" && !emailPattern.test(value)) {
    return "올바른 이메일 형식으로 입력해 주세요.";
  }

  return "";
}

function validateField(field) {
  const error = getFieldError(field);
  const errorElement = document.querySelector(`#${field.name}-error`);

  field.setAttribute("aria-invalid", String(Boolean(error)));
  errorElement.textContent = error;

  return !error;
}

formFields.forEach((fieldName) => {
  const field = contactForm.elements[fieldName];
  field.addEventListener("input", () => {
    validateField(field);
    formStatus.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isValid = formFields
    .map((fieldName) => validateField(contactForm.elements[fieldName]))
    .every(Boolean);

  if (!isValid) {
    formStatus.textContent = "입력 내용을 확인해 주세요.";
    const firstInvalidField = contactForm.querySelector('[aria-invalid="true"]');
    firstInvalidField.focus();
    return;
  }

  const name = contactForm.elements.name.value.trim();
  formStatus.textContent = `${name}님, 메시지가 정상적으로 접수되었습니다.`;
  contactForm.reset();

  formFields.forEach((fieldName) => {
    contactForm.elements[fieldName].removeAttribute("aria-invalid");
  });
});


// textContent 활용
const signature = document.querySelector("#hero-signature");

if (signature) {
  signature.textContent = "Ryu Jeongmin";
}

// innerHTML 활용
const aboutContent = document.querySelector(".about-content");

if (aboutContent) {
  aboutContent.innerHTML = `
    <p class="about-lead">
      예술의 감수성과 행정의 구조를 이해합니다.
    </p>
    <p>
      복지와 기술의 접점에서 사람에게 필요한 경험을 설계합니다.
    </p>
  `;
}