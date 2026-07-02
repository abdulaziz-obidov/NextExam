# NextExam Project Review and Roadmap

Bu fayl NextExam loyihasini tushunish, tekshirish va keyingi ishlarni tartibli davom ettirish uchun asosiy ishchi hujjatdir.

Maqsad: loyiha nima qilayotganini, hozir qayergacha tayyorligini, qaysi struktura bo'yicha yurishini va yana nimalar qo'shilishi kerakligini aniq ko'rsatish.

## 1. Loyiha nima qiladi?

NextExam - online English testing platform.

Bu platformada:

- Student ro'yxatdan o'tadi va login qiladi.
- Student o'z darajasi va kategoriyasiga qarab test tanlaydi.
- Student quiz ishlaydi.
- Tizim natijani hisoblaydi.
- Student javoblarini ko'rib chiqadi.
- Student noto'g'ri javoblar, bookmarklar, tarix, statistika va achievementlarni ko'radi.
- Admin subject, level, category, test, question va userlarni boshqaradi.
- Admin platforma statistikasi, importlar va activity loglarni ko'radi.

Version 1 faqat English uchun, lekin database va architecture kelajakda unlimited subject qo'shishga tayyor bo'lishi kerak.

## 2. Loyiha turi

Bu demo yoki tutorial project emas.

Bu:

- production-ready,
- portfolio quality,
- scalable,
- maintainable,
- SaaS-style,
- full stack platform

sifatida tayyorlanishi kerak.

## 3. Texnologiyalar

Frontend:

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- React Hook Form
- Zod
- Framer Motion
- Lucide Icons

Backend:

- Node.js
- Express
- TypeScript
- Prisma
- PostgreSQL
- JWT
- bcrypt
- Zod

Database:

- PostgreSQL
- Prisma ORM

## 4. Hozir loyiha qayergacha tayyor?

### Tayyor qismlar

- Monorepo workspace bor: `frontend` va `backend`.
- Frontend Vite + React + TypeScript bilan ishlaydi.
- Backend Express + TypeScript bilan ishlaydi.
- Prisma schema yozilgan.
- PostgreSQL uchun migration bor.
- Role modeli bor: `ADMIN`, `STUDENT`.
- Auth route'lar bor:
  - register
  - login
  - refresh
  - logout
- Password bcrypt bilan hash qilinadi.
- Access token va refresh token generatsiya qilinadi.
- Backendda auth middleware bor.
- Admin route'larda role check bor.
- Student dashboard API bor.
- Admin dashboard stats API bor.
- Frontend auth sahifasi bor.
- Frontend student dashboard bor.
- Frontend admin dashboard bor.
- Build ishlaydi:
  - backend build o'tadi.
  - frontend build o'tadi.

### Hozirgi muammolar

- Lint o'tmayapti.
- Backendda bir nechta `any` ishlatilgan.
- Frontend API interceptorida `any` ishlatilgan.
- `.env` path chalkash: backend `.env` bor, lekin `env.ts` hozir `../.env` o'qiydi.
- Refresh token production uchun yetarli darajada xavfsiz emas.
- Refresh token database'da saqlanmaydi.
- Token rotation/revoke yo'q.
- Frontendda expired access token bo'lsa avtomatik refresh qilish yo'q.
- Protected route component hali yo'q.
- Admin dashboard localStorage JSON buzilsa crash bo'lishi mumkin.
- Quiz engine hali yo'q.
- Question CRUD hali yo'q.
- User CRUD hali yo'q.
- Import CSV/Excel hali yo'q.
- Statistics, achievements, notifications, daily streak hali to'liq emas.
- Database schema yaxshi boshlangan, lekin ayrim relationlar kuchaytirilishi kerak.

## 5. Hozirgi real struktura

```txt
NextExam/
  README.md
  CHANGELOG.md
  package.json
  docker-compose.yml
  .env.example

  backend/
    package.json
    tsconfig.json
    eslint.config.js
    .env
    prisma/
      schema.prisma
      migrations/
    src/
      server.ts
      config/
        env.ts
        logger.ts
      middlewares/
        asyncHandler.ts
        error.middleware.ts
        rateLimiter.ts
      modules/
        admin/
          admin.controller.ts
        auth/
          auth.controller.ts
          auth.middleware.ts
          auth.repository.ts
          auth.schemas.ts
          auth.service.ts
        shared/
          prisma.ts
        user/
          user.controller.ts
      repositories/
        domain.repository.ts
        user.repository.ts
      services/
        auth.service.ts
        domain.service.ts
      scripts/
        seed.ts
      types/
        http.ts
      utils/
        httpResponses.ts
      validators/
        auth.validator.ts

  frontend/
    package.json
    tsconfig.json
    vite.config.ts
    tailwind.config.js
    src/
      main.tsx
      app/
        App.tsx
      features/
        auth/
          AuthPage.tsx
      pages/
        HomePage.tsx
        admin/
          AdminDashboardPage.tsx
        student/
          StudentDashboardPage.tsx
      services/
        api.ts
      styles/
        index.css
      types/
        css.d.ts

  database/
    README.md

  docs/
    README.md
    PROJECT_REVIEW_AND_ROADMAP.md

  design/
    README.md
```

## 6. Kerakli ideal struktura

Loyiha feature-based clean architecture bo'yicha quyidagicha kengayishi kerak.

```txt
backend/src/
  server.ts
  config/
  database/
  middlewares/
  modules/
    auth/
    user/
    admin/
    subject/
    level/
    category/
    topic/
    test/
    question/
    quiz/
    attempt/
    bookmark/
    achievement/
    notification/
    import/
    statistics/
    settings/
    activity-log/
    shared/
  repositories/
  services/
  validators/
  utils/
  types/
```

```txt
frontend/src/
  app/
  routes/
  shared/
    components/
    layouts/
    hooks/
    services/
    types/
    utils/
  features/
    auth/
    dashboard/
    subject/
    level/
    category/
    test/
    question/
    quiz/
    results/
    profile/
    settings/
    admin/
  pages/
  styles/
  assets/
```

## 7. Database holati

Hozir schema ichida asosiy modellar bor:

- Role
- User
- Subject
- Level
- Category
- Topic
- Test
- Question
- Option
- TestAttempt
- Answer
- Bookmark
- Achievement
- ActivityLog
- Setting
- WrongAnswer
- ImportHistory

Yetishmayotgan yoki kuchaytirish kerak bo'lgan joylar:

- `Notification` modeli qo'shilishi kerak.
- `TestAttempt.status` string emas, enum bo'lishi kerak.
- `Answer.selectedOption` string emas, `Option` relation bo'lishi kerak.
- `Bookmark.questionId` `Question` relation bo'lishi kerak.
- `WrongAnswer.questionId` `Question` relation bo'lishi kerak.
- Quiz mode uchun enum kerak:
  - PRACTICE
  - EXAM
- Test settings uchun fieldlar kerak:
  - questionCount
  - timerMinutes
  - shuffleQuestions
  - shuffleAnswers
- Daily streak uchun model yoki user statistic modeli kerak.
- Import history CSV/Excel import statusini saqlashi kerak.

## 8. Backend hozir nima qiladi?

### `server.ts`

Express app yaratadi.

Middleware ulaydi:

- helmet
- cors
- compression
- express.json
- rateLimiter

Route'lar:

- `GET /health`
- `/api/auth`
- `/api/admin`
- `/api/user`

Oxirida global error handler ulanadi.

### Auth module

Auth module quyidagilarni qiladi:

- register
- login
- refresh token orqali yangi access token berish
- logout
- JWT verify qilish
- role ma'lumotini token ichida saqlash

Kamchiligi:

- refresh token database'da saqlanmaydi.
- cookie parser ishlatilmagan, cookie qo'lda parse qilingan.
- frontend access token muddati tugaganda avtomatik refresh qilmaydi.

### Admin module

Admin module hozir:

- admin role tekshiradi.
- dashboard stats qaytaradi.
- subject CRUD qiladi.
- level CRUD qiladi.
- category CRUD qiladi.
- test CRUD qiladi.

Yetishmaydi:

- question CRUD
- user CRUD
- import CSV/Excel
- logs UI/API
- settings
- full validation

### User module

User module hozir:

- student dashboard data qaytaradi.
- profile data qaytaradi.
- last attempts ko'rsatadi.
- bookmarks ko'rsatadi.
- settings qaytaradi.

Yetishmaydi:

- profile update
- password change
- settings update
- history pagination
- statistics
- wrong answers
- achievements
- daily streak

## 9. Frontend hozir nima qiladi?

### Home page

Landing sahifa bor.

Unda:

- project nomi
- qisqa description
- auth link
- student dashboard link
- admin dashboard link

### Auth page

Login/register form bor.

Login/registerdan keyin:

- access token localStorage'ga yoziladi.
- user localStorage'ga yoziladi.
- role bo'yicha `/admin` yoki `/student` ga o'tadi.

Kamchiligi:

- form React Hook Form + Zod bilan yozilmagan.
- xatoliklar userga yaxshi formatda ko'rsatilmaydi.
- refresh token flow frontendda to'liq emas.

### Student dashboard

Student:

- recent attempts
- bookmarks

ko'radi.

Kamchiligi:

- quiz boshlash yo'q.
- level/category/test tanlash yo'q.
- statistics yo'q.
- profile/settings UI yo'q.

### Admin dashboard

Admin:

- users count
- subjects count
- tests count
- questions count
- attempts count

ko'radi.

Kamchiligi:

- subject/test boshqaruv sahifalari hali route sifatida yo'q.
- CRUD UI hali yo'q.
- question editor yo'q.
- import UI yo'q.

## 10. Birinchi tuzatish kerak bo'lgan ishlar

Bu ishlar platformani keyingi modullarga tayyorlab beradi.

### Step 1: Lint va type quality - DONE

Maqsad:

- [x] `npm run lint` rootdan o'tishi kerak.
- [x] `any` lint xatolari olib tashlanishi kerak.
- [x] unused importlar olib tashlanishi kerak.
- [x] `npm run build` rootdan o'tishi kerak.

Fayllar:

- `backend/src/middlewares/error.middleware.ts`
- `backend/src/modules/auth/auth.controller.ts`
- `backend/src/modules/auth/auth.repository.ts`
- `backend/src/scripts/seed.ts`
- `backend/src/utils/httpResponses.ts`
- `frontend/src/services/api.ts`

### Step 2: Env config - DONE

Maqsad:

- [x] backend `.env` aniq o'qilsin.
- [x] root `.env.example` yangilansin.
- [x] README ichida env setup aniq yozilsin.

Fayllar:

- `backend/src/config/env.ts`
- `.env.example`
- `README.md`

### Step 3: Frontend route guard - DONE

Maqsad:

- [x] student route faqat login bo'lgan student/admin uchun ochilsin.
- [x] admin route faqat admin uchun ochilsin.
- [x] localStorage parse xavfsiz bo'lsin.

Yangi fayllar:

- `frontend/src/routes/ProtectedRoute.tsx`
- `frontend/src/shared/utils/session.ts`

O'zgaradigan fayllar:

- `frontend/src/app/App.tsx`
- `frontend/src/pages/admin/AdminDashboardPage.tsx`
- `frontend/src/pages/student/StudentDashboardPage.tsx`

### Step 4: API client va refresh flow - DONE

Maqsad:

- [x] axios interceptor access token qo'shsin.
- [x] 401 bo'lsa `/auth/refresh` chaqirsin.
- [x] refresh muvaffaqiyatli bo'lsa request qayta yuborilsin.
- [x] refresh muvaffaqiyatsiz bo'lsa logout qilsin.

Fayllar:

- `frontend/src/services/api.ts`
- `frontend/src/shared/utils/session.ts`

### Step 5: Backend validation standard - DONE

Maqsad:

- [x] admin CRUD route'lar Zod bilan validate qilinsin.
- [x] response shape bir xil bo'lsin.
- [x] error handling consistent bo'lsin.

Yangi/yaxshilanadigan fayllar:

- `backend/src/modules/subject/`
- `backend/src/modules/level/`
- `backend/src/modules/category/`
- `backend/src/modules/test/`
- `backend/src/validators/`
- `backend/src/utils/httpResponses.ts`

Natija:

- `backend/src/validators/domain.validator.ts` qo'shildi.
- Admin subject, level, category va test CRUD route'lari Zod validationga o'tkazildi.
- Admin route'larda success/error response helperlar ishlatildi.
- Root `npm run lint` va `npm run build` o'tdi.

## 11. Keyingi katta modullar tartibi

### Module 01: Foundation cleanup

- lint fix
- env fix
- response helpers
- protected routes
- session utilities
- refresh interceptor

### Module 02: Subject, Level, Category full management - IN PROGRESS

Backend:

- [x] subject CRUD API
- [x] level CRUD API
- [x] category CRUD API
- [x] Zod validation

Frontend:

- [x] admin subject list
- [x] create/edit/delete subject
- [x] level management
- [x] category management

Natija:

- `/admin/subjects` route qo'shildi.
- Admin subject, level va category CRUD UI bitta management sahifaga ulandi.
- Dashboarddagi Subjects link React Router `Link`ga o'tkazildi.
- Root `npm run lint` va `npm run build` o'tdi.

### Module 03: Test management

Backend:

- test module
- test settings
- test publish/draft status

Frontend:

- admin test list
- create/edit/delete test
- assign subject/level/category

### Module 04: Question management

Backend:

- question CRUD
- options CRUD
- difficulty
- explanation
- imageUrl
- topic
- tags

Frontend:

- question list
- question editor
- option editor
- correct answer selector
- filters

### Module 05: Quiz engine

Backend:

- generate quiz by level/category/test
- difficulty distribution:
  - 20: 10 easy, 7 medium, 3 hard
  - 30: 15 easy, 10 medium, 5 hard
  - 40: 20 easy, 14 medium, 6 hard
  - 50: 25 easy, 17 medium, 8 hard
- shuffle questions
- shuffle answers
- start attempt
- auto save answer
- submit attempt
- calculate score

Frontend:

- choose level
- choose category
- choose question count
- choose timer
- practice mode
- exam mode
- quiz screen
- timer
- progress
- answer selection
- auto save

### Module 06: Results and review

Backend:

- result summary
- answer review
- wrong answer collection
- bookmark question

Frontend:

- result page
- correct/wrong review
- explanation display
- bookmark button
- retry wrong answers

### Module 07: Student profile and statistics

Backend:

- history
- statistics
- daily streak
- achievements
- settings

Frontend:

- profile page
- history page
- statistics cards
- achievements
- settings page

### Module 08: Admin users, logs, import

Backend:

- user CRUD
- role management
- activity logs
- CSV import
- Excel import
- import history

Frontend:

- users page
- logs page
- import page
- import result summary

## 12. Sahifalar ro'yxati

Public:

- `/`
- `/auth`

Student:

- `/student`
- `/student/choose`
- `/student/quiz/:attemptId`
- `/student/results/:attemptId`
- `/student/history`
- `/student/bookmarks`
- `/student/wrong-answers`
- `/student/profile`
- `/student/settings`

Admin:

- `/admin`
- `/admin/subjects`
- `/admin/levels`
- `/admin/categories`
- `/admin/tests`
- `/admin/questions`
- `/admin/users`
- `/admin/import`
- `/admin/logs`
- `/admin/settings`

## 13. API endpoint reja

Auth:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Student:

- `GET /api/user/dashboard`
- `GET /api/user/profile`
- `PATCH /api/user/profile`
- `PATCH /api/user/settings`
- `GET /api/user/history`
- `GET /api/user/statistics`
- `GET /api/user/bookmarks`
- `GET /api/user/wrong-answers`

Admin:

- `GET /api/admin/stats`
- `CRUD /api/admin/subjects`
- `CRUD /api/admin/levels`
- `CRUD /api/admin/categories`
- `CRUD /api/admin/tests`
- `CRUD /api/admin/questions`
- `CRUD /api/admin/users`
- `GET /api/admin/logs`
- `POST /api/admin/import/csv`
- `POST /api/admin/import/excel`

Quiz:

- `GET /api/quiz/options`
- `POST /api/quiz/start`
- `PATCH /api/quiz/attempts/:attemptId/answer`
- `POST /api/quiz/attempts/:attemptId/submit`
- `GET /api/quiz/attempts/:attemptId/result`
- `GET /api/quiz/attempts/:attemptId/review`

## 14. Production-ready bo'lishi uchun kerak bo'lgan talablar

Code quality:

- TypeScript strict mode
- no `any`
- lint clean
- consistent response shape
- consistent error handling
- reusable validation schemas

Security:

- strong JWT secrets
- refresh token rotation
- refresh token revoke
- httpOnly cookie
- CORS correct config
- rate limiting
- password hashing
- role-based access control

Database:

- proper relations
- indexes
- enums
- migrations clean
- seed script
- no orphan records

Frontend:

- protected routes
- loading states
- error states
- empty states
- responsive UI
- reusable components
- form validation
- query caching

Testing:

- backend unit tests
- backend integration tests
- frontend component tests
- critical e2e tests

Deployment:

- production env docs
- Docker setup
- database migration command
- build command
- start command

## 15. Ishni qanday davom ettiramiz?

Har safar yangi ish boshlaganda shu tartib ishlatiladi:

1. Shu fayldagi navbatdagi modul tanlanadi.
2. Modul uchun backend fayllar yaratiladi yoki tuzatiladi.
3. Modul uchun frontend sahifalar va componentlar yaratiladi.
4. Build va lint ishlatiladi.
5. `CHANGELOG.md` yangilanadi.
6. Shu faylda modul statusi yangilanadi.

## 16. Tavsiya qilingan birinchi amaliy ish

Eng birinchi ish:

`Module 01: Foundation cleanup`

Chunki hozir lint o'tmayapti va session/auth flow hali keyingi modullar uchun yetarlicha mustahkam emas.

Module 01 tugamaguncha katta quiz yoki admin CRUD UI boshlash tavsiya qilinmaydi.

## 17. Status checklist

- [x] Project initialization
- [x] Backend foundation
- [x] Prisma base schema
- [x] Auth basic API
- [x] Student dashboard basic API/UI
- [x] Admin dashboard basic API/UI
- [x] Lint clean
- [x] Env config clean
- [x] Protected routes
- [x] Refresh token frontend flow
- [x] Subject management full UI
- [x] Level management full UI
- [x] Category management full UI
- [ ] Test management full UI
- [ ] Question management
- [ ] Quiz engine
- [ ] Results review
- [ ] Student statistics
- [ ] Admin users
- [ ] CSV/Excel import
- [ ] Tests
- [ ] Deployment docs
