"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CHUNK = 16;
type Bytes = Uint8Array<ArrayBuffer>;
type Block = { id: number; sealed: Bytes; hit: number | null; text: string | null };
type Session = { key: CryptoKey; header: Bytes };

/** The block number. Safe only because every message gets a new key. */
const nonce = (i: number): Bytes => {
  const n = new Uint8Array(12);
  new DataView(n.buffer).setUint32(8, i);
  return n;
};
/** What each seal covers besides the data: SHA-256(header), block number, "is this the last one". */
const context = (s: Session, i: number, last: boolean): Bytes => {
  const a = new Uint8Array(41);
  a.set(s.header);
  new DataView(a.buffer).setUint32(36, i);
  a[40] = last ? 1 : 0;
  return a;
};

async function openAll(s: Session, blocks: Block[]): Promise<Block[]> {
  return Promise.all(
    blocks.map(async (b, i) => {
      try {
        const plain = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv: nonce(i), additionalData: context(s, i, i === blocks.length - 1) },
          s.key,
          b.sealed,
        );
        return { ...b, text: new TextDecoder().decode(plain) };
      } catch {
        return { ...b, text: null };
      }
    }),
  );
}

export function TamperDemo() {
  const [message, setMessage] = useState("Meet at the east gate at nine. Bring the blue folder.");
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [supported, setSupported] = useState(true);
  const session = useRef<Session | null>(null);
  const version = useRef(0);

  const seal = useCallback(async (text: string) => {
    const mine = ++version.current;
    if (!globalThis.crypto?.subtle) {
      setSupported(false);
      return;
    }
    // Block-number nonces are only safe with a fresh key for every message.
    const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    const header = new Uint8Array(await crypto.subtle.digest("SHA-256", crypto.getRandomValues(new Uint8Array(32))));
    const s = { key, header };
    const bytes = new TextEncoder().encode(text);
    const count = Math.max(1, Math.ceil(bytes.length / CHUNK));
    const sealed = await Promise.all(
      Array.from({ length: count }, async (_, i): Promise<Block> => {
        const data = await crypto.subtle.encrypt(
          { name: "AES-GCM", iv: nonce(i), additionalData: context(s, i, i === count - 1) },
          key,
          bytes.slice(i * CHUNK, (i + 1) * CHUNK),
        );
        return { id: i, sealed: new Uint8Array(data), hit: null, text: null };
      }),
    );
    const opened = await openAll(s, sealed);
    if (mine !== version.current) return;
    session.current = s;
    setBlocks(opened);
  }, []);

  useEffect(() => {
    void seal(message);
  }, [message, seal]);

  const change = async (next: Block[]) => {
    if (session.current) setBlocks(await openAll(session.current, next));
  };

  const flip = (bi: number, at: number) =>
    change(
      blocks.map((b, i) => {
        if (i !== bi) return b;
        const sealed = b.sealed.slice();
        if (b.hit !== null) sealed[b.hit] ^= 1;
        if (b.hit !== at) sealed[at] ^= 1;
        return { ...b, sealed, hit: b.hit === at ? null : at };
      }),
    );

  if (!supported)
    return <p className="demo demo-note">This demo needs a secure (https) connection to use your browser&apos;s encryption.</p>;

  const broken = blocks.filter((b) => b.text === null).length;

  return (
    <div className="demo">
      <label className="field">
        <span>Your message</span>
        <input value={message} maxLength={64} onChange={(e) => setMessage(e.target.value)} />
      </label>

      <div>
        <p className="demo-label">This is what travels over the network. Click any byte to change it, or:</p>
        <div className="demo-row tamper-row">
          <button type="button" disabled={blocks.length < 2} onClick={() => change([blocks[1], blocks[0], ...blocks.slice(2)])}>
            Swap two blocks
          </button>
          <button type="button" disabled={blocks.length < 2} onClick={() => change(blocks.slice(0, -1))}>
            Cut off the end
          </button>
          <button type="button" onClick={() => seal(message)}>
            Start over
          </button>
        </div>
      </div>
      <ol className="chunks">
        {blocks.map((b, bi) => (
          <li key={b.id} className={b.text === null ? "is-broken" : undefined}>
            <div className="bytes">
              {Array.from(b.sealed, (byte, at) => (
                <button
                  key={at}
                  type="button"
                  onClick={() => flip(bi, at)}
                  className={`${at >= b.sealed.length - 16 ? "is-tag" : ""}${b.hit === at ? " is-hit" : ""}`}
                  aria-pressed={b.hit === at}
                  aria-label={`Block ${bi + 1}, byte ${at + 1}, value ${byte}`}
                >
                  {byte.toString(16).padStart(2, "0")}
                </button>
              ))}
            </div>
            <p className="opened">{b.text === null ? "Won't open. Something about this block is wrong." : b.text}</p>
          </li>
        ))}
      </ol>
      <p className="demo-note" aria-live="polite">
        {broken ? "One bad block is enough to reject the whole file." : "Every block opens. The dimmer bytes are the seals."} This
        is real AES-256-GCM with tiny blocks. It shows the idea, not the project&apos;s own format. The key exchange and signature
        aren&apos;t part of it.
      </p>
    </div>
  );
}
