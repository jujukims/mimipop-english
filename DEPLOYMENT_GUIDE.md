# Mimipop English Website - 배포 가이드

## 🚀 프로젝트 구조

```
mimipop-english/
├── app/
│   ├── layout.js          # 루트 레이아웃
│   ├── page.js            # 메인 홈페이지
│   └── globals.css        # 전역 스타일
├── translations.js        # 다국어 번역 데이터
├── next.config.js         # Next.js 설정
├── package.json           # 의존성 설정
└── README.md
```

## 📋 필수 요구사항

- Node.js 18.0 이상
- npm 또는 yarn

## 🛠️ 로컬 개발 환경 설정

### 1단계: 프로젝트 초기화
```bash
npm install
```

### 2단계: 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 열기

## 🌐 Vercel에 배포하기

### 방법 1: GitHub를 통한 배포 (권장)

1. **GitHub 레포지토리 생성**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/[your-username]/mimipop-english.git
   git branch -M main
   git push -u origin main
   ```

2. **Vercel 배포**
   - https://vercel.com에 방문
   - GitHub 계정으로 로그인
   - "New Project" 클릭
   - mimipop-english 레포지토리 선택
   - "Deploy" 클릭

### 방법 2: Vercel CLI로 직접 배포

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

## 🔄 구현된 기능

✅ 한국어 / 영문 자동 전환
✅ 반응형 디자인 (모바일/태블릿/데스크톱)
✅ 빠른 페이지 로딩 (Next.js 최적화)
✅ SEO 최적화
✅ 언어 설정 자동 저장 (localStorage)

## 📝 추가 구현 예정

- [ ] Google Translate API 자동 번역
- [ ] 제품 상세 페이지
- [ ] 브랜드 스토리 페이지
- [ ] 창업 안내 페이지
- [ ] 매장 검색 기능 (지도)
- [ ] 블로그/뉴스 섹션
- [ ] 문의 양식
- [ ] 다중 언어 지원 추가 (일본어, 중국어 등)

## 🎨 커스터마이징

### 번역 추가
`translations.js` 파일에서 다음과 같이 추가:

```javascript
export const translations = {
  ko: {
    // 새로운 키 추가
    customKey: '한국어 텍스트',
  },
  en: {
    customKey: 'English text',
  },
};
```

### 스타일 변경
`app/globals.css`에서 색상, 폰트, 레이아웃 수정

## 📊 성능 최적화

- Next.js Image Optimization 적용됨
- CSS 최소화
- 자동 코드 분할
- SEO 친화적 메타 데이터

## 🐛 문제 해결

### 포트 3000이 이미 사용 중인 경우
```bash
npm run dev -- -p 3001
```

### 캐시 문제 시
```bash
rm -rf .next
npm run dev
```

## 📱 모바일 최적화

- 모든 페이지가 모바일 반응형으로 설계됨
- Touch-friendly 인터페이스
- 빠른 로딩 (Core Web Vitals 최적화)

## 🔐 보안

- 환경 변수는 `.env.local`에 저장 (절대 커밋 금지)
- CSP (Content Security Policy) 헤더 적용 권장
- HTTPS는 Vercel에서 자동 제공

## 📞 지원

기술 지원이 필요한 경우:
- Next.js 문서: https://nextjs.org/docs
- Vercel 문서: https://vercel.com/docs
- 커뮤니티: https://github.com/vercel/next.js/discussions

---

**마지막 업데이트**: 2026년 4월 25일
