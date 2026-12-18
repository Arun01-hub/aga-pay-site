---
title: Troubleshooting
description: Fixes for common problems with installing and running Payfold Server.
order: 50
---

## Payfold doesn't open in the browser

1. On the server, open **Services** and check **Payfold Server** (service name `AganoxLmsApi`) is **Running**. If not, start it.
2. Open `http://localhost:8080/health` on the server. It should say **Healthy**.
3. From another computer, check that port 8080 is allowed through the Windows firewall (setup adds this rule if **Firewall rule** was ticked).

## The service won't start

Look at the newest log in `C:\ProgramData\Aganox\LMS\logs\`.

- **Can't connect to SQL Server**: check the SQL Server service (for example **SQL Server (SQLEXPRESS)**) is running, then start Payfold Server again.
- After a reboot, Payfold waits for a local SQL Server and Windows retries it after a minute if it fails. If it still won't start, start it by hand once SQL Server is up.

## Setup fails

Setup stops if SQL Server Express can't be installed, the database can't be reached, or the service doesn't start. The reason is in the installer logs:

- `%TEMP%\Setup Log*.txt`
- `C:\Program Files\Payfold\Server\logs\installer\`, especially `install-summary.txt`

Installing SQL Server Express needs an internet connection.

## A blank page or "Failed to load"

- Refresh the page.
- If you've been signed in for more than an hour, sign out and sign in again.
- If it's one screen only, you may not have permission for it. See [Roles and permissions](/docs/reference/roles-and-permissions).

## Can't sign in

- Check the email: sign-in uses the full email address.
- Passwords are case-sensitive.
- For a forgotten password, see [Sign in for the first time](/docs/get-started/first-sign-in#forgotten-password).

## An employee isn't in the payroll run

Check that their status is **Active** and that they have a [salary revision](/docs/user-guide/employee-salaries) starting on or before the last day of the month. Then create the run again or click **Recalculate**.

## Pay is lower than expected

Check their attendance for the month: unmarked absences, half days and unpaid leave reduce pay. Also see the loss-of-pay issue in [Known issues](/docs/reference/known-issues).

## Getting help

Contact us through the [early access page](/#early-access). Include the Payfold version, what you were doing, and any message on screen.
