# Fixora

    npm install
    npm run dev

Open http://localhost:3000. Auth is a frontend placeholder.

# Fixora

**A smarter way to report, manage, and resolve community issues.**

Fixora is a community-driven issue reporting and management platform designed for organizations such as colleges, hostels, apartments, and residential communities.

It provides a centralized place where residents can report problems, track their progress, and stay informed about resolutions, while organization administrators can manage reported issues and coordinate their resolution.

🚧 **Status: Under Development**

Fixora is currently being built. Features and functionality are being developed and refined, so some parts of the platform may not yet be available.

---

## The Problem

In many communities and organizations, reporting everyday issues is often unstructured. Problems such as broken infrastructure, water supply disruptions, electrical faults, sanitation issues, and maintenance requests may be reported through informal conversations or scattered messaging groups.

This can lead to:
- Issues getting overlooked or forgotten.
- No centralized system to track complaints.
- Lack of transparency about resolution progress.
- Difficulty for administrators in organizing and prioritizing reported problems.
- Residents having no clear way to know whether their concerns are being addressed.

## Our Solution

Fixora aims to bring issue reporting and management into one organized platform.

Users can join multiple organizations, report issues within those organizations, and track their progress. Administrators can view and manage reported issues, update their status, and communicate progress to the people who reported them.

The goal is to make community problem-solving more transparent, organized, and accountable.

---

## Key Features

### 1. Unified Authentication
- A single authentication system for all users.
- Users can access the platform without separate administrator and resident accounts.
- Permissions are determined by the user's role within each organization.

### 2. Organization Management
- Users can create organizations such as colleges, hostels, apartments, and residential communities.
- The creator automatically becomes an administrator of that organization.
- Users can discover and search for existing organizations.
- Users can join multiple organizations and participate in each independently.

### 3. Role-Based Access
Fixora supports organization-specific roles:

- **Resident:** Can report issues, view relevant issue information, and track submitted reports.
- **Administrator:** Can manage issues reported within their organization, update their status, and oversee resolution progress.

A user can be an administrator in one organization and a resident in another.

### 4. Issue Reporting
- Report problems within organizations the user has joined.
- Provide issue descriptions and relevant details.
- Attach images to help explain the problem.
- Organize reports so administrators can review and address them.

### 5. Issue Tracking
Residents can keep track of their reported issues and follow their progress.

Issues are designed to move through the following statuses:

- **Pending:** The issue has been reported.
- **In Progress:** The issue is being addressed.
- **Resolved:** The issue has been fixed.

### 6. Administrator Dashboard
Administrators get a dedicated interface to manage their organizations' issues.

Planned capabilities include:
- View reported issues across the organization.
- Search and filter issues.
- Review issue details and attached images.
- Update issue statuses.
- Add progress updates and resolution notes.
- Monitor overall issue activity.

### 7. User Profile and Settings
- Manage personal profile information.
- Access account settings.
- View organizations the user belongs to and their roles within them.

---

## How Fixora Works

1. **Sign up:** Create an account on Fixora.
2. **Discover:** Search for organizations such as your college, hostel, or apartment.
3. **Join or create:** Join an existing organization or create a new one.
4. **Report:** Submit an issue within an organization you belong to.
5. **Manage:** Organization administrators review reports and take action.
6. **Track:** Follow issue status changes and resolution updates.

---

## Built With

Fixora is being developed using a modern full-stack web development stack.

| Technology | Purpose |
|---|---|
| Next.js | Full-stack React framework |
| React | User interface |
| TypeScript | Type safety |
| PostgreSQL | Relational database |
| Prisma | Database ORM |

*The technology stack and implementation may evolve as development progresses.*

---

## Project Goals

Fixora is being built with the following goals in mind:

- Make issue reporting accessible and straightforward.
- Give communities a centralized issue management system.
- Improve transparency between residents and administrators.
- Support users who belong to multiple organizations.
- Make issue resolution easier to track and manage.
- Build a scalable foundation that can support different types of communities.

---

## Development Status

🚧 **Fixora is actively under development.**

The application is being built incrementally, with its authentication, organization management, issue reporting, and role-based dashboards being developed.

More features, improvements, and refinements will be introduced as development continues.

---

## Vision

We believe that every reported problem deserves attention and every community deserves a better way to address its concerns.

**Fixora — Report. Track. Resolve .**
