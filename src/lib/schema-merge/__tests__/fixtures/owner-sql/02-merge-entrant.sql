CREATE TABLE warehouses (
    id BIGINT NOT NULL,
    code VARCHAR(32) NOT NULL,
    PRIMARY KEY (id)
);

CREATE INDEX idx_warehouse_code ON warehouses (code);

CREATE TABLE memberships (
    tenant_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    PRIMARY KEY (user_id)
);

CREATE TABLE rates (
    id BIGINT NOT NULL,
    amount INTEGER NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT ck_rates_amount CHECK (amount > 0)
);

CREATE TABLE inventory (
    id BIGINT NOT NULL,
    quantity INTEGER NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT ck_inventory_quantity CHECK (quantity >= 0)
);

CREATE TABLE products (
    id BIGINT NOT NULL,
    warehouse_id BIGINT NOT NULL,
    price INTEGER NOT NULL,
    discount INTEGER,
    PRIMARY KEY (id),
    CONSTRAINT fk_products_warehouse FOREIGN KEY (warehouse_id) REFERENCES warehouses (id),
    CONSTRAINT ck_products_price CHECK (price > 0),
    CONSTRAINT ck_products_discount CHECK (COALESCE(discount, 0) <= price)
);

CREATE INDEX idx_products_price_discount ON products (price, discount);
