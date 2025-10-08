-- Active: 1759323704886@@127.0.0.1@5432@laptop

INSERT INTO brands (name) VALUES
('Samsung'),
('Apple'),
('Xiaomi'),
('Sony'),
('Google');

INSERT INTO models (brand_id, name) VALUES
(1, 'Galaxy S Series'),    
(1, 'Galaxy A Series'),
(2, 'iPhone'),             
(3, 'Mi Series'),          
(3, 'Redmi Note'),
(4, 'Xperia'),
(5, 'Pixel');

INSERT INTO phones (name, price, brand_id, model_id, color, display, ram, memory) VALUES
('Galaxy S24', 12000000.00, 1, 1, 'black', 6.2, '8GB', '256GB'),
('Galaxy S24 Ultra', 16999000.00, 1, 1, 'silver', 6.8, '12GB', '512GB'),
('iPhone 15', 18000000.00, 2, 3, 'white', 6.1, '6GB', '128GB'),
('iPhone 15 Pro', 25000000.00, 2, 3, 'gold', 6.3, '8GB', '256GB'),
('Xiaomi Mi 13', 7000000.00, 3, 4, 'blue', 6.36, '8GB', '128GB'),
('Redmi Note 12', 3200000.00, 3, 5, 'black', 6.67, '6GB', '64GB'),
('Sony Xperia 10', 4500000.00, 4, 6, 'black', 6.0, '6GB', '128GB'),
('Google Pixel 8', 15000000.00, 5, 7, 'white', 6.2, '8GB', '128GB');

INSERT INTO customers (name, phone_number) VALUES
('Alisher Karimov', '+998901234567'),
('Dilorom Akbarova', '+998938765432'),
('Javlon Tursunov', '+998971112233');


INSERT INTO orders (customer_id, order_date, order_status) VALUES
(1, '2025-10-06 10:00:00', 'pending'),   
(2, '2025-10-06 11:30:00', 'processing'), 
(1, '2025-10-07 09:15:00', 'pending');    


INSERT INTO order_details (order_id, phone_id, quantity, unit_price) VALUES
(1, 2, 1, (SELECT price FROM phones WHERE id = 2)), 
(1, 6, 2, (SELECT price FROM phones WHERE id = 6)), 
(2, 3, 1, (SELECT price FROM phones WHERE id = 3)), 
(3, 5, 1, (SELECT price FROM phones WHERE id = 5)), 
(3, 8, 1, (SELECT price FROM phones WHERE id = 8));


UPDATE phones
SET quantity = quantity - sub.sold
FROM (
  SELECT phone_id, SUM(quantity) AS sold
  FROM order_details
  GROUP BY phone_id
) AS sub
WHERE phones.id = sub.phone_id
  AND phones.quantity >= sub.sold;


SELECT * FROM brands;
SELECT * FROM models;
SELECT * FROM phones;
SELECT * FROM customers;
SELECT * FROM orders;
SELECT * FROM order_details;
CREATE VIEW orders_with_total AS
SELECT o.id,
       o.customer_id,
       COALESCE(SUM(od.quantity * od.unit_price), 0) AS total_price
FROM orders o
LEFT JOIN order_details od ON o.id = od.order_id
GROUP BY o.id, o.customer_id;

