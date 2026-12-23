/**
 * The rule that limits an AI agent on sqcc.in (lib/permissions/ai-actor.ts there):
 * it can do only what its owner may do AND an admin has switched on.
 */
export type Owner = { review: boolean; decide: boolean };
export type Grants = { use: boolean; review: boolean; advance: boolean };
export type Verdict = { action: string; allowed: boolean; why: string };

export function agentPowers(owner: Owner, grants: Grants): Verdict[] {
  const works = grants.use && (owner.review || owner.decide);
  const blocked = !grants.use ? "The key is switched off." : !works ? "The key's owner has no part in recruitment." : null;

  const rule = (ownerMay: boolean, granted: boolean, ok: string): Omit<Verdict, "action"> => {
    if (blocked) return { allowed: false, why: blocked };
    if (!ownerMay) return { allowed: false, why: "Its owner can't do this, so neither can it." };
    if (!granted) return { allowed: false, why: "An admin hasn't switched this on." };
    return { allowed: true, why: ok };
  };

  return [
    { action: "Read written answers", ...rule(owner.review, grants.review, "With no name attached.") },
    { action: "Save a score", ...rule(owner.review, grants.review, "Evidence is required for every point.") },
    { action: "Move someone to the next round", ...rule(owner.decide, grants.advance, "Only if its own score is high enough.") },
    { action: "See a name, email or phone number", allowed: false, why: "Never. That data isn't sent to it." },
    { action: "Reject or accept someone", allowed: false, why: "Never. Only a person can." },
  ];
}
