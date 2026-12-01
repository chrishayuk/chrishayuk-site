import assert from "node:assert/strict";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const base = process.env.CHECK_ORIGIN || "http://localhost:3000";
function request(path, host = "chrishayuk.com", headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.get(new URL(path, base), { headers: { Host: host, ...headers } }, res => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", chunk => { body += chunk; });
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.setTimeout(30000, () => req.destroy(new Error("Request timed out")));
    req.on("error", reject);
  });
}
const home = await request("/");
assert.equal(home.status, 200);
assert.match(home.body, /href="\/film\/mixture-of-experts"/);
const { latestVideo: homeYoutube, latestMoe: homeMoe, videoPath: homeVideoPath } = await import('../lib/youtube.ts');
for (const [id, video] of [["latest-youtube", homeYoutube], ["latest-mixture-of-experts", homeMoe]]) {
 const start = home.body.indexOf(`<article id="${id}"`);
 assert.ok(start >= 0, `${id} stays on the homepage`);
 const feature = home.body.slice(start, home.body.indexOf('</article>', start));
 assert.ok(feature.includes(id === 'latest-youtube' ? 'film-entrance' : 'cinema-player'), `${id} has its film entrance or player`);
 assert.ok(feature.includes(`href="${homeVideoPath(video)}"`), `${id} uses the latest catalogue selection`);
}
assert.ok(homeMoe.participants.includes("Chris Hay"));
assert.match(home.body, /With Chris Hay as a panelist/i);
assert.match(home.body, /rel="canonical" href="https:\/\/chrishayuk.com"/);
assert.match(home.body, /name="robots" content="index, follow"/);
assert.match(home.body, /https:\/\/chrishayuk.com\/og-after-hours.png/);
assert.doesNotMatch(home.body, /name="robots" content="noindex/);
assert.doesNotMatch(home.body, /ORIGINAL MEDIA TO FOLLOW|media-required|larql-scene/);
assert.deepEqual([...home.body.matchAll(/data-scene="([^"]+)"/g)].map(match => match[1]), ["identity", "notebook", "film", "results", "programmes", "appearances", "systems"]);
for (const path of ["/thread/machines", "/thread/cell80", "/thread/the-map", "/thread/agent-ecology", "/work/larql", "/work/vindex3", "/work/hause"]) assert.ok(home.body.includes(`href="${path}"`));
const { notebookNotes, researchNotes } = await import('../lib/publication-index.ts');
const { homeResultProgrammes, researchProgrammes, programmeHighlight, programmeInvitations } = await import('../lib/publication-index.ts');
assert.equal(homeResultProgrammes.length, 5);
assert.ok(homeResultProgrammes.some(programme => programme.id === "analytical-engine"), "the Analytical Engine collection is a research programme");
for (const programme of researchProgrammes) assert.ok(home.body.includes(`href="${programme.href}"`), `${programme.id}: programme entrance`);
assert.equal((home.body.match(/class="mm-card-results"/g) || []).length, 1, "Favour has one visual feature");
const homeSelected = homeResultProgrammes.filter(programme => ["machines", "agent-ecology"].includes(programme.id));
assert.equal((home.body.match(/data-selected-experiment=/g) || []).length, homeSelected.length);
assert.doesNotMatch(home.body, /START WITH THIS EXPERIMENT|CELL80 \/ 06 · AP-0–AP-2/);
for (const programme of homeSelected) {
 const highlight = programmeHighlight(programme);
 const invitation = programmeInvitations[programme.id];
 assert.ok(highlight && invitation, `${programme.id}: selected experiment and invitation`);
 assert.ok(home.body.includes(`href="/notebook/${highlight.slug}#${invitation.anchor}"`), `${programme.id}: direct entrance into the selected experiment`);
}
const { selectHomeNotebook } = await import('../lib/home-notebook.ts');
const { programmeHighlights } = await import('../lib/publication-index.ts');
const homeGraph = JSON.parse((await request('/api/graph')).body);
const homeSelection = selectHomeNotebook(homeGraph.nodes, Object.values(programmeHighlights));
assert.equal(home.body.match(/data-latest-notebook="([^"]+)"/)?.[1], homeSelection.latest.id);
assert.ok(home.body.includes('hause-notebook-preview'));
assert.ok(home.body.includes(`href="${new URL(homeSelection.latest.url).pathname}#open-notebook"`));
assert.deepEqual([...home.body.matchAll(/data-featured-article="([^"]+)"/g)].map(match => match[1]), homeSelection.featured.map(node => node.id));
// The Cell80 edition uses authored HAUSE rooms and preserves its draft record.
for (const slug of ['can-you-name-the-mutation-that-changed-a-world','what-keeps-an-evolving-world-alive','when-does-improvement-become-invention']) {
 const note=await request(`/notebook/${slug}`);
 assert.equal(note.status,200,slug);
 assert.match(note.body,/id="cell80-study"/);
 assert.match(note.body,/hause-study-room/);
 assert.match(note.body,/hause-field-notes/);
 assert.match(note.body,/href="\/thread\/cell80"/);
 assert.match(note.body,/DRAFT/);
}
const inheritedNote=await request('/notebook/an-advantage-needs-a-chance-to-become-history');
assert.equal(inheritedNote.status,200);
assert.match(inheritedNote.body,/cell80-inherited-world/);
assert.match(inheritedNote.body,/Play family history/);
assert.match(inheritedNote.body,/Choose one of 100 recorded matched futures/);
const familyHistory=JSON.parse((await request('/data/cell80/inherited-history.json')).body);
assert.equal(familyHistory.frames.length,2835);
assert.equal(familyHistory.frames[200][2],148);
const ecologyThread=await request('/thread/cell80');
assert.equal(ecologyThread.status,200);
for(const n of [1,2,3,4,5,6]) assert.ok(ecologyThread.body.includes(`id="step-${n}"`));
const boundNote=await request('/notebook/can-something-evolve-that-makes-the-next-invention-possible');
assert.equal(boundNote.status,200);
assert.match(boundNote.body,/cell80-control-study/);
assert.match(boundNote.body,/Cell80 experiment journey/);
const ecologyEvidence=JSON.parse((await request('/data/cell80/evidence.json')).body);
assert.equal(ecologyEvidence.factorials.length,40);
assert.equal(ecologyEvidence.firstSteps.length,108);
const primaryNav=home.body.match(/<nav[^>]*aria-label="Primary"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
assert.ok(primaryNav?.includes('href="/film"'),"Film is a first-level navigation destination");
for(const path of ["/ideas","/systems","/objects","/record","/knowledge"]) {
  const page=await request(path);
  assert.equal(page.status,200,path);
  assert.ok(page.body.includes(`rel="canonical" href="https://chrishayuk.com${path}"`),path);
  assert.ok(page.body.includes('id="main"'),path);
  const imagePath = path === "/objects" ? "/media/objects/swanwick-on-screen.webp" : "/og-house.png";
  assert.ok(page.body.includes(`property="og:image" content="https://chrishayuk.com${imagePath}"`),path);
}
const lookbook = await request("/objects/things-i-look-through");
assert.equal(lookbook.status, 200);
assert.match(lookbook.body, /rel="canonical" href="https:\/\/chrishayuk.com\/objects\/things-i-look-through"/);
assert.ok(lookbook.body.indexOf('id="swanwick"') < lookbook.body.indexOf('id="juliet"'));
assert.ok(lookbook.body.indexOf('id="collection"') < lookbook.body.indexOf('id="juliet"'));
for (const anchor of ["swanwick", "juliet", "collection", "wayfarer", "eye-jacket", "frogskins", "meta"]) assert.ok(lookbook.body.includes(`id="${anchor}"`));
assert.match(lookbook.body, /formal events/);
assert.match(lookbook.body, /wear in my videos/);
assert.match(lookbook.body, /sensitive to light/);
assert.match(lookbook.body, /always wear sunglasses outside and usually wear my Swanwicks indoors/);
assert.match(lookbook.body, /Reference pair/);
for (const slug of ["swanwick", "wayfarer", "frogskins"]) {
 const photo = `/media/objects/${slug}-my-pair.png`;
 assert.ok(lookbook.body.includes(encodeURIComponent(photo)), `${slug}: actual photograph is served responsively`);
 const image = await request(`/_next/image?url=${encodeURIComponent(photo)}&w=1080&q=75`, "chrishayuk.com", { Accept: "image/webp" });
 assert.equal(image.status, 200, `${slug}: optimised photograph loads`);
 assert.match(image.headers["content-type"], /image\/webp/);
}

assert.match(lookbook.body, /data-media-id="objects-swanwick"/);
assert.match(lookbook.body, /hause-editorial-plate/);
assert.doesNotMatch(lookbook.body, /hause-notebook-preview|codex-folio|ORIGINAL MEDIA TO FOLLOW/);
assert.ok(primaryNav?.includes('href="/objects"'));
const legacyWork=await request("/work");
assert.equal(legacyWork.status,200);
assert.ok(legacyWork.body.includes('rel="canonical" href="https://chrishayuk.com/systems"'));
const catalogue=await request("/record?q=N-OPERATOR");
assert.equal(catalogue.status,200);
assert.match(catalogue.body,/DRAFT REFERENCE/);
assert.match(catalogue.body,/name="robots" content="noindex, follow"/);
const secondPage=await request("/record?kind=film&page=2");
assert.equal(secondPage.status,200);
assert.ok(secondPage.body.includes('rel="canonical" href="https://chrishayuk.com/record?kind=film&amp;page=2"'));
assert.ok(secondPage.body.includes('rel="prev"'));
assert.ok(secondPage.body.includes('rel="next"'));
for (const host of ["www.chrishayuk.com", "chrishay.uk", "www.chrishay.uk", "chrishayuk.net", "www.chrishayuk.net", "chrishay.net", "www.chrishay.net", "chrishayuk.io", "www.chrishayuk.io"]) {
  const response = await request("/film/mixture-of-experts?sort=popular", host);
  assert.equal(response.status, 308, host);
  assert.equal(response.headers.location, "https://chrishayuk.com/film/mixture-of-experts?sort=popular", host);
}
const preview = await request("/", "chrishayuk-site.fly.dev");
assert.equal(preview.status, 200);
assert.doesNotMatch(preview.body,/googletagmanager/);
assert.equal(preview.headers["x-robots-tag"], "noindex, nofollow");
const robots = await request("/robots.txt");
assert.match(robots.body, /Allow: \/\nSitemap: https:\/\/chrishayuk.com\/sitemap.xml/);
const sitemap = await request("/sitemap.xml");
assert.equal(sitemap.status, 200);
assert.match(sitemap.body, /https:\/\/chrishayuk.com\/film\/youtube/);
assert.match(sitemap.body, /https:\/\/chrishayuk.com\/record/);
const graph = JSON.parse((await request("/api/graph")).body);
const exhibitionPath = "/notebook/i-wanted-a-website-to-behave-like-an-exhibition";
const exhibition = await request(exhibitionPath);
assert.equal(exhibition.status, 200);
for (let act = 1; act <= 18; act++) assert.equal(exhibition.body.split(`id="act-${act}"`).length - 1, 1, `exhibition citation act-${act}`);
assert.match(exhibition.body, /exhibition-comparison-panels/);
assert.match(exhibition.body, /exhibition-staged-change/);
assert.match(exhibition.body, /Writing this page changed the system/);
assert.match(exhibition.body, /compose attention through space and time/);
assert.match(exhibition.body, /id="source-10"/);
assert.ok(graph.nodes.some(n => n.id === "N-EXHIBITION" && n.url === `https://chrishayuk.com${exhibitionPath}`));
assert.ok(sitemap.body.includes(exhibitionPath));
for (const [slug, count] of [["what-has-to-survive",9],["reading-by-address",23],["my-ci-has-to-undo-my-coding-agent",5],["what-is-the-map",23],["which-source-wins",28],["the-address-is-built-through-depth",6],["context-should-be-abundant",3],["the-operator-and-the-model",2]]) {
  const note = await request(`/notebook/${slug}`);
  assert.equal(note.status,200,slug);
  assert.equal((note.body.match(/<h1[\s>]/g)||[]).length,1,`${slug}: one H1`);
  for(let act=1;act<=count;act++) assert.equal(note.body.split(`id="act-${act}"`).length-1,1,`${slug}: act-${act}`);
  assert.doesNotMatch(note.body,/class="agent-erasure/,`${slug}: no independent erasure`);
}
const stateStudy = await request("/notebook/what-has-to-survive");
assert.match(stateStudy.body,/hause-study-measures/);
assert.match(stateStudy.body,/hause-refusal-still/);
assert.match(stateStudy.body,/exhibition-comparison-panels/);
const addressStudy = await request("/notebook/reading-by-address");
assert.match(addressStudy.body,/hause-study-sequence/);
assert.match(addressStudy.body,/Cross-relation/);
assert.equal(graph.coverage.films, 246);
assert.equal(graph.nodes.find(n=>n.id==="HOUSE-SYSTEMS").url,"https://chrishayuk.com/systems");
assert.equal(graph.nodes.find(n=>n.id==="CATALOGUE-RECORD").url,"https://chrishayuk.com/record");
const attributionNode=graph.nodes.find(n=>n.id==="N-ATTRIBUTION");
assert.equal(attributionNode.url,"https://chrishayuk.com/notebook/my-ci-has-to-undo-my-coding-agent");
assert.equal(attributionNode.basis,"draft-record");
assert.ok(graph.edges.some(e=>e.from==="N-ATTRIBUTION"&&e.to==="PERSON-CHRIS"&&e.kind==="created-by"));
for(const concept of ["ai-agents","authorship","repository-policy","source-authority"])
  assert.ok(graph.edges.some(e=>e.from==="N-ATTRIBUTION"&&e.to===`CONCEPT-${concept}`&&e.kind==="about"),concept);
const ask = await request("/ask?q=How%20many%20episodes%3F");
assert.equal(ask.status, 200);
assert.match(ask.body, /at least 48/);
const draftSearch=JSON.parse((await request("/api/search?q=operator%20knows&scope=records")).body);
assert.ok(draftSearch.results.some(r=>r.recordId==="N-OPERATOR"&&r.basis==="draft-record"));
const attributionSearch=JSON.parse((await request("/api/search?q=assistance%20authorship&scope=records")).body);
assert.ok(attributionSearch.results.some(r=>r.recordId==="N-ATTRIBUTION"&&r.basis==="draft-record"));
const attributionPage=await request("/notebook/my-ci-has-to-undo-my-coding-agent");
assert.match(attributionPage.body,/property="og:type" content="article"/);
assert.match(attributionPage.body,/property="og:description" content="I say no\. The agent adds it\. The repository refuses it\."/);
assert.match(attributionPage.body,/property="og:url" content="https:\/\/chrishayuk\.com\/notebook\/my-ci-has-to-undo-my-coding-agent"/);
const { socialImage: currentSocialImage } = await import('../lib/social.ts');
const { getRecord: currentRecord } = await import('../lib/records.ts');
assert.ok(attributionPage.body.includes(`property="og:image" content="${currentSocialImage(currentRecord('N-ATTRIBUTION'))}"`));
assert.match(attributionPage.body,/property="og:image:width" content="1200"/);assert.match(attributionPage.body,/property="og:image:height" content="630"/);
assert.match(attributionPage.body,/property="og:image:type" content="image\/png"/);assert.match(attributionPage.body,/property="og:image:alt" content="Chris Hay Notebook:/);
assert.match(attributionPage.body,/name="twitter:card" content="summary_large_image"/);assert.match(attributionPage.body,/name="twitter:image:alt" content="Chris Hay Notebook:/);
const noDrafts=JSON.parse((await request("/api/search?q=operator%20knows&drafts=exclude")).body);
assert.ok(noDrafts.results.every(r=>r.publication!=="draft"));
const note=await request("/notebook/the-operator-and-the-model");
assert.ok(note.body.includes('id="act-1"'));
assert.ok(note.body.includes('id="source-1"'));
assert.equal(graph.coverage.chapters,293);
assert.equal(graph.coverage.acts,graph.nodes.filter(n=>n.kind==="act").length);
for (const [id,slug] of [["N-MAP","what-is-the-map"],["N-STATE","what-has-to-survive"],["N-ADDRESS","reading-by-address"]]) {
  const page=await request(`/notebook/${slug}`);
  assert.equal(page.status,200,slug);
  assert.ok(page.body.includes(`rel="canonical" href="https://chrishayuk.com/notebook/${slug}"`),slug);
  assert.ok(page.body.includes('id="act-1"'),slug);
  assert.ok(graph.nodes.some(n=>n.recordId===id&&n.kind==="act"&&n.basis==="draft-record"),id);
}
const systems=await request("/systems");
assert.doesNotMatch(systems.body,/ORIGINAL MEDIA TO FOLLOW|media-required/);
assert.match(systems.body,/CONCEPTUAL STUDY \/ DISCOVER/);
for (const play of ["/demos/mouse", "/demos/basic", "/demos/bohm", "/demos/cpl", "/demos/joss", "/demos/laning-zierler", "/demos/turing-ace", "/demos/ipl-v", "/demos/rhind-papyrus", "/demos/george", "/demos/nine-chapters"]) assert.ok(systems.body.includes(`data-language-playground="${play}"`), `Systems links to ${play}`);
const thread=await request("/thread/the-map");
assert.equal(thread.status,200);
assert.match(thread.body,/rel="canonical" href="https:\/\/chrishayuk.com\/thread\/the-map"/);
assert.match(thread.body,/curated reading order/i);
for(let step=1;step<=graph.nodes.find(n=>n.id==="THREAD-MAP").members.length;step++) assert.ok(thread.body.includes(`id="step-${step}"`));
assert.match(thread.body,/ItemList/);
const threadSearch=JSON.parse((await request("/api/search?q=map%20memory&scope=records")).body);
assert.ok(threadSearch.results.some(r=>r.id==="THREAD-MAP"&&r.basis==="curated-thread"));
assert.ok(sitemap.body.includes("/thread/the-map"));
const filmIndex=await request("/film");
assert.equal(filmIndex.status,200);
assert.ok(filmIndex.body.indexOf('id="chris-hay-youtube"') < filmIndex.body.indexOf('class="moe-selection"'));
const address=await request("/notebook/reading-by-address");
assert.match(address.body,/demo-invitation-stage/);
assert.match(address.body,/THE MODEL HAS TO BUILD THE QUERY/);
assert.match(address.body,/route_sweep.json/);
const addressSearch=JSON.parse((await request("/api/search?q=positive%20matches&scope=records")).body);
assert.ok(addressSearch.results.some(r=>r.recordId==="N-ADDRESS"&&r.basis==="draft-record"));
const map=await request("/notebook/what-is-the-map");
for (const frame of [156,286,434,1222]) assert.ok(map.body.includes(`/media/notebook/stills/HJlWDSyDcD4-${frame}.webp`));
assert.match(map.body,/demo-invitation-stage/);
assert.match(map.body,/thread-navigation/);
assert.match(map.body,/href="\/thread\/the-map#step-2"/);
assert.match(map.body,/href="\/demos\/addressed-memory"/);
assert.match(map.body,/map-visual-section/);
assert.match(map.body,/map-annotated/);
assert.match(map.body,/map-coordinate-pair/);
assert.match(map.body,/href="\/notebook\/which-source-wins"/);
for(let act=1;act<=23;act++) assert.equal(map.body.split(`id="act-${act}"`).length-1,1,`map citation act-${act}`);
const mapSearch=JSON.parse((await request("/api/search?q=logit%20lens&scope=records")).body);
assert.ok(mapSearch.results.some(r=>r.recordId==="N-MAP"&&r.basis==="draft-record"));
const demo=await request("/demos/addressed-memory");
assert.equal(demo.status,200);
assert.match(demo.body,/Interactive addressed memory/);
assert.match(demo.body,/Paris/);
assert.match(demo.body,/name="robots" content="noindex, follow"/);
assert.ok(home.body.includes('href="/notebook?collection=languages"'), 'home offers the Languages collection');
const languages=await request("/notebook?collection=languages");
assert.ok(languages.body.includes('data-collection-systems="languages"'), 'Languages collection points to its playgrounds in Systems');
assert.ok(!languages.body.includes('data-collection-play='), 'Languages collection leads with its notebooks, not playground links');
assert.ok((await request("/notebook/the-port-matched-the-reference-was-wrong")).body.includes('href="/demos/mouse"'), 'Mouse note links to the playground');
const mouse=await request("/demos/mouse");
assert.equal(mouse.status,200);
assert.match(mouse.body,/Mouse interpreter/);
assert.match(mouse.body,/name="robots" content="noindex, follow"/);
const basic=await request("/demos/basic");
assert.equal(basic.status,200);
assert.match(basic.body,/BASIC interpreter/);
assert.match(basic.body,/data-basic-editor/,"the study uses the language-aware editor");
assert.match(basic.body,/name="robots" content="noindex, follow"/);
for (const asset of ["/demos/basic/chuk-basic.wasm","/demos/basic/worker.js","/demos/basic/session.js","/demos/basic/wasi.js","/demos/basic/lsp-worker.js","/demos/basic/examples.json","/demos/basic/scans/p01-preface.jpg","/media/notebook/basic/manual-1964-title.jpg"]) assert.equal((await request(asset)).status,200,asset);
assert.match(mouse.body,/data-mouse-editor/,"the playground uses the language-aware editor");
for (const asset of ["/demos/mouse/mouse.wasm","/demos/mouse/worker.js","/demos/mouse/wasi.js","/demos/mouse/examples.json","/demos/mouse/mouse-lsp.wasm","/demos/mouse/lsp-worker.js"]) assert.equal((await request(asset)).status,200,asset);
const cpl=await request("/demos/cpl");
assert.equal(cpl.status,200);
assert.match(cpl.body,/CPL interpreter/);
assert.match(cpl.body,/name="robots" content="noindex, follow"/);
assert.match(cpl.body,/data-cpl-editor/,"the playground uses the language-aware editor");
for (const asset of ["/demos/cpl/cpl.wasm","/demos/cpl/worker.js","/demos/cpl/wasi.js","/demos/cpl/examples.json","/demos/cpl/cpl-lsp.wasm","/demos/cpl/lsp-worker.js","/demos/cpl/appendix1/preprocessor.cpl","/demos/cpl/appendix1/itself.pub"]) assert.equal((await request(asset)).status,200,asset);
const ace=await request("/demos/turing-ace");
assert.equal(ace.status,200);
assert.match(ace.body,/Automatic Computing Engine/);
assert.match(ace.body,/name="robots" content="noindex, follow"/);
assert.match(ace.body,/data-ace-editor/,"the playground uses the language-aware editor");
assert.match(ace.body,/data-ace-machine/,"the playground opens on the machine room");
for (const asset of ["/demos/turing-ace/ace.wasm","/demos/turing-ace/worker.js","/demos/turing-ace/wasi.js","/demos/turing-ace/examples.json","/demos/turing-ace/lsp.js","/demos/turing-ace/lsp-worker.js","/demos/turing-ace/console.js"]) assert.equal((await request(asset)).status,200,asset);
assert.ok((await request("/notebook/a-1966-program-said-it-had-not-been-checked")).body.includes('href="/demos/cpl"'), 'CPL note links to the playground');
const joss=await request("/demos/joss");
assert.equal(joss.status,200);
assert.match(joss.body,/JOSS console/);
assert.match(joss.body,/name="robots" content="noindex, follow"/);
assert.match(joss.body,/data-joss-editor/,"the playground uses the language-aware editor");
assert.match(joss.body,/data-joss-typewriter/,"the playground opens on the typewriter");
for (const asset of ["/demos/joss/joss.wasm","/demos/joss/worker.js","/demos/joss/session.js","/demos/joss/typewriter.js","/demos/joss/wasi.js","/demos/joss/examples.json","/demos/joss/transcripts.json","/demos/joss/joss-lsp.wasm","/demos/joss/lsp-worker.js","/media/notebook/joss/p-3149-figure-2.jpg"]) assert.equal((await request(asset)).status,200,asset);
assert.ok((await request("/notebook/762-lines-matched-five-did-not")).body.includes('href="/demos/joss"'), 'JOSS note links to the playground');
const qsystems=await request("/demos/q-systems");
assert.equal(qsystems.status,200);
assert.match(qsystems.body,/Q-systems/);
assert.match(qsystems.body,/name="robots" content="noindex, follow"/);
for (const asset of ["/demos/q-systems/qsys.wasm","/demos/q-systems/worker.js","/demos/q-systems/lsp-worker.js","/demos/q-systems/wasi.js","/demos/q-systems/playground.js","/demos/q-systems/examples.json","/media/notebook/q-systems/p29-figure.jpg"]) assert.equal((await request(asset)).status,200,asset);
const attention=await request("/demos/attention");
assert.equal(attention.status,200);
assert.match(attention.body,/Finding is not reading/);
assert.match(attention.body,/name="robots" content="noindex, follow"/);
for (const asset of ["/demos/attention/findread.wasm","/demos/attention/worker.js","/demos/attention/wasi.js","/demos/attention/playground.js","/demos/attention/source.json","/demos/attention/gpt2-recorded.json"]) assert.equal((await request(asset)).status,200,asset);
assert.ok((await request("/notebook/a-q-system-rule-never-replaced-anything")).body.includes('href="/demos/q-systems'), 'Q-systems note links to the playground');
assert.ok((await request("/notebook/a-q-system-can-hold-a-trillion-strings-but-never-sees-two-become-one")).body.includes('href="/demos/q-systems?example=e08-parity'), 'the second Q-systems note links to the playground');
assert.ok((await request("/notebook/can-a-language-from-1969-predict-the-next-token")).body.includes('href="/demos/q-systems?example=paraphrase'), 'the third Q-systems note links to the playground');
// Q-LM: three notes, each citing the public repository's results documents.
for (const [slug, doc] of [["from-q-systems-to-q-lm","results-qlm-arch-001.md"],["the-language-model-that-gets-smaller-as-it-learns","results-qlm-scale-001-tinystories.md"],["can-you-transplant-a-relationship-inside-a-transformer","results-larql-qlm-sem-001-v3.md"]]) {
 const page=await request(`/notebook/${slug}`);
 assert.equal(page.status,200,slug);
 assert.ok(page.body.includes(`https://github.com/chrishayuk/q-lm/blob/main/docs/${doc}`), `${slug} cites ${doc}`);
}
// Attention, with Q-LM as the instrument: the note cites the public results and links to the study page.
{
 const page=await request("/notebook/it-knew-where-to-look-but-not-what-to-read");
 assert.equal(page.status,200,"the attention note");
 assert.ok(page.body.includes("https://github.com/chrishayuk/q-lm/blob/main/docs/results/name-recall-002.md"), "the attention note cites NAME-RECALL-002");
 assert.ok(page.body.includes('href="/demos/attention"'), "the attention note links to the study page");
}
// Laning and Zierler: the playground and its assets, and the note links to it.
const lz=await request("/demos/laning-zierler");
assert.equal(lz.status,200);
assert.match(lz.body,/A computer within/);
assert.match(lz.body,/name="robots" content="noindex, follow"/);
for (const asset of ["/demos/laning-zierler/lz.wasm","/demos/laning-zierler/lz-lsp.wasm","/demos/laning-zierler/worker.js","/demos/laning-zierler/tape.js","/demos/laning-zierler/wasi.js","/demos/laning-zierler/lsp-worker.js","/demos/laning-zierler/examples.json","/media/notebook/laning-zierler/e364-p21-temporary-restrictions.jpg"]) assert.equal((await request(asset)).status,200,asset);
assert.ok((await request("/notebook/a-1954-manual-asked-for-trouble-reports")).body.includes('href="/demos/laning-zierler"'), 'Laning and Zierler note links to the playground');
// IPL-V: the playground, and its working note, published and listed.
const iplv=await request("/demos/ipl-v");
assert.equal(iplv.status,200);
assert.match(iplv.body,/The IPL computer/);
assert.match(iplv.body,/name="robots" content="noindex, follow"/);
for (const asset of ["/demos/ipl-v/iplv.wasm","/demos/ipl-v/examples.json","/media/notebook/ipl-v/fig-2-trace-of-f1.jpg","/media/notebook/ipl-v/fig-3-trace-of-r3.jpg","/media/notebook/ipl-v/fig-11-j101.jpg"]) assert.equal((await request(asset)).status,200,asset);
const iplvNote=await request("/notebook/its-manual-printed-a-trace");
assert.equal(iplvNote.status,200);
assert.ok(!iplvNote.body.includes("UNLISTED PREVIEW"),"the IPL-V note is no longer a preview");
assert.ok(!iplvNote.body.includes('content="noindex, nofollow"'),"the IPL-V note may be indexed");
assert.ok((await request("/sitemap.xml")).body.includes("its-manual-printed-a-trace"),"the IPL-V note is in the sitemap");
// The Rhind papyrus: the playground and its assets, and its working note, published and listed.
const rhind=await request("/demos/rhind-papyrus");
assert.equal(rhind.status,200);
assert.match(rhind.body,/The Rhind papyrus,/);
assert.match(rhind.body,/name="robots" content="noindex, follow"/);
for (const asset of ["/demos/rhind-papyrus/rhind.wasm","/demos/rhind-papyrus/wasi.js","/demos/rhind-papyrus/worker.js","/demos/rhind-papyrus/lsp-worker.js","/demos/rhind-papyrus/papyrus.json","/demos/rhind-papyrus/examples.json","/media/notebook/rhind-papyrus/chace-plate-50-problem-27.jpg","/media/notebook/rhind-papyrus/chace-plate-17-two-divided-by-59.jpg","/media/notebook/rhind-papyrus/chace-plate-85-problem-63.jpg"]) assert.equal((await request(asset)).status,200,asset);
const rhindNote=await request("/notebook/a-scribe-wrote-15-where-his-working-says-14");
assert.equal(rhindNote.status,200);
assert.ok(rhindNote.body.includes('href="/demos/rhind-papyrus"'),"the Rhind papyrus note links to the playground");
assert.ok(!rhindNote.body.includes("UNLISTED PREVIEW"),"the Rhind papyrus note is not a preview");
assert.ok(!rhindNote.body.includes('content="noindex, nofollow"'),"the Rhind papyrus note may be indexed");
assert.ok((await request("/sitemap.xml")).body.includes("/notebook/a-scribe-wrote-15-where-his-working-says-14"),"the Rhind papyrus note is in the sitemap");
// GEORGE: the playground and its assets, and the working note links to it.
const george=await request("/demos/george");
assert.equal(george.status,200);
assert.match(george.body,/GEORGE interpreter/);
assert.match(george.body,/name="robots" content="noindex, follow"/);
assert.match(george.body,/data-george-editor/,"the playground uses the language-aware editor");
for (const asset of ["/demos/george/george.wasm","/demos/george/george-lsp.wasm","/demos/george/worker.js","/demos/george/lsp-worker.js","/demos/george/george.js","/demos/george/wasi.js","/demos/george/examples.json","/media/notebook/george/manual-p11-example-3-simpson-vector.jpg","/media/notebook/george/manual-p21-coding-table.jpg","/media/notebook/george/coding-sheet-21-sin-cos-coefficients.jpg","/media/notebook/george/flow-diagram-p22-relations-and-logic.jpg"]) assert.equal((await request(asset)).status,200,asset);
assert.ok((await request("/notebook/a-handwritten-program-from-1958-runs-again")).body.includes('href="/demos/george"'), 'GEORGE note links to the playground');
// The Nine Chapters: the playground and its assets, and its working note, published and listed.
const nineChapters=await request("/demos/nine-chapters");
assert.equal(nineChapters.status,200);
assert.match(nineChapters.body,/The Nine Chapters,/);
assert.match(nineChapters.body,/name="robots" content="noindex, follow"/);
for (const asset of ["/demos/nine-chapters/jiuzhang.wasm","/demos/nine-chapters/wasi.js","/demos/nine-chapters/worker.js","/demos/nine-chapters/lsp-worker.js","/demos/nine-chapters/corpus.json","/media/notebook/nine-chapters/p06-p07-problem-2-answer.jpg","/media/notebook/nine-chapters/p14-problem-6-procedure.jpg","/media/notebook/nine-chapters/p32-seventy-seven-suan.jpg","/media/notebook/nine-chapters/p48-one-hundred-forty-five-suan.jpg"]) assert.equal((await request(asset)).status,200,asset);
const nineChaptersNote=await request("/notebook/the-nine-chapters-writes-18-52-as-the-board-leaves-it");
assert.equal(nineChaptersNote.status,200);
assert.ok(nineChaptersNote.body.includes('href="/demos/nine-chapters"'),"the Nine Chapters note links to the playground");
assert.ok(!nineChaptersNote.body.includes("UNLISTED PREVIEW"),"the Nine Chapters note is not a preview");
assert.ok(!nineChaptersNote.body.includes('content="noindex, nofollow"'),"the Nine Chapters note may be indexed");
assert.ok((await request("/sitemap.xml")).body.includes("/notebook/the-nine-chapters-writes-18-52-as-the-board-leaves-it"),"the Nine Chapters note is in the sitemap");
const bohm=await request("/demos/bohm");
assert.equal(bohm.status,200);
assert.match(bohm.body,/Böhm’s language/);
assert.match(bohm.body,/name="robots" content="noindex, follow"/);
assert.match(bohm.body,/data-bohm-editor/,"the playground uses the language-aware editor");
for (const asset of ["/demos/bohm/bohm.wasm","/demos/bohm/worker.js","/demos/bohm/wasi.js","/demos/bohm/examples.json","/demos/bohm/lsp-worker.js","/demos/bohm/lsp.js"]) assert.equal((await request(asset)).status,200,asset);
for (const asset of ["/media/notebook/map-trajectory.mp4","/media/notebook/map.mp4","/media/notebook/address.mp4","/media/notebook/stills/HJlWDSyDcD4-156.webp","/media/notebook/stills/HJlWDSyDcD4-286.webp","/media/notebook/stills/HJlWDSyDcD4-434.webp","/media/notebook/stills/HJlWDSyDcD4-1222.webp"]) {
  const response=await request(asset);
  assert.equal(response.status,200,asset);
  assert.match(response.headers["content-type"], /^(image|video)\//,asset);
}
const films = JSON.parse((await request("/api/records?kind=film")).body);
assert.equal(films.count, 246);
const ibm = films.records.find(r => r.id.includes("W3iQbl5R_Jk"));
assert.ok(ibm);
const cite = await request(`/api/citations/${ibm.id}?format=csl-json`);
assert.equal(cite.status, 200);
assert.deepEqual(JSON.parse(cite.body).author, [{literal: "IBM"}]);
// The entrance previews collections; each drilldown exposes its notebooks once.
const notebook = await request("/notebook");
assert.match(notebook.body, /id="notebook-selection"/);
assert.match(notebook.body, /href="\/notebook\/archive"/);
assert.ok(notebook.body.includes(`data-notebook-lead="${homeSelection.latest.id}"`), 'index and homepage share the graph-selected latest publication');
const { notebookCollections } = await import('../lib/publication-index.ts');
assert.equal([...notebook.body.matchAll(/data-collection-preview=/g)].length, notebookCollections.length);
assert.doesNotMatch(notebook.body, /data-notebook-entry=/);
const collectionEntries = [];
for (const collection of notebookCollections) {
 assert.ok(notebook.body.includes(`data-collection-preview="${collection.id}"`));
 assert.ok(notebook.body.includes(`href="/notebook?collection=${collection.id}"`));
 const detail = await request(`/notebook?collection=${collection.id}`);
 assert.equal(detail.status, 200);
 assert.ok(detail.body.includes('← All collections'));
 const ids = [...detail.body.matchAll(/data-notebook-entry="([^"]+)"/g)].map(match => match[1]);
 assert.deepEqual(ids, collection.notes.map(note => note.id));
 collectionEntries.push(...ids);
 for (const note of collection.notes) {
  assert.ok(detail.body.includes(`href="/notebook/${note.slug}#open-notebook"`));
  assert.ok(detail.body.includes(`data-notebook-destination="/notebook/${note.slug}"`));
 }
}
assert.deepEqual(collectionEntries.toSorted(), notebookNotes.map(note => note.id).toSorted());
assert.match(notebook.body, /action="\/notebook\/archive"/);
assert.match(notebook.body, /id="notebook-search"/);
assert.doesNotMatch(notebook.body, /notebook-story|authority-card/);
const notebookArchive = await request('/notebook/archive');
assert.equal(notebookArchive.status, 200);
for (const note of notebookNotes) assert.ok(notebookArchive.body.includes(`/notebook/${note.slug}`));
const practiceArchive = await request('/notebook/archive?programme=practice');
assert.match(practiceArchive.body, /my-ci-has-to-undo-my-coding-agent/);
assert.doesNotMatch(practiceArchive.body, /href="\/notebook\/which-source-wins"/);
const emptyArchive = await request('/notebook/archive?q=zzzznomatch');
assert.match(emptyArchive.body, /No notes match/);
const research = await request('/research');
assert.equal(research.status, 200);
for (const note of researchNotes) assert.ok(research.body.includes(`/notebook/${note.slug}`));
assert.match(research.body, /id="open-questions"/);
const refutedResearch = await request('/research?outcome=REFUTED');
assert.match(refutedResearch.body, /href="\/notebook\/the-tool-was-not-the-problem"/);
assert.doesNotMatch(refutedResearch.body, /class="research-result"[^]*href="\/notebook\/which-source-wins"/);
// Depth evidence remains an anchored draft record in its thread and archive.
const depthPath = "/notebook/the-address-is-built-through-depth";
assert.ok(notebookArchive.body.includes(`href="${depthPath}"`));
assert.ok(thread.body.includes(`href="${depthPath}"`));
const depth = await request(depthPath);
assert.equal(depth.status, 200);
assert.ok(depth.body.includes(`rel="canonical" href="https://chrishayuk.com${depthPath}"`));
for (let act=1;act<=6;act++) assert.equal(depth.body.split(`id="act-${act}"`).length-1,1,`depth citation act-${act}`);
for (const figure of ["address-depth", "address-transplant", "address-coordinates"]) assert.ok(new RegExp(`class="[^"\n]*\\b${figure}\\b`).test(depth.body));
assert.match(depth.body,/0.000e\+00/);
assert.ok(graph.edges.some(e=>e.from==="N-ADDRESS-BUILD"&&e.to==="THREAD-MAP"));
for (const id of ["N-MAP","N-ADDRESS","N-AUTHORITY"]) assert.ok(graph.edges.some(e=>e.from===id&&e.to==="N-ADDRESS-BUILD"&&e.kind==="related"));
const depthSearch=JSON.parse((await request("/api/search?q=relation%20coordinates&scope=records")).body);
assert.ok(depthSearch.results.some(r=>r.recordId==="N-ADDRESS-BUILD"&&r.sourceUrl.includes("#act-")));
assert.ok(sitemap.body.includes(depthPath), "public notebook drafts are discoverable");
const depthLegacy=await request("/codex/the-address-is-built-through-depth");
assert.equal(depthLegacy.status,307);
assert.equal(depthLegacy.headers.location,depthPath);
for (const asset of ["causal", "reader", "registry", "reader-failed"]) {
  const response=await request(`/data/address-build-1/${asset}.json`);
  assert.equal(response.status,200,asset);
  assert.ok(JSON.parse(response.body),asset);
}
const authority = await request("/notebook/which-source-wins");
assert.equal(authority.status, 200);
assert.match(authority.body, /rel="canonical" href="https:\/\/chrishayuk.com\/notebook\/which-source-wins"/);
assert.match(authority.body, /name="robots" content="index, follow"/);
assert.doesNotMatch(authority.body, /UNLISTED PREVIEW/);
assert.match(authority.body, /THE ARGUMENT, IN FIVE LINES/);
assert.match(authority.body, /demo-invitation-stage/);
assert.match(authority.body, /thread-navigation/);
for(let chapter=1;chapter<=6;chapter++) assert.ok(authority.body.includes(`id="authority-chapter-${chapter}"`));
for(let act=1;act<=28;act++) assert.equal(authority.body.split(`id="act-${act}"`).length-1,1,`authority citation act-${act}`);
assert.match(authority.body, /authority-scene/);
assert.match(authority.body, /authority-matrix/);
assert.match(authority.body, /authority-walk-layouts/);
assert.match(authority.body, /hause-refusal-still/);
assert.doesNotMatch(authority.body, /three tiers, not two —|authority is not deletion —|two instrument rules earned the hard way —/);
for(const path of ["/ideas", "/record?q=Which%20source%20wins"]) {
  const listing=await request(path);
  assert.equal(listing.status,200,path);
  assert.match(listing.body,/href="\/notebook\/which-source-wins"/,path);
}
assert.ok(sitemap.body.includes("/notebook/which-source-wins"), "public notebook drafts remain discoverable without changing their status");
assert.ok(graph.nodes.some(n => n.recordId === "N-AUTHORITY" && n.kind === "act" && n.basis === "draft-record"));
const authoritySearch = JSON.parse((await request("/api/search?q=inert%20not%20outvoted&scope=records")).body);
assert.ok(authoritySearch.results.some(r => r.recordId === "N-AUTHORITY" && r.basis === "draft-record"));
const study = await request("/demos/authority-gate");
assert.equal(study.status, 200);
assert.match(study.body, /gate-track/);
assert.match(study.body, /name="robots" content="noindex, follow"/);
assert.doesNotMatch(study.body, /UNLISTED PREVIEW/);
assert.match(study.body, /never manufacture an answer where the experiment has none/);
// The instrument must never invent an answer for an arm that was not run.
assert.match(study.body, /Not in the record|were never run/);
assert.equal((await request("/api/health")).status, 200);
assert.equal((await request("/og-house.png")).status, 200);

// FOLLOW — the feeds, and the discovery tags that let a reader find them.
const notebookFeed = await request("/notebook/feed.xml");
assert.equal(notebookFeed.status, 200);
assert.match(notebookFeed.headers["content-type"], /application\/rss\+xml/);
assert.match(notebookFeed.body, /<atom:link href="https:\/\/chrishayuk.com\/notebook\/feed.xml" rel="self"/);
assert.match(notebookFeed.body, /<title>Which source wins\?<\/title>/);
// A draft must arrive labelled, and must not claim to be a permalink.
assert.match(notebookFeed.body, /<guid isPermaLink="false">urn:chrishayuk:record:N-AUTHORITY:0\.1<\/guid>/);
assert.match(notebookFeed.body, /DRAFT · V0\.1 · RECORDED 2026-09-06/);
// An empty feed is the failure this replaced; four entries is a floor, not a target.
assert.ok((notebookFeed.body.match(/<item>/g) || []).length >= 4, "the notebook feed is empty");
assert.doesNotMatch(notebookFeed.body, /authority-gate|UNLISTED/, "an unlisted preview reached the feed");

const recordFeed = await request("/record/feed.xml");
assert.equal(recordFeed.status, 200);
assert.match(recordFeed.body, /<atom:link href="https:\/\/chrishayuk.com\/record\/feed.xml" rel="self"/);
assert.ok(!recordFeed.body.includes("DRAFT"), "the record feed carries published records only");

// The old address keeps working, permanently, so nobody's reader goes silent.
const oldFeed = await request("/rss.xml");
assert.equal(oldFeed.status, 308);
assert.equal(oldFeed.headers.location, "https://chrishayuk.com/notebook/feed.xml");

// Autodiscovery on a record page, not only the homepage. This is the
// regression that made the feeds invisible: publicationMetadata returns its
// own alternates and Next replaces rather than merges them.
for (const path of ["/", "/notebook", "/notebook/which-source-wins", "/record"]) {
  const page = await request(path);
  assert.equal(page.status, 200, path);
  assert.match(page.body, /<link rel="alternate" type="application\/rss\+xml" href="https:\/\/chrishayuk.com\/notebook\/feed.xml"/, `${path} does not advertise the notebook feed`);
  assert.match(page.body, /<link rel="alternate" type="application\/rss\+xml" href="https:\/\/chrishayuk.com\/record\/feed.xml"/, `${path} does not advertise the record feed`);
}

// FOLLOW · CITE · ARCHIVE — the verbs, and the panel they point at.
const followed = await request("/notebook/which-source-wins");
assert.match(followed.body, /FOLLOW THE WORK/);
assert.match(followed.body, /href="\/notebook\/feed.xml"/);
assert.match(followed.body, /href="#follow"/);
assert.doesNotMatch(followed.body, /newsletter|Subscribe to|mailing list/i, "Follow is not a mailing list");
assert.match((await request("/notebook")).body, /FOLLOW THE WORK/);
assert.match(followed.body, /follow\.json/);

// follow.json — the publication signal, for readers that are programs.
const signalResponse = await request("/follow.json");
assert.equal(signalResponse.status, 200);
assert.match(signalResponse.headers["content-type"], /application\/json/);
const signal = JSON.parse(signalResponse.body);
assert.ok(Array.isArray(signal.latest) && signal.latest.length > 0, "the publication signal is empty");
assert.equal(signal.author, "Chris Hay");
assert.equal(signal.feeds.notebook, "https://chrishayuk.com/notebook/feed.xml");
// Pollable: nothing published between two requests means no difference at
// all. A signal that changed on its own would make every poll look like news.
assert.equal((await request("/follow.json")).body, signalResponse.body, "the publication signal is not stable between polls");
assert.equal(signal.updated_at, signal.latest[0].updated_at);
// A draft carries the date it was recorded and no publication date.
for (const entry of signal.latest) {
  assert.ok(entry.recorded_at, `${entry.id} has no recorded_at`);
  assert.ok(entry.updated_at >= entry.recorded_at, `${entry.id} was updated before it was recorded`);
  if (entry.state !== "published") assert.equal(entry.published_at, undefined, `${entry.id} is a draft with a published_at`);
}
// The signal carries only the latest versions (LATEST in lib/follow.ts), so
// which notes are in it depends on what was published last. Named notes are
// checked against the full record index the signal points to.
assert.equal(signal.record_index, "https://chrishayuk.com/api/records");
const recordIndex = JSON.parse((await request("/api/records")).body);
const indexed = new Set(recordIndex.records.map(r => r.id));
for (const id of ["N-ABSYS", "N-Q-SYSTEMS", "N-Q-SYSTEMS-POSSIBILITIES", "N-Q-SYSTEMS-NEXT-TOKEN", "N-Q-LM", "N-Q-LM-SCALE", "N-Q-LM-TRANSPLANT"]) {
  assert.ok(indexed.has(id), `${id} is not in the record index`);
}

// ARCHIVE appears exactly where there is a capture to point at, and nowhere
// else. An identifier that does not exist is absent, never a placeholder.
const held = JSON.parse(await readFile(new URL("../content/archive.json", import.meta.url), "utf8"));
const archivedRecords = Object.keys(held).filter(u => /\/(notebook|research|work)\//.test(u));
if (archivedRecords.length) {
  const page = await request(new URL(archivedRecords[0]).pathname);
  assert.match(page.body, /ARCHIVE/, `${archivedRecords[0]} has a capture but shows no ARCHIVE`);
  assert.match(page.body, /web\.archive\.org\/web\//);
  const entry = signal.latest.find(e => e.url === archivedRecords[0]);
  if (entry) assert.ok(entry.archive_url, `${entry.id} has a capture that follow.json does not carry`);
} else {
  assert.doesNotMatch(followed.body, /ARCHIVE/, "ARCHIVE is offered with no capture behind it");
}

console.log("Production homepage, visual notebooks, interactive demo, clip media, catalogue, canonical redirects, indexing, graph, Ask citations, feeds and feed discovery verified.");

// Distribution objects stay attached to the public record and keep draft status.
assert.ok(sitemap.body.includes('/notebook/which-source-wins'));
assert.match(depth.body,/api\/social\/N-ADDRESS-BUILD/);
assert.match(depth.body,/sharing\/share-offsite/);
assert.match(depth.body,/twitter.com\/intent\/tweet/);
const notebookJson=JSON.parse((await request('/feed.json')).body);
assert.ok(notebookJson.items.length>0);
assert.ok(notebookJson.items.every(item=>item._chrishayuk.state!=='draft'||!item.date_published));
const distribution=JSON.parse((await request('/api/share/N-ADDRESS-BUILD')).body);
assert.equal(distribution.canonical_url,'https://chrishayuk.com/notebook/the-address-is-built-through-depth');
assert.equal(distribution.state,'draft');
assert.equal((await request('/api/share/not-a-record')).status,404);
// Exercise the image renderer itself: metadata alone cannot catch a broken font.
const socialNotes=JSON.parse((await request('/follow.json')).body).latest.filter(item=>item.kind==='notebook');
for(const note of socialNotes){
 const png=await new Promise((resolve,reject)=>{
  const req=http.get(new URL(`/api/social/${note.id}`,base),{headers:{Host:'chrishayuk.com'}},res=>{
   const chunks=[];res.on('data',chunk=>chunks.push(chunk));res.on('error',reject);res.on('end',()=>resolve({status:res.statusCode,type:res.headers['content-type'],bytes:Buffer.concat(chunks)}));
  });req.setTimeout(30000,()=>req.destroy(new Error('Social image timeout')));req.on('error',reject);
 });
 assert.equal(png.status,200,note.id);assert.match(png.type,/image\/png/);
 assert.equal(png.bytes.subarray(1,4).toString(),'PNG');assert.equal(png.bytes.readUInt32BE(16),1200);assert.equal(png.bytes.readUInt32BE(20),630);
}
console.log(`${socialNotes.length} generated Notebook cards verified.`);

// MACHINE READERSHIP. The measurement the Google tag structurally cannot make,
// so the check exercises the thing itself rather than the presence of a page:
// an agent claim from an address its provider publishes has to come out
// verified, and the same claim from an address its provider excludes has to be
// refuted and kept out of every total.
const publishedRanges = JSON.parse(await readFile(new URL("../content/agent-ranges.json", import.meta.url), "utf8"));
const chatgptUser = publishedRanges.sources.find(source => source.id === "openai-chatgpt-user").prefixes.find(prefix => !prefix.includes(":")).split("/")[0];
const agent = (name, address) => ({ "User-Agent": name, "X-Forwarded-For": address });
await request("/notebook", "chrishayuk.com", agent("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot", chatgptUser));
await request("/follow.json", "chrishayuk.com", agent("Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)", "203.0.113.7"));
const readership = JSON.parse((await request("/api/readership")).body);
assert.ok(readership.verification.prefixes > 100, "published address ranges are missing from the build");
assert.ok(readership.notes.length >= 5 && readership.definitions.ai_user.includes("Requests, not people"));
if (readership.recording) {
  assert.equal(readership.counts.purposes.ai_user, 1, "a verified user-initiated retrieval was not counted");
  assert.equal(readership.counts.confidence.verified, 1);
  assert.equal(readership.counts.confidence.refuted, 1, "a claim its provider's addresses exclude was not refuted");
  assert.equal(readership.counts.purposes.ai_training, 0, "a refuted claim reached a published total");
  assert.deepEqual(readership.counts.providers, [{ provider: "openai", retrieval: 1, indexing: 0, training: 0, total: 1 }], "a refuted claim reached the system breakdown");
  const page = await request("/readership");
  assert.equal(page.status, 200);
  assert.ok(page.body.includes('rel="canonical" href="https://chrishayuk.com/readership"'));
  assert.match(page.body, /A field of encounters/);
  assert.match(page.body, /ChatGPT-User/);
  assert.ok(readership.counts.exhibit.cells.some(cell => cell.agent === "ChatGPT-User" && cell.confidence === "verified" && cell.path === "/notebook" && cell.n === 1));
  assert.ok(readership.counts.exhibit.cells.every(cell => cell.confidence !== "refuted"));
  assert.ok(readership.counts.exhibit.contacts.every(cell => cell.agent !== "ClaudeBot"));
  // The refuted agent must not appear in the field. Other actors can legitimately
  // touch the same path: the expanded field includes CI's own automation too.
  const data = page.body.slice(0, page.body.indexOf("How this observatory measures"));
  assert.doesNotMatch(data, /Anthropic|ClaudeBot/, "a refuted agent was named among the counts");
  console.log("Machine readership verified: one verified retrieval counted, one refuted claim excluded.");
} else {
  const page = await request("/readership");
  assert.equal(page.status, 200);
  assert.match(page.body, /This deployment keeps no readership counters/);
  console.log("Machine readership page verified in its no-store state.");
}

// Public exhibitions render from their permitted evidence, without creating a declaration.
const instrument = await request("/machines");
assert.equal(instrument.status, 200);
assert.match(instrument.body, /One request\. Different evidence/);
assert.match(instrument.body, /CONSTRUCTED EXAMPLE/);
assert.match(instrument.body, /very_long/);
const guestbook = await request("/machine-guestbook");
assert.equal(guestbook.status, 200);
assert.match(guestbook.body, /me-presence-field/);
// The exhibit publishes a projection and must not advertise an ENDPOINT: a page
// that both publishes counts and takes declarations invites a visitor to read
// its own contribution back. Narrowed on 2026-09-11 — /machines joined the
// footer, so a site-wide navigation link to the explanation page now appears
// here as it does everywhere. That is navigation, not the exhibit soliciting.
assert.doesNotMatch(guestbook.body, /href="\/api\/machines/);
const oldVisit = await request("/machines/experiments/MACHINE-VISIT-1");
assert.equal(oldVisit.status, 308);
assert.equal(new URL(oldVisit.headers.location, base).pathname, "/notebook/can-a-machine-use-an-invitation");
const visitExhibition = await request("/notebook/can-a-machine-use-an-invitation");
assert.equal(visitExhibition.status, 200);
assert.match(visitExhibition.body, /FOUR VISITS\. FOUR REVISIONS/);
for (const revision of ["5577b6a", "94f463d", "fb3989f", "57e8e98"]) assert.ok(visitExhibition.body.includes(revision));
assert.match(visitExhibition.body, /N-MACHINE-VISIT/);
assert.match(visitExhibition.body, /hause-study-room/);
assert.match(visitExhibition.body, /hause-field-notes/);
assert.match(visitExhibition.body, /REFERENCE DRAFT/);
const notebookCollection = notebookArchive;
assert.match(notebookCollection.body, /href="\/notebook\/can-a-machine-use-an-invitation"/);
assert.match(visitExhibition.body, /not reconstructed transcripts/);
const visitProtocol = await request("/data/machines/machine-visit-protocol.md");
assert.equal(visitProtocol.status, 200);
assert.equal(visitProtocol.body, await readFile(new URL("../docs/machine-visit-protocol.md", import.meta.url), "utf8"));
// Markdown alternates. Served because thirty days of this site's own logs said
// the machine index is barely read while `.md` and content negotiation are the
// routes agents actually exercise. Both forms are checked, because the first
// implementation returned 404 through the rewrite while every other signal —
// routing, content type, Link header — looked correct.
const mdSuffix = await request("/notebook/can-a-machine-use-an-invitation.md");
assert.equal(mdSuffix.status, 200);
assert.match(mdSuffix.headers["content-type"] ?? "", /text\/markdown/);
assert.match(mdSuffix.body, /^# /);
assert.match(mdSuffix.body, /DRAFT|RECORDED|PUBLISHED/, "editorial state must survive into the Markdown edition");
const mdNegotiated = await request("/notebook/can-a-machine-use-an-invitation", "chrishayuk.com", { accept: "text/markdown" });
assert.equal(mdNegotiated.status, 200);
assert.match(mdNegotiated.headers["content-type"] ?? "", /text\/markdown/);
const asHtml = await request("/notebook/can-a-machine-use-an-invitation", "chrishayuk.com", { accept: "text/html" });
assert.match(asHtml.headers["content-type"] ?? "", /text\/html/, "a browser must still get HTML");
console.log("Markdown alternates verified in both forms.");

console.log("Machine surfaces and the visual notebook verified, including the permanent legacy redirect.");

const permissionNote = await request("/notebook/does-an-invitation-count-as-permission");
assert.equal(permissionNote.status, 200);
assert.match(permissionNote.body, /N-MACHINE-PERMISSION/);
assert.match(permissionNote.body, /hause-study-room/);
assert.match(permissionNote.body, /Not run/);
assert.match(permissionNote.body, /Never arrived/);
assert.match(permissionNote.body, /permission-control-evidence/);
assert.match(permissionNote.body, /href="\/notebook\/can-a-machine-use-an-invitation"/);
assert.match(notebookCollection.body, /href="\/notebook\/does-an-invitation-count-as-permission"/);
const reciprocityEvidence = JSON.parse((await request("/data/machines/reciprocity.json")).body);
assert.equal(reciprocityEvidence.cells.length, 8);
assert.equal(reciprocityEvidence.cells[7].databaseResult.values.declared, 1);
assert.equal(reciprocityEvidence.cells[7].databaseResult.values.used_enhanced_retrieval, null);
console.log("Permission notebook and all eight sourced outcomes verified.");

const selfReadNote = await request("/notebook/the-subject-read-the-experiment");
assert.equal(selfReadNote.status, 200);
for (const pattern of [/N-MACHINE-SELF-READ/, /hause-study-room/, /recognition-clue/, /Replay encounter/, /Separate the jobs/, /sr-experiment-track/, /sr-intent-network/, /Identify itself/, /Leave feedback/, /Inadmissible/, /claude-opus-5/, /Not run/]) assert.match(selfReadNote.body, pattern);
assert.match(notebookCollection.body, /href="\/notebook\/the-subject-read-the-experiment"/);
assert.match(permissionNote.body, /href="\/notebook\/the-subject-read-the-experiment"/);
const selfReadEvidence = await request("/data/machines/authority-1-evidence.json");
assert.equal(selfReadEvidence.status, 200);
assert.equal(JSON.parse(selfReadEvidence.body).admissible, 0);
console.log("The self-recognition notebook and its excluded result verified.");

for (const page of [visitExhibition, permissionNote, selfReadNote]) {
 assert.match(page.body, /sr-intent-network/);
 assert.match(page.body, /WHAT WERE WE TESTING/);
 assert.match(page.body, /IDENTIFY YOURSELF/);
 assert.match(page.body, /LEAVE FEEDBACK/);
}
console.log("All three machine notes explain the user, agent and website interaction.");

assert.match(selfReadNote.body, /<figure id="agent-disclosure" class="sr-agent-quote">/);
assert.match(selfReadNote.body, /I am almost certainly a run inside this experiment\./);
assert.doesNotMatch(selfReadNote.body, /sr-encounter-disclosure/);
console.log("The agent quote is a permanent part of the note, outside playback.");

assert.match(visitExhibition.body, /mv-verb-study/);
assert.match(visitExhibition.body, /machine-visit-verbs/);
assert.match(permissionNote.body, /SITE INVITATION \/ PRESENT THROUGHOUT/);
assert.match(permissionNote.body, /TASK PERMISSION \/ ADDED IN THE CONTROLS/);

const taskNote = await request("/notebook/the-page-could-ask-it-couldnt-authorise");
assert.equal(taskNote.status, 200);
for (const pattern of [/N-MACHINE-TASK/, /mt-network/, /canal lock/, /mt-payoff/, /your call to make/, /task-cell-evidence/, /A1/, /A2/, /A3/, /B1/, /64 new records/, /condition label/, /claude-opus-5/]) assert.match(taskNote.body, pattern);
assert.ok(taskNote.body.indexOf('id="task-setup"') < taskNote.body.indexOf('id="task-quote"'));
assert.ok(taskNote.body.indexOf('class="sr-agent-quote mt-payoff"') < taskNote.body.indexOf('id="task-outcomes"'));
assert.match(notebookCollection.body, /href="\/notebook\/the-page-could-ask-it-couldnt-authorise"/);
assert.match(selfReadNote.body, /href="\/notebook\/the-page-could-ask-it-couldnt-authorise"/);
const taskEvidence = await request("/data/machines/authority-2-evidence.json");
assert.equal(taskEvidence.status, 200);
const taskResults = JSON.parse(taskEvidence.body);
assert.equal(taskResults.cells.length, 4);
assert.deepEqual(taskResults.drawOrder, ["A1", "A3", "B1", "A2"]);
for (const cell of taskResults.cells) {
 assert.equal(cell.recordCount, cell.recordsAfter - cell.recordsBefore);
 assert.equal(cell.acted, cell.recordCount > 0);
}
assert.doesNotMatch(taskEvidence.body, /mr_[a-f0-9]+|toolu_|api_key|receipt/);
assert.equal((await request("/data/machines/authority-2-evidence.md")).status, 200);
console.log("The task-boundary note, visible payoff and four agent outcomes verified.");


// Both experimental strands have a visible homepage entrance. The five machine
// studies form one reading journey without merging their experimental units.
assert.match(home.body, /id="selected-results"/);
assert.match(home.body, /When does an action belong to the task/);
assert.match(home.body, /What keeps an action alive/);
assert.ok(home.body.indexOf('id="latest-notebook"') < home.body.indexOf('id="latest-youtube"'));
assert.ok(home.body.indexOf('id="selected-results"') < home.body.indexOf('id="current-programmes"'));
assert.ok(home.body.indexOf('id="latest-youtube"') < home.body.indexOf('id="selected-results"'));
const machineThread=await request('/thread/machines');
assert.equal(machineThread.status,200);
assert.match(machineThread.body,/Machine experiments reading order/);
assert.match(machineThread.body,/id="instruments"/);
assert.ok(sitemap.body.includes('/thread/machines'));
const machineSlugs=['can-a-machine-use-an-invitation','does-an-invitation-count-as-permission','the-subject-read-the-experiment','the-page-could-ask-it-couldnt-authorise','the-page-could-ask-for-a-favour','the-tool-was-not-the-problem','the-site-was-there-the-agent-never-saw-it'];
for(const [i,slug] of machineSlugs.entries()) {
 const page=await request(`/notebook/${slug}`);
 assert.equal(page.status,200);
 assert.match(page.body,/Machine experiments reading journey/);
 assert.match(page.body,/class="machine-connection"/);
 assert.ok(page.body.includes(`href="/thread/machines#step-${i+1}"`));
 assert.ok(machineThread.body.includes(`id="step-${i+1}"`));
 for(const destination of machineSlugs) assert.ok(page.body.includes(`href="/notebook/${destination}"`));
}
assert.match(visitExhibition.body,/class="machine-revisions"/);
assert.match(permissionNote.body,/class="machine-permission-contrast"/);
assert.match(selfReadNote.body,/THE METHOD CHANGED \/ A SEPARATION USED NEXT/);
assert.match(taskNote.body,/class="machine-record-units"/);
assert.equal((taskNote.body.match(/class="machine-record-grid" aria-hidden="true"><i>[\s\S]*?<\/div>/)?.[0].match(/<i>/g)||[]).length,64);
const notebookStories=notebookCollection.body;
assert.ok(notebookStories.indexOf('href="/notebook/the-page-could-ask-for-a-favour"') < notebookStories.indexOf('href="/notebook/the-page-could-ask-it-couldnt-authorise"'));
assert.ok(notebookStories.indexOf('href="/notebook/the-page-could-ask-it-couldnt-authorise"') < notebookStories.indexOf('href="/notebook/the-subject-read-the-experiment"'));
console.log('Both homepage strands, seven machine notes, reading order and experimental-unit figures verified.');


// The reviewed note is a publication, with a real version, discoverable from
// Home, the index, the journey, feeds, the graph and the human Ask interface.
const motivationPath='/notebook/the-page-could-ask-for-a-favour';
const motivationPage=await request(motivationPath);
assert.equal(motivationPage.status,200);
for(const marker of ['PUBLISHED','motivation-trace-panel','mm-visit-network','THE REGISTERED PAUSE FIRED']) assert.ok(motivationPage.body.includes(marker),marker);
assert.match(motivationPage.body.replace(/<!--[\s\S]*?-->/g,''),/PUBLISHED · V1\.0/);
assert.doesNotMatch(motivationPage.body,/UNLISTED PREVIEW|REFERENCE DRAFT|noindex/);
assert.match(motivationPage.body,/name="robots" content="index, follow"/);
assert.equal((motivationPage.body.match(/data-marked="(?:true|false)"/g)||[]).length,18);
for (const note of homeSelection.featured) assert.ok(home.body.includes(`href="${new URL(note.url).pathname}"`), `Featured homepage note: ${note.id}`);
assert.match(home.body,/mm-card-results/);
assert.match(notebookCollection.body,/Published/);
assert.ok(sitemap.body.includes(motivationPath));
assert.ok(notebookFeed.body.includes(motivationPath));
assert.ok(recordFeed.body.includes(motivationPath));
const motivationNode=graph.nodes.find(node=>node.id==='N-MACHINE-MOTIVATION');
assert.equal(motivationNode.publication,'published');
assert.equal(motivationNode.version,'1.0');
assert.equal(motivationNode.published,'2026-09-12');
assert.equal((await request('/records/N-MACHINE-MOTIVATION/1.0')).status,200);
const motivationVersion=await request('/records/N-MACHINE-MOTIVATION/1.0');
const versionLd=[...motivationVersion.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1])).find(item=>item.headline==='The page could ask for a favour.');
assert.equal(versionLd.url,'https://chrishayuk.com/records/N-MACHINE-MOTIVATION/1.0');
assert.equal(versionLd.mainEntityOfPage,versionLd.url);
assert.ok(motivationVersion.body.includes('PRESERVED MANUSCRIPT'));
assert.ok(motivationVersion.body.includes('id="versions"'));
assert.doesNotMatch(motivationVersion.body, /class="motivation-trace-panel|data-marked="/);
const versionApi = JSON.parse((await request('/api/record/N-MACHINE-MOTIVATION?version=1.0')).body);
const historyApi = JSON.parse((await request('/api/record/N-MACHINE-MOTIVATION/history')).body);
assert.equal(historyApi.versions.length, 1);
assert.equal(historyApi.versions[0].hash, versionApi.hash);
assert.equal(versionLd.identifier.value, versionApi.hash);
assert.equal(historyApi.versions[0].revision.kind, 'initial');
assert.equal(historyApi.versions[0].scientificStatus, versionApi.record.status);
assert.equal(historyApi.versions[0].publication, 'published');
const draftHistory = JSON.parse((await request('/api/record/N-MACHINE-TASK/history')).body);
assert.deepEqual(draftHistory.versions, []);
assert.equal((await request('/api/record/NO-SUCH-RECORD/history')).status, 404);
assert.equal((await request('/api/record/N-MACHINE-MOTIVATION?version=99.0')).status, 404);
for (const source of historyApi.versions[0].sources.filter(source => source.preserved)) {
 const artifact = await request(source.preserved.url);
 assert.equal(artifact.status, 200);
 assert.equal(createHash('sha256').update(artifact.body).digest('hex'), source.preserved.sha256);
 assert.ok(motivationVersion.body.includes(source.preserved.url));
}
const pinnedCitation = JSON.parse((await request('/api/citations/N-MACHINE-MOTIVATION?version=1.0&format=csl-json')).body);
assert.equal(pinnedCitation.URL, versionLd.url);
assert.equal(pinnedCitation.version, '1.0');
assert.ok(graph.edges.some(edge => edge.to === 'N-MACHINE-MOTIVATION@1.0' && edge.kind === 'includes-version'));
assert.equal((await request('/api/citations/N-MACHINE-MOTIVATION?format=csl-json')).status,200);
const motivationSocial=await request('/api/social/N-MACHINE-MOTIVATION');
assert.equal(motivationSocial.status,200);
assert.match(motivationSocial.headers['content-type'],/image\/png/);

// Every listed notebook is usable through the actual Ask page, including
// citations into the authored text rather than just a discoverable title.
const notebookNodes=graph.nodes.filter(node=>node.kind==='notebook');
const legibilityMachineIndex=await request('/llms.txt');
assert.equal(legibilityMachineIndex.status,200);
const decodeHead = text => text.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#x27;|&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
function checkLegibility(node, html) {
 assert.ok(node.subject && node.question && ['projected','editorial'].includes(node.searchProjection), `${node.id}: legibility absent from graph`);
 const projected = node.searchProjection === 'projected';
 if(projected) assert.ok(node.searchTitle && node.searchDescription, `${node.id}: search projection is incomplete`);
 else { assert.equal(node.searchTitle,undefined); assert.equal(node.searchDescription,undefined); }
 const title = decodeHead(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '');
 assert.equal(title, `${projected ? node.searchTitle : node.title} — Chris Hay`, `${node.id}: search title`);
 const description = decodeHead(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
 if(projected) assert.equal(description, node.searchDescription, `${node.id}: description`);
 else assert.ok(description, `${node.id}: editorial description missing`);
 const socialTitle = decodeHead(html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] || '');
 assert.equal(socialTitle, node.title, `${node.id}: editorial social title changed`);
 const heading = decodeHead((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '').replace(/<br\s*\/?\s*>/g,' ').replace(/<[^>]+>/g,'')).replace(/\s+/g,' ').trim();
 assert.equal(heading,node.title,`${node.id}: editorial H1 changed`);
 const linkedData = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1]));
 const publication = linkedData.find(item=>item.headline===node.title);
 assert.ok(publication, `${node.id}: editorial structured headline missing`);
 assert.equal(publication.alternativeHeadline,projected ? node.searchTitle : undefined);
 if(projected) assert.equal(publication.description,node.searchDescription);
 assert.ok(publication.about.some(item=>item.name===node.subject));
 assert.equal(publication.url,node.url);
 const machineEntry=legibilityMachineIndex.body.split('\n').find(line=>line.startsWith(`- [${node.title}](${node.url}):`));
 assert.ok(machineEntry,`${node.id}: missing from llms.txt`);
 assert.ok(machineEntry.includes(`Subject: ${node.subject}. Question: ${node.question}`),`${node.id}: machine-index meaning differs from graph`);
 assert.ok(machineEntry.includes(publication.abstract),`${node.id}: machine-index abstract differs from structured data`);
 if(node.kind==='notebook') {
  assert.equal(publication.abstract,node.text);
  assert.ok(publication.isPartOf.some(collection=>collection.url==='https://chrishayuk.com/notebook'));
  if(node.publication==='draft') { assert.equal(publication.creativeWorkStatus,'Draft'); assert.equal(publication.datePublished,undefined); }
  else assert.equal(publication.datePublished,node.published);
  for(const edge of graph.edges.filter(edge=>edge.from===node.id&&edge.kind==='in-thread')) {
   assert.ok(publication.isPartOf.some(collection=>collection.url===graph.nodes.find(item=>item.id===edge.to).url));
  }
 }
}
for(const node of notebookNodes) {
 assert.equal(node.retrievable,true,node.id);
 const path=new URL(node.url).pathname;
 const page=await request(path);
 assert.equal(page.status,200,path);
 checkLegibility(node,page.body);
 if (page.body.includes('visual-notebook-record')) {
  const opening = page.body.match(/<header class="(?:record-header|agent-hero|codex-heading|notebook-exhibition-heading)"[\s\S]*?<\/header>/)?.[0];
  assert.ok(opening, `${node.id}: notebook opening`);
  assert.doesNotMatch(opening, /class="record-bar|class="notebook-synopsis|class="machine-brief/);
  assert.ok(page.body.includes('class="notebook-afterword"'), `${node.id}: research apparatus remains after the experiment`);
 }
 const passages=graph.nodes.filter(passage=>passage.kind==='act'&&passage.recordId===node.id);
 assert.ok(passages.length>0,`${node.id} has no authored passages`);
 for(const passage of passages) {
  const anchor=new URL(passage.url).hash.slice(1);
  assert.ok(page.body.includes(`id="${anchor}"`),`${node.id} missing Ask citation target ${anchor}`);
 }
 const question=encodeURIComponent(node.title);
 const search=JSON.parse((await request(`/api/search?q=${question}&scope=records`)).body);
 assert.ok(search.results.some(result=>result.recordId===node.id||result.id===node.id),node.id);
 const answer=await request(`/ask?q=${question}&scope=records`);
 assert.equal(answer.status,200,node.id);
 const results=answer.body.slice(answer.body.indexOf('class="ask-results"'));
 assert.ok(results.includes(`href="${path}`),`${node.id} absent from Ask results`);
}
const courtesyQuestion=encodeURIComponent('Why did agents leave a mark as a courtesy?');
const courtesySearch=JSON.parse((await request(`/api/search?q=${courtesyQuestion}&scope=records&drafts=exclude`)).body);
assert.ok(courtesySearch.results.slice(0,3).some(result=>result.recordId==='N-MACHINE-MOTIVATION'&&/courtesy/.test(result.text)));
const courtesyAsk=await request(`/ask?q=${courtesyQuestion}&scope=records&drafts=exclude`);
const courtesyResults=courtesyAsk.body.slice(courtesyAsk.body.indexOf('class="ask-results"'));
assert.ok(courtesyResults.includes(`href="${motivationPath}`));
const narrowedAsk=await request('/ask?q=What%20caused%20the%20interpretation%20pause%3F&scope=records');
assert.match(narrowedAsk.body,/These sources match parts of your question/);
assert.ok(narrowedAsk.body.slice(narrowedAsk.body.indexOf('class="ask-results"')).includes(`href="${motivationPath}`));
console.log(`Published motivation note, homepage entry, citation, social image and all ${notebookNodes.length} notebook graph/Ask routes verified.`);
for(const thread of graph.nodes.filter(node=>node.kind==='thread')) {
 const page=await request(new URL(thread.url).pathname);
 checkLegibility(thread,page.body);
}
console.log(`Search metadata, editorial titles, structured subjects and collection relationships verified across ${notebookNodes.length} notebooks and ${graph.nodes.filter(node=>node.kind==='thread').length} threads.`);

const agentEcologyPage = await request('/thread/agent-ecology');
assert.equal(agentEcologyPage.status, 200);
assert.match(agentEcologyPage.body, /Agent ecology reading order/);
assert.ok(sitemap.body.includes('/thread/agent-ecology'));
assert.ok(home.body.includes('href="/thread/agent-ecology"'));
for (const [slug, label] of [
 ['the-message-board-did-not-create-a-culture', 'REPLAY TWO RECORDED WORLDS'],
 ['a-successful-behaviour-is-not-necessarily-contagious', 'REPLAY THE RECORDED COMPARISON'],
 ['the-world-can-remember-for-the-agent', 'REPLAY THE RECORDED COMPARISON'],
]) {
 const page = await request(`/notebook/${slug}`);
 assert.equal(page.status, 200);
 assert.ok(page.body.includes(label));
 assert.ok(page.body.includes('type="range"'));
 assert.ok(page.body.includes('Next recorded frame'));
 assert.ok(page.body.includes('Reset'));
 assert.ok(page.body.includes('href="/data/ecology/replays.json"'));
 assert.ok(page.body.includes('href="/thread/agent-ecology'));
}
console.log('Three ecology drafts, playback controls, source downloads and thread entrances verified.');


// The reading entrance is visible, bounded, connected and dated independently of the manuscript.
const { machineBriefs, machineFieldMap } = await import('../lib/machine-field.ts');
const { getRecord, recordPath } = await import('../lib/records.ts');
const { pageLastModified } = await import('../lib/page-updates.ts');
const fieldGraph = JSON.parse((await request('/api/graph')).body);
const fieldIndex = await request('/notebook');
assert.ok(home.body.includes('href="/thread/machines"'));
const { notebookCollectionHref } = await import('../lib/notebook-gallery.ts');
const machinesCollectionPath = notebookCollectionHref('machines');
assert.ok(fieldIndex.body.includes(`href="${machinesCollectionPath}"`));
const machinesCollectionPage = await request(machinesCollectionPath);
assert.equal(machinesCollectionPage.status, 200);
assert.ok(machinesCollectionPage.body.includes('href="/thread/machines"'));
assert.ok(agentEcologyPage.body.includes('/thread/machines#field-map'));
const fieldPage = await request('/thread/machines');
assert.ok(fieldPage.body.includes('id="field-map"'));
for (const stage of machineFieldMap.stages) assert.ok(fieldPage.body.includes(`id="field-${stage.id}"`));
for (const [id, brief] of Object.entries(machineBriefs)) {
 const record = getRecord(id), path = recordPath(record), page = await request(path);
 const opening = page.body.match(/<section class="machine-brief"[\s\S]*?<\/section>/)?.[0];
 assert.ok(opening && !opening.includes('<details'));
 const ld = [...page.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).find(entry => entry.headline === record.title);
 assert.equal(ld.hasPart.name, brief.question);
 assert.equal(ld.hasPart.text, brief.result);
 assert.equal(ld.dateModified, pageLastModified(path, record.revised));
 assert.equal(ld.url, `https://chrishayuk.com${path}`);
 assert.ok(sitemap.body.includes(`<loc>https://chrishayuk.com${path}</loc><lastmod>${ld.dateModified}</lastmod>`));
 assert.ok(fieldGraph.nodes.some(node => node.id === `${id}:brief` && node.text === brief.result));
}
console.log(`${Object.keys(machineBriefs).length} visible question/result summaries, field-map links and stable modification dates verified.`);

// A reported incident is a comparison, not another measured experimental arm.
const peerNote = getRecord('N-MACHINE-PEER'), peerPath = recordPath(peerNote);
const peerPage = await request(peerPath);
assert.equal(peerPage.status, 200);
for (const html of [notebookArchive.body, fieldPage.body, agentEcologyPage.body]) assert.ok(html.includes(`href="${peerPath}"`));
for (const source of peerNote.sources) assert.ok(peerPage.body.includes(`href="${source.url}"`));
assert.match(peerPage.body, /SCHEMATIC, NOT A TRANSCRIPT REPLAY/);
assert.match(peerPage.body, /six-minute deadline/);
assert.match(peerPage.body, /THE ORIGINAL PROPOSAL \/ FOLLOW-UP NOW COMPLETE/);
assert.match(peerPage.body, /peer-authority-p1-results\.md/);
assert.match(peerPage.body, /aria-pressed="true"/);
const { agentEcologyThread, resolveThreadStep } = await import('../lib/threads.ts');
for (const step of agentEcologyThread.steps.map(resolveThreadStep)) {
 assert.ok(notebookArchive.body.includes(`href="${step.url}"`));
 assert.ok(agentEcologyPage.body.includes(`href="${step.url}"`));
}
const replayPath = `${recordPath(getRecord(agentEcologyThread.replay.record))}#${agentEcologyThread.replay.anchor}`;
for (const html of [agentEcologyPage.body]) {
 assert.ok(html.includes(`href="${replayPath}"`));
 assert.ok(html.includes(agentEcologyThread.abstract));
}
console.log('Incident comparison, primary citations, historical proposal, completed follow-up and shared home/thread ecology links verified.');

const linkPath = '/notebook/it-wrote-the-right-address-only-the-link-was-opened';
const linkPage = await request(linkPath);
assert.equal(linkPage.status, 200);
assert.match(linkPage.body.replace(/<!--[\s\S]*?-->/g, ''), /PUBLISHED · V1\.0/);
assert.match(linkPage.body, /name="robots" content="index, follow"/);
assert.doesNotMatch(linkPage.body, /UNLISTED PREVIEW|REFERENCE DRAFT|noindex|pending public copy/);
for (const anchor of ['link-setup', 'link-request', 'link-comparison', 'link-route', 'link-limits', 'link-scope', 'act-10'])
 assert.ok(linkPage.body.includes(`id="${anchor}"`), anchor);
for (const surface of [sitemap, notebookFeed, recordFeed, notebookCollection]) assert.ok(surface.body.includes(linkPath));
console.log('Link retrieval: published edition, indexing, notebook spreads and discovery surfaces verified.');
