# Firestore Benchmark

![Application image](https://sthreepublicproject.s3.ap-south-1.amazonaws.com/firebase_benchmark-2.png)

This repository includes a Firestore benchmark tool designed to measure:
[Github Repo](https://github.com/vp21-sudo/firebase-benchmark)

- Query latency across different collection sizes
- Document read operations
- How collection size affects performance

Anyone cloning this repo can reproduce the exact benchmark results by following the setup below.

---

## 🚀 Setup Instructions

### 1. Install dependencies
```sh
bun install
```

### 2. Create .env file

Copy .env.example and fill in your Firebase values:

```sh
cp .env.example .env
```

### 3. Fill in Firebase credentials

Your .env should look like this:

```
VITE_FIREBASE_API_KEY=yourKey
VITE_FIREBASE_AUTH_DOMAIN=yourProject.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=yourProject
VITE_FIREBASE_STORAGE_BUCKET=yourProject.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=appIdFromFirebase
```

Firebase config is not sensitive and safe to commit in client apps, but we keep .env for cleaner environment management.

---

## 📁 Collections Used for Benchmarking

We use two collections to understand how Firestore scales:

| Collection Name | Approx Size | Purpose |
|----------------|-------------|---------|
| orders | 10,000 docs | Large collection benchmark |
| orders_low | 1,000 docs | Small collection benchmark |

Both collections contain identical schema:

```javascript
order {
  items: [{ itemId, qty }]
  paymentId: string
  totalAmount: number
  totalGST: number
  packingCharges: number
  offerApplied: string | null
  userId: string
  outletId: string
  createdAt: number
}
```

Dummy records are generated with `GenerateRecords(count)`.

---

## 🧪 Running the Benchmark

Start the local dev environment:

```sh
bun run dev
```

Open the benchmark UI:

```
http://localhost:5173
```

You will see two side-by-side tables, each representing a benchmark:

- **10k Collection** (orders)
- **1k Collection** (orders_low)

Each benchmark shows:

- Records returned
- Query latency
- Document read count

---

## 📉 Key Findings

### ✔ Collection size DOES NOT significantly affect latency or read count

**The most important finding:** Firestore performance is **NOT** impacted by collection size.

Query used for testing:

```javascript
{
  minAmount: 500,
  orderByCreatedAt: "desc",
  limit: 50
}
```

Even though:

- `orders` has **10,000 docs**
- `orders_low` has **1,000 docs**

Both queries showed:

- **Similar latency** (difference of only a few milliseconds)
- **Identical read counts** (only the 50 returned documents are billed)

![](https://sthreepublicproject.s3.ap-south-1.amazonaws.com/firebase-analytics-2.png)

### Why?

Firestore uses **indexed queries**:

- Queries scan indexes, not entire collections
- Only matched documents are read and billed
- Total collection size is irrelevant to query performance

**Large collections DO NOT slow down queries or increase read costs** as long as your queries are properly indexed.

---

## 💰 Cost Implications

### Document Reads

You are only charged for:

- **Documents returned** to the client
- Each document read = 1 billable operation

In our benchmark:

- Query returns 50 documents
- Cost: 50 reads × $0.0000006 = **$0.00003** per query
- Same cost for both 1k and 10k collections

### What You're NOT Charged For

- Scanning the collection
- Documents that don't match your query
- Total collection size

---

## 🔒 Security Rules Notes

Important: Security rules are **free** unless they use:

- `get()`
- `exists()`

These count as billed document reads.

Simple rules like:

```javascript
allow read: if request.auth != null;
```

are completely free.

---

## 📝 Summary

| Factor | Affects Latency? | Affects Cost? |
|--------|-----------------|---------------|
| Collection size | ❌ No | ❌ No |
| Returned docs | ✔ Yes | ✔ Yes |
| Security rules | ❌ Usually no | ✔ Only if `get()` used |

**Overall:**

Firestore remains fast and cost-effective even with 10k+ documents because performance is determined by the number of documents returned, not the total collection size.

---

## 👨‍🔬 Reproducing Results

Anyone cloning this repo can:

1. `bun install`
2. Add `.env` with Firebase credentials
3. Run benchmark UI
4. Generate dummy documents
5. Run queries
6. Compare `orders` vs `orders_low`

Results will match because data generation is deterministic.
