CREATE SCHEMA sales;
CREATE SCHEMA hr;

CREATE TABLE sales."users" (
    id serial PRIMARY KEY,
    "order" varchar(32) NOT NULL,
    "select" text,
    email varchar(255) DEFAULT '',
    note varchar(255) DEFAULT '   ',
    qty integer DEFAULT 0,
    flag boolean DEFAULT false,
    code varchar(8) DEFAULT '0',
    created_at timestamp DEFAULT CURRENT_TIMESTAMP,
    price numeric(10,2) DEFAULT 0.00,
    status varchar(16) DEFAULT 'active',
    CHECK (qty >= 0),
    CONSTRAINT ck_sales_users_price CHECK (price > 0 AND qty >= 0)
);

CREATE TABLE hr."users" (
    id integer PRIMARY KEY,
    email text NOT NULL
);

CREATE TABLE sales.orders (
    tenant_id integer NOT NULL,
    order_id integer NOT NULL,
    user_id integer NOT NULL,
    PRIMARY KEY (tenant_id, order_id)
);

CREATE TABLE sales.accounts (
    id integer PRIMARY KEY,
    parent_id integer REFERENCES sales.accounts(id) ON DELETE SET NULL,
    owner_id integer REFERENCES sales."users"(id) ON DELETE CASCADE,
    reviewer_id integer REFERENCES sales."users"(id) ON DELETE RESTRICT
);

CREATE UNIQUE INDEX uq_sales_users_email ON sales."users" (email);
CREATE INDEX idx_sales_users_status_code ON sales."users" (status, code);

CREATE TABLE "用户" (
    "编号" integer PRIMARY KEY,
    "名称" text DEFAULT 'café'
);
