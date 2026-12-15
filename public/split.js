// Split a bill equally among people, in Ringgit.
// Works in sen (integers) so the parts always add up exactly to the total.
// Example: RM100 / 3 people -> [33.34, 33.33, 33.33]  (not 33.33 x 3 = 99.99)

export function splitBill(totalRM, people) {
  if (typeof totalRM !== "number" || !Number.isFinite(totalRM) || totalRM <= 0) {
    throw new Error("Total must be a positive number");
  }
  if (!Number.isInteger(people) || people < 1) {
    throw new Error("People must be a whole number, at least 1");
  }

  const totalSen = Math.round(totalRM * 100);
  const base = Math.round(totalSen / people);
  const leftover = totalSen - base * people; // a few extra sen

  const shares = [];
  for (let i = 0; i < people; i++) {
    // The first `leftover` people pay 1 sen more
    const sen = base + (i < leftover ? 1 : 0);
    shares.push(sen / 100);
  }
  return shares;
}
