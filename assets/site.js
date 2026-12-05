const details={
procurement:{k:'Existing independent project · In progress',t:'European Defence Procurement Tracker',body:`<p><b>Problem.</b> Procurement notices are public, but fragmented records and inconsistent classifications make it difficult to explore patterns over time, across buyers and procurement categories.</p><h4>Why this project?</h4><p>European defence spending and procurement have become important policy questions. The project tests whether public TED data can be made more accessible for structured analysis—without treating published notices as a complete picture of defence expenditure.</p><h4>Proof of concept</h4><ul><li>Ingest procurement notices through the TED API.</li><li>Normalise notice metadata and procurement classifications.</li><li>Store structured data in a queryable analytical layer.</li><li>Support filters beyond a single “defence” keyword, including multiple CPV categories.</li><li>Expose data coverage, update status and known gaps alongside visual exploration.</li></ul><h4>Evaluation</h4><p>Assess ingestion reliability, record completeness, classification quality, duplicate handling and the difference between notice counts and actual procurement value.</p><p><b>Repository:</b> <a href="https://github.com/navieiin/european-defence-procurement-tracker" target="_blank" rel="noopener">GitHub ↗</a></p><p><b>Current boundary:</b> This is an independent project under development, not an operational government intelligence system.</p>`},
observatory:{k:'Proposed · To be developed',t:'AI Governance Observatory',body:`<p><b>Problem.</b> AI governance instruments are distributed across laws, standards, strategies and institutional guidance. Their existence does not automatically reveal who is accountable or how oversight works.</p><h4>Research question</h4><p>How do different governance frameworks allocate responsibility, oversight and remedies across the AI system lifecycle?</p><h4>Proof of concept</h4><p>A searchable, source-linked register of instruments and institutions, with a structured schema for jurisdiction, scope, obligations, responsible actors, oversight mechanisms and implementation status.</p><h4>Evidence and evaluation</h4><p>Use primary legal and institutional documents; validate classifications against source text; make uncertainty and interpretation visible. The first version will be a comparative research tool, not a legal compliance product.</p>`},
quality:{k:'Proposed · To be developed',t:'Data Quality Observatory',body:`<p><b>Problem.</b> Dashboards can make poor data look authoritative. Teams need to know whether the underlying data is complete, valid, consistent and timely before relying on it.</p><h4>Design question</h4><p>Can a transparent monitoring workflow make data quality problems visible, traceable and actionable?</p><h4>Proof of concept</h4><p>A sample pipeline with configurable validation rules, issue severity, dataset-level quality indicators, exception records and a remediation log. Use a clearly labelled sample dataset initially.</p><h4>Evaluation</h4><p>Test rule coverage, false positives, detection latency and whether issue ownership can be traced. The prototype will demonstrate a workflow, not certify data as universally “high quality”.</p>`},
spending:{k:'Proposed · To be developed',t:'Public Spending Explorer',body:`<p><b>Problem.</b> Public expenditure data is difficult to compare across policy domains, years and administrative classifications. Headline totals can conceal changes in composition and reporting.</p><h4>Research question</h4><p>What can comparable public expenditure data tell us about changing government priorities—and what can it not tell us?</p><h4>Proof of concept</h4><p>Build a reproducible pipeline from a documented open dataset, harmonise categories where defensible, and create an interactive explorer with source notes and methodological caveats.</p><h4>Evaluation</h4><p>Document coverage, classification breaks, inflation treatment and comparability limits. Avoid claiming that spending alone measures policy outcomes.</p>`},
evaluation:{k:'Proposed · To be developed',t:'AI Model Evaluation Lab',body:`<p><b>Problem.</b> Model capability is often summarised by a single benchmark score, even though performance can vary by task, population, prompt, context and failure type.</p><h4>Research question</h4><p>How stable are model outputs across a defined set of tasks and conditions, and which failure modes are hidden by aggregate scores?</p><h4>Proof of concept</h4><p>A reproducible evaluation harness with versioned test cases, defined scoring rubrics, error categories and comparison reports. Start with a narrow task and transparent dataset.</p><h4>Evaluation</h4><p>Track reproducibility, inter-rater agreement where human judgement is used, subgroup performance where appropriate, and limitations of the test set. No claims of comprehensive model safety.</p>`},
digital:{k:'Proposed · To be developed',t:'Digital Government Benchmark',body:`<p><b>Problem.</b> Digital government rankings can compress complex institutional capabilities into a single score and obscure differences in service quality, inclusion and implementation.</p><h4>Research question</h4><p>Which institutional and service-level dimensions help explain meaningful digital public-service capability?</p><h4>Proof of concept</h4><p>A comparative framework using a limited set of documented indicators, country profiles, source links and a transparent scoring or qualitative assessment method.</p><h4>Evaluation</h4><p>Test indicator validity, missingness, cross-country comparability and sensitivity to weighting. Treat the output as an analytical framework, not a definitive league table.</p>`}
};

const navButton = document.querySelector('.menu');
const nav = document.getElementById('primary-navigation');
navButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('show');
  navButton.setAttribute('aria-expanded', String(open));
  navButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navButton.textContent = open ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('show');
  navButton?.setAttribute('aria-expanded', 'false');
  if (navButton) { navButton.textContent = '☰'; navButton.setAttribute('aria-label', 'Open navigation'); }
}));

const filterButtons = [...document.querySelectorAll('.filter')];
const projectCards = [...document.querySelectorAll('.project')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  projectCards.forEach(card => {
    const categories = card.dataset.category.split(/\s+/);
    card.hidden = !(filter === 'all' || categories.includes(filter));
  });
}));

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalKicker = document.getElementById('modal-kicker');
const modalContent = document.getElementById('modal-content');
const closeButton = modal?.querySelector('.close');
let previouslyFocused = null;
function openModal(id) {
  const detail = details[id];
  if (!detail || !modal) return;
  previouslyFocused = document.activeElement;
  modalKicker.textContent = detail.k;
  modalTitle.textContent = detail.t;
  modalContent.innerHTML = detail.body;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeButton?.focus();
}
function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  previouslyFocused?.focus();
}
document.querySelectorAll('.detail').forEach(button => button.addEventListener('click', () => openModal(button.dataset.id)));
closeButton?.addEventListener('click', closeModal);
modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => {
  if (!modal?.classList.contains('open')) return;
  if (event.key === 'Escape') { closeModal(); return; }
  if (event.key === 'Tab') {
    const focusable = [...modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
