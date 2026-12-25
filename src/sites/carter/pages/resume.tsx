import { ButtonLink, Buttons, PrintButton } from "../../../components/Buttons";
import { PageHead } from "../../../components/PageHead";
import { Resume, ResumeEntry } from "../../../components/Resume";
import type { PageMeta } from "../../../types";
import { CLOSING, INTRO, base } from "../site";

export const meta: PageMeta = {
  title: "Resume · Carter Carlson",
  description: "One-page resume of Carter Carlson, AI Engineer and Software Engineer. Printable and downloadable as PDF.",
  nav: "resume",
};

export default function ResumePage() {
  return (
    <>
      <PageHead
        eyebrow="Resume"
        title="Resume"
      >
        <Buttons noPrint>
          <PrintButton primary>Download PDF</PrintButton>
          <ButtonLink href={`${base}experience.html`}>Full history</ButtonLink>
        </Buttons>
      </PageHead>

      <Resume name="Carter Carlson" tagline={<>AI Engineer | Software Engineer · <a href="https://github.com/pegahcarter">github.com/pegahcarter</a></>}>

        <p className="summary">{INTRO}</p>

        <h2>Experience</h2>
        <ResumeEntry org="Crossecute" role="AI Engineer" dates="Nov 2025 – Present">
          <li>Integrated three LLMs (Claude, Codex, Copilot) with model selection for tiered development and integrity enforcement.</li>
          <li>Published agent skills based on least-privileged access, MCP calls, and idempotent checks to minimize token consumption.</li>
          <li>Released an npm SDK and GitHub Actions CI/CD workflow to automate and cryptographically verify agent output.</li>
          <li>Created an RBAC protocol for operations across independent networks enforced through ECDSA and merkle trees.</li>
        </ResumeEntry>
        <ResumeEntry org="Frax Finance" role="Senior Software Engineer" dates="Oct 2023 – Apr 2026">
          <li>Introduced AI standards to the team and added practices that protect sensitive codebases.</li>
          <li>Codified development standards across the org for testing, deployments, Git and code review.</li>
          <li>Orchestrated Argo CD (Kubernetes) to monitor and modify state.</li>
          <li>Managed environments through AWS and deployments through GCP.</li>
          <li>Configured hundreds of variables across two dozen independent networks, where one wrong parameter could lose hundreds of millions of dollars for good, using a standard deployment and operations process I developed.</li>
          <li>Enlisted formal verification harnesses to prove protocol security.</li>
          <li>Cut a coordination cost we had assumed was unavoidable (O(N^2) to O(1)) with verified hub-and-spoke batches.</li>
        </ResumeEntry>
        <ResumeEntry org="Velodrome Finance" role="Software Engineer" dates="Sep 2022 – Sep 2023">
          <li>Hired as a consultant to fix an issue that had costs exceeding revenue and would have bankrupted the company; joined the core team full time after the fix.</li>
          <li>Used Jira in a globally remote team.</li>
          <li>Developed and upgraded a protocol with 24k DAU and migrated $100M.</li>
          <li>Coordinated shared cloud testing environments, modeling outcomes and infrastructure.</li>
        </ResumeEntry>
        <ResumeEntry org="MeTokens" role="Founding Software Engineer" dates="Feb 2021 – Sep 2022">
          <li>Took the company from ideation to production as the founding engineer, building an algorithmic pricing mechanism based on area under the curve. Solidity for backend, TypeScript for frontend/testing, GraphQL for exposing data.</li>
        </ResumeEntry>
        <ResumeEntry org="Northwestern University" role="Data Science Teaching Assistant" dates="Jan 2019 – Dec 2020">
          <li>Taught Python (pandas, ML), JavaScript (D3.js, React), and Tableau for four semesters.</li>
        </ResumeEntry>
        <ResumeEntry org="AllThingsTA" role="Quantitative Trader" dates="Jul 2018 – Jul 2019">
          <li>Reverse-engineered trading strategies in Python with linear regression and decision tree models for 100+ paying members.</li>
        </ResumeEntry>

        <h2>Projects</h2>
        <ResumeEntry org={<a href="https://github.com/pegahcarter/ta-indicators">TA-Indicators</a>} dates="2018 – Present">
          <li>Built a technical-analysis PyPI package with 150 stars, moving Pandas code to vectorized NumPy and charting with Matplotlib.</li>
        </ResumeEntry>

        <h2>Education</h2>
        <ResumeEntry org="Indiana University" role="Bachelor of Science : Non-profit Management" dates="Aug 2013 – May 2017" />

        <p className="closing">{CLOSING}</p>
      </Resume>
    </>
  );
}
