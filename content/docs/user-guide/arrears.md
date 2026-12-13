---
title: Arrears
description: Pay or recover amounts that belong to an earlier month, through the next payroll run.
order: 80
---

An **arrear** is an amount owed to (or recovered from) an employee for an earlier period: a salary increase backdated to last month, a missed allowance, or an over-payment to recover. Arrears are added to the employee's next payroll run.

You manage arrears on **Payroll → Arrears** (*Manage arrears* permission; Administrator and HR).

## Add an arrear

1. Go to **Payroll → Arrears**.
2. Under **Add arrear**, fill in:
   - **Select employee**
   - **Year** and **Month**: the period the arrear relates to. This is for your records; it doesn't decide which run pays it.
   - **Amount**: a positive amount to pay the employee, or a negative amount to recover.
   - **Remarks**: why the arrear is due. Required.
3. Click **Save**.

The arrear appears in the **Arrears list** with status **Pending**.

## How arrears are paid

- Every **Pending** arrear for an employee is added the next time a payroll run including that employee is calculated. It appears as an **Arrears** earning line and increases net pay.
- When that run is **locked**, the arrear becomes **Applied** and won't be paid again.
- A negative arrear reduces net pay.

Until the run is locked the arrear stays Pending, so recalculating a run includes it again, correctly, rather than twice.

| Status | Meaning |
|---|---|
| **Pending** | Waiting to be paid in the next locked run. |
| **Applied** | Paid in a locked run. |
| **Cancelled** | Won't be paid. |

There's no button to cancel an arrear yet. To reverse one before it's paid, add a second arrear for the opposite amount with a remark explaining why.
