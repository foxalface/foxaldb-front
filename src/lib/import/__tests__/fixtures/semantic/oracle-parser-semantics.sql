CREATE TABLE users (
    id NUMBER(10) PRIMARY KEY,
    email VARCHAR2(255) DEFAULT '',
    qty NUMBER(10) DEFAULT 0,
    code VARCHAR2(8) DEFAULT '0',
    hire_date DATE DEFAULT SYSDATE,
    price NUMBER(12, 2) DEFAULT 0.00
);

CREATE TABLE orders (
    tenant_id NUMBER(10) NOT NULL,
    order_id NUMBER(10) NOT NULL,
    user_id NUMBER(10) NOT NULL,
    PRIMARY KEY (tenant_id, order_id),
    CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE accounts (
    id NUMBER(10) PRIMARY KEY,
    parent_id NUMBER(10),
    owner_id NUMBER(10) NOT NULL,
    CONSTRAINT fk_accounts_parent FOREIGN KEY (parent_id) REFERENCES accounts (id),
    CONSTRAINT fk_accounts_owner FOREIGN KEY (owner_id) REFERENCES users (id)
);
