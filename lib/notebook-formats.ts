import { notebookFormats, type NotebookFormat } from '../vendor/hause/notebook-formats.ts';
export { notebookFormats };

/** Dominant reading activity, independent of collection and publication status.
 * These are editorial choices, not inferred scientific results. */
const formats: Record<string, NotebookFormat> = {
 'N-EXHIBITION': 'lookbook',
 'N-MACHINE-PEER': 'thematic', 'N-ATTRIBUTION': 'thematic', 'N-MOUSE': 'thematic', 'N-BOHM': 'thematic', 'N-CPL': 'thematic', 'N-JOSS': 'thematic', 'N-LANING-ZIERLER': 'thematic', 'N-TURING-ACE': 'thematic', 'N-IPLV': 'thematic', 'N-RHIND-PAPYRUS': 'thematic', 'N-NINE-CHAPTERS': 'thematic', 'N-NINE-CHAPTERS-124': 'thematic', 'N-TPK': 'thematic', 'N-GEORGE': 'thematic', 'N-ALGOL-60': 'thematic', 'N-ATLAS-AUTOCODE': 'thematic', 'N-BABBAGE': 'thematic', 'N-BABBAGE-CONTROL': 'thematic', 'N-BABBAGE-NOTE-G': 'thematic', 'N-BABBAGE-SERIES-F': 'thematic', 'N-BABBAGE-MILL': 'thematic', 'N-BABBAGE-ARITHMETIC': 'thematic', 'N-BABBAGE-201': 'thematic', 'N-BABBAGE-DRUMS': 'thematic', 'N-BABBAGE-ENGINE': 'thematic', 'N-ABSYS': 'thematic', 'N-Q-SYSTEMS': 'thematic', 'N-Q-SYSTEMS-POSSIBILITIES': 'thematic', 'N-Q-SYSTEMS-NEXT-TOKEN': 'thematic', 'N-Q-LM': 'thematic', 'N-Q-LM-SCALE': 'thematic', 'N-Q-LM-TRANSPLANT': 'thematic', 'N-ATTENTION-RECONSTRUCTION': 'thematic', 'N-BASIC': 'thematic',
 'N-MAP': 'thematic', 'N-STATE': 'thematic', 'N-ADDRESS': 'thematic',
 'N-CONTEXT': 'experimental', 'N-OPERATOR': 'experimental',
 'N-ECOLOGY-RECOVERY': 'lab', 'N-ECOLOGY-WORLD-REMEMBERS': 'lab',
 'N-ECOLOGY-INHERITANCE': 'lab', 'N-ECOLOGY-BOARD': 'lab',
 'N-ECOLOGY-TRANSMISSION': 'lab', 'N-ECOLOGY-MEMORY': 'lab',
 'N-MACHINE-LINK': 'lab', 'N-MACHINE-RECOGNITION': 'lab', 'N-MACHINE-DISCOVERY': 'lab',
 'N-MACHINE-CAPABILITY': 'lab', 'N-MACHINE-MOTIVATION': 'lab',
 'N-MACHINE-TASK': 'lab', 'N-MACHINE-SELF-READ': 'lab',
 'N-MACHINE-PERMISSION': 'lab', 'N-MACHINE-VISIT': 'lab',
 'N-CELL80-01': 'lab', 'N-CELL80-02': 'lab', 'N-CELL80-03': 'lab',
 'N-CELL80-BOUND': 'lab', 'N-CELL80-BARRIER': 'lab', 'N-CELL80-HISTORY': 'lab',
 'N-ADDRESS-BUILD': 'lab', 'N-AUTHORITY': 'lab',
};
export function notebookFormat(id: string): NotebookFormat { return formats[id] || 'thematic'; }
