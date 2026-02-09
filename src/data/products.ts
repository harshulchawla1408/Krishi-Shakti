export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  crop_type: string;
  soil_type: string;
  stock: number;
  nutrients: string;
  usage: string;
}

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "NFL Urea",
    description: "High-quality nitrogenous fertilizer ideal for all crops. Promotes vigorous vegetative growth and deep green foliage.",
    price: 267,
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=400&fit=crop",
    category: "Nitrogenous",
    crop_type: "All Crops",
    soil_type: "All Soils",
    stock: 500,
    nutrients: "Nitrogen (N): 46%",
    usage: "Apply 50-100 kg/acre depending on crop. Best applied in split doses during active growth stages.",
  },
  {
    id: "2",
    name: "NFL NPK 12:32:16",
    description: "Balanced complex fertilizer providing nitrogen, phosphorus, and potassium for healthy crop development.",
    price: 1350,
    image: "https://unsplash.com/photos/a-person-wearing-gloves-and-gardening-gloves-plants-in-a-garden-CcvUxF6sFFA",
    category: "Complex",
    crop_type: "Wheat, Rice, Maize",
    soil_type: "Loamy, Clay",
    stock: 300,
    nutrients: "N: 12%, P₂O₅: 32%, K₂O: 16%",
    usage: "Apply 100-150 kg/acre as basal dose before sowing. Mix well with soil.",
  },
  {
    id: "3",
    name: "NFL DAP",
    description: "Di-ammonium Phosphate – premium phosphatic fertilizer for root development and early plant vigor.",
    price: 1350,
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&h=400&fit=crop",
    category: "Phosphatic",
    crop_type: "Pulses, Oilseeds",
    soil_type: "Sandy, Loamy",
    stock: 250,
    nutrients: "N: 18%, P₂O₅: 46%",
    usage: "Apply 50-75 kg/acre as basal application at sowing time.",
  },
  {
    id: "4",
    name: "NFL MOP",
    description: "Muriate of Potash for enhancing crop quality, disease resistance, and grain filling.",
    price: 870,
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=400&fit=crop",
    category: "Potassic",
    crop_type: "Fruits, Vegetables",
    soil_type: "All Soils",
    stock: 200,
    nutrients: "K₂O: 60%",
    usage: "Apply 30-50 kg/acre depending on soil test results.",
  },
  {
    id: "5",
    name: "NFL Neem Coated Urea",
    description: "Slow-release neem coated urea for improved nitrogen use efficiency and reduced environmental impact.",
    price: 270,
    image: "https://unsplash.com/photos/a-patch-of-dirt-with-white-flowers-and-green-leaves-Jd3WjIqT9Zo",
    category: "Nitrogenous",
    crop_type: "All Crops",
    soil_type: "All Soils",
    stock: 400,
    nutrients: "Nitrogen (N): 46% (Neem Coated)",
    usage: "Same dosage as regular urea. Neem coating ensures slow nitrogen release.",
  },
  {
    id: "6",
    name: "NFL Bio Zinc",
    description: "Zinc-enriched micronutrient fertilizer essential for zinc-deficient soils, particularly in Punjab.",
    price: 450,
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&h=400&fit=crop",
    category: "Micronutrient",
    crop_type: "Rice, Wheat",
    soil_type: "Zinc-deficient Soils",
    stock: 150,
    nutrients: "ZnSO₄: 33%",
    usage: "Apply 10-25 kg/acre based on soil test recommendations.",
  },
];

export const categories = ["All", "Nitrogenous", "Phosphatic", "Potassic", "Complex", "Micronutrient"];
export const cropTypes = ["All Crops", "Wheat, Rice, Maize", "Pulses, Oilseeds", "Fruits, Vegetables", "Rice, Wheat"];
export const soilTypes = ["All Soils", "Loamy, Clay", "Sandy, Loamy", "Zinc-deficient Soils"];
