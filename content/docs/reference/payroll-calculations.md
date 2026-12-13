---
title: Payroll calculations
description: Exactly how aga-pay works out each employee's pay, from attendance to net pay.
order: 30
---

This page explains how a payroll run calculates each employee's pay, step by step.

## 1. Who is included

An employee is included if, on the **last day of the month**:

- their status is **Active**, and
- they have a salary revision whose start date is on or before that day (and whose end date, if any, is on or after it).

When several revisions apply, the one with the latest start date is used, for the whole month.

## 2. Attendance for the month

From the employee's attendance calendar (see [Attendance](/docs/user-guide/attendance)):

- **Working days**: days that aren't holidays or week offs. Half days count 0.5.
- **LOP days**: absences (1), half days (0.5), and days of leave of an unpaid type (1).
- **Paid days**: working days − LOP days, never below zero.

Days nobody has marked count as present.

## 3. Basic pay for the month

If paid days are fewer than working days, basic pay is reduced in proportion:

**Basic for the month = Basic pay × Paid days ÷ Working days**

Components calculated as a percentage of basic (such as DA, HRA and PF) follow this reduced basic. Fixed-amount components aren't reduced.

## 4. Choosing each component's rule

For each active component, in **sort order**, aga-pay uses the rule that is active on the last day of the month. If more than one applies, the highest **priority** wins, then the latest start date. A component with no applicable rule is left out.

An override on the employee's salary revision replaces the calculated amount.

## 5. Earnings

Calculated in sort order:

- **BASIC** is the basic for the month from step 3.
- Each other earning is calculated from its rule. If **Include in gross** is ticked, it's added to gross.
- **Gross** starts at basic and grows as each earning is added. A *% of gross* component uses gross as calculated so far.

## 6. Deductions

Each deduction is calculated from its rule, in sort order.

A **Loss of Pay** line is also added when there are LOP days. See [Known issues](/docs/reference/known-issues): in version 1.0.0 this line is deducted in addition to the reduction in step 3, so loss of pay is counted twice.

## 7. Arrears

Pending arrears for the employee are added as an **Arrears** line and increase net pay. See [Arrears](/docs/user-guide/arrears).

## 8. Net pay

**Net pay = Gross − Total deductions + Arrears**

Every amount is rounded to 2 decimal places (half away from zero). Net pay isn't rounded to whole rupees.

## Calculation types

| Type | Amount |
|---|---|
| Fixed amount | The amount set in the rule. |
| % of basic pay | Basic for the month × rate. |
| % of gross pay | Gross so far × rate. |
| % of component | The base component's amount × rate (0 if the base component isn't calculated first). |
| Custom expression | A formula with `BASIC`, `GROSS`, codes of earlier components, numbers, `+ - * /` and brackets. Any error gives 0. |

## Worked example

Basic pay ₹30,000. DA 12% and HRA 10% of basic, PF 12% of basic, PT ₹200. A full month with no loss of pay:

| Line | Amount (₹) |
|---|--:|
| Basic Pay | 30,000.00 |
| Dearness Allowance (12%) | 3,600.00 |
| House Rent Allowance (10%) | 3,000.00 |
| **Gross** | **36,600.00** |
| Provident Fund (12% of basic) | 3,600.00 |
| Professional Tax | 200.00 |
| **Total deductions** | **3,800.00** |
| **Net pay** | **32,800.00** |

## Statutory calculations

The PF and Professional Tax components that come with aga-pay are simple rules: PF is 12% of basic with no wage ceiling, and PT is ₹200 a month for everyone. aga-pay doesn't yet calculate:

- the PF wage ceiling, employer PF and EPS contributions;
- ESI;
- professional tax by state slab;
- income tax (TDS) under either regime;
- gratuity or statutory bonus.

These are in development, and will be checked by a payroll professional before release. Until then, make sure your deduction rules and overrides match what you're required to deduct.
