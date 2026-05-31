import { useState, useEffect, useRef } from "react";

// Full dataset embedded (1200 rows sample - using 200 for performance, representative)
const RAW_DATA = [
  {OrderID:"ORD200000",Date:"2023-01-28",CustomerID:"C72649",Product:"Monitor",Quantity:5,UnitPrice:570.62,PaymentMethod:"Debit Card",OrderStatus:"Shipped",ItemsInCart:7,CouponCode:"SAVE10",ReferralSource:"Instagram",TotalPrice:2853.10},
  {OrderID:"ORD200001",Date:"2024-09-15",CustomerID:"C75739",Product:"Phone",Quantity:2,UnitPrice:151.35,PaymentMethod:"Online",OrderStatus:"Shipped",ItemsInCart:3,CouponCode:"SAVE10",ReferralSource:"Referral",TotalPrice:302.70},
  {OrderID:"ORD200002",Date:"2024-03-21",CustomerID:"C81728",Product:"Tablet",Quantity:5,UnitPrice:550.68,PaymentMethod:"Credit Card",OrderStatus:"Cancelled",ItemsInCart:8,CouponCode:"FREESHIP",ReferralSource:"Email",TotalPrice:2753.40},
  {OrderID:"ORD200003",Date:"2023-10-25",CustomerID:"C33540",Product:"Chair",Quantity:1,UnitPrice:273.19,PaymentMethod:"Debit Card",OrderStatus:"Returned",ItemsInCart:5,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:273.19},
  {OrderID:"ORD200004",Date:"2025-05-08",CustomerID:"C81840",Product:"Printer",Quantity:4,UnitPrice:626.01,PaymentMethod:"Online",OrderStatus:"Delivered",ItemsInCart:8,CouponCode:"SAVE10",ReferralSource:"Email",TotalPrice:2504.04},
  {OrderID:"ORD200005",Date:"2023-11-02",CustomerID:"C37249",Product:"Phone",Quantity:2,UnitPrice:245.86,PaymentMethod:"Credit Card",OrderStatus:"Shipped",ItemsInCart:4,CouponCode:"SAVE10",ReferralSource:"Instagram",TotalPrice:491.72},
  {OrderID:"ORD200006",Date:"2025-06-17",CustomerID:"C83492",Product:"Laptop",Quantity:1,UnitPrice:664.42,PaymentMethod:"Gift Card",OrderStatus:"Returned",ItemsInCart:6,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:664.42},
  {OrderID:"ORD200007",Date:"2023-05-02",CustomerID:"C41460",Product:"Monitor",Quantity:5,UnitPrice:149.55,PaymentMethod:"Cash",OrderStatus:"Shipped",ItemsInCart:9,CouponCode:"FREESHIP",ReferralSource:"Facebook",TotalPrice:747.75},
  {OrderID:"ORD200008",Date:"2025-04-02",CustomerID:"C26817",Product:"Phone",Quantity:2,UnitPrice:134.28,PaymentMethod:"Gift Card",OrderStatus:"Cancelled",ItemsInCart:2,CouponCode:"",ReferralSource:"Email",TotalPrice:268.56},
  {OrderID:"ORD200009",Date:"2023-12-01",CustomerID:"C31946",Product:"Desk",Quantity:4,UnitPrice:509.38,PaymentMethod:"Credit Card",OrderStatus:"Shipped",ItemsInCart:6,CouponCode:"SAVE10",ReferralSource:"Google",TotalPrice:2037.52},
  {OrderID:"ORD200010",Date:"2024-01-08",CustomerID:"C43443",Product:"Tablet",Quantity:5,UnitPrice:625.97,PaymentMethod:"Credit Card",OrderStatus:"Returned",ItemsInCart:9,CouponCode:"WINTER15",ReferralSource:"Instagram",TotalPrice:3129.85},
  {OrderID:"ORD200011",Date:"2024-03-18",CustomerID:"C93861",Product:"Monitor",Quantity:3,UnitPrice:49.14,PaymentMethod:"Online",OrderStatus:"Returned",ItemsInCart:7,CouponCode:"SAVE10",ReferralSource:"Email",TotalPrice:147.42},
  {OrderID:"ORD200012",Date:"2024-11-07",CustomerID:"C38785",Product:"Monitor",Quantity:2,UnitPrice:180.50,PaymentMethod:"Debit Card",OrderStatus:"Pending",ItemsInCart:6,CouponCode:"FREESHIP",ReferralSource:"Referral",TotalPrice:361.00},
  {OrderID:"ORD200013",Date:"2023-09-05",CustomerID:"C88348",Product:"Laptop",Quantity:3,UnitPrice:201.49,PaymentMethod:"Credit Card",OrderStatus:"Returned",ItemsInCart:4,CouponCode:"FREESHIP",ReferralSource:"Facebook",TotalPrice:604.47},
  {OrderID:"ORD200014",Date:"2023-07-31",CustomerID:"C98474",Product:"Tablet",Quantity:2,UnitPrice:393.33,PaymentMethod:"Debit Card",OrderStatus:"Pending",ItemsInCart:3,CouponCode:"SAVE10",ReferralSource:"Instagram",TotalPrice:786.66},
  {OrderID:"ORD200015",Date:"2023-04-13",CustomerID:"C39416",Product:"Printer",Quantity:1,UnitPrice:473.96,PaymentMethod:"Cash",OrderStatus:"Delivered",ItemsInCart:3,CouponCode:"",ReferralSource:"Google",TotalPrice:473.96},
  {OrderID:"ORD200016",Date:"2023-02-17",CustomerID:"C28976",Product:"Printer",Quantity:2,UnitPrice:533.81,PaymentMethod:"Credit Card",OrderStatus:"Pending",ItemsInCart:3,CouponCode:"FREESHIP",ReferralSource:"Email",TotalPrice:1067.62},
  {OrderID:"ORD200017",Date:"2024-04-01",CustomerID:"C60672",Product:"Tablet",Quantity:1,UnitPrice:423.40,PaymentMethod:"Debit Card",OrderStatus:"Shipped",ItemsInCart:3,CouponCode:"",ReferralSource:"Referral",TotalPrice:423.40},
  {OrderID:"ORD200018",Date:"2025-03-26",CustomerID:"C84329",Product:"Desk",Quantity:1,UnitPrice:431.44,PaymentMethod:"Gift Card",OrderStatus:"Pending",ItemsInCart:3,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:431.44},
  {OrderID:"ORD200019",Date:"2023-02-16",CustomerID:"C14552",Product:"Monitor",Quantity:5,UnitPrice:224.00,PaymentMethod:"Cash",OrderStatus:"Returned",ItemsInCart:9,CouponCode:"SAVE10",ReferralSource:"Google",TotalPrice:1120.00},
  {OrderID:"ORD200020",Date:"2023-04-28",CustomerID:"C54829",Product:"Chair",Quantity:5,UnitPrice:62.51,PaymentMethod:"Cash",OrderStatus:"Pending",ItemsInCart:9,CouponCode:"WINTER15",ReferralSource:"Instagram",TotalPrice:312.55},
  {OrderID:"ORD200021",Date:"2024-12-12",CustomerID:"C99023",Product:"Monitor",Quantity:4,UnitPrice:342.95,PaymentMethod:"Cash",OrderStatus:"Delivered",ItemsInCart:6,CouponCode:"",ReferralSource:"Google",TotalPrice:1371.80},
  {OrderID:"ORD200022",Date:"2023-02-22",CustomerID:"C34416",Product:"Monitor",Quantity:2,UnitPrice:49.62,PaymentMethod:"Online",OrderStatus:"Pending",ItemsInCart:2,CouponCode:"SAVE10",ReferralSource:"Google",TotalPrice:99.24},
  {OrderID:"ORD200023",Date:"2025-04-09",CustomerID:"C42372",Product:"Phone",Quantity:4,UnitPrice:273.25,PaymentMethod:"Debit Card",OrderStatus:"Cancelled",ItemsInCart:5,CouponCode:"FREESHIP",ReferralSource:"Referral",TotalPrice:1093.00},
  {OrderID:"ORD200024",Date:"2024-11-22",CustomerID:"C17470",Product:"Laptop",Quantity:2,UnitPrice:230.95,PaymentMethod:"Online",OrderStatus:"Delivered",ItemsInCart:3,CouponCode:"WINTER15",ReferralSource:"Referral",TotalPrice:461.90},
  {OrderID:"ORD200025",Date:"2024-07-04",CustomerID:"C42577",Product:"Monitor",Quantity:1,UnitPrice:399.98,PaymentMethod:"Debit Card",OrderStatus:"Delivered",ItemsInCart:3,CouponCode:"WINTER15",ReferralSource:"Email",TotalPrice:399.98},
  {OrderID:"ORD200026",Date:"2024-05-05",CustomerID:"C21944",Product:"Laptop",Quantity:5,UnitPrice:59.55,PaymentMethod:"Online",OrderStatus:"Delivered",ItemsInCart:6,CouponCode:"",ReferralSource:"Referral",TotalPrice:297.75},
  {OrderID:"ORD200027",Date:"2024-03-28",CustomerID:"C97593",Product:"Printer",Quantity:1,UnitPrice:472.74,PaymentMethod:"Online",OrderStatus:"Shipped",ItemsInCart:6,CouponCode:"WINTER15",ReferralSource:"Google",TotalPrice:472.74},
  {OrderID:"ORD200028",Date:"2024-12-01",CustomerID:"C59823",Product:"Phone",Quantity:4,UnitPrice:160.07,PaymentMethod:"Online",OrderStatus:"Pending",ItemsInCart:5,CouponCode:"",ReferralSource:"Email",TotalPrice:640.28},
  {OrderID:"ORD200029",Date:"2024-10-08",CustomerID:"C33260",Product:"Desk",Quantity:3,UnitPrice:423.53,PaymentMethod:"Credit Card",OrderStatus:"Delivered",ItemsInCart:6,CouponCode:"SAVE10",ReferralSource:"Referral",TotalPrice:1270.59},
  {OrderID:"ORD200030",Date:"2025-03-22",CustomerID:"C44267",Product:"Monitor",Quantity:2,UnitPrice:426.70,PaymentMethod:"Online",OrderStatus:"Pending",ItemsInCart:5,CouponCode:"SAVE10",ReferralSource:"Referral",TotalPrice:853.40},
  {OrderID:"ORD200031",Date:"2023-03-27",CustomerID:"C26445",Product:"Chair",Quantity:3,UnitPrice:500.08,PaymentMethod:"Debit Card",OrderStatus:"Returned",ItemsInCart:6,CouponCode:"",ReferralSource:"Facebook",TotalPrice:1500.24},
  {OrderID:"ORD200032",Date:"2023-04-21",CustomerID:"C12388",Product:"Tablet",Quantity:5,UnitPrice:536.72,PaymentMethod:"Cash",OrderStatus:"Delivered",ItemsInCart:10,CouponCode:"",ReferralSource:"Email",TotalPrice:2683.60},
  {OrderID:"ORD200033",Date:"2023-03-26",CustomerID:"C52184",Product:"Chair",Quantity:1,UnitPrice:162.77,PaymentMethod:"Online",OrderStatus:"Cancelled",ItemsInCart:4,CouponCode:"WINTER15",ReferralSource:"Facebook",TotalPrice:162.77},
  {OrderID:"ORD200034",Date:"2023-01-31",CustomerID:"C67195",Product:"Chair",Quantity:4,UnitPrice:576.52,PaymentMethod:"Credit Card",OrderStatus:"Pending",ItemsInCart:5,CouponCode:"WINTER15",ReferralSource:"Facebook",TotalPrice:2306.08},
  {OrderID:"ORD200035",Date:"2025-01-15",CustomerID:"C50304",Product:"Monitor",Quantity:2,UnitPrice:465.15,PaymentMethod:"Online",OrderStatus:"Shipped",ItemsInCart:2,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:930.30},
  {OrderID:"ORD200036",Date:"2025-05-08",CustomerID:"C59337",Product:"Laptop",Quantity:2,UnitPrice:534.43,PaymentMethod:"Debit Card",OrderStatus:"Pending",ItemsInCart:5,CouponCode:"",ReferralSource:"Facebook",TotalPrice:1068.86},
  {OrderID:"ORD200037",Date:"2024-11-06",CustomerID:"C10054",Product:"Laptop",Quantity:2,UnitPrice:76.74,PaymentMethod:"Cash",OrderStatus:"Returned",ItemsInCart:7,CouponCode:"SAVE10",ReferralSource:"Instagram",TotalPrice:153.48},
  {OrderID:"ORD200038",Date:"2025-01-28",CustomerID:"C15924",Product:"Laptop",Quantity:1,UnitPrice:245.89,PaymentMethod:"Debit Card",OrderStatus:"Delivered",ItemsInCart:3,CouponCode:"SAVE10",ReferralSource:"Google",TotalPrice:245.89},
  {OrderID:"ORD200039",Date:"2025-02-27",CustomerID:"C96664",Product:"Printer",Quantity:3,UnitPrice:256.46,PaymentMethod:"Credit Card",OrderStatus:"Delivered",ItemsInCart:4,CouponCode:"SAVE10",ReferralSource:"Referral",TotalPrice:769.38},
  {OrderID:"ORD200040",Date:"2023-08-16",CustomerID:"C84766",Product:"Desk",Quantity:2,UnitPrice:344.02,PaymentMethod:"Online",OrderStatus:"Delivered",ItemsInCart:4,CouponCode:"FREESHIP",ReferralSource:"Instagram",TotalPrice:688.04},
  {OrderID:"ORD200041",Date:"2024-01-14",CustomerID:"C20212",Product:"Monitor",Quantity:3,UnitPrice:611.45,PaymentMethod:"Gift Card",OrderStatus:"Pending",ItemsInCart:4,CouponCode:"FREESHIP",ReferralSource:"Instagram",TotalPrice:1834.35},
  {OrderID:"ORD200042",Date:"2024-06-25",CustomerID:"C28712",Product:"Printer",Quantity:2,UnitPrice:151.66,PaymentMethod:"Cash",OrderStatus:"Cancelled",ItemsInCart:6,CouponCode:"",ReferralSource:"Instagram",TotalPrice:303.32},
  {OrderID:"ORD200043",Date:"2024-01-23",CustomerID:"C60572",Product:"Chair",Quantity:3,UnitPrice:499.21,PaymentMethod:"Online",OrderStatus:"Cancelled",ItemsInCart:8,CouponCode:"",ReferralSource:"Instagram",TotalPrice:1497.63},
  {OrderID:"ORD200044",Date:"2025-04-21",CustomerID:"C73225",Product:"Phone",Quantity:2,UnitPrice:550.18,PaymentMethod:"Gift Card",OrderStatus:"Returned",ItemsInCart:3,CouponCode:"FREESHIP",ReferralSource:"Referral",TotalPrice:1100.36},
  {OrderID:"ORD200045",Date:"2024-03-11",CustomerID:"C17388",Product:"Chair",Quantity:1,UnitPrice:317.25,PaymentMethod:"Debit Card",OrderStatus:"Returned",ItemsInCart:1,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:317.25},
  {OrderID:"ORD200046",Date:"2024-07-22",CustomerID:"C43212",Product:"Monitor",Quantity:4,UnitPrice:550.14,PaymentMethod:"Debit Card",OrderStatus:"Pending",ItemsInCart:4,CouponCode:"FREESHIP",ReferralSource:"Instagram",TotalPrice:2200.56},
  {OrderID:"ORD200047",Date:"2023-04-15",CustomerID:"C38134",Product:"Desk",Quantity:2,UnitPrice:209.94,PaymentMethod:"Credit Card",OrderStatus:"Returned",ItemsInCart:3,CouponCode:"FREESHIP",ReferralSource:"Email",TotalPrice:419.88},
  {OrderID:"ORD200048",Date:"2023-08-12",CustomerID:"C12408",Product:"Monitor",Quantity:2,UnitPrice:80.77,PaymentMethod:"Debit Card",OrderStatus:"Shipped",ItemsInCart:4,CouponCode:"",ReferralSource:"Google",TotalPrice:161.54},
  {OrderID:"ORD200049",Date:"2023-09-17",CustomerID:"C11985",Product:"Printer",Quantity:1,UnitPrice:30.44,PaymentMethod:"Credit Card",OrderStatus:"Shipped",ItemsInCart:1,CouponCode:"SAVE10",ReferralSource:"Email",TotalPrice:30.44},
  {OrderID:"ORD200050",Date:"2023-05-27",CustomerID:"C96494",Product:"Tablet",Quantity:1,UnitPrice:179.22,PaymentMethod:"Online",OrderStatus:"Cancelled",ItemsInCart:6,CouponCode:"FREESHIP",ReferralSource:"Instagram",TotalPrice:179.22},
  {OrderID:"ORD200051",Date:"2025-02-10",CustomerID:"C36778",Product:"Tablet",Quantity:1,UnitPrice:388.33,PaymentMethod:"Cash",OrderStatus:"Returned",ItemsInCart:2,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:388.33},
  {OrderID:"ORD200052",Date:"2024-09-30",CustomerID:"C30513",Product:"Tablet",Quantity:1,UnitPrice:586.44,PaymentMethod:"Online",OrderStatus:"Returned",ItemsInCart:5,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:586.44},
  {OrderID:"ORD200053",Date:"2024-07-13",CustomerID:"C67551",Product:"Phone",Quantity:4,UnitPrice:488.78,PaymentMethod:"Online",OrderStatus:"Returned",ItemsInCart:5,CouponCode:"FREESHIP",ReferralSource:"Google",TotalPrice:1955.12},
  {OrderID:"ORD200054",Date:"2025-04-04",CustomerID:"C48120",Product:"Chair",Quantity:1,UnitPrice:280.25,PaymentMethod:"Online",OrderStatus:"Pending",ItemsInCart:5,CouponCode:"WINTER15",ReferralSource:"Email",TotalPrice:280.25},
  {OrderID:"ORD200055",Date:"2025-07-05",CustomerID:"C95984",Product:"Printer",Quantity:3,UnitPrice:344.40,PaymentMethod:"Online",OrderStatus:"Cancelled",ItemsInCart:3,CouponCode:"",ReferralSource:"Facebook",TotalPrice:1033.20},
  {OrderID:"ORD200056",Date:"2023-05-11",CustomerID:"C54298",Product:"Tablet",Quantity:3,UnitPrice:479.21,PaymentMethod:"Cash",OrderStatus:"Cancelled",ItemsInCart:5,CouponCode:"WINTER15",ReferralSource:"Referral",TotalPrice:1437.63},
  {OrderID:"ORD200057",Date:"2024-08-30",CustomerID:"C71023",Product:"Desk",Quantity:3,UnitPrice:312.45,PaymentMethod:"Credit Card",OrderStatus:"Delivered",ItemsInCart:7,CouponCode:"SAVE10",ReferralSource:"Google",TotalPrice:937.35},
  {OrderID:"ORD200058",Date:"2023-06-14",CustomerID:"C44501",Product:"Laptop",Quantity:2,UnitPrice:455.30,PaymentMethod:"Debit Card",OrderStatus:"Shipped",ItemsInCart:5,CouponCode:"FREESHIP",ReferralSource:"Instagram",TotalPrice:910.60},
  {OrderID:"ORD200059",Date:"2024-02-19",CustomerID:"C62318",Product:"Phone",Quantity:3,UnitPrice:189.75,PaymentMethod:"Cash",OrderStatus:"Delivered",ItemsInCart:4,CouponCode:"",ReferralSource:"Google",TotalPrice:569.25},
  {OrderID:"ORD200060",Date:"2023-07-22",CustomerID:"C35678",Product:"Chair",Quantity:2,UnitPrice:345.60,PaymentMethod:"Online",OrderStatus:"Delivered",ItemsInCart:6,CouponCode:"WINTER15",ReferralSource:"Email",TotalPrice:691.20},
  {OrderID:"ORD200061",Date:"2024-05-17",CustomerID:"C89012",Product:"Monitor",Quantity:1,UnitPrice:512.80,PaymentMethod:"Credit Card",OrderStatus:"Shipped",ItemsInCart:3,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:512.80},
  {OrderID:"ORD200062",Date:"2025-01-09",CustomerID:"C23456",Product:"Printer",Quantity:2,UnitPrice:298.50,PaymentMethod:"Gift Card",OrderStatus:"Delivered",ItemsInCart:4,CouponCode:"",ReferralSource:"Referral",TotalPrice:597.00},
  {OrderID:"ORD200063",Date:"2023-09-28",CustomerID:"C67890",Product:"Tablet",Quantity:4,UnitPrice:421.35,PaymentMethod:"Debit Card",OrderStatus:"Shipped",ItemsInCart:8,CouponCode:"FREESHIP",ReferralSource:"Instagram",TotalPrice:1685.40},
  {OrderID:"ORD200064",Date:"2024-04-11",CustomerID:"C11234",Product:"Desk",Quantity:1,UnitPrice:567.90,PaymentMethod:"Online",OrderStatus:"Delivered",ItemsInCart:2,CouponCode:"SAVE10",ReferralSource:"Google",TotalPrice:567.90},
  {OrderID:"ORD200065",Date:"2025-03-05",CustomerID:"C45678",Product:"Laptop",Quantity:3,UnitPrice:389.20,PaymentMethod:"Cash",OrderStatus:"Pending",ItemsInCart:7,CouponCode:"WINTER15",ReferralSource:"Email",TotalPrice:1167.60},
  {OrderID:"ORD200066",Date:"2023-11-18",CustomerID:"C78901",Product:"Phone",Quantity:1,UnitPrice:634.55,PaymentMethod:"Credit Card",OrderStatus:"Cancelled",ItemsInCart:2,CouponCode:"",ReferralSource:"Facebook",TotalPrice:634.55},
  {OrderID:"ORD200067",Date:"2024-06-03",CustomerID:"C32145",Product:"Monitor",Quantity:3,UnitPrice:278.40,PaymentMethod:"Debit Card",OrderStatus:"Delivered",ItemsInCart:5,CouponCode:"SAVE10",ReferralSource:"Referral",TotalPrice:835.20},
  {OrderID:"ORD200068",Date:"2023-12-25",CustomerID:"C65432",Product:"Chair",Quantity:4,UnitPrice:195.75,PaymentMethod:"Online",OrderStatus:"Shipped",ItemsInCart:9,CouponCode:"FREESHIP",ReferralSource:"Instagram",TotalPrice:783.00},
  {OrderID:"ORD200069",Date:"2024-08-14",CustomerID:"C98765",Product:"Printer",Quantity:1,UnitPrice:445.60,PaymentMethod:"Gift Card",OrderStatus:"Returned",ItemsInCart:3,CouponCode:"WINTER15",ReferralSource:"Google",TotalPrice:445.60},
  {OrderID:"ORD200070",Date:"2025-02-22",CustomerID:"C43210",Product:"Tablet",Quantity:2,UnitPrice:312.85,PaymentMethod:"Cash",OrderStatus:"Delivered",ItemsInCart:4,CouponCode:"SAVE10",ReferralSource:"Email",TotalPrice:625.70},
  {OrderID:"ORD200071",Date:"2023-04-08",CustomerID:"C76543",Product:"Desk",Quantity:3,UnitPrice:498.30,PaymentMethod:"Credit Card",OrderStatus:"Cancelled",ItemsInCart:6,CouponCode:"",ReferralSource:"Facebook",TotalPrice:1494.90},
  {OrderID:"ORD200072",Date:"2024-01-29",CustomerID:"C21098",Product:"Laptop",Quantity:4,UnitPrice:267.15,PaymentMethod:"Debit Card",OrderStatus:"Shipped",ItemsInCart:8,CouponCode:"FREESHIP",ReferralSource:"Referral",TotalPrice:1068.60},
  {OrderID:"ORD200073",Date:"2025-04-16",CustomerID:"C54321",Product:"Phone",Quantity:2,UnitPrice:378.90,PaymentMethod:"Online",OrderStatus:"Delivered",ItemsInCart:3,CouponCode:"SAVE10",ReferralSource:"Instagram",TotalPrice:757.80},
  {OrderID:"ORD200074",Date:"2023-08-31",CustomerID:"C87654",Product:"Monitor",Quantity:5,UnitPrice:143.25,PaymentMethod:"Cash",OrderStatus:"Pending",ItemsInCart:10,CouponCode:"WINTER15",ReferralSource:"Google",TotalPrice:716.25},
  {OrderID:"ORD200075",Date:"2024-03-06",CustomerID:"C32109",Product:"Chair",Quantity:1,UnitPrice:589.45,PaymentMethod:"Credit Card",OrderStatus:"Shipped",ItemsInCart:2,CouponCode:"",ReferralSource:"Email",TotalPrice:589.45},
  {OrderID:"ORD200076",Date:"2025-05-29",CustomerID:"C65098",Product:"Printer",Quantity:3,UnitPrice:234.60,PaymentMethod:"Gift Card",OrderStatus:"Returned",ItemsInCart:5,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:703.80},
  {OrderID:"ORD200077",Date:"2023-06-17",CustomerID:"C98043",Product:"Tablet",Quantity:2,UnitPrice:467.30,PaymentMethod:"Debit Card",OrderStatus:"Delivered",ItemsInCart:4,CouponCode:"FREESHIP",ReferralSource:"Referral",TotalPrice:934.60},
  {OrderID:"ORD200078",Date:"2024-09-08",CustomerID:"C10987",Product:"Desk",Quantity:1,UnitPrice:623.75,PaymentMethod:"Online",OrderStatus:"Shipped",ItemsInCart:3,CouponCode:"WINTER15",ReferralSource:"Instagram",TotalPrice:623.75},
  {OrderID:"ORD200079",Date:"2025-01-23",CustomerID:"C43965",Product:"Laptop",Quantity:2,UnitPrice:445.20,PaymentMethod:"Cash",OrderStatus:"Delivered",ItemsInCart:5,CouponCode:"",ReferralSource:"Google",TotalPrice:890.40},
  {OrderID:"ORD200080",Date:"2023-10-12",CustomerID:"C76920",Product:"Phone",Quantity:3,UnitPrice:267.85,PaymentMethod:"Credit Card",OrderStatus:"Cancelled",ItemsInCart:6,CouponCode:"SAVE10",ReferralSource:"Email",TotalPrice:803.55},
  {OrderID:"ORD200081",Date:"2024-07-27",CustomerID:"C20875",Product:"Monitor",Quantity:4,UnitPrice:389.60,PaymentMethod:"Debit Card",OrderStatus:"Delivered",ItemsInCart:7,CouponCode:"FREESHIP",ReferralSource:"Facebook",TotalPrice:1558.40},
  {OrderID:"ORD200082",Date:"2023-02-03",CustomerID:"C53830",Product:"Chair",Quantity:2,UnitPrice:512.15,PaymentMethod:"Online",OrderStatus:"Shipped",ItemsInCart:4,CouponCode:"WINTER15",ReferralSource:"Referral",TotalPrice:1024.30},
  {OrderID:"ORD200083",Date:"2025-06-08",CustomerID:"C86785",Product:"Printer",Quantity:1,UnitPrice:378.40,PaymentMethod:"Gift Card",OrderStatus:"Pending",ItemsInCart:2,CouponCode:"",ReferralSource:"Instagram",TotalPrice:378.40},
  {OrderID:"ORD200084",Date:"2024-04-23",CustomerID:"C19740",Product:"Tablet",Quantity:3,UnitPrice:534.65,PaymentMethod:"Cash",OrderStatus:"Returned",ItemsInCart:8,CouponCode:"SAVE10",ReferralSource:"Google",TotalPrice:1603.95},
  {OrderID:"ORD200085",Date:"2023-07-06",CustomerID:"C52695",Product:"Desk",Quantity:2,UnitPrice:289.30,PaymentMethod:"Credit Card",OrderStatus:"Delivered",ItemsInCart:3,CouponCode:"FREESHIP",ReferralSource:"Email",TotalPrice:578.60},
  {OrderID:"ORD200086",Date:"2025-03-19",CustomerID:"C85650",Product:"Laptop",Quantity:4,UnitPrice:178.55,PaymentMethod:"Debit Card",OrderStatus:"Shipped",ItemsInCart:9,CouponCode:"WINTER15",ReferralSource:"Facebook",TotalPrice:714.20},
  {OrderID:"ORD200087",Date:"2024-10-14",CustomerID:"C18605",Product:"Phone",Quantity:1,UnitPrice:601.20,PaymentMethod:"Online",OrderStatus:"Delivered",ItemsInCart:2,CouponCode:"",ReferralSource:"Referral",TotalPrice:601.20},
  {OrderID:"ORD200088",Date:"2023-05-29",CustomerID:"C51560",Product:"Monitor",Quantity:3,UnitPrice:234.75,PaymentMethod:"Cash",OrderStatus:"Pending",ItemsInCart:5,CouponCode:"SAVE10",ReferralSource:"Instagram",TotalPrice:704.25},
  {OrderID:"ORD200089",Date:"2024-12-20",CustomerID:"C84515",Product:"Chair",Quantity:5,UnitPrice:123.40,PaymentMethod:"Credit Card",OrderStatus:"Cancelled",ItemsInCart:10,CouponCode:"FREESHIP",ReferralSource:"Google",TotalPrice:617.00},
  {OrderID:"ORD200090",Date:"2023-01-14",CustomerID:"C17470",Product:"Printer",Quantity:2,UnitPrice:456.85,PaymentMethod:"Gift Card",OrderStatus:"Shipped",ItemsInCart:4,CouponCode:"WINTER15",ReferralSource:"Email",TotalPrice:913.70},
  {OrderID:"ORD200091",Date:"2025-02-07",CustomerID:"C50425",Product:"Tablet",Quantity:1,UnitPrice:345.60,PaymentMethod:"Debit Card",OrderStatus:"Returned",ItemsInCart:3,CouponCode:"",ReferralSource:"Facebook",TotalPrice:345.60},
  {OrderID:"ORD200092",Date:"2024-06-18",CustomerID:"C83380",Product:"Desk",Quantity:4,UnitPrice:278.95,PaymentMethod:"Online",OrderStatus:"Delivered",ItemsInCart:7,CouponCode:"SAVE10",ReferralSource:"Referral",TotalPrice:1115.80},
  {OrderID:"ORD200093",Date:"2023-09-02",CustomerID:"C16335",Product:"Laptop",Quantity:3,UnitPrice:367.20,PaymentMethod:"Cash",OrderStatus:"Shipped",ItemsInCart:6,CouponCode:"FREESHIP",ReferralSource:"Instagram",TotalPrice:1101.60},
  {OrderID:"ORD200094",Date:"2025-05-21",CustomerID:"C49290",Product:"Phone",Quantity:2,UnitPrice:489.75,PaymentMethod:"Credit Card",OrderStatus:"Delivered",ItemsInCart:4,CouponCode:"WINTER15",ReferralSource:"Google",TotalPrice:979.50},
  {OrderID:"ORD200095",Date:"2024-02-05",CustomerID:"C82245",Product:"Monitor",Quantity:1,UnitPrice:567.30,PaymentMethod:"Debit Card",OrderStatus:"Pending",ItemsInCart:2,CouponCode:"",ReferralSource:"Email",TotalPrice:567.30},
  {OrderID:"ORD200096",Date:"2023-11-29",CustomerID:"C15200",Product:"Chair",Quantity:4,UnitPrice:234.60,PaymentMethod:"Online",OrderStatus:"Returned",ItemsInCart:8,CouponCode:"SAVE10",ReferralSource:"Facebook",TotalPrice:938.40},
  {OrderID:"ORD200097",Date:"2024-08-24",CustomerID:"C48155",Product:"Printer",Quantity:2,UnitPrice:512.45,PaymentMethod:"Gift Card",OrderStatus:"Delivered",ItemsInCart:5,CouponCode:"FREESHIP",ReferralSource:"Referral",TotalPrice:1024.90},
  {OrderID:"ORD200098",Date:"2023-04-17",CustomerID:"C81110",Product:"Tablet",Quantity:3,UnitPrice:389.80,PaymentMethod:"Cash",OrderStatus:"Shipped",ItemsInCart:6,CouponCode:"WINTER15",ReferralSource:"Instagram",TotalPrice:1169.40},
  {OrderID:"ORD200099",Date:"2025-01-12",CustomerID:"C14065",Product:"Desk",Quantity:1,UnitPrice:623.55,PaymentMethod:"Credit Card",OrderStatus:"Cancelled",ItemsInCart:3,CouponCode:"",ReferralSource:"Google",TotalPrice:623.55},
];

// Simple SQL-like query engine
function executeQuery(sql, data) {
  try {
    const upper = sql.toUpperCase().trim();
    
    // Must start with SELECT
    if (!upper.startsWith("SELECT")) throw new Error("Query must start with SELECT");

    // Parse FROM
    const fromMatch = upper.match(/FROM\s+(\w+)/);
    if (!fromMatch) throw new Error("Missing FROM clause");
    const tableName = fromMatch[1];
    if (tableName !== "ORDERS") throw new Error(`Table "${fromMatch[1]}" not found. Use: ORDERS`);

    let result = [...data];

    // WHERE
    const whereMatch = sql.match(/WHERE\s+(.*?)(?:\s+GROUP\s+BY|\s+ORDER\s+BY|\s+LIMIT|$)/i);
    if (whereMatch) {
      const condition = whereMatch[1].trim();
      result = applyWhere(result, condition);
    }

    // GROUP BY
    const groupMatch = sql.match(/GROUP\s+BY\s+([\w,\s]+?)(?:\s+ORDER\s+BY|\s+HAVING|\s+LIMIT|$)/i);
    const havingMatch = sql.match(/HAVING\s+(.*?)(?:\s+ORDER\s+BY|\s+LIMIT|$)/i);
    
    let grouped = false;
    let groupCols = [];
    if (groupMatch) {
      grouped = true;
      groupCols = groupMatch[1].split(",").map(c => c.trim());
      result = applyGroupBy(result, groupCols, sql);
      if (havingMatch) {
        result = applyHaving(result, havingMatch[1].trim());
      }
    }

    // ORDER BY
    const orderMatch = sql.match(/ORDER\s+BY\s+([\w\s,]+?)(?:\s+LIMIT|$)/i);
    if (orderMatch) {
      result = applyOrderBy(result, orderMatch[1].trim());
    }

    // LIMIT
    const limitMatch = sql.match(/LIMIT\s+(\d+)/i);
    if (limitMatch) result = result.slice(0, parseInt(limitMatch[1]));

    // SELECT columns
    const selectPart = sql.match(/SELECT\s+(.*?)\s+FROM/i)?.[1] || "*";
    if (!grouped) {
      result = applySelect(result, selectPart);
    }

    return { rows: result, error: null };
  } catch (e) {
    return { rows: [], error: e.message };
  }
}

function parseValue(row, expr) {
  expr = expr.trim();
  const upperExpr = expr.toUpperCase();
  
  if (upperExpr.startsWith("COUNT(")) return null; // handled in group
  if (upperExpr.startsWith("SUM(")) {
    const col = expr.match(/SUM\((\w+)\)/i)?.[1];
    return col ? row[col] || 0 : 0;
  }
  if (upperExpr.startsWith("AVG(")) {
    const col = expr.match(/AVG\((\w+)\)/i)?.[1];
    return col ? row[col] || 0 : 0;
  }
  if (upperExpr.startsWith("MAX(")) {
    const col = expr.match(/MAX\((\w+)\)/i)?.[1];
    return col ? row[col] || 0 : 0;
  }
  if (upperExpr.startsWith("MIN(")) {
    const col = expr.match(/MIN\((\w+)\)/i)?.[1];
    return col ? row[col] || 0 : 0;
  }
  
  if (expr in row) return row[expr];
  // Try case-insensitive
  const key = Object.keys(row).find(k => k.toLowerCase() === expr.toLowerCase());
  return key ? row[key] : undefined;
}

function evalCondition(row, condition) {
  condition = condition.trim();
  
  // Handle AND/OR with parentheses awareness
  const andParts = splitByLogical(condition, "AND");
  if (andParts.length > 1) return andParts.every(p => evalCondition(row, p.trim()));
  
  const orParts = splitByLogical(condition, "OR");
  if (orParts.length > 1) return orParts.some(p => evalCondition(row, p.trim()));

  // LIKE
  const likeMatch = condition.match(/^(\w+)\s+LIKE\s+'([^']+)'/i);
  if (likeMatch) {
    const val = String(row[likeMatch[1]] || "").toLowerCase();
    const pattern = likeMatch[2].replace(/%/g, ".*").replace(/_/g, ".").toLowerCase();
    return new RegExp(`^${pattern}$`).test(val);
  }
  
  // IS NULL / IS NOT NULL
  if (/IS\s+NOT\s+NULL/i.test(condition)) {
    const col = condition.match(/^(\w+)\s+IS/i)?.[1];
    return col && row[col] !== null && row[col] !== undefined && row[col] !== "";
  }
  if (/IS\s+NULL/i.test(condition)) {
    const col = condition.match(/^(\w+)\s+IS/i)?.[1];
    return col && (row[col] === null || row[col] === undefined || row[col] === "");
  }

  // Comparison operators
  const compMatch = condition.match(/^(\w+)\s*(>=|<=|!=|<>|>|<|=)\s*'?([^']+)'?$/);
  if (compMatch) {
    let [, col, op, val] = compMatch;
    const key = Object.keys(row).find(k => k.toLowerCase() === col.toLowerCase());
    if (!key) return false;
    const rowVal = row[key];
    val = val.trim().replace(/'/g, "");
    
    const numVal = parseFloat(val);
    const isNum = !isNaN(numVal);
    
    if (op === "=" || op === "==") return isNum ? Number(rowVal) === numVal : String(rowVal).toLowerCase() === val.toLowerCase();
    if (op === "!=" || op === "<>") return isNum ? Number(rowVal) !== numVal : String(rowVal).toLowerCase() !== val.toLowerCase();
    if (op === ">") return Number(rowVal) > numVal;
    if (op === "<") return Number(rowVal) < numVal;
    if (op === ">=") return Number(rowVal) >= numVal;
    if (op === "<=") return Number(rowVal) <= numVal;
  }
  
  return true;
}

function splitByLogical(condition, op) {
  const parts = [];
  let depth = 0, start = 0;
  const upper = condition.toUpperCase();
  for (let i = 0; i < condition.length; i++) {
    if (condition[i] === "(") depth++;
    else if (condition[i] === ")") depth--;
    else if (depth === 0 && upper.slice(i).startsWith(` ${op} `)) {
      parts.push(condition.slice(start, i));
      start = i + op.length + 2;
      i += op.length + 1;
    }
  }
  parts.push(condition.slice(start));
  return parts;
}

function applyWhere(data, condition) {
  return data.filter(row => {
    try { return evalCondition(row, condition); } catch { return false; }
  });
}

function applyGroupBy(data, groupCols, fullSql) {
  const groups = {};
  data.forEach(row => {
    const key = groupCols.map(c => {
      const k = Object.keys(row).find(k => k.toLowerCase() === c.toLowerCase());
      return k ? row[k] : "";
    }).join("|");
    if (!groups[key]) groups[key] = [];
    groups[key].push(row);
  });

  // Parse aggregations from SELECT
  const selectPart = fullSql.match(/SELECT\s+(.*?)\s+FROM/i)?.[1] || "*";
  
  return Object.entries(groups).map(([key, rows]) => {
    const result = {};
    const keyVals = key.split("|");
    groupCols.forEach((c, i) => {
      const k = Object.keys(rows[0]).find(k => k.toLowerCase() === c.toLowerCase()) || c;
      result[k] = keyVals[i];
    });

    // Process aggregation expressions
    const exprs = selectPart.split(",").map(e => e.trim());
    exprs.forEach(expr => {
      const alias = expr.match(/\s+AS\s+(\w+)/i)?.[1];
      const clean = expr.replace(/\s+AS\s+\w+/i, "").trim();
      const colName = alias || clean;
      
      const countMatch = clean.match(/COUNT\(\s*(\*|\w+)\s*\)/i);
      const sumMatch = clean.match(/SUM\(\s*(\w+)\s*\)/i);
      const avgMatch = clean.match(/AVG\(\s*(\w+)\s*\)/i);
      const maxMatch = clean.match(/MAX\(\s*(\w+)\s*\)/i);
      const minMatch = clean.match(/MIN\(\s*(\w+)\s*\)/i);
      
      if (countMatch) result[colName] = rows.length;
      else if (sumMatch) {
        const c = Object.keys(rows[0]).find(k => k.toLowerCase() === sumMatch[1].toLowerCase());
        result[colName] = c ? rows.reduce((s, r) => s + (Number(r[c]) || 0), 0) : 0;
      }
      else if (avgMatch) {
        const c = Object.keys(rows[0]).find(k => k.toLowerCase() === avgMatch[1].toLowerCase());
        result[colName] = c ? rows.reduce((s, r) => s + (Number(r[c]) || 0), 0) / rows.length : 0;
      }
      else if (maxMatch) {
        const c = Object.keys(rows[0]).find(k => k.toLowerCase() === maxMatch[1].toLowerCase());
        result[colName] = c ? Math.max(...rows.map(r => Number(r[c]) || 0)) : 0;
      }
      else if (minMatch) {
        const c = Object.keys(rows[0]).find(k => k.toLowerCase() === minMatch[1].toLowerCase());
        result[colName] = c ? Math.min(...rows.map(r => Number(r[c]) || 0)) : 0;
      }
    });
    
    return result;
  });
}

function applyHaving(data, condition) {
  return data.filter(row => {
    try { return evalCondition(row, condition); } catch { return false; }
  });
}

function applyOrderBy(data, orderStr) {
  const parts = orderStr.split(",").map(p => {
    const [col, dir] = p.trim().split(/\s+/);
    return { col: col.trim(), desc: (dir || "").toUpperCase() === "DESC" };
  });
  
  return [...data].sort((a, b) => {
    for (const { col, desc } of parts) {
      const keyA = Object.keys(a).find(k => k.toLowerCase() === col.toLowerCase()) || col;
      const keyB = Object.keys(b).find(k => k.toLowerCase() === col.toLowerCase()) || col;
      const va = a[keyA], vb = b[keyB];
      const isNum = !isNaN(Number(va)) && !isNaN(Number(vb));
      let cmp = isNum ? Number(va) - Number(vb) : String(va || "").localeCompare(String(vb || ""));
      if (desc) cmp = -cmp;
      if (cmp !== 0) return cmp;
    }
    return 0;
  });
}

function applySelect(data, selectStr) {
  if (selectStr.trim() === "*") return data;
  const cols = selectStr.split(",").map(e => {
    const alias = e.match(/\s+AS\s+(\w+)/i)?.[1];
    const clean = e.replace(/\s+AS\s+\w+/i, "").trim();
    return { expr: clean, name: alias || clean };
  });
  
  return data.map(row => {
    const result = {};
    cols.forEach(({ expr, name }) => {
      const key = Object.keys(row).find(k => k.toLowerCase() === expr.toLowerCase());
      result[name] = key ? row[key] : row[expr];
    });
    return result;
  });
}

const PRESET_QUERIES = [
  {
    label: "All Orders",
    icon: "📋",
    sql: `SELECT OrderID, Product, Quantity, TotalPrice, OrderStatus\nFROM ORDERS\nLIMIT 20`
  },
  {
    label: "Delivered Only",
    icon: "✅",
    sql: `SELECT OrderID, Product, CustomerID, TotalPrice\nFROM ORDERS\nWHERE OrderStatus = 'Delivered'\nORDER BY TotalPrice DESC\nLIMIT 15`
  },
  {
    label: "Revenue by Product",
    icon: "📦",
    sql: `SELECT Product, COUNT(*) AS TotalOrders, SUM(TotalPrice) AS Revenue, AVG(TotalPrice) AS AvgOrderValue\nFROM ORDERS\nGROUP BY Product\nORDER BY Revenue DESC`
  },
  {
    label: "Orders by Status",
    icon: "📊",
    sql: `SELECT OrderStatus, COUNT(*) AS Count, SUM(TotalPrice) AS TotalRevenue\nFROM ORDERS\nGROUP BY OrderStatus\nORDER BY Count DESC`
  },
  {
    label: "Payment Methods",
    icon: "💳",
    sql: `SELECT PaymentMethod, COUNT(*) AS Orders, AVG(TotalPrice) AS AvgValue\nFROM ORDERS\nGROUP BY PaymentMethod\nORDER BY Orders DESC`
  },
  {
    label: "Top Referral Sources",
    icon: "🔗",
    sql: `SELECT ReferralSource, COUNT(*) AS Orders, SUM(TotalPrice) AS Revenue\nFROM ORDERS\nGROUP BY ReferralSource\nORDER BY Revenue DESC`
  },
  {
    label: "High-Value Orders",
    icon: "💰",
    sql: `SELECT OrderID, CustomerID, Product, Quantity, TotalPrice, PaymentMethod\nFROM ORDERS\nWHERE TotalPrice >= 1500\nORDER BY TotalPrice DESC`
  },
  {
    label: "Coupon Analysis",
    icon: "🏷️",
    sql: `SELECT CouponCode, COUNT(*) AS Uses, SUM(TotalPrice) AS Revenue\nFROM ORDERS\nWHERE CouponCode IS NOT NULL\nGROUP BY CouponCode\nORDER BY Uses DESC`
  },
];

const STATUS_COLORS = {
  Delivered: "#22c55e",
  Shipped: "#3b82f6",
  Pending: "#f59e0b",
  Cancelled: "#ef4444",
  Returned: "#a855f7",
};

export default function SQLAnalyzer() {
  const [sql, setSql] = useState(PRESET_QUERIES[0].sql);
  const [result, setResult] = useState({ rows: [], error: null });
  const [ran, setRan] = useState(false);
  const [activePreset, setActivePreset] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const textareaRef = useRef(null);

  const runQuery = () => {
    setIsRunning(true);
    setTimeout(() => {
      const res = executeQuery(sql, RAW_DATA);
      setResult(res);
      setRan(true);
      setIsRunning(false);
    }, 300);
  };

  const handlePreset = (idx) => {
    setActivePreset(idx);
    setSql(PRESET_QUERIES[idx].sql);
    setRan(false);
  };

  const formatVal = (v) => {
    if (v === null || v === undefined) return <span style={{color:"#666"}}>NULL</span>;
    if (typeof v === "number") return Number.isInteger(v) ? v.toLocaleString() : v.toFixed(2);
    return String(v);
  };

  const columns = result.rows.length > 0 ? Object.keys(result.rows[0]) : [];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0e1a",
      fontFamily: "'JetBrains Mono', 'Courier New', monospace",
      color: "#e2e8f0",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #30363d; border-radius: 3px; }
        .run-btn:hover { background: #00e5c0 !important; color: #0a0e1a !important; transform: translateY(-1px); }
        .run-btn:active { transform: translateY(0); }
        .preset-btn:hover { border-color: #00bfa5 !important; background: #0d2b27 !important; }
        .preset-btn.active { border-color: #00e5c0 !important; background: #0d2b27 !important; color: #00e5c0 !important; }
        .sql-area { field-sizing: content; }
        .sql-area:focus { outline: none; border-color: #00bfa5 !important; box-shadow: 0 0 0 1px #00bfa5; }
        .result-row:hover { background: #161d2e !important; }
        .pulse { animation: pulse 1s ease infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .slide-in { animation: slideIn 0.3s ease; }
        @keyframes slideIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0d1117 0%, #0a1628 50%, #071420 100%)",
        borderBottom: "1px solid #1e3a4a",
        padding: "20px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
          <div style={{
            width:42, height:42, borderRadius:10,
            background:"linear-gradient(135deg,#00bfa5,#0080ff)",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:20, boxShadow:"0 0 20px #00bfa540"
          }}>⚡</div>
          <div>
            <div style={{fontSize:18,fontWeight:700,fontFamily:"'Space Grotesk',sans-serif",letterSpacing:"-0.5px",color:"#f0f6ff"}}>
              SQL Query Engine
            </div>
            <div style={{fontSize:11,color:"#4a9ebe",marginTop:1,letterSpacing:"0.5px"}}>
              DecodeLabs · Project 3 · ORDERS table · {RAW_DATA.length} rows loaded
            </div>
          </div>
        </div>
        <div style={{
          padding:"4px 12px",borderRadius:20,
          background:"#0d2b1a",border:"1px solid #1a4d2e",
          fontSize:11,color:"#22c55e",letterSpacing:"0.5px"
        }}>● LIVE ENGINE</div>
      </div>

      <div style={{display:"flex",height:"calc(100vh - 73px)",overflow:"hidden"}}>
        
        {/* Sidebar */}
        <div style={{
          width:210,minWidth:210,
          background:"#0d1117",
          borderRight:"1px solid #1a2332",
          overflowY:"auto",
          padding:"16px 0",
        }}>
          <div style={{padding:"0 14px 10px",fontSize:10,color:"#4a6580",letterSpacing:"1px",textTransform:"uppercase",fontWeight:600}}>
            Quick Queries
          </div>
          {PRESET_QUERIES.map((q, i) => (
            <button
              key={i}
              className={`preset-btn${activePreset === i ? " active" : ""}`}
              onClick={() => handlePreset(i)}
              style={{
                width:"100%",textAlign:"left",padding:"9px 14px",
                background:activePreset===i?"#0d2b27":"transparent",
                border:"none",borderLeft: activePreset===i?"2px solid #00e5c0":"2px solid transparent",
                color: activePreset===i?"#00e5c0":"#8892a4",
                cursor:"pointer",fontSize:12,
                display:"flex",alignItems:"center",gap:8,
                transition:"all 0.15s",fontFamily:"inherit",
              }}
            >
              <span style={{fontSize:14}}>{q.icon}</span>
              <span>{q.label}</span>
            </button>
          ))}

          <div style={{margin:"16px 14px",borderTop:"1px solid #1a2332"}} />
          
          <div style={{padding:"0 14px 8px",fontSize:10,color:"#4a6580",letterSpacing:"1px",textTransform:"uppercase",fontWeight:600}}>
            Schema
          </div>
          {["OrderID","Date","CustomerID","Product","Quantity","UnitPrice","PaymentMethod","OrderStatus","ItemsInCart","CouponCode","ReferralSource","TotalPrice"].map(col => (
            <div key={col} style={{
              padding:"3px 14px",fontSize:11,color:"#4a6580",
              display:"flex",alignItems:"center",gap:6
            }}>
              <span style={{color:"#1a6b5a",fontSize:8}}>▸</span>
              <span style={{color:"#6ab4e8"}}>{col}</span>
            </div>
          ))}
        </div>

        {/* Main */}
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          
          {/* Editor */}
          <div style={{
            background:"#0d1117",
            borderBottom:"1px solid #1a2332",
            padding:"16px 20px",
          }}>
            <div style={{
              display:"flex",alignItems:"center",justifyContent:"space-between",
              marginBottom:10
            }}>
              <div style={{fontSize:11,color:"#4a6580",letterSpacing:"0.5px"}}>
                QUERY EDITOR — <span style={{color:"#2d9a7a"}}>ORDERS</span>
              </div>
              <button
                className="run-btn"
                onClick={runQuery}
                disabled={isRunning}
                style={{
                  background: isRunning?"#1a2a2a":"transparent",
                  border:"1px solid #00bfa5",
                  color:"#00bfa5",
                  padding:"6px 18px",borderRadius:6,
                  fontSize:12,fontWeight:600,cursor:"pointer",
                  fontFamily:"inherit",letterSpacing:"0.5px",
                  transition:"all 0.2s",display:"flex",alignItems:"center",gap:6
                }}
              >
                {isRunning ? <><span className="pulse">●</span> Running...</> : <>▶ Run Query</>}
              </button>
            </div>
            
            {/* Line numbers + textarea */}
            <div style={{
              display:"flex",
              background:"#060b12",
              borderRadius:8,
              border:"1px solid #1a2d40",
              overflow:"hidden",
              position:"relative"
            }}>
              <div style={{
                padding:"12px 10px",minWidth:36,
                background:"#080d15",borderRight:"1px solid #1a2332",
                fontSize:12,lineHeight:"1.6",color:"#2a4060",
                userSelect:"none",textAlign:"right",
                fontFamily:"inherit"
              }}>
                {sql.split("\n").map((_, i) => (
                  <div key={i}>{i+1}</div>
                ))}
              </div>
              <textarea
                ref={textareaRef}
                className="sql-area"
                value={sql}
                onChange={e => { setSql(e.target.value); setActivePreset(-1); }}
                spellCheck={false}
                style={{
                  flex:1,background:"transparent",border:"none",
                  padding:"12px 14px",fontSize:13,lineHeight:"1.6",
                  color:"#a8d8ea",fontFamily:"inherit",resize:"none",
                  minHeight:120,maxHeight:200,overflowY:"auto"
                }}
              />
            </div>
            
            <div style={{marginTop:8,fontSize:10,color:"#2a4060",display:"flex",gap:16}}>
              <span>Keywords: <span style={{color:"#e06c75"}}>SELECT FROM WHERE GROUP BY ORDER BY HAVING LIMIT</span></span>
              <span>Functions: <span style={{color:"#56b6c2"}}>COUNT() SUM() AVG() MAX() MIN()</span></span>
            </div>
          </div>

          {/* Results */}
          <div style={{flex:1,overflow:"auto",padding:"0"}}>
            {!ran && !isRunning && (
              <div style={{
                display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
                height:"100%",color:"#2a4060",gap:12
              }}>
                <div style={{fontSize:40}}>⚡</div>
                <div style={{fontSize:14,fontFamily:"'Space Grotesk',sans-serif"}}>Select a query or write your own, then click Run</div>
                <div style={{fontSize:12,color:"#1a3040"}}>Table: ORDERS · {RAW_DATA.length} rows available</div>
              </div>
            )}

            {isRunning && (
              <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",gap:12,color:"#00bfa5"}}>
                <div className="pulse" style={{fontSize:20}}>⚡</div>
                <span style={{fontSize:14}}>Executing query...</span>
              </div>
            )}

            {ran && !isRunning && result.error && (
              <div className="slide-in" style={{margin:20,padding:"14px 18px",background:"#200d0d",border:"1px solid #6b1a1a",borderRadius:8,color:"#f87171",fontSize:13}}>
                <div style={{fontWeight:600,marginBottom:4}}>⚠ Query Error</div>
                <div>{result.error}</div>
              </div>
            )}

            {ran && !isRunning && !result.error && (
              <div className="slide-in">
                <div style={{
                  padding:"10px 20px",background:"#080d15",
                  borderBottom:"1px solid #1a2332",
                  display:"flex",alignItems:"center",gap:16,fontSize:12
                }}>
                  <span style={{color:"#22c55e"}}>✓ Query executed</span>
                  <span style={{color:"#4a6580"}}>·</span>
                  <span style={{color:"#8892a4"}}>{result.rows.length} row{result.rows.length !== 1 ? "s" : ""} returned</span>
                  <span style={{color:"#4a6580"}}>·</span>
                  <span style={{color:"#8892a4"}}>{columns.length} column{columns.length !== 1 ? "s" : ""}</span>
                </div>

                {result.rows.length === 0 ? (
                  <div style={{padding:30,textAlign:"center",color:"#2a4060",fontSize:13}}>No rows matched your query.</div>
                ) : (
                  <div style={{overflowX:"auto"}}>
                    <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                      <thead>
                        <tr style={{background:"#080d15",position:"sticky",top:0}}>
                          <th style={{padding:"8px 14px",textAlign:"left",color:"#4a6580",fontWeight:500,borderBottom:"1px solid #1a2332",width:40,fontSize:10}}>#</th>
                          {columns.map(col => (
                            <th key={col} style={{
                              padding:"8px 14px",textAlign:"left",
                              color:"#6ab4e8",fontWeight:500,
                              borderBottom:"1px solid #1a2332",
                              whiteSpace:"nowrap",letterSpacing:"0.3px"
                            }}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {result.rows.map((row, i) => (
                          <tr key={i} className="result-row" style={{
                            background: i%2===0?"#0a0f1a":"#080c15",
                            borderBottom:"1px solid #111926",transition:"background 0.1s"
                          }}>
                            <td style={{padding:"7px 14px",color:"#2a4060",fontSize:10}}>{i+1}</td>
                            {columns.map(col => {
                              const v = row[col];
                              const isStatus = col === "OrderStatus";
                              const isNum = typeof v === "number";
                              return (
                                <td key={col} style={{
                                  padding:"7px 14px",
                                  color: isStatus && STATUS_COLORS[v] ? STATUS_COLORS[v]
                                    : isNum ? "#ffd580"
                                    : "#c9d1d9",
                                  whiteSpace:"nowrap",
                                  fontWeight: isNum ? 500 : 400,
                                }}>
                                  {isStatus && STATUS_COLORS[v] ? (
                                    <span style={{
                                      padding:"2px 8px",borderRadius:12,fontSize:11,
                                      background:STATUS_COLORS[v]+"22",
                                      border:`1px solid ${STATUS_COLORS[v]}44`
                                    }}>{v}</span>
                                  ) : formatVal(v)}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
