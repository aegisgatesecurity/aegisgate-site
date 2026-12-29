// AegisGate admin loader — error reporter + vendored Sveltia CMS load.
// 2026-12-29 fix (Ryvx finding #1): scripts moved out of the HTML (CSP
// script-src 'self' blocks inline), and Sveltia is loaded from our own
// pinned vendor copy instead of an unpinned unpkg.com fetch (the census
// doctrine: checkpoint the artifact, never fetch-and-run from a CDN).
// Vendor: @sveltia/cms 5.27.0, build-time vendored at
// /admin/vendor/sveltia-cms.js — no CDN, no unpinned reference.

// ============================================
// Error reporter — shows errors visibly on page
// ============================================
window.__sveltiaErrors = [];
function reportError(title, message, details) {
    var errEl = document.getElementById('sveltia-error');
    var msgEl = document.getElementById('sveltia-error-message');
    var detEl = document.getElementById('sveltia-error-details');
    if (errEl && msgEl && detEl) {
        errEl.classList.add('show');
        msgEl.textContent = ' ' + (message || '');
        detEl.textContent = details || '';
    }
    window.__sveltiaErrors.push({ title: title, message: message, details: details });
    console.error('[Sveltia Debug]', title, message, details || '');
}
window.addEventListener('error', function (event) {
    reportError(
        'JavaScript error',
        event.message,
        'File: ' + (event.filename || 'unknown') + '\n' +
        'Line: ' + (event.lineno || '?') + ':' + (event.colno || '?') + '\n' +
        'Error: ' + (event.error ? event.error.stack : 'unknown')
    );
});
window.addEventListener('unhandledrejection', function (event) {
    reportError(
        'Unhandled promise rejection',
        String(event.reason),
        event.reason && event.reason.stack ? event.reason.stack : ''
    );
});
document.addEventListener('securitypolicyviolation', function (event) {
    reportError(
        'Content Security Policy violation',
        'A CSP rule blocked a resource from loading.',
        'Blocked URI: ' + event.blockedURI + '\n' +
        'Violated directive: ' + event.violatedDirective
    );
});

// ============================================
// Load the vendored Sveltia CMS (pinned 5.27.0, self-hosted)
// ============================================
var script = document.createElement('script');
script.src = '/admin/vendor/sveltia-cms.js';
script.onload = function () {
    console.log('[Sveltia] Vendored script loaded successfully');
};
script.onerror = function () {
    reportError(
        'Sveltia script failed to load',
        'The vendored Sveltia CMS script could not be loaded from this site.',
        'URL: /admin/vendor/sveltia-cms.js\n\n' +
        'Check that the file exists in static/admin/vendor/ and was deployed.'
    );
    var loader = document.getElementById('sveltia-loader');
    if (loader) loader.style.display = 'none';
};
document.head.appendChild(script);
