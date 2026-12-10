<div align="center">

# Mirai Ordering System

**An online shop for Mirai Textile: yarn, fabric and ready-made clothing.**
Customers browse products, pay with a PromptPay QR code and upload their transfer slip.
The shop owner checks slips, updates orders and chats with customers from an admin page.

![The home page](docs/screenshots/home.png)

</div>

---

## Contents

- [What is Mirai Ordering System?](#what-is-mirai-ordering-system)
- [A tour of the pages](#a-tour-of-the-pages)
- [How an order moves](#how-an-order-moves)
- [Chat with the admin](#chat-with-the-admin)
- [Prices](#prices)
- [Two languages](#two-languages)
- [Run it on your computer](#run-it-on-your-computer)
- [Set up Supabase](#set-up-supabase)
- [Make an admin account](#make-an-admin-account)
- [Security](#security)
- [Project structure](#project-structure)
- [Tech stack](#tech-stack)

---

## What is Mirai Ordering System?

Mirai Textile makes and sells textile products with a focus on recycled and eco-friendly materials. This web app is its ordering system. It replaces ordering by phone or message with a simple flow: pick products, pay, upload the slip, and follow the order until it ships.

There are two kinds of users:

| | Customer | Admin |
|---|---|---|
| Signs in with | email and password | email and password (an account with the `admin` role) |
| Can | browse, add to cart, pay, see order history, chat with the admin | see every order, check slips, change order status, answer chats |
| Main pages | Home, Cart, History | Admin orders, Admin chat |

The products are grouped into three categories:

| Category | Examples |
|---|---|
| Yarn | Cotton yarn (OE, Ring Card, Ring Combed), Polyester yarn, Poly DTY, Recycled yarn (RPET), Functional yarn |
| Fabric | Woven fabric, knitted fabric (Single Jersey, Pique, Interlock, Drytech) |
| Clothing | T-shirts, Drylux polo shirts, DTY recycled clothing, shirting uniforms, custom printed (sublimation) shirts |

---

## A tour of the pages

### Home

![Home](docs/screenshots/home.png)

The home page is one long page with four parts:

- **About**: who Mirai Textile is and what it stands for (eco-friendly materials, quality fabric, reliable production, a wide product range).
- **Products**: all products, grouped by category. A **search box** filters products by name or description as you type. Click **More Information** on a product to open a pop-up, choose the exact item and quantity, then **Add to cart**.
- **FAQ**: answers about ordering, payment, delivery times, custom printed shirts and how to contact the shop.
- **Chat button**: a round button in the corner opens a chat with the admin (see [Chat with the admin](#chat-with-the-admin)).

![Products](docs/screenshots/products.png)

Searching for "recycled" shows only the products that match:

![Search](docs/screenshots/search.png)

The product pop-up, where you pick the exact item and quantity. The total price updates as you change the quantity:

![Product pop-up](docs/screenshots/product-popup.png)

![FAQ](docs/screenshots/faq.png)

The menu bar has links to each category, the cart, the order history, a language switch and the account menu (**Edit Profile**, **Log Out**). Admins also see a link to the admin page.

### Register and Log in

![Log in](docs/screenshots/login.png)

![Register](docs/screenshots/register.png)

- **Register** asks for full name, email, phone number, shipping address and a password (at least 6 characters, typed twice).
- **Log in** uses email and password. You must be logged in to add items to the cart or to chat.

### Edit Profile

![Edit Profile](docs/screenshots/edit-profile.png)

A pop-up where you change your name, phone number and shipping address. You can also set a new password here, or leave the field empty to keep the old one.

### Cart

![Cart](docs/screenshots/cart.png)

- Lists every item you added, with quantity and price, and a **Remove** button.
- **Shipping information**: use the name, phone and address from your profile, or type a different recipient and address for this order only.
- **Proceed to Checkout** opens the payment window:
  1. A **PromptPay QR code** with the total amount already filled in. Scan it with any Thai banking app.
  2. **Upload Payment Slip**: add a picture of the transfer receipt. You see a preview before you send it.
  3. **Confirm Payment** sends the slip and places the order.

![PromptPay payment](docs/screenshots/checkout-qr.png)

### History

![Order history](docs/screenshots/history.png)

All your past orders, newest first. Each order shows the product, quantity, shipping address, order ID, purchase date, a status badge and a link to the slip you uploaded.

### Admin: orders

Only accounts with the `admin` role can open this page.

- A table of every order from every customer, with the product, customer, shipping details and slip picture.
- **Filter** by status (All, Awaiting slip verification, Slip verified, Shipped). Each filter shows how many orders it has.
- **Search** by customer, product or address.
- Change an order's status from a drop-down. The change shows at once and is undone if the server refuses it.

### Admin: chat

- A list of conversations, one per customer, with the last message and a count of unread messages.
- Open a conversation to read and answer it. The list and the open chat refresh by themselves every few seconds.

---

## How an order moves

An order is a set of rows in the `cart` table. Each row moves through these statuses:

```
pending -> completed -> confirmed -> shipped
   |
   +-> canceled
```

| Status | Shown to the customer as | Who sets it |
|---|---|---|
| `pending` | (in the cart) | the customer adds an item |
| `canceled` | (removed from the cart) | the customer presses **Remove** |
| `completed` | Awaiting Slip Verification | the app, when the slip is uploaded |
| `confirmed` | Slip Verified (Preparing to Ship) | the admin, after checking the slip |
| `shipped` | Shipped Successfully | the admin, after sending the parcel |

When a customer confirms payment, the server:

1. checks that the user is logged in and the cart is not empty,
2. checks that the slip is a real image (JPEG, PNG, GIF or WebP, up to 10 MB),
3. takes the shipping details from the profile or from the form,
4. saves the slip in Supabase Storage,
5. marks every `pending` item of that user as `completed` and attaches the slip and shipping details.

---

## Chat with the admin

Customers can ask about products, orders or delivery without leaving the site.

![Chat window](docs/screenshots/chat.png)

Before you log in, the chat window asks you to log in first:

![Chat window before log in](docs/screenshots/chat-logged-out.png)

- The chat window **checks for new messages every 3 seconds** while it is open, and every 15 seconds while it is closed, so the unread badge stays up to date.
- Messages can be 1 to 2000 characters long.
- Messages are marked as read on each side, so both the customer and the admin see what is new.
- The chat button is hidden for admins and on admin pages. Admins use the admin chat page instead.

---

## Prices

Prices are **not stored in the code**. They come from a **Google Sheet** that the shop owner edits:

- Column A is the item name and column B is the price in THB.
- The server reads the sheet and keeps the result for **5 minutes**, so a price change shows up within 5 minutes without a new deploy.
- The product pages show these prices, and the cart API looks the price up again on the server when an item is added. The price sent by the browser is ignored (see [Security](#security)).

The item name in the sheet must match the item name in `components/Product.tsx` exactly. If it does not, the product shows no price and the cart refuses the item.

---

## Two languages

The whole site works in **Thai** and **English**, with Thai as the default.

![The home page in Thai](docs/screenshots/home-th.png)

- Every address starts with the language: `/th/...` or `/en/...`.
- The language switch in the menu changes it at any time.
- All text lives in `messages/th.json` and `messages/en.json`. To change a word on the site, change it in both files.

---

## Run it on your computer

You need **Node.js** (version 20 or newer) and a Supabase project (see the next section).

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**. It goes to `/th` by default.

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | builds the production version |
| `npm run start` | runs the built version |
| `npm run lint` | checks the code with ESLint |

`npm run dev` turns off Turbopack with `set NEXT_DISABLE_TURBOPACK=1`. This syntax works in the Windows command prompt. On macOS or Linux, run `NEXT_DISABLE_TURBOPACK=1 npx next dev` instead.

---

## Set up Supabase

Supabase is an online database service. This app uses it for accounts, cart and order data, chat messages and slip images.

### 1. Environment variables

Make a file called `.env.local` in the project folder:

```
AUTH_SECRET=a-long-random-string
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-public-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

- `AUTH_SECRET` signs and encrypts the login session. You can make one with `npx auth secret`.
- The **anon key** is public by design and is safe in the browser.
- The **service role key** can read and change every row. It is used **only on the server** (`app/lib/supabase-server.ts`). Never put it in a variable that starts with `NEXT_PUBLIC_`, never commit it, and never share it.

`.env.local` is in `.gitignore`, so it is not pushed to GitHub.

Note: `app/lib/supabase-server.ts` still has the project URL written in the code. If you use a different Supabase project, change it there too.

### 2. Tables

The app expects three tables. Turn on **Row Level Security** for all of them. The server uses the service role key and only ever touches the rows of the logged-in user, so no extra policies are needed for the browser.

| Table | Main columns |
|---|---|
| `users` | `id`, `name`, `email`, `phone`, `address`, `password` (bcrypt hash), `role` (`user` or `admin`) |
| `cart` | `id`, `user_email`, `item_name`, `price`, `quantity`, `image`, `status`, `slip_url`, `name`, `phone`, `shipping_address`, `created_at` |
| `chat_messages` | `id`, `user_email`, `sender` (`user` or `admin`), `body`, `read_by_user`, `read_by_admin`, `created_at` |

### 3. Storage

Make a storage bucket called **`slips`**. Uploaded payment slips are saved there as `<email>_<time>.<type>`.

---

## Make an admin account

1. Register a normal account on the site.
2. In the Supabase **Table Editor**, open the `users` table and set that user's `role` to `admin`.
3. Log out and log in again. The menu now shows the admin link.

The role is read when you log in and kept in the encrypted session, so step 3 is needed.

---

## Security

The app had a full security assessment in November 2026 (source code review plus manual testing with Burp Suite, gitleaks and npm audit). Nine issues were found and fixed:

| # | Issue | Severity | What was changed |
|---|---|---|---|
| 1 | Price tampering: the cart trusted the price sent by the browser, so an order could be placed for 1 THB | High | The server now looks up the real price from the Google Sheet and ignores the price from the browser |
| 2 | The 6-character password rule was only checked in the browser | Medium | The register and profile APIs now check password length on the server |
| 3 | An old, unused `/api/checkout` route had no login check | Medium | The route was deleted |
| 4 | `/api/chat?after=abc` caused a server error | Low | `after` must now be a whole number of 0 or more, otherwise the API returns 400 |
| 5 | Slip upload trusted the file type sent by the browser, so any file could be uploaded as an "image" | Medium | The server now reads the first bytes of the file and only accepts real JPEG, PNG, GIF or WebP files |
| 6 | No limit on login attempts | Medium | 5 failed attempts per email lock the account for 15 minutes |
| 7 | Missing security headers, and `X-Powered-By: Next.js` was shown | Low | Added `X-Frame-Options`, `X-Content-Type-Options` and `Referrer-Policy`, and removed `X-Powered-By` (see `next.config.ts`) |
| 8 | Known vulnerabilities in dependencies | Medium | `npm audit fix` fixed most of them. The rest (`next`, `postcss`, `sharp`) need a newer Next.js version |
| 9 | The Supabase anon key was written in the code | Low | Moved to `NEXT_PUBLIC_SUPABASE_ANON_KEY`. This key is public by design, and the service role key was never in git history |

These parts were tested and found to be safe:

- **Users only see their own data.** Cart, orders, chat and profile APIs take the user from the login session, never from the request, so one user cannot read or change another user's data.
- **Admin APIs check the role** from the encrypted session. A normal user gets `403 Forbidden`.
- **Row Level Security** is on for every table.
- **Passwords are hashed** with bcrypt.
- **No raw HTML is rendered**, so React's built-in escaping protects against cross-site scripting.
- **Quantities must be positive whole numbers.**

Known limits and next steps:

- The login limit is kept in server memory. It resets when the server restarts and is not shared between servers. For a setup with several servers, move it to a shared store such as Redis.
- Checking the first bytes of a file stops renamed files, but not a file that hides other content behind a real image header. Re-saving the image on the server would close this gap.
- Update Next.js to clear the remaining dependency warnings.

---

## Project structure

```
app/
  [locale]/               pages; every address starts with /th or /en
    page.tsx              home: about, products, FAQ
    login/, register/     sign-in and sign-up
    cart/                 cart, shipping details, PromptPay payment
    history/              the customer's past orders
    admin/                admin orders page
    admin/chat/           admin chat page
  api/
    auth/[...nextauth]/   login (Auth.js)
    auth/register/        create an account
    user/update/          edit profile and password
    prices/               prices from the Google Sheet
    cart/                 read, add and remove cart items
    payment/              upload the slip and place the order
    orders/               the customer's order history
    chat/                 customer chat
    admin/orders/         all orders and status changes (admin only)
    admin/chat/           all conversations and replies (admin only)
  context/CartContext.tsx cart state shared by all pages
  lib/
    prices.ts             reads prices from the Google Sheet
    promptpay.tsx         builds the PromptPay QR payload
    supabase.tsx          Supabase client with the public key
    supabase-server.ts    Supabase client with the service role key (server only)
docs/screenshots/         pictures used in this README
components/               menu bar, products, pop-ups, FAQ, chat widget, footer
messages/                 Thai and English text (th.json, en.json)
i18n/request.ts           loads the right language file
middleware.ts             adds /th or /en to every address
auth.tsx                  Auth.js setup, roles and login rate limit
next.config.ts            security headers
public/                   logo and product pictures
```

---

## Tech stack

| Part | Tool |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Login | Auth.js (next-auth v5), email and password, bcrypt |
| Database and file storage | Supabase |
| Prices | Google Sheets |
| Payment | PromptPay QR (`promptpay-qr`, `qrcode.react`) |
| Languages | next-intl (Thai and English) |
| Icons | react-icons |
