# Android capture integration — design notes

The current repository is a browser-based paper-trading demo. It does not request Android permissions or capture screen/camera content.

## Screen sharing / chart capture
For a future Android companion, use Android's official MediaProjection consent flow. Explain what will be captured before requesting permission; start only after the user taps Start; show a persistent capture indicator and Stop control; stop immediately when permission is revoked. Prefer local processing and require separate consent before uploading frames. Never capture passwords, OTPs, payment screens, or broker authentication flows.

## Camera chart capture
Request camera permission only after the user taps a camera-analysis action. Show a preview and explicit capture button. Do not run camera capture in the background. Explain retention and processing before any upload.

## Background market monitoring
Use a documented market-data API with provider terms, rate limits, and clear delayed/live labels. Android background execution is restricted; use an appropriate foreground service only when its requirements and visible notification are satisfied. Do not promise continuous monitoring if the OS or provider stops it.

## Safety boundary
The initial Android version should send chart-derived values to the analysis layer, not trade automatically. Keep paper trading separate from future broker integration. Live order placement requires a separate security design, testing, and explicit user confirmation.
