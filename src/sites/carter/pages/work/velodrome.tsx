import { ButtonLink, Buttons } from "../../../../components/Buttons";
import { Diagram, Figure } from "../../../../components/Diagram";
import { PageHead } from "../../../../components/PageHead";
import { Stat, Stats } from "../../../../components/Stats";
import type { PageMeta } from "../../../../types";
import { base } from "../../site";

export const meta: PageMeta = {
  title: "Velodrome · Carter Carlson",
  description: "Carter Carlson at Velodrome: co-author of the Velodrome v2 contracts, managed veNFTs and the autocompounder, and the base for Aerodrome.",
  nav: "experience",
};

export default function Velodrome() {
  return (
    <>
      <PageHead
        eyebrow={<><a href={`${base}experience.html`}>Experience</a> / Velodrome</>}
        title="Velodrome"
        lede="Software Engineer, September 2022 to September 2023, first hired as a consultant to fix an issue that threatened the company. Co-author of the Velodrome v2 contracts, which became Optimism's largest trading platform and the foundation for Aerodrome on Base."
      >
        <Buttons>
          <ButtonLink href="https://github.com/velodrome-finance/contracts">velodrome-finance/contracts</ButtonLink>
          <ButtonLink href="https://github.com/aerodrome-finance/contracts">aerodrome-finance/contracts</ButtonLink>
        </Buttons>
      </PageHead>

      <section>
        <Stats cols={4}>
          <Stat value="$100M" label="migrated into v2 at launch" />
          <Stat value="24K" label="peak daily active addresses on Velodrome v2" />
          <Stat value="$1B" label="peak TVL on Aerodrome, built on the v2 contracts" />
          <Stat value="900K" label="unique addresses through Aerodrome's main router" />
        </Stats>
        <p className="tiny" style={{ marginTop: 10 }}>Active addresses from <a href="https://www.growthepie.com/applications/aerodrome-finance">growthepie</a>; TVL from <a href="https://defillama.com">DefiLlama</a>.</p>
      </section>

      <section>
        <h2>v2 contracts</h2>
        <p>I co-authored and shipped the v2 contracts with the core team (54 commits to the public repo). My work there ranged across the router, factory registry, governance and voting, and I made hardening fixes for signature malleability, a DoS in managed deposits and withdrawals, safe approvals, and blocking votes for killed or nonexistent gauges.</p>
      </section>

      <section>
        <h2>v1 to v2 migration</h2>
        <p>v1 was immutable, so v2 had to take over emissions without touching it. A SinkManager holds a v1 veNFT that puts 100% of its votes on a sink gauge, captures the v1 VELO that gauge earns, and locks it for good while Minter-V2 emits the new token on the same schedule. A converter lets holders swap v1 VELO for v2 one-to-one. I designed and built the SinkManager, including the facilitator contract it uses.</p>
        <Diagram title="Velodrome v2 architecture" note="v1 sink and v2 emissions">
            <Figure
            src="/assets/img/velodrome-v2-migration.svg"
            width={800}
            height={2400}
            alt="Velodrome v2 diagram: Minter-V1 emissions flow to a sink gauge whose VELO V1 goes to the SinkManager and a sink veNFT that votes 100% for that gauge; a V1-to-V2 converter and Minter-V2 feed Voter-V2, Gauges-V2 and LPs"
            href="/assets/img/velodrome-v2-migration.svg"
            tall
          >
            Simplified v2 architecture from the <a href="https://velodrome.finance/docs">Velodrome docs</a>. Select the diagram to open it full size.
          </Figure>
          </Diagram>
      </section>

      <section>
        <h2>Managed veNFTs and Relay</h2>
        <p>v2 introduced managed veNFTs, which aggregate the voting power of many veNFTs into one. I co-developed them and built the AutoCompounder in <a href="https://github.com/velodrome-finance/relay">Relay</a>, which converts a managed NFT's rewards back into VELO and deposits them, which compounds depositors' voting power.</p>
      </section>

      <section>
        <h2>Testing</h2>
        <p>Unit, integration, end-to-end and fuzz suites in Foundry, plus test deployments on Tenderly forks before mainnet. I coordinated shared cloud testing environments, modeling outcomes and infrastructure before production, in a globally remote team that worked in Jira.</p>
      </section>
    </>
  );
}
