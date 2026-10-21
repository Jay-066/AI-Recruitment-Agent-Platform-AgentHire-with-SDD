// Whether "Back" can use browser history without leaving the app: true after a client-side
// navigation in this tab, or when the page was opened from another page on this site.
let navigatedInApp = false;

export function markInAppNavigation() {
  navigatedInApp = true;
}

export function canGoBackInApp() {
  if (navigatedInApp) return true;
  try {
    return Boolean(document.referrer) && new URL(document.referrer).origin === window.location.origin;
  } catch (_error) {
    return false;
  }
}
