-- ============================================================
--  Tail Town — MySQL Database Schema
--  Run this in MySQL Workbench before starting the server
-- ============================================================

CREATE DATABASE IF NOT EXISTS tail_town;
USE tail_town;

-- -----------------------------------------------------------
-- 1. PRODUCTS
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
  id         INT PRIMARY KEY,
  name       VARCHAR(255)  NOT NULL,
  category   ENUM('dogfood','catfood','treat','toy','grooming') NOT NULL,
  price      DECIMAL(10,2) NOT NULL,
  img        TEXT          NOT NULL,
  stock      INT           NOT NULL DEFAULT 100,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------
-- 2. CUSTOMERS  (created on first order)
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS customers (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(150)  NOT NULL,
  phone      VARCHAR(20)   NOT NULL,
  address    TEXT          NOT NULL,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------
-- 3. ORDERS
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  customer_id     INT           NOT NULL,
  subtotal        DECIMAL(10,2) NOT NULL,
  delivery_charge DECIMAL(10,2) NOT NULL DEFAULT 40.00,
  total           DECIMAL(10,2) NOT NULL,
  payment_method  ENUM('upi','cod') NOT NULL,
  upi_id          VARCHAR(100)  NULL,          -- filled for UPI orders
  status          ENUM('placed','confirmed','out_for_delivery','delivered','cancelled')
                  NOT NULL DEFAULT 'placed',
  created_at      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- -----------------------------------------------------------
-- 4. ORDER ITEMS
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS order_items (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  order_id   INT           NOT NULL,
  product_id INT           NOT NULL,
  qty        INT           NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id)   REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- -----------------------------------------------------------
-- 5. CONTACT MESSAGES
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_messages (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(150) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  message    TEXT         NOT NULL,
  created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------
-- 6. SEED — Products (all 60 from app.js)
-- -----------------------------------------------------------
INSERT IGNORE INTO products (id, name, category, price, img) VALUES
-- Dog Food
(1,  'Pedigree Adult Chicken & Veg Dry Dog Food (3 kg)',       'dogfood', 494,  'https://zigly.com/cdn/shop/files/OTRFO1385.jpg'),
(2,  'Drools Chicken & Egg Adult Dog Food (1 kg)',             'dogfood', 221,  'https://m.media-amazon.com/images/I/71ELhuy3tKL._SY879_.jpg'),
(3,  'Royal Canin Labrador Retriever Adult (3 kg)',            'dogfood', 1750, 'https://zigly.com/cdn/shop/files/OTRFO1812_dc575eac-5161-4c35-8578-ea8e306f96a5.jpg'),
(4,  'Farmina N&D Chicken & Pomegranate Dog (2.5 kg)',         'dogfood', 1899, 'https://zigly.com/cdn/shop/files/OTRFO1203_1200e7c1-9c2a-4340-985f-88bb5778fd06.jpg'),
(5,  'Purepet Meat & Rice Adult Dog Food (10 kg)',             'dogfood', 1649, 'https://m.media-amazon.com/images/I/61RzxB+TfcL._SX522_.jpg'),
(6,  'Orijen Puppy Large Breed (2 kg)',                        'dogfood', 2199, 'https://m.media-amazon.com/images/I/61wR6Sdyn4L._SX522_.jpg'),
(7,  'Pedigree Puppy Chicken & Milk (3 kg)',                   'dogfood', 630,  'https://zigly.com/cdn/shop/files/OTRFO1391.jpg'),
(8,  'Drools Focus Puppy Super Premium Food (4 kg)',           'dogfood', 1349, 'https://m.media-amazon.com/images/I/61B2wD5IjVL._SX522_.jpg'),
-- Cat Food
(9,  'Whiskas Ocean Fish Dry Cat Food (1.2 kg)',               'catfood', 385,  'https://zigly.com/cdn/shop/files/OTRFO1429_a00c4403-f9af-44af-a929-e8c73e0e98b5.jpg'),
(10, 'Drools Kitten Ocean Fish (1.2 kg)',                      'catfood', 349,  'https://m.media-amazon.com/images/I/41DRteKtMbL._SY300_SX300_QL70_FMwebp_.jpg'),
(11, 'Royal Canin Persian Adult Cat Food (2 kg)',              'catfood', 1850, 'https://zigly.com/cdn/shop/files/OTRFO1745.jpg'),
(12, 'Me-O Tuna Cat Food (3 kg)',                              'catfood', 899,  'https://zigly.com/cdn/shop/files/OTRFO16695.jpg'),
(13, 'Sheba Rich Premium Wet Cat Food (70 g)',                 'catfood', 70,   'https://zigly.com/cdn/shop/files/OTRFO1459_VIRTUAL-PACK_48.jpg'),
(14, 'Whiskas Kitten Ocean Fish (1.1 kg)',                     'catfood', 420,  'https://thepetproject.com/cdn/shop/files/Whiskas_Junior_Ocean_Fish_Milky_1.1kg.webp'),
(15, 'Farmina N&D Low Grain Cat Food (1.5 kg)',                'catfood', 1250, 'https://zigly.com/cdn/shop/files/OTRFO1229_56600a7e-7621-4833-9741-b4881fc11271.jpg'),
-- Treats
(16, 'Purepet Pressed Chew Bones Treat (160g)',                'treat',   157,  'https://thepetproject.com/cdn/shop/files/purepet_chew_bones_160g_e897_9b8f9d6f-8fb4-4658-ba95-5b0ebb0f116f.png'),
(17, 'JerHigh Chicken & Vegetable Treat (120g)',               'treat',   70,   'https://zigly.com/cdn/shop/files/OTRFO1564_VIRTUAL-PACK_48.jpg'),
(18, 'Dogsee Chew Himalayan Bars (100 g)',                     'treat',   199,  'https://zigly.com/cdn/shop/files/OTRFO2018.jpg'),
(19, 'Choostix Chicken Dog Treats (450 g)',                    'treat',   190,  'https://rukminim2.flixcart.com/image/300/300/jjsw4nk0/pet-treat/b/x/w/450-dog-choostix-lamb-choostix-original-imaf7akdjsd7catz.jpeg'),
(20, 'Pedigree Meat Jerky Stix (80 g)',                        'treat',   120,  'https://zigly.com/cdn/shop/files/PTSY24223.jpg'),
(21, 'Temptations Cat Treats Salmon (85 g)',                   'treat',   150,  'https://m.media-amazon.com/images/I/81Y6vXZ9WTL._SX522_.jpg'),
(22, 'Sheba Melty Cat Treats Tuna (48 g)',                     'treat',   99,   'https://supertails.com/cdn/shop/files/1_-_2025-04-16T191742.753_458c2258-0cb5-4052-94a2-61c9464c974a_600x.jpg'),
(23, 'Gnawlers Puppy Snack Bone (200 g)',                      'treat',   250,  'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSQkIWhLgkcnemdEELibZy8pbv41lR-8DITg8kGO-AH2kD6p7cHdbQ3GVEk2f46cR05EkMqYRPj-zmZKCTsGvnD1Jvy87luFan3OEV_X9Ih1UHlRFlSsMPH'),
-- Toys
(24, 'Squeaky Rubber Toy Bone',                                'toy',     299,  'https://indihopshop.com/cdn/shop/files/IMG_9765.jpg'),
(25, 'Interactive Treat Ball Toy',                             'toy',     349,  'https://www.cocoandpud.com.au/cdn/shop/files/Coco_PudInteractiveDogTreatBall-Aqua_1_30eaf83e-918e-43cb-9a19-6351520d4a10.png'),
(26, 'Catnip Toy for Cats',                                    'toy',     120,  'https://zigly.com/cdn/shop/files/OTRNF7673.jpg'),
(27, 'Rope Tug Toy (Medium)',                                  'toy',     180,  'https://m.media-amazon.com/images/I/61BqHFjKOYL.jpg'),
(28, 'Plush Duck Dog Toy',                                     'toy',     260,  'https://m.media-amazon.com/images/I/616pkJDaFdS.jpg'),
(29, 'Feather Wand Cat Toy',                                   'toy',     175,  'https://m.media-amazon.com/images/I/615Ccf+wziL.jpg'),
(30, 'Chew Rope Knot Ball',                                    'toy',     210,  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYzdC2tdAhszt5fTjTDhXr-Sau2cqGpWppsQ&s'),
-- Grooming (Dogs)
(31, 'Himalaya Erina Dog Shampoo (200 ml)',                    'grooming',220,  'https://m.media-amazon.com/images/I/515LnuSfU1L._SX522_.jpg'),
(32, 'Wahl Oatmeal Dog Shampoo (710 ml)',                      'grooming',849,  'https://supertails.com/cdn/shop/files/Frame_344684585_600x.png'),
(33, 'Petkin Jumbo Dog Wipes (100 pcs)',                       'grooming',499,  'https://www.abkgrooming.com/cdn/shop/products/5571new.png'),
(34, 'FURminator Deshedding Brush for Dogs (Large)',           'grooming',780,  'https://thepetproject.com/cdn/shop/files/Furminator-Comb-XL-Front_04953a24-ca84-4900-8b7e-e5d53267b005.jpg'),
(35, 'Captain Zack Tick Repellent Dog Spray (100 ml)',         'grooming',360,  'https://m.media-amazon.com/images/I/61EN9N52QmL._SX522_.jpg'),
(36, 'PetVogue Stainless Steel Nail Clipper for Dogs',         'grooming',299,  'https://m.media-amazon.com/images/I/51XIj8cJG-L._SX522_.jpg'),
(37, 'Pet Vogue Double Sided Dog Comb',                        'grooming',250,  'https://www.petoly.in/cdn/shop/files/OILPETPVO0072-1_1024x1024.jpg'),
(38, 'Wahl Slicker Brush for Dogs',                            'grooming',399,  'https://supertails.com/cdn/shop/files/Frame12031_3_600x.png'),
(39, 'Lozalo Conditioning Dog Shampoo (500 ml)',               'grooming',410,  'https://m.media-amazon.com/images/I/51ExNKIkJIL._SX522_.jpg'),
(40, 'Dogsee Natural Perfume Spray (100 ml)',                  'grooming',420,  'https://m.media-amazon.com/images/I/41OQjzhNckL._UF1000,1000_QL80_.jpg'),
(41, 'Petkin Deodorizing Spray for Dogs (120 ml)',             'grooming',380,  'https://m.media-amazon.com/images/I/61yE-PKMI7L._SX522_.jpg'),
(42, 'Captain Zack Paw Butter for Dogs (100 g)',               'grooming',325,  'https://m.media-amazon.com/images/I/71O0uJz33WL._UF1000,1000_QL80_.jpg'),
(43, 'Wahl Flea & Tick Shampoo (700 ml)',                      'grooming',799,  'https://supertails.com/cdn/shop/files/image_1888_600x.png'),
(44, 'Pets Empire Soft Bristle Dog Brush',                     'grooming',280,  'https://m.media-amazon.com/images/I/71dnQcVDjnL._UF1000,1000_QL80_.jpg'),
(45, 'FurMagic Dematting Comb for Dogs',                       'grooming',499,  'https://m.media-amazon.com/images/I/81LWkFN-k9L.jpg'),
-- Grooming (Cats)
(46, 'Himalaya Erina Cat Shampoo (200 ml)',                    'grooming',199,  'https://m.media-amazon.com/images/I/515LnuSfU1L._SX522_.jpg'),
(47, 'Petkin Kitty Wipes (30 pcs)',                            'grooming',299,  'https://m.media-amazon.com/images/I/61cKq8ZB8HL._UF1000,1000_QL80_.jpg'),
(48, 'FURminator Deshedding Tool for Cats (Medium)',           'grooming',2299, 'https://m.media-amazon.com/images/I/61kq1Gr4tEL._UF1000,1000_QL80_.jpg'),
(49, 'Captain Zack Cat Grooming Wipes (50 pcs)',               'grooming',349,  'https://m.media-amazon.com/images/I/71OTMcfvSDL._UF1000,1000_QL80_.jpg'),
(50, 'Wahl Waterless Cat Shampoo (210 ml)',                    'grooming',440,  'https://greenhawk.com/cdn/shop/files/CAT0503.jpg'),
(51, 'PetVogue Cat Nail Clipper',                              'grooming',270,  'https://m.media-amazon.com/images/I/61+AnAoJA0L._SX522_.jpg'),
(52, 'Lozalo Conditioning Cat Shampoo (200 ml)',               'grooming',260,  'https://m.media-amazon.com/images/I/51DgemkLb4L._UF1000,1000_QL80_.jpg'),
(53, 'PetVogue Cat Grooming Comb (Stainless Steel)',           'grooming',210,  'https://m.media-amazon.com/images/I/61kigoWSruL._SX522_PIbundle-2,TopRight,0,0_SX522SY488SH20_.jpg'),
(54, 'Pets Empire Cat Perfume Spray (100 ml)',                 'grooming',310,  'https://www.petsempire.in/cdn/shop/products/WhatsAppImage2022-12-30at11.31.41PM.jpg'),
(55, 'Cat Grooming Slicker Brush',                             'grooming',340,  'https://m.media-amazon.com/images/I/81CcSU4Jv-L._UF1000,1000_QL80_.jpg'),
(56, 'FurMagic Cat Dematting Comb',                            'grooming',480,  'https://m.media-amazon.com/images/I/81LWkFN-k9L.jpg'),
(57, 'PetVogue Cat Bath Gloves',                               'grooming',260,  'https://supertails.com/cdn/shop/files/GroomingShampoo_38888233-ac91-4967-b3ce-fd8684d18095_600x.png'),
(58, 'Captain Zack Cat Deodorizing Spray (100 ml)',            'grooming',330,  'https://captainzack.in/cdn/shop/products/Zoey-Hurry_BathinaSpray250ml-60.jpg'),
(59, 'Petkin Cat Eye Wipes (80 pcs)',                          'grooming',450,  'https://getvetco.com/wp-content/uploads/2020/07/Petkin-Kitty-Eye-Wipes-40-count.jpg'),
(60, 'Wahl Cat Grooming Comb',                                 'grooming',999,  'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQR_3sr-U9g-b7MnaGkrrt89LlCc1ZkyT81uHhRmyxQwCpF1tq_S1XSeuYwkkgu8iBKcv4tLpyHHAIaPFW71XJALocvXBp9q56t-SZs-y2H_qdMRNGoaWrmXA');
