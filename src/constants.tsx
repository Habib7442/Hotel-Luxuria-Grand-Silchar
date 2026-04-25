/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // Keeping placeholder as requested
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Luxuria%20Grand%20Silchar`;

export const ROOMS = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800",
    amenities: ["AC", "TV", "High-speed WiFi", "King Bed"],
    description: "Elegant and cozy room perfect for business travelers.",
  },
  {
    id: "super-deluxe",
    name: "Super Deluxe Room",
    price: "₹3,499",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
    amenities: ["AC", "Large TV", "High-speed WiFi", "King Bed", "City View"],
    description: "Spacious rooms with breathtaking views of the Silchar skyline.",
  },
  {
    id: "executive-suite",
    name: "Executive Suite",
    price: "₹5,999",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
    amenities: ["AC", "Premium TV", "High-speed WiFi", "King Bed", "Living Area", "Bathtub"],
    description: "The pinnacle of luxury with separated living spaces and premium fittings.",
  },
];

export const AMENITIES = [
  { name: "Restaurant & Dining", icon: "Utensils", description: "Fine dining experience with local and international cuisines." },
  { name: "Free WiFi", icon: "Wifi", description: "Ultra-fast internet connection across all rooms and lobbies." },
  { name: "Parking", icon: "Car", description: "Secure on-site parking for all our guests." },
  { name: "24/7 Room Service", icon: "Clock", description: "Delicious meals delivered to your doorstep anytime." },
  { name: "Conference Hall", icon: "Users", description: "Fully equipped hall for business meetings and events." },
  { name: "Laundry", icon: "Shirt", description: "Professional laundry and dry cleaning services." },
  { name: "Power Backup", icon: "Zap", description: "Uninterrupted power supply for your comfort." },
  { name: "CCTV Security", icon: "ShieldCheck", description: "Round-the-clock surveillance for your safety." },
];

export const REVIEWS = [
  { name: "Anish Sharma", rating: 5, comment: "One of the best luxury stays in Silchar. The staff is professional and the food is amazing." },
  { name: "Riya Das", rating: 5, comment: "Loved the interior and the vibe. Perfect location near NIT road." },
  { name: "Vikram Gogoi", rating: 5, comment: "Excellent service and very clean rooms. Value for money." },
];

export const GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800", category: "Exterior" },
  { url: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&q=80&w=800", category: "Dining" },
  { url: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800", category: "Rooms" },
  { url: "https://images.unsplash.com/photo-1551882547-ff43c61f3c2d?auto=format&fit=crop&q=80&w=800", category: "Lobby" },
  { url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=800", category: "Rooms" },
  { url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800", category: "Dining" },
  { url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800", category: "Lobby" },
  { url: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=800", category: "Exterior" },
];
