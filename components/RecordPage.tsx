import { notebookCollectionHref } from '@/lib/notebook-gallery';
import { notebookAppearance } from '@/lib/notebook-appearance';
import { NotebookEdition, NotebookSupport } from "@chrishayuk/hause/components/NotebookEdition";
import { NotebookReturn } from "./NotebookReturn";
import { RecoveryNotebook } from "./RecoveryNotebook";
import { WorldRemembersNotebook } from "./WorldRemembersNotebook";
import { EcologySeriesUpdate } from "./EcologySeriesUpdate";
import { FieldNotes } from "@chrishayuk/hause/components/FieldNotes";
import { InheritanceNotebook } from "./InheritanceNotebook";
import { MachinePeerNotebook } from "./MachinePeerNotebook";
import { MachineBrief } from "./MachineField";
import { machineBriefs } from "@/lib/machine-field";
import { pageLastModified } from "@/lib/page-updates";
import { EcologyNotebook } from "./EcologyNotebook";
import { ecologyIds } from "@/lib/ecology-records";
import { MachineMotivationNotebook } from "./MachineMotivationNotebook";
import { Cell80BoundNotebook } from "./Cell80BoundNotebook";
import { cell80Journey } from "@/lib/cell80-journey";
import { MachineTaskNotebook } from "./MachineTaskNotebook";
import { MachineSelfReadNotebook } from "./MachineSelfReadNotebook";
import { MachinePermissionNotebook } from "./MachinePermissionNotebook";
import { MachineVisitNotebook } from "./MachineVisitNotebook";
import { Cell80FurtherNotebook } from "./Cell80FurtherNotebook";
import { cell80FurtherPart } from "@/lib/cell80-further-records";
import { Cell80Notebook } from "./Cell80Notebook";
import { cell80Part } from "@/lib/cell80";
import {NotebookShare} from "./NotebookShare";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import Link from "next/link";
import { ThreadNavigation } from "./ThreadNavigation";
import { Citation } from "@chrishayuk/hause/components/forms/Citation";
import { Provenance } from "@chrishayuk/hause/components/forms/Provenance";
import { citationLd } from "@chrishayuk/hause/seo";
import { legibilityLd } from "@chrishayuk/hause/legibility";
import { legibilityFor } from "@/lib/legibility";
import { threads } from "@/lib/threads";
import { Acts } from "./Acts";
import { AuthorityNotebook } from "./AuthorityNotebook";
import { AddressBuildNotebook } from "./AddressBuildNotebook";
import { AddressDepth } from "./AddressBuildStudies";
import { MapNotebook } from "./MapNotebook";
import { AgentAttributionHero, AgentAttributionNotebook } from "./AgentAttributionNotebook";
import { ExhibitionNotebook } from "./ExhibitionNotebook";
import { StateNotebook } from "./StateNotebook";
import { AddressNotebook } from "./AddressNotebook";
import { DefaultNotebook } from "./NotebookEntry";
import { MouseNotebook } from "./MouseNotebook";
import { BohmNotebook } from "./BohmNotebook";
import { CplNotebook } from "./CplNotebook";
import { JossNotebook } from "./JossNotebook";
import { LzNotebook } from "./LzNotebook";
import { RhindNotebook } from "./RhindNotebook";
import { GeorgeNotebook } from "./GeorgeNotebook";
import { AlgolNotebook } from "./AlgolNotebook";
import { AtlasNotebook } from "./AtlasNotebook";
import { AbsysNotebook } from "./AbsysNotebook";
import { QSystemsNotebook } from "./QSystemsNotebook";
import { QSystemsPossibilitiesNotebook } from "./QSystemsPossibilitiesNotebook";
import { QSystemsNextTokenNotebook } from "./QSystemsNextTokenNotebook";
import { QLmNotebook } from "./QLmNotebook";
import { QLmScaleNotebook } from "./QLmScaleNotebook";
import { QLmTransplantNotebook } from "./QLmTransplantNotebook";
import { AttentionNotebook } from "./AttentionNotebook";
import { RepresentationNotebook } from "./RepresentationNotebook";
import { BabbageNotebook } from "./BabbageNotebook";
import { BabbageControlNotebook } from "./BabbageControlNotebook";
import { BabbageNoteGNotebook } from "./BabbageNoteGNotebook";
import { BabbageSeriesFNotebook } from "./BabbageSeriesFNotebook";
import { BabbageMillNotebook } from "./BabbageMillNotebook";
import { BabbageArithmeticNotebook } from "./BabbageArithmeticNotebook";
import { BabbageDrumsNotebook } from "./BabbageDrumsNotebook";
import { BabbageEngineNotebook } from "./BabbageEngineNotebook";
import { NineChaptersNotebook } from "./NineChaptersNotebook";
import { NineChapters124Notebook } from "./NineChapters124Notebook";
import { TpkNotebook } from "./TpkNotebook";
import { IplvNotebook } from "./IplvNotebook";
import { AceNotebook } from "./AceNotebook";
import { BasicNotebook } from "./BasicNotebook";
import { ShortNotebook } from "./ShortNotebook";
import { Reference } from "./Reference";
import { Follow } from "./Follow";
import { citationRecord, referenceFormats } from "@/lib/citations";
import { firstCapture } from "@/lib/archive";
import { getRecord, recordPath, sectionFor, SITE, records, isListed } from "@/lib/records";
import type { PublicationRecord } from "@/lib/types";
import type { EvidenceReference } from "@/vendor/hause/provenance";
import { MachineCapabilityNotebook } from "./MachineCapabilityNotebook";
import { MachineLinkNotebook } from "./MachineLinkNotebook";
import { MachineDiscoveryNotebook } from "./MachineDiscoveryNotebook";
import { MachineRecognitionNotebook } from "./MachineRecognitionNotebook";
import { PublicationHistory } from "./PublicationHistory";
import { provenanceFor, publicationHistory } from "@/lib/provenance";
export function RecordPage({ record, canonicalPath, frozen = false }: { record: PublicationRecord; canonicalPath?: string; frozen?: boolean }) {
 const codexEdition = !frozen && record.kind === "notebook";
 const PublicationRoot = codexEdition ? NotebookEdition : "main";
 const brief = !frozen && machineBriefs[record.id];
 const modified = frozen ? record.revised : pageLastModified(recordPath(record), record.revised);
 const provenance = provenanceFor(record.id, record.version);
 const evidenceSources: EvidenceReference[] = provenance?.sources || record.sources;
 const history = publicationHistory(record.id);
 const versionEntry = history?.versions.find(entry => entry.version === record.version);
 const journeyPart = cell80Journey.findIndex(step => step.id === record.id) + 1;
 const ecologyPart = cell80Part(record.id);
 const furtherPart = cell80FurtherPart(record.id);
 const addressEdition = !frozen && record.id === "N-ADDRESS-BUILD";
 const agentEdition = !frozen && record.id === "N-ATTRIBUTION";
 const visualEdition = record.kind === "notebook";
 const notebookEdition = visualEdition && !frozen;
 const citation = citationRecord(record); const capture = firstCapture(`${SITE}${recordPath(record)}`); const related = [...record.related.map(getRecord).filter((r): r is PublicationRecord => r !== undefined && isListed(r)), ...records.filter(r => r.youtubeId && r.related.includes(record.id)).slice(0,4)];
 const opening = !frozen && (addressEdition || record.kind === "notebook" && (record.body[0]?.kind === "film" || record.body[0]?.kind === "photograph"));
 const demonstration = record.body.find(act => act.kind === "connection" && act.demonstration);
 const demoLink = demonstration?.kind === "connection" ? demonstration.links[0] : undefined;
 const legibility = frozen ? undefined : legibilityFor(record.id);
 const memberships = threads.filter(thread => thread.steps.some(step => step.id === record.id));
 const url = `${SITE}${canonicalPath || recordPath(record)}`;
 const structured = {
  ...(citation ? citationLd(citation) : { "@context": "https://schema.org", "@type": record.kind === "notebook" ? "Article" : "CreativeWork", name: record.title, abstract: record.abstract, author: record.authors.map(name => ({ "@type": "Person", name })), creativeWorkStatus: "Draft", dateCreated: record.created, version: record.version }),
  "@id": url, url, mainEntityOfPage: url, headline: record.title, abstract: record.abstract,
  ...(frozen && versionEntry ? { isBasedOn: versionEntry.previous, identifier: { "@type": "PropertyValue", propertyID: "sha256", value: versionEntry.hash } } : {}),
  ...(legibility ? legibilityLd({ ...legibility, title: record.title, abstract: record.abstract }) : {}),
  ...(modified ? { dateModified: modified } : {}),
  ...(brief ? { hasPart: { "@type": "WebPageElement", "@id": `${url}#in-brief`, name: brief.question, text: brief.result } } : {}),
  ...(evidenceSources.some(source => source.url) ? { citation: evidenceSources.filter(source => source.url).map(source => ({ "@type": "CreativeWork", name: source.title, url: source.url, ...(source.preserved ? { archivedAt: `${SITE}${source.preserved.url}`, identifier: { "@type": "PropertyValue", propertyID: "sha256", value: source.preserved.sha256 } } : {}) })) } : {}),
  isPartOf: [{ "@type": "CollectionPage", "@id": `${SITE}/${sectionFor(record)}`, url: `${SITE}/${sectionFor(record)}`, name: `Chris Hay — ${sectionFor(record)}` }, ...memberships.map(thread => ({ "@type": "CollectionPage", "@id": `${SITE}${thread.path}`, url: `${SITE}${thread.path}`, name: thread.title }))],
 };
 const recordBar = <div className="record-bar record-voice"><span>{record.id}</span><span>{record.status || record.collection}</span><span>RECORDED {record.created}</span>{brief && modified && <span>PAGE UPDATED <time dateTime={modified}>{modified}</time></span>}<span>{record.publication.toUpperCase()} · V{record.version}</span><span className="record-verbs"><a href="#cite">{citation ? "CITE" : "REFERENCE DRAFT"} ↓</a>{capture && <a href={capture.url} rel="nofollow" title={`Independently archived ${capture.date} by the Internet Archive`}>ARCHIVE ↗</a>}<a href="#follow">FOLLOW ↓</a></span></div>;
 const apparatus = <div className="record-apparatus">{notebookEdition && <div className="notebook-afterword">{brief && <MachineBrief id={record.id}/>}<FieldNotes label="About this note" detail="RECORD +"><p className="record-summary">{record.abstract}</p>{recordBar}</FieldNotes>{journeyPart > 0 && <nav className="cell80-series-marker record-voice" aria-label="Cell80 sequence"><Link href="/thread/cell80">CELL80 / THE EXPERIMENTS ↗</Link><span aria-current="page">NOTE 0{journeyPart} OF 06</span></nav>}</div>}<ThreadNavigation id={record.id}/><PublicationHistory id={record.id} version={record.version}/><section className="sources"><h2>SOURCES & PROVENANCE</h2><ul>{evidenceSources.map((s,i) => <li key={i} id={`source-${i+1}`}>{s.url ? <a href={s.url}>{s.title} ↗</a> : <span>{s.title}</span>}{s.note && <p>{s.note}</p>}{s.preserved && <p className="record-voice"><a href={s.preserved.url}>PRESERVED COPY ↗</a> · CAPTURED {s.preserved.date}</p>}</li>)}</ul><p className="record-voice">AUTHOR / {record.authors.join(", ")} · VERSION / {record.version}</p></section>{related.length>0 && <section className="related-records"><h2>FOLLOW THE RECORD</h2>{related.map(r => <Link key={r.id} href={recordPath(r)}>{r.title}<span>↗</span></Link>)}</section>}{citation ? <><Provenance record={citation} citeHref="#cite"/><Citation record={citation}/></> : <Reference formats={referenceFormats(record)} draft id={record.id}/>}{record.kind==="notebook" && isListed(record) && <NotebookShare record={record}/>}{notebookEdition && <nav className="notebook-return-end" aria-label="Return to notebook after reading"><NotebookReturn href={notebookCollectionHref(notebookAppearance(record.id)["data-notebook-palette"])}/></nav>}<Follow/></div>;
 // A notebook page has no record header, so its preview notice stands at the top of the page.
 const unlistedNotice = record.visibility === "unlisted" ? <aside className="unlisted-banner unlisted-banner-notebook" role="note"><p className="record-voice">UNLISTED PREVIEW · NOT PUBLISHED</p><p>This working note has a URL so it can be reviewed in place. It is linked from no index, excluded from the catalogue, the knowledge graph, Ask, the feeds and the sitemap, and marked noindex for search engines. Nothing here is published, and its claims are not established.</p></aside> : null;
 return <PublicationRoot {...(notebookEdition ? notebookAppearance(record.id) : {})} id="main" data-notebook-page={notebookEdition ? recordPath(record) : undefined} className={`publication-main${notebookEdition ? " notebook-reading-page" : ""}${journeyPart ? " cell80-record" : ""}${opening || agentEdition ? " notebook-record" : ""}${visualEdition ? " visual-notebook-record" : ""}${record.id === "N-AUTHORITY" ? " authority-record" : ""}${addressEdition ? " address-build-record" : ""}${agentEdition ? " agent-attribution-record" : ""}${[...ecologyIds, "N-MACHINE-LINK", "N-MACHINE-RECOGNITION", "N-MACHINE-PEER", "N-MACHINE-DISCOVERY", "N-MACHINE-CAPABILITY", "N-MACHINE-MOTIVATION", "N-MACHINE-TASK", "N-MACHINE-VISIT", "N-MACHINE-PERMISSION", "N-MACHINE-SELF-READ"].includes(record.id) ? " machine-visit-record" : ""}`}><JsonLd data={structured}/>{notebookEdition && <nav className="notebook-return-bar" aria-label="Return to notebook"><NotebookReturn href={notebookCollectionHref(notebookAppearance(record.id)["data-notebook-palette"])}/></nav>}{codexEdition ? unlistedNotice : agentEdition ? <AgentAttributionHero record={record} citation={Boolean(citation)} captureUrl={capture?.url}/> : <header className="record-header"><nav className="breadcrumbs record-voice" aria-label="Breadcrumb"><Link href="/">CHRIS HAY</Link><span>/</span><Link href={record.kind === "work" ? "/systems" : `/${sectionFor(record)}`}>{record.kind === "work" ? "SYSTEMS" : sectionFor(record).toUpperCase()}</Link>{!brief && !notebookEdition && <span>/ {record.id}</span>}{notebookEdition && <span className="notebook-state">/ {record.publication === "published" ? "PUBLISHED" : "WORKING NOTE"}</span>}</nav><div className={opening ? "notebook-opening" : undefined}><div><h1 id={addressEdition ? "act-1" : undefined} className={notebookEdition ? "notebook-journey-title" : undefined} style={notebookEdition ? {viewTransitionName: `notebook-${record.id.toLowerCase()}`} : undefined}>{record.title}</h1><p className="dek">{record.dek}</p>{opening && <div className="notebook-entrances"><a className="text-link notebook-read" href="#thread">FOLLOW THE QUESTION ↓</a>{demoLink && <a className="text-link notebook-demo-link" href={demoLink.href}>TRY THE INTERACTIVE STUDY ↗</a>}</div>}</div>{opening && <div className="notebook-opening-media">{addressEdition ? <AddressDepth/> : <Acts acts={[record.body[0]]} anchored priority/>}</div>}</div>{record.kind === "work" && <p className="work-endorsement record-voice">A SYSTEM BY <Link href="/about#the-house">CHRIS HAY ↗</Link></p>}{record.visibility === "unlisted" && <aside className="unlisted-banner" role="note"><p className="record-voice">UNLISTED PREVIEW · NOT PUBLISHED</p>{record.id === "N-MACHINE-MOTIVATION" ? <p>A working notebook edition for review.</p> : <p>This record has a working URL so it can be reviewed in place. It is linked from no index, excluded from the catalogue, the knowledge graph, Ask, the feeds and the sitemap, and marked noindex for search engines. Nothing here is published, and its research claims are not established.</p>}</aside>}{!notebookEdition && (visualEdition ? <details className="notebook-synopsis"><summary className="record-voice">ABOUT THIS NOTE +</summary><p className="record-summary">{record.abstract}</p></details> : <p className="record-summary">{record.abstract}</p>)}{!notebookEdition && recordBar}</header>}
 {notebookEdition && !codexEdition && <div className="notebook-byline"><span>By {record.authors.join(", ")}</span><span>Recorded <time dateTime={record.created}>{record.created}</time></span><span>{record.publication === "published" ? "Published" : "Working note"}</span></div>}
 {record.kind === "film" && <section className="film-record-entry"><span className="record-voice">IBM / MIXTURE OF EXPERTS / EPISODE {record.episode}</span><h2>Enter the conversation.</h2><p>The complete episode and transcript are available from IBM. Follow the original production below.</p><a className="text-link" href={record.originalUrl}>WATCH THE ORIGINAL AT IBM ↗</a></section>}
 {frozen && <aside className="sources" role="note"><p className="record-voice">PRESERVED MANUSCRIPT · V{record.version}</p><p>This view preserves the recorded text. The interactive presentation and external websites are not archived here.</p><a href={history?.url || recordPath(record)}>READ THE CURRENT EDITION ↗</a></aside>}
 {!frozen && <EcologySeriesUpdate id={record.id}/>}
 <div className="record-body" id="thread">{frozen ? <Acts acts={record.body} anchored staticRefusals frozen/> : record.id === "N-ECOLOGY-RECOVERY" ? <RecoveryNotebook/> : record.id === "N-ECOLOGY-WORLD-REMEMBERS" ? <WorldRemembersNotebook/> : record.id === "N-MACHINE-PEER" ? <MachinePeerNotebook record={record}/> : record.id === "N-ECOLOGY-INHERITANCE" ? <InheritanceNotebook record={record}/> : ecologyIds.includes(record.id) ? <EcologyNotebook record={record}/> : record.id === "N-MACHINE-RECOGNITION" ? <MachineRecognitionNotebook record={record}/> : record.id === "N-MACHINE-LINK" ? <MachineLinkNotebook record={record}/> : record.id === "N-MACHINE-DISCOVERY" ? <MachineDiscoveryNotebook record={record}/> : record.id === "N-MACHINE-CAPABILITY" ? <MachineCapabilityNotebook record={record}/> : record.id === "N-MACHINE-MOTIVATION" ? <MachineMotivationNotebook record={record}/> : record.id === "N-MACHINE-TASK" ? <MachineTaskNotebook record={record}/> : record.id === "N-MACHINE-SELF-READ" ? <MachineSelfReadNotebook record={record}/> : record.id === "N-MACHINE-PERMISSION" ? <MachinePermissionNotebook record={record}/> : record.id === "N-MACHINE-VISIT" ? <MachineVisitNotebook record={record}/> : record.id === "N-CELL80-BOUND" ? <Cell80BoundNotebook record={record}/> : furtherPart ? <Cell80FurtherNotebook record={record}/> : ecologyPart ? <Cell80Notebook record={record}/> : agentEdition ? <AgentAttributionNotebook acts={record.body}/> : addressEdition ? <AddressBuildNotebook/> : record.id === "N-EXHIBITION" ? <ExhibitionNotebook acts={record.body}/> : record.id === "N-AUTHORITY" ? <AuthorityNotebook acts={record.body}/> : record.id === "N-MAP" ? <MapNotebook acts={record.body}/> : record.id === "N-STATE" ? <StateNotebook acts={record.body}/> : record.id === "N-ADDRESS" ? <AddressNotebook acts={record.body}/> : ["N-CONTEXT", "N-OPERATOR"].includes(record.id) ? <ShortNotebook id={record.id} acts={record.body}/> : record.id === "N-MOUSE" ? <MouseNotebook record={record}/> : record.id === "N-BOHM" ? <BohmNotebook record={record}/> : record.id === "N-CPL" ? <CplNotebook record={record}/> : record.id === "N-JOSS" ? <JossNotebook record={record}/> : record.id === "N-LANING-ZIERLER" ? <LzNotebook record={record}/> : record.id === "N-TURING-ACE" ? <AceNotebook record={record}/> : record.id === "N-IPLV" ? <IplvNotebook record={record}/> : record.id === "N-RHIND-PAPYRUS" ? <RhindNotebook record={record}/> : record.id === "N-NINE-CHAPTERS" ? <NineChaptersNotebook record={record}/> : record.id === "N-NINE-CHAPTERS-124" ? <NineChapters124Notebook record={record}/> : record.id === "N-TPK" ? <TpkNotebook record={record}/> : record.id === "N-ALGOL-60" ? <AlgolNotebook record={record}/> : record.id === "N-ATLAS-AUTOCODE" ? <AtlasNotebook record={record}/> : record.id === "N-ABSYS" ? <AbsysNotebook record={record}/> : record.id === "N-Q-SYSTEMS" ? <QSystemsNotebook record={record}/> : record.id === "N-Q-SYSTEMS-POSSIBILITIES" ? <QSystemsPossibilitiesNotebook record={record}/> : record.id === "N-Q-SYSTEMS-NEXT-TOKEN" ? <QSystemsNextTokenNotebook record={record}/> : record.id === "N-Q-LM" ? <QLmNotebook record={record}/> : record.id === "N-Q-LM-SCALE" ? <QLmScaleNotebook record={record}/> : record.id === "N-Q-LM-TRANSPLANT" ? <QLmTransplantNotebook record={record}/> : record.id === "N-ATTENTION" ? <AttentionNotebook record={record}/> : record.id === "N-REPRESENTATION" ? <RepresentationNotebook record={record}/> : record.id === "N-BABBAGE" ? <BabbageNotebook record={record}/> : record.id === "N-BABBAGE-CONTROL" ? <BabbageControlNotebook record={record}/> : record.id === "N-BABBAGE-NOTE-G" ? <BabbageNoteGNotebook record={record}/> : record.id === "N-BABBAGE-SERIES-F" ? <BabbageSeriesFNotebook record={record}/> : record.id === "N-BABBAGE-MILL" ? <BabbageMillNotebook record={record}/> : record.id === "N-BABBAGE-ARITHMETIC" ? <BabbageArithmeticNotebook record={record}/> : record.id === "N-BABBAGE-DRUMS" ? <BabbageDrumsNotebook record={record}/> : record.id === "N-BABBAGE-ENGINE" ? <BabbageEngineNotebook record={record}/> : record.id === "N-GEORGE" ? <GeorgeNotebook record={record}/> : record.id === "N-BASIC" ? <BasicNotebook record={record}/> : codexEdition ? <DefaultNotebook record={record}/> : <Acts acts={opening ? record.body.slice(1) : record.body} anchored offset={opening ? 1 : 0}/> }{record.slug === "mcp-cli" && <section className="sources" id="chuk"><h2>CHUK / TOOL INFRASTRUCTURE</h2><p>The related projects remain available through <a href="https://github.com/chrishayuk">Chris’s software archive ↗</a>.</p></section>}</div>
 {codexEdition ? <div className="codex-record-apparatus"><NotebookSupport label="Sources, citation & publication record">{apparatus}</NotebookSupport></div> : apparatus}</PublicationRoot>;
}
