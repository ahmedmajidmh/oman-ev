from pathlib import Path
from playwright.sync_api import sync_playwright
from shutil import which

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto(Path(__file__).with_name("index.html").resolve().as_uri())
    inputs = page.locator("input")
    result = page.locator("#result")
    for width in [390, 1100]:
        page.set_viewport_size(dict(width=width, height=850))
        for language in ["en", "ar"]:
            assert page.locator("html").get_attribute("lang") == language
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            assert all(n in result.inner_text() for n in ["0.467","14.000","33.33","4.76"])
            page.locator("#lang").click()
    for i, value in [(0,""),(1,"0"),(3,"20"),(4,"-1"),(5,"100"),(6,"2.5")]:
        old = inputs.nth(i).input_value()
        inputs.nth(i).fill(value)
        assert not result.inner_text()
        inputs.nth(i).fill(old)
    inputs.nth(5).fill("0")
    inputs.nth(7).fill("0.5")
    assert "0.920" in result.inner_text() and "27.600" in result.inner_text()
    browser.close()
