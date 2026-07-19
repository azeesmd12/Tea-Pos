import type { Product } from "../../../types";

const teaImage = "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=500&q=80";
const coffeeImage = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=80";
const bakeryImage = "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80";
const snackImage = "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80";
const biscuitImage = "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=500&q=80";
const drinkImage = "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=500&q=80";

const seededAt = "2026-01-01T00:00:00.000Z";

const seed = (
  id: string,
  name: string,
  price: number,
  category: Product["category"],
  image: string,
  available: boolean,
  favorite: boolean,
  displayOrder: number,
): Product => ({
  id,
  name,
  price,
  category,
  image,
  available,
  favorite,
  displayOrder,
  description: `Freshly prepared ${name.toLowerCase()}.`,
  createdAt: seededAt,
  updatedAt: seededAt,
});

export const products: Product[] = [
  seed("tea", "Tea", 15, "Tea", teaImage, true, true, 1),
  seed("coffee", "Coffee", 20, "Coffee", coffeeImage, true, true, 2),
  seed("strong-tea", "Strong Tea", 18, "Tea", teaImage, true, false, 3),
  seed("milk", "Milk", 20, "Tea", teaImage, true, false, 4),
  seed("boost", "Boost", 30, "Tea", coffeeImage, true, false, 5),
  seed("horlicks", "Horlicks", 30, "Tea", coffeeImage, false, false, 6),
  seed("plain-bun", "Plain Bun", 12, "Bakery", bakeryImage, true, false, 7),
  seed("butter-bun", "Butter Bun", 20, "Bakery", bakeryImage, true, true, 8),
  seed("jam-bun", "Jam Bun", 25, "Bakery", bakeryImage, true, false, 9),
  seed("veg-puff", "Veg Puff", 20, "Bakery", bakeryImage, true, false, 10),
  seed("egg-puff", "Egg Puff", 25, "Bakery", bakeryImage, true, false, 11),
  seed("samosa", "Samosa", 15, "Snacks", snackImage, true, true, 12),
  seed("vada", "Vada", 12, "Snacks", snackImage, true, false, 13),
  seed("bonda", "Bonda", 12, "Snacks", snackImage, true, false, 14),
  seed("bajji", "Bajji", 10, "Snacks", snackImage, false, false, 15),
  seed("good-day", "Good Day", 10, "Biscuits", biscuitImage, true, false, 16),
  seed("marie-gold", "Marie Gold", 10, "Biscuits", biscuitImage, true, false, 17),
  seed("bourbon", "Bourbon", 15, "Biscuits", biscuitImage, true, true, 18),
  seed("pepsi", "Pepsi", 25, "Cool Drinks", drinkImage, true, false, 19),
  seed("coca-cola", "Coca-Cola", 25, "Cool Drinks", drinkImage, true, true, 20),
  seed("sprite", "Sprite", 25, "Cool Drinks", drinkImage, true, false, 21),
  seed("fanta", "Fanta", 25, "Cool Drinks", drinkImage, true, false, 22),
  seed("water", "Water Bottle", 20, "Cool Drinks", drinkImage, true, false, 23),
  seed("seven-up", "7UP", 25, "Cool Drinks", drinkImage, true, false, 24),
  seed("lays", "Lays", 20, "Snacks", snackImage, true, false, 25),
];
