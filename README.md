# ABG Internal Dashboard - RBAC Demo

Professional Role-Based Access Control dashboard demo for **PT. Aine Berkarya Group**.

This project is a dummy enterprise dashboard application built for demonstration, documentation, and academic reporting purposes. It simulates how different user roles access different features inside a company dashboard using an RBAC model.

## Overview

**ABG Internal Dashboard** demonstrates a simple but realistic access control flow:

```text
User -> Login -> Role Identification -> Permission Validation -> Dashboard Access
```

The main RBAC relationship used by the application is:

```text
User -> Role -> Permission -> Feature Access
```

The system does not use a real backend. Authentication, session handling, and data access are simulated using browser LocalStorage and static JSON files.

## Key Features

- Professional company login page with ABG branding.
- LocalStorage-based authentication simulation.
- Role-based dashboard rendering.
- Permission-based sidebar filtering.
- Protected pages with 403 Access Denied behavior.
- Admin dashboard with management, finance, permission, and audit access.
- Employee dashboard with limited project and task access.
- Static JSON mock database for users, roles, permissions, projects, tasks, finance, and audit logs.
- Responsive layout for desktop and mobile.

## Technology Stack

| Area | Technology |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Pattern | shadcn/ui-inspired local components |
| Icons | Lucide React |
| Authentication | LocalStorage session simulation |
| Data Source | Static JSON mock database |

## User Roles

### Admin

Admin has full access to operational and administrative features.

Permissions:

- `dashboard.view`
- `user.manage`
- `project.manage`
- `finance.view`
- `permission.manage`
- `audit.view`

Accessible modules:

- Dashboard
- User Management
- Projects
- Finance
- Permissions
- Audit Log

### Employee

Employee has limited access focused on assigned work only.

Permissions:

- `dashboard.view`
- `project.view`
- `task.view`

Accessible modules:

- Dashboard
- Projects
- My Tasks

## Demo Accounts

| Role | Name | Username | Password |
|---|---|---|---|
| Admin | Ahmad Fauzi | `admin` | `admin123` |
| Employee | Budi Santoso | `employee` | `emp123` |
| Employee | Sari Indah Lestari | `sari` | `sari123` |

## Pages

| Route | Description | Access |
|---|---|---|
| `/login` | Login page | Public |
| `/dashboard` | Role-based dashboard | Admin, Employee |
| `/users` | User management | Admin only |
| `/projects` | Project list and management | Admin, Employee |
| `/finance` | Financial summary | Admin only |
| `/permissions` | Permission matrix | Admin only |
| `/audit` | Audit activity log | Admin only |
| `/tasks` | Employee task list | Employee |
| `/403` | Access denied page | Unauthorized access |

## Folder Structure

```text
app/
  login/
  dashboard/
  users/
  projects/
  finance/
  permissions/
  audit/
  tasks/
  403/
components/
  auth/
  dashboard/
  finance/
  layout/
  permissions/
  projects/
  tasks/
  ui/
  users/
data/
  users.json
  roles.json
  permissions.json
  projects.json
  tasks.json
  finance.json
  audit.json
lib/
  hooks/
  auth.ts
  constants.ts
  rbac.ts
  utils.ts
types/
public/
  assets/
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open the application in the browser:

```text
http://localhost:3000
```

### 3. Build for Production

```bash
npm run build
```

### 4. Run Linter

```bash
npm run lint
```

## RBAC Implementation Notes

The RBAC system is implemented through:

- `data/roles.json` for role definitions.
- `data/permissions.json` for permission registry.
- `lib/rbac.ts` for permission checking helpers.
- `lib/constants.ts` for route-to-permission mapping and sidebar navigation rules.
- `components/auth/ProtectedRoute.tsx` for client-side route protection.
- `components/auth/PermissionGate.tsx` for hiding restricted UI actions.

Because the application uses LocalStorage, access control is designed for demonstration only. In a production application, permission validation must be enforced by the backend/API layer.

## Screenshot Targets

Recommended screenshots for reports or presentations:

1. Login Page
2. Admin Dashboard
3. User Management Page
4. Finance Page
5. Employee Dashboard
6. Employee Projects Page
7. Access Denied Page

## Limitations

This project is intentionally built as a demo system.

- No real backend.
- No real database.
- No password hashing.
- No server-side session validation.
- LocalStorage is not secure for production authentication.
- Static JSON data does not persist create/update/delete actions.

## Project Status

Current status: **Demo-ready**

The application is suitable for:

- Academic report screenshots.
- RBAC concept demonstration.
- Portfolio showcase.
- Internal access-control explanation.

## License

This project is created for demonstration and educational purposes.

