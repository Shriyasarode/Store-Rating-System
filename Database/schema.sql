-- ------------------------------------------------

-- --------------- Store Rating App Database ----------------------------

CREATE DATABASE store_rating_db;

USE store_rating_db;

-- users ----------------------------------

CREATE TABLE users (
id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(60) NOT NULL,
email VARCHAR(100) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
address VARCHAR(400),
role ENUM ('ADMIN', 'USER', 'OWNER') NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- DROP TABLE users;
SELECT * FROM users;
DESCRIBE users;

-- stores ------------------------

CREATE TABLE stores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    address VARCHAR(400),
    owner_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id)
    REFERENCES users(id)
    ON DELETE SET NULL
);
-- DROP TABLE stores
SELECT * FROM stores;
DESCRIBE stores;

-- ratings --------------------------

CREATE TABLE ratings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    store_id INT NOT NULL,
    rating INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE,
    
    FOREIGN KEY (store_id) REFERENCES stores(id)
    ON DELETE CASCADE
);
--  DROP TABLE stores
SELECT * FROM ratings;
DESCRIBE ratings;

SHOW TABLES;

-- -------------------------------------------------------

USE store_rating_db;

SELECT id, name, email, role
FROM users;

-- -----------------------------------------

UPDATE users 
SET role = "ADMIN"
WHERE email = "shriya@gmail.com";

SELECT id, name, email, role
FROM users;

-- -----------------------------------------

UPDATE users
SET role = 'STORE_OWNER'
WHERE email = 'owner@gmail.com';

UPDATE users
SET role = 'OWNER'
WHERE email = 'owner@gmail.com';

UPDATE stores
SET owner_id = 2
WHERE id = 1;

SELECT id, name, email, role
FROM users;

-- SHOW CREATE TABLE users;
DESCRIBE users;
-- ------------------------------------------

SELECT id, email, role FROM users;

UPDATE stores
SET owner_id = 6
WHERE id = 2;

