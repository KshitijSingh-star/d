# QR Code Folder

The Donate page always shows whatever image is saved here as `qr.png`.

## To update your UPI QR code

1. Generate/export your real UPI QR code as a PNG image.
2. Rename it to exactly `qr.png`.
3. Replace the existing `public/qr-code/qr.png` file with your new one (same name, same location).
4. Commit and push — Vercel will redeploy automatically and the new QR will go live on the Donate page.

No dashboard step, database, or API call is involved — the image file is the source of truth.

Note: keep the file name as `qr.png`. If you'd rather use a different name or format (e.g. `qr.jpg`), update the
`qrCodeImage` path in `lib/config.ts` to match.
