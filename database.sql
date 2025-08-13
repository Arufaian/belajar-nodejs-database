-- CREATE TABLE sample (
--     id VARCHAR(32) NOT NULL,
--     name VARCHAR(64) NOT NULL,
--     PRIMARY KEY (id)
-- ) ENGINE=InnoDB;

-- SELECT * FROM sample;

-- CREATE TABLE customers (
--     id VARCHAR(32) NOT NULL,
--     name VARCHAR(64) NOT NULL,
--     email VARCHAR(128) NOT NULL,
--     phone VARCHAR(15),

--     PRIMARY KEY (id),
--     CONSTRAINT email_unique UNIQUE (email),
--     CONSTRAINT phone_unique UNIQUE (phone) 
-- ) ENGINE=InnoDB;

-- SELECT * FROM customers;

-- CREATE TABLE products (
--     id VARCHAR(32) NOT NULL,
--     name VARCHAR(64) NOT NULL,
--     price INT(12) NOT NULL,
--     stock INT(12) NOT NULL,
--     category VARCHAR(32) NOT NULL,

--     PRIMARY KEY (id)
-- ) ENGINE=InnoDB;


-- SELECT * FROM products;

-- CREATE TABLE categories (
--     id INT NOT NULL auto_increment,
--     name VARCHAR(64) NOT NULL,

--     PRIMARY KEY (id)
-- ) ENGINE=InnoDB;

-- SELECT * FROM categories;

-- CREATE TABLE wallets (
--     id VARCHAR(32) NOT NULL,
--     ballance INT(12) NOT NULL,
--     customer_id VARCHAR(32) NOT NULL,
--     PRIMARY KEY (id),

--     CONSTRAINT wallets_customer_id_fk FOREIGN KEY (customer_id) REFERENCES customers(id),
--     CONSTRAINT wallets_customer_id_unique UNIQUE (customer_id)
    
-- )ENGINE=InnoDB;

-- CREATE TABLE comments (
--     id VARCHAR(32) NOT NULL,
--     customer_id VARCHAR(32) NOT NULL,
--     title VARCHAR(64) NOT NULL,
--     content text NOT NULL,
--     PRIMARY KEY (id),
--     CONSTRAINT comments_customer_id_fk FOREIGN KEY (customer_id) REFERENCES customers (id)
-- )ENGINE=InnoDB;

-- CREATE TABLE likes (
--     customer_id VARCHAR(32) NOT NULL,
--     product_id VARCHAR(32) NOT NULL,
--     PRIMARY KEY (customer_id, product_id),
--     CONSTRAINT likes_customer_id_fk FOREIGN KEY (customer_id) REFERENCES customers(id),
--     CONSTRAINT likes_product_id_fk FOREIGN KEY (product_id) REFERENCES products(id)
-- )

-- CREATE TABLE loves (
--     customer_id VARCHAR (32) NOT NULL,
--     product_id VARCHAR (32) NOT NULL,
--     PRIMARY KEY (customer_id, product_id),
--     CONSTRAINT loves_customer_id_fk FOREIGN KEY (customer_id) REFERENCES customers(id),
--     CONSTRAINT loves_product_id_fk FOREIGN KEY (product_id) REFERENCES products(id)
-- )ENGINE=InnoDB;

-- ALTER TABLE loves
-- RENAME TO _loves;

ALTER TABLE _loves RENAME TO `_CustomerToProduct`;

ALTER TABLE `_CustomerToProduct`
CHANGE COLUMN customer_id A VARCHAR(32) NOT NULL,
CHANGE COLUMN product_id  B VARCHAR(32) NOT NULL;

ALTER TABLE `_CustomerToProduct`
DROP FOREIGN KEY loves_customer_id_fk,
DROP FOREIGN KEY loves_product_id_fk;

ALTER TABLE `_CustomerToProduct`
ADD CONSTRAINT `_CustomerToProduct_A_fkey` FOREIGN KEY (A) REFERENCES customers(id) ON DELETE CASCADE ON UPDATE CASCADE,
ADD CONSTRAINT `_CustomerToProduct_B_fkey` FOREIGN KEY (B) REFERENCES products(id) ON DELETE CASCADE ON UPDATE CASCADE;