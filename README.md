# Unofficial SCOPE Keep Alive

This unofficial Chrome extension keeps your shared SCOPE session alive while at
least one logged-in SCOPE page is open. It also automatically clicks SCOPE's
official **Keep Me Logged In** button whenever a tab shows the warning.

This extension is not affiliated with, endorsed by, or produced by UBC or SCOPE.

## Install

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked**.
4. Select the `scope-keep-alive` folder.
5. Reload any open SCOPE tabs.

The extension only runs on `https://scope.sciencecoop.ubc.ca/*`.

After updating the extension files, click the extension's reload button on
`chrome://extensions`.

## How it works

SCOPE's page code shows its warning after 1,739 seconds (28 minutes 59 seconds).
The warning gives you 60 seconds to click **Keep Me Logged In**. That button calls
SCOPE's `/keepAlive.htm` endpoint and restarts that page's timer.

### Shared login, separate tab timers

SCOPE has two related but separate pieces of state:

- The server login session is shared by every SCOPE tab in the same Chrome
  profile.
- Each loaded SCOPE page has its own JavaScript warning timer, starting when
  that page loads.

For example, if Tab B opens ten minutes after Tab A, Tab B's warning normally
appears ten minutes later than Tab A's warning.

If a tab's warning is ignored, that tab eventually requests `/logout.htm`. This
destroys the shared server session and logs out every SCOPE tab. Other tabs may
continue looking logged in until their next request or click discovers that the
shared session is gone.

Calling `/keepAlive.htm` refreshes the shared server session for every tab, but
it does not reset the separate local warning timers in the other tabs.

Mouse movement and ordinary page clicks do not reset the local warning timer.

## Extension design

### Popup handling: required

`content.js` runs in every SCOPE tab. It watches for the official warning modal
and clicks its official **Keep Me Logged In** button.

This is required even when the shared server session was recently refreshed.
Otherwise, an older tab can reach its local deadline and explicitly log out the
shared session.

Popup detection uses three layers:

1. A `MutationObserver` reacts immediately when SCOPE makes the modal visible.
2. A lightweight check runs every 15 seconds as a fallback if the observer
   misses a relevant page change.
3. One check runs when the content script first loads, in case the popup is
   already visible.

The 15-second fallback only examines the warning modal and button. It does not
contact the server unless a visible button is clicked.

### Proactive refresh: defense in depth

`background.js` uses a Chrome alarm to call `/keepAlive.htm` every 20 minutes
while at least one logged-in `/myAccount` SCOPE page is open.

Successful popup clicks already refresh the shared session, so this proactive
request is not strictly necessary when every popup is handled successfully. It
is retained as protection against delayed or missed popup handling, unexpected
server timeout behavior, or a page that fails to show its warning.

The proactive refresh cannot replace popup handling because it does not reset
the other tabs' local warning timers. It stops making requests when no logged-in
SCOPE page is open.

## Chrome throttling

Chrome reduces work performed by hidden tabs to save CPU and battery. It may
delay page timers and the 15-second fallback check, or freeze/discard a tab
under memory pressure.

- The `MutationObserver` responds when the page actually displays its popup.
- The Chrome background alarm is more dependable than timers inside hidden
  webpages and keeps the shared server session refreshed.
- If Chrome completely freezes a tab, both SCOPE's local logout timer and the
  tab's extension script are paused until the tab resumes.

## Performance

The extension's impact should be negligible:

- The observer is idle until the page changes.
- The 15-second fallback performs a few small DOM visibility checks per tab.
- The background sends one small request every 20 minutes, regardless of how
  many SCOPE tabs are open.

## Limitations

Chrome must be running, the computer must be awake, and the network must be
available. SCOPE may still enforce an absolute maximum session duration.
