import type { Filled } from "./types";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  accent?: string; // the part of the name set in italic champagne
  joined?: boolean; // no space before the accent, as in QuantStream
  tag: string;
  kind: string; // a short label for the project list
  summary: string;
  label: { term: string; value: string }[];
  problem: Filled;
  approach: Filled;
  decisions: { title: string; body: string }[];
  // Each result is a claim with the conditions that make it true, shown by Show the work.
  results: { claim: string; detail: string; note: string }[];
  limits: Filled | null;
  links: { label: string; href: string }[];
  cover?: ProjectImage;
  needsScreens?: boolean; // shows a marker where screens should go
  study?: boolean; // a smaller data study, listed apart from the main case files
  upcoming?: boolean; // planned, not built: no results, screenshots or links until it exists
  gallery: (ProjectImage & { caption: string })[];
};

const github = "https://github.com/arai37ASU";
const repo = `${github}/opspilot-ai`;

export const projects: Project[] = [
  {
    slug: "opspilot-ai",
    name: "OpsPilot",
    accent: "AI",
    tag: "Case file, 2026",
    kind: "Machine learning · Python · SQL",
    summary: "A data pipeline and machine learning model that flag, as soon as a service ticket is created, whether it's likely to miss its deadline.",
    label: [
      { term: "Medium", value: "Python, PostgreSQL, XGBoost, FastAPI, Docker, JavaScript, LLM API" },
      { term: "Dimensions", value: "34,426 training tickets, 11,747 test tickets" },
      { term: "Provenance", value: "Synthetic university IT service desk, reproducible from a seed" },
      { term: "Status", value: "Running locally. Not yet deployed." },
    ],
    problem:
      "A missed deadline is usually discovered after the fact. A service-desk lead needs to know which new ticket to look at first, while there's still time to reassign it, escalate it or call the requester.",
    approach:
      "I generated a reproducible service desk, loaded it into PostgreSQL with constraints and SQL data-quality checks, and compared baselines, logistic regression, random forest and XGBoost. The result runs behind a FastAPI service with a hand-built dashboard, in Docker.",
    decisions: [
      {
        title: "Use only what's known at creation",
        body: "Reassignments and reopens would improve the score and ruin the point of it. The feature view excludes anything that arrives after a ticket is created.",
      },
      {
        title: "Score the test period once",
        body: "The model, its settings and its threshold were all chosen on three time-ordered validation folds. The test period was touched a single time.",
      },
      {
        title: "Set the threshold by capacity",
        body: "A desk can only review so many tickets. The threshold flags about 10%, an assumed capacity, and a real desk should pick its own point on the curve.",
      },
      {
        title: "Let code own the numbers",
        body: "Fixed rules write the plain-language explanations. A language model can take over the wording, but code still fills in the risk and the reasons, and a draft stating an unsupported number is rejected.",
      },
    ],
    results: [
      {
        claim: "Average precision of 0.680",
        detail: " on 11,747 held-out tickets, against 0.157 for no information.",
        note: "95% interval 0.661 to 0.699. A rule using the issue type's recent breach rate reached 0.313.",
      },
      {
        claim: "71.3% of flags were real",
        detail: " at the threshold, and those flags reached 46.0% of the tickets that breached.",
        note: "10.1% of tickets were flagged, close to the 10% capacity set on validation.",
      },
      {
        claim: "The probabilities mean what they say",
        detail: ", so risk can be shown to a lead as a percentage.",
        note: "Expected calibration error 0.005 on the test period.",
      },
    ],
    limits:
      "It flagged 1,189 tickets and 848 of them breached, but it missed 995 others that did. The tickets are synthetic, so these figures show the method recovers simulated patterns and say nothing about a real desk. It's a prompt to look at a ticket, and it should never be used to judge a team or an agent.",
    links: [
      { label: "Code", href: repo },
      { label: "Model card", href: `${repo}/blob/main/docs/model_card.md` },
    ],
    cover: {
      src: "/images/opspilot-simulator.jpg",
      alt: "The OpsPilot risk simulator, showing a ticket's 98% chance of missing its deadline, the reasons, and its risk across the day.",
      width: 1440,
      height: 1320,
    },
    gallery: [
      {
        src: "/images/opspilot-incidents.jpg",
        alt: "Incident radar: two years of daily ticket volume with suspected incidents marked.",
        width: 1440,
        height: 1060,
        caption: "Incident radar. Two years of daily volume, with suspected incidents marked.",
      },
      {
        src: "/images/opspilot-model.jpg",
        alt: "The model page: precision, recall and outcomes on the held-out test tickets.",
        width: 1440,
        height: 1130,
        caption: "The model page. Precision, recall and outcomes on the held-out tickets.",
      },
      {
        src: "/images/opspilot-overview.jpg",
        alt: "Overview: breach rate, ticket volume and breach rate over time.",
        width: 1440,
        height: 960,
        caption: "Overview. Breach rate and ticket volume over time.",
      },
    ],
  },
  {
    slug: "quantstream",
    name: "Quant",
    accent: "Stream",
    joined: true,
    tag: "Data pipeline, 2026",
    kind: "Data engineering · Python · dbt",
    summary: "A daily market-data pipeline that validates stock prices, computes technical features and builds a tested warehouse for Tableau dashboards.",
    label: [
      { term: "Medium", value: "Python, pandas, PostgreSQL with TimescaleDB, dbt, Airflow, Tableau, Docker, Terraform, GitHub Actions" },
      { term: "Dimensions", value: "5 tickers, 11,290 daily prices, 2018 to December 2026" },
      { term: "Provenance", value: "Yahoo Finance daily prices, via yfinance" },
      { term: "Status", value: "Runs locally. The AWS setup is tested as code, not deployed." },
    ],
    problem:
      "Market data arrives with gaps, bad rows and prices that get restated later. A pipeline that runs every day has to handle all three without duplicating rows or quietly storing mistakes.",
    approach:
      "Each run saves the raw download, rejects bad rows with a logged reason, merges the rest into TimescaleDB and computes returns, volatility, RSI and Bollinger Bands. dbt then turns those tables into a star schema that feeds three Tableau dashboards. Airflow schedules it all, with retries and a data check after every load.",
    decisions: [
      {
        title: "Compare prices with a tolerance",
        body: "The first re-run reported about 1,500 changed rows per ticker when nothing had changed. Yahoo's adjusted prices carry tiny rounding noise, so only a real move now counts as an update.",
      },
      {
        title: "Download the full history each time",
        body: "A dividend or split changes adjusted prices going back years. Loading only new days would leave the old ones wrong.",
      },
      {
        title: "Never fill in missing data",
        body: "Bad rows are dropped and long gaps are logged. Nothing is forward-filled or guessed.",
      },
    ],
    results: [
      {
        claim: "A second run changes nothing",
        detail: ": 0 rows inserted, 0 updated and 2,253 unchanged for each ticker.",
        note: "From the pipeline log of a repeat run on the same day.",
      },
      {
        claim: "One bad ticker doesn't stop the rest",
        detail: ". In a test with a made-up symbol, that task failed after three attempts while SPY loaded and passed its check.",
        note: "A real Airflow run on my laptop, shown below.",
      },
      {
        claim: "69 data tests on the warehouse",
        detail: " check keys, ranges, links between tables, and that every price arrives.",
        note: "Another 52 tests cover the pipeline and the Airflow workflow. GitHub Actions runs them all on every push.",
      },
    ],
    limits:
      "It covers daily prices only, from an unofficial source that suits learning and wouldn't suit a commercial system. The AWS design is checked against a mocked provider, which can't prove that a real server would start correctly. The warehouse SQL also runs on BigQuery, but only on a local emulator so far.",
    links: [{ label: "Code", href: `${github}/QuantStream` }],
    gallery: [
      {
        src: "/images/quantstream-airflow.jpg",
        alt: "An Airflow run where the made-up ticker's load task failed and both SPY tasks succeeded.",
        width: 1211,
        height: 908,
        caption: "Airflow. A made-up ticker fails while SPY loads and passes its check.",
      },
    ],
  },
  {
    slug: "va-contract-competition",
    name: "VA Contract",
    accent: "Competition",
    tag: "Data analysis, 2026",
    kind: "Data analytics · SQL · Tableau",
    summary: "An analysis of $379.2 billion in Department of Veterans Affairs contracts, asking how many companies really compete for them.",
    label: [
      { term: "Medium", value: "Python, pandas, SQL (DuckDB), statsmodels, Tableau" },
      { term: "Dimensions", value: "787,409 transactions, fiscal years 2019 to 2025" },
      { term: "Provenance", value: "Public federal spending records from USAspending.gov" },
      { term: "Status", value: "Complete, with recommendations. Independent of the VA." },
    ],
    problem:
      "About 91% of the department's contract dollars are coded as competed. That sounds healthy, but it doesn't say how many companies made an offer, or where only one did.",
    approach:
      "I cleaned seven years of public records in Python, modeled them in SQL and checked every year against the published totals. Regression models then compared awards of a similar product, size and year. A four-page Tableau workbook and a set of recommendations present the results.",
    decisions: [
      {
        title: "Reconcile before analyzing",
        body: "The first totals ran millions too high. The extra rows were contract vehicles rather than awards, and removing them brought every year within 0.012% of the published figure.",
      },
      {
        title: "Count offers only where they're clear",
        body: "On an order, the offer count may describe the parent contract. One-offer rates use the 63,393 competed stand-alone awards, a small share of the dollars.",
      },
      {
        title: "Compare offices on similar work",
        body: "Offices buy different things. Each one is measured against what its own mix of products, sizes and years would predict.",
      },
    ],
    results: [
      {
        claim: "Only 7% of dollars went to competed stand-alone contracts",
        detail: ". Another 59% were orders on competed contracts held by a single company.",
        note: "Shares of the $379.2B total. The other competed dollars were orders on shared contracts.",
      },
      {
        claim: "Three companies went from 35% to 59%",
        detail: " of the dollars between 2019 and 2025.",
        note: "Fiscal years, grouped by parent company under current ownership.",
      },
      {
        claim: "One in three awards drew a single offer",
        detail: ", and just over half of those were for medical and surgical supplies.",
        note: "36.1% of 63,393 competed stand-alone awards. 11,759 of the 22,896 one-offer awards were medical supplies.",
      },
    ],
    limits:
      "The data shows where to look. It can't show savings or waste, because it has no price for the same item bought two ways. Awards set aside for veteran-owned firms drew one offer less often, but that's an association, since those markets may have had more bidders to begin with.",
    links: [
      { label: "Code", href: `${github}/va-contract-competition` },
      { label: "Recommendations", href: `${github}/va-contract-competition/blob/main/docs/RECOMMENDATIONS.md` },
    ],
    gallery: [],
  },
  {
    slug: "retailiq",
    name: "Retail",
    accent: "IQ",
    joined: true,
    tag: "Analytics warehouse, 2026",
    kind: "Analytics engineering · dbt · Tableau",
    summary: "A retail data warehouse and Tableau dashboards that find products missing from the shelf and estimate what each gap costs.",
    label: [
      { term: "Medium", value: "Python, pandas, dbt, DuckDB, BigQuery SQL, Airflow, Docker, GitHub Actions, Tableau" },
      { term: "Dimensions", value: "10 stores, 96 products, 90 days, 30 dbt models" },
      { term: "Provenance", value: "Synthetic data from a store simulation I built" },
      { term: "Status", value: "Runs locally" },
    ],
    problem:
      "A store can have a product in the back room and still lose the sale, because nobody refilled the shelf. The inventory system shows stock, so the gap is easy to miss.",
    approach:
      "I simulated ten stores hour by hour, then damaged the files the way real exports get damaged. Python cleans them, dbt builds and tests a star schema, and Airflow runs the steps. Five Tableau dashboards show where shelves are empty and what to fix first.",
    decisions: [
      {
        title: "Keep every rejected row",
        body: "Bad rows go to their own table with a reason. A wrong rule can then be found and undone.",
      },
      {
        title: "Rank problems by money",
        body: "The attention list uses estimated lost revenue. A weighted score would need weights that someone has to defend.",
      },
      {
        title: "Leave empty-shelf hours out of the sales rate",
        body: "Counting them would make a product look slow exactly where it runs out most.",
      },
    ],
    results: [
      {
        claim: "The estimate came within 4%",
        detail: " of the truth: 12,143 lost units against the 12,652 that customers wanted and couldn't buy.",
        note: "The simulation records real demand, which the warehouse never sees, so the estimate can be checked.",
      },
      {
        claim: "6,626 times, the system was wrong about the shelf",
        detail: ": it showed stock while the shelf was empty.",
        note: "Out of 85,314 comparable product-days.",
      },
      {
        claim: "156 data tests",
        detail: " run on every build, covering keys, ranges, allowed values and links between tables.",
        note: "They run on DuckDB and on a local BigQuery emulator, with matching totals.",
      },
    ],
    limits:
      "The stores and sales are simulated, so the numbers show that the pipeline works and say nothing about real shops. The BigQuery version has run on an emulator, not on Google Cloud.",
    links: [{ label: "Code", href: `${github}/RetailIQ` }],
    cover: {
      src: "/images/retailiq-overview.jpg",
      alt: "The RetailIQ overview in Tableau: revenue, shelf availability, stockouts and the biggest estimated losses by store and category.",
      width: 1524,
      height: 784,
    },
    gallery: [
      {
        src: "/images/retailiq-stockouts.jpg",
        alt: "The stockouts dashboard: stockouts by day and cause, hours to refill by store, and products by estimated lost revenue.",
        width: 1524,
        height: 784,
        caption: "Stockouts. What caused them, and how long each store takes to refill.",
      },
    ],
  },
  {
    slug: "learnassist-ai",
    name: "LearnAssist",
    accent: "AI",
    tag: "AI application, 2026",
    kind: "RAG · Python · React",
    summary: "A course assistant that answers questions from uploaded readings, cites the exact passage, and is measured on how often it gets things right.",
    label: [
      { term: "Medium", value: "Python, FastAPI, FAISS, SQLite, Llama 3.2, MCP, React, TypeScript, Docker" },
      { term: "Dimensions", value: "37 evaluation questions, 2 sample courses, 6 MCP tools" },
      { term: "Provenance", value: "Original sample course materials, written for the project" },
      { term: "Status", value: "Live as a read-only demo" },
    ],
    problem:
      "Students already ask general chatbots about their coursework. The answers sound confident, but they may contradict what was taught, and there's no easy way to check them.",
    approach:
      "I built a retrieval pipeline that finds the relevant passages, asks a model for an answer with quotes, and checks that each quote really appears in the source. A fixed set of questions then measures accuracy, citations and refusals.",
    decisions: [
      {
        title: "Check every quote in code",
        body: "A citation counts only if its words appear in the retrieved passage. An answer with no valid citation is marked unverified.",
      },
      {
        title: "Keep the test questions separate",
        body: "Settings were chosen on 12 questions and measured on 25 others. I didn't re-tune after seeing the test results.",
      },
      {
        title: "Compare against no model at all",
        body: "A baseline that only quotes retrieved sentences shows what the language model adds, and what it costs.",
      },
    ],
    results: [
      {
        claim: "The right passage, 20 times out of 20",
        detail: ", among the top five results for every answerable test question.",
        note: "Small sample course material, so retrieval is easier here than on a full library.",
      },
      {
        claim: "The model refused better but answered worse",
        detail: ". Llama 3.2 declined 3 of 5 unanswerable questions against the baseline's 1, but got 55% of answers right against 70%.",
        note: "25 test questions. It lost points mostly for correct answers with a missing or paraphrased citation.",
      },
      {
        claim: "87% of its citations were real quotes",
        detail: ", and the check caught the rest.",
        note: "Llama 3.2 (3B) running on an 8 GB laptop.",
      },
    ],
    limits:
      "The test set is small and the model is a 3-billion-parameter one. The check confirms that a quote exists, not that it supports the answer, so a real but unrelated quote can still pass. The live demo uses the baseline without a language model.",
    links: [
      { label: "Live demo", href: "https://learnassist-demo.onrender.com" },
      { label: "Code", href: `${github}/learnassist-ai` },
    ],
    cover: {
      src: "/images/learnassist-answer.jpg",
      alt: "LearnAssist answering a question about negative edge weights, with the cited PDF page open below the answer.",
      width: 1211,
      height: 908,
    },
    gallery: [
      {
        src: "/images/learnassist-evaluation.jpg",
        alt: "The evaluation page comparing Llama 3.2 with the baseline on accuracy, refusals, citations and speed.",
        width: 1211,
        height: 908,
        caption: "Evaluation. Both answer engines on the same questions.",
      },
      {
        src: "/images/learnassist-home.jpg",
        alt: "The LearnAssist start screen, drawn as a pixel-art sea with a small mascot in a boat.",
        width: 1211,
        height: 908,
        caption: "The start screen, with Pip the mascot.",
      },
    ],
  },
  {
    slug: "gpuinsight",
    name: "GPU",
    accent: "Insight",
    joined: true,
    tag: "Benchmark study, 2026",
    kind: "ML performance · PyTorch",
    summary: "A benchmark that measures when a GPU actually beats a CPU for machine learning work, and by how much.",
    label: [
      { term: "Medium", value: "Python, PyTorch, pandas, Plotly, Streamlit, GitHub Actions" },
      { term: "Dimensions", value: "8 workloads, 30 repeats per case, 3 full runs" },
      { term: "Provenance", value: "Measured on an Apple M2 laptop with 8 GB of memory" },
      { term: "Status", value: "Complete on Apple hardware. NVIDIA results still to come." },
    ],
    problem:
      "\"Use a GPU, it's faster\" is only sometimes true. Every job handed to a GPU has a fixed cost, so small ones can run slower. It helps to know where that line sits before paying for one.",
    approach:
      "I timed the same matrix, tensor, inference and training workloads on a CPU and a GPU, at sizes from small to large. Results go through validation into a dashboard that shows where the GPU starts to win.",
    decisions: [
      {
        title: "Wait for the GPU to finish",
        body: "PyTorch returns before the GPU is done. The timer waits at both ends of each sample, or the GPU would look faster than it is.",
      },
      {
        title: "Report the median and flag the noise",
        body: "One slow outlier shouldn't decide a result. Anything that varies by more than 15% is marked as noisy.",
      },
      {
        title: "Leave unavailable numbers empty",
        body: "Apple GPUs don't report utilization here. Those cells stay blank with a reason, never an estimate.",
      },
    ],
    results: [
      {
        claim: "The GPU lost on small jobs",
        detail: ", running at under a fifth of the CPU's speed for single-item inference.",
        note: "0.16 to 0.19 times CPU speed for a small neural network at batch size 1, across three runs.",
      },
      {
        claim: "About 4.7 times faster on large batches",
        detail: " of image-model inference, where the CPU had already levelled off.",
        note: "4.72 to 4.76 times for a small CNN at batch size 512, across three runs.",
      },
    ],
    limits:
      "These are results from one laptop, with small untrained models and random input, so they measure speed and not accuracy. The NVIDIA path is written but hasn't been run on real hardware yet.",
    links: [{ label: "Code", href: `${github}/gpuinsight` }],
    cover: {
      src: "/images/gpuinsight-overview.jpg",
      alt: "The GPUInsight dashboard: eight small charts showing GPU speed relative to the CPU as the work gets larger.",
      width: 1440,
      height: 1049,
    },
    gallery: [
      {
        src: "/images/gpuinsight-batch.jpg",
        alt: "Two charts showing throughput and waiting time for CNN inference as batch size grows.",
        width: 1440,
        height: 842,
        caption: "Batch size. Throughput, and what it costs in waiting time.",
      },
    ],
  },
  {
    slug: "pqready",
    name: "pq",
    accent: "ready",
    joined: true,
    tag: "Security tool, 2026",
    kind: "Security · Python · C",
    summary: "A scanner that finds the cryptography a future quantum computer could break, in code and on servers, and ranks what to replace first.",
    label: [
      { term: "Medium", value: "Python, FastAPI, OpenSSL, C, JavaScript, Docker, GitHub Actions" },
      { term: "Dimensions", value: "5 source languages, 4 local TLS servers, 198 tests" },
      { term: "Provenance", value: "Tested on sample code, installed Python packages and the public Kyber reference code" },
      { term: "Status", value: "Complete. Runs locally." },
    ],
    problem:
      "Large quantum computers will be able to break the public-key cryptography most software relies on, and traffic recorded today can be decrypted once they exist. Before anyone can replace it, they have to find where it's used.",
    approach:
      "I built a scanner that reads source code and checks TLS servers, then ranks every finding with the reasons shown. It exports a standard inventory and can fail a build that adds risky cryptography. In a separate experiment, I timed the Kyber reference code, the basis of the new key-exchange standard, before and after a known security fix.",
    decisions: [
      {
        title: "Show the reasons behind every score",
        body: "A score is a sum of written rules, printed next to the finding. Anyone who disagrees can point at the rule.",
      },
      {
        title: "Trust only what was negotiated",
        body: "My first server check reported post-quantum support that wasn't there. The connection had quietly fallen back to an older method, so now only the method actually used counts.",
      },
      {
        title: "Keep scanning off the web",
        body: "The dashboard only reads saved reports. If it could scan on request, anyone who opened it could make the server read private files.",
      },
    ],
    results: [
      {
        claim: "All 65 code findings in real packages were real",
        detail: ", but the first version had found only 38 of them.",
        note: "2,239 files of installed Python packages. Comparing the results with a text search showed what was missing.",
      },
      {
        claim: "A compiler setting decided whether a known bug leaked",
        detail: ". One old Kyber function took up to 1.7% longer on some inputs than on others. I found no leak in the fixed code, or with a different compiler setting.",
        note: "Apple M2, clang -Oz against -O3, five runs each. The 1.7% used inputs chosen to show it, and 0.9% used ordinary ones.",
      },
      {
        claim: "Post-quantum key exchange cost bytes, not time",
        detail: ": about 2,250 more bytes per connection, and 0.1 to 0.2 milliseconds.",
        note: "40 handshakes per method on one laptop, with no network in between.",
      },
    ],
    limits:
      "It finds cryptography that's visible in the code, so anything chosen while the program runs is missed. Accuracy for Java, Go, JavaScript and C has only been measured on sample code. The timing results come from single functions on one laptop. They aren't an attack, and no key was recovered.",
    links: [
      { label: "Code", href: `${github}/pqready` },
      { label: "Design notes", href: `${github}/pqready/blob/main/docs/DESIGN.md` },
    ],
    cover: {
      src: "/images/pqready-readiness.jpg",
      alt: "The pqready dashboard: 7 of 27 public-key uses are post-quantum, drawn as points on a lattice, above a table of four test servers.",
      width: 1279,
      height: 859,
    },
    gallery: [
      {
        src: "/images/pqready-timing.jpg",
        alt: "Timing differences for five Kyber functions before and after the fix. Two rows show a leak before it and none after.",
        width: 1279,
        height: 859,
        caption: "The timing lab. Kyber functions before and after the fix.",
      },
    ],
  },
  {
    slug: "gender-pay-gap",
    name: "Gender Pay",
    accent: "Gap",
    tag: "Data study",
    kind: "Data analysis · R",
    study: true,
    summary: "An R analysis of how the gender pay gap changes with education, job title, seniority, performance and bonuses.",
    label: [
      { term: "Medium", value: "R, dplyr, tidyr, readr, ggplot2, plotly" },
      { term: "Dimensions", value: "About 1,000 employee records" },
      { term: "Provenance", value: "Glassdoor Gender Pay Gap dataset, via Kaggle" },
      { term: "Status", value: "Complete, with analysis on GitHub" },
    ],
    problem:
      "A single headline pay gap hides where the difference actually sits. This study asks whether education narrows it, how seniority and performance affect it, and whether bonuses are shared equitably.",
    approach:
      "I removed incomplete records, filtered base-pay outliers by Z-score, and derived total compensation from base pay and bonus. I then compared pay across education, job title, department, seniority and performance in R.",
    decisions: [],
    results: [
      {
        claim: "The gap widened at advanced degrees",
        detail: ", especially at PhD level, even though pay rose with education for both genders.",
        note: "From the project's written findings.",
      },
      {
        claim: "Similar ratings didn't mean similar pay",
        detail: ". At comparable seniority and performance, women often received lower total compensation.",
        note: "From the project's written findings.",
      },
    ],
    limits:
      "The data is self-reported, so it may carry bias, and this is correlation, not causation. It has no multi-year trends, and it leaves out factors like negotiation, career breaks and cost of living.",
    links: [{ label: "Code", href: `${github}/Gender-Pay-Gap-Analysis` }],
    gallery: [],
  },
  {
    slug: "budget-tracker",
    name: "Budget",
    accent: "Tracker",
    tag: "Reporting tool, 2026",
    kind: "Financial reporting · Python",
    summary: "A reporting tool that turns a department's ledger and open purchase orders into budget reports, a year-end forecast and a list of errors to fix.",
    label: [
      { term: "Medium", value: "Python, pandas, matplotlib, pytest" },
      { term: "Dimensions", value: "8 budget accounts, 4 reports, 3 charts" },
      { term: "Provenance", value: "Generated data, modeled on a university department" },
      { term: "Status", value: "Complete" },
    ],
    problem:
      "Money that's been promised but not yet paid is easy to miss. An account can look healthy in the ledger while an open purchase order has already used up the rest of it.",
    approach:
      "The tool checks that every ledger entry balances, compares spending and open orders with the budget, projects the year end, and lists whatever needs attention.",
    decisions: [
      {
        title: "Check each transaction, not the total",
        body: "Two errors in opposite directions can cancel out. Checking entries one at a time catches both.",
      },
      {
        title: "Count what's on order",
        body: "Open purchase orders come off the available balance, but stay out of the forecast, where they'd be counted twice.",
      },
    ],
    results: [
      {
        claim: "Hardware was over budget before it was paid for",
        detail: ": 102.8% committed, once $105,000 of open orders was counted.",
        note: "Generated data, six months into the fiscal year.",
      },
      {
        claim: "Both planted errors were found",
        detail: ": a mistyped amount and a charge with no matching credit.",
        note: "I put two mistakes in the ledger on purpose to test the check.",
      },
    ],
    limits:
      "The data is generated. The forecast assumes spending stays even month to month, so a large yearly bill would throw it off.",
    links: [{ label: "Code", href: `${github}/budget-tracker` }],
    cover: {
      src: "/images/budget-usage.jpg",
      alt: "Bar chart of budget committed by account, with computer hardware at 103% and over budget.",
      width: 1350,
      height: 720,
    },
    gallery: [
      {
        src: "/images/budget-forecast.jpg",
        alt: "Bar chart of projected year-end spending, with travel and contract services over budget.",
        width: 1350,
        height: 720,
        caption: "Year-end forecast at the current monthly pace.",
      },
    ],
  },
  {
    slug: "jobque-ai",
    name: "JobQue",
    accent: ".ai",
    joined: true,
    tag: "Internship and capstone, Aug 2025 to May 2026",
    kind: "Frontend internship · React",
    summary: "Frontend work on JobQue.ai's workflows, navigation and forms, built in React during my internship with Qualaces.",
    needsScreens: true,
    label: [
      { term: "Medium", value: "React, JavaScript, HTML and CSS, Firebase, REST and AWS-backed APIs" },
      { term: "Dimensions", value: "15+ components, 20+ issues resolved, 5+ developers" },
      { term: "Provenance", value: "Frontend Developer Intern, Qualaces, remote" },
      { term: "Status", value: "Internship complete" },
    ],
    problem: { pending: "what JobQue.ai does and who it's for" },
    approach:
      "I worked with developers and sponsor stakeholders in weekly sprints, turning product requirements into features and carrying them through implementation, code review and testing in GitHub.",
    decisions: [],
    results: [
      {
        claim: "15+ React components",
        detail: " built and refined across responsive workflows, navigation, forms and product interactions.",
        note: "From my LinkedIn record of the internship.",
      },
      {
        claim: "20+ issues resolved",
        detail: " across UI, usability and integration, through testing, debugging and code refinement.",
        note: "From my LinkedIn record of the internship.",
      },
    ],
    limits: { pending: "what you'd do differently, or what you'd want to fix next" },
    links: [],
    gallery: [],
  },
];

// Being built, with no case study yet. Listed after the finished projects.
export const inDevelopment: { name: string; accent: string; summary: string }[] = [];

export function fullName(project: Project) {
  if (!project.accent) return project.name;
  return project.joined ? `${project.name}${project.accent}` : `${project.name} ${project.accent}`;
}

export function nextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
