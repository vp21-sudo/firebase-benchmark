import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
  TableBody,
} from "@/components/ui/table";

import { readOrders, type OrderFilters } from "@/firebase/firestore/orders";
import type { Order } from "@/firebase/types";

type ExtendedOrder = Order & { id: string };

export default function OrdersBenchmark() {
  const [recordsBig, setRecordsBig] = useState<ExtendedOrder[]>([]);
  const [recordsSmall, setRecordsSmall] = useState<ExtendedOrder[]>([]);
  const [logBig, setLogBig] = useState<string>("");
  const [logSmall, setLogSmall] = useState<string>("");

  const query: OrderFilters = {
    minAmount: 500,
    orderByCreatedAt: "desc",
    limit: 50,
  };

  const runBenchmark = async () => {
    // ---------------------------
    // Fetch 10k collection
    // ---------------------------
    const big = await readOrders("orders", query);

    setRecordsBig(big.records);
    setLogBig(
      `orders (10k) → ${big.count} docs | ${big.timeMs}ms | ${big.costUSD.toFixed(
        6,
      )} USD`,
    );

    // ---------------------------
    // Fetch 1k collection
    // ---------------------------
    const small = await readOrders("orders_low", query);

    setRecordsSmall(small.records);
    setLogSmall(
      `orders_low (1k) → ${small.count} docs | ${small.timeMs}ms | ${small.costUSD.toFixed(
        6,
      )} USD`,
    );
  };

  return (
    <div className="space-y-6">
      <Button onClick={runBenchmark}>Run Benchmark (Both Collections)</Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ------------------------------------------------- */}
        {/* Big Collection Table */}
        {/* ------------------------------------------------- */}
        <div>
          <h2 className="font-semibold">Orders (10k)</h2>
          {logBig && <p className="text-sm text-muted-foreground">{logBig}</p>}

          <div className="border rounded-md overflow-auto max-h-[400px] mt-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Outlet</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>GST</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recordsBig.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{r.id}</TableCell>
                    <TableCell>{r.userId}</TableCell>
                    <TableCell>{r.outletId}</TableCell>
                    <TableCell>{r.totalAmount}</TableCell>
                    <TableCell>{r.totalGST}</TableCell>
                    <TableCell>
                      {new Date(r.createdAt).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* ------------------------------------------------- */}
        {/* Small Collection Table */}
        {/* ------------------------------------------------- */}
        <div>
          <h2 className="font-semibold">Orders Low (1k)</h2>
          {logSmall && (
            <p className="text-sm text-muted-foreground">{logSmall}</p>
          )}

          <div className="border rounded-md overflow-auto max-h-[400px] mt-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Outlet</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>GST</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recordsSmall.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{r.id}</TableCell>
                    <TableCell>{r.userId}</TableCell>
                    <TableCell>{r.outletId}</TableCell>
                    <TableCell>{r.totalAmount}</TableCell>
                    <TableCell>{r.totalGST}</TableCell>
                    <TableCell>
                      {new Date(r.createdAt).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
