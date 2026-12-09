/****************************************************
 * MongoDB Lab Week 13
 * Jalankan di mongosh
 ****************************************************/

// 0) BUAT / RESET DATABASE
// use ecommerce_lab13;
// db.customers.drop();
// db.products.drop();
// db.orders.drop();

// 1) CUSTOMERS
const customers = [
  {
    _id: ObjectId(),
    name: "Alice Johnson",
    email: "alice@gmail.com",
    address: { city: "Jakarta", zip: "12345" },
    phones: ["081234567890", "081298765432"],
  },
  {
    _id: ObjectId(),
    name: "Bob Smith",
    email: "bob@outlook.com",
    address: { city: "Bandung", zip: "40123" },
    phones: ["082233445566"],
  },
  {
    _id: ObjectId(),
    name: "Charlie Brown",
    email: "charlie@yahoo.com",
    address: { city: "Jakarta", zip: "12560" },
    phones: ["083344556677", "083355577799"],
  },
  {
    _id: ObjectId(),
    name: "Diana Evans",
    email: "diana@gmail.com",
    address: { city: "Surabaya", zip: "60231" },
    phones: ["084455667788"],
  },
  {
    _id: ObjectId(),
    name: "Evan Thomas",
    email: "evan@company.co.id",
    address: { city: "Bandung", zip: "40211" },
    phones: ["085566778899", "085500112233", "085512341234"],
  },
  {
    _id: ObjectId(),
    name: "Farah Rahma",
    email: "farah.rahma@gmail.com",
    address: { city: "Yogyakarta", zip: "55123" },
    phones: ["086677889900"],
  },
];
db.customers.insertMany(customers);

// 2) PRODUCTS
const products = [
  {
    _id: ObjectId(),
    name: "Laptop Pro 14",
    category: "Electronics",
    price: 15000000,
    stock: 10,
    tags: ["tech", "computer", "device"],
  },
  {
    _id: ObjectId(),
    name: "Smartphone X",
    category: "Electronics",
    price: 7000000,
    stock: 20,
    tags: ["tech", "mobile"],
  },
  {
    _id: ObjectId(),
    name: "Tablet Air",
    category: "Electronics",
    price: 4500000,
    stock: 15,
    tags: ["tech", "tablet"],
  },
  {
    _id: ObjectId(),
    name: "Wireless Headset",
    category: "Electronics",
    price: 1200000,
    stock: 30,
    tags: ["audio", "device"],
  },
  {
    _id: ObjectId(),
    name: "Running Shoes",
    category: "Fashion",
    price: 900000,
    stock: 25,
    tags: ["sport", "fashion"],
  },
  {
    _id: ObjectId(),
    name: "Jacket Windbreaker",
    category: "Fashion",
    price: 650000,
    stock: 18,
    tags: ["outerwear", "fashion"],
  },
  {
    _id: ObjectId(),
    name: "Coffee Beans 1kg",
    category: "Groceries",
    price: 220000,
    stock: 40,
    tags: ["coffee", "food"],
  },
  {
    _id: ObjectId(),
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 1800000,
    stock: 12,
    tags: ["tech", "keyboard"],
  },
];
db.products.insertMany(products);

// helper maps (agar mudah refer product & customer by name)
const byProduct = Object.fromEntries(products.map((p) => [p.name, p._id]));
const byCustomer = Object.fromEntries(customers.map((c) => [c.name, c._id]));

// 3) ORDERS
//   - Variasikan status: completed / pending / cancelled
//   - Pastikan ada items dengan quantity > 2 (untuk $elemMatch)
//   - Tanggal di tahun 2024 untuk latihan agregasi per-bulan
const orders = [
  {
    _id: ObjectId(),
    customer_id: byCustomer["Alice Johnson"],
    order_date: ISODate("2024-01-15T10:20:00Z"),
    items: [
      { product_id: byProduct["Laptop Pro 14"], quantity: 1, price: 15000000 },
      {
        product_id: byProduct["Wireless Headset"],
        quantity: 2,
        price: 1200000,
      },
    ],
    status: "completed",
  },
  {
    _id: ObjectId(),
    customer_id: byCustomer["Bob Smith"],
    order_date: ISODate("2024-02-05T08:10:00Z"),
    items: [
      { product_id: byProduct["Coffee Beans 1kg"], quantity: 5, price: 220000 },
      { product_id: byProduct["Running Shoes"], quantity: 1, price: 900000 },
    ],
    status: "completed",
  },
  {
    _id: ObjectId(),
    customer_id: byCustomer["Charlie Brown"],
    order_date: ISODate("2024-03-21T14:00:00Z"),
    items: [
      { product_id: byProduct["Smartphone X"], quantity: 1, price: 7000000 },
    ],
    status: "pending",
  },
  {
    _id: ObjectId(),
    customer_id: byCustomer["Diana Evans"],
    order_date: ISODate("2024-04-02T09:35:00Z"),
    items: [
      { product_id: byProduct["Tablet Air"], quantity: 2, price: 4500000 },
      {
        product_id: byProduct["Mechanical Keyboard"],
        quantity: 1,
        price: 1800000,
      },
    ],
    status: "completed",
  },
  {
    _id: ObjectId(),
    customer_id: byCustomer["Evan Thomas"],
    order_date: ISODate("2024-05-18T12:25:00Z"),
    items: [
      { product_id: byProduct["Running Shoes"], quantity: 3, price: 900000 }, // qty > 2
      {
        product_id: byProduct["Jacket Windbreaker"],
        quantity: 1,
        price: 650000,
      },
    ],
    status: "completed",
  },
  {
    _id: ObjectId(),
    customer_id: byCustomer["Alice Johnson"],
    order_date: ISODate("2024-06-07T16:50:00Z"),
    items: [
      { product_id: byProduct["Coffee Beans 1kg"], quantity: 2, price: 220000 },
    ],
    status: "cancelled",
  },
  {
    _id: ObjectId(),
    customer_id: byCustomer["Farah Rahma"],
    order_date: ISODate("2024-08-11T11:00:00Z"),
    items: [
      {
        product_id: byProduct["Wireless Headset"],
        quantity: 1,
        price: 1200000,
      },
      {
        product_id: byProduct["Mechanical Keyboard"],
        quantity: 1,
        price: 1800000,
      },
    ],
    status: "completed",
  },
  {
    _id: ObjectId(),
    customer_id: byCustomer["Charlie Brown"],
    order_date: ISODate("2024-10-03T18:40:00Z"),
    items: [
      { product_id: byProduct["Tablet Air"], quantity: 3, price: 4500000 }, // qty > 2
      {
        product_id: byProduct["Coffee Beans 1kg"],
        quantity: 10,
        price: 220000,
      }, // qty > 2
    ],
    status: "completed",
  },
  {
    _id: ObjectId(),
    customer_id: byCustomer["Evan Thomas"],
    order_date: ISODate("2024-11-22T07:15:00Z"),
    items: [
      { product_id: byProduct["Smartphone X"], quantity: 2, price: 7000000 },
    ],
    status: "pending",
  },
  {
    _id: ObjectId(),
    customer_id: byCustomer["Bob Smith"],
    order_date: ISODate("2024-12-05T13:05:00Z"),
    items: [
      { product_id: byProduct["Laptop Pro 14"], quantity: 1, price: 15000000 },
      { product_id: byProduct["Running Shoes"], quantity: 2, price: 900000 },
    ],
    status: "completed",
  },
];
db.orders.insertMany(orders);

// 4) OPSIONAL: CEK ISI SINGKAT
// db.customers.find().pretty();
// db.products.find().pretty();
// db.orders.find().pretty();

// JAWABAN
// 2.Tampilkan semua produk hanya menampilkan name, price, dan stock
db.products.find({}, {name: 1, price: 1, stock: 1, _id: 0});

//3. Tampilkan customer yang tinggal di kota “Jakarta”
db.customers.find({"address.city": "Jakarta"}, {_id: 0});

//4. Cari produk dengan harga lebih dari 5 juta dan kategori “Electronics”.
db.products.find({
  $and: [
    {price : {$gt: 5000000}},
    {category: "Electronics"}
  ]
}, {_id: 0});

//5. Cari seluruh customer yang memiliki phone number lebih dari satu.
db.customers.find({"phones.1": {$exists: true}}, {_id: 0}); //cara 1

db.customers.find({$expr: {$gt: [{$size: "$phones"}, 1]}}, {_id: 0}); //cara 2

//6.Cari produk yang namanya mengandung kata “lap” (case insensitive)
db.products.find({name: {$regex: "lap", $options: "i"}}) //cara 1 make regex

db.products.find({name: /lap/i}) //cara 2 make literal
//notes: "i" == case insensitive /^lap/ (berawalan) /lap$/ (berakhiran

//7. Cari semua produk yang category-nya termasuk salah satu dari: ["Electronics", "Fashion"].
/*db.products.find({
  $or: [
    {category: "Electronics"},
    {category: "Fashion"}
  ]
}, {_id: 0})*/

db.products.find({
  category: { $in: ["Electronics", "Fashion"]}
}, { _id: 0 })

//8. Cari order yang statusnya bukan “completed”
db.orders.find({
  status: {$ne: "completed"}
}, {_id: 0, order_date: 0, "items.product_id": 0});

//9. Cari produk dengan harga antara 2–10 juta
db.products.find({
  price: { $gte: 2000000, $lte: 10000000 }
}, { _id: 0 })


//10. Cari customer yang email-nya menggunakan domain Gmail ($regex)
db.customers.find({
  email: {$regex: "gmail\\.com$", $options:"i"}
}, {_id: 0})

//11. Tampilkan customer yang tinggal di kota “Bandung” dan kode ZIP berawalan “40”.
db.customers.find({
  "address.city": "Bandung", "address.zip":/^40/ 
}, {_id: 0})

//12. Cari produk yang memiliki tag “tech
db.products.find({
  tags : "tech"
})

//13.Cari order yang memiliki item dengan quantity > 2. (Hint: $elemMatch)
db.orders.find({
  items: {$elemMatch: {quantity: {$gt: 2}}}
}, {_id: 0})

//14. Buat index pada field email di collection customers
db.customers.createIndex({email: 1}, {unique: true})

//15. ampilkan seluruh index yang ada pada collection tersebu
db.customers.getIndexes()

//16. Jelaskan apa perubahan yang terjadi ketika query menggunakan email sebelum dan sesudah index gunakan .explain() untuk membandingkan. (Write short answer)
db.customers.dropIndex("email_1")// belum ada indexing

db.customers.find({ email: "alice@gmail.com" }).explain("executionStats")

db.customers.createIndex({email: 1}, {unique: true})// bikin indexing

db.customers.find({ email: "alice@gmail.com" }).explain("executionStats")

/*Short answer:
  Sebelum dibuat index, mongodb menggunakan COLLSCAn yang harus memeriksa seluruh 6 document dalam collection untuk menemukan 1 data yang cocok.
  Setelah bikin index, mongodb menggunakan EXPRESS_IXSCAN yaitu index scan jadi langsung lompat melalui B-Tree dan hanya membuka 1 document yang sesuai,
  jadi pencarian lebih efisien */

//17. Hitung total jumlah order yang dilakukan setiap customer
db.customers.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "customer_id",
      as: "list_orders"
    }
  },

  {
    $project: {
      _id: 0, name: 1, total_orders: {$size: "$list_orders"}
    }
  }
])

//18. Hitung total revenue (omset) dari semua order
db.orders.aggregate([
  {
    $unwind: "$items"
  },
  {
    $group: {
      _id: null,
      total_revenue: {
        $sum: { $multiply: ["$items.price", "$items.quantity"] }
      }
    }
  },
  {
    $project: {
      _id: 0,
      total_revenue: 1
    }
  }
])

//19. Hitung total item terjual per category produk. (JOIN via $lookup required
db.orders.aggregate([
  {
    $unwind: "$items"
  },
  {
    $lookup: {
      from: "products",
      localField: "items.product_id",
      foreignField: "_id",
      as: "product_info"
    }
  },
  {
    $unwind: "$product_info"
  },
  {
    $group: {
      _id: "$product_info.category",
      total_sold: { $sum: "$items.quantity" }
    }
  },
  {
    $project: {
      _id: 0,
      category: "$_id",
      total_sold: "$total_sold"
    }
  }
])

//20. Tampilkan 3 produk dengan penjualan tertinggi (best-selling products)
db.orders.aggregate([
  {
    $unwind: "$items"
  },

  {
    $lookup: {
      from: "products",
      localField: "items.product_id",
      foreignField: "_id",
      as: "product_info"
    }
  },

  {
    $unwind: "$product_info"
  },

  {
    $group: {
      _id: "$product_info.name",
      total_sold: {$sum: "$items.quantity"}
    }
  },

  {
    $sort: {total_sold: -1}
  },

  {
    $limit: 3
  },

  {
    $project: {
      _id: 0,
      product_name: "$_id",
      total_sold: "$total_sold"
    }
  }
])

//21.Buat pipeline untuk menunjukkan total revenue per bulan di tahun 2024 dalam format:
//{ month: "Oct", total_revenue: 125000000 }
db.orders.aggregate([
  // 1. Saring hanya order yang terjadi di tahun 2024
  {
    $match: {
      order_date: {
        $gte: ISODate("2024-01-01T00:00:00Z"),
        $lt: ISODate("2025-01-01T00:00:00Z")
      }
    }
  },
  // 2. Bongkar array items di setiap order
  {
    $unwind: "$items"
  },
  // 3. Kelompokkan berdasarkan nomor bulan (1-12) dan hitung total revenue-nya
  {
    $group: {
      _id: { $month: "$order_date" },
      month: {
        $first: {
          $dateToString: { format: "%b", date: "$order_date" }
        }
      },
      total_revenue: {
        $sum: { $multiply: ["$items.price", "$items.quantity"] }
      }
    }
  },
  // 4. Urutkan dari Januari (1) sampai Desember (12)
  {
    $sort: { _id: 1 }
  },
  // 5. Rapikan output sesuai format soal
  {
    $project: {
      _id: 0,
      month: "$month",
      total_revenue: "$total_revenue"
    }
  }
])
