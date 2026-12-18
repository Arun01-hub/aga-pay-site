---
title: Employee salaries
description: Give each employee a basic pay, override components where needed, and plan salary revisions.
order: 30
---

An employee is paid only if they have a **salary revision**: their monthly basic pay, from a given date, plus any amounts that differ from the standard rules. You manage revisions on **Payroll → Salaries** (*Salaries* permission; Administrator and HR).

## Set a salary when you add an employee

When you create an employee, tick **Set salary now** to enter their salary on the same screen. This option appears only when you create an employee, and only if you can manage salaries. If the employee is saved but the salary isn't, you'll see a message asking you to set it from **Payroll → Salaries**.

## Add a salary revision

1. Go to **Payroll → Salaries** and choose the employee in **Select employee**.
2. The **Salary revisions** table shows their existing revisions.
3. Under **Add salary revision**, fill in:
   - **Remarks**: why the salary is changing, for example "Annual increment 2027".
   - **Basic pay**: the monthly basic pay. It must be more than 0.
   - **Effective from**: the first date the new salary applies.
4. Optional: in **Component overrides**, enter a fixed monthly amount for any component that should differ from the standard rule for this employee. Leave a box blank to use the standard rule.
5. Check the **Salary preview**: earnings, gross, deductions and net pay, worked out from the current rules. It updates as you type.
6. Click **Save**.

> The preview assumes a full month with no loss of pay. The payroll run uses the actual attendance for the month.

## How revisions are chosen

For each payroll month, Payfold uses the revision with the latest **Effective from** date that is on or before the **last day of the month**. You don't need to close the old revision; the newer one takes over from its start date.

A revision that starts in the middle of a month applies to the whole of that month. If you need part-month pay at the old rate, add the difference as an [arrear](/docs/user-guide/arrears).

Revisions can't be edited or deleted from the screen. To correct one, add a new revision with the same **Effective from** date and the right amounts.

## Overrides

An override replaces the calculated amount of a component for one employee. Use it for:

- allowances that differ per person, such as a vehicle allowance;
- recurring deductions such as a loan instalment or LIC premium;
- a deduction that should be different from the standard rule, such as a lower PF amount.

For a one-off change in a single month, edit the amount in [Salary entry](/docs/user-guide/payroll-run#adjust-individual-salaries) instead.

## Who is included in payroll

An employee is included in a payroll run only if their status is **Active** and they have a salary revision that covers the last day of the month. Employees without a revision are skipped without a warning, so check new joiners have one before you run payroll.
