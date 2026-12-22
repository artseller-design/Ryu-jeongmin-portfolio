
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

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
  });
});

const koreanText = "예술과 행정, 복지와 기술을 연결하는 사람.";
const englishText = "Connecting art, public administration, welfare and technology.";
const koreanElement = document.querySelector("#typing-korean");
const englishElement = document.querySelector("#typing-english");
const typingSpeed = 100;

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

typeKorean(koreanText);

const galleryPhotos = Array.from({ length: 8 }, (_, index) => ({
  src: `assets/gallery/photo-${String(index + 1).padStart(2, "0")}.jpg?v=20261222`,
  alt: `류정민 사진 ${index + 1}`
}));
const gallery = document.querySelector(".hero-gallery");
const galleryImage = document.querySelector("#gallery-image");
const gallerySweep = document.querySelector(".gallery-sweep");
let galleryIndex = 0;
let galleryTimer;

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
      galleryIndex = index;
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
  clearInterval(galleryTimer);
  galleryTimer = setInterval(() => {
    showGalleryPhoto((galleryIndex + 1) % galleryPhotos.length);
  }, 3200);
}

gallery.addEventListener("mouseenter", () => clearInterval(galleryTimer));
gallery.addEventListener("mouseleave", startGallery);
gallery.addEventListener("focusin", () => clearInterval(galleryTimer));
gallery.addEventListener("focusout", startGallery);

function triggerGallerySweep() {
  gallerySweep.classList.remove("is-sweeping");
  void gallerySweep.offsetWidth;
  gallerySweep.classList.add("is-sweeping");
}

gallerySweep.addEventListener("animationend", () => {
  gallerySweep.classList.remove("is-sweeping");
});

let gallerySweepTimer;

function startGallerySweep() {
  clearInterval(gallerySweepTimer);
  triggerGallerySweep();
  gallerySweepTimer = setInterval(triggerGallerySweep, 4200);
}

gallery.addEventListener("mouseenter", () => clearInterval(gallerySweepTimer));
gallery.addEventListener("mouseleave", startGallerySweep);
gallery.addEventListener("focusin", () => clearInterval(gallerySweepTimer));
gallery.addEventListener("focusout", startGallerySweep);

startGallery();
startGallerySweep();

const projectList = document.querySelector("#project-list");
const githubUsername = "artseller-design";
const projectAccents = ["sage", "sand", "clay"];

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
  const card = document.createElement("a");
  card.className = `project-card project-${projectAccents[index % projectAccents.length]}`;
  card.href = repository.html_url;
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
  category.textContent = repository.language || "GitHub Repository";

  const title = document.createElement("h3");
  title.textContent = repository.name;

  const description = document.createElement("span");
  description.textContent = repository.description || "설명이 아직 없습니다.";

  body.append(category, title, description);
  card.append(top, body);

  return card;
}

async function loadGitHubProjects() {
  renderProjectState("loading");

  try {
    const response = await fetch(
      `https://api.github.com/users/${githubUsername}/repos?sort=updated&direction=desc&per_page=6&type=owner`,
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
    const visibleRepositories = repositories
      .filter((repository) => !repository.fork && !repository.archived)
      .slice(0, 6);

    projectList.replaceChildren();
    projectList.className = "";
    projectList.setAttribute("aria-busy", "false");

    if (visibleRepositories.length === 0) {
      renderProjectState("empty");
      return;
    }

    visibleRepositories.forEach((repository, index) => {
      projectList.appendChild(createProjectCard(repository, index));
    });
  } catch (error) {
    console.error(error);
    renderProjectState("error");
  }
}

loadGitHubProjects();

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = contactForm.elements.name.value.trim();
  formStatus.textContent = `${name}님, 메시지가 정상적으로 접수되었습니다.`;
  contactForm.reset();
});