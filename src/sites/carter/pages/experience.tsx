import { PageHead } from "../../../components/PageHead";
import { Timeline, TimelineEntry } from "../../../components/Timeline";
import type { PageMeta } from "../../../types";
import { base } from "../site";

export const meta: PageMeta = {
  title: "Experience · Carter Carlson",
  description: "Full work history of Carter Carlson, from data analysis in 2018 to AI-driven development today.",
  nav: "experience",
};

export default function Experience() {
  return (
    <>
      <PageHead
        eyebrow="Experience"
        title="Where I've worked"
        lede="From automating spreadsheets at Walgreens to leading cross-chain infrastructure at Frax. I link to a deep dive where I have one."
      />

      <p className="era">Software engineering</p>
      <Timeline>
        <TimelineEntry
          id="crossecute"
          when="Nov 2025 – Present"
          title="Crossecute"
          subtitle="AI Engineer · Solidity, TypeScript, Python, Bash"
          about="Crossecute is cross-chain governance for Safes, wallets and DAOs: approve an operation once on a home chain, and it executes on every other chain it targets."
          deep={{ href: `${base}work/crossecute.html`, label: "Crossecute deep dive" }}
        >
          <li>Integrated three LLMs (Claude, Codex, Copilot) with model selection for tiered development and integrity enforcement.</li>
          <li>Published agent skills based on least-privileged access, MCP calls, and idempotent checks to minimize token consumption.</li>
          <li>Released an npm SDK and GitHub Actions CI/CD workflow to automate and cryptographically verify agent output.</li>
          <li>Created an RBAC protocol for operations across independent networks enforced through ECDSA and merkle trees.</li>
          <li>Built forge-attest, a GitHub Action that proves a script matches a commit, securing operations through cryptography. Turned it into an agent skill that converts plain-language requests into a deterministic, verifiable script.</li>
          <li>Submitted private vulnerability reports for open-source repositories.</li>
        </TimelineEntry>
        <TimelineEntry
          id="frax"
          when="Oct 2023 – Apr 2026"
          title="Frax Finance"
          subtitle="Senior Software Engineer · Solidity, Rust, TypeScript, JavaScript, Bash"
          about="Frax Finance runs a family of DeFi products: the frxUSD stablecoin, frxETH liquid staking, Fraxlend, and Fraxtal, its own layer-2 chain."
          deep={{ href: `${base}work/frax.html`, label: "Frax deep dive with architecture diagrams" }}
        >
          <li>Introduced AI standards to the team and drove the secure integration of AI agents, protecting and maintaining sensitive codebases across an organization of a dozen engineers.</li>
          <li>Codified engineering standards across the org for testing, deployments, Git and code review (scripted deploys, script-driven tests, upgrade safety), with versioned releases and pinned dependencies.</li>
          <li>Led the deployment of messaging infrastructure across two dozen networks (EVM, SVM, Aptos) to facilitate $250M in crosschain transactions. Post-deploy, upgraded the live system from a mesh to a hub-and-spoke (O(N²) to O(N)). Later cut overhead by over 90% with cryptographic batching, solving what we had assumed was an unavoidable multichain coordination cost (O(N) to O(1)).</li>
          <li>Configured hundreds of variables across two dozen independent networks, where one wrong parameter could lose hundreds of millions of dollars for good, using a standard deployment and operations process I developed.</li>
          <li>Enlisted formal verification harnesses to prove protocol security.</li>
          <li>Shipped across three runtimes: Solidity services, a Rust/Anchor program on Solana, and TypeScript deploy and ops tooling.</li>
          <li>Orchestrated Argo CD (Kubernetes) to monitor and modify state.</li>
          <li>Managed environments through AWS and deployments through GCP.</li>
          <li>Lead engineer on FXB, an on-chain RWA bond sold through gradual Dutch auctions with time-decay pricing ($40M issued in 12 months). Core engineer on BAMM, a novel oracle-free lending protocol with micro-liquidations, formally verified (Certora).</li>
          <li>Core engineer on FraxNet (payments, 20 networks) and Fraxtal (L2, 39K peak monthly active addresses). Ran live upgrades and added Fraxtal support upstream to Foundry, viem, alloy and Sourcify.</li>
        </TimelineEntry>
        <TimelineEntry
          id="aut-labs"
          when="Jan 2024 – May 2025"
          title="Aut Labs"
          subtitle="Consultant · Solidity, TypeScript"
          about="Āut is an on-chain protocol for role-based membership and reputation in DAOs. Members create an ĀutID, join a community's hub with a role and a commitment level, and earn a participation score from the contributions they complete."
        >
          <li>Built the scoring core of the protocol in Solidity: contribution periods, commitment levels tracked per period, and participation and performance scores computed from completed contributions, with a configurable penalty factor.</li>
          <li>Built the contribution lifecycle: hub admins register tasks and create contributions, members commit to them, and admins give or revoke them, through a contribution manager with access-controlled registration.</li>
          <li>Moved the contracts to upgradeable storage, added inactive-period tracking and an interaction protocol, and ran the versioned deployments (76 commits <a href="https://github.com/Aut-Labs/contracts">on GitHub</a>).</li>
        </TimelineEntry>
        <TimelineEntry
          id="raid-guild"
          when="Nov 2020 – 2025"
          title="Raid Guild"
          subtitle="Smart Contract Auditor and DAO member · Solidity"
          about="Raid Guild is a DAO of web3 developers and designers who take on client projects together, governed through Moloch DAO contracts."
        >
          <li>Smart contract auditing and advisory for Raid Guild clients, including Valorem, MetaStreet and METL.</li>
        </TimelineEntry>
        <TimelineEntry
          id="velodrome"
          when="Sep 2022 – Sep 2023"
          title="Velodrome"
          subtitle="Software Engineer · Solidity"
          about="Velodrome is a decentralized exchange on Optimism where people who lock its VELO token vote on which trading pools receive new token rewards."
          deep={{ href: `${base}work/velodrome.html`, label: "Velodrome deep dive" }}
        >
          <li>Hired as a consultant to fix an issue that had costs exceeding revenue and would have bankrupted the company. Joined the core team full time after the fix.</li>
          <li>Co-authored and shipped a trading platform that became its network's largest (24K peak daily active addresses) and migrated $100M. Aerodrome, built on its v2 contracts, later held over $1B at peak and reached 900K unique addresses.</li>
          <li>Co-developed delegated-voting NFTs that bring vote aggregation into the protocol. Built unit, integration, E2E and fuzz suites.</li>
          <li>Worked in a globally remote team on Jira, and coordinated shared cloud testing environments, modeling outcomes and infrastructure before production.</li>
        </TimelineEntry>
        <TimelineEntry
          id="metokens"
          when="Feb 2021 – Sep 2022"
          title="MeTokens"
          subtitle="Founding Software Engineer · Solidity, TypeScript, JavaScript"
          about="MeTokens is a protocol for personal tokens: anyone can issue a token for themselves, priced on a bonding curve and backed by collateral."
        >
          <li>Took the company from ideation to production as the founding engineer, building an algorithmic pricing mechanism based on area under the curve. Solidity for the backend, TypeScript for the frontend and testing, and GraphQL for exposing data.</li>
          <li>Trained several colleagues to distribute workload and improve features, and worked with the founder to align the organization to a customer-first ethos.</li>
          <li>Built a modular, upgradeable protocol from zero with the founder. Wrote the TypeScript test suites and deploy scripts and led code review.</li>
          <li>The protocol uses the EIP-2535 diamond pattern and Bancor-formula bonding curves, with a subgraph for indexing. 893 commits to the core contracts.</li>
        </TimelineEntry>
        <TimelineEntry
          id="consensys"
          when="Jun 2020 – Oct 2020"
          title="ConsenSys Diligence"
          subtitle="Security Research Intern"
          about="ConsenSys Diligence is ConsenSys's smart contract security team, which audits Ethereum projects."
        >
          <li>Wrote the ConsenSys Diligence weekly newsletter with senior security researchers, and learned formal audits from start to finish.</li>
        </TimelineEntry>
      </Timeline>

      <p className="era">Data science and teaching</p>
      <Timeline>
        <TimelineEntry
          id="northwestern"
          when="Jan 2019 – Dec 2020"
          title="Northwestern University"
          subtitle="Data Science Teaching Assistant"
          about="Northwestern's data science boot camp, an intensive course in programming, statistics and machine learning."
        >
          <li>Taught Python (pandas, ML), JavaScript (D3.js, React) and Tableau for four semesters.</li>
        </TimelineEntry>
        <TimelineEntry
          id="allthingsta"
          when="Jul 2018 – Jul 2019"
          title="AllThingsTA"
          subtitle="Quantitative Trader · Python, Go, SQL"
          about="AllThingsTA was a paid Telegram channel for crypto trading, which shared signals and ran automated trades for its members."
        >
          <li>Reverse-engineered trading strategies in Python with linear regression and decision tree models for 100+ paying members, backtesting them on OHLCV data aggregated from exchange APIs.</li>
          <li>Built Python (pandas, NumPy) and Go pipelines and a Telegram bot executing trades for over 100 members paying 0.2 BTC each.</li>
        </TimelineEntry>
        <TimelineEntry
          id="thresholds"
          when="Jul 2018 – Dec 2018"
          title="Thresholds"
          subtitle="Data Specialist"
          about="Thresholds is a Chicago nonprofit and the largest community-based mental health provider in Illinois, serving people with serious mental illness and substance use disorders."
        >
          <li>Supported revenue cycle management with reporting, mapped current processes in SQL, and suggested back-end improvements.</li>
          <li>Used JavaScript and Python to improve the internal website.</li>
        </TimelineEntry>
        <TimelineEntry
          id="walgreens"
          when="Jan 2018 – Jul 2018"
          title="Walgreens"
          subtitle="Data Analyst"
          about="Walgreens is a national US pharmacy chain."
        >
          <li>Processed product images in Python to validate borders, compare similarity and match items to Walgreens' database.</li>
          <li>Automated ingredient updates for items on the Walgreens website with Selenium for the merchandising operations team.</li>
        </TimelineEntry>
      </Timeline>

      <p className="era" id="education">Education</p>
      <Timeline>
        <TimelineEntry
          when="Dec 2018 – Feb 2019"
          title="ConsenSys Academy"
          subtitle="Ethereum developer bootcamp: Solidity, Truffle, and a final dapp project"
        />
        <TimelineEntry
          when="Dec 2017 – Apr 2018"
          title="Thinkful"
          subtitle="Data Science: clustering, deep learning, NLP, regression and decision trees in Python"
        />
        <TimelineEntry
          when="May 2017 – Dec 2017"
          title="Udacity"
          subtitle="Full Stack Web Developer and Data Analysis: multi-user web apps with Flask and SQLAlchemy"
        />
        <TimelineEntry
          when="Aug 2013 – May 2017"
          title="Indiana University"
          subtitle="B.S., Non-profit Management"
        />
      </Timeline>
    </>
  );
}
