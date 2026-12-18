---
title: Install Payfold Server
description: Install Payfold on a Windows computer or server, with SQL Server Express if you don't already have SQL Server.
order: 2
---

Payfold Server installs the web app and its database connection on one Windows machine. Everyone else in your office uses it from their browser.

## What you need

| Item | Requirement |
|---|---|
| Operating system | Windows 10 or 11, or Windows Server 2019 or later (64-bit) |
| Memory | 4 GB recommended |
| Disk | About 500 MB, plus space for the database and backups |
| Database | An existing SQL Server instance, or let setup install **SQL Server 2025 Express**. LocalDB isn't supported. |
| Internet | Needed during setup only if SQL Server Express is being installed |
| Account | A Windows administrator account to run the installer |

No separate .NET runtime is needed; it's included.

## Install

1. Download the installer from the [download page](/download). Check the SHA-256 checksum shown there if you want to confirm the file is intact.
2. Right-click `Payfold-Server-Setup-<version>-x64.exe` and choose **Run as administrator**.
   Windows may show a SmartScreen warning because the preview installer isn't code-signed yet. Choose **More info → Run anyway** if you downloaded it from this site.
3. Follow the wizard:
   - **SQL Server setup** appears only if no SQL Server is found. Leave **Install SQL Server 2025 Express** selected (recommended).
   - **Database and service**: confirm the SQL Server instance, the database name (`AganoxLms`), the web port (`8080`) and the service account (`LocalSystem`).
   - **Tasks**: leave **Create database** and **Firewall rule** ticked.
4. Setup installs SQL Server Express if chosen, creates the database, installs the **Payfold Server** Windows service (service name `AganoxLmsApi`), and checks that it's running.

## Open Payfold

- On the server: `http://localhost:8080`
- From other computers on your network: `http://<server-name>:8080`

Then continue with [Sign in for the first time](/docs/get-started/first-sign-in).

## After a restart

The service starts automatically after Windows restarts. When SQL Server is on the same machine, Payfold waits for it to start first. If Payfold can't reach the database, Windows tries again after a minute.

## Upgrade to a new version

1. Back up the database (**Admin → Backup → Run backup now**).
2. Run the new installer over the existing install. Your settings are kept, and the database is upgraded when the service starts.

## Where things are

A few technical names still use the earlier preview name (Aganox LMS), so that existing installs upgrade in place. Installs upgraded from the 1.0.0 preview keep their program folder, `C:\Program Files\Aganox\LMS`.

| What | Location |
|---|---|
| Program files | `C:\Program Files\Payfold\Server` |
| Settings | `C:\ProgramData\Aganox\LMS\appsettings.Production.json` |
| Logs | `C:\ProgramData\Aganox\LMS\logs\` |
| Installer logs | `C:\Program Files\Payfold\Server\logs\installer\` |

## Silent install

For deployment tools such as Intune or SCCM:

```
Payfold-Server-Setup-1.0.1-x64.exe /VERYSILENT /SUPPRESSMSGBOXES /NORESTART /InstallSqlExpress=1
```

To use an existing SQL Server instead:

```
Payfold-Server-Setup-1.0.1-x64.exe /VERYSILENT /SUPPRESSMSGBOXES /NORESTART /InstallSqlExpress=0 /SqlServer=".\SQLEXPRESS" /SqlDatabase="AganoxLms" /Port=8080
```

## Secure your install

- Change the administrator password the first time you sign in.
- Payfold serves plain HTTP. For access beyond your office network, put it behind IIS or another reverse proxy with HTTPS.
- Restrict network access to SQL Server.
- Turn on scheduled backups (see [Administration](/docs/user-guide/administration#backups)).

## Uninstall

Use **Settings → Apps → Payfold Server → Uninstall**. This removes the program and the Windows service. Your database and settings in `C:\ProgramData\Aganox\LMS` are kept; delete them yourself if you no longer need them.

If something goes wrong, see [Troubleshooting](/docs/reference/troubleshooting).
