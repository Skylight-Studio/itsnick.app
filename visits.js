// Counts visits with PostHog: no cookies, nothing stored in the browser, no
// recordings or click tracking. Runs on itsnick.app only, so previews and local
// copies are never counted. Requests go to /ingest on this site, which
// vercel.json forwards to PostHog. The key is a public, write-only project key.
(function () {
  if (location.hostname !== 'itsnick.app') return;

  function start() {
    var script = document.createElement('script');
    script.src = '/ingest/static/array.js';
    script.async = true;
    script.onload = function () {
      try {
        window.posthog.init('phc_vchwqcVoqowehDtbQHPFD448YfBxEdqAkfzCs59Krgaw', {
          api_host: location.origin + '/ingest',
          ui_host: 'https://us.posthog.com',
          cookieless_mode: 'always',
          capture_pageview: 'history_change',
          autocapture: false,
          capture_dead_clicks: false,
          capture_exceptions: false,
          capture_heatmaps: false,
          capture_performance: false,
          disable_session_recording: true,
          disable_surveys: true,
          advanced_disable_flags: true,
          disable_external_dependency_loading: true
        });
      } catch (e) {
        // Counting must never break the page.
      }
    };
    document.head.appendChild(script);
  }

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();
