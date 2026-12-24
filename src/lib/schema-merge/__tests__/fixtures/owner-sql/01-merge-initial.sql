CREATE TABLE warehouses (
    id BIGINT NOT NULL,
    code VARCHAR(32) NOT NULL,
    PRIMARY KEY (id)
);

CREATE INDEX idx_old_code ON warehouses (code);

CREATE TABLE memberships (
    tenant_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    PRIMARY KEY (tenant_id, user_id)
);

CREATE TABLE rates (
    id BIGINT NOT NULL,
    price INTEGER NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT ck_rates_price CHECK (price > 0)
);

CREATE TABLE inventory (
    id BIGINT NOT NULL,
    quantity INTEGER NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT ck_inventory_quantity CHECK (quantity > 0)
);
