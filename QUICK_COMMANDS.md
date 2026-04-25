# Windows Server 2018 - 빠른 명령어 모음

## 🚀 5단계 설치 (복사 & 붙여넣기)

### 1단계: Node.js 확인
```bash
node -v
npm -v
```

예상 출력:
```
v18.18.0 이상
9.6.0 이상
```

---

### 2단계: 프로젝트 폴더로 이동
```bash
cd C:\inetpub\wwwroot\mimipop-english
```

또는 자신의 경로:
```bash
cd "프로젝트 경로"
```

---

### 3단계: 의존성 설치
```bash
npm install
```

⏱️ 소요 시간: 2-3분
✅ 완료 메시지: "added 200+ packages"

---

### 4단계: 빌드 (production용)
```bash
npm run build
```

⏱️ 소요 시간: 1-2분
✅ 결과: `.next` 폴더 생성됨

---

### 5단계: PM2로 서비스 시작

#### 5-1) PM2 설치 (처음 한 번만)
```bash
npm install -g pm2
```

#### 5-2) 앱 시작
```bash
npm run build
pm2 start npm --name "mimipop-en" -- start
pm2 save
```

#### 5-3) 확인
```bash
pm2 list
```

예상 출력:
```
┌─────────────────┬───────┬─────────┬────────┐
│ Name            │ PID   │ Status  │ Uptime │
├─────────────────┼───────┼─────────┼────────┤
│ mimipop-en      │ 5840  │ online  │ 2h     │
└─────────────────┴───────┴─────────┴────────┘
```

---

## 🌐 접속 확인

```
http://localhost:3000
```

또는 다른 컴퓨터에서:
```
http://서버IP:3000
```

---

## 📋 일상적인 명령어

### 상태 확인
```bash
pm2 list
pm2 status
```

### 로그 보기
```bash
pm2 logs mimipop-en
```

### 앱 중지
```bash
pm2 stop mimipop-en
```

### 앱 재시작
```bash
pm2 restart mimipop-en
```

### 앱 삭제
```bash
pm2 delete mimipop-en
```

---

## 🔧 개발 모드 (테스트용)

```bash
# 개발 서버 시작 (저장 시 자동 새로고침)
npm run dev

# 다른 포트 사용
npm run dev -- -p 3001
```

접속:
```
http://localhost:3000
```

중지:
```
Ctrl + C
```

---

## 🐛 문제 해결 명령어

### 포트 이미 사용 중인 경우
```bash
# 포트 3000 사용 중인 프로세스 찾기
netstat -ano | findstr :3000

# 예상 출력:
# TCP    0.0.0.0:3000    0.0.0.0:0    LISTENING    5840

# 프로세스 종료 (PID 5840)
taskkill /PID 5840 /F

# 또는 다른 포트 사용
npm run dev -- -p 3001
```

### npm install 느린 경우
```bash
# 캐시 초기화
npm cache clean --force

# 다시 시도
npm install
```

### 패키지 의존성 문제
```bash
# 기존 파일 삭제
rmdir /s /q node_modules
del package-lock.json

# 재설치
npm install
```

### PM2 자동 시작 안 될 때
```bash
# PM2 재설치
npm install -g pm2
pm2 install pm2-windows-startup
pm2 save
```

---

## 🔐 방화벽 포트 개방 (관리자 권한)

```powershell
# PowerShell (관리자)에서 실행

# 포트 3000 개방
netsh advfirewall firewall add rule `
  name="Node.js Port 3000" `
  dir=in action=allow protocol=tcp localport=3000

# 포트 3001 개방 (대체 포트)
netsh advfirewall firewall add rule `
  name="Node.js Port 3001" `
  dir=in action=allow protocol=tcp localport=3001
```

---

## 📊 모니터링

### PM2 모니터링 (실시간)
```bash
pm2 monit
```

### PM2 웹 대시보드
```bash
pm2 web
```

브라우저에서 접속:
```
http://localhost:9615
```

### Windows 작업 관리자
```bash
Ctrl + Shift + Esc
# "프로세스" 탭에서 "node.exe" 검색
```

---

## 📝 로그 관리

### 최근 로그 보기
```bash
pm2 logs mimipop-en --lines 50
```

### 특정 시간 로그
```bash
pm2 logs mimipop-en --lines 100
```

### 로그 파일 위치
```
C:\Users\[사용자]\.pm2\logs\
```

---

## 🚨 긴급 상황 처리

### 앱이 안 켜질 때
```bash
# 1. 모든 PM2 프로세스 종료
pm2 kill

# 2. 기존 설정 제거
pm2 delete all

# 3. 로그 확인
pm2 logs

# 4. 다시 시작
npm run build
pm2 start npm --name "mimipop-en" -- start
```

### 메모리 부족 시
```bash
# 메모리 사용 확인
pm2 list

# 불필요한 프로세스 종료
pm2 delete [앱이름]

# 또는 앱 재시작 (메모리 정리)
pm2 restart mimipop-en
```

### 파일 수정 후 반영하지 않을 때
```bash
# 캐시 제거
rm -r .next

# 재빌드
npm run build

# 재시작
pm2 restart mimipop-en
```

---

## 📈 성능 최적화

### 메모리 절약
```bash
# 싱글 프로세스 모드
pm2 start npm --name "mimipop-en" -- start

# 또는 클러스터 모드 (고성능)
pm2 start npm -i max --name "mimipop-en" -- start
```

### 로그 정리 (자동)
```bash
pm2 install pm2-logrotate
```

---

## 🔄 정기 점검 목록

```bash
# 매주 실행하기

# 1. 상태 확인
pm2 list

# 2. 로그 확인 (에러 있는지)
pm2 logs mimipop-en --lines 100

# 3. 디스크 공간 확인
disk usage

# 4. 업데이트 확인
npm outdated

# 5. 보안 취약점 확인
npm audit
```

---

## 📞 위기 대응

| 상황 | 명령어 |
|------|--------|
| **앱이 안 켜짐** | `pm2 logs mimipop-en` |
| **포트 충돌** | `netstat -ano \| findstr :3000` |
| **느린 성능** | `pm2 list` → 메모리 확인 |
| **메모리 누수** | `pm2 restart mimipop-en` |
| **파일 변경 미반영** | `rm -r .next && npm run build` |
| **전체 재시작** | `pm2 kill && npm run build && pm2 start...` |

---

## ✅ 최종 체크리스트

```bash
# 운영 전 확인 사항

pm2 list                    # ✓ 앱이 online 상태인가?
pm2 logs mimipop-en         # ✓ 에러가 없는가?
curl http://localhost:3000  # ✓ 응답이 정상인가?
netstat -ano | findstr 3000 # ✓ 포트가 열려있는가?
```

모두 OK면 운영 준비 완료! 🎉

---

**이 파일을 북마크하고 필요할 때마다 참고하세요!** 📌
