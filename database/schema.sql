-- Active: 1759323704886@@127.0.0.1@5432@laptop
CREATE TYPE phone_color AS ENUM ('black','white','blue','red','green','gold','silver');
CREATE TYPE order_status AS ENUM ('pending','processing','shipped','delivered','cancelled');
create table brands(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);
create table models(
    id SERIAL PRIMARY KEY,
    brand_id INT REFERENCES brands(id),
    name VARCHAR(100) NOT NULL
);
CREATE TABLE phones (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  brand_id INT NOT NULL REFERENCES brands(id) ON DELETE RESTRICT,
  model_id INT NOT NULL REFERENCES models(id) ON DELETE RESTRICT,
  color phone_color,
  display NUMERIC(4,2),          
  ram VARCHAR(50),
  memory VARCHAR(50),
  quantity INT NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  created_at TIMESTAMP DEFAULT current_timestamp
);
CREATE TABLE customers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  phone_number VARCHAR(30) NOT NULL UNIQUE
);
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_id INT NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  order_date TIMESTAMP NOT NULL DEFAULT current_timestamp,
  order_status order_status NOT NULL DEFAULT 'pending',
  total_price NUMERIC(14,2) NOT NULL DEFAULT 0 CHECK (total_price >= 0)
);
CREATE TABLE order_details (
  id SERIAL PRIMARY KEY,
  order_id INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  phone_id INT NOT NULL REFERENCES phones(id) ON DELETE RESTRICT,
  quantity INT NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(12,2) NOT NULL CHECK (unit_price >= 0)
);
