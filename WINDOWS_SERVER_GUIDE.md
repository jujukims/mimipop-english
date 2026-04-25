# Windows Server 2018에서 Mimipop Next.js 사이트 실행하기

## 🎯 현황 정리

**현재:**
- 개발: ASP Classic (구 기술)
- 기존 사이트: http://www.17pop.co.kr

**변경:**
- 새 사이트: Next.js (최신 기술) 
- 장점: 더 빠르고, 유지보수 쉽고, 반응형

---

## ✅ 필수 설치 (Windows Server 2018)

### 1단계: Node.js 설치 (필수!)

**다운로드:** https://nodejs.org/
- 버전: **18.x LTS 이상** 권장
- Windows 선택
- `.msi` 파일 다운로드

**설치 방법:**
```
1. mimipop-english-18.18.0-x64.msi 더블 클릭
2. "Next" 계속 클릭
3. "Install" 클릭
4. 완료
```

**설치 확인:**
```bash
# 명령 프롬프트에서 실행
node -v
npm -v

# 예상 출력:
# v18.18.0
# 9.6.4
```

### 2단계: 프로젝트 준비

```bash
# 1. 다운로드한 폴더로 이동
cd C:\inetpub\wwwroot\mimipop-english

# 2. 의존성 설치 (처음 한 번만)
npm install

# 완료 메시지:
# added 200+ packages in 2m
```

### 3단계: 로컬에서 테스트

```bash
# 개발 서버 실행
npm run dev

# 예상 출력:
# ▲ Next.js 15.0.0
# - Local:        http://localhost:3000
```

**브라우저에서 확인:**
- `http://localhost:3000` 열기
- 우상단 "English" 버튼으로 영문 확인

---

## 🚀 Windows Server에서 운영하기

### 방법 1: PM2 (권장) ⭐

**PM2란:** 
- Node.js 앱을 백그라운드에서 계속 실행
- Windows 서비스로 자동 시작
- 크래시 시 자동 재시작

**설치:**
```bash
npm install -g pm2
pm2 install pm2-windows-startup
```

**시작:**
```bash
# 프로젝트 폴더에서
npm run build
pm2 start npm --name "mimipop-en" -- start
pm2 save
```

**확인:**
```bash
pm2 list
# ┌─────────────────┬───────┬─────────┬────────┐
# │ Name            │ PID   │ Status  │ Uptime │
# ├─────────────────┼───────┼─────────┼────────┤
# │ mimipop-en      │ 5840  │ online  │ 2h     │
# └─────────────────┴───────┴─────────┴────────┘
```

**명령어:**
```bash
pm2 stop mimipop-en     # 중지
pm2 restart mimipop-en  # 재시작
pm2 logs mimipop-en     # 로그 보기
```

### 방법 2: IIS 연동

**IIS (Internet Information Services):**
- Windows Server의 웹 서버
- ASP Classic도 여기서 실행됨

**연동 방법:**
```
1. IIS 관리자 열기
2. "애플리케이션 풀" → 새로 만들기
3. "새 웹 사이트" 생성
   - 포트: 3001 (또는 다른 포트)
   - 경로: C:\inetpub\wwwroot\mimipop-english
4. "ApplicationInsights" 구성
5. Node.js를 통해 실행 (IIS는 프록시)
```

**간단한 방법:**
```bash
# PowerShell (관리자)에서

# 1. 방화벽 포트 개방 (3000)
netsh advfirewall firewall add rule ^
  name="Node.js Port 3000" ^
  dir=in action=allow protocol=tcp localport=3000

# 2. 재부팅 후 자동 시작하도록 설정
# (위의 PM2 방법 사용)
```

---

## 📋 설치 체크리스트

- [ ] Node.js 18.x LTS 설치됨
- [ ] `node -v` / `npm -v` 확인
- [ ] 프로젝트 폴더에 `npm install` 실행
- [ ] `npm run dev` 로컬 테스트 성공
- [ ] `npm run build` 빌드 성공
- [ ] PM2 설치 및 시작
- [ ] `http://localhost:3000` 접속 확인
- [ ] 방화벽 포트 (3000) 개방

---

## 🔧 Windows Server 2018 특화 팁

### IIS와 함께 운영하기

**현재 구조:**
```
IIS (포트 80)
├─ ASP Classic 사이트 (기존)
└─ 새 Node.js 앱 (포트 3000)
```

**URL 접근:**
```
- ASP Classic: http://www.17pop.co.kr
- Next.js:     http://www.17pop.co.kr:3000
  또는
               http://en.17pop.co.kr (별도 도메인)
```

**IIS 리버스 프록시 설정** (포트 3000 숨기기)

```
1. IIS 관리자 열기
2. "URL 다시 쓰기" 역할 설치
3. 규칙 추가:
   - 패턴: ^en/(.*)
   - 동작: localhost:3000/{R:1}
4. 저장

결과: http://www.17pop.co.kr/en → 자동으로 localhost:3000으로 연결
```

### 성능 최적화

```javascript
// next.config.js 수정
module.exports = {
  compress: true,        // 압축 활성화
  swcMinify: true,       // 더 빠른 빌드
  productionBrowserSourceMaps: false,  // 번들 크기 축소
};
```

---

## 🐛 문제 해결

### 문제: "npm install" 느림

```bash
# 캐시 초기화
npm cache clean --force

# 또는 더 빠른 패키지 관리자 사용
npm install -g pnpm
pnpm install  # npm보다 3배 빠름
```

### 문제: 포트 이미 사용 중

```bash
# 포트 3000 사용 중인 프로세스 찾기
netstat -ano | findstr :3000

# 다른 포트 사용
npm run dev -- -p 3001
```

### 문제: 방화벽 차단

```powershell
# PowerShell (관리자)
netsh advfirewall firewall show rule name="Node.js Port 3000"

# 규칙 삭제 후 다시 추가
netsh advfirewall firewall delete rule name="Node.js Port 3000"
netsh advfirewall firewall add rule ^
  name="Node.js Port 3000" ^
  dir=in action=allow protocol=tcp localport=3000
```

### 문제: PM2가 시작 안 됨

```bash
# PM2 상태 확인
pm2 status

# 로그 확인
pm2 logs

# 재설치
npm install -g pm2
pm2 install pm2-windows-startup
```

---

## 📊 성능 모니터링

### PM2로 모니터링

```bash
# 실시간 모니터링
pm2 monit

# 웹 대시보드 (포트 9615)
pm2 web
# http://localhost:9615 에서 보기
```

### Windows 작업 관리자

```
Ctrl+Shift+Esc → 프로세스 탭 → "node.exe" 검색
- CPU 사용률
- 메모리 사용량
- 네트워크 I/O
```

---

## 💾 백업 & 복구

### 정기 백업

```batch
REM 매일 자동 백업 (작업 스케줄러)
REM mimipop-backup.bat 파일 생성

@echo off
set BACKUP_DIR=D:\Backups\mimipop-%date%
mkdir %BACKUP_DIR%
xcopy C:\inetpub\wwwroot\mimipop-english %BACKUP_DIR% /E /I
echo Backup completed to %BACKUP_DIR%
```

### 복구

```bash
# 문제 발생 시
pm2 stop mimipop-en
pm2 delete mimipop-en

# 이전 버전에서 복구
xcopy D:\Backups\mimipop-2024-01-15 C:\inetpub\wwwroot\mimipop-english /E /I

# 다시 시작
npm install
npm run build
pm2 start npm --name "mimipop-en" -- start
```

---

## 🔐 보안

### HTTPS 설정 (중요!)

```bash
# Let's Encrypt 무료 인증서
# 또는
# Windows Server 인증서 사용

# IIS에서 HTTPS 바인딩 추가
# - 포트: 443
# - 인증서: [자신의 인증서]
```

### 환경 변수 보호

```bash
# .env.local 파일 생성 (절대 커밋 금지)
API_KEY=your_secret_key
DATABASE_URL=...

# .gitignore에 추가
echo .env.local >> .gitignore
```

---

## 📈 다음 단계

1. **모니터링 설정**
   ```bash
   pm2 install pm2-logrotate  # 로그 자동 정리
   ```

2. **자동 업데이트**
   ```bash
   pm2 install pm2-auto-pull   # GitHub 자동 동기화
   ```

3. **SSL/TLS**
   - Let's Encrypt 인증서 설치
   - IIS에서 HTTPS 활성화

4. **로드 밸런싱** (트래픽 많을 때)
   ```bash
   pm2 start npm -i max --name "mimipop" -- start
   # 모든 CPU 코어 사용
   ```

---

## 📞 빠른 참고

| 작업 | 명령어 |
|------|--------|
| 개발 시작 | `npm run dev` |
| 빌드 | `npm run build` |
| 서비스 시작 | `pm2 start npm --name "app" -- start` |
| 서비스 중지 | `pm2 stop app` |
| 로그 보기 | `pm2 logs app` |
| 상태 확인 | `pm2 list` |
| 재부팅 후 자동 시작 | `pm2 install pm2-windows-startup` |

---

## ✅ 최종 체크

```bash
# Windows Server 2018에서 실행 가능한가?
# ✅ YES! 단, Node.js 필수

# 기존 ASP Classic과 함께 운영 가능한가?
# ✅ YES! IIS에서 함께 실행

# 비용?
# ✅ 0원 (PM2 무료, Node.js 무료)

# 복잡한가?
# ✅ 아니오! (npm install → npm run build → PM2로 관리)
```

---

**이 가이드를 따르면 Windows Server 2018에서 완벽히 운영할 수 있습니다!** 🎉
