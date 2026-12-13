// Run: npm run pages   (rewrites every page HTML file from the content below)
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const faqHtml = fs.readFileSync(path.join(root, 'src/partials/faq.html'), 'utf8')

const wrap = 'mx-auto max-w-6xl px-5'
const h2 = 'font-display text-3xl font-extrabold tracking-tight md:text-4xl'

/* ---------------- content ---------------- */
const services = [
  { slug: 'assignment-guidance', name: 'Assignment guidance', short: 'One-to-one help planning, structuring and reviewing your own assignment work.',
    lead: 'Understand the question, plan your answer and learn what a strong draft looks like, then write it yourself.',
    helps: ['Break the brief and marking rubric into a checklist you can follow', 'Plan the structure and argument before you start writing', 'Talk through feedback on a draft that you wrote', 'Clear up referencing questions (APA, Harvard, OSCOLA and others)'],
    bring: ['The assignment brief and rubric', 'Your outline or draft, if you have one', 'Your deadline and word count'],
    leave: ['A clear plan you can follow', 'Notes on the strengths and gaps in your draft', 'Confidence to finish and submit it yourself'] },
  { slug: 'project-support', name: 'Project support', short: 'Mentoring through project scoping, milestones, methods and feedback rounds.',
    lead: 'A mentor who helps you scope the project, choose a method and keep moving, while the work and the decisions stay yours.',
    helps: ['Narrow a broad idea into a question you can answer in time', 'Set milestones that fit your deadline', 'Talk through method choices and why they suit your question', 'Run feedback rounds on the parts you have written'],
    bring: ['The project brief and any supervisor comments', 'Your current idea, even if it is rough', 'Key dates from your programme'],
    leave: ['A scoped question and a realistic timeline', 'A method you can explain and defend', 'A habit of checking progress against milestones'] },
  { slug: 'report-writing', name: 'Report writing support', short: 'Coaching on structure, argument, referencing and clarity in your reports.',
    lead: 'Coaching on how reports are built, so your own findings are organised, argued and referenced clearly.',
    helps: ['Shape the structure: summary, analysis, discussion, conclusion', 'Strengthen the link between your evidence and your argument', 'Review clarity, tone and flow in sections you wrote', 'Check that citations and the reference list follow your required style'],
    bring: ['The report brief and rubric', 'The sections you have drafted', 'Your data or sources, if relevant'],
    leave: ['A report outline matched to the marking criteria', 'Specific comments you can act on', 'A sharper sense of how to argue in writing'] },
  { slug: 'presentation-design', name: 'Presentation design', short: 'Help shaping slides and delivery so your ideas land clearly.',
    lead: 'Turn your own analysis into a clear story, with slides that support you and delivery you feel ready for.',
    helps: ['Find the one message each slide has to carry', 'Structure the talk to fit your time limit', 'Improve layout, charts and readability', 'Rehearse delivery and likely questions'],
    bring: ['The presentation brief and time limit', 'Your notes or a first slide draft', 'Your audience: peers, panel or client'],
    leave: ['A storyline with a clear opening and close', 'Slides that are easy to read from the back of a room', 'A practised talk and answers to likely questions'] },
  { slug: 'quiz-preparation', name: 'Quiz and exam preparation', short: 'Practice sessions, revision plans and concept walkthroughs.',
    lead: 'Revise concepts properly and practise with questions we create for study, so you walk in prepared.',
    helps: ['Build a revision plan from the syllabus and your calendar', 'Walk through concepts you find confusing', 'Practise with study questions in the style of your course', 'Review your answers and learn from the mistakes'],
    bring: ['The syllabus or topic list', 'Past papers or notes your university provides', 'Your exam or quiz date'],
    leave: ['A day-by-day revision plan', 'Concepts you can explain in your own words', 'Practice under realistic conditions'] },
]

const countries = [
  { slug: 'uk', name: 'United Kingdom', form: 'United Kingdom',
    points: ['Taught master\'s degrees usually end with a dissertation, often after coursework modules. Word counts and timing vary by school.', 'A pass mark of around 50% is common at master\'s level, with merit and distinction bands above it. Your handbook has the exact figures.', 'Referencing differs by department: Harvard and APA are common, and law often uses OSCOLA.', 'Similarity-checking tools such as Turnitin are widely used, and misconduct procedures are formal. Most universities also have a process for extenuating circumstances.'] },
  { slug: 'usa', name: 'United States', form: 'United States',
    points: ['Grades are usually letter-based with a GPA. Many graduate programmes expect you to keep a B average to stay in good standing.', 'APA is common, with Chicago, MLA or IEEE in some fields.', 'Programmes may offer a thesis route or a non-thesis route with a capstone or comprehensive exam.', 'Weekly assignments, discussion posts and participation can matter as much as the final project. Honour codes are taken seriously.'] },
  { slug: 'canada', name: 'Canada', form: 'Canada',
    points: ['Master\'s routes are often course-based, major research paper (MRP) or thesis. Each has different expectations.', 'APA is common, though some disciplines expect Chicago or other styles.', 'Grading scales differ by province and university, and graduate pass thresholds are often higher than at undergraduate level.', 'Academic integrity offices are active, and expectations on citation and collaboration are explicit.'] },
  { slug: 'australia', name: 'Australia', form: 'Australia',
    points: ['Results are commonly banded as Pass, Credit, Distinction and High Distinction. Your university sets the cut-offs.', 'APA 7 is widely used, with Harvard-style variants at some universities.', 'Terms move fast, with assessments often spread across short trimesters or semesters, so planning early matters.', 'Universities apply strict rules on unauthorised assistance, and the sector is regulated on academic integrity.'] },
  { slug: 'ireland', name: 'Ireland', form: 'Ireland',
    points: ['A master\'s sits at Level 9 of the National Framework of Qualifications, and many taught programmes run for one year.', 'Harvard and APA are both used, depending on the school.', 'Results are commonly described as distinction, merit and pass, though bands vary between institutions.', 'A dissertation or research project is usually due late in the programme, and plagiarism policies are strictly applied.'] },
]

const posts = [
  { slug: 'manage-assignment-deadlines', title: 'How to manage several assignment deadlines at once', desc: 'A practical way to sequence overlapping master\'s deadlines without burning out.', read: '4 min read',
    body: `<p>Clashing deadlines are the most common reason students contact us. The fix is rarely working harder. It is working in a better order.</p>
<h2>1. Put every deadline in one place</h2><p>List each assessment with its date, weight and word count. Seeing everything together shows which task is genuinely urgent and which only feels urgent.</p>
<h2>2. Work backwards from the due date</h2><p>For each assignment, set three checkpoints: a plan, a rough draft and a final edit. Give the edit its own slot. Skipping it is where avoidable marks are lost.</p>
<h2>3. Start with the rubric</h2><p>Turn the marking criteria into a checklist before you read a single source. It keeps your reading focused on what will be marked.</p>
<h2>4. Protect small, daily blocks</h2><p>Ninety focused minutes a day beats a weekend panic. Put the blocks in your calendar as if they were classes.</p>
<h2>5. Ask early</h2><p>If a deadline is not realistic, speak to your tutor or student support before it passes. Universities have extension processes, and they work best when used early.</p>` },
  { slug: 'structure-masters-report', title: 'How to structure a master\'s report', desc: 'A simple framework for organising a report so your argument is easy to follow.', read: '5 min read',
    body: `<p>A strong report is easy to navigate. The reader should always know what you are claiming and why.</p>
<h2>Start with the question</h2><p>Write your central question or objective in one sentence. If you cannot, the report is not ready to be written yet.</p>
<h2>Use a predictable skeleton</h2><p>Most reports follow some version of this: summary, introduction, background or literature, method, findings, discussion, conclusion and references. Check your brief, because some programmes ask for a different order.</p>
<h2>One idea per paragraph</h2><p>Open each paragraph with a claim, support it with evidence, then say what it means for your question. This habit alone improves clarity quickly.</p>
<h2>Make the discussion do the work</h2><p>Findings describe what you found. The discussion explains why it matters and how it connects to the sources you cited. Many drafts under-develop this section.</p>
<h2>Edit in layers</h2><p>Check structure first, then argument, then sentences, then references. Reading aloud catches most of what is left.</p>` },
  { slug: 'presentation-that-impresses', title: 'How to give a presentation that impresses your panel', desc: 'Clear, honest advice on slides, storytelling and nerves for assessed presentations.', read: '4 min read',
    body: `<p>Panels rarely remember slide count. They remember whether your message was clear and whether you sounded sure of your own work.</p>
<h2>Decide the one takeaway</h2><p>Finish this sentence before you open any slide software: "After this talk, the audience should know that ____."</p>
<h2>One message per slide</h2><p>Use the slide title as the message, then show only what supports it. Cut text you would simply read out.</p>
<h2>Design for the back of the room</h2><p>Use large type, high contrast and charts with labelled axes. If a slide needs a magnifying glass, split it.</p>
<h2>Rehearse out loud, with a timer</h2><p>Three timed run-throughs reveal where you rush and where you ramble. Rehearse the opening and closing most, because nerves hit hardest at the start.</p>
<h2>Prepare for questions</h2><p>List five questions a sceptical examiner might ask, and practise short, honest answers. Saying "I did not test that, and here is how I would" is a strong answer.</p>` },
]

/* ---------------- templates ---------------- */
let lastTrail = null
const crumbSchema = (url) => {
  if (!lastTrail || lastTrail.length < 2) return ''
  const t = lastTrail; lastTrail = null
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: t.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: '@@site' + (href || url) })) })}</script>\n`
}
const page = ({ url, title, desc, body, schema = '', noindex = false }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="@@site${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="@@site${url}">
@@include("head-boot.html")
@@include("head-assets.html")
@@include("schema-org.html")
${schema}${crumbSchema(url)}</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
@@include("chrome.html")
<main id="main">
${body}
</main>
@@include("end.html")
</body>
</html>
`

const jsonld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>\n`
const crumbs = (items) => `<nav class="crumbs mb-5" aria-label="Breadcrumb">${items.map(([t, h]) => (h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`)).join(' <span aria-hidden="true">/</span> ')}</nav>`

const pageHero = ({ trail, title, lead, actions = '' }) => (lastTrail = trail, `<section class="page-hero"><div class="${wrap}">
  ${crumbs(trail)}
  <h1 class="max-w-3xl font-display text-4xl font-extrabold tracking-tight md:text-6xl" data-reveal>${title}</h1>
  <p class="muted mt-5 max-w-2xl text-lg leading-relaxed">${lead}</p>
  ${actions ? `<div class="mt-8 flex flex-wrap gap-3">${actions}</div>` : ''}
</div></section>`)

const quoteBtn = (q = '') => `<a class="btn btn-amber" href="/contact/${q}#quote" data-magnetic>Get a Free Quote</a>`

const ctaBand = (q = '') => `<section class="${wrap} pb-24" data-reveal><div class="glass relative overflow-hidden rounded-3xl p-8 md:p-12">
  <div class="mesh-blob blob-a !h-56 !w-56 opacity-30" aria-hidden="true"></div><div class="mesh-blob blob-c !right-6 !left-auto !h-40 !w-40" aria-hidden="true"></div>
  <div class="relative max-w-2xl"><h2 class="${h2}">Stuck on something? Tell us where.</h2>
  <p class="muted mt-3 text-lg">Share your course, deadline and the part you find hard. We reply with a clear plan and a fee. No obligation, and you stay the author.</p>
  <div class="mt-7 flex flex-wrap gap-3">${quoteBtn(q)}<a class="btn btn-navy" href="https://wa.me/919001717879" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div></div>
</div></section>`

const card = (title, text, href) => `<a class="glass card-link rounded-2xl p-6" href="${href}" data-reveal-item><h3 class="font-display text-xl font-bold">${title}</h3><p class="muted mt-2 text-sm leading-relaxed">${text}</p></a>`
const list = (kind, items) => `<ul class="${kind}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`
const section = (inner, cls = 'py-14') => `<section class="${wrap} ${cls}" data-reveal>${inner}</section>`

const out = new Map()
const add = (url, opts) => out.set(url, page({ url, ...opts }))

/* ---------------- home ---------------- */
const planRows = ['Decode the rubric', 'Outline your argument', 'Feedback on your draft', 'Final self-edit']
add('/', {
  title: 'Task Byte | Assignment Help & Academic Guidance for Master\'s Students',
  desc: 'One-to-one tutoring, planning and feedback on assignments, reports, projects, presentations and exams for master\'s students in the UK, USA, Canada, Australia and Ireland.',
  body: `<section class="hero pt-36 pb-24 md:pt-44"><canvas data-bytes aria-hidden="true"></canvas>
  <div class="${wrap} grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
    <div>
      <p class="pill pill-green">Master's study support from Jaipur</p>
      <h1 class="mt-5 font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl"><span data-hero-word>Learn</span> <span data-hero-word>to</span> <span data-hero-word>ace</span> <span data-hero-word>your</span><br><span class="text-gradient" id="typed">Assignments</span><span class="typing-caret" aria-hidden="true"></span></h1>
      <p class="muted mt-6 max-w-xl text-lg leading-relaxed">Tutoring, planning and feedback so you can finish your own work with confidence. Academic guidance for master's students studying in the UK, USA, Canada, Australia and Ireland.</p>
      <div class="mt-9 flex flex-wrap gap-3">${quoteBtn()}<a class="btn btn-navy" href="#how-it-works">How it works</a></div>
    </div>
    <aside class="plan-card rounded-3xl p-6" aria-label="Example study plan">
      <div class="flex items-center justify-between gap-3"><p class="stamp text-sm font-semibold text-[#9bf7c0]">example_plan.md</p><span class="pill pill-red">Deadline in 6 days</span></div>
      <ul class="mt-5 grid gap-3">${planRows.map((r, i) => `<li class="row-in flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold" style="--i:${i}"><span class="grid h-5 w-5 place-items-center rounded-full ${i < 2 ? 'bg-[#1fd16b] text-[#04110a]' : 'border border-[#1fd16b]/60'} text-xs">${i < 2 ? '✓' : ''}</span>${r}</li>`).join('')}</ul>
      <div class="mt-6"><div class="mb-2 flex justify-between text-xs text-[#b7d6c2]"><span>Your progress</span><span>You write it</span></div><div class="bar" role="presentation"><i></i></div></div>
    </aside>
  </div></section>

  ${section(`<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>${[['You stay the author', 'We coach. You write and submit.'], ['Quote first', 'Scope, timeline and fee before paid work.'], ['No grade promises', 'Your university awards the mark.'], ['Kept confidential', 'Your drafts are used only for your support.']].map(([a, b]) => `<div class="border-l-2 border-[#1fd16b] pl-4" data-reveal-item><p class="font-display font-bold">${a}</p><p class="muted mt-1 text-sm">${b}</p></div>`).join('')}</div>`, 'pt-14')}

  <section id="services" class="${wrap} py-20" data-reveal><h2 class="${h2}">What we help with</h2>
    <div class="mt-10 grid gap-5 md:grid-cols-6">${services.map((s, i) => `<a class="service-card glass card-link relative overflow-hidden rounded-2xl p-7 ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}" href="/services/${s.slug}/" data-tilt data-reveal-item><span class="glow"></span><h3 class="font-display text-xl font-bold">${s.name}</h3><p class="muted mt-3 leading-relaxed">${s.short}</p><span class="mt-5 inline-block text-sm font-bold text-indigo">Read more</span></a>`).join('')}</div></section>

  <section id="how-it-works" class="${wrap} py-20"><h2 class="${h2}" data-reveal>How it works</h2>
    <ol class="relative mt-10 grid max-w-3xl gap-8 pl-12" data-timeline><span class="timeline-rail" aria-hidden="true"><span class="timeline-fill"></span></span>${[['Tell us your goal', 'Share your course, deadline and where you are stuck.'], ['Get a plan and quote', 'We reply with a clear plan and price. No obligation.'], ['Learn with a tutor', 'Live sessions and feedback. You stay the author of your work.']].map(([a, b], i) => `<li class="timeline-step relative"><span class="stamp absolute -left-12 top-0 grid h-9 w-9 place-items-center rounded-full bg-[#1fd16b] font-bold text-[#04110a]">${i + 1}</span><h3 class="font-display text-2xl font-bold">${a}</h3><p class="muted mt-1">${b}</p></li>`).join('')}</ol></section>

  ${section(`<div class="grid gap-6 md:grid-cols-2"><div class="glass rounded-2xl p-7" data-reveal-item><h2 class="font-display text-2xl font-bold">What we do</h2>${list('tick mt-5', ['Explain the task and the marking criteria', 'Plan your structure and timeline with you', 'Give feedback on drafts you wrote', 'Coach your presentation delivery', 'Create practice questions for revision'])}</div><div class="glass rounded-2xl p-7" data-reveal-item><h2 class="font-display text-2xl font-bold">What we never do</h2>${list('cross mt-5', ['Write or submit work in your name', 'Sit exams or quizzes for you', 'Promise a grade or a pass', 'Share your drafts or details'])}<p class="mt-5 text-sm"><a class="font-semibold text-indigo underline" href="/legal/academic-integrity/">Read our academic integrity note</a></p></div></div>`, 'py-8')}

  <section id="countries" class="${wrap} py-20" data-reveal><h2 class="${h2}">Countries we support</h2>
    <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${countries.map((c) => card(c.name, `Guidance matched to ${c.name} university expectations.`, `/countries/${c.slug}/`)).join('')}</div></section>

  <section id="faq" class="${wrap} max-w-3xl py-20"><h2 class="${h2} mb-8 text-center" data-reveal>Common questions</h2>
@@include("faq.html")
  </section>
  ${ctaBand()}`,
})

/* ---------------- services ---------------- */
for (const s of services) {
  const others = services.filter((o) => o.slug !== s.slug)
  add(`/services/${s.slug}/`, {
    title: `${s.name} for Master's Students | Tutoring & Feedback | Task Byte`, desc: s.short + ' One-to-one help for master\'s students in the UK, USA, Canada, Australia and Ireland. Free quote.',
    schema: jsonld({ '@context': 'https://schema.org', '@type': 'Service', name: s.name, provider: { '@id': '@@site/#org' }, description: s.short, areaServed: ['GB', 'US', 'CA', 'AU', 'IE'] }),
    body: `${pageHero({ trail: [['Home', '/'], ['Services', '/#services'], [s.name]], title: s.name, lead: s.lead, actions: quoteBtn(`?service=${s.slug}`) + '<a class="btn btn-navy" href="/pricing/">How pricing works</a>' })}
    ${section(`<h2 class="${h2}">How we help</h2><div class="mt-8 grid gap-4 sm:grid-cols-2">${s.helps.map((h, i) => `<div class="glass rounded-2xl p-6" data-reveal-item><span class="stamp text-sm font-bold text-indigo">${String(i + 1).padStart(2, '0')}</span><p class="mt-2 font-semibold leading-snug">${h}</p></div>`).join('')}</div>`)}
    ${section(`<div class="grid gap-6 md:grid-cols-2"><div class="glass rounded-2xl p-7" data-reveal-item><h2 class="font-display text-2xl font-bold">What you bring</h2>${list('tick mt-5', s.bring)}</div><div class="glass rounded-2xl p-7" data-reveal-item><h2 class="font-display text-2xl font-bold">What you leave with</h2>${list('tick mt-5', s.leave)}</div></div>
    <p class="muted mt-6 max-w-3xl text-sm">Boundaries: this is tutoring and feedback. You write and submit your own work, we do not guarantee grades, and we do not sit assessments. See the <a class="font-semibold text-indigo underline" href="/legal/academic-integrity/">academic integrity note</a>.</p>`, 'py-8')}
    ${section(`<h2 class="${h2}">Other services</h2><div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">${others.map((o) => card(o.name, o.short, `/services/${o.slug}/`)).join('')}</div>`)}
    ${ctaBand(`?service=${s.slug}`)}`,
  })
}

/* ---------------- countries ---------------- */
for (const c of countries) {
  const others = countries.filter((o) => o.slug !== c.slug)
  add(`/countries/${c.slug}/`, {
    title: `Assignment Help & Study Support for Master's Students in ${c.name} | Task Byte`, desc: `Tutoring, planning and feedback on assignments, reports, projects and exams, matched to ${c.name} university expectations. Free quote.`,
    body: `${pageHero({ trail: [['Home', '/'], ['Countries', '/#countries'], [c.name]], title: `Study support for master's students in ${c.name}`, lead: `Every system has its own habits. We help you understand what your ${c.name} university expects, then work with you on your own submission.`, actions: quoteBtn(`?country=${encodeURIComponent(c.form)}`) })}
    ${section(`<h2 class="${h2}">What often surprises students</h2><div class="mt-8 grid gap-4 md:grid-cols-2">${c.points.map((p) => `<div class="glass rounded-2xl p-6 leading-relaxed" data-reveal-item>${p}</div>`).join('')}</div><p class="muted mt-5 text-sm">These are general patterns. Your programme handbook and module guide always take priority.</p>`)}
    ${section(`<h2 class="${h2}">How we help</h2><div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${services.map((s) => card(s.name, s.short, `/services/${s.slug}/`)).join('')}</div>`, 'py-8')}
    ${section(`<h2 class="${h2}">Other countries</h2><div class="mt-8 flex flex-wrap gap-3">${others.map((o) => `<a class="btn btn-navy" href="/countries/${o.slug}/">${o.name}</a>`).join('')}</div>`)}
    ${ctaBand(`?country=${encodeURIComponent(c.form)}`)}`,
  })
}

/* ---------------- pricing, faq, contact ---------------- */
add('/pricing/', {
  title: 'Pricing: Free Quotes for Academic Tutoring | Task Byte', desc: 'Every Task Byte quote states scope, timeline and fee before paid work begins. Free quotes, no obligation.',
  body: `${pageHero({ trail: [['Home', '/'], ['Pricing']], title: 'Clear quotes before any paid work', lead: 'Every request is different, so we price each one after you tell us what you need. You see the scope, timeline and fee first, and you can say no.', actions: quoteBtn() })}
  ${section(`<h2 class="${h2}">What goes into your fee</h2><div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">${[['Scope', 'A single planning session costs less than a full project mentoring programme.'], ['Deadline', 'Shorter notice limits mentor availability and can raise the fee.'], ['Subject', 'We match you with a suitable mentor for your module.'], ['Sessions', 'The number of sessions and feedback conversations you want.']].map(([a, b]) => `<div class="glass rounded-2xl p-6" data-reveal-item><h3 class="font-display text-lg font-bold">${a}</h3><p class="muted mt-2 text-sm leading-relaxed">${b}</p></div>`).join('')}</div>`)}
  ${section(`<div class="grid gap-6 md:grid-cols-2"><div class="glass rounded-2xl p-7" data-reveal-item><h2 class="font-display text-2xl font-bold">Every quote states</h2>${list('tick mt-5', ['What we will cover with you', 'The timeline and session plan', 'How many feedback conversations are included', 'The fee, agreed before work begins'])}</div><div class="glass rounded-2xl p-7" data-reveal-item><h2 class="font-display text-2xl font-bold">Good to know</h2>${list('tick mt-5', ['Getting a quote is free and carries no obligation', 'Extra sessions can be added at a fee we agree first', 'We cannot promise grades, and no fee buys one', 'If we have no suitable mentor, we will tell you'])}</div></div>`, 'py-8')}
  ${ctaBand()}`,
})

const faqItems = [...faqHtml.matchAll(/<button[^>]*>\s*([^<]+?)\s*<span[\s\S]*?<div><p[^>]*>([\s\S]*?)<\/p><\/div>/g)].map(([, q, a]) => ({ '@type': 'Question', name: q.trim(), acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } }))
add('/faq/', {
  title: 'FAQ: Assignment Help, Tutoring and Academic Integrity | Task Byte', desc: 'Answers about how Task Byte works, what we help with, confidentiality, deadlines and academic integrity.',
  schema: jsonld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItems }),
  body: `${pageHero({ trail: [['Home', '/'], ['FAQ']], title: 'Common questions', lead: 'How Task Byte works, what we do, and what we never do.' })}
  <section class="${wrap} max-w-3xl pb-16">
@@include("faq.html")
  </section>${ctaBand()}`,
})

add('/contact/', {
  title: 'Get a Free Quote for Master\'s Academic Guidance | Task Byte', desc: 'Request a free quote or message Task Byte by email, phone or WhatsApp. Based in Jaipur, supporting master\'s students worldwide.',
  body: `${pageHero({ trail: [['Home', '/'], ['Contact']], title: 'Get your free quote', lead: 'Tell us your course, deadline and where you feel stuck. A coordinator will confirm what we can help with.' })}
  <section class="${wrap} grid gap-8 pb-24 lg:grid-cols-[1.4fr_0.6fr]">
    <div>
@@include("quote-form.html")
    </div>
    <aside class="grid content-start gap-4">
      <div class="glass rounded-2xl p-6"><h2 class="font-display text-lg font-bold">Talk to us directly</h2><p class="mt-3 text-sm leading-relaxed"><a class="font-semibold text-indigo underline" href="mailto:infotaskbyte@gmail.com">infotaskbyte@gmail.com</a><br><a class="font-semibold text-indigo underline" href="tel:+919001717879">+91 9001717879</a><br><a class="font-semibold text-indigo underline" href="https://wa.me/919001717879" target="_blank" rel="noopener noreferrer">WhatsApp us</a></p></div>
      <div class="glass rounded-2xl p-6"><h2 class="font-display text-lg font-bold">Studio</h2><p class="muted mt-3 text-sm leading-relaxed">73, Mahant Colony, Khatipura<br>Jaipur, Rajasthan, India - 302012</p><button class="btn btn-navy mt-4 w-full text-sm" type="button" data-map>Show map</button></div>
    </aside>
  </section>`,
})

/* ---------------- blog ---------------- */
add('/blog/', {
  title: 'Study blog | Task Byte', desc: 'Practical study advice for master\'s students on deadlines, reports and presentations.',
  body: `${pageHero({ trail: [['Home', '/'], ['Blog']], title: 'Study blog', lead: 'Practical, honest advice for master\'s students.' })}
  ${section(`<div class="grid gap-5 md:grid-cols-3">${posts.map((p) => `<a class="glass card-link rounded-2xl p-7" href="/blog/${p.slug}/" data-reveal-item><p class="pill pill-green">${p.read}</p><h2 class="mt-4 font-display text-xl font-bold leading-snug">${p.title}</h2><p class="muted mt-3 text-sm leading-relaxed">${p.desc}</p></a>`).join('')}</div>`, 'pb-24')}`,
})
for (const p of posts) {
  add(`/blog/${p.slug}/`, {
    title: `${p.title} | Task Byte`, desc: p.desc,
    schema: jsonld({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.desc, author: { '@id': '@@site/#org' }, publisher: { '@id': '@@site/#org' }, mainEntityOfPage: `@@site/blog/${p.slug}/` }),
    body: `${pageHero({ trail: [['Home', '/'], ['Blog', '/blog/'], [p.title]], title: p.title, lead: `${p.read}. ${p.desc}` })}
    <article class="${wrap} prose-tb max-w-3xl pb-10">${p.body}</article>
    ${section(`<h2 class="font-display text-2xl font-bold">Keep reading</h2><div class="mt-6 grid gap-4 md:grid-cols-2">${posts.filter((o) => o.slug !== p.slug).map((o) => card(o.title, o.desc, `/blog/${o.slug}/`)).join('')}</div>`)}
    ${ctaBand()}`,
  })
}

/* ---------------- legal ---------------- */
const legal = (slug, title, desc, body) => add(`/legal/${slug}/`, {
  title: `${title} | Task Byte`, desc,
  body: `${pageHero({ trail: [['Home', '/'], [title]], title, lead: 'Last updated 26 November 2026.' })}<article class="${wrap} prose-tb max-w-3xl pb-24">${body}</article>`,
})
legal('academic-integrity', 'Academic integrity', 'Task Byte provides tutoring, planning and feedback only. You write and submit your own work.',
  `<p>Task Byte exists to help you learn. We believe your work should be yours, and we built our services around that.</p>
<h2>What we do</h2><p>We explain tasks and marking criteria, help you plan, give feedback on drafts that you wrote, coach presentations and create practice questions for study.</p>
<h2>What we do not do</h2><ul><li>We do not write, rewrite or submit work in your name.</li><li>We do not sit exams, quizzes or tests for you or provide live answers.</li><li>We do not guarantee grades, passes or outcomes.</li></ul>
<h2>Your responsibility</h2><p>You must follow your university's academic integrity rules, including any rules on AI tools, collaboration and outside help. Check your handbook if you are unsure what is allowed, and ask your tutor when in doubt.</p>
<h2>Questions</h2><p>Email <a href="mailto:infotaskbyte@gmail.com">infotaskbyte@gmail.com</a>.</p>`)
legal('privacy', 'Privacy policy', 'How Task Byte collects, uses and protects your information.',
  `<p>This policy explains what we collect when you contact us and how we handle it.</p>
<h2>What we collect</h2><p>When you request a quote we collect your name, email, country of study, university, service, deadline, message and any file you attach. If you message us on WhatsApp or email, we receive what you send.</p>
<h2>How we use it</h2><p>We use your information only to reply to you, scope and deliver the support you ask for, and keep records of our work with you. We do not sell your materials or personal information.</p>
<h2>Who sees it</h2><p>Our coordinators and the mentors assigned to your request. We may use service providers for hosting, forms and messaging, and they process data on our behalf.</p>
<h2>Keeping and deleting</h2><p>We keep information only as long as needed for the purposes above or as the law requires. To ask for access, correction or deletion, email <a href="mailto:infotaskbyte@gmail.com">infotaskbyte@gmail.com</a>.</p>
<h2>Cookies</h2><p>The site stores your light or dark theme choice in your browser. It does not use advertising cookies.</p>`)
legal('terms', 'Terms of service', 'The terms that apply when you use Task Byte\'s website and services.',
  `<p>By using this site or requesting our services you agree to these terms.</p>
<h2>Our services</h2><p>Task Byte provides tutoring, planning and feedback. You remain the sole author of your work and responsible for what you submit.</p>
<h2>Quotes and fees</h2><p>We agree scope, timeline and fee with you before paid work starts. A quote is free and carries no obligation.</p>
<h2>No guarantees</h2><p>We do not guarantee grades, passes or admissions outcomes. Your institution decides results.</p>
<h2>Academic integrity</h2><p>You agree to follow your institution's rules. We may decline or stop any request that asks us to do your assessed work for you. See our <a href="/legal/academic-integrity/">academic integrity note</a>.</p>
<h2>Your materials</h2><p>You keep ownership of the materials you share. We use them only to provide the support you asked for.</p>
<h2>Liability</h2><p>To the extent the law allows, Task Byte is not liable for indirect or consequential loss arising from use of the site or services.</p>
<h2>Contact</h2><p>Email <a href="mailto:infotaskbyte@gmail.com">infotaskbyte@gmail.com</a>.</p>`)

/* ---------------- sitemap + 404 ---------------- */
const groups = [['Main', ['/', '/pricing/', '/faq/', '/contact/']], ['Services', services.map((s) => `/services/${s.slug}/`)], ['Countries', countries.map((c) => `/countries/${c.slug}/`)], ['Blog', ['/blog/', ...posts.map((p) => `/blog/${p.slug}/`)]], ['Legal', ['/legal/academic-integrity/', '/legal/privacy/', '/legal/terms/']]]
const label = (u) => [...services.map((s) => [`/services/${s.slug}/`, s.name]), ...countries.map((c) => [`/countries/${c.slug}/`, c.name]), ...posts.map((p) => [`/blog/${p.slug}/`, p.title]), ['/', 'Home'], ['/pricing/', 'Pricing'], ['/faq/', 'FAQ'], ['/contact/', 'Contact'], ['/blog/', 'Study blog'], ['/legal/academic-integrity/', 'Academic integrity'], ['/legal/privacy/', 'Privacy policy'], ['/legal/terms/', 'Terms of service']].find(([k]) => k === u)[1]
add('/sitemap/', {
  title: 'Sitemap | Task Byte', desc: 'All pages on the Task Byte website.',
  body: `${pageHero({ trail: [['Home', '/'], ['Sitemap']], title: 'Sitemap', lead: 'Every page on the site.' })}
  <section class="${wrap} grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">${groups.map(([g, urls]) => `<div class="glass rounded-2xl p-6"><h2 class="font-display text-lg font-bold">${g}</h2><ul class="mt-3 grid gap-2 text-sm">${urls.map((u) => `<li><a class="font-semibold text-indigo underline" href="${u}">${label(u)}</a></li>`).join('')}</ul></div>`).join('')}</section>`,
})
out.set('/404', page({ url: '/404.html', noindex: true, title: 'Page not found | Task Byte', desc: 'That page does not exist.',
  body: `<section class="page-hero"><div class="${wrap} text-center"><p class="stamp text-8xl font-bold text-gradient">404</p><h1 class="mt-4 font-display text-3xl font-extrabold">This page went missing</h1><p class="muted mt-3">Let's get you back on track.</p><div class="mt-8 flex justify-center gap-3"><a class="btn btn-amber" href="/">Go home</a><a class="btn btn-navy" href="/contact/">Contact us</a></div></div></section>` }))

/* ---------------- write ---------------- */
for (const [url, html] of out) {
  const file = url === '/' ? 'index.html' : url === '/404' ? '404.html' : path.join(url.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
  fs.writeFileSync(path.join(root, file), html)
}
console.log(`Wrote ${out.size} pages`)
