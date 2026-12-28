# Ryu Jeongmin | Personal Portfolio

**HTML5 · CSS3 · Vanilla JavaScript · GitHub REST API**

> 나를 소개하고 다양한 경험과 역량을 공유하는 반응형 개인 포트폴리오 웹사이트

---

# 목차

1. 프로젝트 개요
2. 프로젝트 제작 목적
3. 개발 환경 및 기술 스택
4. 주요 기능
5. HTML 문서 구조 및 시맨틱 마크업
6. CSS 스타일링 및 반응형 웹
7. JavaScript DOM 및 이벤트 처리
8. 주요 인터랙션 기능
9. 폼 유효성 검사
10. ES6+ 문법 및 배열 메서드
11. GitHub REST API 연동
12. 상태 관리와 화면 렌더링
13. 웹 접근성 및 사용자 경험
14. 프로젝트 폴더 구조
15. 실행 방법
16. 테스트 및 확인 항목
17. 구현 범위 및 제외 기능
18. 프로젝트 학습 성과
19. 프로젝트 정보

---

# 1. 프로젝트 개요

## 1.1 프로젝트 소개

본 프로젝트는 HTML5, CSS3, Vanilla JavaScript를 활용하여 처음부터 제작한 개인 포트폴리오 웹사이트이다.

개인의 소개와 역량, 프로젝트 경험 및 활동을 효과적으로 전달하기 위해 Hero, About, Skills, Projects, Contact, Footer 영역으로 구성하였다.

별도의 프런트엔드 프레임워크 없이 순수 HTML, CSS, JavaScript를 사용하여 웹페이지의 구조와 디자인, 사용자 인터랙션을 구현하였다.

또한 GitHub REST API를 연동하여 공개 저장소 데이터를 가져오고, 데이터를 요청하는 과정에서 발생하는 로딩, 성공, 오류, 빈 상태를 구분하여 화면에 표시하도록 구성하였다.

## 1.2 프로젝트 기본 정보

| 항목 | 내용 |
|---|---|
| 분야 | AI/SW 기초 |
| 구분 | 웹 기초와 프런트엔드 |
| 학습시간 | 80시간 |
| 필수/선택 | 필수 |
| 과제명 | 나를 소개하는 웹페이지 처음부터 만들기 |
| 프로젝트명 | Ryu Jeongmin Personal Portfolio |
| 개발 언어 | HTML5, CSS3, JavaScript |
| 개발 환경 | Visual Studio Code |
| API | GitHub REST API |
| 버전 관리 | Git, GitHub |
| 로컬 실행 | Live Server |
| 실행 브라우저 | Google Chrome |

## 1.3 프로젝트 핵심 구현 내용

- HTML 시맨틱 태그를 활용한 웹페이지 구조 설계
- CSS Flexbox와 Grid를 활용한 레이아웃 구성
- 다양한 화면 크기에 대응하는 반응형 웹 구현
- JavaScript DOM 조작과 이벤트 처리
- GitHub REST API를 활용한 외부 데이터 연동
- LocalStorage를 활용한 다크 모드 설정 저장
- 사용자 이벤트에 따른 상태 변경과 DOM 업데이트
- API 로딩, 성공, 오류 및 빈 상태 처리

---

# 2. 프로젝트 제작 목적

## 2.1 웹페이지 구조 설계

HTML5의 시맨틱 요소를 활용하여 웹페이지의 영역과 콘텐츠를 의미에 맞게 구분하고 구조화한다.

## 2.2 반응형 웹 디자인 구현

CSS의 Flexbox와 Grid, 미디어쿼리를 활용하여 모바일, 태블릿, 데스크톱 환경에서 콘텐츠가 적절하게 배치되도록 구현한다.

## 2.3 JavaScript 기초 개념 학습

DOM 요소 선택, 이벤트 등록, 클래스 변경, 텍스트 수정 등을 통해 사용자의 동작에 반응하는 웹페이지를 구현한다.

## 2.4 외부 API 연동

GitHub REST API를 활용하여 실제 공개 저장소 데이터를 가져오고 비동기 데이터 처리 과정을 이해한다.

## 2.5 상태 관리와 렌더링 이해

사용자 이벤트에 따라 내부 상태가 변경되고, 변경된 상태가 DOM 조작을 통해 화면에 반영되는 과정을 구현한다.

**사용자 이벤트 → 상태 변경 → DOM 업데이트 → 화면 변화**

---

# 3. 개발 환경 및 기술 스택

## 3.1 개발 환경

| 항목 | 사용 도구 및 기술 |
|---|---|
| 운영체제 | Windows |
| 코드 편집기 | Visual Studio Code |
| 로컬 웹 서버 | Live Server |
| 브라우저 | Google Chrome |
| 버전 관리 | Git |
| 원격 저장소 | GitHub |

## 3.2 기술 스택

| 기술 | 주요 활용 내용 |
|---|---|
| HTML5 | 웹페이지 구조 및 시맨틱 마크업 |
| CSS3 | 디자인, 레이아웃, 반응형 스타일 |
| JavaScript ES6+ | DOM 조작, 이벤트 처리, 배열 메서드, 비동기 처리 |
| DOM API | HTML 요소 선택 및 조작 |
| Fetch API | 외부 데이터 요청 |
| GitHub REST API | 공개 저장소 정보 조회 |
| LocalStorage | 다크 모드 설정 저장 |
| Canvas API | 배경 입자 애니메이션 구현 |
| Intersection Observer API | 화면 노출 여부 확인 |
| Visual Studio Code | 코드 작성 및 개발 |
| Live Server | 로컬 웹페이지 실행 |
| Git / GitHub | 소스 코드 관리 |

## 3.3 개발 제약 조건 및 원칙

본 프로젝트는 과제에서 제시한 개발 환경과 제약 조건에 따라 순수 HTML, CSS, JavaScript를 중심으로 제작하였다.

- React 사용하지 않음
- Vue 사용하지 않음
- Angular 사용하지 않음
- jQuery 사용하지 않음
- Bootstrap 사용하지 않음
- Tailwind CSS 사용하지 않음
- HTML, CSS, JavaScript 파일 분리
- JavaScript에서 `const`, `let` 사용
- HTML 인라인 `onclick` 대신 `addEventListener()` 사용
- 인라인 CSS 대신 외부 스타일시트 사용
- 공통 스타일은 CSS 변수로 관리
- 사용자 이벤트에 따른 화면 변화는 JavaScript로 처리

---

# 4. 주요 기능

| 기능 | 구현 내용 | 활용 기술 |
|---|---|---|
| 반응형 화면 | 화면 크기에 따라 콘텐츠와 메뉴 배치 조정 | CSS Media Query |
| 모바일 메뉴 | 햄버거 버튼으로 내비게이션 표시 및 닫기 | addEventListener(), classList |
| 다크 모드 | 라이트·다크 테마 전환 및 설정 유지 | classList, LocalStorage |
| 부드러운 스크롤 | 메뉴 선택 시 해당 섹션으로 이동 | 앵커, JavaScript |
| 스크롤 헤더 | 스크롤 위치에 따라 헤더 스타일 변경 | scroll 이벤트 |
| 최상단 이동 | 일정 위치 이상 스크롤하면 상단 이동 버튼 표시 | scroll 이벤트 |
| 등장 애니메이션 | 화면에 들어오는 요소의 표시 효과 | Intersection Observer |
| 타이핑 효과 | 텍스트가 순차적으로 나타나는 효과 | JavaScript |
| 배경 시각 효과 | Canvas를 이용한 입자 효과 | Canvas API |
| 작품 갤러리 | 이미지 중심의 작품 및 활동 콘텐츠 표시 | HTML, CSS, JavaScript |
| 문의 폼 | 입력값 확인 및 오류 메시지 표시 | input, submit 이벤트 |
| GitHub 저장소 조회 | 공개 저장소 데이터를 가져와 화면에 표시 | Fetch API, async/await |

---

# 5. HTML 문서 구조 및 시맨틱 마크업

## 5.1 시맨틱 HTML

웹페이지의 각 영역이 어떤 역할을 하는지 명확하게 표현하기 위해 시맨틱 요소를 사용하였다.

| HTML 요소 | 역할 |
|---|---|
| `<header>` | 사이트 상단 및 주요 헤더 영역 |
| `<nav>` | 페이지 내 주요 이동 메뉴 |
| `<main>` | 페이지의 핵심 콘텐츠 |
| `<section>` | 자기소개, 활동, 작품 등 주제별 콘텐츠 |
| `<article>` | 독립적인 콘텐츠 구성 |
| `<footer>` | 하단 정보 및 관련 링크 |
| `<form>` | 사용자 입력 폼 |
| `<label>` | 입력 항목 설명 |
| `<figure>` | 이미지 콘텐츠 구성 |

시맨틱 요소를 사용하면 문서 구조를 이해하기 쉽고, 유지보수와 웹 접근성 측면에서도 도움이 된다.

## 5.2 주요 섹션 구성

| 섹션 | 주요 콘텐츠 |
|---|---|
| Hero | 인사말, 자기소개, CTA 버튼 |
| About | 자기소개 및 프로필 이미지 |
| Skills | 개인 역량 및 기술 분야 |
| Projects | GitHub API 기반 프로젝트 목록 |
| Contact | 이름, 이메일, 메시지 입력 폼 |
| Footer | 저작권 및 관련 링크 |

## 5.3 내비게이션 앵커 링크

각 메뉴를 클릭하면 해당 섹션으로 이동할 수 있도록 앵커 링크를 구성하였다.

```html
<a href="#home">Home</a>
<a href="#about">About</a>
<a href="#skills">Skills</a>
<a href="#projects">Projects</a>
<a href="#contact">Contact</a>
```

## 5.4 이미지 대체 텍스트

이미지에 의미 있는 `alt` 속성을 적용하여 이미지가 표시되지 않는 상황에서도 콘텐츠의 의미를 전달하도록 하였다.

## 5.5 폼 Label 연결

입력 요소와 Label을 `for` 및 `id` 속성으로 연결하여 입력 항목을 명확하게 구분하도록 구성하였다.

---

# 6. CSS 스타일링 및 반응형 웹

## 6.1 CSS 변수 관리

공통으로 사용하는 색상, 폰트 및 레이아웃 관련 값을 `:root`에 CSS 사용자 정의 속성으로 선언하고 `var()`를 통해 재사용한다.

```css
:root {
  --bg: #f3f0e7;
  --surface: #fffdf8;
  --text: #22251f;
  --muted: #70736b;
  --accent: #5f6944;
  --accent-soft: #dce1cf;
  --border: #d8d5ca;
}
```

CSS 변수로 공통 값을 관리하면 색상이나 폰트를 수정할 때 여러 선택자를 일일이 변경하지 않아도 된다. 이를 통해 스타일의 일관성과 유지보수성을 높일 수 있다.

## 6.2 Flexbox

Flexbox는 한 방향을 기준으로 요소를 배치하는 1차원 레이아웃 방식이다.

```css
nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```

주요 활용 목적:

- 로고와 메뉴 정렬
- 요소 사이 간격 조절
- 가로 및 세로 방향 배치
- 화면 크기에 따른 정렬 변경

## 6.3 CSS Grid

Grid는 행과 열을 활용하는 2차원 레이아웃 방식이다.

```css
#project-list {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 18px;
}
```

주요 활용 목적:

- 카드 형태의 콘텐츠 배치
- 화면 너비에 따른 열 개수 조정
- 일정한 간격 유지
- 유연한 반응형 레이아웃 구성

## 6.4 Flexbox와 Grid 비교

| 구분 | Flexbox | Grid |
|---|---|---|
| 레이아웃 | 1차원 | 2차원 |
| 배치 방향 | 행 또는 열 | 행과 열 |
| 주요 목적 | 요소 정렬 | 콘텐츠 영역 배치 |
| 활용 예시 | 내비게이션 | 프로젝트 카드 |

## 6.5 반응형 디자인

모바일, 태블릿, 데스크톱 등 다양한 화면 크기에서 웹사이트가 정상적으로 표시되도록 반응형 디자인을 적용하였다.

주요 고려 요소:

- 화면 너비에 따른 콘텐츠 배치
- 모바일 내비게이션
- 이미지 크기 조정
- 텍스트 가독성
- 카드 레이아웃 변경
- 버튼과 입력 요소의 사용성

## 6.6 모바일 퍼스트(Mobile First) 설계

모바일 퍼스트는 작은 화면을 기준으로 기본 CSS를 먼저 작성하고, 화면 크기가 커질수록 추가 스타일을 적용하는 설계 방식이다.

- **적응 우선:** 모바일 환경에서 콘텐츠를 먼저 배치하고 태블릿과 데스크톱 화면으로 확장한다.
- **성능 고려:** 모바일에 필요한 기본 스타일을 우선 적용하고 큰 화면에 필요한 스타일만 미디어쿼리로 추가하여 불필요한 스타일 재정의를 줄인다.
- **진입점 단순화:** 모바일 기준의 기본 스타일을 중심으로 작성하여 화면 크기에 따른 중복 스타일 작성을 줄인다.
- **반응형 확장:** `@media (min-width: 768px)`를 활용하여 768px 이상의 화면에 추가 스타일을 적용한다.

## 6.7 다크 모드 스타일

다크 모드는 `body.dark-mode` 클래스를 기준으로 스타일을 전환한다.

기본 테마와 다크 테마에서 색상 변수를 재정의하거나 관련 선택자에 스타일을 적용해 페이지 전반의 색상 대비를 조정한다.

## 6.8 Hover 및 Transition

버튼과 프로젝트 카드에 마우스를 올렸을 때 시각적인 변화가 나타나도록 Hover 및 Transition 효과를 적용하였다.

이를 통해 사용자에게 인터랙션 가능한 요소를 시각적으로 전달한다.

---

# 7. JavaScript DOM 및 이벤트 처리

## 7.1 JavaScript 파일 연결

HTML 문서에 외부 JavaScript 파일을 `defer` 속성과 함께 연결한다.

```html
<script src="js/main.js" defer></script>
```

`defer`는 HTML 문서의 파싱이 완료된 후 JavaScript를 실행하도록 한다.

## 7.2 변수 선언

`var` 대신 `const`와 `let`을 사용한다.

```javascript
const themeToggle = document.querySelector("#theme-toggle");
let isMenuOpen = false;
```

- `const`: 재할당하지 않는 변수
- `let`: 값이 변경될 수 있는 변수

## 7.3 DOM 요소 선택

`querySelector()`와 `querySelectorAll()`을 활용하여 HTML 요소를 선택한다.

```javascript
const themeToggle = document.querySelector("#theme-toggle");
const navMenu = document.querySelector("#nav-menu");
```

- `querySelector()`: 조건에 맞는 첫 번째 요소 선택
- `querySelectorAll()`: 조건에 맞는 모든 요소 선택

## 7.4 DOM 콘텐츠 변경

텍스트 또는 HTML 콘텐츠를 변경할 때 목적에 따라 속성을 구분해 사용한다.

```javascript
element.textContent = "변경할 텍스트";
```

`textContent`는 요소의 텍스트 내용을 변경할 때 사용한다.

```javascript
element.innerHTML = "<p>변경할 HTML 콘텐츠</p>";
```

`innerHTML`은 HTML 문자열을 요소 내부에 반영할 때 사용한다. 사용자 입력값을 검증 없이 직접 삽입하면 보안 문제가 발생할 수 있으므로 제한적으로 사용한다.

## 7.5 CSS 클래스 제어

`classList`를 이용하면 JavaScript에서 HTML 요소의 클래스를 추가하거나 제거하고 전환할 수 있다.

```javascript
element.classList.add("active");
element.classList.remove("active");
element.classList.toggle("active");
```

메뉴 열기·닫기, 테마 변경, 화면 요소의 상태 표현 등에 활용한다.

## 7.6 이벤트 처리

사용자의 동작을 감지하기 위해 `addEventListener()`를 사용한다.

```javascript
themeToggle.addEventListener("click", () => {
  // 테마 전환
});
```

| 이벤트 | 활용 예 |
|---|---|
| click | 메뉴 버튼, 테마 버튼, 최상단 이동 버튼 |
| input | 폼 입력 중 값 확인 |
| submit | 폼 제출 시 입력값 검증 |
| scroll | 스크롤 위치에 따른 헤더 및 버튼 상태 변경 |
| mouseenter | 갤러리 일시 정지 |
| mouseleave | 갤러리 재생 |

HTML 요소에 인라인 `onclick`을 직접 작성하는 대신 JavaScript에서 이벤트를 등록해 문서 구조와 동작 코드를 분리한다.

## 7.7 이벤트 위임 및 중복 등록 방지

이벤트 위임(Event Delegation)은 여러 자식 요소에 각각 이벤트 리스너를 등록하지 않고, 부모 요소에 이벤트 리스너를 등록하여 자식 요소의 이벤트를 처리하는 방식이다.

본 프로젝트에서는 내비게이션 메뉴의 부모 요소인 `navMenu`에 클릭 이벤트를 등록하고, 실제 클릭된 요소를 확인하여 해당 링크를 처리한다.

```javascript
navMenu.addEventListener("click", (event) => {
  const link = event.target.closest("a");

  if (!link || !navMenu.contains(link)) {
    return;
  }

  // 선택된 링크 처리
});
```

이벤트 위임의 주요 목적은 다음과 같다.

- **중복 등록 방지:** 각 자식 요소에 동일한 이벤트 리스너를 반복 등록하지 않는다.
- **중앙 처리:** 부모 요소에서 자식 요소의 클릭 이벤트를 통합하여 처리한다.
- **동적 요소 대응:** 나중에 추가되는 자식 요소에도 동일한 이벤트 처리 방식을 적용할 수 있다.
- **유지보수성:** 이벤트 처리 코드를 한곳에서 관리하여 수정과 관리가 편리하다.

또한 이벤트 리스너를 초기화 과정에서 한 번만 등록하도록 구성하여 동일한 핸들러의 불필요한 중복 등록을 방지한다.

## 7.8 타이머 및 애니메이션 제어

- `setTimeout()`: 일정 시간이 지난 후 작업 실행
- `setInterval()`: 일정한 시간 간격으로 작업 반복
- `clearInterval()`: 실행 중인 반복 타이머 정리
- `requestAnimationFrame()`: 브라우저 화면 갱신 주기에 맞춰 작업 실행

갤러리 타이머를 정리한 후 다시 등록하고, 스크롤 이벤트의 반복 작업을 제어하는 데 활용한다.

## 7.9 동적 요소 생성

JavaScript를 사용하면 HTML에 미리 작성하지 않은 요소도 실행 중 생성할 수 있다.

```javascript
const item = document.createElement("div");
item.textContent = "새로운 콘텐츠";
container.append(item);
```

필요에 따라 `append()`, `appendChild()`, `replaceChildren()` 등을 사용해 요소를 추가하거나 기존 콘텐츠를 교체한다.

---

# 8. 주요 인터랙션 기능

## 8.1 햄버거 메뉴

모바일 화면에서 메뉴 버튼을 클릭하면 내비게이션이 나타나고, 다시 클릭하면 사라지도록 구성하였다.

구현 과정:

1. 메뉴 버튼 클릭
2. click 이벤트 발생
3. 메뉴 상태 변경
4. CSS 클래스 변경
5. 메뉴 표시 상태 변경
6. `aria-expanded` 속성 갱신

## 8.2 부드러운 스크롤

내비게이션 메뉴 및 CTA 버튼을 통해 해당 섹션으로 이동할 수 있도록 구성하였다.

## 8.3 스크롤 탑 버튼

페이지를 일정 거리 이상 스크롤하면 최상단 이동 버튼이 표시된다.

| 기능 | 기준값 |
|---|---:|
| 헤더 스타일 변경 | 60px |
| 최상단 이동 버튼 표시 | 300px |

버튼을 클릭하면 페이지 최상단으로 이동한다.

## 8.4 네비게이션 스타일 변경

스크롤 위치가 60px 이상이 되면 헤더의 스타일을 변경한다.

스크롤 이벤트를 감지하여 CSS 클래스를 변경하는 방식으로 구현하였다.

## 8.5 다크 모드

테마 버튼을 클릭하면 라이트 모드와 다크 모드가 전환된다.

구현 흐름:

1. 테마 버튼 클릭
2. 현재 테마 확인
3. 새로운 테마 결정
4. HTML 테마 스타일 변경
5. LocalStorage에 설정 저장
6. 새로고침 후 저장된 테마 적용

## 8.6 타이핑 애니메이션

Hero 영역에서 소개 문구가 한 글자씩 나타나도록 구현하였다.

`setTimeout()`을 활용하여 문자열을 일정한 간격으로 표시한다.

## 8.7 Canvas 입자 애니메이션

Canvas API를 활용하여 입자 효과를 구현하였다.

- 입자 객체 생성
- 입자 위치 및 움직임 계산
- 애니메이션 프레임 제어
- 화면 크기 변경 대응
- Intersection Observer 활용
- 모션 감소 설정 고려

## 8.8 프로필 이미지 갤러리

프로필 이미지 배열을 활용하여 이미지가 전환되는 갤러리를 구현하였다.

- 이미지 경로 배열 관리
- 이미지 사전 로딩
- 이미지 전환
- 대체 텍스트 설정
- 갤러리 타이머 제어

---

# 9. 폼 유효성 검사

Contact 영역에 이름, 이메일, 메시지를 입력하는 폼을 구성하였다.

## 9.1 필수 입력값 검사

다음 항목을 검증한다.

- 이름 입력 여부
- 이메일 입력 여부
- 이메일 형식
- 메시지 입력 여부

## 9.2 실시간 검증

`input` 이벤트를 활용하여 사용자가 입력 내용을 변경할 때 필드별 유효성을 확인한다.

## 9.3 제출 이벤트 처리

`submit` 이벤트가 발생하면 `event.preventDefault()`를 실행하여 브라우저의 기본 제출 동작을 방지한다.

이후 JavaScript에서 입력값을 검증하고 결과를 처리한다.

## 9.4 오류 메시지

입력 항목별 오류 메시지를 해당 필드 근처에 표시한다.

모든 검증을 통과하면 제출 완료 안내를 표시한다.

## 9.5 사용 기술

| 기술 | 활용 내용 |
|---|---|
| querySelector() | 폼 및 입력 요소 선택 |
| addEventListener("input", ...) | 입력값 변경 감지 |
| addEventListener("submit", ...) | 제출 시점의 유효성 검사 |
| preventDefault() | 브라우저의 기본 제출 동작 제어 |
| textContent | 오류 안내 문구 표시 |
| classList | 오류 상태에 따른 스타일 적용 |
| setAttribute() | 접근성 상태 속성 설정 |

## 9.6 구현 범위

본 프로젝트의 폼은 클라이언트 측 유효성 검사를 대상으로 한다.

입력 내용을 외부 서버로 전송하거나 데이터베이스에 저장하는 기능은 구현 범위에 포함하지 않는다.

따라서 사용자 계정 생성, 로그인, 서버 기반 문의 접수 기능을 제공하는 서비스가 아니라 입력값 검증과 오류 안내의 프런트엔드 동작을 학습하고 구현한 기능이다.

---

# 10. ES6+ 문법 및 배열 메서드

## 10.1 화살표 함수

화살표 함수는 함수를 간결하게 정의하는 문법이다.

```javascript
const applyTheme = (theme) => {
  // 테마 적용
};
```

이벤트 처리와 기능별 함수 작성에 활용한다.

## 10.2 구조분해 할당

객체의 속성을 개별 변수로 추출하는 문법이다.

```javascript
const {
  html_url,
  language,
  name
} = repository;
```

GitHub API 응답 데이터에서 필요한 속성을 간결하게 추출한다.

## 10.3 배열 메서드

| 메서드 | 기능 | 활용 목적 |
|---|---|---|
| map() | 배열 데이터 변환 | 프로젝트 데이터 처리 |
| filter() | 조건에 맞는 요소 선택 | 저장소 필터링 |
| forEach() | 배열 요소 순회 | 목록 처리 |
| every() | 모든 조건 확인 | 폼 유효성 검사 |

배열 메서드를 활용하면 반복문을 간결하게 작성하고 데이터를 효율적으로 처리할 수 있다.

---

# 11. GitHub REST API 연동

## 11.1 API 연동 목적

GitHub REST API를 활용하여 본인의 공개 저장소 정보를 가져오고 Projects 영역에 동적으로 표시한다.

API 엔드포인트:

```text
https://api.github.com/users/artseller-design/repos
```

위 주소는 GitHub 사용자 `artseller-design`의 공개 저장소 목록을 요청하는 API 주소이다.

## 11.2 Fetch API

`fetch()`를 사용하여 GitHub 서버에 데이터를 요청한다.

```javascript
const response = await fetch(apiUrl);
const repositories = await response.json();
```

## 11.3 async/await

API 요청이 완료될 때까지 기다린 후 응답 데이터를 처리한다.

이를 통해 비동기 데이터 요청의 실행 순서를 이해하기 쉽게 구성한다.

## 11.4 try/catch

API 요청이나 데이터 처리 과정에서 발생하는 오류를 처리한다.

## 11.5 프로젝트 데이터 처리 과정

1. GitHub API 요청
2. HTTP 응답 확인
3. JSON 데이터 변환
4. 저장소 데이터 필터링
5. 프로젝트 표시 순서 정리
6. 프로젝트 카드 생성
7. DOM에 카드 삽입

## 11.6 API 상태별 화면 처리

| 상태 | 의미 | 화면 처리 |
|---|---|---|
| Loading | 데이터 요청 진행 중 | 로딩 안내 표시 |
| Success | 요청 및 데이터 처리 성공 | 프로젝트 카드 표시 |
| Error | 네트워크 또는 API 오류 | 오류 안내 및 재시도 방법 제공 |
| Empty | 표시할 데이터 없음 | 데이터가 없다는 안내 표시 |

### Loading

데이터를 요청하는 동안 로딩 상태를 표시한다.

### Success

정상적으로 데이터를 가져오면 프로젝트 카드 목록을 표시한다.

### Error

API 요청에 실패하면 오류 메시지를 표시하고 재시도할 수 있도록 한다.

### Empty

요청은 정상적으로 완료되었지만 표시할 프로젝트가 없는 경우 빈 상태 메시지를 표시한다.

---

# 12. 상태 관리와 화면 렌더링

본 프로젝트는 사용자의 이벤트에 따라 상태가 변경되고, 변경된 상태가 DOM 조작을 통해 화면에 반영되는 구조를 구현하였다.

## 12.1 다크 모드

```text
테마 버튼 클릭
       ↓
현재 테마 확인
       ↓
새로운 테마 결정
       ↓
HTML 테마 스타일 변경
       ↓
CSS 스타일 변경
       ↓
LocalStorage 저장
```

## 12.2 GitHub API

```text
API 데이터 요청
       ↓
Loading 상태
       ↓
응답 데이터 확인
       ↓
Success / Error / Empty
       ↓
DOM 요소 생성 및 변경
       ↓
Projects 화면 갱신
```

## 12.3 폼 유효성 검사

```text
사용자 입력
       ↓
input 이벤트 발생
       ↓
입력값 검증
       ↓
유효성 상태 확인
       ↓
오류 메시지 변경
       ↓
화면에 검증 결과 표시
```

## 12.4 STATE 객체를 활용한 상태 관리

JavaScript에서 여러 기능이 공유하는 변경 가능한 상태를 `STATE` 객체로 묶어 관리한다.

- **중앙 관리:** 스크롤 프레임, 갤러리 인덱스, 갤러리 타이머 등 관련 상태를 하나의 객체에서 관리한다.
- **일관성 유지:** `STATE.속성명` 형식으로 상태에 접근하여 상태의 위치와 변경 대상을 명확하게 구분한다.
- **변경 흐름 관리:** 상태가 변경되는 위치를 파악하기 쉽게 하여 기능 간 데이터 흐름과 오류 발생 지점을 추적하기 편리하게 한다.
- **화면 업데이트 제어:** 상태 변경 후 필요한 DOM 업데이트 함수를 호출하여 화면과 내부 상태가 일치하도록 관리한다.

본 프로젝트는 React와 같은 프레임워크의 자동 리렌더링 방식이 아니라 JavaScript의 DOM 조작을 통해 화면을 직접 갱신하는 방식으로 구현하였다.

## 12.5 상태 관리의 학습 의미

세 가지 기능을 통해 사용자 이벤트와 화면 변화의 관계를 이해할 수 있다.

이러한 개념은 이후 React에서 학습하는 State와 Rendering의 기초가 된다.

---

# 13. 웹 접근성 및 사용자 경험

웹사이트를 다양한 사용자가 이용할 수 있도록 HTML 속성과 화면 동작을 고려하였다.

| 속성 및 기능 | 목적 |
|---|---|
| alt | 이미지의 대체 텍스트 제공 |
| aria-label | 버튼 등 요소의 기능을 보조기기에 설명 |
| aria-expanded | 메뉴 등의 펼침 상태 전달 |
| aria-invalid | 입력값의 오류 상태 전달 |
| aria-describedby | 입력 요소와 설명 또는 오류 문구 연결 |
| aria-live | 동적으로 변경되는 안내 내용 전달 |
| aria-hidden | 보조기기에서 장식 요소 등을 제외 |
| prefers-reduced-motion | 움직임을 줄이려는 사용자 설정 고려 |

또한 메뉴와 버튼의 동작을 명확하게 구분하고, 화면 크기에 관계없이 주요 콘텐츠에 접근할 수 있도록 구성하였다.

---

# 14. 프로젝트 폴더 구조

```text
Ryu-jeongmin-portfolio/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
├── assets/
│   ├── hero-background.jpg
│   │
│   └── gallery/
│       ├── photo-01.jpg
│       ├── photo-02.jpg
│       ├── photo-03.jpg
│       ├── photo-04.jpg
│       ├── photo-05.jpg
│       ├── photo-06.jpg
│       ├── photo-07.jpg
│       └── photo-08.jpg
│
└── README.md
```

## 14.1 파일 및 폴더 역할

| 파일 및 폴더 | 역할 |
|---|---|
| index.html | 웹페이지의 기본 구조와 콘텐츠 |
| css/style.css | 색상, 폰트, 레이아웃, 반응형 및 애니메이션 스타일 |
| js/main.js | DOM 조작, 이벤트, 인터랙션, API 요청 등 |
| assets/ | 배경 및 이미지 리소스 |
| assets/gallery/ | 갤러리 이미지 |
| README.md | 프로젝트 설명 및 실행 안내 |

---

# 15. 실행 방법

## 15.1 GitHub 저장소 복제

```bash
git clone https://github.com/artseller-design/Ryu-jeongmin-portfolio.git
```

## 15.2 프로젝트 폴더 이동

```bash
cd Ryu-jeongmin-portfolio
```

## 15.3 VS Code에서 프로젝트 열기

```bash
code .
```

## 15.4 Live Server 실행

1. VS Code에서 `index.html` 파일을 선택한다.
2. 마우스 오른쪽 버튼을 클릭한다.
3. `Open with Live Server`를 선택한다.
4. 브라우저에서 웹사이트가 실행되는지 확인한다.

Live Server는 로컬 개발 환경에서 HTML 파일을 웹페이지로 확인할 수 있도록 해 주는 개발용 서버이다.

## 15.5 Python 로컬 서버 실행

Live Server 대신 Python 서버를 사용할 수도 있다.

```bash
py -m http.server 8000
```

브라우저 주소:

```text
http://localhost:8000
```

---

# 16. 테스트 및 확인 항목

다음 항목을 기준으로 기능을 점검할 수 있다. 실제 테스트를 완료한 항목만 완료로 표시한다.

## 16.1 화면 및 반응형

- [ ] 데스크톱 화면에서 콘텐츠가 정상적으로 표시되는가?
- [ ] 모바일 화면에서 콘텐츠가 화면 밖으로 넘치지 않는가?
- [ ] 태블릿 화면에서 레이아웃이 적절하게 변경되는가?
- [ ] 메뉴와 이미지의 배치가 화면 크기에 맞게 변경되는가?
- [ ] 이미지가 정상적으로 로딩되는가?

## 16.2 내비게이션 및 인터랙션

- [ ] 햄버거 버튼을 누르면 메뉴가 열리는가?
- [ ] 메뉴 항목을 선택하면 해당 영역으로 이동하는가?
- [ ] 메뉴 선택 후 모바일 메뉴가 닫히는가?
- [ ] 스크롤 위치에 따라 헤더 스타일이 변경되는가?
- [ ] 최상단 이동 버튼이 정상적으로 동작하는가?
- [ ] 화면 진입 애니메이션이 정상적으로 실행되는가?
- [ ] 갤러리 이미지가 정상적으로 전환되는가?

## 16.3 테마

- [ ] 다크 모드로 전환되는가?
- [ ] 라이트 모드로 다시 전환되는가?
- [ ] 새로고침 후에도 선택한 테마가 유지되는가?

## 16.4 폼 유효성 검사

- [ ] 필수 입력 항목을 비워 두면 오류가 표시되는가?
- [ ] 잘못된 형식의 입력값을 확인하는가?
- [ ] 입력값을 수정하면 오류 상태가 적절하게 변경되는가?
- [ ] 오류 메시지가 개별 입력 항목 근처에 표시되는가?
- [ ] 정상 입력 시 안내 메시지가 표시되는가?

## 16.5 GitHub API

- [ ] GitHub 저장소 정보를 정상적으로 불러오는가?
- [ ] 요청 중 로딩 상태가 표시되는가?
- [ ] 프로젝트 카드가 표시되는가?
- [ ] 요청 실패 시 오류 안내가 표시되는가?
- [ ] 재시도 버튼이 정상적으로 작동하는가?
- [ ] 데이터가 없는 경우 빈 상태 안내가 표시되는가?

## 16.6 JavaScript

- [ ] querySelector()를 사용하는가?
- [ ] querySelectorAll()을 사용하는가?
- [ ] addEventListener()를 사용하는가?
- [ ] const와 let을 사용하는가?
- [ ] 화살표 함수를 사용하는가?
- [ ] 구조분해 할당을 사용하는가?
- [ ] 배열 메서드를 사용하는가?
- [ ] fetch()와 async/await를 사용하는가?
- [ ] try/catch로 오류를 처리하는가?

---

# 17. 구현 범위 및 제외 기능

본 프로젝트는 웹 기초와 프런트엔드 구현을 학습하기 위한 개인 포트폴리오이다.

| 구분 | 구현 범위 |
|---|---|
| 웹페이지 구성 | HTML, CSS, JavaScript 기반 프런트엔드 |
| 사용자 인터랙션 | 메뉴, 테마, 스크롤, 화면 효과 |
| 데이터 조회 | GitHub 공개 API를 통한 저장소 정보 조회 |
| 폼 처리 | 브라우저 내부 입력값 검증 및 오류 안내 |
| 데이터 저장 | 다크 모드 설정을 위한 LocalStorage 사용 |

다음 기능은 프로젝트의 구현 범위에 포함하지 않는다.

- 회원가입 및 사용자 계정 관리
- 로그인 및 인증 시스템
- 데이터베이스 구축 및 데이터 저장
- 문의 내용의 서버 전송 및 실제 접수
- 별도의 백엔드 서버 구축

---

# 18. 프로젝트 학습 성과

본 프로젝트를 통해 웹 개발의 기본 구성 요소인 HTML, CSS, JavaScript의 역할과 상호작용 방식을 실제 웹사이트 제작 과정에 적용하였다.

특히 다음과 같은 기술을 학습하고 구현하였다.

1. HTML 시맨틱 요소를 활용한 웹 문서 구조 설계
2. CSS 변수와 Flexbox, Grid를 활용한 레이아웃 구성
3. 반응형 웹 디자인과 미디어쿼리의 기본 원리 이해
4. JavaScript DOM 요소 선택과 조작
5. 이벤트 등록 및 사용자 동작 처리
6. 이벤트 위임을 통한 이벤트 처리 구조 이해
7. LocalStorage를 활용한 테마 설정 유지
8. GitHub REST API를 활용한 외부 데이터 연동
9. Fetch API와 async/await를 활용한 비동기 처리
10. API 로딩, 성공, 오류, 빈 상태 처리
11. 폼 입력값 검증 및 오류 메시지 표시
12. STATE 객체를 활용한 상태 관리
13. 사용자 이벤트에 따른 상태 변경과 DOM 업데이트
14. 웹 접근성 및 사용자 경험 고려
15. Git과 GitHub를 활용한 프로젝트 소스 코드 관리

이번 프로젝트는 단순히 웹페이지의 화면을 만드는 것을 넘어 사용자의 동작과 데이터에 따라 웹페이지가 어떻게 변화하는지 이해하는 데 목적을 두었다.

이를 통해 이후 React 학습에 필요한 DOM 조작, 이벤트 처리, 비동기 데이터 처리 및 상태 관리의 기초를 경험하였다.

---

# 19. 프로젝트 정보

**Author:** Ryu Jeongmin

**GitHub:**  
https://github.com/artseller-design

**Repository:**  
https://github.com/artseller-design/Ryu-jeongmin-portfolio

**Portfolio:**  
GitHub Pages 배포 후 주소 추가

---

*Ryu Jeongmin Personal Portfolio — Built with HTML, CSS and Vanilla JavaScript.*
