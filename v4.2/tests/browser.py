"""Use the runner's installed Chrome with real image decoding and animation timing."""
import shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    chrome = pw.chromium.launch(executable_path=shutil.which("google-chrome"))
    for mode in ("no-preference", "reduce"):
        page = chrome.new_page(reduced_motion=mode, viewport={"width":1440,"height":920})
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status>=400 else None)
        page.on("dialog", lambda dialog: (errors.append(dialog.message), dialog.dismiss()))
        page.goto("http://127.0.0.1:8765/v4.2/tests/browser.html")
        page.locator("body[data-test]").wait_for(timeout=45000)
        print(mode, page.locator("#result").inner_text(), errors, flush=True)
        assert page.locator("body").get_attribute("data-test")=="passed" and not errors
        page.close()
    chrome.close()
