---
title: Approve leave
description: Approve or reject leave requests as a manager or HR, and see past decisions.
order: 55
---

Managers approve their own team's leave; HR gives the final approval. You need the *Approve* permission, which Managers, HR and Administrators have.

## How approval works

When an employee submits a request, aga-pay creates its approval steps:

1. **Manager**: the employee's reporting manager. Skipped if the employee has no manager.
2. **HR**: anyone with the HR or Administrator role.

Steps are taken in order. Only the employee's own manager can act on the manager step; HR can act only once that's done.

## Approve or reject

1. Go to **Leave → Approvals**. The **Approvals inbox** lists requests waiting for you, oldest first.
2. Click **View** to see the full request, or act straight from the list.
3. Click **Approve** or **Reject**. A box opens showing the employee and dates.
4. Add **Comments**. They're optional when approving and **required** when rejecting.
5. Confirm with **Approve** or **Reject**.

What happens next:

| You | Result |
|---|---|
| Manager approves | The request moves to HR. |
| HR approves | The request is **Approved** and the days are taken from the balance. |
| Anyone rejects | The request is **Rejected**. Any later steps are skipped and the employee sees your comment. |

## Approval history

Click **History** on the inbox to see requests you've acted on, with the outcome and time. HR and Administrators see every decision.

## Reminders and notifications

aga-pay prepares notifications when a request is submitted, moves to HR, is approved, rejected or cancelled, and reminds approvers about requests pending for more than three days. In this preview release these emails aren't delivered yet, so check your inbox in aga-pay regularly. See [Known issues](/docs/reference/known-issues).

## Things to know

- If an employee's manager doesn't have a sign-in account, nobody can act on the manager step. Give every manager an account before their team applies for leave.
- A manager who is away holds up their team's requests; there's no delegation yet.
