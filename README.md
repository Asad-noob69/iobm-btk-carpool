# IOBM BTK Carpool

A verified carpool community for Bahria Town Karachi. Students and working people register, upload their student or work ID, and an administrator approves them. Approved members get the official WhatsApp group invitation. Built with Next.js and Payload.

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FAsad-noob69%2Fiobm-btk-carpool&project-name=iobm-btk-carpool&repository-name=iobm-btk-carpool&env=DATABASE_URI%2CPAYLOAD_SECRET&envDescription=DATABASE_URI%20is%20your%20MongoDB%20Atlas%20connection%20string.%20PAYLOAD_SECRET%20is%20any%20long%20random%20string.&envLink=https%3A%2F%2Fgithub.com%2FAsad-noob69%2Fiobm-btk-carpool%23setup&stores=%5B%7B%22type%22%3A%22blob%22%7D%5D)

The button copies this repository to your GitHub, creates a Vercel project, adds a Blob store for the ID card uploads, and asks for two settings.

## Setup

1. **Create a free MongoDB database.** Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas), create a free cluster, add a database user, and under Network Access allow `0.0.0.0/0` so Vercel can connect. Copy the connection string and put a database name before the `?`, for example `.../carpool?retryWrites=true`.
2. **Click the Deploy button above.** Paste the connection string as `DATABASE_URI`. For `PAYLOAD_SECRET`, paste any long random string (for example the output of `openssl rand -hex 32`).
3. **Create the admin accounts straight away.** Open `https://your-site.vercel.app/admin`. On a new database it asks you to create the first user. Only these two emails are accepted as administrators:
   - muhammadusmanahmed48@gmail.com
   - hadihassankhan@gmail.com

   Create one, sign in, then create the other under **Admins**. Do this right after deploying, before you share the link.
4. **Add the WhatsApp link.** In the admin panel open **Community Settings** and paste the group invitation link. In WhatsApp, turn on **Approve new members** for the group, so nobody can join with a forwarded link.
5. **Set guidelines and fares.** Edit **Community guidelines** and add rows under **Fare Guidelines**. Only fares marked Published are shown to approved members.

## How membership works

- A person registers, uploads their ID and is reviewed by an administrator.
- Approved members see the WhatsApp invitation on their dashboard.
- Each application has a **WhatsApp group** setting and a **WhatsApp to-do** column. When an approved member is later rejected or suspended while still in the group, the to-do says **Remove from the group**. WhatsApp does not let websites remove people, so administrators remove them in WhatsApp and then set the status to Removed.
- If an administrator asks for more information, the member can upload again and the application goes back for review.

## Environment variables

See `.env.example`. `BLOB_READ_WRITE_TOKEN` is added automatically when the project has a Vercel Blob store. If you connect MongoDB through the Vercel MongoDB Atlas integration instead, its `MONGODB_URI` is picked up as well.

## Notes

- Password reset emails are not sent until an email service is connected (for example Resend through Payload's email adapter).
- Local development: `pnpm install`, copy `.env.example` to `.env`, then `pnpm dev`.
