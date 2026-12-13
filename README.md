<img src="docs/images/logo.png" alt="고정콕 로고" width="150" />

# 📌 고정콕 (Fixpick)

> **고정지출을 콕 집어 확인하다.**<br>
> 구독 · 정기 결제의 일정과 금액이 여러 곳에 흩어져 있어 한눈에 보기 어려웠던 문제를 개선한 웹 서비스

## 📋 프로젝트 정보

| 항목       | 내용                                       |
| -------- | ---------------------------------------- |
| 기간      | 2026.11.02 ~ 2026.11.27 (약 1개월)          |
| 팀 구성   | 4명 (UI/UX 디자인 3명, 프론트엔드 개발 1명) |
| 담당      | 프론트엔드 개발 (화면 구현 · API 연동 · 상태 관리) |
| 배포링크     | [https://fixpick-beta.vercel.app](https://fixpick-beta.vercel.app) |

### 1. 기획의도

| 항목 | 내용 |
| --- | --- |
| **문제** | 결제 정보가 앱마다 흩어져 있어, 한 달 총액과 다음 결제일을 한눈에 파악하기 어려움 |
| **불편함** | 메모 · 스프레드시트에 의존할 때 결제일을 놓치기 쉽고, 소비 흐름을 되돌아보기 번거로움 |
| **해결 방향** | 흩어진 결제 정보를 한곳에 모아 캘린더로 일정을 확인하고, 월간 · 연간 리포트로 소비 흐름을 시각화 |

### 2. 프로젝트 목표

1. **통합 관리** — 구독 · 정기 고정지출을 한곳에서 관리
2. **일정 안내** — 결제일 알림으로 지출 일정을 사전에 안내
3. **일정 조회** — 캘린더 기반으로 결제 일정 조회 · 관리
4. **소비 시각화** — 월간 · 연간 리포트로 소비 흐름 확인

### 3. 개발환경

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

## 🛠️ 담당 기능

### 1. 회원가입 — 이메일 인증

- **입력** 이메일 · 비밀번호 · 이름 · 휴대폰 번호
- **인증** 가입 인증번호를 메일로 발송
- **저장** `email_codes` 테이블에 인증번호 · 시도 횟수 저장 후 검증

<p align="left"><img src="docs/images/00_signup.png" alt="회원가입 화면" width="55%" /></p>

### 2. 로그인 — 아이디 · 비밀번호 찾기

- **로그인** 아이디 저장, 카카오 / Google 간편 로그인
- **찾기** 가입 정보로 아이디 찾기 · 비밀번호 재설정 링크 발송
- **구현** Supabase Auth로 세션 관리
- **배포 대응** 재설정 링크는 `vercel.json` rewrite로 배포 환경까지 동작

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

### 3. 항목 추가 — Supabase 연동

- **입력** 카테고리 · 이름 · 금액 · 결제일 · 만기일
- **결제 수단** 등록해 둔 카드 · 계좌에서 선택
- **저장** `subscriptions` 테이블에 연동 저장

<p align="left"><img src="docs/images/01_1_add_item.png" alt="항목 추가 화면" width="55%" /></p>

### 4. 내 고정지출 — 필터 · 정렬 · 다음 결제일

- **필터 · 정렬** 카테고리별 보기와 정렬
- **다음 결제일** 결제 주기 기준으로 계산해 표시

<p align="left"><img src="docs/images/02_fix.png" alt="내 고정지출 화면" width="55%" /></p>

### 5. 결제 정보 수정 · 삭제

- **수정 · 삭제** 결제 수단 · 금액 · 결제일 등 결제 정보 변경과 삭제
- **연동** 변경값을 Supabase에 저장
- **알림 저장** 세부 페이지에서 **결제 알림 · 만기 전 알림**(며칠 전)을 고르면 해당 항목에 바로 저장
(`payment_alert_days`, `expiry_alert_days`)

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

### 6. 설정 — 알림 · 예산 · 결제 수단

- **알림** 결제일 · 예산 초과 · 큰 지출 · 약정 · 만기 알림 켜기/끄기
- **예산** 월 예산 저장과 초과 판단 기준
- **결제 수단** 카드 · 계좌 추가 / 수정 / 삭제 (`user_settings`, `payment_methods`)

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

## 🔍 트러블 슈팅

### 1. 외부 서비스 연동 — 인증 메일 · 소셜 로그인 · 재설정 링크

<table>
  <tr>
    <td width="170"><b>S (Situation)</b> 문제 상황</td>
    <td>
      <ul>
        <li>코드는 완성됐지만 실제 환경에서 계속 실패</li>
        <li>SMTP 제한으로 가입 인증 메일이 오지 않음</li>
        <li>배포 후 재설정 링크 404, API 405/502</li>
        <li>카카오 로그인 KOE205 오류, 구글 앱 게시 버튼 누르지 못함</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="170"><b>T (Task)</b> 해결 과제</td>
    <td>
      <ul>
        <li>코드가 아닌 배포 환경 · 외부 서비스 설정에서 원인 찾기</li>
        <li>세 가지 연동을 실제 동작 상태로 만들기</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="170"><b>A (Action)</b> 해결 과정</td>
    <td>
      <ul>
        <li>HTTP 상태 코드 · 에러 코드(KOE205, otp_expired)로 원인을 단계별로 추적</li>
        <li>인증 메일: Vercel 서버리스 함수에서 직접 발송하도록 변경</li>
        <li>재설정 링크 404: <code>vercel.json</code> rewrite로 경로 수정</li>
        <li>카카오: 추가 기능 신청과 도메인 승인</li>
        <li>구글: 데이터 액세스 범위 · 개인정보처리방침 URL 등록 후 Search Console 확인까지 마침</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="170"><b>R (Result)</b> 해결 결과</td>
    <td>
      <ul>
        <li>가입 인증 · 비밀번호 재설정 · 소셜 로그인 정상 동작</li>
        <li>병목이 코드가 아니라 설정 · 검증 · 승인 단계임을 확인</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary>📸 1. 외부 서비스 연동 — 화면 · 코드</summary>

<img src="docs/troubleshooting/signup.png" alt="회원가입 화면" width="55%" />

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

### 2. 목업 데이터 걷어내기 — 인증 · 서버 상태 분리

<table>
  <tr>
    <td width="170"><b>S (Situation)</b> 문제 상황</td>
    <td>
      <ul>
        <li>Mock 데이터와 localStorage가 남아 실제 서버 조회가 되지 않음</li>
        <li>로그아웃 후에도 대시보드 데이터가 남음</li>
        <li>페이지를 이동하면 인증 상태가 유지되지 않음</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="170"><b>T (Task)</b> 해결 과제</td>
    <td>
      <ul>
        <li>인증 상태와 서버 데이터 관리 구조를 분리</li>
        <li>실제 서버 데이터와 연동</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="170"><b>A (Action)</b> 해결 과정</td>
    <td>
      <ul>
        <li>Zustand <code>authStore</code>로 인증 상태 통합</li>
        <li>React Query로 서버 상태 분리</li>
        <li>로그아웃 시 <code>queryClient.clear()</code>로 캐시 초기화</li>
        <li>Supabase RLS 정책 및 API <code>select</code> 컬럼 수정</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="170"><b>R (Result)</b> 해결 결과</td>
    <td>
      <ul>
        <li>실제 서버 데이터 기반 등록 · 조회 구현</li>
        <li>로그아웃 후 이전 사용자 데이터가 남는 문제 개선</li>
        <li>인증 및 데이터 관리 구조의 일관성 확보</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary>📸 2. 목업 데이터 걷어내기 — 화면 · 코드</summary>

<img src="docs/troubleshooting/dashboard_logout.png" alt="로그아웃 후 대시보드 — 이전 사용자 데이터 없음" width="55%" />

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
