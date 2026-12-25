# EduDash

One dashboard for students, classes, attendance, tests and reports.

<!-- demo:start -->
[![Watch the demo of EduDash](./demo-thumbnail.jpg)](https://drive.google.com/file/d/1wwySXQDzH5y-AgM7mdWFM_JnOVECI5ow/view)

**[Watch the video on Google Drive](https://drive.google.com/file/d/1wwySXQDzH5y-AgM7mdWFM_JnOVECI5ow/view)** (3:18, AI voice) · [Architecture](./ARCHITECTURE.md) · [Narration script](./DEMO_SCRIPT.md)

**Status:** Completed - live tested with browser storage
<!-- demo:end -->

## The problem

Small coaching centres keep batches, attendance and marks in separate notebooks and sheets.

## What it does

- Student list with search and batches
- Class schedule
- Attendance for each class
- Tests and performance reports
- Plan overview and admin panel

## How it works

```mermaid
flowchart LR
    n00["Login<br/>Demo accounts"]
    n10["Layout<br/>Sidebar and header"]
    n20["Students<br/>Batches"]
    n21["Classes<br/>Schedule, attendance"]
    n22["Reports<br/>Charts"]
    n30["Browser storage<br/>All data"]
    n00 --> n10
    n10 --> n20
    n10 --> n21
    n10 --> n22
    n20 --> n30
    n21 --> n30
    n22 --> n30
```

## Components

| Part | Where | What it does |
|---|---|---|
| Routes | `src/App.tsx` | Pages and guards |
| Session | `src/context/AuthContext.tsx` | Login state |
| Attendance | `src/components/Attendance/AttendanceTracker.tsx` | Mark present, late, absent |
| Classes | `src/components/Classes/` | Schedule |
| Reports | `src/components/Reports/ReportsPage.tsx` | Charts |
| Storage | `src/utils/storage.ts` | Saves to the browser |

## Design decisions

- Browser storage keeps the prototype simple
- Role checks decide which pages appear

## Run it

```
npm install
npm run dev
```

## Built with

React, TypeScript, Vite, Tailwind CSS, Recharts

## Known limits

- Demo login does not check the password
- Data stays in one browser
- No payments behind the subscriptions page
