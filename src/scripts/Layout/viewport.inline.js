  (function () {
    var de = document.documentElement;
    var ua = navigator.userAgent;
    var isIpadDesktopMode = navigator.maxTouchPoints > 1 && /Macintosh/.test(ua);

    // screen.width/height are not reliably orientation-aware here, so pick
    // by orientation rather than trusting which one is "width". 0 means the
    // reading was nonsense and callers should change nothing.
    //
    // On some iPads screen.* reports the SAME scaled space Safari laid the
    // page out in, so it just echoes innerWidth and says nothing about the
    // real width the viewport rewrite below asks for.
    //
    // So try three independent signals and take the first that actually
    // indicates magnification. Each is only trusted when it exceeds the
    // layout viewport, so a device already reporting correctly — and every
    // browser in mobile view, where the two legitimately agree — keeps the
    // reading it has today.
    function screenWidth() {
      var landscape = window.matchMedia('(orientation: landscape)').matches;
      var w = landscape
        ? Math.max(screen.width, screen.height)
        : Math.min(screen.width, screen.height);
      if (!w || w < 320) w = 0;

      var iw = window.innerWidth || document.documentElement.clientWidth || 0;
      if (!iw) return w;

      // 1. screen.*, when it is genuinely wider than the layout viewport.
      if (w > iw + 2) return w;

      // 2. outerWidth: the window as the system sees it, which several
      //    iPadOS builds report in real points while innerWidth stays at
      //    the 980px desktop-mode layout.
      var ow = window.outerWidth || 0;
      if (ow > iw + 2) return ow;

      // 3. devicePixelRatio: every iPad is a 2x panel, so a page laid out
      //    at 980 CSS px across a 2360-device-px display reports 2.408 and
      //    980 * 2.408 / 2 = 1180, the true width in points.
      var dpr = window.devicePixelRatio || 0;
      if (dpr > 2.02) {
        var fromDpr = Math.round(iw * dpr / 2);
        if (fromDpr > iw + 2) return fromDpr;
      }

      return w;
    }

    /* Everything below this point is the "Request Desktop Website"
       correction and runs only on an iPad in that mode.

       iPadOS Safari defaults it to ON for every new domain, which is why it
       appeared the moment the site moved onto a custom domain. In that mode
       Safari ignores `width=device-width`, lays the page out at a fixed
       ~980px, and magnifies the result to fill the screen, so everything
       arrives about 1.2x too large. The layout is correct; only the viewport
       is wrong.

       Scoped to the one signature that means "iPad pretending to be a Mac":
       a Macintosh UA that also reports touch points. A real Mac reports 0, an
       iPad in mobile view says iPad, and a Windows touch laptop is not
       Macintosh — so this cannot fire on anything else. It is deliberately
       UA-based: this browser mode is not detectable any other way. */
    function apply() {
      var w = screenWidth();
      if (!w) return;

      var meta = document.querySelector('meta[name=viewport]');

      // Ask Safari to lay out at the real width. It usually refuses in this
      // mode (the meta is ignored), so this is the optimistic half.
      if (meta) meta.setAttribute('content', 'width=' + w + ', initial-scale=1, shrink-to-fit=no');

      // Nothing else is corrected here. If Safari keeps its 980px desktop
      // layout it magnifies the page uniformly onto the screen.
    }

    /* Record what viewport the REAL SITE was given, for /tablet-check.html to
       read back. That page cannot measure this itself: it has its own
       viewport meta and is a trivial document, so Safari happily honours
       width=device-width on it regardless of what it does here. Without
       this handoff, a green result on the check page says nothing about the
       page people actually look at.

       localStorage rather than a query string so it survives the navigation
       between the two pages, and wrapped because Safari throws on it in
       some privacy configurations. */
    function recordViewport() {
      try {
        var landscape = window.matchMedia('(orientation: landscape)').matches;
        var meta = document.querySelector('meta[name=viewport]');
        localStorage.setItem('pawfront:viewport', JSON.stringify({
          at: Date.now(),
          path: location.pathname,
          screenW: screenWidth(),
          layoutW: de.clientWidth,
          innerW: window.innerWidth,
          innerH: window.innerHeight,
          orientation: landscape ? 'landscape' : 'portrait',
          desktopMode: isIpadDesktopMode,
          scrollW: de.scrollWidth,
          meta: meta ? meta.getAttribute('content') : null,
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          build: (document.querySelector('script[src*="/_astro/"]') || {}).src || null
        }));
      } catch (e) { /* storage unavailable — the check page will say so */ }
    }

    /* Keep the last few script errors the REAL SITE hit, for
       /tablet-check.html to show. A device that renders some sections and
       not others is usually one where a script threw partway through, and
       there is no console to read on an iPad. Wrapped for the same
       privacy-mode reason as recordViewport. */
    function recordError(msg) {
      try {
        var list = JSON.parse(localStorage.getItem('pawfront:errors') || '[]');
        list.unshift({ at: Date.now(), path: location.pathname, msg: String(msg).slice(0, 300) });
        localStorage.setItem('pawfront:errors', JSON.stringify(list.slice(0, 8)));
      } catch (e) { /* storage unavailable */ }
    }
    window.addEventListener('error', function (e) {
      recordError((e.message || 'error') + (e.filename ? ' @ ' + e.filename.split('/').pop() + ':' + e.lineno : ''));
    });
    window.addEventListener('unhandledrejection', function (e) {
      recordError('promise: ' + (e.reason && e.reason.message ? e.reason.message : e.reason));
    });

    if (isIpadDesktopMode) apply();
    recordViewport();

    // scrollWidth is only meaningful once the document has actually laid
    // out, so take a second reading after load — that is the one that says
    // whether the site overflows and would lose the real width.
    window.addEventListener('load', function () { setTimeout(recordViewport, 300); });

    window.addEventListener('orientationchange', function () {
      setTimeout(function () {
        // screen.* settles a tick after the event
        if (isIpadDesktopMode) apply();
        recordViewport();
      }, 50);
    });
  })();
