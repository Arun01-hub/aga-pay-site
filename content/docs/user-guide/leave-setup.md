---
title: Leave setup
description: Leave types, yearly allowances and holiday calendars.
order: 40
---

Leave setup is done by HR or an administrator (*Manage leave types* and *Manage holidays* permissions). Go to **Leave → Leave config**.

## Leave types

The **Leave types** screen lists every type. Three come ready:

| Code | Name | Yearly allowance | Paid |
|---|---|---|---|
| CL | Casual Leave | 12 days | Yes |
| EL | Earned Leave | 12 days | Yes |
| LOP | Loss of Pay | 0 days | No |

To add a type, fill in the row at the top and click **Add**:

- **Code**: up to 30 characters, saved in capitals, must be unique.
- **Name**: shown to employees.
- **Sort**: the order types appear in lists.
- **Color**: a colour code such as `#2F6FED`, used on calendars.
- **Active**: untick to hide the type from new requests.

New types are paid, need approval, allow half days and don't allow a negative balance.

Click **Edit** to change a type, then **Update**. A type can be deleted only if no leave request has ever used it; otherwise untick **Active**.

## Yearly allowance (policies)

Click **Policies**, choose a **Leave type** and a **Year**. For each type and year you can set:

| Setting | Meaning |
|---|---|
| **Skip weekends** | Saturdays and Sundays inside a leave request aren't counted. |
| **Skip holidays** | Holidays on the employee's calendar aren't counted. |
| **Default opening balance** | Days each employee gets for the year. |
| **Carry forward max** | Most days that may be carried to next year. Recorded for reference; carry-forward isn't automated yet. |

Click **Save policy**.

Policies exist for the year aga-pay was installed. In this preview the screen can only edit an existing policy, so a new year's policy can't be added from here yet. See [Known issues](/docs/reference/known-issues).

### How balances work

Each employee has a balance per leave type per year:

**Remaining = Opening + Adjustments − Used**

- An employee's balance starts at the policy's default opening balance the first time they apply for that type in a year.
- HR can set a different opening balance on the employee's profile (see [Onboard employees](/docs/user-guide/employees#opening-leave-balances)).
- Days are deducted when a request is finally approved, and given back if an approved request is cancelled.
- A request is refused if it's more than the remaining balance.
- Leave is charged to the year in which it starts.

## Holiday calendars

Click **Holidays**. A **Default Calendar** is used for everyone.

To add a holiday:

1. Select the calendar on the left.
2. Choose the **Year**, pick the **Date**, enter the **Name**, and click **Add**.

Only one holiday is allowed per date. To remove one, click **Delete** next to it.

You can add more calendars (for example one per office) with **New calendar**. Holidays matter in two places: they aren't counted as leave days, and they're shown as holidays on attendance calendars, so they don't count as working days for payroll.

## Check a leave calculation

**Leave → Day preview** shows how many days a request would use. Choose the leave type, **From** and **To** dates (and **Half day** if needed), then click **Calculate**. The result shows the day count and how many weekend days and holidays were skipped.
