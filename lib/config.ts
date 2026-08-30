export const STREAMER_CONFIG = {
  channelName: process.env.NEXT_PUBLIC_CHANNEL_NAME || "KshitijGammer",
  channelAvatar: process.env.NEXT_PUBLIC_CHANNEL_AVATAR || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80",
  upiId: process.env.NEXT_PUBLIC_UPI_ID || "streamer@upi",
  // Local static QR image. To change the QR code, replace the image file at
  // public/qr-code/qr.png with your own (keep the same file name), then redeploy.
  qrCodeImage: process.env.NEXT_PUBLIC_QR_IMAGE_PATH || "/qr-code/qr.png",
};
