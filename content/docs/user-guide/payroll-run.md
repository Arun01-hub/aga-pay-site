---
title: Run monthly payroll
description: Calculate payroll for a month, adjust individual salaries, then submit, approve and lock the run.
order: 70
---

Each month's payroll is a **payroll run**. You calculate it, check and adjust it, approve it, and finally lock it. Once a run is locked it can't change, and employees can see their payslips.

You work with runs on **Payroll → Payroll** (the *Payroll processing* screen). You need the *Process payroll* permission; approving and locking need their own permissions. Administrator and HR have all three.

## Before you start

- Attendance for the month is complete. Absences and unpaid leave reduce pay. See [Attendance](/docs/user-guide/attendance).
- Approved leave is synced into attendance (**Sync from leave** on the Attendance screen).
- Every employee who should be paid is **Active** and has a [salary revision](/docs/user-guide/employee-salaries).
- Any [arrears](/docs/user-guide/arrears) for this month are entered.

## The stages of a run

| Status | Meaning | What you can do next |
|---|---|---|
| **Draft** | The run exists but hasn't been calculated. | Calculate |
| **Calculated** | Every employee's pay has been worked out. | Adjust salaries, Recalculate, Submit for approval, Approve |
| **Pending approval** | Waiting for an approver. | Adjust salaries, Recalculate, Approve |
| **Approved** | Approved and ready to lock. | Lock, or Recalculate (sends it back to Calculated) |
| **Locked** | Final. Nothing can change. | View payslips, run reports |

## 1. Create and calculate the run

1. Go to **Payroll → Payroll**.
2. In the two boxes at the top, enter the **year** and **month** (1–12).
3. Click **Create run**.

Payfold creates the run and calculates it straight away. When it finishes you see "Payroll calculated for the selected month", and the run appears in the **Payroll runs** list as `YYYY-MM · Calculated`.

Click the run to see each employee's **Gross**, **Deductions**, **Net** and **LOP days**.

> **Careful:** clicking **Create run** for a month that already has a run (that isn't locked) **resets that run** and calculates it again from scratch. Any manual adjustments are lost. There's no confirmation, so check the month first.

## 2. Check the results

For each employee, check the gross, deductions and net pay, and that the loss of pay days match what you expect. The [payroll register report](/docs/user-guide/reports) is useful for reviewing everyone at once.

If something is wrong at the source (attendance, a salary revision, a component rule), fix it there and click **Recalculate**.

## Adjust individual salaries

For one-off changes that apply only to this month (a bonus, a recovery, a correction), use **Salary entry**:

1. Click **Salary entry** on the Payroll screen, or go to **Payroll → Salary entry**.
2. Choose the **Financial year** (the calendar year of the run) and **Month**. Optionally filter by **Department**.
3. Pick the employee in **Staff name**, or step through with **Next employee**.
4. Change amounts in the **Pay & allowance** and **Deductions** panels. The **PF** button recalculates PF from the basic pay shown.
5. Click **Save**. The entry is marked **Manually adjusted**.

To undo your changes for an employee, click **Delete**. This resets them to the calculated amounts.

Salary entry can be edited only while the run is **Calculated** or **Pending approval**.

> **Recalculating wipes manual adjustments.** If you click **Recalculate** after editing salary entries, every employee goes back to the calculated amounts. Make your source fixes first, recalculate, then make one-off adjustments last.

From Salary entry you can also download PDFs:

- **Print individual pay slip**: the selected employee's payslip.
- **Print pay roll** (or **Print all staff pay slip**): the payroll register for the month.

## 3. Submit for approval

When the run is ready, click **Submit for approval**. Its status becomes **Pending approval**.

Submitting is optional: someone with the approve permission can approve a **Calculated** run directly. Use it if your process separates preparing payroll from approving it.

## 4. Approve

An approver opens the run and clicks **Approve**. The status becomes **Approved**, and Payfold records who approved it and when.

Payfold doesn't stop the person who prepared the run from also approving it. If you need two people involved, agree that in your process and give the *Approve payroll* permission only to approvers (see [Roles and permissions](/docs/reference/roles-and-permissions)).

If an approved run needs changes, click **Recalculate**. It goes back to **Calculated** and must be approved again.

## 5. Lock

Click **Lock** on an approved run. Locking:

- makes the run permanent: it can't be recalculated, replaced or adjusted;
- marks any pending arrears paid in this run as **Applied**;
- makes payslips available to employees.

**A locked run can't be unlocked.** Correct any mistakes found later through [arrears](/docs/user-guide/arrears) in the next month's run.

## 6. Pay your employees

Payfold doesn't make payments. Use the payroll register (net pay per employee) to make the transfers through your bank. A bank payout file is in development.

## Audit trail

Payfold records each step of a run (created, calculated, recalculated, submitted, approved, locked) with who did it and when, as well as each payslip download.
