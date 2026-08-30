export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  message: string;
  timestamp: string;
  status: 'Verified' | 'Pending';
  txnId?: string;
}

let donationsStore: Donation[] = [
  {
    id: "don_1",
    donorName: "Alex Gamer",
    amount: 250,
    message: "Keep up the great stream bro! Loved the last match 🔥",
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    status: "Verified",
    txnId: "UPI98237482"
  },
  {
    id: "don_2",
    donorName: "Priya S.",
    amount: 100,
    message: "Superchat message! What microphone are you using?",
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    status: "Pending",
  },
  {
    id: "don_3",
    donorName: "Anonymous",
    amount: 500,
    message: "Pizza money for tonight's late night stream 🍕🎮",
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    status: "Verified",
    txnId: "UPI11029384"
  }
];

export const getDonations = () => donationsStore;

export const getLatestDonation = () => donationsStore[0] || null;

export const addDonation = (donation: Omit<Donation, "id" | "timestamp" | "status">): Donation => {
  const newDonation: Donation = {
    ...donation,
    id: `don_${Date.now()}`,
    timestamp: new Date().toISOString(),
    status: 'Pending',
  };
  donationsStore = [newDonation, ...donationsStore];
  return newDonation;
};

export const updateDonationStatus = (id: string, status: 'Verified' | 'Pending') => {
  donationsStore = donationsStore.map(d => d.id === id ? { ...d, status } : d);
};
