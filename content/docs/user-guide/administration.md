---
title: Administration
description: Company settings, role permissions, the menu, the audit log and database backups.
order: 95
---

Go to **Admin**. You see only the tabs your permissions allow: by default the Administrator sees all five, and HR sees **Permissions** and **Audit**.

## Settings

Each setting is a text box labelled with its name. Change the value and click **Save settings**.

| Setting | What it does |
|---|---|
| **Company.Name** | Your company name on payslips and exported reports. |
| **Backup.FolderPath** | Folder on the server where backups are saved. |
| **Backup.ScheduleEnabled** | `true` to back up automatically, `false` to turn it off. |
| **Backup.ScheduleIntervalHours** | Hours between automatic backups, for example `24`. |
| **Smtp.FromEmail** | Reserved for email sending, which isn't available yet. |

## Permissions

Choose a **Role**, tick the permissions it should have, and click **Save role permissions**. The Administrator role always has every permission and can't be changed. For the full list, see [Roles and permissions](/docs/reference/roles-and-permissions).

People pick up changed permissions the next time they sign in.

> In this preview, default permissions you remove from a role are added back when the Payfold service restarts. Added permissions are kept. See [Known issues](/docs/reference/known-issues).

## Menu

The **Menu** tab controls the items in the side menu: their labels, links, icons, order and the permissions needed to see them. Use **Add menu item** for a custom link, **Save menu** to apply changes, and **Reset to defaults** to undo your changes. Items can be deactivated but not deleted.

## Audit

The **Audit** tab shows the 20 most recent changes to records (**Audit trail**) and administrative actions such as settings, permission changes, backups and restores (**Activity log**).

## Backups

Back up before every upgrade and regularly in between.

### Back up now

On the **Backup** tab, click **Run backup now**. A `.bak` file is written to the backup folder on the server and appears in the list with status **Completed**.

### Scheduled backups

In **Settings**, set **Backup.ScheduleEnabled** to `true` and **Backup.ScheduleIntervalHours** to how often to back up, then **Save settings**. Payfold checks every hour and backs up when the last backup is older than the interval.

Copy backup files to another computer or cloud storage regularly. A backup on the same disk as the database won't help if that disk fails.

### Restore

On the **Backup** tab, click **Restore** next to a completed backup and confirm. **This replaces all current data** with the backup and signs everyone out. Restart the **Payfold Server** service afterwards if Payfold doesn't respond.

Backups need Payfold to be running on SQL Server, which is the standard installation.
