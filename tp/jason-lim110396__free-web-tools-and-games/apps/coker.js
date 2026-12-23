// pme-check.js

(function () {
  // Helper: Get cookie value by name
  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  }

  function removePmeElements() {
    document.querySelectorAll('#pme').forEach(el => el.remove());
  }

  function shouldRemove() {
    // const pmeValue = getCookie('pme');
    const urlHasParam = new URLSearchParams(window.location.search).get('k') === 'pme';
    return !urlHasParam;
  }

  function runCheck() {
    if (shouldRemove()) {
      removePmeElements();
    }
  }

  // Auto run after DOM is loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runCheck);
  } else {
    runCheck();
  }
})();
