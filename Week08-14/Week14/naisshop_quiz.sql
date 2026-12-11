DROP DATABASE IF EXISTS naisshop;
CREATE DATABASE naisshop;
USE naisshop;

CREATE TABLE users (
    user_id CHAR(4) PRIMARY KEY,
    full_name VARCHAR(50) NOT NULL,
    email VARCHAR(50) NOT NULL UNIQUE,
    city VARCHAR(30) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE sellers (
    seller_id CHAR(3) PRIMARY KEY,
    shop_name VARCHAR(50) NOT NULL,
    city VARCHAR(30) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE products (
    product_id CHAR(4) PRIMARY KEY,
    seller_id CHAR(3) NOT NULL,
    product_name VARCHAR(50) NOT NULL,
    kategori VARCHAR(30) NOT NULL,
    price INT NOT NULL,
    stock INT NOT NULL,
    FOREIGN KEY (seller_id) REFERENCES sellers(seller_id)
) ENGINE=InnoDB;

CREATE TABLE orders (
    order_id CHAR(6) PRIMARY KEY,
    user_id CHAR(4) NOT NULL,
    order_date DATE NOT NULL,
    status_pesanan VARCHAR(10) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
) ENGINE=InnoDB;

CREATE TABLE order_items (
    order_id CHAR(6) NOT NULL,
    product_id CHAR(4) NOT NULL,
    qty INT NOT NULL,
    harga_saat_beli INT NOT NULL,
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
) ENGINE=InnoDB;

INSERT INTO users VALUES
('U001', 'Ayu Lestari', 'ayu@mail.com', 'Tangerang'),
('U002', 'Budi Santoso', 'budi@mail.com', 'Jakarta'),
('U003', 'Citra Dewi', 'citra@mail.com', 'Bandung'),
('U004', 'Dimas Pratama', 'dimas@mail.com', 'Tangerang'),
('U005', 'Eka Putri', 'eka@mail.com', 'Surabaya'),
('U006', 'Fajar Nugroho', 'fajar@mail.com', 'Jakarta'),
('U007', 'Gita Maharani', 'gita@mail.com', 'Bandung'),
('U008', 'Hendra Wijaya', 'hendra@mail.com', 'Medan');

INSERT INTO sellers VALUES
('S01', 'TechNais Official', 'Jakarta'),
('S02', 'Gaya Kita', 'Bandung'),
('S03', 'Glow Up Store', 'Surabaya'),
('S04', 'Rumah Rapi', 'Tangerang');

INSERT INTO products VALUES
('P001', 'S01', 'Earbuds Wireless NX1', 'Elektronik', 350000, 40),
('P002', 'S01', 'Powerbank 20000mAh', 'Elektronik', 280000, 60),
('P003', 'S01', 'Smartwatch Fit Pro', 'Elektronik', 900000, 15),
('P004', 'S02', 'Kemeja Flanel Oversize', 'Fashion', 150000, 80),
('P005', 'S02', 'Sneakers Canvas Putih', 'Fashion', 240000, 50),
('P006', 'S02', 'Tote Bag Kanvas', 'Fashion', 60000, 120),
('P007', 'S03', 'Serum Vitamin C', 'Kecantikan', 95000, 100),
('P008', 'S03', 'Sunscreen SPF 50', 'Kecantikan', 75000, 150),
('P009', 'S04', 'Rak Sepatu 5 Susun', 'Rumah Tangga', 180000, 30),
('P010', 'S04', 'Set Kotak Makan', 'Rumah Tangga', 85000, 70);

INSERT INTO orders VALUES
('ORD001', 'U001', '2026-12-11', 'DELIVERED'),
('ORD002', 'U002', '2026-12-11', 'SHIPPED'),
('ORD003', 'U003', '2026-12-12', 'PAID'),
('ORD004', 'U004', '2026-12-12', 'PAID'),
('ORD005', 'U001', '2026-12-12', 'SHIPPED'),
('ORD006', 'U005', '2026-12-12', 'BATAL'),
('ORD007', 'U006', '2026-12-12', 'PAID'),
('ORD008', 'U007', '2026-12-12', 'PAID'),
('ORD009', 'U002', '2026-12-12', 'SHIPPED'),
('ORD010', 'U008', '2026-12-13', 'PAID'),
('ORD011', 'U004', '2026-12-13', 'PAID'),
('ORD012', 'U003', '2026-12-13', 'BATAL');

INSERT INTO order_items VALUES
('ORD001', 'P004', 1, 150000),
('ORD001', 'P006', 2, 60000),
('ORD002', 'P007', 2, 95000),
('ORD003', 'P001', 1, 299000),
('ORD003', 'P008', 2, 65000),
('ORD004', 'P003', 1, 799000),
('ORD005', 'P002', 2, 249000),
('ORD005', 'P007', 1, 85000),
('ORD006', 'P005', 1, 199000),
('ORD007', 'P004', 2, 129000),
('ORD007', 'P005', 1, 199000),
('ORD008', 'P008', 3, 65000),
('ORD008', 'P006', 2, 49000),
('ORD009', 'P001', 2, 299000),
('ORD010', 'P009', 1, 180000),
('ORD010', 'P010', 2, 85000),
('ORD011', 'P010', 1, 85000),
('ORD012', 'P002', 1, 280000);

savepoint soal_awal;

--1. update price 50% category electronic, savepoint diskon_elektronik, 20% price disc fashion, savepoint diskon_fashion. uabh seluruh stock jadi 0, rollback diskon_elektronik
SET autocommit = 0;

update products set price = 0.5 * price
where kategori LIKE 'Elektronik';

savepoint diskon_elektronik;

update products set price = 0.8 * price
where kategori LIKE 'Fashion';

savepoint diskon_fashion;

update products set stock = 0;

ROLLBACK TO SAVEPOINT diskon_elektronik;

--2. create view laporan_tanggal berisi tanggal, jumlah pesanan, total pendapatan
create view laporan_tanggal as
select date_FORMAT(o.order_date, '%Y %M %d') as tanggal,
COUNT(distinct o.order_id) as jumlah_pesanan,
SUM(i.qty * i.harga_saat_beli) as total_pendapatan
from orders o 
join order_items i on o.order_id = i.order_id
where NOT o.status_pesanan = 'BATAL'
group by o.order_date;
drop view laporan_tanggal;
select * from laporan_tanggal;

--3. buat user manager_ucup, intern_asep
create user 'manager_ucup'@'localhost' identified by 'ucup1212';
create user 'intern_asep'@'localhost' identified by 'asep1212';

grant select on naisshop.laporan_tanggal to 'manager_ucup'@'localhost' with grant option;

grant select on naisshop.laporan_tanggal to 'intern_asep'@'localhost';

show grants for 'manager_ucup'@'localhost';
show grants for 'intern_asep'@'localhost';

revoke select on naisshop.laporan_tanggal from 'intern_asep'@'localhost';

-- 4. delmitier
delimiter //
create Procedure hitung_poin(in n_order_id char(6))
begin
declare stats VARCHAR(10);
DECLARE total int default 0;
declare persen int;

select status_pesanan into stats
from orders where order_id = n_order_id;

select COALESCE(SUM(qty * harga_saat_beli), 0) INTO total
from order_items where order_id = n_order_id;

if stats = "BATAL" THEN
set persen = 0;
elseif total <= 500000 THEN
set persen = 2;
else
set persen = 5;
end if;

select n_order_id as `Order ID`,
total as `Total Belanja`,
concat(persen, '%') as Persentase,
floor(total * persen / 100) as Poin;
end //
delimiter ;

call hitung_poin('ORD004');

