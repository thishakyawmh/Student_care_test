# Student Care Test — Complete Three-Application Frontend Development

> **IMPORTANT: ISOLATED EXPERIMENTAL REPOSITORY**  
> This project is a separate, experimental development testbed for the **Student Care** platform.  
> It is **NOT** connected to the production repository or the evaluation repository.  
> Do not configure remotes pointing to upstream production or evaluation codebases.

---

## 1. Overview & Applications

Student Care is a national school governance, classroom attendance, academic assessment, and caregiver communication platform built for the Sri Lankan school system based on the Figma design system truth (`https://www.figma.com/design/eYEOj3H4rTKlNCXAuNMi6H/Student-Care`).

This monorepo contains three independent frontend applications and three shared packages:

### Applications
1. **`apps/platform-admin/`**: **Platform Administrator Web Application**
   - **Framework:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
   - **Design Source:** Figma Canvas `0:1` (*Platform administrator portal - Light*, 28 frames)
   - **Runtime Port:** `http://localhost:3000`
   - **Key Features:** National Executive Dashboard, Sri Lanka 9 Provinces Breakdown, Schools Directory & Filters, School Details & Suspension Control, 3-Step Registration Wizard, Platform Users & Role Assignment, Parent Linkage Verification Support, and System Settings.

2. **`apps/school-admin/`**: **School Administrator Web Application**
   - **Framework:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
   - **Design Source:** Figma Canvas `2:3` (*School administrator web app - Light*, 34 frames across 1440px Desktop & 1180px Tablet)
   - **Runtime Port:** `http://localhost:3001`
   - **Key Features:** Ananda College (Colombo 10) Dashboard, Daily Roll Call Register with instant SMS alert trigger, Classroom Teacher Touch Roll Call Mode, Term Assessments & Mark Entry (0-100 scores with automated distinction grades A/B/C/S/F), Publish Official Marks to Caregivers, Classes & Streams Management, Staff Directory, Parent & Guardian Directory, and Emergency Circular Broadcast.

3. **`apps/parent-mobile/`**: **Parent Mobile Application**
   - **Framework:** Expo SDK 52, React Native 0.76, TypeScript
   - **Design Source:** Figma Canvas `98:2817` (*Parent mobile app - Light*, 14 frames & Canvas `2:2` UI Kit)
   - **Runtime:** Native Mobile Layout (441×900 mobile viewport) with bottom tab navigation
   - **Key Features:** Caregiver OTP Login (+94 phone), Active Child Switcher Bottom Sheet (Liam Chen Silva @ Ananda College & Maya Shantha @ Visakha Vidyalaya), Real-time Morning Roll Call Card with Checkmark & Time, February 2026 Monthly Attendance Calendar, Absence Leave Note Submission, Term 1 Official Report Card with Subject Scores & Teacher Comments, School Circulars with Emergency Dismissal Banner, and Multi-language support (English, Sinhala, Tamil).

### Shared Monorepo Packages
- **`packages/design-tokens/`**: Canonical design tokens derived directly from Figma variables (Material 3 Royal Purple `#6750a4`, `#fffbfe` canvas, `#f7f2fa` sidebar, `#eaddff` lavender, Inter typography, 4px/8px rhythm, shared Tailwind preset).
- **`packages/shared-types/`**: Comprehensive TypeScript domain models (`School`, `Classroom`, `StudentRecord`, `PlatformKPIs`, `PlatformAlert`, `ProvinceDistribution`, `Assessment`, `ExamMark`, `ParentAccountItem`, etc.).
- **`packages/shared-ui/`**: Reusable Web UI primitives (`AppShell`, `Button`, `DataTable`, `StatCard`, `StatusChip`, `ConfirmationModal`, `InputField`, `AlertBanner`, `Stepper`).

### Supporting Backend
- **`services/api/`**: Express TypeScript REST API with health check endpoint (`GET /health`).

---

## 2. Quick Start & Execution

### Prerequisites
- Node.js `v20.x` or `v22.x`
- `pnpm` (`v9.x`)

### Run Applications

```bash
# 1. Run Platform Administrator Web Portal (Port 3000)
pnpm run dev:platform
# Open: http://localhost:3000

# 2. Run School Administrator Web Portal (Port 3001)
pnpm run dev:school
# Open: http://localhost:3001

# 3. Run Parent Mobile Application (Expo Bundler Port 8081)
pnpm run dev:parent

# 4. Run Express REST API (Port 4000)
pnpm run dev:api
```

### Monorepo Validation Scripts

```bash
# Type check all 3 applications and 3 packages
pnpm run type-check

# Production build of web applications
pnpm --filter @student-care/platform-admin build
pnpm --filter @student-care/school-admin build
```

---

## 3. Project Structure

```
student-care-test/
├── apps/
│   ├── platform-admin/          # Next.js 14 Platform Admin Portal (Port 3000)
│   │   ├── app/
│   │   │   ├── page.tsx         # Screen 01: Executive Dashboard & Province Breakdown
│   │   │   ├── schools/         # Screen 02 & 03: Schools Directory & School Profile
│   │   │   ├── register/       # Screens 04-07: 3-Step Registration Wizard
│   │   │   ├── users/           # Screens 10, 11, 14-17: Platform Users & Roles
│   │   │   ├── parents/         # Screens 12, 13: Parent Verification Support
│   │   │   ├── settings/        # Screens 20-25: System Settings & Profile
│   │   │   └── activate/        # Screens 08, 09, 18, 19: Public Invitation Activation
│   │   ├── components/          # PlatformAdminShell & layout components
│   │   └── lib/mock-data/       # Realistic Sri Lankan national education dataset
│   ├── school-admin/            # Next.js 14 School Admin Portal (Port 3001)
│   │   ├── app/
│   │   │   ├── page.tsx         # Screen 01: School Dashboard (Ananda College)
│   │   │   ├── students/        # Screens 02 & 03: Students Directory & Profile
│   │   │   ├── attendance/      # Screen 04 & 16: Daily Roll Call & Teacher Tablet View
│   │   │   ├── assessments/     # Screens 05-08: Assessment & Mark Entry (A/B/C/S/F)
│   │   │   ├── academics/       # Screen 09: Classes & Academic Streams
│   │   │   ├── staff/           # Screen 10: Academic Staff Directory
│   │   │   ├── guardians/       # Screen 11: Parent & Guardian Contacts
│   │   │   ├── notices/         # Screen 12: Circular Broadcast & SMS
│   │   │   ├── reports/         # Screen 13: Reports & Term Audits
│   │   │   └── settings/        # Screens 14, 15: Bell times & School Configuration
│   │   ├── components/          # SchoolAdminShell & layout components
│   │   └── lib/mock-data/       # Ananda College roster and academic data
│   └── parent-mobile/           # Expo SDK 52 React Native App
│       ├── App.tsx              # Root Tab Navigator & Switcher Coordinator
│       ├── src/
│       │   ├── screens/         # Login, Home, Attendance, Results, Notices, Profile
│       │   ├── components/      # ChildSwitcherModal bottom sheet
│       │   ├── theme/           # Figma Material 3 Royal Purple palette
│       │   └── mock/            # Sunil Shantha Silva, Liam Chen & Maya mock profiles
├── packages/
│   ├── design-tokens/           # Canonical tokens & Tailwind preset
│   ├── shared-types/            # Unified TypeScript domain definitions
│   └── shared-ui/               # Reusable React UI components
├── services/
│   └── api/                     # Express REST API (GET /health)
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.base.json
```


## API security status

The Express API currently serves **in-memory mock users and school records**. These routes are intended only for local UI development. The versioned `/api/v1` mock API is disabled automatically when `NODE_ENV=production`; do not remove that guard until real authentication, role authorization, persistent storage, and tenant isolation are implemented.

The API now:
- Uses a bounded JSON body parser.
- Disables the Express `X-Powered-By` header.
- Requires an explicit non-wildcard `CORS_ORIGIN` and `DB_PASSWORD` in production configuration.
- Avoids logging query strings.
- Returns a generic response for unexpected server errors instead of exposing internal exception messages.

No real student, caregiver, attendance, assessment, or school records should be connected to this experimental repository. It is explicitly isolated from production and evaluation repositories.
