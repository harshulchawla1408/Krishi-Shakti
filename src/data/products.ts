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

export const categories = ["All", "Nitrogenous", "Phosphatic", "Potassic", "Complex", "Micronutrient"];
export const cropTypes = ["All Crops", "Wheat, Rice, Maize", "Pulses, Oilseeds", "Fruits, Vegetables", "Rice, Wheat"];
export const soilTypes = ["All Soils", "Loamy, Clay", "Sandy, Loamy", "Zinc-deficient Soils"];
