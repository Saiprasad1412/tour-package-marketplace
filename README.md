# Tour Package Marketplace

Independent of WanderLust. First milestone: a responsive page scaffold with two fictional Hyderabad–Kerala packages.

## Run
Open `index.html`, or run `python -m http.server 8000` from this folder and visit http://localhost:8000.

## Routes
Home → Packages → Package details → Customize → Demo checkout. Login and Reviews are separate screens. Only the demo package choice carries to checkout; no other choices are saved. No credentials are collected and no bookings, payments, or requests are sent.

## Next steps
1. Add a package and quoted-price data model, with separate pickup and originating city.
2. Add authentication and a test database.
3. Add persisted selections, quote recalculation, bookings, and reviews.
4. Evaluate payment providers separately; test before enabling any payments.
