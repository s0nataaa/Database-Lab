//nambah 3 buku baru, judul bebas buku 1 dan 2 tahun penerbitnya sama, yang 3 terbit tahun 1900an 
use('163633_toko_buku');

db.buku.insertMany([
    { judul: "Narnia", penulis: "C.S Lewis", tahun: 2007, stok: 10 },
    { judul: "Madilog", penulis: "Tan Malaka", tahun: 2007, stok: 5 },
    { judul: "7 Besar Dosa Soeharto", penulis: "Bambang Susilo", tahun: 1998, stok: 8 }
]);

db.buku.find({
$or : [
    {tahun : {$lt : 2000}},
    {tahun : {$eq : 2024}}
]   
})

db.pelanggan.insertOne(
    { nama: "Paul Atreides", email: "paul@email.com", buku_dibeli: ["Belajar MongoDB", 'Steve Jobs', '7 Besar Dosa Soeharto'] }
)

db.buku.updateOne(
    {judul : "Pemrograman Java"},
    {$set : {stok : 60}}
)

db.pelanggan.insertOne(
    { nama: "Peter Parker", email: "parker@email.com"}
)

db.buku.find(
    {tahun : {$lt : 2000}}
)

db.pelanggan.updateOne(
    {nama : 'Peter Parker'},
    {$set : {buku_dibeli : '7 Besar Dosa Soeharto'}}
)

db.buku.find(
    {tahun : {$gt : 2015}}
)

db.buku.updateOne(
    {tahun : {$gt : 2015}},
    {$unset : {tahun : ""}}
)

db.buku.deleteMany (
    {tahun : {$gt : 2015}}
)

db.buku.insertOne(
    {judul: "Marvel Doomsday", penulis: "Stan Lee", tahun: 2010, stok: 12}
)

db.pelanggan.find()