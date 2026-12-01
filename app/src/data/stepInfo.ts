/**
 * 만드는 법 한 단계의 글에서 「무슨 동작인지 · 얼마나 · 어떤 불인지」를 읽어 낸다.
 * 글에 적힌 것만 뽑는다 — 새 정보를 지어내지 않는다. 틀리게 읽히는 단계는 데이터의 action 으로 직접 적는다.
 */
import type { RecipeStep } from './types'

export type StepAction =
  | 'cut' | 'mince' | 'peel' | 'prep' | 'wash' | 'drain' | 'soak' | 'squeeze' | 'rest' | 'set'
  | 'marinate' | 'salt' | 'mix' | 'stir' | 'sauce' | 'knead' | 'shape' | 'stuff' | 'wrap'
  | 'toss' | 'coat' | 'add' | 'season'
  | 'stirfry' | 'boil' | 'parboil' | 'blanch' | 'simmer' | 'reduce' | 'melt' | 'steam' | 'pancook' | 'rice'
  | 'panfry' | 'grill' | 'bake' | 'deepfry' | 'blend' | 'mash' | 'plate' | 'serve'

/** 글의 낱말로 바로 읽는 중심 동작 (그 밖의 동작은 actionOf 가 앞뒤 말을 보고 고른다) */
type Main = Exclude<StepAction, 'add' | 'serve' | 'plate' | 'bake' | 'pancook' | 'sauce' | 'drain' | 'soak' | 'squeeze' | 'rest'>

/** 그 단계의 중심 동작이 되는 말 */
const MAIN: Record<Main, string[]> = {
  cut: ['썰', '썬다', '등분', '찢', '자르', '자른', '잘라', '저며', '저민', '칼집', '도려', '뜯'],
  mince: ['다져', '다지', '다진다'],
  peel: ['벗기', '벗겨', '벗긴', '까요', '까고', '깐다', '깎'],
  prep: [
    '짜요', '짜고', '짠다', '불리', '불려', '불린다', '담가', '담갔', '담근',
    '빼요', '빼고', '뺀다', '펴요',
    '쌓', '모아', '숙성', '발효', '보관', '밭쳐', '밭친', '밭치',
  ],
  wash: ['씻', '헹', '해감'],
  set: ['굳혀', '굳힌', '굳히'],
  marinate: ['밑간', '재워', '재우', '재운'],
  salt: ['절이', '절여', '절인'],
  // 「섞은 양념장을 곁들여요」의 「섞은」은 지난 일이라 중심 동작이 아니다
  mix: ['섞어', '섞고', '섞는', '섞은 뒤', '비벼', '비빈', '풀어', '푼다'],
  stir: ['저어', '저으며', '젓는', '젓다'],
  knead: ['반죽한', '반죽해', '반죽하', '반죽을 만', '치대', '치댄'],
  shape: ['빚', '뭉쳐', '뭉친', '둥글게 만', '동그랗게 만', '모양을 만', '모양으로 만', '모양을 잡'],
  stuff: ['채워', '채운', '채우고', '소를 넣', '속을 넣'],
  wrap: ['말아', '만다.', '싸서', '싼다', '감싸', '돌돌'],
  toss: ['무쳐', '무치', '무친', '버무'],
  coat: ['묻혀', '묻힌', '옷을 입', '눌러 입혀', '입힌다'],
  season: ['간을', '간한다', '간하여', '간해'],
  stirfry: ['볶'],
  boil: ['끓', '걷어', '우려', '우린'],
  parboil: ['삶'],
  blanch: ['데쳐', '데치', '데친'],
  simmer: ['조려', '조린'],
  reduce: ['졸여', '졸이', '졸인', '졸면', '졸아', '졸으면', '졸인다'],
  melt: ['녹여', '녹인'],
  steam: ['쪄', '찌고', '찐다', '찜을 한', '익혀', '익히', '익힌'],
  rice: ['밥을 짓', '밥을 지', '지어', '짓고', '짓는', '취사', '뜸'],
  panfry: ['부쳐', '부치', '부친', '지져', '지진'],
  grill: ['구워', '굽', '구운 뒤'],
  deepfry: ['튀겨', '튀기', '튀긴'],
  blend: ['갈아요', '갈고', '간다.', '갈아', '곱게 간'],
  mash: ['으깨', '으깬'],
}

/** 불을 쓰는 동작 */
const HEAT = Object.fromEntries(
  (['stirfry', 'boil', 'parboil', 'simmer', 'reduce', 'steam', 'panfry', 'grill', 'deepfry'] as const).map((key) => [key, MAIN[key]]),
) as Record<StepAction, string[]>

/** 넣기 · 담기 — 다른 중심 동작이 없을 때만 그 단계의 동작이 된다 (「~한 뒤 통깨를 뿌려요」) */
const MINOR: Record<'add' | 'serve' | 'plate' | 'prep', string[]> = {
  add: ['넣', '얹', '올려', '올리', '올린', '깔고', '부어', '붓'],
  plate: ['담아', '담고', '담는', '곁들', '제공'],
  serve: ['뿌려', '뿌린다', '뿌리고', '끼얹', '마무리', '완성'],
  // 「채 썰어 준비한다 · 데쳐 껍질을 제거한다 · 구워 한 김 식힌다」의 끝말은 다른 동작이 없을 때만 본다
  prep: ['둬요', '둔다', '건져', '건진', '닦아', '닦는', '준비', '제거', '손질', '떼어', '식혀', '식히', '식힌'],
}

/** 「양념장을 만든다 · 소스 재료를 섞는다」 — 양념을 만드는 단계 */
const SAUCE = /(양념장?|소스|드레싱|밑간|조림장|단촛물|초간장)( 재료)?[을를은는]? ?(모두 |한데 |고루 |잘 |미리 )?(만들|만든|섞|준비)/

function lastMatch<K extends string>(text: string, groups: Record<K, string[]>): K | null {
  let best: { at: number; key: K } | null = null
  for (const key of Object.keys(groups) as K[]) {
    for (const word of groups[key]) {
      const at = text.lastIndexOf(word)
      if (at >= 0 && (!best || at > best.at)) best = { at, key }
    }
  }
  return best ? best.key : null
}

/**
 * 이미 해 둔 일을 꾸미는 말 — 「튀긴 수삼을 넣어」의 「튀긴」은 이 단계의 동작이 아니다.
 * 뒤에 「뒤 · 후 · 다음」이 오면(「튀긴 뒤」) 이 단계에서 하는 일이라 남긴다.
 */
const DONE =
  /(?<![가-힣])(튀긴|튀겨 ?낸|튀겨 ?둔|삶은|삶아 ?둔|데친|데쳐 ?둔|볶은|볶아 ?둔|구운|다진|썬|썰어 ?둔|썰어 ?놓은|불린|절인|으깬|익힌|찐|조린|졸인|녹인|부친|지진|무친|저민|벗긴|깐|씻은|재운|재워 ?둔|끓인|우린|끓는|달군|달궈진|갈아 ?둔|간|섞은|섞어 ?둔|만들어 ?둔|식힌|건진|짠|말린|손질한|준비한) (?!뒤|후|다음|채 |것)/g

/** 그 단계에서 지금 하는 일만 남긴 글 */
// 「물을 갈아 주며」는 믹서에 가는 일이 아니다
const doing = (text: string) => text.replace(DONE, '').replace(/보관 ?용기|밀폐 ?용기/g, '용기').replace(/물을? 갈아/g, '물을 바꿔')

/** 문장에서 가장 뒤에 나오는 중심 동작. 없으면 마무리 동작. 그것도 못 읽으면 null — 동작을 지어내지 않는다 (P9) */
export function actionOf(step: RecipeStep): StepAction | null {
  if (step.action) return step.action
  return resolve(doing(step.text), null)
}

/** 글에서 읽은 동작 하나(only)를, 없으면 가장 뒤의 동작을 앞뒤 말에 맞게 고쳐 돌려준다 */
function resolve(text: string, only: StepAction | null): StepAction | null {
  let action: StepAction | null = only ?? lastMatch(text, MAIN) ?? lastMatch(text, MINOR)
  // 불 위에서 「가볍게 섞는다 · 간한다」로 끝나는 단계 — 그 단계의 일은 익히는 쪽이다 (거품기 그림이 붙지 않게)
  if (action === 'mix' || action === 'season' || action === 'stir') action = lastMatch(text, HEAT) ?? action
  // 양념을 만드는 단계 — 글에 다른 동작 말이 없어도 읽는다 (「양념을 만든다.」)
  if ((action === null || action === 'mix' || action === 'prep' || action === 'add') && SAUCE.test(text)) action = 'sauce'
  // 밑손질을 글의 말에 따라 가른다 — 같은 그림이 줄줄이 나오지 않게
  if (action === 'prep') {
    if (/짜요|짜고|짠다|꼭 짜/.test(text)) action = 'squeeze'
    else if (/불리|불려|불린다|담가|담갔|담근다/.test(text)) action = 'soak'
    else if (/물기|핏물|핏기|기름기|밭[쳐치친]|건[져진]/.test(text)) action = 'drain'
    else if (/식혀|식히|식힌|숙성|발효|보관|둔다|둬요|휴지/.test(text)) action = 'rest'
  }
  // 「끓는 물에 익힌 뒤 찬물에 헹군다」는 씻기가 아니라 데치기다
  if (action === 'wash' && /끓는 물|데[쳐치친]|익힌 뒤|익혀|삶/.test(text)) action = 'blanch'
  // 「튀김반죽에 넣어 버무린다」는 무치기가 아니라 옷 입히기다
  if (action === 'toss' && /반죽|튀김옷|전분|녹말|밀가루|부침가루|튀김가루|빵가루/.test(text)) action = 'coat'
  // 「익힌다」는 찜솥에 찌는 것이 아니다 — 찜기 · 김 이야기가 없으면 불에 익히는 그림을 쓴다
  if (action === 'steam' && (/팬/.test(text) || !/쪄|찌고|찐다|찜|김이|김 오른|김오른/.test(text))) action = 'pancook'
  // 팬에 조청 · 시럽을 끓여 버무리는 것은 물을 끓이는 것이 아니라 졸이는 일이다
  if (action === 'boil' && /조청|물엿|올리고당|시럽|꿀/.test(text) && !/물에|물을|육수|국물/.test(text)) action = 'reduce'
  // 「오븐에서 굽는다」는 팬에 굽는 것과 도구가 다르다
  return action === 'grill' && text.includes('오븐') ? 'bake' : action
}

/**
 * 그 단계에 적힌 동작을 모두 — 중심 동작이 맨 앞, 나머지는 글의 뒤에서부터.
 * 한 레시피 안에서 그림이 겹칠 때 다른 동작을 고를 수 있게 한다 (data/stepPlan.ts).
 */
export function candidatesOf(step: RecipeStep): StepAction[] {
  const main = actionOf(step)
  if (step.action) return [step.action]
  const text = doing(step.text)
  const found: { at: number; key: StepAction }[] = []
  const collect = (groups: Partial<Record<StepAction, string[]>>) => {
    for (const key of Object.keys(groups) as StepAction[]) {
      const at = Math.max(...(groups[key] ?? []).map((word) => text.lastIndexOf(word)))
      if (at >= 0) found.push({ at, key })
    }
  }
  collect(MAIN)
  const heated = lastMatch(text, HEAT) !== null
  const rest = found
    .sort((a, b) => b.at - a.at)
    .map((item) => resolve(text, item.key))
    // 불 위에서 섞고 간하는 것은 따로 그릴 일이 아니다 · 밑손질은 갈래가 정해진 것만
    .filter((key): key is StepAction => key !== null && key !== 'prep' && !(heated && (key === 'mix' || key === 'stir' || key === 'season')))
  // 담기 · 뿌리기는 맨 마지막 후보다
  const minor = (['plate', 'serve'] as const).filter((key) => MINOR[key].some((word) => text.includes(word)))
  return [...new Set([...(main ? [main] : []), ...rest, ...minor])]
}

export interface StepCue {
  kind: 'time' | 'heat'
  label: string
}

/** 시간(「15분」 · 「2분씩」 · 「1시간」)과 불 세기 · 온도(「중간 불」 · 「170도」) — 글에 나온 순서대로, 같은 것은 한 번만 */
export function cuesOf(text: string): StepCue[] {
  const found: StepCue[] = []
  // 「10분」 「3분간」 「2분씩」 「1시간」 / 「센 불」 「중불」 「약불」 「170도」 「180℃」
  const pattern =
    /(\d+(?:\s*~\s*\d+)?\s?(?:시간|분|초)(?:간|씩)?)|(센 불|강불|중간 불|중불|중약불|약한 불|약불|\d+\s?(?:도|℃|°C|°))/g
  for (const match of text.matchAll(pattern)) {
    const cue: StepCue = match[1] ? { kind: 'time', label: match[1] } : { kind: 'heat', label: match[2] }
    if (!found.some((item) => item.label === cue.label)) found.push(cue)
  }
  return found
}
