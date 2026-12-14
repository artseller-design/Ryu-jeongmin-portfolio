
// 다크 모드 버튼 선택
const themeToggle = document.querySelector("#theme-toggle");

// 저장된 화면 모드 불러오기
const savedTheme = localStorage.getItem("theme");

// 저장된 모드가 dark라면 다크 모드 적용
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

// 버튼 클릭 이벤트
themeToggle.addEventListener("click", () => {

  // 현재 화면 모드 변경
  document.body.classList.toggle("dark-mode");

  // 현재 모드 확인
  const currentTheme = document.body.classList.contains("dark-mode")
    ? "dark"
    : "light";

  // 브라우저에 모드 저장
  localStorage.setItem("theme", currentTheme);

});


// 햄버거 메뉴 버튼 선택
const menuToggle = document.querySelector("#menu-toggle");

// 메뉴 목록 선택
const navMenu = document.querySelector("#nav-menu");

// 메뉴 버튼 클릭 이벤트
menuToggle.addEventListener("click", () => {

  // 메뉴 열림/닫힘 상태 변경
  const isOpen = navMenu.classList.toggle("active");

  // 메뉴 상태를 접근성 속성에 반영
  menuToggle.setAttribute("aria-expanded", isOpen);

  // 버튼 설명 변경
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "메뉴 닫기" : "메뉴 열기"
  );

});


// 타이핑할 문장
const koreanText = "예술과 행정, 복지와 기술을 연결하는 사람.";
const englishText = "Connecting art, public administration, welfare and technology.";

// HTML 요소 선택
const koreanElement = document.querySelector("#typing-korean");
const englishElement = document.querySelector("#typing-english");

// 글자 입력 속도
const typingSpeed = 100;

// 한글 타이핑 함수
function typeKorean(text, index = 0) {

  // 모든 글자를 입력했으면 영어 타이핑 시작
  if (index >= Array.from(text).length) {
    setTimeout(() => {
      typeEnglish(englishText);
    }, 500);

    return;
  }

  // 한글 글자를 하나씩 추가
  koreanElement.textContent += Array.from(text)[index];

  // 다음 글자 입력
  setTimeout(() => {
    typeKorean(text, index + 1);
  }, typingSpeed);
}

// 영어 타이핑 함수
function typeEnglish(text, index = 0) {

  // 모든 글자를 입력하면 종료
  if (index >= text.length) {
    return;
  }

  // 영어 글자를 하나씩 추가
  englishElement.textContent += text[index];

  // 다음 글자 입력
  setTimeout(() => {
    typeEnglish(text, index + 1);
  }, typingSpeed);
}

// 애니메이션 시작
typeKorean(koreanText);

// HTML 공간 찾기
const projectList = document.querySelector("#project-list");

// 새로운 HTML 요소 만들기
const card = document.createElement("div");

// 카드에 글자 넣기
card.textContent = "첫 번째 JavaScript 카드!";

// HTML 공간에 카드 추가하기
projectList.appendChild(card);

const projects = [
  {
    title: "AI DevCoach",
    category: "AI Development",
    description: "AI 기반 개발 학습 서비스"
  },
  {
    title: "Python Quiz Game",
    category: "Python",
    description: "파이썬으로 만든 퀴즈 게임"
  },
  {
    title: "Docker Workspace",
    category: "Development",
    description: "Docker 개발 환경 구성 프로젝트"
  }
];