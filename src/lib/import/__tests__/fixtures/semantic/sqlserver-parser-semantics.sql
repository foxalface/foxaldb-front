CREATE TABLE dbo.users (
    id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    [order] NVARCHAR(32) NOT NULL,
    [select] NVARCHAR(100) NULL,
    email NVARCHAR(255) NULL DEFAULT '',
    note NVARCHAR(255) NULL DEFAULT '   ',
    qty INT NULL DEFAULT 0,
    flag BIT NULL DEFAULT 0,
    code NVARCHAR(8) NULL DEFAULT '0',
    created_at DATETIME2 NULL DEFAULT GETDATE(),
    price DECIMAL(10,2) NULL DEFAULT 0.00,
    CONSTRAINT UQ_users_email UNIQUE (email),
    CONSTRAINT CK_users_qty CHECK (qty >= 0),
    CONSTRAINT CK_users_price CHECK (price > 0 AND qty >= 0)
);

CREATE TABLE dbo.orders (
    tenant_id INT NOT NULL,
    order_id INT NOT NULL,
    user_id INT NOT NULL,
    CONSTRAINT PK_orders PRIMARY KEY (tenant_id, order_id),
    CONSTRAINT FK_orders_user FOREIGN KEY (user_id) REFERENCES dbo.users (id)
        ON DELETE CASCADE
);

CREATE TABLE dbo.accounts (
    id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    parent_id INT NULL,
    owner_id INT NOT NULL,
    reviewer_id INT NULL,
    CONSTRAINT FK_accounts_parent FOREIGN KEY (parent_id) REFERENCES dbo.accounts (id),
    CONSTRAINT FK_accounts_owner FOREIGN KEY (owner_id) REFERENCES dbo.users (id) ON DELETE CASCADE,
    CONSTRAINT FK_accounts_reviewer FOREIGN KEY (reviewer_id) REFERENCES dbo.users (id)
);

CREATE INDEX IX_users_code_note ON dbo.users (code, note);
