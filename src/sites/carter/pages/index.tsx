import { LatestArticle } from "../../../components/Articles";
import { ButtonLink, Buttons } from "../../../components/Buttons";
import { Card, CardGrid } from "../../../components/Card";
import { Hero } from "../../../components/Hero";
import { LabelledSection } from "../../../components/Section";
import { Stat, Stats } from "../../../components/Stats";
import { CommitYear, Timeline } from "../../../components/Timeline";
import type { ArticleMeta, PageMeta } from "../../../types";
import { CLOSING, INTRO, base } from "../site";

export const meta: PageMeta = {
  title: "Carter Carlson · Software Engineer",
  description: "AI engineer and software engineer. I build production systems that handle money, and agent workflows that help ship them.",
  nav: "home",
};

export default function Home({ latest }: { latest?: ArticleMeta }) {
  return (
    <>
      <Hero
        notice={<LatestArticle article={latest} base={base} />}
        eyebrow="California"
        name="Carter Carlson"
        role="AI Engineer · Software Engineer"
        intro={INTRO}
      >
        <Buttons>
          <ButtonLink href={`${base}resume/`} primary>View resume</ButtonLink>
          <ButtonLink href={`${base}contact/`}>Get in touch</ButtonLink>
          <ButtonLink href="https://github.com/pegahcarter">GitHub</ButtonLink>
        </Buttons>
      </Hero>

      <LabelledSection id="impact" label="Impact">
        <Stats>
          <Stat value="$1B" label="peak TVL on Aerodrome, built on the Velodrome v2 contracts I co-authored" />
          <Stat value="900K" label="unique addresses through Aerodrome's main router" />
          <Stat value="24K" label="peak daily active addresses on Velodrome v2" />
          <Stat value="$281M" label="peak TVL on Fraxtal, the L2 where I ran live upgrades" />
          <Stat value="$40M" label="FXB bonds issued, where I was lead engineer" />
          <Stat value="$250M" label="moved across EVM, Solana and Aptos on Frax's cross-chain tokens" />
        </Stats>
        <p className="tiny" style={{ marginTop: 10 }}>Active addresses from <a href="https://www.growthepie.com/applications/aerodrome-finance">growthepie</a>; TVL from <a href="https://defillama.com">DefiLlama</a>.</p>
      </LabelledSection>

      <LabelledSection id="work" label="Selected work">
        <CardGrid>
          <Card
            href={`${base}work/crossecute/`}
            meta="2025 – present · AI Engineer"
            title="Crossecute"
            tags={["Solidity", "TypeScript", "Foundry", "Multi-agent CI"]}
            more="Read more"
          >
            Cross-chain governance for Safes, wallets and DAOs: approve on one chain, execute on many. Protocol, SDK and a GitHub Action that proves a Safe transaction matches its script.
          </Card>
          <Card
            href={`${base}work/frax/`}
            meta="2023 – 2026 · Senior Software Engineer"
            title="Frax Finance"
            tags={["Solidity", "Rust / Anchor", "TypeScript", "LayerZero"]}
            more="Read more"
          >
            Led the deployment of the messaging layer that moved $250M across two dozen networks, including EVM chains, Solana and Aptos. Lead engineer on FXB bonds, core engineer on BAMM, FraxNet and Fraxtal.
          </Card>
          <Card
            href={`${base}work/velodrome/`}
            meta="2022 – 2023 · Software Engineer"
            title="Velodrome"
            tags={["Solidity", "Foundry", "Fuzzing"]}
            more="Read more"
          >
            Co-authored the v2 contracts of Optimism's largest trading platform. Aerodrome, built on the same contracts, later passed $1B in TVL.
          </Card>
          <Card
            href="https://github.com/pegahcarter/ta-indicators"
            meta="2018 – present · Open source"
            title="TA-Indicators"
            tags={["Python", "NumPy", "Pandas", "Matplotlib"]}
            more="View on GitHub"
            newTab
          >
            A technical-analysis package on PyPI with 150 GitHub stars. I moved its Pandas code to vectorized NumPy and added Matplotlib charts.
          </Card>
        </CardGrid>
      </LabelledSection>

      <LabelledSection id="activity" label="Commit history">
        <p className="muted" style={{ margin: 0 }}>5,408 commits I authored across 104 repositories, 2017 to 2026. Select a year to see the work, or a repository to see its code.</p>
        <Timeline years>
          <CommitYear
            year={2026}
            commits="1,663"
            title="Crossecute: protocol, SDK and forge-attest"
            href={`${base}work/crossecute/`}
            repos={[
              ["crossecute/protocol", "1,012"],
              ["crossecute/sdk", "262"],
              ["crossecute/forge-attest", "89"],
            ]}
          />
          <CommitYear
            year={2025}
            commits="130"
            title="Frax cross-chain tokens and Hop V2"
            href={`${base}work/frax/`}
            repos={[
              ["FraxFinance/frax-oft-upgradeable", "42"],
              ["FraxFinance/hop-v2", "25"],
              ["FraxFinance/frax-tokens", "17"],
            ]}
          />
          <CommitYear
            year={2024}
            commits="157"
            title="Frax, plus Aut Labs consulting"
            href={`${base}experience/#aut-labs`}
            repos={[
              ["Aut-Labs/contracts", "71"],
              ["FraxFinance/frax-oft-upgradeable", "25"],
              ["FraxFinance/frax-template", "18"],
            ]}
          />
          <CommitYear
            year={2023}
            commits="97"
            title="Velodrome v2 launch, then Frax in October"
            href={`${base}work/velodrome/`}
            repos={[
              ["velodrome-finance/contracts", "54"],
              ["velodrome-finance/relay", "15"],
              ["FraxFinance/frax-standard-solidity", "8"],
            ]}
          />
          <CommitYear
            year={2022}
            commits="331"
            title="Shipped MeTokens, then Velodrome in September"
            href={`${base}experience/#metokens`}
            repos={[
              ["meTokens/meTokens-core", "268"],
            ]}
          />
          <CommitYear
            year={2021}
            commits="755"
            title="Founding engineer at MeTokens, and Best Practicers reviews"
            href={`${base}experience/#metokens`}
            repos={[
              ["meTokens/meTokens-core", "625"],
              ["best-practicers/reviews", "79"],
            ]}
          />
          <CommitYear
            year={2020}
            commits="787"
            title="TokenSets strategy, TA-Indicators and first audits"
            href={`${base}projects/#trading`}
            repos={[
              ["pegahcarter/token-sets", "174"],
              ["pegahcarter/All-Things-TA", "131"],
              ["pegahcarter/ta-indicators", "107"],
            ]}
          />
          <CommitYear
            year={2019}
            commits="963"
            title="AllThingsTA trading systems and the TA-Indicators library"
            href={`${base}experience/#allthingsta`}
            repos={[
              ["pegahcarter/All-Things-TA", "258"],
              ["pegahcarter/rebalance", "95"],
              ["pegahcarter/ta-indicators", "78"],
            ]}
          />
          <CommitYear
            year={2018}
            commits="441"
            title="Data science: Thinkful, Walgreens and Thresholds"
            href={`${base}experience/#walgreens`}
            repos={[
              ["pegahcarter/crypto-simulations", "139"],
              ["pegahcarter/Thinkful__Data-Science", "104"],
              ["pegahcarter/transaction-log", "55"],
            ]}
          />
          <CommitYear
            year={2017}
            commits="84"
            title="Udacity full-stack web development"
            href={`${base}experience/#education`}
            repos={[
              ["pegahcarter/Udacity__Full-Stack", "76"],
              ["pegahcarter/catalog-project", "8"],
            ]}
          />
        </Timeline>
        <p className="tiny">I count default-branch commits in my own repositories and in team repositories at MeTokens, Velodrome, Frax, Aut Labs and Crossecute, including private ones I can't link. From 2022 to 2025 our teams squash-merged most pull requests, so those years show fewer, larger commits.</p>
      </LabelledSection>

      <p className="muted" style={{ margin: "40px 0 0" }}>{CLOSING}</p>
    </>
  );
}
