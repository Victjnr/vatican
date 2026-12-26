# Vatican Boreholes and Solar System — Architecture & cPanel Deployment Guide

## 1. System Overview

This platform powers **Vatican Boreholes and Solar System** (*"Clean Water And Reliable Power Solutions"*), built on a decoupled **Laravel 12 REST API** (`vartican_backend`) and **React 19 + TypeScript SPA** (`vatican_frontend`) engineered specifically for **Unified Single-Domain cPanel Hosting**.

### Included Modules
1. **Public Website (`/`, `/services`, `/projects`, `/contact`)**:
   - Authentic Vatican Boreholes & Solar System cerulean-blue, deep-navy, solar-gold, and eco-green brand identity.
   - All **6 Borehole Drilling Services** (*Geophysical Surveys, Borehole Drilling & Casing, Pump Installation, Borehole Flushing & Maintenance, Water Testing Analysis, Tank Installation*) and **5 Solar System Installation Services** (*Solar Pumping Systems, Home & Office Solar Solutions, Backup Power Systems, Solar Street Lights, System Maintenance & Repair*).
   - Prominent **Fix and Supply — Payment is Done on Site** & **We Supply Everywhere in Zimbabwe** trust badges.
   - Direct Click-to-Call (`+263 775 162 495` / `+263 719 162 495`), Email (`vaticanboreholes@gmail.com`), and Floating WhatsApp Quick-Chat.
2. **Interactive Borehole & Solar Package Cost Estimator (`/estimator`)**:
   - Real-time borehole depth slider (`40m`–`150m` with per-metre calculation), optional equipment add-ons, instant WhatsApp estimate sharing, and 1-click handoff into the Quote Request Wizard.
3. **Free Site Consultation & Quote Engine + Live Reference Tracker (`/quote`, `/track`)**:
   - Issues unique tracking codes (`VAT-YYYY-XXXX`), saves structured leads & attached estimator snapshots to MySQL, generates pre-filled WhatsApp dispatch links, and lets clients track progress online.
4. **Operations & CMS Admin Portal (`/admin`)**:
   - Executive KPI overview, lead pipeline value, quote status/amount/visit-date management, 1-click WhatsApp client outreach, contact inquiries management, services & estimator pricing editor, portfolio project uploader (cPanel-safe direct uploads without requiring `symlink()`), testimonials manager, and company settings editor.

---

## 2. Running Locally (XAMPP MySQL + Vite)

### Step A: Start Backend (`vartican_backend`)
1. Open **XAMPP Control Panel** and start **MySQL** (and Apache if using phpMyAdmin).
2. Create an empty MySQL database named **`vartican_backend`** in `http://localhost/phpmyadmin` (or run `CREATE DATABASE vartican_backend;`).
3. Run migrations and seeders inside `vartican_backend`:
   ```powershell
   cd vartican_backend
   php artisan migrate --seed
   php artisan serve --host=127.0.0.1 --port=8000
   ```
   **Default Seeded Admin Login:**
   - **URL:** `http://localhost:5173/admin`
   - **Email:** `vaticanboreholes@gmail.com`
   - **Password:** `Vatican@2026!` *(change immediately in Admin → Settings & Security before going live)*

### Step B: Start Frontend (`vatican_frontend`)
In a second terminal:
```powershell
cd vatican_frontend
npm run dev
```
Open `http://localhost:5173`. Vite automatically proxies `/api/*` and `/uploads/*` to `http://127.0.0.1:8000` with zero CORS issues.

---

## 3. Deploying to cPanel (Unified Single Domain — Recommended)

In unified single-domain mode:
- `https://yourdomain.co.zw/` serves the fast compiled React SPA (`index.html`, `/assets/*`, `/images/*`).
- `https://yourdomain.co.zw/api/v1/*` routes cleanly to Laravel via `.htaccess`.
- `https://yourdomain.co.zw/uploads/projects/*` serves admin-uploaded project photos directly from `public_html/uploads/projects/` (no `php artisan storage:link` or `symlink()` needed!).
- Laravel's sensitive core (`vartican_backend/.env`, `vendor/`, `app/`, `storage/`) sits **outside** `public_html` so it is 100% protected from public web access.

### Step 1: Build the Ready-to-Upload Release Bundle
From `C:\Users\victor gomwe\Desktop\VATICAN`, run:
```powershell
.\build-cpanel-release.ps1
```
This compiles React and creates `cpanel_release/` with two folders:
- `cpanel_release\vartican_backend`
- `cpanel_release\public_html`

### Step 2: Configure PHP & MySQL in cPanel
1. In **cPanel → MultiPHP Manager**, set your domain to **PHP 8.2** (or **PHP 8.3**).
2. In **cPanel → MySQL® Database Wizard**:
   - Create a database (e.g., `cpaneluser_vartican_backend`).
   - Create a database user & strong password, and grant **ALL PRIVILEGES** on that database.

### Step 3: Upload Files via cPanel File Manager
1. Zip `cpanel_release\vartican_backend` into `vartican_backend.zip`.
   - In **cPanel → File Manager**, go to your home root `/home/YOUR_CPANEL_USER/` (one level **above** `public_html`).
   - Upload and extract `vartican_backend.zip` so `/home/YOUR_CPANEL_USER/vartican_backend/` exists.
   - Inside `/home/YOUR_CPANEL_USER/vartican_backend/`:
     - Rename `.env.cpanel.example` to `.env` (turn on *Show Hidden Files (dotfiles)* in File Manager Settings).
     - Edit `.env` with your `APP_URL=https://yourdomain.co.zw`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD`.
     - Ensure `storage/` and `bootstrap/cache/` folders have `0755` or `0775` permissions.
2. Zip the **contents** inside `cpanel_release\public_html\*` into `public_html_contents.zip`.
   - Navigate into `/home/YOUR_CPANEL_USER/public_html/`.
   - Upload and extract `public_html_contents.zip` so `index.html`, `index.php`, `.htaccess`, `assets/`, `images/`, and `uploads/` sit directly inside `public_html/`.

### Step 4: Initialize the MySQL Database on cPanel
Choose **Option A** (if your cPanel has Terminal/SSH) OR **Option B** (using phpMyAdmin without SSH):

- **Option A — cPanel Terminal / SSH:**
  ```bash
  cd ~/vartican_backend
  php artisan migrate --seed --force
  php artisan config:cache
  php artisan route:cache
  ```
- **Option B — No SSH? Use phpMyAdmin SQL Import:**
  1. Locally (once XAMPP MySQL is running and migrated/seeded), export `vartican_backend` from local phpMyAdmin as `.sql`, **OR** import `vartican_backend/database/cpanel_mysql_setup.sql` directly in **cPanel → phpMyAdmin → Import**!
  2. Sign in at `https://yourdomain.co.zw/admin` and update your Admin Password in **Settings & Security**.
