import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width': 1280, 'height': 800})
        page = await context.new_page()

        print("Navigating to /chat...")
        # We go to /chat, which might redirect to /login
        await page.goto("http://localhost:3000/chat")
        await asyncio.sleep(3) # Wait for things to settle

        async def clear_overlays():
            print("  Scanning for overlays...")
            # 1. Disclaimer
            # It usually has a checkbox and a button "Devam Et"
            if await page.is_visible("text=Sorumluluk Reddi Beyanı"):
                print("  -> Found Disclaimer.")
                try:
                    await page.click("input[type='checkbox']", timeout=2000)
                    await page.click("button:has-text('Devam Et')", timeout=2000)
                    print("  -> Disclaimer handled.")
                except Exception as e: print(f"     Disclaimer error: {e}")
                await asyncio.sleep(0.5)

            # 2. Age Gate
            if await page.is_visible("text=Yaş Doğrulaması"):
                print("  -> Found Age Gate.")
                try:
                    selects = page.locator("select")
                    if await selects.count() >= 3:
                        await selects.nth(0).select_option(index=1)
                        await selects.nth(1).select_option(index=1)
                        await selects.nth(2).select_option(value="2000")
                    await page.click("button:has-text('Doğrula')", timeout=2000)
                    print("  -> Age Gate handled.")
                except Exception as e: print(f"     Age Gate error: {e}")
                await asyncio.sleep(0.5)

            # 3. Cookie Consent
            if await page.is_visible("text=Çerez Kullanımı"):
                print("  -> Found Cookies.")
                try:
                    await page.click("button:has-text('Kabul Et')", timeout=2000)
                    print("  -> Cookies accepted.")
                except: pass

            # 4. Onboarding (Welcome)
            # Look for "Atla" button inside a dialog/card
            if await page.is_visible("button:has-text('Atla')"):
                 print("  -> Found Onboarding 'Atla' button.")
                 try:
                    await page.click("button:has-text('Atla')", timeout=2000)
                    print("  -> Onboarding skipped.")
                 except: pass

        # Loop to clear overlays until none are blocking
        # We try this before login, and after login.
        print("Clearing initial overlays...")
        for _ in range(3):
            await clear_overlays()
            await asyncio.sleep(1)

        # Check if we need to login
        if "/login" in page.url:
            print("On Login Page. Attempting login...")
            try:
                await page.fill("input[type='text']", "bolt")
                await page.fill("input[type='password']", "password")

                # Check overlays one more time before clicking submit
                await clear_overlays()

                await page.click("button:has-text('Giriş Yap')", timeout=5000)
                print("Login submitted. Waiting for navigation...")
                await page.wait_for_url("**/chat", timeout=5000)
                print("Navigated to /chat")
            except Exception as e:
                print(f"Login sequence failed: {e}")
                # If we failed, maybe we are already logged in or stuck?

        # Now we should be on /chat
        print(f"Current Page: {page.url}")

        # Clear overlays again (Onboarding might appear now)
        print("Clearing post-login overlays...")
        for _ in range(3):
            await clear_overlays()
            await asyncio.sleep(1)

        # Verify Chat
        print("Verifying Chat...")
        try:
            textarea = page.locator("textarea")
            await textarea.wait_for(state="visible", timeout=10000)
            print("Chat textarea is visible.")

            await textarea.fill("Hello **World**")
            await page.screenshot(path="verification_success.png")
            print("SUCCESS: Screenshot saved.")
        except Exception as e:
            print(f"FAILED to find chat: {e}")
            await page.screenshot(path="verification_failed.png")

        await browser.close()

asyncio.run(run())
