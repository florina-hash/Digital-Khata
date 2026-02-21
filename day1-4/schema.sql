use kaka_grocery_db;
CREATE TABLE customers (
    id PRIMARY KEY AUTO_INCREMENT,
    customer_name VARCHAR(100),
    phone VARCHAR(50) UNIQUE,
    city VARCHAR(50)
);


CREATE TABLE transaction(
    id PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    item_name Varchar(50),
    amount DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customer(id)
);
CREATE TABLE ORDERS(
    OrderId INT,
    customer_id INT,
    FOREIGN KEY(customer_id) REFERENCES customer(id)
)