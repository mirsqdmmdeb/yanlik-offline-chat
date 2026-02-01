import asyncio
import os
from playwright.async_api import async_playwright

async def run():
    print(f"Working Directory: {os.getcwd()}")
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width': 1280, 'height': 800})
        page = await context.new_page()

        print("Navigating to /chat...")
        await page.goto("http://localhost:3000/chat")
        await asyncio.sleep(3)

        async def handle_overlays():
            print("  [Overlay Handler] Scanning...")

            # Priority 1: Onboarding (Likely on top)
            if await page.is_visible("button:has-text('Atla')"):
                print("  -> Found Onboarding 'Atla'. Clicking...")
                try:
                    await page.click("button:has-text('Atla')", timeout=1000)
                    print("  -> Clicked 'Atla'.")
                    return True # Action taken
                except Exception as e: print(f"     Failed 'Atla': {e}")

            # Priority 2: Age Gate
            if await page.is_visible("button:has-text('Doğrula')"):
                print("  -> Found Age Gate 'Doğrula'.")
                try:
                    # Select dates if needed (only if value is default)
                    # We blindly select to be safe
                    selects = page.locator("select")
                    if await selects.count() >= 3:
                        # Only select if not already handled/hidden by another modal
                        # But we can try forcing or just setting values
                        await selects.nth(0).select_option(index=1)
                        await selects.nth(1).select_option(index=1)
                        await selects.nth(2).select_option(value="2000")

                    await page.click("button:has-text('Doğrula')", timeout=1000)
                    print("  -> Clicked 'Doğrula'.")
                    return True
                except Exception as e: print(f"     Failed 'Doğrula': {e}")

            # Priority 3: Disclaimer
            if await page.is_visible("button:has-text('Devam Et')"):
                print("  -> Found Disclaimer 'Devam Et'.")
                try:
                    # Checkbox
                    await page.click("input[type='checkbox']", timeout=1000)
                    await page.click("button:has-text('Devam Et')", timeout=1000)
                    print("  -> Clicked 'Devam Et'.")
                    return True
                except Exception as e: print(f"     Failed 'Devam Et': {e}")

            # Priority 4: Cookies
            if await page.is_visible("button:has-text('Kabul Et')"):
                print("  -> Found Cookie 'Kabul Et'.")
                try:
                    await page.click("button:has-text('Kabul Et')", timeout=1000)
                    print("  -> Clicked 'Kabul Et'.")
                    return True
                except Exception as e: print(f"     Failed 'Kabul Et': {e}")

            return False # No action taken

        # Loop to clear overlays
        print("Clearing overlays loop...")
        for i in range(10): # Try multiple times
            action_taken = await handle_overlays()
            if action_taken:
                await asyncio.sleep(1) # Wait for animation/unmount
            else:
                # If no overlays found, maybe we are done?
                # Or maybe we are stuck on login?
                pass
            await asyncio.sleep(0.5)

        # Login Logic
        if "/login" in page.url:
            print("On Login Page.")
            try:
                # Fill form
                if await page.is_visible("input[type='text']"):
                    await page.fill("input[type='text']", "bolt")
                    await page.fill("input[type='password']", "password")
                    # Try to click login. If intercepted, run overlay handler again.
                    try:
                        await page.click("button:has-text('Giriş Yap')", timeout=2000)
                        print("Login clicked.")
                    except:
                        print("Login click failed/intercepted. Checking overlays again...")
                        await handle_overlays()
                        await page.click("button:has-text('Giriş Yap')", timeout=2000)

                    await page.wait_for_url("**/chat", timeout=5000)
                    print("Navigated to /chat")
            except Exception as e:
                print(f"Login failed: {e}")

        # Final Overlay Check on Chat
        print("Checking overlays on Chat...")
        for i in range(5):
            await handle_overlays()
            await asyncio.sleep(0.5)

        # Verify
        print("Verifying Chat...")
        try:
            textarea = page.locator("textarea")
            await textarea.wait_for(state="visible", timeout=5000)
            print("Chat textarea visible.")

            await textarea.fill("Hello **World**")
            await textarea.press("Enter")

            # Wait for message to appear
            await page.wait_for_selector("text=World", timeout=3000)

            await page.screenshot(path="verification_success.png")
            print("SUCCESS: verification_success.png saved.")
        except Exception as e:
            print(f"FAILED: {e}")
            await page.screenshot(path="verification_failed.png")
            print("FAILED: verification_failed.png saved.")

        await browser.close()

asyncio.run(run())
