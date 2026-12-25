# Demo script: EduDash

Video: [DEMO_VIDEO.mp4](./DEMO_VIDEO.mp4) (45 s, Live Web)

| Time | On screen | Narration |
|---|---|---|
| 0:00-0:07 | Title card | Coaching centres juggle notebooks for students, classes, attendance and marks. EduDash puts them in one place. |
| 0:07-0:13 | Architecture diagram | It is a React app. Everything is saved in the browser, so it runs without a server. |
| 0:13-0:19 | Sign in and overview | I sign in with the demo administrator account and land on the overview. |
| 0:19-0:25 | Schedule a class | I schedule an algebra class for batch A, and it is added to the calendar. |
| 0:25-0:32 | Take attendance | Then I mark attendance. One student is present, one is late, and the count updates at once. |
| 0:32-0:38 | Reports and plans | Reports collect the numbers in charts, and the subscriptions page shows who has an active plan. |
| 0:38-0:45 | How to run and status | To use it for real, it needs a server and proper password checks. The demo login accepts any password. |

<!-- detailed-video:start -->
## Detailed video

Video: [DEMO_VIDEO_DETAILED.mp4](./DEMO_VIDEO_DETAILED.mp4) (3:18, 1080p)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | Classes, attendance, marks. Zero servers | This prototype manages a coaching centre inside one browser. That is quick to build, and it has a price. |
| 0:07 | The problem, on the live app | A small coaching centre keeps students in one notebook, attendance in another, and marks in a sheet. |
| 0:14 | The problem, on the live app | EduDash puts them on one screen. I sign in with the demo admin account. |
| 0:21 | A day at the centre | I add an algebra class for batch A. It appears in the calendar. |
| 0:26 | A day at the centre | Then I take attendance. One student is present, one is late, and the total changes at once. |
| 0:34 | Reports | The reports turn those entries into charts, and another page shows who has an active plan. |
| 0:41 | What it can do | These are the main features. Student list with search and batches. Class schedule. Attendance for each class. |
| 0:50 | What it can do | Also: tests and performance reports. Plan overview and admin panel. |
| 0:56 | Architecture | After the login, one layout holds all the pages. |
| 1:00 | Architecture | Each topic has its own part: students, classes, reports. |
| 1:05 | Architecture | And all of them save to the storage of the browser. There is no server at all. |
| 1:11 | One run, step by step | Here is one run, step by step. Sign in with a demo account. Add students and classes. |
| 1:19 | One run, step by step | Then: mark attendance and create tests. Reports read the saved data. |
| 1:26 | How the code is organised | The code has 6 main parts: routes, session, attendance, classes, reports and storage. |
| 1:32 | How the code is organised | The best place to start reading is the first one. Its job: pages and guards. |
| 1:39 | One door to the data | All reading and writing goes through this one service. That is a good choice, because a real server could replace it later. |
| 1:48 | Taking attendance | A new mark replaces the old one for the same student and class, so there are never two. |
| 1:54 | The login is only for show | Look closely at this function. It gets a password, and never uses it. Any password works. |
| 2:02 | The login is only for show | It does check that the account is active, and that the plan is still valid. |
| 2:08 | Protected pages | The admin page appears only for admins. But this check also runs in the browser, where a user can change it. |
| 2:17 | Size of the code | There are about 3,314 lines in total. The data types are shared by all parts, which helps to avoid mistakes. |
| 2:27 | Size of the code | There are no automated tests. The attendance rule would be a good first one. |
| 2:33 | Design choices | Why is it built this way? Browser storage keeps the prototype simple. |
| 2:39 | Design choices | Another choice: role checks decide which pages appear. |
| 2:43 | What a reviewer should know | Treat it as a prototype. Without a server, the login cannot be made safe. |
| 2:49 | What a reviewer should know | The data lives in one browser. Clear the browser, and it is gone. |
| 2:54 | What a reviewer should know | The subscriptions page shows plans, but there is no payment behind it. |
| 3:00 | Run it yourself | To run it yourself, there are two commands. You find them in the README. |
| 3:06 | Run it yourself | Its status today: completed, live tested with browser storage. |
| 3:11 | Closing card | The screens are ready. Next comes a small server, with real accounts. |

<!-- detailed-video:end -->
