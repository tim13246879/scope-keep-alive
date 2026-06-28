"use strict";

const ALARM_NAME = "scope-session-keep-alive";
const KEEP_ALIVE_PERIOD_MINUTES = 20;
const LOGGED_IN_PAGE_PATTERN =
  "https://scope.sciencecoop.ubc.ca/myAccount*";

async function ensureAlarm() {
  const alarm = await chrome.alarms.get(ALARM_NAME);

  if (!alarm) {
    await chrome.alarms.create(ALARM_NAME, {
      delayInMinutes: KEEP_ALIVE_PERIOD_MINUTES,
      periodInMinutes: KEEP_ALIVE_PERIOD_MINUTES
    });
  }
}

async function refreshOpenScopeSession() {
  const tabs = await chrome.tabs.query({
    url: [LOGGED_IN_PAGE_PATTERN]
  });

  const tab = tabs.find((candidate) => Number.isInteger(candidate.id));
  if (!tab) {
    return;
  }

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: async () => {
      const response = await fetch(
        `/keepAlive.htm?rand=${Math.floor(Math.random() * 100000)}`,
        {
          cache: "no-store",
          credentials: "same-origin"
        }
      );

      console.info(
        `[SCOPE Keep Alive] Proactive refresh completed (${response.status}).`
      );
    }
  });
}

chrome.runtime.onInstalled.addListener(ensureAlarm);
chrome.runtime.onStartup.addListener(ensureAlarm);
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    refreshOpenScopeSession().catch((error) => {
      console.warn("[SCOPE Keep Alive] Proactive refresh failed.", error);
    });
  }
});

ensureAlarm();
