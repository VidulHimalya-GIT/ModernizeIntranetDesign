# IIT Intranet Redesign

A front-end prototype that reimagines the student and lecturer intranet at the Informatics Institute of Technology (IIT). Timetables, assessment deadlines, notices, policies and support links all sit behind one sign-in, on one dashboard per role.

Built for our university Agile Team Project module (5COSC021C).

**Live demo:** https://vidulhimalya-git.github.io/ModernizeIntranetDesign/

> **Student concept, not the official IIT intranet.** The sign-in screen is a mock: it accepts any non-empty input, stores nothing and sends nothing anywhere. All names, notices and dates are sample data.

![Student dashboard](docs/dashboard.jpg)

<details>
<summary>Sign-in screen</summary>

![Sign-in screen with student and lecturer portals](docs/login.png)

</details>

## Features

- **Two portals:** separate student and lecturer views, chosen at sign-in
- **Overview dashboard:** quick links, latest notices and the week ahead
- **Resource sections:** schedules, academics, student services, policies and forms, campus life, and help
- **Search bar:** for finding resources, forms and courses
- **Responsive layout:** with a collapsible sidebar on small screens

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4

## Run it locally

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173). Type anything into both sign-in fields to get in.

## How it was made

The first version of the UI was generated with Figma Make. I then removed the Figma Make tooling so it runs as a standard Vite project, fixed a TypeScript error that was breaking the build, and documented it here.

The IIT name and logo belong to the Informatics Institute of Technology and are used only to show the redesign in context.
