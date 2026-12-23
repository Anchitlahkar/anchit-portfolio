"use client";

import { useState } from "react";
import { agentPowers } from "@/lib/agent";

export function AgentDemo() {
  const [owner, setOwner] = useState({ review: true, decide: false });
  const [grants, setGrants] = useState({ use: true, review: true, advance: true });
  const powers = agentPowers(owner, grants);

  return (
    <div className="demo">
      <div className="switches">
        <fieldset>
          <legend>The reviewer who owns the key may</legend>
          <label className="check">
            <input type="checkbox" checked={owner.review} onChange={(e) => setOwner({ ...owner, review: e.target.checked })} />
            Review applications
          </label>
          <label className="check">
            <input type="checkbox" checked={owner.decide} onChange={(e) => setOwner({ ...owner, decide: e.target.checked })} />
            Decide who goes through
          </label>
        </fieldset>
        <fieldset>
          <legend>An admin lets their AI agent</legend>
          <label className="check">
            <input type="checkbox" checked={grants.use} onChange={(e) => setGrants({ ...grants, use: e.target.checked })} />
            Use the key at all
          </label>
          <label className="check">
            <input type="checkbox" checked={grants.review} onChange={(e) => setGrants({ ...grants, review: e.target.checked })} />
            Read and score
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={grants.advance}
              onChange={(e) => setGrants({ ...grants, advance: e.target.checked })}
            />
            Move people forward
          </label>
        </fieldset>
      </div>
      <table className="powers">
        <caption>What the agent can do now</caption>
        <tbody>
          {powers.map((p) => (
            <tr key={p.action} className={p.allowed ? "is-allowed" : undefined}>
              <th scope="row">{p.action}</th>
              <td>{p.allowed ? "Yes" : "No"}</td>
              <td>{p.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="demo-note">
        This is the site&apos;s own rule, simplified. It&apos;s checked again on every request, so taking a permission away stops
        the agent at once.
      </p>
    </div>
  );
}
