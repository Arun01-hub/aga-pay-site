---
title: Attendance
description: Keep each employee's monthly calendar up to date, so payroll knows their paid days and loss of pay.
order: 60
---

Attendance tells payroll how many days each employee should be paid for. Payfold assumes every working day is **Present** unless you say otherwise, so you only record exceptions: leave and absences.

Go to **Time & attendance → Attendance**. Viewing needs the *View attendance* permission; marking days needs *Manage attendance* (HR and Administrator).

## The calendar

1. Use **‹** and **›** to choose the month.
2. Optionally pick a **Department**, then choose the employee in **Select employee**.

Each day shows a code:

| Code | Status | Counts as |
|---|---|---|
| P | Present | Paid working day |
| A | Absent | Loss of pay |
| ½ | Half day | Half paid, half loss of pay |
| L (or the leave code, such as CL) | On leave | Paid, or loss of pay for unpaid leave types |
| H | Holiday | Not a working day |
| WO | Week off | Not a working day (Saturdays and Sundays) |

**Paid days** for the month is shown above the calendar.

## Bring in approved leave

Click **Sync from leave**. Every day of approved leave in the month is marked **On leave** (or **Half day**) for all active employees, or for the department you've filtered to. Days you've marked by hand are never overwritten.

Run it once leave approvals for the month are finished, and again just before payroll.

## Mark a day

1. Click a day on the calendar.
2. In **Mark {date}**, choose the **Status**: Present, Absent, Half day or On leave.
3. Add **Remarks** if useful and click **Save day**.

Days you mark by hand always take priority over synced leave.

## Leave balances

The **Leave balances** card shows the selected employee's remaining days for each leave type.

## How attendance becomes pay

For each employee and month:

- **Working days** are all days that aren't holidays or week offs.
- **Loss-of-pay days** are absences, plus leave of an unpaid type (such as LOP), with half days counting 0.5.
- **Paid days** = working days − loss-of-pay days.

Payroll reduces basic pay in proportion to the loss-of-pay days. See [Payroll calculations](/docs/reference/payroll-calculations).

## Not yet available

There's no check-in or check-out, attendance import, or regularisation requests yet. Employees can't view their own attendance calendar in this release.
