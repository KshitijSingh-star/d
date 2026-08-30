# Latest-Message Overlay (StreamElements Custom Widget)

Shows the latest Superchat message submitted on the Donate page as a pop-in alert
on stream. It works by polling the site's `/api/overlay/latest` endpoint every
few seconds from inside a StreamElements Custom Widget, and animating in
whenever the message changes.

## 1. Add the widget in StreamElements

1. Go to **My Overlays** (`streamelements.com/dashboard/overlays`) and open the
   overlay you want this on — or click **New overlay** to create one.
2. Click the **+** button in the overlay editor.
3. Under **STATIC/CUSTOM**, choose **Custom Widget**.
4. Open that widget's editor (**OPEN EDITOR**). You'll see HTML / CSS / JS /
   Fields tabs.
5. Copy-paste the contents of each file in this folder into the matching tab:
   - `HTML.html` → **HTML** tab
   - `CSS.css` → **CSS** tab
   - `JS.js` → **JS** tab
   - `fields.json` → the **Fields** (JSON) tab
6. Click **Done**, then **Save** the overlay.
7. Drag/resize the widget's box on the canvas to wherever you want the alert to
   appear (e.g. bottom-center or a lower third). The card centers itself inside
   whatever box you give it.

## 2. Get it onto your stream

If this overlay isn't already a Browser Source in OBS, copy its overlay/browser
source URL from **My Overlays** and add it as a **Browser Source** in OBS (or
Streamlabs), sized to your canvas resolution.

## 3. Configure without touching code

Back in the StreamElements editor, selecting the widget shows the fields from
`fields.json` in the left panel — no code editing needed to adjust:

- **Latest-message API URL** — defaults to the live site's endpoint. Only
  change this if the site's domain changes.
- **Check for new messages every (seconds)** — polling interval, default 5.
- **Show each message for (seconds)** — how long an alert stays up, default 10.
- **Max message length shown** — long messages get truncated with `…` so they
  don't overflow the card (the Donate form itself allows up to 500 words,
  which is far too long to show on stream).
- **Show donation amount** — toggle the ₹ amount on/off.
- **Accent color** — the glow/border color (defaults to the site's indigo).

## How it works

- The widget's JS fetches `apiUrl` on a timer and compares the returned
  message's `id` to the last one it showed.
- When the `id` changes, it animates the card in, fills in name / amount /
  message, then fades it out again after `displayDuration`.
- The API endpoint (`app/api/overlay/latest/route.ts` in the main project)
  returns whatever the newest submitted message is and sends
  `Access-Control-Allow-Origin: *` so StreamElements (a different domain) is
  allowed to read it — without that header the browser blocks the request.

## Testing it

Submit a message on the Donate page, then watch the widget in the StreamElements
editor (or OBS) — it should appear within one polling interval (5s by default).
If nothing shows up:
- Double check the **Latest-message API URL** field matches your deployed site.
- Make sure at least one message has actually been submitted — open
  `<your-site>/api/overlay/latest` directly in a browser tab; you should see
  JSON with the latest message's data.
