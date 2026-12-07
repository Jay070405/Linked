import CaseLayout from '../CaseLayout';
import {Go} from '../Go';
import {C, Chart, Diagram, Note, Noted, Table, TLDR} from '../CaseKit';
import {CoherenceCharts, WiringGrid} from '../charts';
import {LayersCompare, Pipeline, TestSet} from '../figures';

// Source: cases/p2-design-to-code/draft.md (v2). The author's wording is kept; bracketed evidence labels became
// margin notes or table labels. The repo and Figma file links are not public yet, and plugin validation comes later.

export default function DesignToCodeCase({item, reduced}) {
  return <CaseLayout item={item} reduced={reduced} legend={{
    labels: ['Measured', 'Sourced', 'Estimated', 'Hypothesis'],
    meanings: {Measured: 'From my benchmark', Sourced: 'Public, source named', Estimated: 'My assumption', Hypothesis: 'Not yet tested'},
  }}>
    <TLDR
      outcome="My pre-registered layout hypothesis failed: agents rebuilt responsive layouts even from the messiest file. In a follow-up ablation, binding variables alone made 6 of 6 builds follow a design-token change (median 50% without). I propose surfacing that check where the agent reads the file."
      facts={[
        ['Role', 'Solo: question, study design, Figma test file, scoring harness, analysis, plugin prototype, proposal'],
        ['When', 'October 2026'],
        ['Type', 'Independent research and prototype, not Figma work'],
      ]}
      note="Data, harness and protocol: link coming soon"/>

    <Diagram wide label="Measured"
      caption="The pricing screen (S2) built from the raw file (L0) and from the raw file with variables bound (L0V). Both files and both builds looked identical. Then I injected the same token change into each: primary to magenta, text to green, background to yellow, border to cyan. L0 picked up only primary and border; L0V followed all four.">
      <WiringGrid/>
    </Diagram>

    <h2>Problem</h2>
    <Noted>
      <p>Designers hand Figma files to coding agents through Figma’s MCP server. <C id="mcp">Figma reported the server’s weekly active users grew 5× quarter over quarter in Q1 2026,</C> <C id="ai-report">and its 2026 AI report found the share of designers who also do development rose from 21% to 41%.</C></p>
      <Note label="Sourced" claim="mcp">Figma Q1 2026 earnings release.</Note>
      <Note label="Sourced" claim="ai-report">Figma 2026 AI report.</Note>
    </Noted>
    <Noted>
      <p><C id="forum">A developer on Figma’s forum: “the model has to guess which token to use from the codebase based on the raw value provided.”</C> <C id="vallaure">A design-systems writer: “the pipe has nothing clean to read, and the result comes back messy.”</C></p>
      <Note label="Sourced" claim="forum">Figma Forum, Jun 2025.</Note>
      <Note label="Sourced" claim="vallaure">Christine Vallaure, Jul 2026.</Note>
    </Noted>
    <Noted>
      <p>The usual advice is “clean up your file first.” <C id="guide">Figma’s guide lists components, Code Connect, variables, semantic layer names and auto layout.</C> A designer on deadline can’t do all of that on every frame, and nothing says which habit matters most for agent output. <C id="check">Figma’s Check designs replaces hard-coded values with matching variables, but only on Organization and Enterprise plans, and isn’t framed around code generation.</C> <C id="scorers">None of the four third-party “AI-readiness” scorers I reviewed shows that its score predicts better code.</C></p>
      <Note label="Sourced" claim="guide">Figma developer docs.</Note>
      <Note label="Sourced" claim="check">Figma help center.</Note>
      <Note label="Sourced" claim="scorers">My review of 4 tools.</Note>
    </Noted>
    <p>My question: <strong>which file habits change what an agent builds?</strong></p>

    <h2>Evidence</h2>
    <p><strong>Test file.</strong> Six screens, each at three levels, plus an ablation level added later:</p>
    <Diagram wide
      caption="Six screens from one small design system. Sign-in (S1), settings (S3) and profile (S6) are 390 px mobile frames; pricing (S2), product grid (S4) and dashboard (S5) are 1440 px desktop frames. Each exists in four structural versions that render identically; shown: the L2 exports, cropped.">
      <TestSet/>
    </Diagram>
    <Table wide plainFirst name="The four levels of the test file"
      head={['Level', 'What the file has']}
      rows={[
        ['L2 Systematized', 'Variables bound everywhere, text styles, components, auto layout, semantic names'],
        ['L1 Structured', 'L2 minus variables, styles and components; auto layout and names kept'],
        ['L0 Raw', 'L1 minus auto layout; every layer renamed “Frame 12”, “Text” and so on'],
        [<strong key="l">L0V (ablation)</strong>, <strong key="v">L0 plus the same variable bindings as L2, and nothing else</strong>],
      ]}/>
    <Noted>
      <p><C id="identical">All versions of a screen export to byte-identical PNGs,</C> so agents always saw the same picture; only the structure changed.</p>
      <Note label="Measured" claim="identical">Compared every level’s PNG export.</Note>
    </Noted>
    <Diagram wide label="Measured"
      caption="The first 14 layers of the sign-in screen (S1). In L2 they have semantic names; 10 use auto layout, 3 are component instances and 13 are bound to variables for color, spacing or radius. In L0 they are generic frames and text: no auto layout, no instances, nothing bound. Both export to the same PNG.">
      <LayersCompare/>
    </Diagram>
    <p><strong>Protocol.</strong> Before running anything I wrote down the setup, metrics and five hypotheses (link coming soon). The main one (H2): without auto layout, the code would break when resized. Each frame went to a fresh Claude agent (Sonnet 5.5) with the same prompt: build this frame as one production-quality HTML file using the Figma MCP tools. This page reports one run per frame, 24 builds; a pre-registered second round is in progress. Every plan change is logged with its date and reason.</p>
    <Diagram wide caption="Each of the 24 frames went through this once, with nothing shared between builds.">
      <Pipeline/>
    </Diagram>

    <h3>Result 1, pre-registered: no detectable difference</h3>
    <Table wide numeric name="Pre-registered results by level" label="Measured" caption="Median of 6 builds per level."
      head={['Median (n = 6 per level)', 'L0', 'L1', 'L2']}
      rows={[
        ['Visual similarity to the Figma export (SSIM)', '0.985', '0.985', '0.984'],
        ['Responsive checks passed at two other widths', '6/6', '6/6', '6/6'],
        [<><code>position: absolute/fixed</code> declarations</>, '2', '2', '2'],
        ['Colors routed through CSS variables', '97%', '97%', '97%'],
      ]}/>
    <p>H2 failed. Given absolutely positioned code from an L0 frame, agents rebuilt the layout with flex and grid; one wrote, “The Figma output was all absolute positioning, so I rebuilt it as flex/gap.” These checks hit a ceiling, so the reading is “no detectable difference,” not “identical.”</p>

    <h3>Result 2, exploratory: did the code join the design system?</h3>
    <p>After the first six results came back flat, I added two measures, not pre-registered:</p>
    <ul>
      <li><strong>Name coverage:</strong> the share of the screen’s design-system variable names (such as <code>--color-text-primary</code>) that appear in the code.</li>
      <li><strong>Theme propagation:</strong> I injected CSS redefining four design-system variables, as if the team had shipped a token change, and measured how much of each token’s original color changed. It tests only whether the code is wired to the system’s names.</li>
    </ul>

    <h3>Result 3, the ablation</h3>
    <p>L2 differs from L1 in three things at once, so that result couldn’t say which mattered. L0V isolates variables:</p>
    <Chart wide label="Measured"
      title="Exploratory results, median of 6 builds per level. Design-system names used: L0 28%, L0V 100%, L1 33%, L2 100%. Follows a token change: L0 50%, L0V 100%, L1 37%, L2 100%."
      caption="Exploratory, not pre-registered. Bars: medians of 6 builds per level; lines: lowest and highest build. L0V is the raw file with variables bound and nothing else.">
      <CoherenceCharts/>
    </Chart>
    <Table wide numeric highlight={2} name="Ablation results by level" label="Measured" caption="Exploratory measures."
      head={['Median (n = 6 per level)', 'L0', 'L0V', 'L1', 'L2']}
      rows={[
        ['Design-system names used', '28%', <strong key="a">100%</strong>, '33%', '100%'],
        ['Follows a token change (4 tokens)', '50%', <strong key="b">100%</strong>, '37%', '100%'],
        ['…text color token', '0%', <strong key="c">100%</strong>, '0%', '100%'],
        ['…background token', '0%', <strong key="d">100%</strong>, '0%', '100%'],
        ['Variable names the agent invented', '14', <strong key="e">4</strong>, '13', '9'],
      ]}/>
    <p>All six L0V builds followed every token change, despite no auto layout, no components and meaningless layer names. Without variables the code was just as tidy (97% of colors went through CSS variables), but each agent invented its own names (<code>--color-text</code>, <code>--color-bg</code>, <code>--color-brand</code>). Changes reached only tokens whose generic names the agent happened to guess, mostly <code>--color-primary</code> and <code>--color-border</code>.</p>

    <h2>Insight</h2>
    <p>Agents recovered layout from the screenshot, but not the design system’s names unless the file carried them as variables.</p>
    <p>So “clean up your file” is two jobs. Auto layout and good names help the people who maintain the file; variable bindings reach the code. L1 had both habits people usually mean by a clean file, and behaved like L0.</p>
    <Noted>
      <p>The initial renders hid the cost of missing bindings; the token-change test exposed it. <C id="private">Each build without them added 11 to 15 private variable names,</C> <C id="audit">so a 50-screen product built this way would leave roughly 600 declarations to audit before a rebrand or dark mode.</C></p>
      <Note label="Measured" claim="private">Counted in the L0 and L1 builds.</Note>
      <Note label="Estimated" claim="audit">50 × ~12; declarations, not unique names.</Note>
    </Noted>

    <h2>Why it matters to Figma</h2>
    <Noted>
      <p>Figma’s bet on agents depends on generated code staying tied to the design system. <C id="seats">Customers paying over $100K a year who use MCP grew full seats about 70% faster than those who don’t,</C> and variables and libraries are the part of that system Figma owns. Code that invents its own tokens weakens the case for maintaining it in Figma.</p>
      <Note label="Sourced" claim="seats">Figma Q1 2026 prepared remarks.</Note>
    </Noted>
    <Noted>
      <p>The fix already exists in Check designs; the gap is distribution and timing. <C id="customers">Check designs reaches only Organization and Enterprise plans; of Figma’s about 690,000 paying customers, about 16,000 pay over $10,000 a year,</C> <C id="plans">so most paying teams probably can’t use it.</C> And it runs when a designer opens a panel, not when an agent reads the file.</p>
      <Note label="Sourced" claim="customers">Figma Q1 and Q2 2026 earnings.</Note>
      <Note label="Estimated" claim="plans">Plan mix isn’t disclosed.</Note>
    </Noted>

    <h2>Options and decision</h2>
    <Table wide plainFirst name="Options compared"
      head={['Option', 'Reach', 'Cost', 'Call']}
      rows={[
        ['A. Rank the habits in the docs, using evidence like this', 'Everyone, passively', 'Low', 'Yes, but not enough'],
        [<>B. Readiness note in the MCP response: <em>“Colors on this frame are raw values; 23 match variables in your library”</em></>, 'Every plan using MCP', 'Low', <strong key="b">Ship first</strong>],
        ['C. Bring Check designs’ existing “replace with variable” fix to Professional plans, linked from the note', 'Professional plans', 'Medium (reuses a shipped feature)', <strong key="c">Second, if B moves binding</strong>],
        ['D. Auto-convert frames to auto layout', 'Everyone', 'High', 'No: it didn’t move code output'],
      ]}/>
    <Noted>
      <p>B goes first because the agent is acting at that moment, and in my test it couldn’t recover names from the screenshot. B also tests demand cheaply: if designers who see the note don’t bind values, C isn’t worth building. <C id="stop">I’d stop B if it adds noticeable latency or fewer than 10% of noted frames gain bindings within a week.</C></p>
      <Note label="Hypothesis" claim="stop">My own threshold, untested.</Note>
    </Noted>

    <h2>Prototype: Agent-Ready</h2>
    <p>I built a Figma plugin prototype of the flow for teams without Check designs.</p>
    <ul>
      <li>Agent-relevant findings come first: how many values are raw, and how many exactly match an existing variable.</li>
      <li><strong>Bind to variables</strong> previews exact matches and applies them in one undoable step. When two variables share a value, it asks instead of guessing.</li>
      <li>Secondary checks (auto layout, naming, components) are labeled as helping people maintain the file, where my data says they matter.</li>
      <li>No single readiness grade: the ablation supports one finding about variables, and 24 builds can’t justify precise weights.</li>
      <li>Code Connect can’t be read from the plugin API, so it shows “not checked.”</li>
    </ul>
    {/* The product-design case about this check. */}
    <aside className="pp-slot-card is-live" aria-labelledby="pp-handoff-title">
      <h3 id="pp-handoff-title">Designing the handoff</h3>
      <p>The interaction design is its own case study: <Go to="/product/ready-for-agents">Ready for agents</Go>.</p>
    </aside>

    <h2>Metrics</h2>
    <Noted>
      <ul>
        <li><strong>North star:</strong> share of MCP code generations from frames where at least 90% of color and spacing values are bound to variables.</li>
        <li><strong>Leading:</strong> note impressions; frames that gain bindings within 7 days of a note; values bound per frame.</li>
        <li><strong>Downstream, where Figma sees the code</strong> (Make, Code Layers): share of generated style values that reference existing tokens.</li>
        <li><strong>Guardrails:</strong> added MCP latency; wrong bindings reported; note dismiss rate.</li>
        <li><strong>First experiment:</strong> A/B the note for MCP users; primary outcome is new bindings on the same frame within 7 days.</li>
      </ul>
      <Note label="Hypothesis">Proposed; none measured yet.</Note>
    </Noted>

    <h2>Limits</h2>
    <ul>
      <li><strong>Small and narrow.</strong> 24 builds, one model family, one run per frame so far, six screens from one small design system. Production files, large frames and other agents could behave differently.</li>
      <li><strong>Not tested:</strong> Code Connect and component reuse, which Figma calls the best route to real components. The name problem probably applies there too; unmeasured.</li>
      <li><strong>The theme test is name-based.</strong> It shows whether code uses the system’s names, not that a real token pipeline would pick it up.</li>
      <li><strong>No user interviews yet.</strong> Problem evidence comes from public posts; I’d interview designers who build with agents before pushing B.</li>
    </ul>

    <h2>Reflection</h2>
    <p>I expected auto layout to matter most; it didn’t. Pre-registering and logging every change kept me from rewriting the question afterwards. An outside review of my first draft noted the first result couldn’t separate variables from styles and components; L0V came from that review.</p>
    <p>Next: finish round 2, replicate with a second model family on the same captured inputs, add a Code Connect condition, and talk to five designers who build with agents.</p>
    <p>I built the harness and plugin with Claude Code. The 24 builds used Claude agents on purpose; they are the study’s subject.</p>
  </CaseLayout>;
}
