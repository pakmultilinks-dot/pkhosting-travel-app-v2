"""Interaction tests for the PK Hosting and Travel.pk app v2.

Drives the app with Playwright: loads every view and sub-tab, runs the
domain search, both calculators, the flight search, the trip checklist,
the theme toggle and both modals, and takes screenshots. Fails on any
JavaScript console error or any failed check.

Run from the app directory with a local server on port 8000, or pass a
URL as the first argument:
    python3 -m http.server 8000
    python3 test-app.py [url]
"""
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000/"
CHECKS = []


def check(name, ok, detail=""):
    CHECKS.append((name, ok, detail))
    print(("PASS " if ok else "FAIL ") + name + ((" - " + detail) if detail else ""))


def main():
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        # Resource load failures (e.g. Unsplash images blocked by the sandbox
        # proxy) are network issues, not JS errors; the app removes failed
        # images via onerror. Only real JS errors fail the run.
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" and "Failed to load resource" not in m.text else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(BASE, wait_until="networkidle")
        page.wait_for_timeout(500)

        check("page loads", "PK Hosting" in page.title())
        check("home view active", page.locator("#view-home.active").count() == 1)
        check("3-year total on Personal card", "18,470" in page.locator("#subtab-shared .plan-total").first.inner_text())
        check("3-year total on Business card", "51,970" in page.locator("#subtab-shared .plan-total").nth(1).inner_text())
        check("3-year total on Professional card", "103,970" in page.locator("#subtab-shared .plan-total").nth(2).inner_text())
        page.screenshot(path="shot-home-desktop.png")

        # Hosting view and every sub-tab
        page.click('.navbtn[data-nav="hosting"]')
        check("hosting view active", page.locator("#view-hosting.active").count() == 1)
        for tab in ["wordpress", "reseller", "vps", "dedicated", "retainers", "domains", "calculator"]:
            page.click('[data-subtab="%s"]' % tab)
            check("sub-tab %s opens" % tab, page.locator("#subtab-%s.active" % tab).count() == 1)
        page.click('[data-subtab="shared"]')
        check("shared sub-tab back", page.locator("#subtab-shared.active").count() == 1)

        # Plan toggle
        page.click("#toggle-renew")
        check("renewal toggle shows 6,990", "Rs 6,990" in page.locator("#subtab-shared .plan-now").first.inner_text())
        page.click("#toggle-first")
        check("first-year toggle shows 4,490", "Rs 4,490" in page.locator("#subtab-shared .plan-now").first.inner_text())
        page.screenshot(path="shot-hosting-desktop.png")

        # Domain search + table
        page.click('[data-subtab="domains"]')
        check("domain table has 39 rows", page.locator("#domain-table-body tr").count() == 39)
        page.fill("#domain-name", "mybusiness")
        page.select_option("#domain-ext", ".com")
        page.click("#domain-form button[type='submit']")
        check("domain search result shows price", "Rs 3,299" in page.locator("#domain-result").inner_text())
        page.fill("#domain-search-box", ".shop")
        check("domain filter .shop gives 1 row", page.locator("#domain-table-body tr").count() == 1)
        page.fill("#domain-search-box", "")
        page.select_option("#domain-filter", "pk")
        check("domain filter .pk family gives 8 rows", page.locator("#domain-table-body tr").count() == 8)
        page.select_option("#domain-filter", "all")
        page.screenshot(path="shot-domains-desktop.png")

        # Calculators
        page.click('[data-subtab="calculator"]')
        check("plan calculator default 3yr Personal", "18,470" in page.locator("#calc-result").inner_text())
        page.select_option("#calc-plan", "11990|19990|Business Hosting")
        check("plan calculator Business 3yr", "51,970" in page.locator("#calc-result").inner_text())
        page.select_option("#calc-term", "1")
        check("plan calculator Business 1yr", "11,990" in page.locator("#calc-result").inner_text())
        page.select_option("#domain-calc-ext", ".com")
        page.select_option("#domain-calc-term", "3")
        check("domain calculator .com 3yr", "10,823" in page.locator("#domain-calc-result").inner_text())
        page.select_option("#domain-calc-ext", ".pk")
        page.select_option("#domain-calc-term", "4")
        check("domain calculator .pk 4yr", "9,359" in page.locator("#domain-calc-result").inner_text())
        page.screenshot(path="shot-calculator-desktop.png")

        # Order modal
        page.click('[data-subtab="shared"]')
        page.click('[data-order="Personal Hosting"]')
        check("order modal opens", page.locator("#order-modal").is_visible())
        check("order modal warns about checkout", "renewal price" in page.locator("#order-modal").inner_text())
        page.keyboard.press("Escape")
        check("escape closes modal", page.locator("#order-modal").is_hidden())

        # Travel view
        page.click('.navbtn[data-nav="travel"]')
        check("travel view active", page.locator("#view-travel.active").count() == 1)
        check("booking status notice present", "My Trips" in page.locator(".travel-notice").inner_text())
        check("12 package cards", page.locator("#pkg-grid .pkg-card").count() == 12)
        page.screenshot(path="shot-travel-desktop.png")

        # Flight search: stored fare
        page.select_option("#flight-from", "LHE")
        page.select_option("#flight-to", "DXB")
        page.fill("#flight-date", "2026-12-10")
        page.click("#flight-form button[type='submit']")
        check("flight search shows stored fare", "Rs109,790" in page.locator("#flight-results").inner_text())
        page.click("[data-book]")
        check("booking modal opens", page.locator("#book-modal").is_visible())
        page.keyboard.press("Escape")

        # Flight search: no stored fare
        page.select_option("#flight-from", "KHI")
        page.select_option("#flight-to", "IST")
        page.fill("#flight-date", "2026-12-15")
        page.click("#flight-form button[type='submit']")
        check("flight search honest no-fare message", "No stored fare" in page.locator("#flight-results").inner_text())

        # Checklist
        page.click("#checklist .check-item input >> nth=0")
        page.click("#checklist .check-item input >> nth=1")
        check("checklist progress 2 of 8", "2 of 8 items done" in page.locator("#checklist-progress").inner_text())
        page.click("#checklist-reset")
        check("checklist reset 0 of 8", "0 of 8 items done" in page.locator("#checklist-progress").inner_text())

        # Dark mode
        page.click("#theme-toggle")
        check("dark mode on", page.evaluate("document.documentElement.getAttribute('data-theme')") == "dark")
        page.screenshot(path="shot-home-dark.png")
        page.click("#theme-toggle")
        check("dark mode off", page.evaluate("document.documentElement.getAttribute('data-theme')") == "light")

        # Mobile viewport
        mobile = browser.new_page(viewport={"width": 390, "height": 844})
        mobile.on("console", lambda m: errors.append("mobile: " + m.text) if m.type == "error" and "Failed to load resource" not in m.text else None)
        mobile.on("pageerror", lambda e: errors.append("mobile: " + str(e)))
        mobile.goto(BASE, wait_until="networkidle")
        mobile.wait_for_timeout(500)
        check("mobile loads", mobile.locator("#view-home.active").count() == 1)
        mobile.click('.navbtn[data-nav="hosting"]')
        check("mobile hosting view", mobile.locator("#view-hosting.active").count() == 1)
        mobile.screenshot(path="shot-home-mobile.png")
        mobile.close()

        browser.close()

    check("no JS console errors", len(errors) == 0, "; ".join(errors[:5]))
    failed = [c for c in CHECKS if not c[1]]
    print("\n%d checks, %d failed" % (len(CHECKS), len(failed)))
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
