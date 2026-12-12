# Client portal setup

The portal lives at `/portal` (clients) and `/admin` (SiTopiRimba staff).
Clients log in with a one-time code sent to their **WhatsApp**; there are no passwords.

## 1. Supabase project

1. Create a project at supabase.com.
2. Copy `.env.example` to `.env.local` and fill in the project URL and anon key
   (Project Settings → API).
3. Run `supabase/migrations/0001_client_portal.sql` in the SQL editor.
   It creates the tables, row-level security, the 1A / 1B step templates
   and the private `project-photos` storage bucket.

## 2. WhatsApp login

Supabase sends the code through Twilio's WhatsApp channel.

1. Authentication → Providers → **Phone**: enable it and choose **Twilio**.
2. Enter the Twilio Account SID, Auth Token and a Messaging Service SID that
   has a WhatsApp sender attached (an approved WhatsApp Business number and
   authentication template are required by Meta for production).
3. For local development, add your own number under *Test Phone Numbers and
   OTPs* in the same screen. That logs you in with a fixed code and sends no message.

## 3. First admin

Admins are rows in `public.staff`, matched by the phone number they log in with
(digits only, with country code):

```sql
insert into public.staff (phone, name) values ('6281234567890', 'Nama Admin');
```

## 4. Daily use

1. Admin → **Proyek Baru**: enter the client's WhatsApp number and choose 1A or 1B.
   The five steps are created automatically.
2. Client logs in at `/portal/login` with that number and sees only their own projects.
3. Admin updates step status, posts field reports with photos, and creates invoices
   from `/admin/<project>`.

## Service templates

| 1A Pembibitan & Persiapan Lahan | 1B Perawatan Kebun Sampai Panen |
| --- | --- |
| 1. Bibit | 1. Pembersihan |
| 2. Semai | 2. Pemupukan (tiap 3 bulan) |
| 3. Rawat Bibit | 3. Pemangkasan |
| 4. Siapkan Lahan (diamkan 3 bulan) | 4. Hama & Penyakit |
| 5. Pindah Tanam | 5. Panen Cherry Merah |

Templates live in `seed_project_steps()` in the migration.

## Security notes

- Access is enforced by Postgres row-level security, not only by the UI.
  Clients can read only rows whose project's `client_phone` equals the phone in their JWT.
- Photos are in a private bucket and shown through short-lived signed URLs.
- Only the anon key is used; no service-role key is needed or should be added.
