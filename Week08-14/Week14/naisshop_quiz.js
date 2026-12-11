db.catalog.drop();
db.reviews.drop();
db.user_profiles.drop();

//use naisshop;

db.catalog.insertMany([
  { product_id: "P001", name: "Earbuds Wireless NX1", category: "Elektronik",
    attributes: { battery_hours: 24, bluetooth: "5.3", colors: ["Hitam", "Putih"] },
    tags: ["audio", "wireless", "promo1212"] },
  { product_id: "P002", name: "Powerbank 20000mAh", category: "Elektronik",
    attributes: { capacity_mah: 20000, fast_charging: true },
    tags: ["charger", "promo1212"] },
  { product_id: "P003", name: "Smartwatch Fit Pro", category: "Elektronik",
    attributes: { screen_inch: 1.8, waterproof: "IP68", sensors: ["heart rate", "SpO2"] },
    tags: ["wearable"] },
  { product_id: "P004", name: "Kemeja Flanel Oversize", category: "Fashion",
    attributes: { sizes: ["M", "L", "XL"], material: "Katun flanel" },
    tags: ["pria", "casual"] },
  { product_id: "P005", name: "Sneakers Canvas Putih", category: "Fashion",
    attributes: { sizes: [38, 39, 40, 41, 42], material: "Kanvas" },
    tags: ["sepatu", "unisex"] },
  { product_id: "P006", name: "Tote Bag Kanvas", category: "Fashion",
    attributes: { dimension_cm: { p: 40, l: 10, t: 35 }, material: "Kanvas 12oz" },
    tags: ["tas", "promo1212"] },
  { product_id: "P007", name: "Serum Vitamin C", category: "Kecantikan",
    attributes: { volume_ml: 20, skin_type: ["normal", "berminyak"] },
    tags: ["skincare"] },
  { product_id: "P008", name: "Sunscreen SPF 50", category: "Kecantikan",
    attributes: { volume_ml: 50, spf: 50, pa: "++++" },
    tags: ["skincare", "promo1212"] },
  { product_id: "P009", name: "Rak Sepatu 5 Susun", category: "Rumah Tangga",
    attributes: { material: "Besi", levels: 5 },
    tags: ["rak", "organizer"] },
  { product_id: "P010", name: "Set Kotak Makan", category: "Rumah Tangga",
    attributes: { pieces: 3, microwave_safe: true },
    tags: ["dapur", "bpa-free"] }
]);

db.reviews.insertMany([
  { review_id: "R001", product_id: "P001",
    buyer: { user_id: "U003", name: "Citra Dewi", city: "Bandung" },
    rating: 5, comment: "Suara jernih, bass mantap!",
    media: [ { type: "image", url: "r001_1.jpg", flagged: false } ],
    replies: [], created_at: ISODate("2026-12-14T08:15:00Z") },
  { review_id: "R002", product_id: "P001",
    buyer: { user_id: "U002", name: "Budi Santoso", city: "Jakarta" },
    rating: 2, comment: "Earbuds kiri mati setelah 2 hari, sepertinya barang rusak",
    media: [ { type: "image", url: "r002_1.jpg", flagged: false },
             { type: "video", url: "r002_2.mp4", flagged: false } ],
    replies: [], created_at: ISODate("2026-12-14T10:02:00Z") },
  { review_id: "R003", product_id: "P003",
    buyer: { user_id: "U004", name: "Dimas Pratama", city: "Tangerang" },
    rating: 5, comment: "Smartwatch akurat dan baterai awet",
    media: [], replies: [], created_at: ISODate("2026-12-14T12:30:00Z") },
  { review_id: "R004", product_id: "P006",
    buyer: { user_id: "U001", name: "Ayu Lestari", city: "Tangerang" },
    rating: 4, comment: "Kanvasnya tebal, muat laptop",
    media: [ { type: "image", url: "r004_1.jpg", flagged: false } ],
    replies: [], created_at: ISODate("2026-12-13T09:45:00Z") },
  { review_id: "R005", product_id: "P006",
    buyer: { user_id: "U007", name: "Gita Maharani", city: "Bandung" },
    rating: 1, comment: "Jahitan lepas, barang rusak saat datang",
    media: [ { type: "image", url: "r005_1.jpg", flagged: false } ],
    replies: [], created_at: ISODate("2026-12-14T15:20:00Z") },
  { review_id: "R006", product_id: "P008",
    buyer: { user_id: "U003", name: "Citra Dewi", city: "Bandung" },
    rating: 5, comment: "Ringan dan tidak lengket",
    media: [], replies: [], created_at: ISODate("2026-12-14T19:05:00Z") },
  { review_id: "R007", product_id: "P008",
    buyer: { user_id: "U007", name: "Gita Maharani", city: "Bandung" },
    rating: 2, comment: "Sepertinya produk palsu, kemasan berbeda",
    media: [ { type: "image", url: "r007_1.jpg", flagged: false } ],
    replies: [], created_at: ISODate("2026-12-14T20:40:00Z") },
  { review_id: "R008", product_id: "P010",
    buyer: { user_id: "U004", name: "Dimas Pratama", city: "Tangerang" },
    rating: 4, comment: "Tutupnya rapat, tidak bocor",
    media: [ { type: "image", url: "r008_1.jpg", flagged: false } ],
    replies: [], created_at: ISODate("2026-12-15T07:10:00Z") },
  { review_id: "R009", product_id: "P010",
    buyer: { user_id: "U008", name: "Hendra Wijaya", city: "Medan" },
    rating: 2, comment: "Tutupnya rusak",
    media: [ { type: "image", url: "r009_1.jpg", flagged: false } ],
    replies: [], created_at: ISODate("2026-12-15T11:00:00Z") },
  { review_id: "R010", product_id: "P001",
    buyer: { user_id: "U001", name: "Ayu Lestari", city: "Tangerang" },
    rating: 4, comment: "Mantap",
    media: [], replies: [], created_at: ISODate("2026-12-15T13:25:00Z") }
]);

db.user_profiles.insertOne({
  user_id: "U001", name: "Ayu Lestari", tier: "Silver",
  total_reviews: 1, favorite_categories: ["Fashion"],
  joined_at: ISODate("2025-03-01T00:00:00Z")
});

// 1. 
db.user_profiles.updateOne (
  { user_id: "U008" },

  {
    $inc: { total_reviews: 1 },
    $addToSet: { favorite_categories: "Rumah Tangga" },
    $setOnInsert: {
      name: "Hendra Wijaya",
      tier: "Bronze",
      joined_at: ISODate("2026-12-15T00:00:00Z")
    }
  },

  { upsert: true }
);

db.user_profiles.updateOne (
  { user_id: "U001" },

  {
    $inc: { total_reviews: 1 },
    $addToSet: { favorite_categories: "Elektronik" },
    $setOnInsert: {
      name: "Ayu Lestari",
      tier: "Bronze",
      joined_at: ISODate("2026-12-15T00:00:00Z")
    }
  },

  { upsert: true }
);

db.user_profiles.find({},{_id: 0})

//2. 
db.reviews.find({},{_id: 0})

db.reviews.updateOne (
  {review_id: 'R007', 'media.url': 'r007_1.jpg'},

  {$set: {"media.$.flagged": true}}
)

db.review.find({review_id: 'R007'}, {media: 1, _id: 0})


//3. 
db.reviews.find({

}, {_id: 0})

//4. 
db.catalog.aggregate({
  {
    $lookup: {

    }
  }
})

//5. 
db.reviews.createIndex({
  product_id: 1
})

db.reviews.find({
  product_id: "P001"}).explain("executionStats")