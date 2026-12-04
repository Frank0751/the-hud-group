# TSF 2026 evaluation backend

Standalone Apps Script web app for `evaluate.html`. It is separate from the application form.

## Setup
1. Open the Apps Script project that holds the deployment (the `/exec` URL is in `CONFIG.endpoint` in `evaluate.html`).
2. Replace its code with `Code.gs` from this folder.
3. Share the spreadsheet "TSF  Evaluation 2026" (id in `EVAL.SHEET_ID`) with engage@thehudgroupglobal.org as Editor.
   If the project is signed in as engage@, no further sharing is needed.
4. Deploy: Deploy > Manage deployments > Edit > New version (Execute as: Me, Who has access: Anyone).
   The first run asks you to approve access to spreadsheets: approve it.

## Sheet tabs
- **Evaluation Responses**: one row per submission, one column per question (columns are added automatically).
- **Evaluation Records**: one row per fellow with DBS reflection and attendance counts. Headers: Name, Also written as,
  DBS weeks with a reflection, DBS weeks counted, Attendance marked present, Attendance entries recorded,
  Attendance recorded for. The form only ever returns the counts for the one name that was typed.
- **Evaluation Summary**: live counts by role.

## Notes
- Closing date: `EVAL.CLOSES_AT` here and `CONFIG.deadline` in `evaluate.html` (18 December 2026).
- Responses are named on purpose. Keep the sheet to the TSF team; never publish answers.
