```mermaid
erDiagram
  users ||--o{ transactions : "user_id"
  categories ||--o{ transactions : "category_id"

  users {
    INT user_id PK
    VARCHAR(100) firebase_uid
    VARCHAR(100) name
    VARCHAR(100) email
  }

  categories {
    INT category_id PK
    VARCHAR(50) category_name
  }

  transactions {
    INT transaction_id PK
    INT user_id FK
    INT category_id FK
    VARCHAR(100) title
    DECIMAL(10,2) amount
    DATETIME date
    TEXT notes
  }
```



