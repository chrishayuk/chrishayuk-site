import { actAnchor } from "@/lib/record-knowledge";
import { Statement } from "@chrishayuk/hause/components/forms/Statement";
import { Observation } from "@chrishayuk/hause/components/forms/Observation";
import { Reveal } from "@chrishayuk/hause/components/Reveal";
import { Question } from "@chrishayuk/hause/components/forms/Question";
import { Claim } from "@chrishayuk/hause/components/forms/Claim";
import { Evidence } from "@chrishayuk/hause/components/forms/Evidence";
import { Refusal } from "@chrishayuk/hause/components/forms/Refusal";
import { Comparison } from "@chrishayuk/hause/components/forms/Comparison";
import { STATUSES, type Status as HauseStatus } from "@chrishayuk/hause/types";
import type { Act, Status } from "@/lib/types";
import { Media } from "./Media";
import { FilmPlayer } from "./FilmPlayer";
import { getVideo } from "@/lib/youtube";
import { Connection } from "@chrishayuk/hause/components/forms/Connection";
import { DemoConnection } from "./DemoConnection";
import { NotebookRefusal } from "./NotebookRefusal";
import { NotebookScreening } from "./NotebookScreening";
/** An observation in short paragraphs (text split on blank lines), with the same markup as hause's Observation. */
function Paragraphs({ label, text }: { label?: string; text: string }) {
  if (!text.includes("\n\n")) return <Observation label={label} text={text}/>;
  return <Reveal className="hause-grid py-12 sm:py-16">
    <div className="col-span-12 md:col-start-3 md:col-span-8">
      {label && <p className="voice-evidence text-xs tracking-[0.14em] uppercase mb-3 opacity-60">{label}</p>}
      {text.split(/\n\n+/).map((para, k) => <p key={k} className={`voice-system text-lg sm:text-xl leading-relaxed opacity-90${k ? " mt-4" : ""}`}>{para}</p>)}
    </div>
  </Reveal>;
}
const isHauseStatus = (s: Status): s is HauseStatus => (STATUSES as readonly string[]).includes(s);
export function Acts({ acts, anchored = false, offset = 0, priority = false, staticRefusals = false, frozen = false }: { acts: Act[]; anchored?: boolean; offset?: number; priority?: boolean; staticRefusals?: boolean; frozen?: boolean }) {
  return <div className="acts">{acts.map((act,i) => {
    const rendered = (() => { switch (act.kind) {
      case "statement": return <Statement key={i} text={act.text}/>;
      case "summary": return <section key={i} className="act-summary" data-hause-act="summary"><p className="record-voice">{act.label}</p><ol>{act.lines.map((line, n) => <li key={n}><span className="record-voice" aria-hidden="true">{String(n+1).padStart(2,"0")}</span><p>{line}</p></li>)}</ol>{act.detail ? <p className="act-summary-detail">{act.detail}</p> : null}</section>;
      case "connection": return act.demonstration && !frozen ? <DemoConnection key={i} text={act.text} links={act.links} demonstration={act.demonstration}/> : <Connection key={i} text={act.text} links={act.links}/>;
      case "observation": return <div key={i} className="sourced-observation"><Paragraphs label={act.label} text={act.text}/>{act.references?.length ? <p className="act-references record-voice">{act.references.map(ref => <a key={ref.url} href={ref.url}>{ref.label} ↗</a>)}</p> : null}</div>;
      case "question": case "claim": {
        if (!isHauseStatus(act.status)) return <section key={i} className="domain-act"><p className="record-voice">{act.status}</p><h2>{act.text}</h2><p>{act.detail}</p></section>;
        return act.kind === "question" ? <Question key={i} {...act} status={act.status}/> : <Claim key={i} {...act} status={act.status}/>;
      }
      case "evidence": return <section key={i}>{act.items.map((item,j) => isHauseStatus(item.status) ? <Evidence key={j} items={[{ ...item, status: item.status }]}/> : <div className="domain-act" key={j}><p className="record-voice">{item.status}</p><h3>{item.label}</h3><p>{item.detail}</p></div>)}</section>;
      case "refusal": return staticRefusals ? <NotebookRefusal key={i} {...act}/> : <Refusal key={i} {...act}/>;
      case "comparison": return <div className="comparison-wrap" key={i}><Comparison kicker="ONE OBJECT · TWO INTERPRETATIONS" {...act} panels={staticRefusals ? { left: <ul className="notebook-reading-list">{act.left.properties.map(text => <li key={text}><p>{text}</p></li>)}</ul>, right: <ul className="notebook-reading-list">{act.right.properties.map(text => <li key={text}><p>{text}</p></li>)}</ul> } : undefined}/></div>;
      case "film": {
        if (frozen) return "youtubeId" in act ? <p><a href={`https://www.youtube.com/watch?v=${act.youtubeId}&t=${act.start}`}>{act.caption} ↗</a></p> : <p className="record-voice">RECORDED MEDIA REFERENCE / {act.media}</p>;
        if ("media" in act) return <Media key={i} id={act.media} caption priority={priority}/>;
        const video = getVideo(act.youtubeId);
        return video ? <NotebookScreening key={i} caption={act.caption} timestamp={`${Math.floor(act.start/60)}:${String(act.start%60).padStart(2,"0")}`} source={{href: `/film/youtube/${act.youtubeId}?t=${act.start}`, label: 'Film & source record'}}><FilmPlayer video={video} start={act.start} priority={priority}/></NotebookScreening> : null;
      }
      case "photograph": return frozen ? <p className="record-voice">RECORDED MEDIA REFERENCE / {act.media}</p> : <Media key={i} id={act.media} caption priority={priority}/>;
      default: { const never: never = act; throw new Error(`Unknown semantic act: ${JSON.stringify(never)}`); }
    } })();
    return anchored ? <section key={i} id={actAnchor(i + offset)} className="act-anchor">{rendered}</section> : rendered;
  })}</div>;
}
