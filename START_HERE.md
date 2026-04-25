# 🚀 START HERE - Windows Server 2018에서 시작하기

## 현재 상황
- **기존 사이트**: ASP Classic으로 개발 (www.17pop.co.kr)
- **새 사이트**: Next.js 기반 영문 번역 사이트
- **호스팅**: Windows Server 2018

---

## ⚡ 가장 빠른 시작 (30분)

### 1️⃣ Node.js 설치 (10분)
```
https://nodejs.org/ 방문
→ Windows Installer 18.x LTS 다운로드
→ 더블 클릭 실행
→ Next 계속 클릭 → Install
```

**확인:**
```bash
node -v
npm -v
```

### 2️⃣ 프로젝트 설정 (5분)
```bash
cd C:\inetpub\wwwroot\mimipop-english
npm install
```

### 3️⃣ 테스트 (5분)
```bash
npm run dev
```

**브라우저 열기:** http://localhost:3000
**우상단 "English" 버튼 클릭**

### 4️⃣ 프로덕션 배포 (10분)
```bash
npm run build
npm install -g pm2
pm2 start npm --name "mimipop-en" -- start
pm2 install pm2-windows-startup
pm2 save
```

**완료!** 🎉

---

## 📂 포함된 가이드

| 파일 | 용도 | 읽기 시간 |
|------|------|---------|
| **WINDOWS_CHECKLIST.md** | ✅ 체크리스트 (처음 따라하기) | 5분 |
| **QUICK_COMMANDS.md** | 💻 일상 명령어 모음 | 3분 |
| **WINDOWS_SERVER_GUIDE.md** | 📖 상세 설명서 | 20분 |
| **QUICKSTART.md** | 🎯 기본 시작 가이드 | 10분 |
| **DEPLOYMENT_GUIDE.md** | 🌐 배포 상세 가이드 | 15분 |

---

## 🎯 상황별 읽기 순서

### 상황 1: "지금 바로 시작하고 싶어요!"
1. 이 파일 읽기 (지금 하는 중)
2. **WINDOWS_CHECKLIST.md** 따라하기
3. **QUICK_COMMANDS.md** 북마크

### 상황 2: "자세히 알고 싶어요"
1. **WINDOWS_SERVER_GUIDE.md** 정독
2. 각 단계별로 따라하기
3. 필요시 **QUICK_COMMANDS.md** 참고

### 상황 3: "이미 어느 정도 알아요"
1. **QUICK_COMMANDS.md** 복사
2. 명령어만 참고하여 실행
3. 문제 발생 시 해당 섹션 읽기

---

## 🆘 자주 하는 질문

### Q1: Node.js는 꼭 필요한가요?
**A:** 네, 필수입니다. Next.js는 Node.js 기반입니다.

### Q2: ASP Classic과 함께 운영할 수 있나요?
**A:** 네! 다른 포트(3000)에서 실행되므로 함께 운영 가능합니다.

### Q3: 기존 사이트(17pop.co.kr) 영향은?
**A:** 전혀 없습니다. 별도 포트에서 독립적으로 실행됩니다.

### Q4: 비용이 들나요?
**A:** 아니요, 모두 무료입니다.

### Q5: 자동 업데이트는?
**A:** PM2가 자동으로 관리하고, 서버 재부팅 후에도 자동 시작됩니다.

---

## 📊 시스템 요구사항

| 항목 | 요구 사항 | 현황 |
|------|---------|------|
| **OS** | Windows Server 2018 이상 | ✅ |
| **RAM** | 2GB 이상 (추천 4GB) | ? |
| **디스크** | 5GB 여유 | ? |
| **포트** | 3000 개방 | ❌ 설정 필요 |
| **Node.js** | 18.x LTS 이상 | ❌ 설치 필요 |

---

## 🔄 배포 흐름

```
Step 1: Node.js 설치
   ↓
Step 2: npm install (패키지 설치)
   ↓
Step 3: npm run build (프로덕션 빌드)
   ↓
Step 4: PM2 설정 (백그라운드 실행)
   ↓
Step 5: 방화벽 설정 (포트 3000 개방)
   ↓
Step 6: 테스트 및 운영
```

---

## 📋 준비 물품

다운로드한 폴더에 있는 파일들:

```
mimipop-english/
├── app/                          (메인 코드)
│   ├── page.js                   (홈페이지)
│   ├── layout.js                 (레이아웃)
│   └── globals.css               (스타일)
├── translations.js               (한국어/영문)
├── next.config.js                (설정)
├── package.json                  (패키지 정보)
└── 가이드 파일들
    ├── START_HERE.md             (이 파일)
    ├── WINDOWS_CHECKLIST.md      (체크리스트)
    ├── QUICK_COMMANDS.md         (명령어)
    ├── WINDOWS_SERVER_GUIDE.md   (상세 가이드)
    └── ... 기타
```

---

## ✅ 다음 단계

### 지금 바로
1. [ ] 이 파일 읽기 완료
2. [ ] Node.js 설치
3. [ ] WINDOWS_CHECKLIST.md 따라하기

### 1주일 안에
4. [ ] 사이트 정상 운영 확인
5. [ ] PM2 로그 모니터링
6. [ ] 백업 설정

### 1개월 안에
7. [ ] 도메인 연결 (DNS)
8. [ ] HTTPS 설정 (SSL)
9. [ ] 자동 모니터링 설정

---

## 📞 문제 발생 시

### Step 1: 로그 확인
```bash
pm2 logs mimipop-en --lines 50
```

### Step 2: 해당 섹션 읽기
- **설치 문제** → WINDOWS_SERVER_GUIDE.md의 "문제 해결"
- **명령어 모르겠을 때** → QUICK_COMMANDS.md
- **전체 다시 설정** → WINDOWS_CHECKLIST.md

### Step 3: 여전히 안 되면
1. **pm2 삭제**
   ```bash
   pm2 kill
   pm2 delete all
   ```

2. **다시 시작**
   ```bash
   npm run build
   pm2 start npm --name "mimipop-en" -- start
   ```

---

## 🎁 보너스 팁

### TIP 1: 편한 관리
```bash
# .bat 파일 생성 (윈도우)
echo pm2 list > status.bat
echo pm2 logs mimipop-en --lines 50 > logs.bat
```

### TIP 2: 정기 점검
```bash
# 매주 확인
pm2 list              # 앱 상태
pm2 logs              # 에러 확인
npm outdated          # 업데이트 확인
```

### TIP 3: 백업 자동화
```bash
# 자동 백업 배치 파일 만들기
@echo off
set BACKUP_DIR=D:\Backup\mimipop-%date%
mkdir %BACKUP_DIR%
xcopy C:\inetpub\wwwroot\mimipop-english %BACKUP_DIR% /E /I
```

---

## 🎯 최종 확인

준비 완료? 체크해보세요:

- [ ] Node.js 설치됨 (node -v 확인)
- [ ] 프로젝트 폴더 준비됨
- [ ] npm install 완료
- [ ] npm run dev로 테스트 성공
- [ ] npm run build 성공
- [ ] PM2 설치 및 앱 시작
- [ ] http://localhost:3000 접속 가능

**모두 체크되면 준비 완료!** 🎉

---

## 🚀 이제 시작하세요!

**다음 파일을 열어주세요:**
→ **WINDOWS_CHECKLIST.md**

행운을 빕니다! 💪

---

*Last Updated: 2024*
*Created for Windows Server 2018*
*Mimipop English Translation Site*
