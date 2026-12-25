# Architecture: EduDash

## Overview

Small coaching centres keep batches, attendance and marks in separate notebooks and sheets. One dashboard for students, classes, attendance, tests and reports.

## Diagram

```mermaid
flowchart LR
  n0["Login<br/><small>Demo accounts</small>"]
  n1["Layout<br/><small>Sidebar and header</small>"]
  n2["Students<br/><small>Batches</small>"]
  n3["Classes<br/><small>Schedule, attendance</small>"]
  n4["Reports<br/><small>Charts</small>"]
  n5["Browser storage<br/><small>All data</small>"]
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n1 --> n4
  n2 --> n5
  n3 --> n5
  n4 --> n5
```

## Components

| Component | Location | Responsibility |
|---|---|---|
| Routes | `src/App.tsx` | Pages and guards |
| Session | `src/context/AuthContext.tsx` | Login state |
| Attendance | `src/components/Attendance/AttendanceTracker.tsx` | Mark present, late, absent |
| Classes | `src/components/Classes/` | Schedule |
| Reports | `src/components/Reports/ReportsPage.tsx` | Charts |
| Storage | `src/utils/storage.ts` | Saves to the browser |

## Data flow

1. Sign in with a demo account
2. Add students and classes
3. Mark attendance and create tests
4. Reports read the saved data

## Key design decisions

- Browser storage keeps the prototype simple
- Role checks decide which pages appear

## Limitations and current status

**Status:** Completed - live tested with browser storage

- Demo login does not check the password
- Data stays in one browser
- No payments behind the subscriptions page
