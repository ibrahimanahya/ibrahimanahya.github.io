import sys
def head(title, cur, ar=False):
    d='rtl' if ar else 'ltr'
    nav=''.join(f'<span class="{"cur" if n==cur else ""}">{n}</span>' for n in ['Work','QA Lab','About','Contact'])
    return f'''<!doctype html><html dir="{d}" lang="{'ar' if ar else 'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><link rel="stylesheet" href="wf.css"></head><body>
<div class="note">LOW-FIDELITY WIREFRAME · {title} · structure only, no visual design, placeholder text</div>
<header><div class="wrap bar"><span class="wm">Ibrahim Nahya</span><nav class="nav">{nav}</nav><span class="tool">CV (PDF)</span><span class="tool t">عربي</span><span class="tool t">Theme</span><span class="tool menu">Menu</span></div></header><main>'''
foot='''</main><footer><div class="wrap g c12"><div class="s4"><b>Ibrahim Nahya</b><br>Software QA Engineer · Amman</div><div class="s4">Email · LinkedIn · GitHub · CV</div><div class="s4">Work · QA Lab · About · Contact · عربي</div></div></footer></body></html>'''
def L(n=3): return ''.join(f'<div class="line {w}"></div>' for w in ['w80','w60','w40'][:n])
pages={}
pages['home']=('Home /', None, f'''
<section><div class="wrap g c12">
 <div class="s8"><p class="lbl">1 · Hero (≤ 1 mobile screen)</p><h1>Name</h1><h3>Role + one positioning line (Phase 02 copy)</h3>
 <p class="b ln">Credibility line: ISTQB CTFL 4.0.1 · Sole QA, B2B SaaS since Jul 2026 · Arabic &amp; English</p>
 <p class="b ln">Availability line for roles</p><div class="row"><span class="btn p">View selected work</span><span class="btn">Download CV</span></div></div>
 <div class="s4 pfirst"><div class="portrait">Portrait<br>(real photo)</div></div></div></section>
<section id="work"><div class="wrap"><p class="lbl">2 · Selected work · id="work" · varied composition, not equal cards</p><h2>Selected work</h2>
 <div class="g c12"><div class="s7 b dk"><p class="lbl">Case study 1 · large</p><h3>Problem title</h3>Context · risk · technique{L()}<div class="b ln">Small diagram (e.g. decision table)</div>Read case study →</div>
 <div class="s5 g"><div class="b"><p class="lbl">Case study 2</p><h3>Problem title</h3>{L(2)}<div class="b ln">Diagram</div>→</div><div class="b"><p class="lbl">Case study 3</p><h3>Problem title</h3>{L(2)}<div class="b ln">Diagram</div>→</div></div></div>
 <p>All 5 case studies →</p></div></section>
<section><div class="wrap g c12"><div class="s5"><p class="lbl">3 · QA Lab preview</p><h2>QA Lab</h2>{L(2)}</div>
 <div class="s7"><div class="b"><span class="tag">Fictional project</span><b>DocuTrail</b> · 52 designed · 0 executed<br>{L(2)}Open DocuTrail →</div>
 <div class="b ln">Practice projects (4): name · tools · GitHub → (compact list)</div></div></div></section>
<section><div class="wrap g c12"><div class="s3 hide-m"><div class="portrait" style="max-width:140px">small</div></div><div class="s6"><p class="lbl">4 · About preview</p><h2>About</h2>{L()}</div>
 <div class="s3 b ln">Now: QA Engineer, B2B SaaS<br>Before: QA Trainee<br>ISTQB CTFL 4.0.1<br>More about me →</div></div></section>
<section id="contact"><div class="wrap g c12"><div class="s7"><p class="lbl">5 · Contact · id="contact"</p><h2>Let's talk</h2><div class="row"><span class="btn p">Email me</span><span class="btn">LinkedIn</span><span class="btn">CV</span></div></div>
 <div class="s5 b ln">One line: Need testing for your product? → /contact/#services</div></div></section>''')
pages['work']=('Work /work/','Work',f'''
<section><div class="wrap"><p class="lbl">You are here: Work</p><h1>Work</h1><div class="b ln">2-line intro + anonymization note (label: Professional · anonymized)</div></div></section>
<section><div class="wrap">'''+''.join(f'<div class="g c12" style="padding:20px 0;border-top:1px solid #ddd"><div class="s3 lbl">0{i} · area · technique</div><div class="s6"><h3>Problem title {i}</h3>{L(2)}</div><div class="s3 b ln">{"Featured · " if i<4 else ""}Read →</div></div>' for i in range(1,6))+'''</div></section>''')
pages['case-study']=('Case study /work/&lt;slug&gt;/','Work',f'''
<section><div class="wrap g c12"><div class="s8"><p class="lbl">You are here: Work / Problem title</p><span class="tag">Professional · anonymized</span><h1>Problem title</h1>
<div class="b dk"><p class="lbl">Summary (3 lines)</p>Problem · My role · Outcome status (e.g. reported, retest proposed)</div></div>
<div class="s4 b ln"><p class="lbl">Side facts</p>Area · Technique · Environment (staging/production) · Date range if approved</div></div></section>
<section><div class="wrap g c12"><div class="s8"><h2>Context</h2>{L()}<h2>The risk</h2>{L(2)}<h2>How I tested it</h2>{L()}<div class="b ln">Visual: decision table / state diagram / expected vs actual (labelled reconstruction)</div>
<h2>What I observed</h2>{L()}<h2>Completed verification</h2>{L(2)}<h2>Proposed retest <span class="tag">Planned, not claimed as done</span></h2>{L(2)}<p class="b ln">Attribution note (who found the root cause)</p></div>
<div class="s4"><div class="b ln">Skills shown (linked to About#skills)</div></div></div></section>
<section><div class="wrap g c12"><div class="s6 b">← Previous case study</div><div class="s6 b">Next case study →</div></div></section>''')
pages['qa-lab']=('QA Lab /lab/','QA Lab',f'''
<section><div class="wrap"><p class="lbl">You are here: QA Lab</p><h1>QA Lab</h1><div class="b ln">Intro: work done outside paid employment. Every item labelled.</div></div></section>
<section><div class="wrap g c12"><div class="s7 b dk"><span class="tag">Fictional project</span><h2>DocuTrail</h2>{L()}<div class="row"><span class="b ln">52 designed</span><span class="b ln">15 requirements</span><span class="b ln">0 executed</span></div><span class="btn p">Open DocuTrail</span></div>
<div class="s5"><div class="b ln">What it shows: risk-based test design, traceability, decision tables, illustrative bug reports</div></div></div></section>
<section><div class="wrap"><h2>Practice projects</h2>'''+''.join(f'<div class="g c12" style="padding:14px 0;border-top:1px solid #ddd"><div class="s4"><span class="tag">Practice project</span><b>Project {i}</b></div><div class="s5">{L(1)}</div><div class="s3">Tools · GitHub →</div></div>' for i in range(1,5))+f'''</div></section>
<section><div class="wrap g c12"><div class="s8"><h2>How I use AI in QA</h2>{L(2)}</div><div class="s4 b">See the workflow → /lab/ai-workflow/</div></div></section>''')
pages['docutrail']=('DocuTrail overview /lab/docutrail/','QA Lab',f'''
<section><div class="wrap"><p class="lbl">You are here: QA Lab / DocuTrail</p><span class="tag">Fictional project</span><span class="tag">Not executed</span><h1>DocuTrail</h1><div class="b ln">What · why · fictional product context · limitations (visible, not collapsed)</div>
<div class="g c12" style="margin-top:16px"><div class="s3 b">52 designed</div><div class="s3 b">15 requirements · 15 linked</div><div class="s3 b">0 executed · 52 not run</div><div class="s3 b">No pass rate</div></div></div></section>
<section id="why"><div class="wrap g c12"><div class="s5"><h2>Why these cases</h2>{L()}</div><div class="s7"><div class="b ln">Risk matrix (table)</div><div class="b ln" style="margin-top:12px">Decision table (table)</div></div></div></section>
<section><div class="wrap g c12"><div class="s4 b dk"><h3>Test case explorer</h3>Search · filters · 52 cases → /lab/docutrail/cases/</div><div class="s4 b dk"><h3>Requirements</h3>Traceability · 15 → /requirements/</div><div class="s4 b dk"><h3>Reports &amp; files</h3>6 illustrative reports · templates · workbook → /reports/</div></div></section>
<section><div class="wrap g c12"><div class="s7 b"><p class="lbl">Sample case TC-021</p>{L()}</div><div class="s5 b ln">Download workbook (.xlsx)</div></div></section>''')
pages['about']=('About /about/','About',f'''
<section><div class="wrap g c12"><div class="s4"><div class="portrait">Portrait</div></div><div class="s8"><p class="lbl">You are here: About</p><h1>About</h1>{L()}{L()}<span class="btn">Download CV</span></div></div></section>
<section id="experience"><div class="wrap g c12"><div class="s3"><h2>Experience</h2></div><div class="s9" style="grid-column:span 9"><div class="b"><b>QA Engineer</b> · B2B SaaS · Jul 2026 – Present{L()}</div><div class="b" style="margin-top:12px"><b>QA Trainee</b> · Oct 2025 – Jan 2026{L(2)}</div></div></div></section>
<section><div class="wrap g c12"><div class="s4"><h3>Education</h3>{L(2)}</div><div class="s4"><h3>Certificates</h3>{L()}</div><div class="s4"><h3>Languages</h3>{L(2)}</div></div></section>
<section id="skills"><div class="wrap"><h2>Skills</h2><div class="g c12"><div class="s6 b ln">Group · items · "seen in: case study X"</div><div class="s6 b ln">Group · items · evidence link</div><div class="s6 b ln">Personal projects &amp; training (labelled: not production)</div><div class="s6 b ln">Currently learning</div></div></div></section>
<section><div class="wrap"><h2>How I work</h2>{L()}</div></section>''')
pages['contact']=('Contact /contact/','Contact',f'''
<section><div class="wrap"><p class="lbl">You are here: Contact</p><h1>Contact</h1>{L(1)}</div></section>
<section><div class="wrap g c12"><div class="s6 b dk"><h2>Hiring for a QA role</h2>Email · LinkedIn · Phone/WhatsApp · CV<br>Location and work preferences{L(1)}<div class="row"><span class="btn p">Email me</span><span class="btn">Download CV</span></div></div>
<div class="s6 b" id="services"><h2>Testing for your product</h2><p class="lbl">#services</p>4 services (short list){L(2)}<div class="b ln">Evidence: localization case · payment case · DocuTrail</div><div class="b ln" style="margin-top:8px">How to start: email or WhatsApp + what to include</div></div></div></section>''')
for k,(t,cur,body) in pages.items():
    open(f'{k}.html','w').write(head(t,cur)+body+foot)
t,cur,body=pages['home']
open('home-ar.html','w').write(head('Home /ar/ (RTL mirroring check)',cur,ar=True)+body+foot)
