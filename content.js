(() => {
  "use strict";

  const MODAL_SELECTOR = "#keepMeLoggedInModal";
  const BUTTON_SELECTOR = ".kmliBtn";
  const FALLBACK_CHECK_INTERVAL_MS = 15_000;

  function isVisible(element) {
    if (!element || !element.isConnected) {
      return false;
    }

    const style = window.getComputedStyle(element);
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      !element.classList.contains("display--none")
    );
  }

  function clickKeepAliveIfNeeded() {
    const modal = document.querySelector(MODAL_SELECTOR);
    const button = modal?.querySelector(BUTTON_SELECTOR);

    if (!isVisible(modal) || !isVisible(button) || button.disabled) {
      return;
    }

    button.click();
    console.info("[SCOPE Keep Alive] Clicked Keep Me Logged In.");
  }

  const observer = new MutationObserver(clickKeepAliveIfNeeded);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "style"],
    childList: true,
    subtree: true
  });

  window.setInterval(clickKeepAliveIfNeeded, FALLBACK_CHECK_INTERVAL_MS);
  clickKeepAliveIfNeeded();
})();
