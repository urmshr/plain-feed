(() => {
  "use strict";

  const HIDE_RULES = [
    {
      key: "hideRelevant",
      titles: ["Most relevant", "関連が強い"],
      scope: "subscriptions",
    },
    {
      key: "hideTopics",
      titles: ["Explore more topics", "その他のトピック"],
      scope: "all",
    },
  ];

  const HIDE_ATTR = "data-ytdc-hide";
  const SHORTS_ENTRY_ATTR = "data-ytdc-shorts-entry";
  const HTML_SHORTS_ATTR = "data-ytdc-hide-shorts";
  const HTML_SHORTS_SEARCH_ATTR = "data-ytdc-hide-shorts-search";
  const HTML_SHORTS_TAB_ATTR = "data-ytdc-hide-shorts-tab";
  const SUBS_PATH_PREFIX = "/feed/subscriptions";
  const DEBOUNCE_MS = 50;
  const SHORTS_TITLES = new Set(["Shorts", "ショート"]);
  const DEFAULTS = {
    hideShorts: true,
    hideShortsSearch: true,
    hideShortsTab: true,
    hideRelevant: true,
    hideTopics: true,
  };

  let settings = { ...DEFAULTS };

  // Set flags before storage resolves to avoid first-paint flash.
  if (document.documentElement) {
    if (settings.hideShorts)
      document.documentElement.setAttribute(HTML_SHORTS_ATTR, "");
    if (settings.hideShortsSearch)
      document.documentElement.setAttribute(HTML_SHORTS_SEARCH_ATTR, "");
    if (settings.hideShortsTab)
      document.documentElement.setAttribute(HTML_SHORTS_TAB_ATTR, "");
  }

  function inScope(scope) {
    if (scope === "all") return true;
    if (scope === "subscriptions")
      return location.pathname.startsWith(SUBS_PATH_PREFIX);
    return false;
  }

  function getSectionTitle(section) {
    // Outer header first (document order) to skip empty inner #title placeholders.
    const candidates = section.querySelectorAll(
      "yt-shelf-header-layout h2, ytd-rich-shelf-renderer #title",
    );
    for (const el of candidates) {
      const text = (el.textContent || "").trim();
      if (text) return text;
    }
    return "";
  }

  function shouldHide(section) {
    const title = getSectionTitle(section);
    if (!title) return false;
    for (const rule of HIDE_RULES) {
      if (!settings[rule.key]) continue;
      if (!inScope(rule.scope)) continue;
      if (rule.titles.some((t) => title.includes(t))) return true;
    }
    return false;
  }

  function applyHtmlFlags() {
    const html = document.documentElement;
    if (!html) return;
    html.toggleAttribute(HTML_SHORTS_ATTR, !!settings.hideShorts);
    html.toggleAttribute(HTML_SHORTS_SEARCH_ATTR, !!settings.hideShortsSearch);
    html.toggleAttribute(HTML_SHORTS_TAB_ATTR, !!settings.hideShortsTab);
  }

  function isShortsGuideEntry(entry) {
    const a = entry.querySelector("a#endpoint, a.yt-simple-endpoint");
    if (!a) return false;
    const href = a.getAttribute("href") || "";
    if (href === "/shorts" || href.startsWith("/shorts/") || href.startsWith("/shorts?")) {
      return true;
    }
    const title = (a.getAttribute("title") || "").trim();
    return SHORTS_TITLES.has(title);
  }

  function applyHiding() {
    applyHtmlFlags();
    try {
      const sections = document.querySelectorAll("ytd-rich-section-renderer");
      sections.forEach((section) => {
        section.toggleAttribute(HIDE_ATTR, shouldHide(section));
      });
      const guideEntries = document.querySelectorAll(
        "ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer",
      );
      guideEntries.forEach((entry) => {
        entry.toggleAttribute(SHORTS_ENTRY_ATTR, isShortsGuideEntry(entry));
      });
    } catch (_) {}
  }

  function debounce(fn, ms) {
    let timer = null;
    return function (...args) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        fn.apply(this, args);
      }, ms);
    };
  }

  const debouncedApply = debounce(applyHiding, DEBOUNCE_MS);

  try {
    chrome.storage.sync.get(DEFAULTS, (s) => {
      settings = { ...DEFAULTS, ...s };
      applyHiding();
    });
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "sync") return;
      let touched = false;
      for (const k of Object.keys(changes)) {
        if (k in settings) {
          settings[k] = changes[k].newValue;
          touched = true;
        }
      }
      if (touched) applyHiding();
    });
  } catch (_) {}

  // Re-apply on dynamic DOM changes and SPA navigation.
  const observer = new MutationObserver(debouncedApply);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  window.addEventListener("yt-navigate-finish", applyHiding);
  window.addEventListener("popstate", applyHiding);

  applyHiding();
})();
