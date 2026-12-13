---
title: Known issues in 1.0.0
description: Problems and gaps in the 1.0.0 preview that affect how you use aga-pay, with workarounds.
order: 40
---

Version 1.0.0 is a preview. These are the known problems that affect day-to-day use. We'll update this page as they're fixed.

## Payroll

**Loss of pay is deducted twice.** When an employee has LOP days, basic pay is reduced in proportion *and* a separate Loss of Pay deduction is added. For example, with ₹30,000 basic, 30 working days and 3 LOP days, pay is reduced by ₹5,700 instead of ₹3,000.
*Workaround:* in **Salary entry**, check employees with LOP days and correct their amounts before approving.

**Statutory deductions are simplified.** PF has no wage ceiling, PT is a flat ₹200, and there's no ESI or TDS.
*Workaround:* adjust the rules and per-employee overrides to the amounts you must deduct. See [Payroll calculations](/docs/reference/payroll-calculations#statutory-calculations).

**Recalculating loses manual adjustments.** Recalculate (and Create run for an existing month) rebuilds every employee's pay from scratch, without asking.
*Workaround:* make salary entry changes last, just before approving.

**Employees without a salary revision are skipped silently.**
*Workaround:* compare the number of employees in the run with your headcount.

**Payslips have no menu link, and HR can't view them on screen.**
*Workaround:* download them from **Salary entry → Print individual pay slip**.

**The Payroll reports screen has no export buttons, and shows technical column names.**
*Workaround:* use **Print pay roll** on Salary entry for a PDF of the register.

**"Print all staff pay slip" prints the payroll register**, not individual payslips.

## Leave

**Managers and employees can't load leave types.** The leave type list on **Apply for leave** and **Day preview** stays empty for anyone without the *Manage leave types* permission.
*Workaround:* HR applies on the employee's behalf from **Attendance → Apply leave**.

**Half-day requests fail to save.**
*Workaround:* record half days on the attendance calendar as **Half day**.

**The Loss of Pay leave type can't be submitted**, because its balance is 0.
*Workaround:* mark unpaid absences as **Absent** on the attendance calendar.

**A new year's leave policy can't be created on screen**, and carry-forward isn't automatic.
*Workaround:* set each employee's opening balance for the new year on their profile.

**Only Casual and Earned Leave appear on attendance automatically.** Other leave types appear after **Sync from leave**.

**Editing a leave type clears its maximum days per request.**

## Accounts and sign-in

**Emails aren't sent.** Password resets, leave notifications and reminders are written to the server log instead.
*Workaround:* for a password reset, an administrator finds the token in `C:\ProgramData\Aganox\LMS\logs\`.

**Sessions end after 60 minutes without warning.** Screens stop loading.
*Workaround:* sign out and sign in again.

**Making an employee Inactive or Terminated doesn't block their sign-in.**
*Workaround:* change the account's password.

**Employees can't open the Attendance screen**, because it needs permission to view employees.

**Saving an employee clears their holiday calendar**, so they fall back to the default calendar.

**Some validation errors show only "Save failed."** Check required fields, lengths and password rules.

**Role permissions you remove come back after the service restarts**, and edits to default menu items are undone at restart.

**The app opens in Tamil.** Click **EN** on the sign-in page or set the language on **My profile**.

## Not yet available

PAN, Aadhaar, UAN and bank details; employee and attendance import; a bank payout file; statutory reports and returns; emailed payslips; full and final settlement; delegation of approvals; user management beyond creating accounts.
