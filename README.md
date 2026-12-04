# PK Hosting and Travel.pk - One App (v2)

One app for two TechAbout services: PK Hosting and Travel.pk. Version 2, December 2026.

Live: https://pakmultilinks-dot.github.io/pkhosting-travel-app-v2/

Version 1: https://pakmultilinks-dot.github.io/pkhosting-travel-app/

## What version 2 adds over version 1

Version 1 had shared hosting (3 plans), domain prices for 5 extensions, a flight search with 3 stored fares, 8 destinations, 12 packages, visa guidance and FAQs.

Version 2 adds:

- **Every hosting product**: WordPress hosting (3 plans), Reseller hosting (3 plans), Cloud VPS Europe (6 plans), Premium VPS Virginia (4 plans), Dedicated servers (3 tiers), website retainers (3 tiers). All prices checked live on pkhosting.com on 4 Dec 2026.
- **Domain prices for 39 extensions**, with the renewal price shown next to every registration price, plus a filter (all, .pk family, under Rs 5,000) and a text filter.
- **Cost calculators**: a plan calculator (pick a plan and 1 or 3 years, see the first payment, the renewal and the total) and a domain calculator (pick an extension and a term, see the full cost including renewals).
- **3-year totals on every plan card**, computed from the real first-year and renewal prices.
- **A price truth notice**: our A-Z check on 2 Dec 2026 found checkout totals the renewal price, not the advertised first-year price. The app says this plainly and tells the user to check the total before paying.
- **Side-by-side comparison** of the three shared plans.
- **Real hosting FAQs** from pkhosting.com/faq, and real VPS add-on prices (Windows and backup per plan, plus shared extras).
- **Travel updates**: a booking status update (Travel.pk homepage now describes a working checkout and My Trips, checked 4 Dec 2026, changed from November 2026), a trip planning checklist (saved in the browser), the 10 airlines Travel.pk compares, and photos on all destination cards.
- **Dark mode toggle**, saved in the browser, following the system preference by default.
- **Sub-tabs** inside Hosting so the much larger catalogue stays easy to browse.

## Honesty rules in this app

- No invented prices, testimonials, reviews, booking confirmations or payment flows.
- All prices were checked live on pkhosting.com/pricing/ and pkhosting.com/faq/ on 4 Dec 2026.
- Flight fares are the stored fares checked in November 2026, clearly labelled as out of date. No fare is guessed for a route or date without a stored fare.
- The checkout warning is from a real A-Z audit on 2 Dec 2026: checkout asked for the renewal price (Personal 1 year: advertised Rs 4,490, checkout asked Rs 6,990).
- The Travel.pk booking status note is from the live homepage on 4 Dec 2026. No test booking was placed, so the app still routes bookings through the team.
- "Order Now" opens an information panel with the real checkout steps. No payment is taken here.
- "Book with the team" opens an information panel with the Travel.pk team's phone, email and hours. No booking is made here.
- Domain search shows prices only. Availability is checked live on pkhosting.com.
- The 39 domain extensions are the ones with prices fully visible on the pricing page on 4 Dec 2026. The page lists 40, the 40th was cut off in the read, so it is not included rather than guessed.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/

## Test

`test-app.py` drives the app with Playwright and clicks every tab, button, form and toggle (desktop and mobile viewports). Run it with:

```sh
python3 test-app.py
```

## Files

- `index.html` - the whole app markup
- `styles.css` - all styling, light and dark themes
- `app.js` - navigation, sub-tabs, theme, domain data, calculators, flight search, checklist, modals
- `test-app.py` - interaction tests
