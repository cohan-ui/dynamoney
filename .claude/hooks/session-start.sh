#!/bin/bash
# SessionStart hook for Claude Code on the web.
# Installs the dev tooling needed to preview and verify the static site:
#   - http-server (static file server)
#   - Playwright + Chromium (browser-driven verification)
# The site under site/ has no runtime dependencies; this is tooling only.
set -euo pipefail

# Only run in the remote (web) environment — local machines already have their setup.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}"

# Install dev tooling (idempotent; leverages container caching).
npm install

# Ensure the Chromium build Playwright drives is present. The web base image
# pre-provisions it under $PLAYWRIGHT_BROWSERS_PATH, so this is usually a no-op;
# it's non-fatal if the browser CDN is outside the network egress allowlist.
npx playwright install chromium || echo "warn: skipping browser download (using pre-provisioned Chromium)"

echo "Dynamoney site tooling ready: http-server + Playwright Chromium installed."
