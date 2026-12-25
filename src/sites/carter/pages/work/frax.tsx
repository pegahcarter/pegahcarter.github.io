import { Diagram, Figure } from "../../../../components/Diagram";
import { PageHead } from "../../../../components/PageHead";
import { Stat, Stats } from "../../../../components/Stats";
import type { PageMeta } from "../../../../types";
import { base } from "../../site";

export const meta: PageMeta = {
  title: "Frax Finance · Carter Carlson",
  description: "Carter Carlson at Frax Finance: cross-chain token infrastructure, FXB bonds, BAMM lending, Fraxtal and FraxNet, with architecture diagrams.",
  nav: "experience",
};

export default function Frax() {
  return (
    <>
      <PageHead
        eyebrow={<><a href={`${base}experience.html`}>Experience</a> / Frax Finance</>}
        title="Frax Finance"
        lede="Senior Software Engineer, October 2023 to April 2026. Cross-chain infrastructure, bond and lending protocols, and the engineering standards for a team of a dozen."
      />

      <section>
        <Stats cols={4}>
          <Stat value="$250M" label="moved across EVM chains, Solana and Aptos" />
          <Stat value="90%" label="less overhead with cryptographic batching" />
          <Stat value="$40M" label="FXB bonds issued in 12 months" />
          <Stat value="$281M" label="peak TVL on Fraxtal" />
        </Stats>
        <p className="tiny" style={{ marginTop: 10 }}>TVL and market cap from <a href="https://defillama.com">DefiLlama</a> (market cap via CoinGecko).</p>
      </section>

      <section>
        <h2>Cross-chain messaging</h2>
        <p>I led the deployment of the messaging infrastructure that connects Frax's tokens across two dozen independent networks: EVM chains, Solana and Aptos. The system is hub-and-spoke on LayerZero V2, with Fraxtal as the hub and remote contracts on every other chain, including remote admin execution. After deployment I upgraded the live system from a mesh to this hub-and-spoke, reducing its complexity from O(n²) to O(n). Its tokens include frxUSD, which peaked at a $140M market cap. Later I cut overhead by over 90% with cryptographic batching: one approval on the hub replaced a separate admin operation on each chain (O(n) to O(1)). We had assumed that coordination cost was unavoidable.</p>
        <p>I shipped in three runtimes: Solidity services, a Rust/Anchor program on Solana, and TypeScript deploy and ops tooling. I configured hundreds of variables across those networks, where one wrong parameter could lose hundreds of millions of dollars for good, using a standard deployment and operations process.</p>
        <Diagram title="Frax cross-chain hub" note="token flows across chains">
            <Figure
            src="/assets/img/crosschain-hub.webp"
            width={3000}
            height={2719}
            alt="Architecture diagram of Frax token flows between Fraxtal and remote chains"
            href="https://docs.frax.com/protocol/crosschain/overview"
          >
            Hub-and-spoke token flows. See the <a href="https://docs.frax.com/protocol/crosschain/overview">Frax docs</a> for more.
          </Figure>
          </Diagram>
      </section>

      <section>
        <h2>FXB bonds</h2>
        <p>Lead engineer on FXB, Frax's on-chain RWA zero-coupon bonds, sold through gradual Dutch auctions with time-decay pricing. $40M was issued in 12 months.</p>
        <Diagram title="FXB and Bonds AMO" note="zero-coupon bonds and auctions">
            <Figure
            src="/assets/img/fxb-amo.webp"
            width={1920}
            height={1197}
            alt="Architecture diagram of the FXB zero-coupon bond system and Bonds AMO auctions"
          >
            How FXB bonds are minted, auctioned and redeemed.
          </Figure>
          </Diagram>
      </section>

      <section>
        <h2>BAMM</h2>
        <p>Core engineer on BAMM, a novel oracle-free lending protocol with micro-liquidations, built on Fraxswap and formally verified with Certora.</p>
        <Diagram title="BAMM" note="overview, lender and borrower flows">
            <Figure
            src="/assets/img/bamm.webp"
            width={1920}
            height={1772}
            alt="BAMM architecture overview"
            href="https://docs.frax.com/protocol/subprotocols/bamm/overview"
          >
            Overview
          </Figure>
            <Figure
            src="/assets/img/bamm-lenders.webp"
            width={1920}
            height={1363}
            alt="BAMM lender flow"
          >
            Lenders
          </Figure>
            <Figure
            src="/assets/img/bamm-borrowers.webp"
            width={1920}
            height={1348}
            alt="BAMM borrower flow"
          >
            Borrowers
          </Figure>
          </Diagram>
      </section>

      <section>
        <h2>Fraxtal and FraxNet</h2>
        <p>Core engineer on Fraxtal, Frax's L2 (39K peak monthly active addresses), where I ran live protocol upgrades through Safe transactions, and on FraxNet, a payments platform across 20 networks.</p>
      </section>

      <section>
        <h2>Team</h2>
        <p>I introduced AI standards to the team and drove the secure integration of AI agents and automated PR review across the dozen engineers, to protect and maintain sensitive codebases. I codified engineering standards across the org for testing, deployments, Git and code review (scripted deploys, script-driven tests, upgrade safety), with versioned releases and pinned dependencies. I also orchestrated Argo CD (Kubernetes) to monitor and modify state, managed environments through AWS and deployments through GCP, and enlisted formal verification harnesses to prove protocol security.</p>
      </section>
    </>
  );
}
