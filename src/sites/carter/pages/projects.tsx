import { Card, CardGrid } from "../../../components/Card";
import { Item, ItemList } from "../../../components/ItemList";
import { PageHead } from "../../../components/PageHead";
import { Tags } from "../../../components/Tags";
import type { PageMeta } from "../../../types";

export const meta: PageMeta = {
  title: "Projects · Carter Carlson",
  description: "AI tooling, open-source contributions, security reviews and early trading and data projects by Carter Carlson.",
  nav: "projects",
};

export default function Projects() {
  return (
    <>
      <PageHead
        eyebrow="Projects"
        title="Things I've built and contributed to"
        lede="Agent tooling, upstream contributions, security reviews, and the trading and data tools that got me into software."
      />

      <section>
        <h2>AI and agent tooling</h2>
        <CardGrid>
          <Card
            href="https://github.com/crossecute/forge-attest"
            meta="2026 · Shell, Solidity"
            title="forge-attest"
            more="View repo"
          >
            GitHub Action and Claude Code plugin that proves a Gnosis Safe transaction is exactly the output of a pinned Forge script.
          </Card>
          <Card
            href="https://github.com/pegahcarter/agent-skills"
            meta="2026 · Python"
            title="agent-skills"
            more="View repo"
          >
            Claude skills built from real use: scheduled least-privilege agents with tested, standard-library-only Python checks. Installs as a plugin marketplace.
          </Card>
          <Card
            href="https://pegahcarter.github.io/claude-google-mcp-guide/"
            meta="2026 · JavaScript"
            title="Claude and Google MCP setup guide"
            more="Open guide"
          >
            How to connect Claude to Gmail, Google Tasks, Calendar, Drive and more through Google's MCP servers. Pick your services and copy the APIs, scopes and server URLs.
          </Card>
          <Card
            href="https://github.com/pegahcarter/dotfiles/blob/main/.claude/CLAUDE.md"
            meta="2026 · Markdown"
            title="Global CLAUDE.md"
            more="View file"
          >
            The rules my coding agents follow: verification before assertion, focused commits, dependency checks after every change.
          </Card>
        </CardGrid>
      </section>

      <section>
        <h2>Open-source contributions</h2>
        <p className="muted">Merged commits to projects I depend on, fixing tooling or upstreaming fixes found at work.</p>
        <Tags
          style={{ marginTop: 12 }}
          tags={[
            { label: "foundry", href: "https://github.com/foundry-rs/foundry" },
            { label: "forge-std", href: "https://github.com/foundry-rs/forge-std" },
            { label: "foundry-zksync", href: "https://github.com/matter-labs/foundry-zksync" },
            { label: "viem", href: "https://github.com/wevm/viem" },
            { label: "wagmi", href: "https://github.com/wevm/wagmi" },
            { label: "alloy-rs/chains", href: "https://github.com/alloy-rs/chains" },
            { label: "ethereum-lists/chains", href: "https://github.com/ethereum-lists/chains" },
            { label: "optimism", href: "https://github.com/ethereum-optimism/optimism" },
            { label: "OP specs", href: "https://github.com/ethereum-optimism/specs" },
            { label: "coinbase/smart-wallet", href: "https://github.com/coinbase/smart-wallet" },
            { label: "solidity-bytes-utils", href: "https://github.com/GNSPS/solidity-bytes-utils" },
            { label: "roll-op", href: "https://github.com/0xFableOrg/roll-op" },
            { label: "safe-tx-hashes-util", href: "https://github.com/pcaversaccio/safe-tx-hashes-util" },
            { label: "circom", href: "https://github.com/iden3/circom" },
            { label: "valorem clear", href: "https://github.com/valorem-labs-inc/clear" },
            { label: "sushiswap", href: "https://github.com/sushi-labs/sushiswap" },
          ]}
        />
      </section>

      <section>
        <h2>Security</h2>
        <ItemList>
          <Item name="Raid Guild audits" when="2022 – 2023">Smart contract audits and advisory for Raid Guild clients, including Valorem, MetaStreet and METL.</Item>
          <Item name="Best Practicers" href="https://github.com/best-practicers/reviews" when="2021">Code reviews by a group formed in Gitcoin KERNEL: swirl-protocol, ethblock.art, weiWard, NFTTrader and the KERNEL Learning Curve.</Item>
          <Item name="Independent audits" href="https://github.com/pegahcarter/audits" when="2020">WhalerDAO (Oct 2020), LexDAO (Oct – Nov 2020) and BlockArt.</Item>
          <Item name="ConsenSys Diligence newsletter" when="2020">Wrote the weekly security newsletter during my internship.</Item>
          <Item name="Private vulnerability reports" when="2026">Responsible disclosures to open-source repositories.</Item>
        </ItemList>
      </section>

      <section id="trading">
        <h2>Trading and data tools</h2>
        <p className="muted">Before smart contracts I spent two years building quantitative trading and data tools in Python, Go and JavaScript.</p>
        <ItemList>
          <Item name="TA-Indicators" href="https://github.com/pegahcarter/ta-indicators" when="2018 – present">Technical-analysis library on PyPI with 150 GitHub stars: Chaikin Money Flow, TD Sequential, Renko, Ichimoku, Bollinger Bands and more, vectorized with NumPy. See the <a href="https://pegahcarter.github.io/ta-indicators/">TA-Indicators docs</a>.</Item>
          <Item name="Intro to Technical Analysis" href="https://pegahcarter.github.io/technical-analysis-intro/" when="2026">An interactive introduction to reading price charts, for people who trade on the news. The lessons use real prices and mark where each rule would have bought and sold.</Item>
          <Item name="rebalance" href="https://github.com/pegahcarter/rebalance" when="2019">Rebalance and backtest a crypto portfolio, with a React front end.</Item>
          <Item name="crypto_ohlcv" href="https://github.com/pegahcarter/crypto_ohlcv" when="2020">Save historical crypto OHLCV data locally from exchange APIs.</Item>
          <Item name="FART set" href="https://github.com/pegahcarter/token-sets" when="2020">A TokenSets strategy I built and managed: weekly ETH/cDAI rebalancing on 50/100/200-hour moving-average signals, with backtests showing about 60% lower volatility than holding ETH.</Item>
          <Item name="automated-cdp" href="https://github.com/pegahcarter/automated-cdp" when="2019">Automated management of a MakerDAO CDP.</Item>
          <Item name="binance-taxes" href="https://github.com/pegahcarter/binance-taxes" when="2019">Calculated taxes from over 3,000 trades in 2018.</Item>
          <Item name="crypto-simulations" href="https://github.com/pegahcarter/crypto-simulations" when="2018">Simulated rebalancing random five-coin baskets 250 times against holding.</Item>
          <Item name="moving-average-alert" href="https://github.com/pegahcarter/moving-average-alert" when="2019">Text alerts when moving averages signal support or resistance.</Item>
          <Item name="telegram-bots" href="https://github.com/pegahcarter/telegram-bots" when="2019 – 2020">Signal and trading bots for Telegram groups.</Item>
          <Item name="Funding and open interest" when="2020">Go pipeline loading Huobi funding and open-interest data into TimescaleDB.</Item>
        </ItemList>
      </section>

      <section>
        <h2>Early smart contracts</h2>
        <ItemList>
          <Item name="swirl-protocol" href="https://github.com/pegahcarter/swirl-protocol" when="2021">A dollar-cost-averaging protocol.</Item>
          <Item name="NFTlottery" href="https://github.com/pegahcarter/NFTlottery" when="2020">Smart contracts for NFT giveaways.</Item>
          <Item name="ConsenSys bootcamp project" href="https://github.com/pegahcarter/consensys-final-project" when="2019">Final dapp for the ConsenSys developer bootcamp.</Item>
        </ItemList>
      </section>

      <section>
        <h2>Data science and web coursework</h2>
        <ItemList>
          <Item name="Thinkful projects" href="https://github.com/pegahcarter/Thinkful-Projects" when="2018">Machine learning projects: clustering, NLP, regression and decision trees.</Item>
          <Item name="MovieLens analysis" href="https://github.com/pegahcarter/MovieLens-Analysis" when="2018">Compared several machine-learning algorithms and parameter settings.</Item>
          <Item name="amazon-reviews" href="https://github.com/pegahcarter/amazon-reviews" when="2018 – 2019">Scraper for Amazon product reviews and questions.</Item>
          <Item name="Udacity Full Stack" href="https://github.com/pegahcarter/Udacity__Full-Stack" when="2017 – 2018">Multi-user web apps with Flask, SQLAlchemy and OAuth.</Item>
        </ItemList>
      </section>
    </>
  );
}
