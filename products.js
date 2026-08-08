/* =========================================================
   PRODUCTS — edit this file to manage your catalog
   =========================================================
   To add a new abaya:
   1. Copy one block below (from { to },)
   2. Give it a unique id (just increase the number)
   3. Fill in name, price (PKR, numbers only, no commas), image path,
      sizes available, and a short description

   DISCOUNTS:
   - "price"          = the price customers actually pay (required)
   - "originalPrice"  = the old / crossed-out price (optional — leave
                         it equal to "price" if the item isn't on sale)
   - The % off badge on the card and product page is calculated
     automatically. Just make "price" lower than "originalPrice".

   MULTIPLE PHOTOS:
   - "images" is a list of photos for that abaya's product page
     (front, side, back, detail shots, etc). The first one is also
     used as the card thumbnail on the collection grid.
   - If you only have one photo, just list it once — the gallery
     and thumbnail strip will simply not appear.

   OUT OF STOCK:
   - "inStock": true   → shows normally, can be added to cart
   - "inStock": false  → shows a "Sold Out" badge, greys out the
     photo, and disables the Add to Cart button (on both the
     collection grid card and the product page). The product stays
     visible on the site, it just can't be ordered.
   - To mark something out of stock, just flip it to false and save.
     No other code needs to change.

   4. Put the actual photo files in the /images folder with the
      matching filenames
   5. Save — it will appear on the site automatically, no other
      code needs to change
   ========================================================= */

const PRODUCTS = [
  {
    id: "aby-001",
    name: "Taupe beige pearl red buttons abaya",
    price: 3200,
    originalPrice: 4000,
    image: "images/abaya-01.png",
    images: [
    "images/abaya-01.png",
    "images/abaya-01-back.png",
    "images/abaya-01-side.png",
    "images/abaya-01-detail.png"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    category: "Everyday",
    description: "Weightless nida crepe, cut for full days on your feet."
  },
  {
    id: "aby-002",
    name: "Emerald green abaya",
    price: 3860,
    originalPrice: 5000,
    image: "images/abaya-02.png",
    images: ["images/abaya-02.png"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    category: "Occasion",
    description: "Hand-embroidered cuffs, silk lining, for evenings that matter."
  },
  {
    id: "aby-003",
    name: "Twin sister collection.(Mint sage green abaya)",
    price: 3750,
    originalPrice: 4900,
    image: "images/abaya-03.png",
    images: ["images/abaya-03.png"],
    sizes: ["S", "M", "L"],
    inStock: true,
    category: "Kaftan",
    description: "Matching underscarf included, cut looser through the sleeve."
  },
  {
    id: "aby-004",
    name: "Blush pink abaya",
    price: 4500,
    originalPrice: 5500,
    image: "images/abaya-04.png",
    images: ["images/abaya-04.png"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    category: "Prayer",
    description: "Full-coverage comfort, made for daily prayer and travel."
  },
  {
    id: "aby-005",
    name: "Premium blue georgette frock abaya",
    price: 4500,
    originalPrice: 5500,
    image: "images/abaya-05.png",
    images: ["images/abaya-05.png"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    category: "Prayer",
    description: "Full-coverage comfort, made for daily prayer and travel."
  },
  {
    id: "aby-006",
    name: "Dusty pink umbrella abaya",
    price: 6000,
    originalPrice: 6000,
    image: "images/abaya-06.png",
    images: [
    "images/abaya-06.png",
    "images/abaya-06-back.png",
    "images/abaya-06-side.png",
    "images/abaya-06-detail.png"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    category: "Everyday",
    description: "Weightless nida crepe, cut for full days on your feet."
  },
  {
    id: "aby-007",
    name: "Taupe beige pearl red buttons abaya",
    price: 3200,
    originalPrice: 4000,
    image: "images/abaya-07.png",
    images: [
    "images/abaya-07.png",
    "images/abaya-07-back.png",
    "images/abaya-07-side.png",
    "images/abaya-07-detail.png"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    category: "Everyday",
    description: "Weightless nida crepe, cut for full days on your feet."
  },
  {
    id: "aby-008",
    name: "Taupe beige pearl red buttons abaya",
    price: 3200,
    originalPrice: 4000,
    image: "images/abaya-08.png",
    images: [
    "images/abaya-08.png",
    "images/abaya-08-back.png",
    "images/abaya-08-side.png",
    "images/abaya-08-detail.png"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    category: "Everyday",
    description: "Weightless nida crepe, cut for full days on your feet."
  },
  {
    id: "aby-009",
    name: "Off white laced embroidered abaya",
    price: 5999,
    originalPrice: 5999,
    image: "images/abaya-09.png",
    images: [
    "images/abaya-09.png",
    "images/abaya-09-back.png",
    "images/abaya-09-side.png",
    "images/abaya-09-detail.png"],
    sizes: ["S", "M", "L", "XL"],
    inStock: false,
    category: "Everyday",
    description: "Weightless nida crepe, cut for full days on your feet."
  },
  {
    id: "aby-010",
    name: "Brown Royale",
    price: 5800,
    originalPrice: 7500,
    image: "images/abaya-10.png",
    images: [
    "images/abaya-10.png",
    "images/abaya-10-back.png",
    "images/abaya-10-side.png",
    "images/abaya-10-detail.png"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    category: "Everyday",
    description: "Weightless nida crepe, cut for full days on your feet."
  },
  // Add abayas 5–20 here, following the same pattern.
];
