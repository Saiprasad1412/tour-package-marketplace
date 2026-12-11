# Testing
Run npm ci, npm run build and npm run test:phase-one. The smoke check validates every internal exported page link, expected workspace entry points and visible demo labels. The build runs TypeScript checks. The previous pilot also passed browser checks for dashboard navigation, all 39 pilot links and a ₹49,600 checkout fixture. These are demo tests, not auth, access-control or payment integration tests.
Acceptance still requires Sai’s visual review and explicit approval; comprehensive keyboard, contrast and assistive-technology checks remain outstanding. Integration, auth, booking, payment, API, security and load tests become mandatory as their real modules are introduced.

## 2026-12-11 Phase One review candidate
- Production build and TypeScript passed. Link smoke test passed for 413 exported pages.
- Local Chromium: 20 size/page combinations showed no horizontal document overflow. Sizes: 390, 768, 1280, 1920 CSS px. Pages: home, workspace directory, hotel partner, finance, and checkout. This uses browser-sized frames, not physical TV hardware or remote-control testing.
- Local Chromium: workspace directory → Finance → Refund Management passed. A Kochi package with premium hotel and dinner kept ₹49,600 in quote and checkout. No booking, payment, or external communication occurred.
- Formal keyboard and screen-reader audit, real-device testing, role authorization tests, and load tests are not certified by this run.
