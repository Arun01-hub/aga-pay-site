---
title: Statuses
description: Every status used in Payfold and what it means.
order: 20
---

## Employee

| Status | Paid in payroll | In attendance | Can sign in |
|---|:-:|:-:|:-:|
| **Active** | ✔ | ✔ | ✔ |
| **Inactive** | | | ✔ |
| **Terminated** | | | ✔ |

## Leave request

| Status | Meaning | Balance |
|---|---|---|
| **Draft** | Saved, not sent for approval. | Not used |
| **Pending** | Waiting for one or more approvals. | Not used yet |
| **Approved** | Fully approved. | Days used |
| **Rejected** | Rejected by an approver. | Not used |
| **Cancelled** | Withdrawn by the employee or HR. | Returned if it had been approved |

## Approval step

| Status | Meaning |
|---|---|
| **Pending** | Waiting for this approver. |
| **Approved** | This approver approved. |
| **Rejected** | This approver rejected; the request is rejected. |
| **Skipped** | Not needed, because an earlier step rejected the request. |

## Attendance day

| Status | Code | Working day | Loss of pay |
|---|---|:-:|---|
| **Present** | P | ✔ | No |
| **Absent** | A | ✔ | 1 day |
| **Half day** | ½ | ✔ (0.5) | 0.5 day |
| **On leave** | L or leave code | ✔ | 1 day if the leave type is unpaid |
| **Holiday** | H | | |
| **Week off** | WO | | |

## Payroll run

| Status | Meaning |
|---|---|
| **Draft** | Created, not calculated. |
| **Calculated** | Pay worked out for every employee. Can be adjusted. |
| **Pending approval** | Submitted for approval. Can still be adjusted. |
| **Approved** | Approved. Recalculating sends it back to Calculated. |
| **Locked** | Final. Can't be changed or unlocked. |

## Arrear

| Status | Meaning |
|---|---|
| **Pending** | Will be paid in the next payroll run. |
| **Applied** | Paid in a locked run. |
| **Cancelled** | Won't be paid. |

## Backup

| Status | Meaning |
|---|---|
| **Completed** | The backup file was written and can be restored. |
| **Failed** | The backup didn't complete. |
