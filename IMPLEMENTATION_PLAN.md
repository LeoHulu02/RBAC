# IMPLEMENTATION PLAN
## RBAC Company Dashboard Demo
### PT. Aine Berkarya Group (ABG)

---

> **STATUS: PLANNING PHASE — No code has been written yet.**
> This document must be reviewed and approved before any development begins.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Objective](#2-project-objective)
3. [Proposed Technology Stack](#3-proposed-technology-stack)
4. [System Architecture Plan](#4-system-architecture-plan)
5. [User Roles Design](#5-user-roles-design)
6. [Application Pages Planning](#6-application-pages-planning)
7. [UI/UX Design Guidelines](#7-uiux-design-guidelines)
8. [Folder Structure Plan](#8-folder-structure-plan)
9. [Data Model Design](#9-data-model-design)
10. [Authentication Flow](#10-authentication-flow)
11. [RBAC Implementation Strategy](#11-rbac-implementation-strategy)
12. [Testing Scenario Plan](#12-testing-scenario-plan)
13. [Screenshot Requirements](#13-screenshot-requirements)
14. [Development Phase Plan](#14-development-phase-plan)
15. [Risk and Limitation](#15-risk-and-limitation)

---

## 1. Project Overview

### Project Name
**ABG Internal Dashboard — RBAC Demo System**
*PT. Aine Berkarya Group · Professional · Trusted · Innovative*

### Purpose
This project is a professional enterprise-grade dashboard simulation built to demonstrate Role-Based Access Control (RBAC) in a realistic company environment. It is intended for academic documentation, portfolio showcasing, and demonstrating access control architecture to stakeholders.

### Background
Modern enterprise applications serve multiple types of users with different levels of access to information and system features. A Finance Manager should not see the same menu as a regular Employee. An Administrator requires full control over user management and system settings, while an Employee only needs access to their own tasks and assigned projects.

Without a structured access control mechanism, organizations face serious risks including data leakage, unauthorized modifications, and compliance violations. The solution to this problem is **Role-Based Access Control (RBAC)** — a security paradigm where system access is determined by the role assigned to a user, not the identity of the user itself.

### Why This System Is Created
This system is created to:
- Demonstrate a working RBAC implementation in a real-world enterprise dashboard context
- Serve as academic material and documentation reference
- Showcase how different user roles experience different interfaces and feature access
- Provide a professional-looking demo suitable for presentation to professors, stakeholders, and technical reviewers

### Relationship with Role-Based Access Control (RBAC)
RBAC is the core concept driving every design decision in this project:

- **Role** → Defines what category of user someone is (e.g., Admin, Employee)
- **Permission** → Defines what actions or views are allowed (e.g., `finance.view`, `user.manage`)
- **Access Control** → Every page, menu item, and action button is gated by permission checks
- **Session** → The user's role and permissions are stored in LocalStorage to simulate a real session

The dashboard renders a completely different experience depending on who is logged in, making RBAC visible and demonstrable without any backend infrastructure.

---

## 2. Project Objective

This is a **professional dummy enterprise dashboard system** used for:

| Objective | Description |
|-----------|-------------|
| **Demonstration** | Show how RBAC works visually in a real dashboard UI |
| **Documentation** | Produce academic-quality screenshots and system diagrams |
| **Portfolio** | Showcase full-stack UI/UX and access control knowledge |
| **Education** | Serve as a reference for implementing RBAC in production systems |

The system simulates a real company intranet dashboard for PT. Aine Berkarya Group, complete with navigation, statistics, user management, project tracking, and finance summaries — all gated behind proper role-based permissions.

---

## 3. Proposed Technology Stack

### Frontend

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | **Next.js** (App Router) | 14+ |
| Language | **TypeScript** | 5+ |
| Styling | **Tailwind CSS** | 3+ |
| UI Components | **shadcn/ui** | Latest |
| Icons | **Lucide React** | Latest |

### Authentication Simulation

| Layer | Technology |
|-------|-----------|
| Session Storage | **LocalStorage** (browser-based) |
| Auth Logic | Custom hook (`useAuth`) |
| Route Protection | Next.js middleware + client-side guards |

### Data Layer

| Layer | Technology |
|-------|-----------|
| Mock Database | **Static JSON files** in `/data` directory |
| No backend | No API server, no database, no ORM required |

### Why This Stack Was Selected

**Next.js (App Router)**
Next.js is the industry standard for React-based production applications. The App Router model with React Server Components provides a clean architecture for separating public and protected routes. Its built-in file-system routing makes route protection intuitive and scalable.

**TypeScript**
TypeScript ensures type safety across the entire application. For an RBAC system, this is especially important because roles, permissions, and user objects must be strictly typed to prevent runtime errors and enforce data integrity.

**Tailwind CSS**
Tailwind provides utility-first styling that enables rapid development of professional-looking interfaces without writing custom CSS. It avoids the generic look of UI kits while remaining highly consistent.

**shadcn/ui**
shadcn/ui provides high-quality, accessible, and unstyled-by-default components built on Radix UI and Tailwind. Unlike traditional component libraries, components are copied into the project, giving full control over appearance. This results in dashboards that look custom-built, not template-based.

**Lucide Icons**
Lucide provides a clean, consistent icon set used across enterprise dashboards. Every navigation item, stat card, and action button will use Lucide icons for visual consistency.

**LocalStorage (No Real Backend)**
Since this is a demo system, LocalStorage is used to simulate a session. The user's login state, role, and permissions are serialized to JSON and stored locally. This removes infrastructure complexity while still demonstrating full RBAC behavior.

---

## 4. System Architecture Plan

### High-Level Access Flow

```
User
 │
 ▼
┌─────────────────────────┐
│   Login Page            │  ← User enters credentials
│   (Public Route)        │
└─────────────┬───────────┘
              │
              ▼
┌─────────────────────────┐
│   Credential Validation │  ← Check against mock users.json
│   (Client-side)         │
└─────────────┬───────────┘
              │
              ▼
┌─────────────────────────┐
│   Role Identification   │  ← Extract role from user record
│                         │     e.g., "admin" or "employee"
└─────────────┬───────────┘
              │
              ▼
┌─────────────────────────┐
│   Permission Validation │  ← Load permission array for role
│                         │     e.g., ["dashboard.view", "user.manage"]
└─────────────┬───────────┘
              │
              ▼
┌─────────────────────────┐
│   Session Saved         │  ← Serialize to LocalStorage
│   (LocalStorage)        │
└─────────────┬───────────┘
              │
              ▼
┌─────────────────────────┐
│   Dashboard Access      │  ← Route guard reads session
│   (Protected Route)     │     Renders role-appropriate UI
└─────────────────────────┘
```

### RBAC Permission Flow

```
User
 │
 └─── has Role ──────────────────► Role
                                     │
                                     └─── has Permissions ──► Permission[]
                                                                    │
                                                                    └─── gates ──► Feature Access
                                                                                  (Pages, Menus,
                                                                                   Buttons, Data)
```

**Concrete Example:**

```
User: budi@abg.co.id
 └── Role: "employee"
      └── Permissions: ["dashboard.view", "project.view", "task.view"]
           ├── CAN access: /dashboard, /projects, /tasks
           └── CANNOT access: /finance, /users, /permissions, /audit
                               → Redirected to /403 (Access Denied)
```

---

## 5. User Roles Design

### Role 1: Admin

**Description:** The Admin role represents a system administrator or IT manager with full access to all platform features. This user can manage other users, configure permissions, view financial summaries, oversee all projects, and monitor audit logs.

| Permission Key | Access Description |
|----------------|-------------------|
| `dashboard.view` | View the main dashboard with all statistics |
| `user.manage` | Create, edit, deactivate user accounts |
| `project.manage` | Create, edit, delete projects and assign members |
| `finance.view` | View financial reports, budget summaries |
| `permission.manage` | Assign and modify role permissions |
| `audit.view` | View audit trail and activity logs |

**Sidebar Navigation (Admin):**
- Dashboard
- User Management
- Projects
- Finance
- Permissions
- Audit Log
- Settings

---

### Role 2: Employee

**Description:** The Employee role represents a regular staff member. This user can only view their assigned projects and tasks. They cannot access financial data, manage other users, or modify system permissions. This represents the principle of least privilege.

| Permission Key | Access Description |
|----------------|-------------------|
| `dashboard.view` | View a simplified dashboard with personal stats |
| `project.view` | View projects they are assigned to (read-only) |
| `task.view` | View their own task list (read-only) |

**Sidebar Navigation (Employee):**
- Dashboard
- Projects (view only)
- My Tasks

---

### Role Comparison Summary

| Feature | Admin | Employee |
|---------|-------|----------|
| Dashboard | Full statistics | Personal summary only |
| User Management | Full CRUD | No access (403) |
| Projects | Full CRUD + Assign | View only |
| Tasks | View all | View own tasks only |
| Finance | View reports | No access (403) |
| Permissions | Full control | No access (403) |
| Audit Log | Full access | No access (403) |

**Key Principle:** An Employee attempting to navigate to `/finance` or `/users` will be automatically redirected to the **403 Access Denied** page.

---

## 6. Application Pages Planning

### A. Login Page

**Route:** `/login` (public, accessible to unauthenticated users)

**Purpose:** Simulate user authentication. The user enters their credentials, the system validates them against the mock database, stores the session, and redirects to the dashboard.

**Components:**
- Company logo (ABG logo)
- Card container with clean form layout
- Username input field
- Password input field (masked)
- "Login" primary action button
- Error message display (invalid credentials)
- Demo credential hints (for documentation purposes)

**Behavior:**
- Successful login → redirect to `/dashboard`
- Failed login → show inline error message
- Already logged in → redirect to `/dashboard` (no re-login)

---

### B. Admin Dashboard

**Route:** `/dashboard` (protected, requires `dashboard.view` permission)

**Purpose:** Provide a comprehensive operational overview for the admin user.

**Features:**

*Statistics Cards (Top Row):*
- Total Users
- Active Projects
- Total Revenue (Finance summary)
- Pending Tasks

*Recent Activity Section:*
- Timeline of recent system events
- User login/logout logs
- Project status changes

*Quick Navigation Menus:*
- User Management → `/users`
- Finance Overview → `/finance`
- Project Management → `/projects`
- Permission Manager → `/permissions`

*Sidebar Navigation (Full):*
- Dashboard, Users, Projects, Finance, Permissions, Audit Log

---

### C. Employee Dashboard

**Route:** `/dashboard` (protected, renders differently based on role)

**Purpose:** Provide a simplified, focused view for regular employees.

**Features:**

*Personal Summary Cards:*
- My Active Projects
- My Pending Tasks
- My Completed Tasks This Month

*Project List:*
- Table or card list of assigned projects
- Status badge (Active / Completed / On Hold)
- Read-only, no edit/delete buttons

*Task List:*
- List of assigned tasks with due dates
- Priority indicator

*Sidebar Navigation (Limited):*
- Dashboard, Projects, My Tasks

---

### D. Access Denied Page (403)

**Route:** `/403` (also displayed via redirect from unauthorized route access)

**Purpose:** Inform the user they do not have permission to access the requested page. This page is critical for demonstrating RBAC in action.

**Components:**
- Large "403" visual indicator
- Clear message: "Access Denied"
- Explanation: "You do not have permission to view this page"
- User's current role displayed (for demo clarity)
- "Return to Dashboard" button
- Company branding (subtle)

---

## 7. UI/UX Design Guidelines

### Design Philosophy
The dashboard must look and feel like a **real enterprise internal application** — not a generic template or AI-generated layout. It should resemble tools like Jira, SAP, or Oracle internal dashboards used by actual companies.

### Color Palette

| Role | Primary | Accent | Background | Surface |
|------|---------|--------|------------|---------|
| Admin | `#1e3a5f` (ABG Dark Blue) | `#2563eb` | `#f1f5f9` | `#ffffff` |
| Employee | `#1e3a5f` (ABG Dark Blue) | `#0ea5e9` | `#f1f5f9` | `#ffffff` |

**Status Colors:**
- Success: `#16a34a`
- Warning: `#d97706`
- Danger: `#dc2626`
- Info: `#2563eb`

### Layout Requirements

- **Sidebar:** Fixed left sidebar (240px wide on desktop), collapsible on mobile
- **Header:** Compact top bar with breadcrumb, user avatar, role badge, logout button
- **Content Area:** Padded content region (not overly padded — compact feel)
- **Cards:** Subtle shadow, rounded corners (`rounded-lg`), white background on gray surface
- **Tables:** Striped rows, compact row height, clear column headers

### Typography

- **Font:** System UI stack or Inter (via Google Fonts)
- **Sizes:** Compact — use `text-sm` for body, `text-xs` for metadata, `text-base` for headings
- **Weight:** Medium (500) for labels, Semibold (600) for card titles, Bold (700) for page titles

### Anti-Patterns to Avoid

- No oversized hero sections or banners
- No excessive whitespace between sections
- No gradient backgrounds that look decorative
- No cartoon illustrations or placeholder SVGs
- No full-screen loading spinners
- No excessive animations or transitions
- No generic "Welcome to Dashboard!" filler text

### Responsive Behavior

- **Desktop (≥1024px):** Full sidebar + content layout
- **Tablet (768px–1023px):** Collapsed sidebar with icon-only mode
- **Mobile (<768px):** Sidebar hidden, accessible via hamburger menu

---

## 8. Folder Structure Plan

```
dummy-rbac/
├── app/                          # Next.js App Router pages
│   ├── (auth)/                   # Auth route group
│   │   └── login/
│   │       └── page.tsx          # Login page
│   ├── (protected)/              # Protected route group
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Dashboard (renders Admin or Employee view)
│   │   ├── users/
│   │   │   └── page.tsx          # User management (Admin only)
│   │   ├── projects/
│   │   │   └── page.tsx          # Projects (Admin full, Employee view-only)
│   │   ├── finance/
│   │   │   └── page.tsx          # Finance (Admin only)
│   │   ├── permissions/
│   │   │   └── page.tsx          # Permissions (Admin only)
│   │   ├── audit/
│   │   │   └── page.tsx          # Audit log (Admin only)
│   │   └── tasks/
│   │       └── page.tsx          # Tasks (Employee view of own tasks)
│   ├── 403/
│   │   └── page.tsx              # Access denied page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Root redirect (/ → /login or /dashboard)
│   └── globals.css               # Global styles
│
├── components/                   # Reusable UI components
│   ├── layout/
│   │   ├── Sidebar.tsx           # Role-aware sidebar navigation
│   │   ├── Header.tsx            # Top navigation bar
│   │   └── DashboardLayout.tsx   # Main layout wrapper for protected pages
│   ├── auth/
│   │   ├── LoginForm.tsx         # Login form component
│   │   └── PermissionGate.tsx    # Wrapper that hides content by permission
│   ├── dashboard/
│   │   ├── StatsCard.tsx         # Statistic summary card
│   │   ├── ActivityFeed.tsx      # Recent activity timeline
│   │   └── QuickActions.tsx      # Quick navigation cards
│   ├── users/
│   │   └── UserTable.tsx         # User management table
│   ├── projects/
│   │   └── ProjectTable.tsx      # Project list table
│   ├── finance/
│   │   └── FinanceSummary.tsx    # Finance overview cards
│   └── ui/                       # shadcn/ui generated components
│       ├── button.tsx
│       ├── card.tsx
│       ├── table.tsx
│       ├── badge.tsx
│       └── ...
│
├── lib/                          # Utility functions and hooks
│   ├── auth.ts                   # Auth helper functions (login, logout, getSession)
│   ├── rbac.ts                   # RBAC helpers (hasPermission, canAccess)
│   ├── hooks/
│   │   ├── useAuth.ts            # Hook to access current user session
│   │   └── usePermission.ts      # Hook to check permission in components
│   └── constants.ts              # Permission constants, route map
│
├── data/                         # Static mock JSON database
│   ├── users.json                # Mock user accounts with roles
│   ├── roles.json                # Role definitions and permission sets
│   ├── permissions.json          # Permission registry
│   ├── projects.json             # Mock project data
│   ├── tasks.json                # Mock task data
│   ├── finance.json              # Mock financial summary data
│   └── audit.json                # Mock audit log entries
│
├── types/                        # TypeScript type definitions
│   ├── auth.ts                   # User, Session, Role types
│   ├── rbac.ts                   # Permission, Role, AccessPolicy types
│   ├── project.ts                # Project, Task types
│   └── finance.ts                # Finance entry types
│
├── middleware.ts                  # Next.js middleware for route protection
├── public/
│   └── assets/
│       └── abg-logo.png          # Company logo
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── package.json
```

### Folder Responsibilities

| Folder | Responsibility |
|--------|---------------|
| `app/` | All Next.js pages using App Router. Route groups `(auth)` and `(protected)` allow different layouts per group without affecting the URL. |
| `components/` | All reusable UI components. Divided by domain (layout, auth, dashboard) and by shadcn/ui primitives. |
| `lib/` | Business logic, hooks, and utilities. The RBAC checking logic lives here and is reused across components. |
| `data/` | The mock database. All JSON files simulate what would normally come from a real API or database. |
| `types/` | TypeScript interfaces and type aliases. Ensures strict typing for users, roles, permissions, and domain entities. |

---

## 9. Data Model Design

### `data/users.json`

```json
[
  {
    "id": "usr_001",
    "username": "admin",
    "password": "admin123",
    "name": "Ahmad Fauzi",
    "email": "ahmad.fauzi@abg.co.id",
    "role": "admin",
    "department": "IT & Systems",
    "avatar": null,
    "isActive": true,
    "createdAt": "2024-01-15"
  },
  {
    "id": "usr_002",
    "username": "employee",
    "password": "emp123",
    "name": "Budi Santoso",
    "email": "budi.santoso@abg.co.id",
    "role": "employee",
    "department": "Operations",
    "avatar": null,
    "isActive": true,
    "createdAt": "2024-03-10"
  },
  {
    "id": "usr_003",
    "username": "sari",
    "password": "sari123",
    "name": "Sari Indah Lestari",
    "email": "sari.lestari@abg.co.id",
    "role": "employee",
    "department": "Human Resources",
    "avatar": null,
    "isActive": true,
    "createdAt": "2024-05-20"
  }
]
```

---

### `data/roles.json`

```json
[
  {
    "id": "role_admin",
    "name": "admin",
    "label": "Administrator",
    "description": "Full system access including user management, finance, and permissions",
    "permissions": [
      "dashboard.view",
      "user.manage",
      "project.manage",
      "finance.view",
      "permission.manage",
      "audit.view"
    ]
  },
  {
    "id": "role_employee",
    "name": "employee",
    "label": "Employee",
    "description": "Limited access to personal projects and tasks only",
    "permissions": [
      "dashboard.view",
      "project.view",
      "task.view"
    ]
  }
]
```

---

### `data/permissions.json`

```json
[
  {
    "key": "dashboard.view",
    "label": "View Dashboard",
    "description": "Access to the main dashboard page",
    "category": "Dashboard"
  },
  {
    "key": "user.manage",
    "label": "Manage Users",
    "description": "Create, edit, and deactivate user accounts",
    "category": "User Management"
  },
  {
    "key": "project.manage",
    "label": "Manage Projects",
    "description": "Create, edit, delete, and assign projects",
    "category": "Projects"
  },
  {
    "key": "project.view",
    "label": "View Projects",
    "description": "Read-only access to assigned projects",
    "category": "Projects"
  },
  {
    "key": "finance.view",
    "label": "View Finance",
    "description": "View financial reports and budget summaries",
    "category": "Finance"
  },
  {
    "key": "permission.manage",
    "label": "Manage Permissions",
    "description": "Assign and modify role permissions",
    "category": "System"
  },
  {
    "key": "task.view",
    "label": "View Tasks",
    "description": "View own assigned tasks",
    "category": "Tasks"
  },
  {
    "key": "audit.view",
    "label": "View Audit Log",
    "description": "Access system audit trail and activity logs",
    "category": "System"
  }
]
```

---

### `data/projects.json` (abbreviated)

```json
[
  {
    "id": "proj_001",
    "name": "ERP System Upgrade",
    "status": "active",
    "priority": "high",
    "assignedTo": ["usr_002", "usr_003"],
    "budget": 150000000,
    "deadline": "2025-12-31",
    "progress": 45
  }
]
```

---

## 10. Authentication Flow

```
[ Login Page ]
      │
      │  User enters: username + password
      ▼
[ Validate Credentials ]
      │
      ├── FAIL → Show error: "Invalid username or password"
      │           Stay on login page
      │
      └── PASS → Find matching user in users.json
                      │
                      ▼
              [ Extract User Object ]
              { id, name, role, permissions[] }
                      │
                      ▼
              [ Save Session to LocalStorage ]
              Key: "abg_session"
              Value: JSON.stringify({ user, loggedInAt, expiresAt })
                      │
                      ▼
              [ Redirect to /dashboard ]
                      │
                      ▼
              [ Middleware checks session ]
                      │
                      ├── No session → redirect to /login
                      │
                      └── Session valid → Read role
                                              │
                                              ▼
                                    [ Render Role-Appropriate UI ]
                                    Admin: full sidebar + all stats
                                    Employee: limited sidebar + personal stats
```

### Session Object Structure

```typescript
interface Session {
  user: {
    id: string;
    username: string;
    name: string;
    email: string;
    role: "admin" | "employee";
    permissions: string[];
    department: string;
  };
  loggedInAt: string;   // ISO timestamp
  expiresAt: string;    // ISO timestamp (loggedInAt + 8 hours)
}
```

### Logout Flow

```
User clicks Logout
      │
      ▼
[ Remove "abg_session" from LocalStorage ]
      │
      ▼
[ Redirect to /login ]
```

---

## 11. RBAC Implementation Strategy

### Permission Checking

The core permission check is a simple array lookup:

```typescript
// lib/rbac.ts
function hasPermission(userPermissions: string[], requiredPermission: string): boolean {
  return userPermissions.includes(requiredPermission);
}
```

Every page, sidebar menu item, and action button calls this function before rendering.

---

### Route Protection

**Level 1 — Middleware (Server-side, before render):**
- `middleware.ts` runs on every request
- If no session in cookies/LocalStorage → redirect to `/login`
- If session invalid/expired → redirect to `/login`

**Level 2 — Page-level Guard (Client-side):**
- Each protected page uses `usePermission()` hook
- If user lacks required permission → redirect to `/403`

```typescript
// Example usage in a page component
export default function FinancePage() {
  const { hasPermission } = usePermission();

  if (!hasPermission("finance.view")) {
    redirect("/403");
  }

  return <FinanceDashboard />;
}
```

---

### Sidebar Filtering

The sidebar navigation items have a `requiredPermission` field. Items are filtered dynamically based on the current user's permissions:

```typescript
const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, permission: "dashboard.view" },
  { label: "Users",     href: "/users",     icon: Users,           permission: "user.manage" },
  { label: "Projects",  href: "/projects",  icon: FolderKanban,    permission: "project.view" },
  { label: "Finance",   href: "/finance",   icon: DollarSign,      permission: "finance.view" },
  { label: "Audit Log", href: "/audit",     icon: ClipboardList,   permission: "audit.view" },
];

// Rendered sidebar only shows items user has permission for
const visibleItems = navItems.filter(item => hasPermission(user.permissions, item.permission));
```

**Result:**
- Admin sees: Dashboard, Users, Projects, Finance, Permissions, Audit Log
- Employee sees: Dashboard, Projects, My Tasks

---

### Button Visibility Control

Action buttons (Edit, Delete, Add User, etc.) are wrapped in a `PermissionGate` component:

```tsx
// components/auth/PermissionGate.tsx
<PermissionGate permission="user.manage">
  <Button>Add New User</Button>
</PermissionGate>

<PermissionGate permission="project.manage">
  <Button variant="destructive">Delete Project</Button>
</PermissionGate>
```

If the user lacks the required permission, the `PermissionGate` renders `null` — the button simply does not exist in the DOM.

---

## 12. Testing Scenario Plan

### Admin Test Cases

| # | Test Case | Steps | Expected Result |
|---|-----------|-------|-----------------|
| A-01 | Admin login success | Enter username: `admin`, password: `admin123` | Redirect to dashboard, full navigation visible |
| A-02 | Admin views Finance | Navigate to `/finance` from sidebar | Finance page loads with budget summaries |
| A-03 | Admin manages users | Navigate to `/users`, click "Add User" | User management table visible, Add User button available |
| A-04 | Admin manages permissions | Navigate to `/permissions` | Permission matrix table visible |
| A-05 | Admin views audit log | Navigate to `/audit` | Audit trail visible with all log entries |
| A-06 | Admin session persists | Refresh page after login | Remains logged in, session intact |
| A-07 | Admin logout | Click logout button | Session cleared, redirected to `/login` |

---

### Employee Test Cases

| # | Test Case | Steps | Expected Result |
|---|-----------|-------|-----------------|
| E-01 | Employee login success | Enter username: `employee`, password: `emp123` | Redirect to dashboard, limited navigation visible |
| E-02 | Employee views own projects | Navigate to `/projects` | Project list visible (read-only, no edit buttons) |
| E-03 | Employee views own tasks | Navigate to `/tasks` | Personal task list visible |
| E-04 | Employee blocked from Finance | Navigate to `/finance` directly via URL | Redirected to `/403` Access Denied page |
| E-05 | Employee blocked from Users | Navigate to `/users` directly via URL | Redirected to `/403` Access Denied page |
| E-06 | Employee blocked from Permissions | Navigate to `/permissions` directly via URL | Redirected to `/403` Access Denied page |
| E-07 | Employee blocked from Audit | Navigate to `/audit` directly via URL | Redirected to `/403` Access Denied page |
| E-08 | Employee sidebar is limited | Check sidebar navigation | Only Dashboard, Projects, My Tasks are visible |

---

### General Test Cases

| # | Test Case | Expected Result |
|---|-----------|-----------------|
| G-01 | Unauthenticated access to dashboard | Redirect to `/login` |
| G-02 | Direct URL access to protected page (no session) | Redirect to `/login` |
| G-03 | 403 page "Return to Dashboard" button | Navigate back to `/dashboard` |
| G-04 | Login with invalid credentials | Error message displayed, no redirect |

---

## 13. Screenshot Requirements

The following screenshots must be captured from the final application for inclusion in the academic report:

| # | Page | URL | Description | Who is logged in |
|---|------|-----|-------------|-----------------|
| 1 | **Login Page** | `/login` | Full login form with ABG logo | Unauthenticated |
| 2 | **Admin Dashboard** | `/dashboard` | Full stats cards, activity feed, admin sidebar | Admin |
| 3 | **Admin — User Management** | `/users` | User table with add/edit/delete buttons | Admin |
| 4 | **Admin — Finance** | `/finance` | Finance summary cards and report | Admin |
| 5 | **Employee Dashboard** | `/dashboard` | Simplified stats, personal projects, limited sidebar | Employee |
| 6 | **Employee — Projects** | `/projects` | Project list (read-only, no management buttons) | Employee |
| 7 | **Access Denied (403)** | `/403` | 403 page triggered when Employee accesses `/finance` | Employee |
| 8 | **Sidebar Comparison** | — | Side-by-side Admin vs Employee sidebar (for report) | Both |

---

## 14. Development Phase Plan

### Phase 1 — Project Setup
**Estimated Duration: 0.5 days**

- [ ] Initialize Next.js project with TypeScript and Tailwind CSS
- [ ] Install and configure shadcn/ui
- [ ] Install Lucide React icons
- [ ] Set up folder structure (`app/`, `components/`, `lib/`, `data/`, `types/`)
- [ ] Create all TypeScript type definitions
- [ ] Create all mock JSON data files

**Deliverable:** Clean project scaffold with all dependencies installed and data files ready.

---

### Phase 2 — UI Implementation
**Estimated Duration: 1–2 days**

- [ ] Build `DashboardLayout.tsx` (sidebar + header wrapper)
- [ ] Build `Sidebar.tsx` (navigation with role-based filtering placeholder)
- [ ] Build `Header.tsx` (user info, role badge, logout button)
- [ ] Build `LoginForm.tsx` (login card UI)
- [ ] Build `StatsCard.tsx` (statistic card component)
- [ ] Build all page layouts (Dashboard, Users, Projects, Finance, Permissions, Audit, Tasks, 403)

**Deliverable:** All pages have static UI with no logic — purely visual.

---

### Phase 3 — Authentication
**Estimated Duration: 0.5 days**

- [ ] Implement `lib/auth.ts` (login, logout, getSession, isAuthenticated)
- [ ] Implement `useAuth.ts` hook
- [ ] Connect `LoginForm` to auth logic
- [ ] Implement session save/restore via LocalStorage
- [ ] Implement `middleware.ts` for route protection
- [ ] Test login/logout cycle

**Deliverable:** Login and logout work. Unauthenticated users are redirected to `/login`.

---

### Phase 4 — RBAC System
**Estimated Duration: 1 day**

- [ ] Implement `lib/rbac.ts` (hasPermission, canAccess)
- [ ] Implement `usePermission.ts` hook
- [ ] Build `PermissionGate.tsx` component
- [ ] Apply permission checks to all page components
- [ ] Filter sidebar navigation by permissions
- [ ] Hide/show action buttons by permissions
- [ ] Implement `/403` redirect logic

**Deliverable:** Full RBAC working — Admin and Employee see completely different interfaces.

---

### Phase 5 — Testing
**Estimated Duration: 0.5 days**

- [ ] Run through all Admin test cases (A-01 to A-07)
- [ ] Run through all Employee test cases (E-01 to E-08)
- [ ] Run through all General test cases (G-01 to G-04)
- [ ] Fix any bugs found during testing
- [ ] Verify all 403 redirects work correctly

**Deliverable:** All test cases pass.

---

### Phase 6 — Polishing
**Estimated Duration: 0.5 days**

- [ ] Review all pages for visual consistency
- [ ] Ensure ABG branding is applied (logo, color scheme)
- [ ] Ensure compact and professional layout on all screen sizes
- [ ] Add demo credential hints on login page
- [ ] Final visual review and screenshot capture
- [ ] Verify all TypeScript types are correct (no `any` types)
- [ ] Clean up unused code and comments

**Deliverable:** Production-quality screenshots ready for academic report.

---

### Phase Summary

| Phase | Task | Duration |
|-------|------|----------|
| 1 | Project Setup | 0.5 days |
| 2 | UI Implementation | 1–2 days |
| 3 | Authentication | 0.5 days |
| 4 | RBAC System | 1 day |
| 5 | Testing | 0.5 days |
| 6 | Polishing | 0.5 days |
| **Total** | | **4–5 days** |

---

## 15. Risk and Limitation

### Security Limitations (By Design)

| Limitation | Description | Mitigation for Demo |
|------------|-------------|---------------------|
| **LocalStorage is not secure** | Session data stored in LocalStorage can be read and modified by any JavaScript on the page. This is a significant XSS vulnerability in production. | Acceptable for demo only. Production systems must use HTTP-only cookies with server-side session validation. |
| **No real authentication** | Passwords are stored in plain text in a JSON file. In production, passwords must be hashed using bcrypt or argon2 and stored in a secure database. | Documented as demo limitation. Credentials are intentionally simple. |
| **Client-side RBAC only** | All permission checks happen in the browser. A malicious user could bypass them by modifying LocalStorage or the source code. | Acceptable for demo. Production systems must enforce permissions on the server/API layer. |
| **No CSRF protection** | There is no backend, so CSRF attacks are not applicable. However, noting this limitation is important for academic completeness. | Not applicable — demo only. |

### Functional Limitations

| Limitation | Description |
|------------|-------------|
| **No real backend** | All data is static JSON. No create/update/delete operations persist between sessions. |
| **No multi-user concurrency** | Since there is no database, two users accessing the system simultaneously would have independent sessions with no shared state. |
| **No password recovery** | There is no "Forgot Password" functionality since there is no email or backend. |
| **No real audit trail** | The audit log displays mock data. In production, all actions would be recorded server-side. |
| **Session expires on tab close** | LocalStorage persists, but no server-side validation means the session is only as trustworthy as the browser. |

### Academic Disclaimer

> This system is built **exclusively for demonstration and documentation purposes** as part of an academic project or portfolio. It is not intended for production use, does not meet enterprise security standards, and should not be deployed to a public-facing server with real user data.

---

## Approval Checklist

Before development begins, confirm the following:

- [ ] Project name and branding (ABG) confirmed
- [ ] Technology stack approved
- [ ] Two roles (Admin + Employee) and their permissions approved
- [ ] Page list confirmed
- [ ] Folder structure approved
- [ ] Mock data structure approved
- [ ] UI/UX guidelines understood
- [ ] Development phases and timeline acceptable

---

**Document Version:** 1.0
**Prepared by:** Senior Full Stack Developer & System Analyst
**Date:** June 9, 2026
**Status:** AWAITING APPROVAL — Do not begin development until approved.

---

*PT. Aine Berkarya Group · Professional · Trusted · Innovative*
