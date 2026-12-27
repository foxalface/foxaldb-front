CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    "order" TEXT NOT NULL,
    email TEXT DEFAULT '',
    note TEXT DEFAULT '   ',
    qty INTEGER DEFAULT 0,
    flag INTEGER DEFAULT 0,
    code TEXT DEFAULT '0',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    price REAL DEFAULT 0.0
);

CREATE TABLE orders (
    tenant_id INTEGER NOT NULL,
    order_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    PRIMARY KEY (tenant_id, order_id),
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE ON UPDATE RESTRICT
);

CREATE TABLE accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    parent_id INTEGER,
    owner_id INTEGER NOT NULL,
    reviewer_id INTEGER,
    FOREIGN KEY (parent_id) REFERENCES accounts (id) ON DELETE SET NULL,
    FOREIGN KEY (owner_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (reviewer_id) REFERENCES users (id) ON DELETE RESTRICT
);

CREATE UNIQUE INDEX uq_users_email ON users (email);
CREATE INDEX idx_users_code_note ON users (code, note);
