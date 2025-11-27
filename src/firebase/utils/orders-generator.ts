// util/random.ts
function randomId(prefix = "") {
  return prefix + Math.random().toString(36).substring(2, 10);
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateDummyOrder() {
  const itemCount = randomInt(1, 5);

  return {
    items: Array.from({ length: itemCount }).map(() => ({
      itemId: randomId("item_"),
      qty: randomInt(1, 4),
    })),

    paymentId: randomId("pay_"),
    totalAmount: randomInt(100, 2000),
    totalGST: randomInt(5, 200),
    packingCharges: randomInt(5, 50),
    offerApplied: Math.random() > 0.5 ? randomId("offer_") : null,

    userId: randomId("user_"),
    outletId: randomId("outlet_"),

    createdAt: Date.now(),
  };
}
