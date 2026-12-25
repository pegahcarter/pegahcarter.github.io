import { ButtonLink, Buttons } from "../../../../components/Buttons";
import { PageHead } from "../../../../components/PageHead";
import { Stat, Stats } from "../../../../components/Stats";
import type { PageMeta } from "../../../../types";
import { base } from "../../site";

export const meta: PageMeta = {
  title: "Crossecute · Carter Carlson",
  description: "Crossecute: cross-chain governance for Safes, wallets and DAOs. Protocol, SDK, forge-attest, and the multi-agent workflow that builds them.",
  nav: "experience",
};

export default function Crossecute() {
  return (
    <>
      <PageHead
        eyebrow={<><a href={`${base}experience.html`}>Experience</a> / Crossecute</>}
        title="Crossecute"
        lede="AI Engineer at Crossecute, November 2025 to present. Approve on one chain, execute on many: cross-chain governance for Safes, wallets and DAOs, I'm the one engineer building it, with a team of agents."
      >
        <Buttons>
          <ButtonLink href="https://github.com/crossecute">github.com/crossecute</ButtonLink>
          <ButtonLink href="https://www.npmjs.com/package/@crossecute/protocol">@crossecute/protocol on npm</ButtonLink>
          <ButtonLink href="https://www.npmjs.com/package/@crossecute/sdk">@crossecute/sdk on npm</ButtonLink>
        </Buttons>
      </PageHead>

      <section>
        <Stats>
          <Stat value="1,663" label="commits across Crossecute repositories in 2026" />
          <Stat value="2" label="npm packages" />
          <Stat value="5" label="independent checks in forge-attest, each layered on the last" />
        </Stats>
      </section>

      <section>
        <h2>The problem</h2>
        <p>A team that runs contracts on many chains often keeps a separate admin multisig on each one. Every change means collecting signatures again on every chain, and every extra admin account is one more thing to secure. Crossecute gives the team one approval process on a home chain they choose, and carries the approved operation to every destination.</p>
      </section>

      <section>
        <h2>Protocol</h2>
        <p>A transmitter on the home chain sends operations through a messaging provider to a receiver on each destination, which carries them out. Each destination settles on its own.</p>
        <ul>
          <li>One-time bootstrap per destination, which can also run its first operation.</li>
          <li>Later operations go one message per destination, or as a Safe-signed Merkle root that approves many executions at once.</li>
          <li>Cryptographic proof of origin and replay protection on every message, with automated execution and a trustless fallback.</li>
          <li>A separate Safe guard project, built and tested with Foundry, and Solidity sources and ABIs shipped on npm.</li>
        </ul>
        <p className="repo-link"><a href="https://github.com/crossecute/protocol">crossecute/protocol on GitHub →</a></p>
      </section>

      <section>
        <h2>SDK</h2>
        <p>The SDK catches failing cross-chain operations before signers are asked to approve them. It simulates each call on its destination with Foundry, packages the calls into one Safe transaction, and ships a CLI that checks the transaction against the plan, without a wallet or RPC for the sample case.</p>
        <p className="repo-link"><a href="https://github.com/crossecute/sdk">crossecute/sdk on GitHub →</a></p>
      </section>

      <section>
        <h2>forge-attest</h2>
        <p>Ops teams build a Safe transaction with a Forge script, then paste the JSON into a Safe for signers. Signers can't tell whether the queued transaction matches the script's output. forge-attest re-derives it from a pinned commit and compares hashes:</p>
        <ol>
          <li><strong>Source integrity:</strong> re-run the script at the pinned commit and match the output's hash.</li>
          <li><strong>Canonical integrity:</strong> fold the JSON into one canonical Safe transaction, stable across formatting.</li>
          <li><strong>Hash derivation:</strong> recompute the EIP-712 safeTxHash with cast.</li>
          <li><strong>Cross-check:</strong> recompute the same hash in Solidity, so no single implementation is trusted.</li>
          <li><strong>Live integrity:</strong> confirm the transaction queued in the Safe has that hash, and that nothing else is queued at that nonce.</li>
        </ol>
        <p>It runs as a GitHub Action or locally, and ships as a Claude Code plugin with two skills that turn a plain-language request into a deterministic, verifiable script. Worked examples include an Aave v4 Risk Council Safe transaction.</p>
        <p className="repo-link"><a href="https://github.com/crossecute/forge-attest">crossecute/forge-attest on GitHub →</a></p>
      </section>

      <section>
        <h2>How it's built</h2>
        <p>Work is routed across three LLMs (Claude, Codex and Copilot) with model selection for tiered development. Every commit, pull request and issue goes through multi-agent workflows governed by repo rules: role-split scheduled agents with least-privilege tools that stop and report on failure, feedback loops that verify and lint each edit, and layered AI code review. The same patterns are published as <a href="https://github.com/pegahcarter/agent-skills">agent-skills</a>, built on least-privileged access, MCP calls and idempotent checks that minimize token consumption.</p>
        <p className="muted">I also submitted private vulnerability reports to open-source repositories.</p>
      </section>
    </>
  );
}
