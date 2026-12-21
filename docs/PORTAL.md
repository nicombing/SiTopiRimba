# Client portal setup

The portal lives at `/portal` (clients) and `/admin` (SiTopiRimba staff).
Clients log in passwordlessly using their **email** (Magic Link or 6-digit OTP code).

## 1. Supabase project

1. Create a project at supabase.com (or use an existing shared project).
2. Copy `.env.example` to `.env.local` and fill in the project URL and anon key
   (Project Settings → API).
3. Run `supabase/migrations/0001_client_portal.sql` followed by
   `supabase/migrations/0002_email_auth.sql` in the SQL editor.
   They create the tables, row-level security, the 1A / 1B step templates
   and the private `project-photos` storage bucket.

## 2. Email login (Magic Link / OTP)

Supabase enables **Email** sign-in by default with zero external providers required.

1. Authentication → **Sign In / Providers** → **Email**: ensure it is enabled.
2. Authentication → **URL Configuration**: add your app callback URLs under
   **Redirect URLs**:
   - `http://localhost:3000/auth/callback` (local development)
   - `https://your-domain.com/auth/callback` (production)
3. *(Optional)* To include a 6-digit code in the email in addition to the Magic Link,
   add `{{ .Token }}` inside Authentication → **Emails** → **Magic Link**.

## 3. First admin

Admins are rows in `public.staff`, matched by the email they log in with:

```sql
insert into public.staff (email, name) values ('admin@email.com', 'Nama Admin');
```

## 4. Daily use

1. Admin → **Proyek Baru**: enter the client's email address (and optional WhatsApp number) and choose 1A or 1B.
   The five steps are created automatically.
2. Client logs in at `/portal/login` with that email and sees only their own projects.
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

Templates live in `seed_project_steps()` in `0001_client_portal.sql`.

## Security notes

- Access is enforced by Postgres row-level security, not only by the UI.
  Clients can read only rows whose project's `client_email` equals the email in their JWT.
- Photos are in a private bucket and shown through short-lived signed URLs.
- Only the anon key is used; no service-role key is needed or should be added.
