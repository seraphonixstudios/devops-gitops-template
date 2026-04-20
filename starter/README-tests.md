# DevOps GitOps Template - Tests

- Purpose: smoke-test error payloads via /debug/error across UI pages.
- How to run:
  1. Bring up the template (UIs): run the Notifications UI server or a static server.
  2. Open http://localhost:4000/public/test-errors.html to trigger via UI
  3. Or use /debug/error directly in tests: curl -s "http://localhost:4000/debug/error?code=TEST&message=boom&status=400"
- Expected: UI shows a toast indicating error and the payload is logged on screen.
- CI integration: ensure a lightweight smoke test runs the test page via headless browser or curl endpoints and validates payload shape.
