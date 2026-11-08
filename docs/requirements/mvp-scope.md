# Initial MVP Scope: Student Care Test

## Project Mission
The goal of the Student Care MVP is to validate a secure, responsive, and cross-platform communication and tracking mechanism between schools, teachers, and caregivers.

## Scope Boundaries

### In Scope for MVP
1. **Repository & Architecture Foundation**:
   - Monorepo using `pnpm` workspaces for clear boundary separation.
   - Strict TypeScript configuration shared across client and server.
   - Independent runtimes for Web, Mobile, and Backend API.
2. **User & School Domain Modeling**:
   - Four primary roles: `ADMIN`, `TEACHER`, `CAREGIVER`, `STUDENT`.
   - Core entity models for classrooms, schools, and attendance statuses.
3. **Web Interface (Next.js 14)**:
   - Modern App Router with responsive Tailwind CSS.
   - Modular navigation (Header, Sidebar, Footer) and Card components.
   - Design system tokens ready for Figma design-to-code workflow.
4. **Mobile Interface (Expo SDK 52)**:
   - Cross-platform welcome screen.
   - Daily attendance & alert summary cards.
   - Foundation for navigation between student profiles and care logs.
5. **Backend REST API (Express)**:
   - Structured JSON API format (`ApiResponse<T>`).
   - `/health` endpoint for automated probes and uptime reporting.
   - Environment-driven configuration without hardcoded values.
   - Local PostgreSQL database schemas and Docker Compose setup.

### Out of Scope for Initial MVP (Future Phases)
- Production Azure cloud resource provisioning (delayed until MVP validation).
- Live push notification delivery via APNs / FCM.
- Payment processing or subscription billing.
- Production OAuth / OpenID Connect single sign-on.

