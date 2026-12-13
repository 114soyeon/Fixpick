<img src="docs/images/logo.png" alt="고정콕 로고" width="150" />

# 고정콕 (Fixpick)

**TEAM 고정콕** · 구독 · 고정지출 통합 관리 · [https://fixpick-beta.vercel.app ↗](https://fixpick-beta.vercel.app)

> **고정지출을 콕 집어 확인하다**<br>구독·정기 결제의 일정과 금액이 여러 곳에 흩어져 있어 한눈에 보기 어려웠던 문제를 개선한 웹 서비스

## 프로젝트 정보

| 구분      | 내용                                              |
| --------- | ------------------------------------------------- |
| 기간      | 2026.11.02 ~ 2026.11.27 (약 1개월)                |
| 팀 구성   | 4명 (UI/UX 디자인 3명, 프론트엔드 개발 1명)       |
| 담당      | 프론트엔드 개발 (화면 구현 · API 연동 · 상태 관리) |

### 개발환경

<table>
  <tr>
    <th>구분</th>
    <th>기술</th>
  </tr>
  <tr>
    <td>💻 Frontend</td>
    <td>
      <img src="https://img.shields.io/badge/React-20232a?logo=react&logoColor=61DAFB" alt="React" height="20" />
      <img src="https://img.shields.io/badge/React_Query-FF4154?logo=reactquery&logoColor=white" alt="React Query" height="20" />
      <img src="https://img.shields.io/badge/Zustand-44337A" alt="Zustand" height="20" />
    </td>
  </tr>
  <tr>
    <td>🗄️ Backend</td>
    <td><img src="https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white" alt="Supabase" height="20" /></td>
  </tr>
  <tr>
    <td>🚀 Deployment</td>
    <td><img src="https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white" alt="Vercel" height="20" /></td>
  </tr>
  <tr>
    <td>🤝 Collaboration</td>
    <td>
      <img src="https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white" alt="Git" height="20" />
      <img src="https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white" alt="GitHub" height="20" />
      <img src="https://img.shields.io/badge/Slack-4A154B?logo=slack&logoColor=white" alt="Slack" height="20" />
      <img src="https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white" alt="Figma" height="20" />
    </td>
  </tr>
</table>

**목표** ① 구독 · 고정지출 통합 관리 ② 결제일 알림 사전 안내 ③ 캘린더 기반 결제 일정 조회 ④ 월간 · 연간 지출 리포트

<details>
<summary>📁 폴더 구조</summary>

```
src
├─ pages        # 화면 (홈, 내 고정지출, 캘린더, 리포트, 설정, 로그인, 회원가입)
├─ components   # 화면별 컴포넌트 (add-item, calendar, report, setting, sidebar, signup)
├─ api          # Supabase 요청 함수 (인증, 고정지출 등)
├─ queries      # React Query 데이터 불러오기
├─ store        # Zustand 로그인 상태
├─ hooks        # 공통 훅
├─ constants    # 카테고리, 카드 로고 등 고정 데이터
├─ utils        # 날짜·금액 포맷, 인증, 리포트 계산 등
├─ lib          # Supabase 연결
├─ styles       # 화면별 CSS
├─ router.jsx   # 페이지 경로
└─ main.jsx
```

</details>

## 담당 기능

### 1. 회원가입 · 이메일 인증

이메일 · 비밀번호 · 이름 · 휴대폰 번호 입력으로 가입하고, 인증번호를 메일로 발송해 `email_codes` 테이블에 저장 · 검증

<p align="left"><img src="docs/images/00_signup.png" alt="회원가입 화면" width="55%" /></p>

### 2. 로그인 · 아이디 · 비밀번호 찾기

아이디 저장 · 카카오 / Google 간편 로그인, 가입 정보로 아이디 찾기 · 비밀번호 재설정 링크 발송 — Supabase Auth로 세션 관리하고 재설정 링크는 `vercel.json` rewrite로 배포 환경까지 동작

<table>
  <tr>
    <th>로그인</th>
    <th>아이디 찾기</th>
    <th>비밀번호 찾기</th>
  </tr>
  <tr>
    <td><img src="docs/images/00_login.png" alt="로그인 화면" width="100%" /></td>
    <td><img src="docs/images/00_1_find_id.png" alt="아이디 찾기 화면" width="100%" /></td>
    <td><img src="docs/images/00_2_find_pw.png" alt="비밀번호 찾기 화면" width="100%" /></td>
  </tr>
</table>

### 3. 항목 추가 (Supabase 연동)

카테고리 · 이름 · 금액 · 결제일 · 만기일과 결제 수단을 입력해 `subscriptions` 테이블에 저장

<p align="left"><img src="docs/images/01_1_add_item.png" alt="항목 추가 화면" width="55%" /></p>

### 4. 내 고정지출 (필터 · 정렬 · 다음 결제일)

카테고리별 보기와 정렬, 결제 주기 기준으로 다음 결제일을 계산해 표시

<p align="left"><img src="docs/images/02_fix.png" alt="내 고정지출 화면" width="55%" /></p>

### 5. 결제 정보 수정 · 삭제

결제 수단 · 금액 · 결제일 등 결제 정보 변경과 삭제를 Supabase에 연동

<table>
  <tr>
    <th>고정지출 세부</th>
    <th>결제 정보 수정</th>
  </tr>
  <tr>
    <td><img src="docs/images/02_1_fix_detail.png" alt="고정지출 세부 화면" width="100%" /></td>
    <td><img src="docs/images/02_2_fix_add_item.png" alt="결제 정보 수정 화면" width="100%" /></td>
  </tr>
</table>

### 6. 설정 (알림 · 예산 · 결제 수단)

결제일 · 예산 초과 등 알림 켜기/끄기, 월 예산 저장, 카드 · 계좌 추가/수정/삭제 (`user_settings`, `payment_methods`)

<table>
  <tr>
    <th>설정</th>
    <th>결제 수단 추가</th>
  </tr>
  <tr>
    <td><img src="docs/images/05_setting.png" alt="설정 화면" width="100%" /></td>
    <td><img src="docs/images/05_setting_card.png" alt="결제 수단 추가 화면" width="100%" /></td>
  </tr>
</table>

## 트러블 슈팅

### 1. 외부 서비스 연동 : 인증 메일 · 소셜 로그인 · 재설정 링크

**S (Situation | 문제 상황)**
- 인증 메일 · 소셜 로그인 · 재설정 링크 코드는 완성됐지만 실제 환경에서 계속 실패
- SMTP 제한으로 가입 인증 메일이 오지 않았고, 배포 후에는 재설정 링크가 404, API가 405/502를 반환
- 카카오 로그인은 KOE205 오류가, 구글은 앱 게시 버튼이 눌리지 않는 문제가 발생

**T (Task | 해결 과제)**
- 코드가 아닌 배포 환경과 외부 서비스 설정에서 원인을 찾아 세 가지 연동을 실제 동작 상태로 만든다

**A (Action | 해결 과제)**
- HTTP 상태 코드와 에러 코드(KOE205, otp_expired)를 단계로 원인을 좁힘
- 인증 메일은 Vercel 서버리스 함수에서 직접 발송하도록 변경
- 재설정 링크 404는 `vercel.json` rewrite로 배포 환경까지 동작하도록 처리
- 카카오는 추가 기능 신청과 도메인 승인, 구글은 데이터 액세스 범위 · 개인정보처리방침 URL 등록과 Search Console 확인 후 게시

**R (Result | 해결 결과)**
- 가입 인증 · 비밀번호 재설정 · 소셜 로그인 전 과정이 실제 서비스에서 동작
- 외부 연동의 병목이 코드가 아니라 대시보드 설정 · 검증 · 승인 단계임을 확인

<details>
<summary>📸 화면 · 코드</summary>

<img src="docs/troubleshooting/00_signup_ui.png" alt="회원가입 화면" width="55%" />

```js
// /api/send-codes.js
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: { user: gmailUser, pass: gmailPass },
});
await transporter.sendMail({
  from: `"고정콕" <${gmailUser}>`,
  to: email,
  subject: "고정콕 가입 인증번호",
  html: `
    <p>고정콕 가입 인증번호는 아래입니다.</p>
    <p style="font-size:28px;letter-spacing:8px;"><b>${code}</b></p>
    <p>3분 안에 입력해 주세요.</p>`,
});
```

</details>

### 2. 목업 데이터 걷어내기 : 인증 · 서버 상태 분리

**S (Situation | 문제 상황)**
- Mock 데이터와 localStorage가 남아 실제 서버 데이터 조회가 되지 않음
- 로그아웃 후에도 대시보드 데이터가 남고 페이지 이동 시 인증 상태가 유지되지 않는 문제 발생

**T (Task | 해결 과제)**
- 인증 상태와 서버 데이터 관리 구조를 분리하고 실제 서버 데이터 연동

**A (Action | 해결 과제)**
- Zustand `authStore`로 인증 상태 통합
- React Query로 서버 상태 분리
- 로그아웃 시 `queryClient.clear()`로 캐시 초기화
- Supabase RLS 정책 및 API `select` 컬럼 수정

**R (Result | 해결 결과)**
- 실제 서버 데이터 기반 등록 · 조회 구현
- 로그아웃 후 이전 사용자 데이터가 남는 문제 개선
- 인증 및 데이터 관리 구조의 일관성 확보

<details>
<summary>📸 화면 · 코드</summary>

<img src="docs/troubleshooting/00_logout_ui.png" alt="로그아웃 화면" width="55%" />

```js
// /src/components/Layout.jsx
useEffect(() => {
  const stop = onAuthChange((session) => setAuth(session));
  return stop;
}, [setAuth]);

useEffect(() => {
  const id = user?.id;
  if (prevUserId.current === id) return;
  const wasLoggedIn = !!prevUserId.current;
  prevUserId.current = id;
  if (wasLoggedIn) queryClient.clear();
}, [user?.id, queryClient]);
```

</details>
