// --- MOCK DATABASE ---

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number; // IDR
  earnRate: number; // This is now TOTAL MILES earned per item
  redeemMiles: number; // Total miles cost to redeem
  image: string;
  rating: number;
  badges: string[];
  unit: string;
  commission: number; // Hidden from user (0.05 to 0.20)
}

// REAL MARKET PRICING ANCHORS
const ANCHOR_PRODUCTS = [
  // HYPE
  { name: "Tumbler Tuku", cat: "Artifact", price: 300000, unit: "500ml", img: "🍾", badge: "Jangan Ditinggal" },
  
  // DAIRY
  { name: "Greenfields Fresh Milk", cat: "Dairy", price: 32000, unit: "1 Liter", img: "🥛", badge: "Best Seller" },
  { name: "Diamond UHT Milk Full Cream", cat: "Dairy", price: 21500, unit: "1 Liter", img: "🥛", badge: "" },
  { name: "Anchor Unsalted Butter", cat: "Dairy", price: 45000, unit: "227g", img: "🧈", badge: "Import" },
  { name: "Keju Kraft Cheddar Block", cat: "Dairy", price: 24000, unit: "165g", img: "🧀", badge: "" },
  
  // PANTRY
  { name: "Indomie Goreng Special", cat: "Pantry", price: 135000, unit: "1 Dus (40 pcs)", img: "🍜", badge: "Best Seller" },
  { name: "Bimoli Minyak Goreng", cat: "Pantry", price: 43500, unit: "Pouch 2L", img: "🛢️", badge: "" },
  { name: "Gulaku Premium (Hijau)", cat: "Pantry", price: 18500, unit: "1 kg", img: "🍚", badge: "" },
  { name: "Tepung Segitiga Biru", cat: "Pantry", price: 16000, unit: "1 kg", img: "🌾", badge: "" },
  
  // FRESH
  { name: "Telur Ayam Negeri (Tray)", cat: "Fresh", price: 58000, unit: "30 Butir (Tray)", img: "🥚", badge: "Daily Fresh" },
  { name: "Daging Sapi (Beef Knuckle)", cat: "Fresh", price: 135000, unit: "1 kg", img: "🥩", badge: "" },

  // BEVERAGE
  { name: "Toffin Syrup Vanilla", cat: "Beverage", price: 121000, unit: "750ml", img: "🍾", badge: "Barista Choice" },
  { name: "Aqua Galon (Refill)", cat: "Beverage", price: 19500, unit: "19 Liter", img: "💧", badge: "" },
  { name: "Es Kristal (Ice Cube)", cat: "Beverage", price: 15000, unit: "10 kg Sack", img: "🧊", badge: "" },
];

export const generateProducts = (): Product[] => {
  const products: Product[] = [];
  
  ANCHOR_PRODUCTS.forEach((p, i) => {
    // 1. Determine Commission (5% to 20%)
    // Higher margin items (Syrup) get higher commission than commodities (Eggs)
    let commRate = 0.10; // Base 10%
    if (p.cat === 'Artifact') commRate = 0.20;
    if (p.cat === 'Beverage') commRate = 0.15;
    if (p.cat === 'Fresh' || p.cat === 'Pantry') commRate = 0.05;
    
    // 2. Calculate EARN (The 150 IDR Rule)
    // Revenue = Price * Comm. Miles = Revenue / 150.
    const commissionRp = p.price * commRate;
    const earnedMiles = Math.floor(commissionRp / 150);

    // 3. Calculate REDEEM (The 100 IDR Rule + Commission Subsidy)
    // We give the commission back to user to lower the redemption cost
    // Cost = (Price - CommissionRp) / 100
    const netCostRp = p.price - commissionRp;
    const redemptionCost = Math.ceil(netCostRp / 100);

    products.push({
      id: `SKU-${1000 + i}`,
      name: p.name,
      category: p.cat,
      price: p.price,
      unit: p.unit,
      earnRate: earnedMiles, // This is now TOTAL miles per item
      redeemMiles: redemptionCost,
      commission: commRate,
      image: p.img,
      rating: 4.5 + (Math.random() * 0.5),
      badges: p.badge ? [p.badge] : []
    });
  });

  // Fill to 800 items logic (simplified for brevity, repeats logic above)
  for (let i = products.length; i < 800; i++) {
    const template = ANCHOR_PRODUCTS[i % ANCHOR_PRODUCTS.length];
    const variance = 1 + ((Math.random() * 0.2) - 0.1); 
    const newPrice = Math.floor(template.price * variance);
    
    // Recalc logic for variations
    let commRate = 0.10;
    if (template.cat === 'Beverage') commRate = 0.20;
    if (template.cat === 'Fresh') commRate = 0.05;

    const commRp = newPrice * commRate;
    const earn = Math.floor(commRp / 150);
    const redeem = Math.ceil((newPrice - commRp) / 100);

    products.push({
      id: `SKU-${2000 + i}`,
      name: `${template.name} (${i})`,
      category: template.cat,
      price: newPrice,
      unit: template.unit,
      earnRate: earn,
      redeemMiles: redeem,
      commission: commRate,
      image: template.img,
      rating: 4.0 + (Math.random() * 1.0),
      badges: []
    });
  }

  return products;
};

export const AFFILIATES = [
  { id: 'tokopedia', name: "Tokopedia", rate: "Rp 12.000 / mile", logo: "🛍️" },
  { id: 'shopee', name: "Shopee", rate: "Rp 12.000 / mile", logo: "🟧" },
  { id: 'blibli', name: "Blibli", rate: "Rp 12.000 / mile", logo: "🟦" },
  { id: 'traveloka', name: "Traveloka", rate: "Rp 9.000 / mile", logo: "🕊️" }, // Better rate
  { id: 'sayurbox', name: "Sayurbox", rate: "Rp 12.000 / mile", logo: "🥦" },
  { id: 'astro', name: "Astro", rate: "Rp 12.000 / mile", logo: "🚀" },
];