"use strict";

const DEFAULTS = {
  hideShorts: true,
  hideShortsSearch: true,
  hideShortsTab: true,
  hideRelevant: true,
  hideTopics: true,
};
const KEYS = Object.keys(DEFAULTS);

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
  load();
  bind();
});
