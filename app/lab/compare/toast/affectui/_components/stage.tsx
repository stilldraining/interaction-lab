"use client";

import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { NotificationStack, type Notice } from "@/components/lab-vendor/affectui/compare/notification-stack";

const RAW: [string, string, string, string[], string][] = [
  ["Fix a failing test", "Haiku 5.5", "#df4d68", ["checkout.spec.ts"], "The |0| breaks on a rounding error. Paste the trace and get a one-line patch."],
  ["Review a pull request", "Opus 5.5", "#9a6bf0", ["#482"], "|0| touches auth and billing. A short summary first, then the risky lines to check."],
  ["Update dependencies", "Sonnet 5.5", "#4fc3e0", ["pnpm test"], "12 packages have patch releases. Bump them, run |0| and flag anything that breaks."],
  ["Write a migration", "Haiku 5.5", "#e0a93a", ["archived_at", "projects"], "Add a nullable |0| column to |1|, backfill it in batches and keep it reversible."],
  ["Profile a slow query", "Opus 5.5", "#3bbc51", [], "The dashboard takes 4s to load. Find the query behind it and suggest the right index."],
  ["Add rate limiting", "Sonnet 5.5", "#6670e8", ["X-RateLimit"], "Cap the public API at 60 requests a minute per key, with |0| headers that show what is left."],
];
const COLOURS = new Map<string, string>();
const NOTICES: Notice[] = RAW.map(([title, badge, colour, chips, text], i) => {
  COLOURS.set(`n${i}`, colour);
  return { id: `n${i}`, title, badge, text: chips.join("\u0001") + "\u0002" + text };
});

function Text({ raw }: { raw: string }) {
  const [chips, text] = raw.split("\u0002");
  const list = chips ? chips.split("\u0001") : [];
  return (
    <>
      {text.split(/(\|\d\|)/).map((p, i) => {
        const m = p.match(/^\|(\d)\|$/);
        return m ? <code key={i} className="tc-chip">{list[+m[1]]}</code> : p;
      })}
    </>
  );
}

const CSS = `
.tc { font-family: "Geist Variable", system-ui, sans-serif; max-width: 361px; }
.tc .ui-ns__card { height: 248px; background: #19181b; border: 0; border-radius: 17px; transform-origin: 50% 50%;
  box-shadow: 0 1px 0 #232225 inset, 0 38px 40px -28px #09080b;
  transition: transform 250ms cubic-bezier(.2,.8,.2,1), background-color 250ms ease, filter 250ms ease, opacity 120ms linear !important; }
.tc .ui-ns__pattern { display: none; }
.tc .ui-ns__body { padding: 0; height: 100%; }
.tc .ui-ns__card[data-depth="0"] { transform: translateY(0) scale(1) rotate(0deg) !important; }
.tc .ui-ns__card[data-depth="1"] { background: #141316; filter: blur(.4px); transform: translateY(-20px) scale(.94) rotate(1.1deg) !important; }
.tc .ui-ns__card[data-depth="2"] { background: #131215; filter: blur(1.4px); transform: translateY(-41px) scale(.88) rotate(-1.7deg) !important; }
.tc .ui-ns__card[data-leaving] { z-index: 20 !important; opacity: 0; filter: blur(16px); transform: translateY(112px) rotate(-1.5deg) !important;
  transition: transform 480ms cubic-bezier(.5,0,.9,.6), filter 400ms ease-in, opacity 120ms linear 280ms !important; }
.tc .ui-ns__card[data-leaving] > * { opacity: 1 !important; }
.tc-in { position: relative; height: 100%; color: #858488; font-size: 13px; line-height: 20px; }
.tc-badge { position: absolute; left: 20px; top: 20px; width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; border: 1px solid; }
.tc-dot { width: 8px; height: 8px; border-radius: 50%; }
.tc-model { position: absolute; right: 20px; top: 31px; font-size: 12px; line-height: 16px; color: #515054; }
.tc-title { position: absolute; left: 20px; top: 76px; margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; color: #f0f0f2; letter-spacing: -.01em; }
.tc-text { position: absolute; left: 20px; right: 20px; top: 107px; margin: 0; }
.tc-chip { font-family: "Geist Mono Variable", monospace; font-size: 11.5px; padding: 1px 5px; border-radius: 4px; background: #212023; border: 1px solid #2b2a2d; color: #cdcdcf; }
.tc-btn { position: absolute; bottom: 20px; height: 33px; border-radius: 17px; border: 0; padding: 0 16px; font: 500 13px "Geist Variable", sans-serif; cursor: pointer; display: flex; align-items: center; gap: 6px; }
.tc-skip { left: 20px; background: #201f22; color: #8a8a8e; box-shadow: 0 0 0 1px #1a191c inset; }
.tc-skip:hover { background: #272629; color: #f0f0f0; }
.tc-done { right: 20px; background: #ebeaed; color: #111; }
`;

export function Stage() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[#0d0d0e]">
      <style>{CSS}</style>
      <div className="absolute" style={{ left: 178, top: 152, width: 361 }}>
        <NotificationStack
          className="tc"
          notices={NOTICES}
          renderBody={(n, dismiss) => (
            <div className="tc-in">
              <span className="tc-badge" style={{ background: COLOURS.get(n.id) + "26", borderColor: COLOURS.get(n.id) + "55" }}>
                <span className="tc-dot" style={{ background: COLOURS.get(n.id) }} />
              </span>
              <span className="tc-model">{n.badge}</span>
              <h3 className="tc-title">{n.title}</h3>
              <p className="tc-text"><Text raw={n.text} /></p>
              <button type="button" className="tc-btn tc-skip" onClick={dismiss}>Skip</button>
              <button type="button" className="tc-btn tc-done" onClick={dismiss}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
                Done
              </button>
            </div>
          )}
        />
      </div>
    </main>
  );
}
