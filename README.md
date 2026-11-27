# SkillSync: AI-Driven Career Recommendation & Resume Analytics Platform

Frontend prototype (HTML, CSS, vanilla JavaScript). It runs with demo data and no backend.

## Run in VS Code
1. Unzip and open the `skillsync` folder in VS Code (File > Open Folder).
2. Install the recommended extension **Live Server** when prompted.
3. Right-click `index.html` and choose **Open with Live Server**.
   (Opening `index.html` directly in a browser also works.)

## Files
- `index.html`: page shell (header, navigation, app container)
- `style.css`: all styling
- `script.js`: data, routing, pages, proctored test, rating and roadmap logic

## Flow
Login > Upload > Review skills > Proctored test > Results > Role matches > Skill gaps > Career guidance

## Where to connect your backend
| Function / constant | Replace with |
|---|---|
| `login()` | Google Identity Services sign-in |
| `analyse()` | `POST /api/resume` (PDF, DOCX, JPG parsing) |
| `QB` | questions table in your database |
| `JOBS`, `RES`, `TIPS` | jobs, resources and tips tables |
| `submit()` | send answers to the server for scoring |

## Rating formula
`rating = 6 x test score + 2.5 (skill used in a project) + 1.5 (certified)`, capped at 10.
Skills without a test are rated from evidence only, capped at 5.

All resume, job and company data is demo data. Verify course links before presenting.
