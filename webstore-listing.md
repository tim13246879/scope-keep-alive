# Chrome Web Store Listing: Unofficial SCOPE Keep Alive

## Store listing

Name:
Unofficial SCOPE Keep Alive

Summary:
Automatically handles SCOPE session timeout prompts while an open SCOPE tab is logged in.

Description:
Unofficial SCOPE Keep Alive helps keep an already-open SCOPE session active in Chrome. It watches SCOPE tabs for the official session timeout prompt and clicks the official "Keep Me Logged In" button when it appears. It also performs a lightweight periodic refresh while at least one logged-in SCOPE account page is open.

This extension only runs on https://scope.sciencecoop.ubc.ca/*. It does not collect, store, sell, or transmit personal data to the developer.

This extension is not affiliated with, endorsed by, or produced by UBC or SCOPE.

Category:
Productivity

Language:
English

Visibility:
Unlisted is recommended unless you have permission to use the SCOPE/UBC marks publicly.

## Privacy tab

Single purpose:
Keep an already-open SCOPE session active by handling the official session warning and refreshing the session while a logged-in SCOPE tab is open.

Permissions justification:

alarms:
Runs a lightweight scheduled check every 20 minutes while Chrome is open, so the extension can refresh the SCOPE session without relying on throttled page timers.

scripting:
Runs the refresh helper in an existing SCOPE tab so the request uses the user's normal same-origin logged-in page context.

Host permission, https://scope.sciencecoop.ubc.ca/*:
Limits the extension to SCOPE pages, where it detects the official timeout modal and performs the session refresh.

Remote code:
No. All executable code is packaged with the extension.

Data collection:
This extension does not collect user data.

Limited use certification:
The extension does not transfer user data to the developer or to third parties. It only interacts with the SCOPE page in the user's browser to provide its stated purpose.

## Test instructions

1. Install the extension in Chrome.
2. Sign in to SCOPE and open an account page under https://scope.sciencecoop.ubc.ca/myAccount.
3. Wait for the official "Keep Me Logged In" prompt or shorten the site timer in a reviewer-controlled test environment.
4. Confirm that the extension clicks the official button and the session remains active.
5. Confirm that the extension is inactive on non-SCOPE pages.

