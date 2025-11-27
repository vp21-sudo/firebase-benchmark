import {
  addDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  QueryConstraint,
} from "firebase/firestore";
import { db } from "@/firebase/init";
import type { Order } from "../types";
import { generateDummyOrder } from "../utils/orders-generator";

export type OrderFilters = {
  userId?: string;
  outletId?: string;
  minAmount?: number;
  maxAmount?: number;
  orderByCreatedAt?: "asc" | "desc";
  limit?: number;
};

export const GenerateRecords = async (count: number) => {
  try {
    const batchSize = 20; // avoid freezing UI with huge loops
    let written = 0;

    while (written < count) {
      const chunk = Math.min(batchSize, count - written);

      const writes = Array.from({ length: chunk }).map(() =>
        addDoc(collection(db, "orders_low"), generateDummyOrder()),
      );

      await Promise.all(writes);
      written += chunk;

      console.log(`Written: ${written}/${count}`);
    }

    console.log("All records generated!");
  } catch (err) {
    console.log(err);
  }
};

export const readOrders = async (
  collectionName: string,
  filters: OrderFilters = {},
) => {
  const constraints: QueryConstraint[] = [];

  if (filters.userId) constraints.push(where("userId", "==", filters.userId));
  if (filters.outletId)
    constraints.push(where("outletId", "==", filters.outletId));

  if (filters.minAmount !== undefined)
    constraints.push(where("totalAmount", ">=", filters.minAmount));

  if (filters.maxAmount !== undefined)
    constraints.push(where("totalAmount", "<=", filters.maxAmount));

  if (filters.orderByCreatedAt)
    constraints.push(orderBy("createdAt", filters.orderByCreatedAt));

  if (filters.limit) constraints.push(limit(filters.limit));

  const q = constraints.length
    ? query(collection(db, collectionName), ...constraints)
    : query(collection(db, collectionName));

  const start = performance.now();
  const snap = await getDocs(q);
  const end = performance.now();

  const timeMs = Number((end - start).toFixed(2));
  const records = snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Order),
  }));

  return {
    records,
    count: records.length,
    timeMs,
    costUSD: records.length * 0.0000006, // Firestore $6 per 1M reads
  };
};
