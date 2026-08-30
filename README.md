# 🚀 YouTube UPI Donation & Superchat Website

A modern, high-performance, dark glassmorphism web platform built for YouTube streamers to receive direct UPI donations and custom superchat messages from viewers.

## 🌟 Key Features

- 💎 **Modern Dark Glassmorphism UI:** Tech-inspired aesthetics with glow effects, floating gradient blobs, backdrop blur, and smooth interactive feedback.
- 📱 **Fully Responsive Mobile First Design:** Optimized scan-and-pay UI tailored specifically for phone screens and desktop displays.
- 📝 **Live Word Counter:** Built-in message field with real-time word counting (enforces a strict 500-word limit).
- ⚡ **UPI Integration Ready:** Direct QR display supporting Google Pay, PhonePe, Paytm, and BHIM UPI apps.
- 🛡️ **Admin Control Dashboard:** Real-time analytics overview (Total Raised, Messages Count, Recent Activity) and a searchable message log.
- 🖼️ **File-Based QR Code:** The Donate page QR comes straight from `public/qr-code/qr.png` — swap that file to update it, no dashboard step needed.
- 📺 **StreamElements Overlay:** A ready-to-paste Custom Widget (`streamelements-widget/`) that shows the latest Superchat message live on stream.

---

## 🛠️ Getting Started Locally

### 1. Prerequisites
- Node.js 18.0.0 or higher
- npm / pnpm / yarn package manager

### 2. Installation & Setup

1. Extract the zip file and navigate to the project directory:
```bash
cd donation
```

2. Install project dependencies:
```bash
npm install
```

3. Create your environment variable configuration file:
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open your browser and navigate to:
- **Public Visitor Donation Page:** `http://localhost:3000`
- **Admin Dashboard:** `http://localhost:3000/admin/dashboard`
