import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        # Use a larger viewport to ensure elements are visible
        context = await browser.new_context(viewport={'width': 1280, 'height': 800})
        page = await context.new_page()

        print("Navigating to /chat...")
        await page.goto("http://localhost:3000/chat")

        # Allow time for initial load and potential redirect
        await asyncio.sleep(2)

        # Check if we are redirected to Login
        if "/login" in page.url:
            print("Redirected to Login. Attempting login...")
            try:
                # Login Form
                await page.fill("input[type='text']", "bolt_user")
                await page.fill("input[type='password']", "bolt_password")

                # Find submit button
                submit_btn = page.locator("button[type='submit']")
                if await submit_btn.count() > 0:
                    await submit_btn.click()
                else:
                    await page.click("button:has-text('Giriş Yap')")

                print("Login submitted.")
                await page.wait_for_url("**/chat", timeout=5000)
                print("Successfully navigated to /chat")
            except Exception as e:
                print(f"Login failed: {e}")

        # Function to handle overlays
        async def handle_overlays():
            print("Checking for overlays...")

            # 1. Cookie Consent
            try:
                if await page.is_visible("text=Çerez Kullanımı"):
                    await page.click("button:has-text('Kabul Et')")
                    print("Cookies accepted.")
                    await asyncio.sleep(0.5)
            except Exception as e: print(f"Cookie check error: {e}")

            # 2. Disclaimer
            try:
                if await page.is_visible("text=Sorumluluk Reddi Beyanı"):
                    await page.click("input[type='checkbox']")
                    await page.click("button:has-text('Devam Et')")
                    print("Disclaimer accepted.")
                    await asyncio.sleep(0.5)
            except Exception as e: print(f"Disclaimer check error: {e}")

            # 3. Age Gate
            try:
                if await page.is_visible("text=Yaş Doğrulaması"):
                    # Handle selects
                    selects = page.locator("select")
                    count = await selects.count()
                    if count >= 3:
                        await selects.nth(0).select_option(index=1) # Day
                        await selects.nth(1).select_option(index=1) # Month
                        await selects.nth(2).select_option(value="2000") # Year
                        await page.click("button:has-text('Doğrula')")
                        print("Age verified.")
                        await asyncio.sleep(0.5)
            except Exception as e: print(f"Age gate check error: {e}")

            # 4. Onboarding Tour
            try:
                # Look for typical tour text or buttons
                if await page.is_visible("text=Yanlık'a Hoş Geldiniz!") or await page.is_visible("text=Yeni Nesil Yapay Zeka"):
                     if await page.is_visible("button:has-text('Atla')"):
                        await page.click("button:has-text('Atla')")
                        print("Onboarding skipped via 'Atla'.")
                     elif await page.is_visible("button:has-text('Skip')"):
                        await page.click("button:has-text('Skip')")
                        print("Onboarding skipped via 'Skip'.")
            except Exception as e: print(f"Onboarding check error: {e}")

        # Run overlay handler multiple times as they might appear sequentially
        for i in range(3):
            await handle_overlays()
            await asyncio.sleep(1)

        # Final check for Chat Interface
        print("Verifying Chat Interface...")
        try:
            # Look for the textarea input
            textarea = page.locator("textarea")
            await textarea.wait_for(state="visible", timeout=10000)
            print("Chat textarea found!")

            # Send a test message
            await textarea.fill("Testing **Markdown** Optimization")
            await textarea.press("Enter")

            # Wait for response/render
            # Since it's offline/demo, it might just echo or show a user message bubble
            await page.wait_for_selector("text=Testing", timeout=5000)

            await page.screenshot(path="verification_success.png")
            print("SUCCESS: Chat functional and verified.")

        except Exception as e:
            print(f"FAILED to find chat interface: {e}")
            print(f"Current URL: {page.url}")
            await page.screenshot(path="verification_failed.png")

        await browser.close()

asyncio.run(run())
