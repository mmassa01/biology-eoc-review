import {assessmentSummary} from './assessment.js?v=6';
import {questions, legacyQuestions} from './pea-content.js?v=3';

const current = globalThis.location;
const local = ['localhost','127.0.0.1'].includes(current?.hostname) && current?.port === '8869';
export const fieldGuideOrigin = local ? current.origin : 'https://biology-eoc-field-guide.merwanmassa.chatgpt.site';
export const inFieldGuide = current?.origin === fieldGuideOrigin && current?.pathname.startsWith('/labs/');

export function linkToLabPaths() {
  const link = document.querySelector('[data-lab-paths]');
  if (link) link.href = fieldGuideOrigin+'/#investigations';
}
const stages = ['start','teach','bench','write','checkpoint','check','complete'];
const stateKeys = {marsh:'cyto-lab/marsh-rescue/v1',pea:'cyto-lab/pea-pod-mystery/v1'};
const receiptKey = id => `cyto-lab/eoc-receipt/${id}`;

export function marshFirstAttempt(state) {
  const {attempts} = assessmentSummary(state);
  return attempts.find(attempt => attempt.form === 'A') ?? attempts[0];
}

export function peaFirstMiss(state) {
  const answers = state.reports?.A;
  const items = (state.updatedReports?.A ? questions : legacyQuestions).A;
  if (!Array.isArray(answers) || answers.length !== items.length) return undefined;
  return items.find((item,index) => item.key !== answers[index]) ?? null;
}

function project(id, state) {
  const checkpointReady = state.eocCheckpoint?.complete || state.eocCheckpoint?.confirmedPart === 'evidence';
  if (id === 'marsh') {
    if (state.moduleVersion !== 1 || !Array.isArray(state.events)) return null;
    const writing = state.writing?.submission;
    const readyToCheck = writing?.checks === writing?.total && writing?.mechanismChoice && writing?.paragraphMechanism;
    const stagesByPhase = {opening:'start',teaching:'teach',guided:'bench',design:'bench',citation:'write',
      writing:readyToCheck ? 'checkpoint' : 'write',eoc:checkpointReady ? 'check' : 'checkpoint',exit:'check',report:'check',recap:'check'};
    const stage = stagesByPhase[state.phase];
    if (!stage) return null;
    const first = marshFirstAttempt(state);
    const result = Number.isInteger(first?.score) && first.total > 0
      ? first.score === first.total ? 'first-correct' : 'revisit'
      : undefined;
    return {id,stage:first ? 'complete' : stage,result,updatedAt:0,resetAt:state.resetAt ?? 0};
  }
  const stage = ['start','teach','bench','write','check','check','check',checkpointReady ? 'check' : 'checkpoint'][state.stage];
  if (!stage) return null;
  const missed = peaFirstMiss(state);
  const result = missed === undefined ? undefined : missed ? 'revisit' : 'first-correct';
  return {id,stage:state.reports?.A ? 'complete' : stage,result,updatedAt:0,resetAt:state.resetAt ?? 0};
}

function read(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

function choose(saved, current) {
  if (!saved || stages.indexOf(saved.stage) < 0) return current;
  if (!current) return saved;
  if (saved.resetAt !== current.resetAt) return saved.resetAt > current.resetAt ? saved : current;
  const difference = stages.indexOf(saved.stage) - stages.indexOf(current.stage);
  if (difference !== 0) return difference > 0 ? saved : current;
  return saved.result || !current.result ? saved : current;
}

export function legacyProgress(id, state) {
  const saved = read(receiptKey(id));
  return choose(saved, project(id, state));
}

export function saveLegacyProgress(id, state) {
  const saved = read(receiptKey(id));
  const receipt = choose(saved, project(id, state));
  if (receipt && receipt !== saved && (receipt.stage !== 'start' || receipt.resetAt)) {
    localStorage.setItem(receiptKey(id), JSON.stringify({...receipt,updatedAt:Date.now()}));
  }
}

export function readLegacyProgress() {
  return Object.entries(stateKeys).flatMap(([id,key]) => {
    const state = read(key);
    const receipt = state ? legacyProgress(id,state) : read(receiptKey(id));
    if (!receipt || !stages.includes(receipt.stage) || (receipt.stage === 'start' && !receipt.resetAt)) return [];
    const {stage,result,updatedAt,resetAt} = receipt;
    return [{id,stage,updatedAt,resetAt,...(result === 'first-correct' || result === 'revisit' ? {result} : {})}];
  });
}
