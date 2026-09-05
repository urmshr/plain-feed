"use strict";

const DEFAULTS = {
  hideShorts: true,
  hideShortsSearch: true,
  hideShortsTab: true,
  hideRelevant: true,
  hideTopics: true,
};
const KEYS = Object.keys(DEFAULTS);

// Replaces [data-i18n] text with the localized string; the markup keeps the
// English wording as a fallback when a message is missing from a locale.
function applyI18n() {
  document.documentElement.lang = chrome.i18n.getUILanguage();
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const msg = chrome.i18n.getMessage(el.dataset.i18n);
    if (msg) el.textContent = msg;
  }
}

function load() {
  chrome.storage.sync.get(DEFAULTS, (s) => {
    for (const k of KEYS) {
      const el = document.getElementById(k);
      if (el) el.checked = !!s[k];
    }
  });
}

function bind() {
  for (const k of KEYS) {
    const el = document.getElementById(k);
    if (!el) continue;
    el.addEventListener("change", () => {
      chrome.storage.sync.set({ [k]: el.checked });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyI18n();
  load();
  bind();
});
