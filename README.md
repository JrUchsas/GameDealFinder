# Game Deal Finder 🎮🏷️

Game Deal Finder is a modern full-stack web application built with **PHP Laravel 12**, **Inertia.js**, **React**, and **Tailwind CSS**. It helps gamers discover the best video game deals across digital storefronts, track active game giveaways, visualize historical price trends, check PC hardware requirements, and manage a personal wishlist with real-time crack status tracking.

🌐 **Live Website:** [https://gamedealfinder-ij96.onrender.com/](https://gamedealfinder-ij96.onrender.com/)

---

## 🛠️ Technical Stack

- **Backend Framework:** PHP 8.2+ / Laravel 12
- **Frontend Framework:** Inertia.js + React 18
- **Styling:** Tailwind CSS (Modern dark mode theme)
- **Authentication:** Laravel Breeze (Session-based auth)
- **Database:** MongoDB (`mongodb/laravel-mongodb`, e.g., MongoDB Atlas)
- **Data Visualization:** Recharts (Price snapshot & store market comparison)
- **Localization:** `react-i18next` (English & Spanish multi-language support)
- **Build Tool:** Vite

---

## 🌐 External APIs Integrated

1. **CheapShark API:** Powers game deal searches, storefront listings, and pricing comparisons across Steam, GOG, Epic Games, Humble Store, and more.
2. **GamerPower API:** Drives the *Freebie Central* page with real-time game giveaways and free-to-keep titles.
3. **RAWG API:** Provides game details, background artwork, and PC hardware system requirements.
4. **CrackWatcher API:** Tracks crack status (*Cracked / Uncracked / Unreleased*) for wishlisted games in user profiles.

---

## ✨ Key Features

### 1. Welcome Landing & Guest or Account Entry
- Dedicated landing page (`/`) explaining storefront comparison, giveaways, specs, and wishlist tracking.
- Enter directly as a **guest** (`/deals`, `/freebies`) with no account required, or **sign in / register** to sync wishlisted games, preferences, and reviews.

### 2. Advanced Discovery & Filtering
- Search games by title or discover trending deals.
- Filter deals by **Max Price**, **Min. Metacritic Score**, and **On Sale Only**.
- Multiple sorting options: *Deal Rating, Title, Savings, Price, Metacritic, and Reviews*.

### 3. "Freebie" Central
- Real-time tracker for live giveaways across Epic Games, Steam, GOG, Indiegala, and more.
- Direct links to claim free games before promotions expire.

### 4. Price Analytics & Visualization
- **Recharts Integration:** Interactive price comparison chart comparing current store deals against historical all-time low prices.
- Visual savings percentages and best-recorded price badges.

### 5. User Personalization & Localization
- **Multi-Language Support:** Instant switching between **English (EN)** and **Spanish (ES)**.
- **User Preferences:** Save language and currency preferences to your user profile.

### 6. "Can I Run It?" System Requirements
- Hardware requirements (Minimum & Recommended specs) fetched from RAWG.
- Direct quick-link to hardware verification.

### 7. My Wishlist (Saved Games) & Crack Tracker
- Authenticated users can save games to their personal wishlist.
- Automated crack status tracking for saved titles (*Cracked*, *Uncracked*, *Unreleased*).

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your system:
- **PHP** >= 8.2 (with the `mongodb` extension enabled)
- **Composer** >= 2.0
- **Node.js** >= 18.0 & **npm**
- **MongoDB** (local instance or a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

---

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/JrUchsas/GameDealFinder.git
   cd GameDealFinder
   ```

2. **Install PHP dependencies:**
   ```bash
   composer install
   ```

3. **Install JavaScript dependencies:**
   ```bash
   npm install
   ```

4. **Environment Configuration:**
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your MongoDB connection and RAWG API Key:
   ```env
   DB_CONNECTION=mongodb
   DB_URI=mongodb://localhost:27017
   DB_DATABASE=GameDealFinder
   RAWG_API_KEY=your_rawg_api_key_here
   ```

5. **Generate Application Key:**
   ```bash
   php artisan key:generate
   ```

6. **Build Frontend Assets (optional for dev, required for production):**
   ```bash
   npm run build
   ```

---

## 💻 Running the Application

Launch both the Laravel backend server and Vite dev server concurrently with a single command:

```bash
composer run dev
```

Then visit **http://127.0.0.1:8000** in your browser.

*(Alternatively, run `php artisan serve` and `npm run dev` in separate terminal windows).*

---

## ☁️ Deploying to Render (Docker + MongoDB Atlas)

This repository includes a production `Dockerfile`, `docker/entrypoint.sh`, and `render.yaml` Blueprint configured for Render.

### 1. Set Up MongoDB Atlas
1. Create or open your cluster in [MongoDB Atlas](https://cloud.mongodb.com/).
2. Under **Security → Network Access**, allow `0.0.0.0/0` so Render's dynamic outbound IPs can connect.
3. Copy your `mongodb+srv://...` connection string.

### 2. Deploy via Render Blueprint
1. Push your repository to GitHub and open [dashboard.render.com](https://dashboard.render.com/).
2. Click **New + → Blueprint** and select this repository (`render.yaml` configures Docker runtime, `/up` health check, `cookie` sessions, and `stderr` logging).
3. Provide the required environment variables when prompted:
   - `APP_KEY`: Output of `php artisan key:generate --show` (`base64:...`)
   - `APP_URL`: Your Render URL (e.g. `https://gamedealfinder-ij96.onrender.com`)
   - `DB_URI`: Your MongoDB Atlas `mongodb+srv://...` connection string
   - `RAWG_API_KEY`: Your RAWG API key from [rawg.io/apidocs](https://rawg.io/apidocs)
4. Click **Apply** to build and launch the service.

---

## 📁 Project Structure

```
├── app/
│   ├── Http/Controllers/
│   │   ├── GameController.php       # CheapShark, GamerPower, RAWG, CrackWatcher proxies & page renders
│   │   ├── WishlistController.php   # Wishlist & preferences management
│   │   ├── CommentController.php    # Game comments & ratings
│   │   └── ProfileController.php    # User account settings
│   └── Models/
│       ├── User.php                 # MongoDB User model with preferences
│       ├── SavedGame.php            # MongoDB Wishlisted games model
│       └── Comment.php              # MongoDB Game reviews model
├── docker/
│   └── entrypoint.sh                # Render/Apache container startup script
├── resources/js/
│   ├── Components/
│   │   ├── Navbar.jsx               # Shared top navigation bar
│   │   ├── Footer.jsx               # Shared footer
│   │   ├── DealDetails.jsx          # Detailed game view & store comparison
│   │   ├── PriceHistory.jsx         # Recharts price snapshot visualization
│   │   ├── SystemRequirements.jsx   # PC spec details
│   │   ├── FilterSidebar.jsx        # Discovery filters sidebar
│   │   ├── GameList.jsx             # Deals grid layout
│   │   └── SearchBar.jsx            # Game search bar
│   ├── Pages/
│   │   ├── Welcome.jsx              # Product landing page (guest & account entry)
│   │   ├── Home.jsx                 # Main deals & discovery page (/deals)
│   │   ├── Freebies.jsx             # Live giveaways page (/freebies)
│   │   └── Profile.jsx              # Wishlist & user settings dashboard (/profile)
│   ├── i18n.js                      # English / Spanish translation setup
│   └── app.jsx                      # Inertia application bootstrap
├── routes/
│   └── web.php                      # Application routes & API proxy endpoints
├── Dockerfile                       # Multi-stage Vite + PHP 8.3/MongoDB image
└── render.yaml                      # Render Blueprint deployment config
```

---

## 🛣️ API & Route Reference

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/` | Welcome landing page (guest & account entry) | No |
| `GET` | `/deals` | Deals search & store comparison page | No |
| `GET` | `/freebies` | Freebies page | No |
| `GET` | `/profile` | User Wishlist & Settings page | Yes |
| `GET` | `/up` | Health check endpoint | No |
| `GET` | `/api/comments/{gameTitle}` | Fetch game reviews & rating | No |
| `POST` | `/api/comments` | Submit a game review | Yes |
| `GET` | `/api/stores` | Fetch digital storefront details | No |
| `GET` | `/api/deals` | Fetch game deals with filters | No |
| `GET` | `/api/games/search` | Search games by title | No |
| `GET` | `/api/freebies` | Fetch live giveaways | No |
| `GET` | `/api/games/details/{title}` | Fetch RAWG game specs | No |
| `GET` | `/api/user/crack-status/{title}` | Fetch CrackWatcher status | No |
| `GET` | `/api/user/saved-games` | Get wishlisted games | Yes |
| `POST` | `/api/user/saved-games` | Save game to wishlist | Yes |
| `DELETE` | `/api/user/saved-games/{gameId}` | Remove game from wishlist | Yes |
| `GET` | `/api/user/preferences` | Get language & currency settings | Yes |
| `PUT` | `/api/user/preferences` | Update user preferences | Yes |

---

## 📜 License

This project is open-sourced under the [MIT License](LICENSE).
