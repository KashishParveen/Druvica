export const products = [
  { id: 1, name: 'Paracetamol 500mg', brand: 'Cipla', category: 'Pain Relief', price: 32, originalPrice: 45, emoji: '💊', stock: true, prescription: false, rating: 4.5, reviews: 1280 },
  { id: 2, name: 'Vitamin D3 60K IU', brand: 'Sun Pharma', category: 'Vitamins', price: 148, originalPrice: 180, emoji: '🌟', stock: true, prescription: false, rating: 4.7, reviews: 890 },
  { id: 3, name: 'Azithromycin 500mg', brand: 'Abbott', category: 'Antibiotics', price: 89, originalPrice: 120, emoji: '🔬', stock: true, prescription: true, rating: 4.4, reviews: 560 },
  { id: 4, name: 'Omeprazole 20mg', brand: 'Dr. Reddy', category: 'Digestive', price: 55, originalPrice: 72, emoji: '🫁', stock: true, prescription: false, rating: 4.6, reviews: 2100 },
  { id: 5, name: 'Cetirizine 10mg', brand: 'Mankind', category: 'Allergy', price: 28, originalPrice: 38, emoji: '🌿', stock: true, prescription: false, rating: 4.3, reviews: 740 },
  { id: 6, name: 'Metformin 500mg', brand: 'USV', category: 'Diabetes', price: 42, originalPrice: 60, emoji: '💉', stock: false, prescription: true, rating: 4.5, reviews: 980 },
  { id: 7, name: 'Dolo 650mg', brand: 'Micro Labs', category: 'Pain Relief', price: 29, originalPrice: 38, emoji: '💊', stock: true, prescription: false, rating: 4.8, reviews: 3400 },
  { id: 8, name: 'Multivitamin Tablets', brand: 'HealthVit', category: 'Vitamins', price: 299, originalPrice: 399, emoji: '✨', stock: true, prescription: false, rating: 4.2, reviews: 420 },
  { id: 9, name: 'Pantoprazole 40mg', brand: 'Cipla', category: 'Digestive', price: 78, originalPrice: 95, emoji: '🫁', stock: true, prescription: true, rating: 4.4, reviews: 650 },
  { id: 10, name: 'Amlodipine 5mg', brand: 'Ranbaxy', category: 'Heart', price: 65, originalPrice: 85, emoji: '❤️', stock: true, prescription: true, rating: 4.6, reviews: 820 },
  { id: 11, name: 'Zinc + Vitamin C', brand: 'Himalaya', category: 'Vitamins', price: 180, originalPrice: 220, emoji: '🍊', stock: true, prescription: false, rating: 4.5, reviews: 1100 },
  { id: 12, name: 'Ibuprofen 400mg', brand: 'Pfizer', category: 'Pain Relief', price: 38, originalPrice: 50, emoji: '💊', stock: true, prescription: false, rating: 4.4, reviews: 1850 },
];

export const categories = ['All', 'Pain Relief', 'Vitamins', 'Antibiotics', 'Digestive', 'Allergy', 'Diabetes', 'Heart'];

export const doctors = [
  { id: 1, name: 'Dr. Priya Sharma', specialty: 'General Physician', experience: '12 years', fee: 500, rating: 4.9, reviews: 842, avatar: '👩‍⚕️', available: true, languages: ['English', 'Hindi', 'Odia'], nextSlot: 'Today, 3:00 PM' },
  { id: 2, name: 'Dr. Arjun Patel', specialty: 'Cardiologist', experience: '18 years', fee: 1200, rating: 4.8, reviews: 623, avatar: '👨‍⚕️', available: true, languages: ['English', 'Gujarati', 'Hindi'], nextSlot: 'Today, 5:30 PM' },
  { id: 3, name: 'Dr. Meera Nair', specialty: 'Dermatologist', experience: '9 years', fee: 800, rating: 4.7, reviews: 510, avatar: '👩‍⚕️', available: false, languages: ['English', 'Malayalam'], nextSlot: 'Tomorrow, 10:00 AM' },
  { id: 4, name: 'Dr. Rahul Verma', specialty: 'Diabetologist', experience: '15 years', fee: 900, rating: 4.8, reviews: 712, avatar: '👨‍⚕️', available: true, languages: ['English', 'Hindi'], nextSlot: 'Today, 6:00 PM' },
  { id: 5, name: 'Dr. Anjali Singh', specialty: 'Gynecologist', experience: '14 years', fee: 1000, rating: 4.9, reviews: 934, avatar: '👩‍⚕️', available: true, languages: ['English', 'Hindi', 'Bengali'], nextSlot: 'Tomorrow, 9:00 AM' },
  { id: 6, name: 'Dr. Kiran Rao', specialty: 'Neurologist', experience: '20 years', fee: 1500, rating: 4.9, reviews: 488, avatar: '👨‍⚕️', available: false, languages: ['English', 'Telugu', 'Kannada'], nextSlot: 'Tomorrow, 2:00 PM' },
];

export const specialties = ['All', 'General Physician', 'Cardiologist', 'Dermatologist', 'Diabetologist', 'Gynecologist', 'Neurologist'];

export const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '5:00 PM',
  '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM',
];

export const adminStats = {
  totalUsers: 12847,
  totalOrders: 3291,
  pendingApprovals: 8,
  revenue: 284920,
  newToday: 124,
  ordersToday: 87,
};

export const recentOrders = [
  { id: '#DRV1042', patient: 'Ramesh Babu', items: 3, total: 342, status: 'Delivered', date: '20 Feb 2026', pharmacy: 'MedPlus Bhubaneswar' },
  { id: '#DRV1041', patient: 'Sunita Patel', items: 1, total: 1200, status: 'Processing', date: '20 Feb 2026', pharmacy: 'Apollo Pharmacy' },
  { id: '#DRV1040', patient: 'Amit Kumar', items: 5, total: 587, status: 'Shipped', date: '19 Feb 2026', pharmacy: 'MedPlus Bhubaneswar' },
  { id: '#DRV1039', patient: 'Priya Das', items: 2, total: 228, status: 'Delivered', date: '19 Feb 2026', pharmacy: 'HealthFirst Pharma' },
  { id: '#DRV1038', patient: 'Vikram Singh', items: 4, total: 890, status: 'Cancelled', date: '18 Feb 2026', pharmacy: 'Apollo Pharmacy' },
];

export const pendingApprovals = [
  { id: 1, name: 'Dr. Suresh Mohanty', type: 'Doctor', specialty: 'Orthopedist', submitted: '19 Feb 2026', status: 'Pending' },
  { id: 2, name: 'CureZone Pharmacy', type: 'Pharmacy', location: 'Patia, Bhubaneswar', submitted: '19 Feb 2026', status: 'Pending' },
  { id: 3, name: 'Dr. Nalini Mishra', type: 'Doctor', specialty: 'Pediatrician', submitted: '18 Feb 2026', status: 'Pending' },
  { id: 4, name: 'LifeCare Medicals', type: 'Pharmacy', location: 'Saheed Nagar, Bhubaneswar', submitted: '18 Feb 2026', status: 'Pending' },
];
