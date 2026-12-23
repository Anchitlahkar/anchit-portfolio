/**
 * Two people approve one payment at the same moment. `safe` is how Dreams Creation
 * does it (lib/receipt.ts there): the update itself requires the payment to still be
 * waiting. The other version checks first and updates later, leaving a gap.
 */
export type Step = { who: 0 | 1; text: string; bad?: boolean };
export type Race = { steps: Step[]; receipts: string[] };

export function runRace(safe: boolean, first: 0 | 1, nextReceipt: number): Race {
  const second: 0 | 1 = first ? 0 : 1;
  const payment = { status: "waiting" };
  const receipts: string[] = [];
  const steps: Step[] = [];
  const issue = () => {
    receipts.push(`DC-RCPT-2026-${String(nextReceipt + receipts.length).padStart(5, "0")}`);
    return receipts[receipts.length - 1];
  };

  if (safe) {
    for (const who of [first, second] as const) {
      steps.push({ who, text: "Approve it, but only if it's still waiting" });
      if (payment.status === "waiting") {
        payment.status = "approved";
        steps.push({ who, text: `Done. Receipt ${issue()}` });
      } else {
        steps.push({ who, text: "Nothing changed. Already approved" });
      }
    }
    return { steps, receipts };
  }

  const seen = [first, second].map((who) => {
    steps.push({ who, text: `Is it still waiting? Yes` });
    return { who, status: payment.status };
  });
  for (const { who, status } of seen) {
    if (status !== "waiting") continue;
    payment.status = "approved";
    steps.push({ who, text: `Approved. Receipt ${issue()}`, bad: receipts.length > 1 });
  }
  return { steps, receipts };
}
