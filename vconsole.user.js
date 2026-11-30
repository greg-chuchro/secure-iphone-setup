// ==UserScript==
// @name         vConsole
// @namespace    local.personal.debug
// @version      1.0.0
// @description  Injects vConsole on whitelisted debug domains (enforce whitelist in iOS Safari Extensions: Other Websites = Deny)
// @match        *://*/*
// @noframes
// @run-at       document-end
// @grant        none
// ==/UserScript==

(() => {
  if (window.__vConsoleInjected) return;
  window.__vConsoleInjected = true;

  const init = () => {
    if (window.VConsole && !window.__vConsoleInstance) {
      window.__vConsoleInstance = new window.VConsole();
    }
  };

  if (window.VConsole) {
    init();
    return;
  }

  const script = document.createElement('script');
  script.src = 'https://unpkg.com/vconsole@latest/dist/vconsole.min.js';
  script.async = true;
  script.onload = init;
  (document.head || document.documentElement).appendChild(script);
})();