# Exploratory Data Analysis: Transaction & Revenue Trends
**Author:** Muhammad Hashaam

## 1. Problem Statement
The objective of this analysis is to diagnose the structural integrity of the transaction dataset, identify the primary variables driving total revenue, and uncover hidden customer purchasing patterns to optimize future sales strategies.

## 2. Methodology & Data Forensics
* **Data Completeness:** Inspected 1,200 transaction records for missing values, format inconsistencies, and data corruption.
* **Statistical Profiling:** Calculated the Five-Number Summary to establish baseline distributions for all numeric variables.
* **Outlier Detection:** Applied the Interquartile Range (IQR) method to isolate anomalies and separate noise from high-value signals.
* **Correlation Analysis:** Utilized the Pearson Correlation Coefficient to map linear relationships between purchasing behaviors.

## 3. Key Findings
* **Coupon Usage (Missing Data Context):** The only missing data found was in the `CouponCode` column (309 missing values). This indicates that approximately 26% of transactions were completed without a promotional code.
* **Price Insensitivity:** There is virtually zero correlation (r = 0.01) between `UnitPrice` and `Quantity`. Customers are purchasing multiple units at the same rate regardless of whether the item is cheap or expensive.
* **High-Value VIPs (Signal vs. Noise):** The IQR method flagged exactly 8 outliers in `TotalPrice`. Given the maximum transaction value of $3,456.40 against a median of $823.61, these are not data entry errors but highly lucrative VIP transactions.
* **Revenue Drivers:** `TotalPrice` is strongly driven by `UnitPrice` (r = 0.71) and `Quantity` (r = 0.61).

## 4. Actionable Recommendations
1. **Investigate the VIP Outliers:** Isolate these specific 8 records to profile the demographic and behavioral characteristics of your highest-value buyers. Replicate the conditions that led to these sales.
2. **Promote High-Ticket Multiples:** Because higher prices do not deter customers from buying larger quantities, implement cross-selling and bundling strategies specifically for premium, high-priced items to maximize cart value.
3. **A/B Test the Coupon Strategy:** Segment the 309 non-coupon transactions against the 891 coupon transactions. Determine if discount codes are actively increasing `ItemsInCart` and `TotalPrice`, or if they are simply eroding profit margins on sales that would have happened anyway.
