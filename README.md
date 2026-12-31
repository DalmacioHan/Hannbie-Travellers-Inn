# Hannbie Travellers Inn — Static Website

An informational static website for **Hannbie Travellers Inn** (Brgy. San Isidro, Mahaplag, Leyte, Philippines), converted from PHP/MySQL into pure **HTML, CSS, and JavaScript** for free hosting on **GitHub Pages** — no server, database, login, or admin panel needed.

## File Structure

```
hannbie-travellers-inn-static/
├── index.html          # Home page (hero, packages, featured rooms, highlights)
├── rooms.html          # All 8 rooms with rate table, filters, and details modal
├── about.html          # Story, stats, amenities, and photo gallery with lightbox
├── contact.html        # Address, phone, email, hours, and email/SMS inquiry helper
├── css/
│   └── style.css       # Responsive stylesheet (matching original teal & amber palette)
├── js/
│   └── script.js       # Room data, filtering, modals, lightbox, copy/mailto helpers
├── images/
│   ├── background.jpg  # Entrance / hero image
│   ├── about.jpg       # Exterior walkway image
│   └── room.jpg        # Room interior image
└── README.md
```

## Deploy to GitHub Pages

### Option 1: Upload directly in the browser (easiest)
1. Create a new **public** repository on GitHub (e.g., `hannbie-travellers-inn`).
2. Inside the repo, click **Add file → Upload files**.
3. Upload the **contents** of this folder (`index.html`, `rooms.html`, `about.html`, `contact.html`, `css/`, `js/`, `images/`, `README.md`) so `index.html` sits at the root of the repository (not inside a subfolder).
4. Commit the changes.
5. Go to **Settings → Pages**.
6. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
7. Wait 1–2 minutes and open the live URL GitHub shows (`https://<your-username>.github.io/<repo-name>/`).

### Option 2: Using Git
```bash
git init
git add .
git commit -m "Initial static website"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
Then enable **Pages** in **Settings → Pages** (`main`, `/ (root)`).

## Updating Content Later
- **Rooms, descriptions, capacities, and rates:** Edit the `ROOMS` array at the top of `js/script.js`, and update the summary table in `rooms.html` if prices change.
- **Phone, email, or address:** Update `INN_INFO` in `js/script.js` and the contact blocks in `contact.html` and each page footer.
- **Individual room photos:** Place new photos inside `images/` (e.g., `images/room-4.jpg`) and update the matching `image:` path in `js/script.js`.
- **Name spelling:** The original project files use **Hannbie Travellers Inn**. If you prefer **Hanbie Travellers Inn**, do a find-and-replace across the `.html` and `js/script.js` files.

## What Was Removed
For static GitHub Pages hosting (and security), all backend/database files were excluded:
- `admin/` folder
- `db.php` and `hannbies_db.sql`
- `login.php`, `logout.php`, `register.php`, `reset_admin.php`
- `booking.php` (online database reservation flow replaced with direct call/SMS/email inquiry)
- Duplicate uploaded copies (`uploads/room_1_*.jpg`, `uploads/room_2_*.jpg`, which were byte-identical to `room.jpg`)
