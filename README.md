# Ryu Jeongmin Portfolio

예술과 행정, 복지와 기술의 접점에서 사람에게 필요한 경험을 설계하는 류정민의 개인 포트폴리오입니다.

## 주요 기능

- 반응형 레이아웃과 모바일 내비게이션
- 라이트/다크 테마 전환 및 선택 상태 저장
- 타이핑 애니메이션과 자동 전환되는 프로필 갤러리
- GitHub API를 활용한 공개 프로젝트 목록 표시
- 프로젝트 로딩, 빈 상태, 오류 및 재시도 UI
- 접근성을 고려한 메뉴 상태, 라이브 영역 및 대체 텍스트

## 기술 스택

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub REST API

별도의 프레임워크나 빌드 도구를 사용하지 않는 정적 웹사이트입니다.

## 실행 방법

### 1. 저장소 클론

```bash
git clone https://github.com/artseller-design/Ryu-jeongmin-portfolio.git
cd Ryu-jeongmin-portfolio
```

### 2. 로컬 서버 실행

Python이 설치되어 있다면 다음 명령을 실행합니다.

```bash
python -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 열면 사이트를 확인할 수 있습니다.

> `index.html`을 직접 열어도 대부분의 화면은 동작하지만, GitHub API 요청과 같은 브라우저 보안 정책을 고려해 로컬 서버 사용을 권장합니다.

## 프로젝트 구조

```text
Ryu-jeongmin-portfolio/
├── index.html          # 페이지 구조와 콘텐츠
├── css/
│   └── style.css       # 전체 스타일, 테마, 반응형 레이아웃
├── js/
│   └── main.js         # 테마, 메뉴, 타이핑, 갤러리, GitHub 프로젝트
├── assets/
│   ├── hero-background.jpg
│   └── gallery/        # 프로필 갤러리 이미지 8장
└── README.md
```

이미지는 현재 `assets/` 폴더에서 관리합니다. 별도의 `images/` 폴더는 요구사항이 아니며,
새 이미지는 `assets/` 아래에 추가한 뒤 HTML 또는 JavaScript 경로를 함께 수정합니다.

## 커스터마이징

### 개인 정보와 문구

메인 소개, About, Contact 문구는 [index.html](index.html)에서 수정합니다.

### 테마와 레이아웃

색상 변수, 폰트, 간격, 반응형 스타일은 [css/style.css](css/style.css)를 수정합니다.

### 프로필 갤러리

갤러리 이미지는 `assets/gallery/photo-01.jpg`부터 `photo-08.jpg`까지 사용합니다. 이미지 수를 변경하려면 [js/main.js](js/main.js)의 `galleryPhotos` 배열과 이미지 파일명을 함께 수정해야 합니다.

### GitHub 프로젝트

[js/main.js](js/main.js)의 `githubUsername` 값을 원하는 GitHub 사용자명으로 변경하면 해당 사용자의 공개 저장소를 가져옵니다.

현재 로직은 다음 조건에 맞는 저장소를 최신 업데이트 순으로 최대 6개 표시합니다.

- 사용자가 소유한 저장소
- 포크 저장소 제외
- 아카이브 저장소 제외

GitHub API 요청이 실패하면 오류 상태와 재시도 버튼이 표시됩니다.

## 연락 폼 동작

현재 연락 폼은 프론트엔드 데모이며, 제출 시 서버로 데이터를 전송하지 않고 화면에 접수 완료 메시지만 표시합니다. 실제 메시지 수신 기능이 필요하면 Formspree, Netlify Forms 또는 별도 백엔드 연동을 추가해야 합니다.

## 라이선스

개인 포트폴리오 프로젝트입니다. 이미지와 콘텐츠의 사용 권리는 해당 소유자에게 있습니다.