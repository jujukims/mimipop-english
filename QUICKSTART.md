# 🎉 Mimipop 영문 번역 사이트 - 빠른 시작 가이드

## 5분 안에 시작하기

### 준비물 확인
- ✅ Node.js 18+ 설치됨: `node -v`로 확인
- ✅ npm 설치됨: `npm -v`로 확인

### 1단계: 프로젝트 폴더로 이동
```bash
cd 프로젝트경로
```

### 2단계: 의존성 설치
```bash
npm install
```
(2-3분 소요)

### 3단계: 개발 서버 실행
```bash
npm run dev
```

### 4단계: 브라우저에서 확인
```
http://localhost:3000
```

---

## 🎯 주요 기능

| 기능 | 상세 |
|------|------|
| 🌐 **다국어 지원** | 한국어 ↔ 영문 실시간 전환 |
| 📱 **반응형 디자인** | 모바일/태블릿/데스크톱 최적화 |
| ⚡ **빠른 로딩** | Next.js 최적화 |
| 🔍 **SEO 최적화** | 검색 엔진 친화적 |
| 💾 **자동 저장** | 언어 설정 저장됨 |

---

## 📂 파일 구조 설명

```
📁 프로젝트
├── 📁 app/
│   ├── page.js          ← 메인 홈페이지 (여기서 수정!)
│   ├── layout.js        ← 페이지 레이아웃
│   └── globals.css      ← 스타일 (색상, 폰트 등)
│
├── translations.js      ← 번역 데이터 (여기서 번역 추가!)
├── next.config.js       ← Next.js 설정
├── package.json         ← 패키지 정보
└── DEPLOYMENT_GUIDE.md  ← 배포 가이드
```

---

## 🛠️ 자주 하는 작업

### 번역 추가하기
`translations.js` 파일 수정:
```javascript
export const translations = {
  ko: {
    custom: '새로운 한글 텍스트',
  },
  en: {
    custom: 'New English text',
  },
};
```

### 색상 변경하기
`app/globals.css`에서 색상 수정:
```css
nav a:hover {
  color: #새로운색상;  /* 예: #ff6b6b */
}
```

### 새로운 페이지 추가하기
`app/` 폴더에 새 폴더 생성:
```bash
mkdir app/about
touch app/about/page.js
```

`page.js`에 다음 추가:
```javascript
export default function About() {
  return <h1>About Us</h1>;
}
```

---

## 🚀 Vercel에 배포하기 (무료!)

### 최간단 배포 (GitHub 필수)

1. **GitHub에 푸시**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/당신의계정/mimipop-english
   git push -u origin main
   ```

2. **Vercel 연결**
   - https://vercel.com/new 방문
   - GitHub 로그인
   - 레포지토리 선택
   - "Deploy" 클릭
   - ✅ 완료! (자동으로 배포됨)

### 배포 후
- 배포 URL이 자동 생성됨 (예: `mimipop-english.vercel.app`)
- 커밋할 때마다 자동으로 업데이트됨
- HTTPS 자동 적용

---

## 🔧 문제 해결

### "포트 3000이 이미 사용 중"
```bash
npm run dev -- -p 3001
```

### "변경사항이 반영되지 않음"
개발 서버 재시작:
1. `Ctrl+C` (또는 `Cmd+C`)
2. `npm run dev`

### 의존성 문제
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📈 다음 단계

1. **제품 페이지 추가**
   - `app/products/page.js` 생성
   - 미미뻥 제품 목록 표시

2. **Google Translate API 통합** (자동 번역)
   - API 키 발급
   - `translations.js` 업데이트

3. **블로그/뉴스 섹션**
   - 동적 콘텐츠 로딩
   - CMS 연동

4. **문의 양식**
   - 이메일 알림 기능
   - 데이터베이스 저장

---

## 💡 팁

- **Ctrl+K** (또는 **Cmd+K**) - VS Code에서 파일 검색
- **Ctrl+S** (또는 **Cmd+S**) - 저장 (자동으로 리로드됨)
- **개발자 도구** - F12 (CSS 디버깅에 유용)

---

## 📚 추가 학습

- [Next.js 튜토리얼](https://nextjs.org/learn)
- [React 기초](https://react.dev)
- [CSS 학습](https://developer.mozilla.org/en-US/docs/Web/CSS)

---

**행운을 빕니다! 🍀**
