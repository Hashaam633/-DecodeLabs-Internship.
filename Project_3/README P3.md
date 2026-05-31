# 🗄️ SQL Data Analysis — Project 3

**DecodeLabs Industrial Training Kit · Batch 2026**

---

## Overview

This project demonstrates SQL fundamentals by running structured queries against a 1,200-row e-commerce orders dataset. The interactive tool lets you write and execute SQL-like queries directly in the browser — no database setup required.

---

## Dataset: `ORDERS` Table

| Column | Type | Description |
|---|---|---|
| `OrderID` | String | Unique order identifier (e.g. ORD200000) |
| `Date` | Date | Order placement date |
| `CustomerID` | String | Unique customer identifier |
| `Product` | String | Monitor, Phone, Tablet, Chair, Printer, Laptop, Desk |
| `Quantity` | Integer | Units ordered |
| `UnitPrice` | Float | Price per unit |
| `PaymentMethod` | String | Debit Card, Credit Card, Cash, Online, Gift Card |
| `OrderStatus` | String | Delivered, Shipped, Pending, Cancelled, Returned |
| `ItemsInCart` | Integer | Total items in cart at checkout |
| `CouponCode` | String | SAVE10, FREESHIP, WINTER15 (nullable) |
| `ReferralSource` | String | Instagram, Facebook, Google, Email, Referral |
| `TotalPrice` | Float | Quantity × UnitPrice |

---

## SQL Features Supported

### Clauses
```sql
SELECT  -- choose columns, assign aliases with AS
FROM    -- source table (ORDERS)
WHERE   -- filter rows before grouping
GROUP BY -- collapse rows into categorical buckets
HAVING  -- filter groups after aggregation
ORDER BY -- sort results ASC or DESC
LIMIT   -- cap the number of rows returned
```

### Aggregate Functions
```sql
COUNT(*)          -- total number of rows
SUM(TotalPrice)   -- sum of a numeric column
AVG(UnitPrice)    -- average of a numeric column
MAX(TotalPrice)   -- highest value in a column
MIN(UnitPrice)    -- lowest value in a column
```

### WHERE Operators
```sql
=, !=, <>, >, <, >=, <=   -- comparison
LIKE '%pattern%'           -- pattern matching
IS NULL / IS NOT NULL      -- null checks
AND, OR                    -- logical operators
```

---

## Example Queries

### Basic SELECT with filter
```sql
SELECT OrderID, Product, TotalPrice, OrderStatus
FROM ORDERS
WHERE OrderStatus = 'Delivered'
ORDER BY TotalPrice DESC
LIMIT 10
```

### Revenue breakdown by product
```sql
SELECT Product,
       COUNT(*) AS TotalOrders,
       SUM(TotalPrice) AS Revenue,
       AVG(TotalPrice) AS AvgOrderValue
FROM ORDERS
GROUP BY Product
ORDER BY Revenue DESC
```

### High-value orders from Instagram
```sql
SELECT OrderID, CustomerID, Product, TotalPrice
FROM ORDERS
WHERE ReferralSource = 'Instagram' AND TotalPrice > 1000
ORDER BY TotalPrice DESC
```

### Coupon usage analysis
```sql
SELECT CouponCode, COUNT(*) AS Uses, SUM(TotalPrice) AS Revenue
FROM ORDERS
WHERE CouponCode IS NOT NULL
GROUP BY CouponCode
ORDER BY Uses DESC
```

### Products with more than 10 orders (HAVING)
```sql
SELECT Product, COUNT(*) AS Orders
FROM ORDERS
GROUP BY Product
HAVING Orders > 10
```

---

## Key SQL Concepts Demonstrated

**Execution Order** — the database processes clauses in this sequence, not top-to-bottom:

```
1. FROM      → locate the data source
2. WHERE     → filter individual rows
3. GROUP BY  → bucket rows into categories
4. HAVING    → filter the bucketed groups
5. SELECT    → pick columns and calculate aliases
6. ORDER BY  → sort the final output
```

> ⚠️ **The Alias Trap**: You cannot use a SELECT alias inside a WHERE clause because WHERE runs before SELECT. Always use the original column name in WHERE.

---

## Preset Queries

The tool ships with 8 ready-to-run queries:

| # | Label | Purpose |
|---|---|---|
| 1 | All Orders | Basic SELECT with LIMIT |
| 2 | Delivered Only | WHERE + ORDER BY |
| 3 | Revenue by Product | GROUP BY + SUM + AVG |
| 4 | Orders by Status | GROUP BY + COUNT |
| 5 | Payment Methods | GROUP BY + AVG |
| 6 | Top Referral Sources | GROUP BY + SUM |
| 7 | High-Value Orders | WHERE with numeric threshold |
| 8 | Coupon Analysis | WHERE IS NOT NULL + GROUP BY |

---

## Project Requirements Checklist

- [x] Write `SELECT` queries
- [x] Use `WHERE` clause for filtering
- [x] Use `ORDER BY` for sorting
- [x] Use `GROUP BY` for grouping
- [x] Perform `COUNT()` aggregation
- [x] Perform `SUM()` aggregation
- [x] Perform `AVG()` aggregation

---

## Files

```
├── sql_data_analysis.jsx     # Interactive SQL query engine (React)
├── Dataset_for_Data_Analytics.xlsx  # Source dataset (1,200 rows)
└── README.md                 # This file
```

---

*DecodeLabs · Project 3 · SQL Data Analysis · Batch 2026*
