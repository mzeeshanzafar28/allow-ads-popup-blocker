// content.js

// STRATEGY 1: Inject CSS (Safe Method)
const style = document.createElement('style');
style.innerHTML = `
  .fc-ab-root, 
  .fc-dialog-overlay,
  .fc-dialog-container {
      display: none !important;
      opacity: 0 !important;
      visibility: hidden !important;
      pointer-events: none !important;
      z-index: -9999 !important;
      height: 0 !important;
      width: 0 !important;
  }
  body, html {
      overflow: auto !important;
      position: static !important;
  }
`;

// Fix: Check where to append. If head doesn't exist yet, use documentElement (the <html> tag)
const target = document.head || document.documentElement;
if (target) {
    target.appendChild(style);
} else {
    // Fallback: Wait for DOM if even <html> isn't ready
    document.addEventListener('DOMContentLoaded', () => {
        (document.head || document.documentElement).appendChild(style);
    });
}

// STRATEGY 2: Repeatedly delete it
function nukePopup() {
    const elements = document.querySelectorAll('.fc-ab-root, .fc-dialog-overlay');
    elements.forEach(el => el.remove());
    
    // Only try to modify body style if body exists
    if (document.body) {
        document.body.style.setProperty('overflow', 'auto', 'important');
        document.body.style.setProperty('position', 'static', 'important');
    }
}

// Run immediately (safely)
nukePopup();

// Watch for changes (safely)
// We need to wait for body to exist before observing it
const observer = new MutationObserver(nukePopup);

if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
} else {
    document.addEventListener('DOMContentLoaded', () => {
        observer.observe(document.body, { childList: true, subtree: true });
    });
}

// Backup timer
setInterval(nukePopup, 500);