---
title: Roles and permissions
description: The four roles, every permission, and what each role can do by default.
order: 10
---

Each sign-in account has one role. A role is a set of permissions, which you can change in **Admin → Permissions** (except Administrator, which always has everything).

## What each role can do by default

| Task | Administrator | HR | Manager | Employee |
|---|:-:|:-:|:-:|:-:|
| See the dashboard and own profile | ✔ | ✔ | ✔ | ✔ |
| Apply for own leave, see own requests and balances | ✔ | ✔ | ✔ | ✔ |
| See own payslips | ✔ | | ✔ | ✔ |
| View employees and departments | ✔ | ✔ | ✔ | |
| See team's leave, approve team's leave | ✔ | ✔ | ✔ | |
| View leave reports | ✔ | ✔ | ✔ (own team) | |
| Add and edit employees and departments | ✔ | ✔ | | |
| Create sign-in accounts, change role permissions | ✔ | ✔ | | |
| Leave types, policies, holidays, balances | ✔ | ✔ | | |
| See all leave; final (HR) leave approval | ✔ | ✔ | | |
| Mark attendance | ✔ | ✔ | | |
| Export leave reports | ✔ | ✔ | | |
| Payroll config and salaries | ✔ | ✔ | | |
| Calculate, approve and lock payroll | ✔ | ✔ | | |
| Payroll reports, arrears, all payslips | ✔ | ✔ | | |
| View the audit log | ✔ | ✔ | | |
| Company settings, menu, backups | ✔ | | | |

## Separating payroll duties

By default HR can prepare, approve and lock payroll. To have a second person approve:

1. In **Admin → Permissions**, choose **HR** and untick `Payroll.Approve` and `Payroll.Lock`.
2. Give those two permissions to the approver: an Administrator has them already.

## All permissions

| Permission | Allows |
|---|---|
| `Employees.View` / `Create` / `Update` / `Delete` | Employee and department records. |
| `Users.Manage` | Create sign-in accounts for employees; change role permissions. |
| `Leave.Apply` | Apply for leave. |
| `Leave.ViewOwn` / `ViewTeam` / `ViewAll` | See own, direct reports', or everyone's leave. `ViewAll` also allows applying and cancelling for others. |
| `Approvals.Act` | Use the approvals inbox. |
| `Balances.View` / `Adjust` / `Admin` | See balances; set opening balances and adjustments. |
| `LeaveTypes.Manage` | Leave types and policies. |
| `Holidays.Manage` | Holiday calendars. |
| `Reports.View` / `Export` | Leave reports; download them. |
| `Attendance.View` / `Manage` / `Import` | See attendance; mark days and sync leave. (`Import` is reserved.) |
| `Payroll.Config.View` / `Manage` | Salary components and rules. |
| `Payroll.Salary.View` / `Manage` | Employee salary revisions. |
| `Payroll.Process` | Create and calculate runs, salary entry, submit for approval. |
| `Payroll.Approve` | Approve a payroll run. |
| `Payroll.Lock` | Lock an approved run. |
| `Payroll.Payslip.ViewOwn` / `ViewAll` | Own payslips; everyone's payslips. |
| `Payroll.Reports.View` / `Export` | Payroll reports. |
| `Payroll.Arrears.Manage` | Add arrears. |
| `Payroll.Audit.View` | Payroll run audit trail. |
| `Admin.Settings` | Settings and menu. |
| `Admin.Audit` | Audit and activity logs. |
| `Admin.Backup` | Back up and restore the database. |

## Good to know

- Permission changes apply when the person next signs in.
- The menu shows only screens a person has permission for.
- Changing an employee's status doesn't change their role or sign-in.
