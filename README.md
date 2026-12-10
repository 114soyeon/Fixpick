<img src="docs/images/logo.png" alt="고정콕 로고" width="220" />

# 고정콕 (Fixpick)

**TEAM 고정콕** · 구독 · 고정지출 통합 관리 프로젝트

**고정지출을 콕 집어 확인하다**  
구독 서비스와 정기적인 고정지출의 결제일·금액이 여러 곳에 분산되어 있어, 전체 지출 현황을 한곳에서 파악하고 관리하기 어렵다는 문제를 개선한 웹 서비스

[https://fixpick-beta.vercel.app](https://fixpick-beta.vercel.app)

## 프로젝트 정보

| 구분      | 내용                                        |
| --------- | ------------------------------------------- |
| 기간      | 2026.11.02 ~ 2026.11.27 (약 1개월)          |
| 팀 구성   | 4명 (UI/UX 디자인 3명, 프론트엔드 개발 1명) |
| 담당      | 프론트엔드 개발 (화면 구현 · API 연동 · 상태 관리) |
| 디자인 툴 | Figma                                       |
| 협업 툴   | Slack, GitHub, Figma, Google 스프레드시트   |

**프로젝트 목표**

1. 구독 서비스 및 정기적인 고정지출 통합 관리 기능 구현
2. 결제일 알림을 통한 지출 일정 사전 안내 기능 구현
3. 캘린더 기반 결제 일정 조회 및 관리 기능 구현
4. 월간 · 연간 지출 리포트를 통한 소비 흐름 시각화 기능 구현

### 개발환경

| 구분         | 사용 기술                    |
| ------------ | ---------------------------- |
| Frontend     | React, React Query, Zustand  |
| Backend      | Supabase (DB)                |
| Deployment   | Vercel                       |
| Collaboration| Git, GitHub, Slack           |

### 폴더 구조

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

## 담당 기능

### 1. 회원가입 · 이메일 인증

<img src="docs/images/00_signup.png" alt="회원가입 화면" width="100%" />

- 가입 : 이메일, 비밀번호, 이름, 휴대폰 번호 입력 후 가입
- 구현 : 가입 인증번호를 이메일로 발송하고, `email_codes` 테이블에 인증번호·시도 횟수를 저장해 검증

### 2. 로그인 · 아이디 · 비밀번호 찾기

<img src="docs/images/00_login.png" alt="로그인 화면" width="100%" />

| 아이디 찾기 | 비밀번호 찾기 |
| ----------- | ------------- |
| <img src="docs/images/00_1_find_id.png" alt="아이디 찾기 화면" width="100%" /> | <img src="docs/images/00_2_find_pw.png" alt="비밀번호 찾기 화면" width="100%" /> |

- 로그인 : 아이디 저장, 카카오 · Google 간편 로그인
- 찾기 : 가입 정보로 아이디 찾기, 비밀번호 재설정 링크 발송
- 구현 : Supabase Auth로 세션 관리, 재설정 링크는 `vercel.json` rewrite로 배포 환경까지 동작하도록 처리

### 3. 항목 추가 (Supabase 연동)

<img src="docs/images/01_1_add_item.png" alt="항목 추가 화면" width="100%" />

- 항목 입력 : 카테고리, 이름, 금액, 결제일, 만기일
- 결제 수단 선택 : 등록해 둔 카드나 계좌에서 선택
- 구현 : 입력한 고정지출 항목을 Supabase `subscriptions` 테이블에 저장하는 연동

### 4. 내 고정지출 (추가 · 필터 정렬 · 다음 결제일 계산)

<img src="docs/images/02_fix.png" alt="내 고정지출 화면" width="100%" />

- 필터 · 정렬 : 카테고리별 보기와 정렬
- 구현 : 항목 추가 데이터 연동, 결제 주기 기준 다음 결제일 계산

### 5. 결제 정보 수정 · 삭제

| 고정지출 세부 | 결제 정보 수정 |
| ------------ | -------------- |
| <img src="docs/images/02_1_fix_detail.png" alt="고정지출 세부 화면" width="100%" /> | <img src="docs/images/02_2_fix_add_item.png" alt="결제 정보 수정 화면" width="100%" /> |

- 수정 : 결제 수단, 금액, 결제일 등 결제 정보 변경
- 구현 : 결제 정보 수정 · 삭제 기능의 Supabase 데이터 연동

### 6. 설정 (알림 · 예산 · 결제 수단)

| 설정 | 결제 수단 추가 |
| ---- | -------------- |
| <img src="docs/images/05_setting.png" alt="설정 화면" width="100%" /> | <img src="docs/images/05_setting_card.png" alt="결제 수단 추가 화면" width="100%" /> |

- 알림 설정 : 결제일, 예산 초과, 큰 지출, 약정 · 만기 알림 켜기/끄기
- 예산 : 한 달 예산 등록 및 초과 판단 기준 저장
- 결제 수단 : 카드 · 계좌 추가, 수정, 삭제
- 구현 : 설정 값과 결제 수단의 저장 · 조회 · 수정 · 삭제 연동 (`user_settings`, `payment_methods`)

<br>

## 트러블 슈팅

### 외부 서비스 연동 : 인증 메일 · 소셜 로그인 · 재설정 링크

<img src="docs/troubleshooting/00_signup_ui.png" alt="회원가입 화면" width="100%" />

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

**어려웠던 점**

- 코드 로직은 완성됐는데 실제 환경에서 계속 실패했다. 공식 SMTP 제한 때문에 메일이 오지 않았고, 배포 후에는 비밀번호 재설정 링크가 404, API가 405/502를 냈다. 카카오 로그인은 KOE205 오류가 났고, 구글은 앱 게시 버튼이 눌리지 않았다.

**해결 방법**

- HTTP 상태 코드와 에러 코드(KOE205, otp_expired)를 단계로 원인을 좁혀 갔다. 메일은 Vercel 서버리스 함수에서 직접 보내도록 바꿨고, 재설정 링크 404는 `vercel.json` rewrite로 해결했다. 카카오는 추가 기능 신청과 도메인 승인을 받았고, 구글은 데이터 액세스 범위와 개인정보처리방침 URL을 등록하고 Search Console 확인을 마친 뒤 게시했다.

**배운 점**

- 외부 연동은 코드보다 설정과 승인에서 막힌다. 실제 서비스는 대시보드 설정, 검증, 승인 단계에서 멈춘다.

### 목업 데이터 걷어내기 : 인증 · 서버 상태 분리

<img src="docs/troubleshooting/00_logout_ui.png" alt="로그아웃 화면" width="100%" />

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

**어려웠던 점**

- 항목을 등록한 뒤 내 고정지출 페이지에서 조회되지 않았다. 화면은 완성됐지만 대부분 목업과 localStorage 데이터였고, Supabase로 바꾸자 RLS 때문에 데이터가 읽히지 않았다. 로그아웃해도 대시보드가 비워지지 않았고, 페이지를 이동하면 로그아웃됐다.

**해결 방법**

- 인증 상태는 authStore 하나로 통일하고, 서버 상태는 React Query로 분리했다. 로그아웃할 때는 페이지만 이동하지 않고 `queryClient.clear()`로 캐시도 함께 지웠다. RLS 정책과 API select 컬럼도 다시 정리해 실제 서버 데이터가 화면에 반영되도록 데이터 연동 흐름을 개선했다.

**배운 점**

- 화면에 데이터가 표시되는 것과 실제 서버 데이터가 정상적으로 저장 · 조회되는 것은 다른 문제다. 인증, 서버, UI 상태를 한곳에 섞으면 로그아웃과 캐시 문제가 다시 생긴다.

**향후 개선 방안**

- 등록 · 수정 · 삭제 이후 관련 조회 데이터가 최신 상태로 유지되도록 React Query의 캐싱 및 무효화 전략을 체계적으로 적용하고, 다양한 사용자 계정과 데이터 상황에서 검증을 강화하겠다.
