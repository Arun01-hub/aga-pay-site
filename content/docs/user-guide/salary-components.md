---
title: Salary components and rules
description: Set up the earnings and deductions that make up every salary, and how each one is calculated.
order: 20
---

Every salary in Payfold is built from **salary components**: earnings such as Basic Pay or House Rent Allowance, and deductions such as Provident Fund. Each component has a **calculation rule** that says how its amount is worked out each month.

You manage both on **Payroll → Payroll config**. You need the *Payroll config* permission (Administrator and HR have it).

## Components that come with Payfold

A new installation already has these components. You can change their rates, switch them off, or add your own.

| Code | Name | Type | Default rule |
|---|---|---|---|
| BASIC | Basic Pay | Earning | The employee's basic pay from their salary revision |
| DA | Dearness Allowance | Earning | 12% of basic pay |
| HRA | House Rent Allowance | Earning | 10% of basic pay |
| PF | Provident Fund | Deduction | 12% of basic pay |
| PT | Professional Tax | Deduction | ₹200 a month |
| CASH1, CASH2, WASH, MEDICAL, VEHICLE, NAT_HOL, RISK1, RISK2, OTHERS_E | Other allowances | Earning | ₹0 (fill in per employee) |
| FEST_ADV, EMP_SOC, LIC, CONS_LOAN, OTHERS_D1–D3 | Other deductions | Deduction | ₹0 (fill in per employee) |

> **Check the statutory defaults before your first run.** PF and Professional Tax are simple rules here: PF is 12% of basic with no wage ceiling, and PT is a flat ₹200 for everyone. Full statutory calculation (PF ceiling and employer share, ESI, state-wise PT slabs, TDS) is in development. Until then, adjust these rules, or use per-employee overrides, so they match what you are required to deduct.

## Add or edit a component

1. Go to **Payroll → Payroll config** and open the **Salary components** tab.
2. Fill in the form, or click **Edit** on a row to change an existing component.
3. Click **Save**.

| Field | What it means |
|---|---|
| **Code** | A short unique code, such as `HRA`. Saved in capitals. The codes `BASIC` and `LOP` can't be changed. |
| **Name (English)** / **Name (Tamil)** | The name shown on screens and payslips. English is required. |
| **Category** | **Earning** or **Deduction**. |
| **Calculation type** | How the amount is worked out. See the next section. |
| **Base component** | Only for *% of component*: the component the percentage is taken from. |
| **Fixed amount** | Only for *Fixed amount*. |
| **Rate (%)** | For the three percentage types. Enter `10` for 10%. |
| **Advanced expression** | Only for *Custom expression*. |
| **Effective from** | The date from which this rule applies. |
| **Sort order** | The order components are calculated and shown in. Lower numbers come first. |
| **Include in gross** | For earnings: whether the amount counts towards gross pay. |
| **Taxable** | Recorded for future tax features. It doesn't change any calculation today. |
| **Active** | Untick to stop using a component. Components can't be deleted. |

Saving the form also updates the component's current calculation rule.

## Calculation types

| Type | Amount each month |
|---|---|
| **Fixed amount** | The amount you enter. |
| **% of basic pay** | Basic pay × rate. |
| **% of gross pay** | Gross pay calculated so far × rate. Put this component after the earnings it depends on (higher sort order). |
| **% of component** | The base component's amount × rate. The base component must come earlier in the sort order. |
| **Custom expression** | A formula using `BASIC`, `GROSS`, the codes of components calculated earlier, numbers, `+ - * /` and brackets. For example: `BASIC * 0.4 + 500`. |

A custom expression that can't be worked out (an unknown code, a letter, a typo) gives **₹0** without an error message. Check the **Salary preview** on an employee after adding one (see [Employee salaries](/docs/user-guide/employee-salaries)).

## Dated rules

The **Calculation rules** tab lists every rule with its dates, so you can plan changes ahead. For example, raise DA from 1 April:

1. Open **Calculation rules** and choose **Select component** → DA.
2. Set **Effective from** to 1 April, and **Rate (%)** to the new value.
3. Click **Save**.

For each payroll month, Payfold picks the rule that is active on the **last day of that month**. If two rules apply, the one with the higher **Priority** wins, then the one with the later start date. A component with no rule for that month is left out.

Rules can't be deleted. To stop one, set its **Effective to** date or untick **Active**.

See [Payroll calculations](/docs/reference/payroll-calculations) for the full order of calculation.
