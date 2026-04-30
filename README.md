# CHRONOS — Luxury Watch Marketplace
## Complete Deployment Guide (Free Hosting + Free Database)

---

## What You're Getting
- **42 watch brands** across 5 tiers (Ultra Luxury → Entry)
- **User authentication** (sign up, sign in, sign out)
- **Cart system** synced to database for logged-in users
- **Wishlist** saved per user
- **Enquiry submission** stored in database
- **Free domain**: `your-name.vercel.app`
- **Free database**: Supabase (PostgreSQL)

---

## STEP 1 — Set Up Supabase (Free Database)

1. Go to **https://supabase.com** → click **Start your project**
2. Sign up with GitHub (free)
3. Click **New Project** → fill in:
   - **Name**: chronos-watches
   - **Database Password**: create a strong password (save it!)
   - **Region**: pick closest to India (e.g. Southeast Asia)
4. Wait ~2 minutes for the project to be ready
5. In the left sidebar → click **SQL Editor**
6. Click **New Query**
7. Open the file `supabase-schema.sql` from this folder
8. Copy ALL its contents → paste into the SQL editor → click **Run**
9. You should see: *"Success. No rows returned"*

### Get your API Keys
1. In Supabase left sidebar → **Settings** → **API**
2. Copy these two values (you'll need them in Step 3):
   - **Project URL** → looks like `https://abcdefgh.supabase.co`
   - **anon public** key → long string starting with `eyJ...`

---

## STEP 2 — Set Up Vercel (Free Hosting + Free Domain)

1. Go to **https://vercel.com** → click **Sign Up**
2. Sign up with GitHub (free)
3. You'll need a GitHub account — go to **https://github.com** and create one if needed

### Upload your code to GitHub
1. Go to **https://github.com/new**
2. Repository name: `chronos-watches`
3. Set to **Private** → click **Create repository**
4. On your computer, open Terminal/Command Prompt in this folder and run:
```bash
git init
git add .
git commit -m "Initial Chronos marketplace"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/chronos-watches.git
git push -u origin main
```

### Deploy to Vercel
1. Go back to **https://vercel.com/dashboard**
2. Click **Add New** → **Project**
3. Click **Import** next to your `chronos-watches` repository
4. Click **Deploy** — it will fail (that's fine, we need to add env variables first)

---

## STEP 3 — Add Environment Variables to Vercel

1. In your Vercel project dashboard → click **Settings** → **Environment Variables**
2. Add these three variables one by one:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL from Step 1 |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key from Step 1 |
| `NEXT_PUBLIC_SITE_URL` | `https://your-project-name.vercel.app` |

3. After adding all three → go to **Deployments** → click **Redeploy**
4. Wait ~1 minute → your site is LIVE!

---

## STEP 4 — Your Free Domain

Your site will be live at:
```
https://chronos-watches.vercel.app
```
(or whatever name you chose)

### Want a custom domain? (Optional)
- In Vercel → Settings → Domains → Add your domain
- You can buy domains cheap at **https://namecheap.com** (~$10/year for .com)
- Or get a free domain at **https://www.freenom.com** (.tk, .ml, .ga, .cf, .gq)

---

## STEP 5 — Enable Email Auth in Supabase

1. In Supabase → **Authentication** → **Providers**
2. Make sure **Email** is enabled (it is by default)
3. Under **Authentication** → **URL Configuration**:
   - Set **Site URL** to your Vercel URL: `https://chronos-watches.vercel.app`
   - Add to **Redirect URLs**: `https://chronos-watches.vercel.app/**`

---

## Running Locally (for development)

1. Make sure you have **Node.js** installed: https://nodejs.org (download LTS version)
2. Open Terminal in this folder
3. Copy the env file:
```bash
cp .env.example .env.local
```
4. Edit `.env.local` and paste your Supabase URL and key
5. Install dependencies:
```bash
npm install
```
6. Start the dev server:
```bash
npm run dev
```
7. Open **http://localhost:3000** in your browser

---

## What's Stored in Your Database

| Table | What it stores |
|-------|---------------|
| `profiles` | User name, email, phone (auto-created on signup) |
| `cart_items` | Items each user has in their cart |
| `wishlist` | Brands each user has wishlisted |
| `enquiries` | All submitted enquiries with items + total |

### View your orders/enquiries
1. Supabase dashboard → **Table Editor** → click `enquiries`
2. You'll see every enquiry with: user email, items selected, total amount, date

---

## How to Customize

### Change brand prices
Open `lib/brands.js` → find the brand → change `price` and `priceNum`

### Add new brands
Copy an existing brand object in `lib/brands.js` and change the values.
Tiers available: `ultra`, `luxury`, `basic`, `entrylux`, `entry`

### Change site colors
Open `styles/globals.css` → edit the `:root` CSS variables

### Change the logo name
Open `components/Navbar.js` → find `CHRONO` and change it

---

## Tech Stack (All Free)
| Part | Technology | Cost |
|------|-----------|------|
| Frontend | Next.js 14 (React) | Free |
| Hosting | Vercel | Free |
| Database | Supabase (PostgreSQL) | Free |
| Auth | Supabase Auth | Free |
| Domain | vercel.app subdomain | Free |
| Fonts | Google Fonts | Free |

---

## Support
If you get stuck at any step, the error message will tell you what went wrong.
Common issues:
- **"Invalid API key"** → double-check you copied the Supabase anon key correctly
- **"relation does not exist"** → run the SQL schema again in Supabase
- **Build fails on Vercel** → check all 3 environment variables are set correctly

---

*Built with love for the finest timepieces on earth.*
