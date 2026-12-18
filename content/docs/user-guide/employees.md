---
title: Onboard employees
description: Add departments and employees, give them a sign-in account, a manager and a salary.
order: 10
---

Onboarding an employee in Payfold means four things: their record, their sign-in account, their reporting manager, and their salary. You can do all four on one screen.

You need the *Employees* permissions (Administrator and HR). Managers can view employees but not change them.

## Departments

Every employee belongs to a department. Go to **Organization → Departments**.

1. Under **Add department**, enter a **Name** and a short **Code** (up to 20 characters, saved in capitals, must be unique).
2. Leave **Active** ticked and click **Create**.

To change a department, click **Edit**, update it and click **Update**. Untick **Active** to stop using a department; inactive departments can't be chosen for new employees. A department can be deleted only when nobody is in it.

## Add an employee

1. Go to **Organization → Employees** and click **Add employee**.
2. Fill in the details:

| Field | Notes |
|---|---|
| **Employee code** | Your staff number, up to 30 characters. Saved in capitals; must be unique. |
| **Full name** | |
| **Email** | Must be unique. Used as their sign-in if you create an account. |
| **Department** | Active departments only. |
| **Designation** | Job title. |
| **Date of joining** | |
| **Status** | **Active** for current staff. Only active employees are paid, appear in attendance, or can have leave applied for them. |
| **Phone** | Optional. |
| **Manager** | Optional. Their manager approves their leave first. |

3. To let them sign in, tick **Create login account** and enter:
   - **Initial password**: at least 8 characters with an uppercase letter, a lowercase letter, a digit and a symbol. They must change it when they first sign in.
   - **User role**: Employee, Manager, HR or Administrator.
4. To set their pay now, tick **Set salary now** and enter their **Basic pay** and any component overrides. See [Employee salaries](/docs/user-guide/employee-salaries).
5. Click **Create employee**. Their profile opens.

> **If the account can't be created** (for example the password is too weak, or the email already has an account), the employee record is still saved. Don't click Create again; instead open their profile and use **Link user account**.

Payfold doesn't yet hold PAN, Aadhaar, UAN or bank account details. Keep these in your existing records for now.

## Give an existing employee a sign-in

Open the employee's profile. If they have no account, the **Link user account** card appears (needs the *Manage users* permission):

1. Check the **Email**, enter an **Initial password** and choose a **Role** (Employee, Manager or HR).
2. Click **Create & link account**.

Give them their email and initial password. They'll be asked to change it at first sign-in.

## Opening leave balances

When you start using Payfold mid-year, enter the leave each employee has left:

1. Open the employee's profile.
2. Under **Opening balances**, enter the days for each leave type for the current year.
3. Click **Save opening balances**.

Opening balances can't be reduced once leave has been taken from them.

## Find and edit employees

**Organization → Employees** lists everyone, 10 per page. Use **Search** (name, code or email), **Department** and **Status**, then **Apply**.

- **Profile** shows their details, sign-in account, opening balances and direct reports.
- **Edit** changes their details. Changing **Status** to **Inactive** or **Terminated** removes them from payroll and attendance. It doesn't block their sign-in.

## When someone leaves

1. Make sure their final month's payroll run is locked.
2. Edit the employee and set **Status** to **Terminated**.
3. Change the manager of anyone who reported to them.

Their sign-in account stays active in this release. Change its password so it can't be used. Full and final settlement is planned.
