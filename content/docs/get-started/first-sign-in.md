---
title: Sign in for the first time
description: Sign in as the administrator, change the password, and choose your language and theme.
order: 3
---

## Sign in as the administrator

A new installation has one account, the administrator. Your installer or the person who set up the server gives you its email and first password; they aren't published here.

1. Open aga-pay in your browser (for example `http://localhost:8080`).
2. The sign-in page opens in Tamil. Click **EN** at the top of the panel to switch to English.
3. Enter the email and password and click **Sign in**.
4. You're taken straight to **Change password**. Enter the current password and a new one, then click **Update password**.

New passwords must be at least 8 characters and include an uppercase letter, a lowercase letter, a digit and a symbol.

> Change the administrator password straight away, before anyone else can reach the server.

The administrator account is linked to an employee record, **ADMIN001 System Administrator**, in a department called **General**. You can rename both later.

## Find your way around

- The **menu** shows only the screens your role can use.
- **Dashboard** shows your own leave and, for managers and HR, the organisation's.
- Click your **email** in the header to open **My profile**.
- **Logout** is at the top right.

## Language and theme

aga-pay is available in English and Tamil. On **My profile**, under **Preferences**:

- **Language**: choose **EN** or **தமிழ்**.
- **Theme**: choose **Light** or **Dark**.

These choices are saved in your browser on that computer, so set them on each device you use.

## Forgotten password

On the sign-in page, click **Forgot password?** and enter your email. In this preview release reset emails aren't delivered: the reset token is written to the server log. Ask your administrator for it, then open `/reset-password` on your aga-pay address, enter your email, the token and a new password. See [Known issues](/docs/reference/known-issues).

## Sessions

You stay signed in for 60 minutes. After that, screens stop loading data; sign out and sign in again.

Next: [Set up your company](/docs/get-started/set-up-your-company).
