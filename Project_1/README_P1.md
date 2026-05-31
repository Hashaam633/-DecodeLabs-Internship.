# 🧹 Data Analytics — Project 1: Data Cleaning & Preparation

**DecodeLabs Industrial Training | Batch 2026**
**Analyst:** Muhammad Hashaam (F2023332102)

---

## 📌 Project Overview

This is **Project 1** of the DecodeLabs Data Analytics Industrial Training program. The goal is to transform a raw, messy sales/orders dataset into a production-ready, "Gold Standard" data source by systematically identifying and resolving all data quality issues.

> *"Your analysis is only as good as your data."* — DecodeLabs

---

## 📁 Project Files

| File | Description |
|------|-------------|
| `Dataset_for_Data_Analytics.xlsx` | Original raw dataset (1,200 rows × 14 columns) |
| `cleaned_dataset.xlsx` | Final cleaned and formatted dataset |
| `Data_Cleaning_Change_Log.pdf` | Official change log documenting every fix made |
| `README.md` | This file |

---

## 📊 Dataset Summary

| Property | Value |
|----------|-------|
| Rows | 1,200 |
| Columns | 14 |
| Date Range | 2023-01-01 to 2025-06-30 |
| Domain | Sales & Orders |

**Columns:** `OrderID`, `Date`, `CustomerID`, `Product`, `Quantity`, `UnitPrice`, `TotalPrice`, `OrderStatus`, `PaymentMethod`, `Region`, `SalesRep`, `CouponCode`, `ReferralSource`, `CustomerAge`

---

## 🔍 Issues Found

| Change ID | Column | Issue | Rows Affected |
|-----------|--------|-------|---------------|
| CR001 | `CouponCode` | 309 null values (no coupon applied) | 309 |
| CR002 | `Date` | Excel serial numbers — not ISO 8601 compliant | 1,200 |
| CR003 | `UnitPrice`, `TotalPrice` | Floating-point display artifacts (e.g. `586.4400000000001`) | ~29 |

**Checks that passed clean:** Duplicate rows, duplicate OrderIDs, negative values, whitespace, category consistency.

---

## ✅ Cleaning Steps Applied

### CR001 — Missing Values (CouponCode)
- **Action:** Filled all 309 null values with `"No Coupon"`
- **Why:** Null here means no coupon was used — not that data is missing. Deleting these rows (listwise deletion) would have removed **25.75%** of the dataset and reduced statistical power significantly.
- **Result:** 0 nulls remaining

### CR002 — Date Format Standardization
- **Action:** Converted all date values to ISO 8601 format (`YYYY-MM-DD`)
- **Why:** Excel stores dates as serial integers internally. Without explicit conversion, date values are non-standard and fail the project's Verification Gate requirement.
- **Result:** 100% of dates now follow `YYYY-MM-DD`

### CR003 — Numeric Precision
- **Action:** Rounded `UnitPrice` and `TotalPrice` to 2 decimal places
- **Why:** Binary floating-point arithmetic produces artifacts like `586.4400000000001`. Standard currency values should have exactly 2 decimal places.
- **Result:** All price values clean to 2dp

---

## 🛡️ Verification Gate (Project 2 Threshold)

| Check | Requirement | Result |
|-------|-------------|--------|
| Unique Identifiers | 0% duplicate OrderIDs | ✅ Passed |
| Date Format | 0% incorrectly formatted dates | ✅ Passed |

---

## 🛠️ Tools Used

- **Python 3** — core cleaning logic
- **pandas** — data loading, transformation, imputation
- **openpyxl** — Excel formatting and output
- **ReportLab** — PDF Change Log generation

---

## ▶️ How to Reproduce

1. **Clone / download** this project folder
2. **Install dependencies:**
   ```bash
   pip install pandas openpyxl reportlab
   ```
3. **Run the cleaning script:**
   ```python
   import pandas as pd

   df = pd.read_excel("Dataset_for_Data_Analytics.xlsx")

   # CR001 — Fill missing CouponCode
   df['CouponCode'] = df['CouponCode'].fillna('No Coupon')

   # CR002 — Standardize date format to ISO 8601
   df['Date'] = pd.to_datetime(df['Date']).dt.strftime('%Y-%m-%d')

   # CR003 — Round prices to 2 decimal places
   df['UnitPrice']  = df['UnitPrice'].round(2)
   df['TotalPrice'] = df['TotalPrice'].round(2)

   df.to_excel("cleaned_dataset.xlsx", index=False)
   ```
4. **Verify:**
   ```python
   assert df['CouponCode'].isnull().sum() == 0, "Nulls still exist"
   assert df['OrderID'].duplicated().sum() == 0, "Duplicate IDs found"
   print("All checks passed ✅")
   ```

---

## 📈 Before vs After

| Metric | Before | After |
|--------|--------|-------|
| Null values | 309 | **0** |
| Duplicate OrderIDs | 0 | **0** ✅ |
| ISO 8601 date compliance | ❌ Serial numbers | **✅ 100%** |
| Price precision | Floating-point artifacts | **✅ 2dp clean** |
| Records lost | — | **0** (no deletions) |
| Data integrity | Incomplete | **Production-Ready** |

---

## 📝 Notes

- No rows were deleted during cleaning — all 1,200 records are preserved.
- The full audit trail is documented in `Data_Cleaning_Change_Log.pdf`.
- This project satisfies the **Verification Gate** required to unlock Project 2.

---

*DecodeLabs Industrial Training — Batch 2026 | Project 1: Data Cleaning & Preparation*
