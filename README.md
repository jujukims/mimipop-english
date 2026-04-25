# 🎉 Mimipop 영문 번역 사이트 (Next.js)

미미뻥 (https://www.17pop.co.kr) 프리미엄 한국 전통 간식 브랜드의 **전문적인 영문 번역 웹사이트**입니다.

## ✨ 주요 특징

✅ **다국어 지원** - 한국어 ↔ 영문 실시간 전환
✅ **반응형 디자인** - 모바일/태블릿/데스크톱 최적화
✅ **초고속 성능** - Next.js + Vercel 최적화
✅ **SEO 최적화** - 검색 엔진 친화적
✅ **배포 준비 완료** - 바로 Vercel에 배포 가능

---

## 🚀 빠른 시작 (5분!)

### 1단계: 의존성 설치
```bash
npm install
```

### 2단계: 개발 서버 실행
```bash
npm run dev
```

### 3단계: 브라우저에서 확인
```
http://localhost:3000
```

---

## 📂 프로젝트 구조

```
mimipop-english/
├── app/
│   ├── page.js           # 메인 홈페이지
│   ├── layout.js         # 루트 레이아웃
│   └── globals.css       # 전역 스타일
├── translations.js       # 다국어 번역 데이터
├── next.config.js        # Next.js 설정
├── package.json          # 패키지 정보
├── QUICKSTART.md         # 빠른 시작 가이드
├── DEPLOYMENT_GUIDE.md   # 배포 가이드
└── README.md             # 이 파일
```

---

## 🌐 배포하기

### Vercel에 무료로 배포 (최간단)

1. GitHub 레포지토리에 푸시
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/당신의계정/mimipop-english
   git push -u origin main
   ```

2. https://vercel.com/new 방문
3. GitHub 로그인 후 레포지토리 선택
4. "Deploy" 버튼 클릭
5. ✅ 완료! (자동으로 배포됨)

**배포 후**: 
- 자동 URL 생성 (예: `mimipop-english.vercel.app`)
- 커밋할 때마다 자동 업데이트
- HTTPS 자동 적용

---

## 🔧 커스터마이징

### 번역 추가하기
`translations.js` 파일 수정:
```javascript
export const translations = {
  ko: {
    newKey: '새로운 한글 텍스트',
  },
  en: {
    newKey: 'New English text',
  },
};
```

### 색상/스타일 변경하기
`app/globals.css` 수정:
```css
nav a:hover {
  color: #d4af37;  /* 원하는 색상으로 변경 */
}
```

### 새로운 페이지 추가하기
```bash
mkdir -p app/about
touch app/about/page.js
```

---

## 📱 구현된 섹션

- ✅ 네비게이션 (한국어/영문)
- ✅ 히어로 섹션
- ✅ 브랜드 소개
- ✅ 뉴스/업데이트
- ✅ 푸터 (연락처 정보)
- ✅ 언어 전환 버튼

---

## 📈 다음 단계 (선택 사항)

- [ ] 제품 상세 페이지 추가
- [ ] 창업 안내 페이지
- [ ] 매장 검색 기능
- [ ] 블로그/뉴스 섹션
- [ ] 문의 양식
- [ ] Google Analytics 추가
- [ ] 추가 언어 지원 (일본어, 중국어 등)

---

## 📚 참고 자료

- [Next.js 문서](https://nextjs.org/docs)
- [React 공식 문서](https://react.dev)
- [Vercel 배포 가이드](https://vercel.com/docs)

---

## 🐛 문제 해결

자세한 문제 해결 방법은 `QUICKSTART.md`를 참고하세요.

---

**이 프로젝트로 미미뻥의 글로벌 시장 진출을 응원합니다! 🚀**
