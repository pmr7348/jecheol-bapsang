import { IconClockLine, IconFlameLine } from '@karrotmarket/react-monochrome-icon'
import { ActionButton, BottomSheet, Text } from '@seed-design/react'
import { type ReactNode, useState } from 'react'
import { createPortal } from 'react-dom'
import { copy } from '../../../content'
import { cuesOf } from '../../../data/stepInfo'
import type { RecipeStep } from '../../../data/types'
import { StepArt, type StepPicture } from '../StepArt'
import styles from './StepSheet.module.css'

/** 단계 사진 — 못 불러오면 동작 그림으로 바꾼다 */
function StepPhoto({ src, fallback }: { src: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <>{fallback}</>
  return (
    <img
      className={styles.photo}
      src={src}
      alt={copy.alt.decorative}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  )
}

interface StepSheetProps {
  steps: RecipeStep[]
  /** 단계마다 보일 그림 — 목록과 같은 것 (StepArt.stepPictures) */
  pictures: StepPicture[]
  /** 지금 보는 단계 (0부터). null 이면 닫혀 있다 */
  index: number | null
  onChange: (index: number | null) => void
}

/**
 * 만드는 법 한 단계를 크게 본다 — 큰 그림(사진이 있으면 사진) · 큰 글 · 시간 · 불 세기, 이전 / 다음.
 * 요리하다가 한 단계씩 넘겨 가며 본다. 사용자가 단계를 눌렀을 때만 열린다 (끼어드는 팝업이 아니다).
 */
export function StepSheet({ steps, pictures, index, onChange }: StepSheetProps) {
  const open = index !== null
  const at = index ?? 0
  const step = steps[at]
  if (!step) return null
  const picture = pictures[at]
  const art = picture?.art ?? picture?.only ?? null
  const cues = cuesOf(step.text)
  const last = at === steps.length - 1
  // 그 단계에서 다루는 재료 — 목록의 작은 그림과 같은 것을 이름과 함께 (그림이 있는 재료만 · 네 개까지)
  const used = (picture?.used ?? []).slice(0, 4)

  return createPortal(
    <BottomSheet.Root open={open} onOpenChange={(next) => (next ? undefined : onChange(null))}>
      <BottomSheet.Positioner>
        <BottomSheet.Backdrop />
        <BottomSheet.Content aria-label={copy.recipe.stepSheet}>
          <BottomSheet.Header>
            <BottomSheet.Title>
              {copy.recipe.stepOf(at + 1, steps.length)}
              {picture?.label ? ` · ${picture.label}` : ''}
            </BottomSheet.Title>
          </BottomSheet.Header>
          <BottomSheet.Body>
            <div className={styles.body} key={at}>
              {step.photo ? (
                <StepPhoto src={step.photo} fallback={art ? <StepArt src={art} size="large" /> : null} />
              ) : art ? (
                <StepArt src={art} size="large" />
              ) : null}
              {used.length > 0 ? (
                <ul className={styles.used} aria-label={copy.recipe.stepUsed}>
                  {used.map((item) => (
                    <li key={item.name} className={styles.usedItem}>
                      <img src={item.src} alt="" decoding="async" />
                      {item.name}
                    </li>
                  ))}
                </ul>
              ) : null}
              <Text as="p" textStyle="t6Medium" className={styles.text}>
                {step.text}
              </Text>
              {cues.length > 0 ? (
                <ul className={styles.cues}>
                  {cues.map((cue) => (
                    <li key={cue.label} className={styles.cue} data-kind={cue.kind}>
                      {cue.kind === 'time' ? (
                        <IconClockLine className={styles.cueIcon} aria-hidden />
                      ) : (
                        <IconFlameLine className={styles.cueIcon} aria-hidden />
                      )}
                      {cue.label}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </BottomSheet.Body>
          <BottomSheet.Footer>
            <div className={styles.actions}>
              <ActionButton variant="neutralWeak" size="large" disabled={at === 0} onClick={() => onChange(at - 1)}>
                {copy.recipe.stepPrev}
              </ActionButton>
              <ActionButton
                variant="neutralSolid"
                size="large"
                onClick={() => onChange(last ? null : at + 1)}
              >
                {last ? copy.recipe.stepDone : copy.recipe.stepNext}
              </ActionButton>
            </div>
          </BottomSheet.Footer>
        </BottomSheet.Content>
      </BottomSheet.Positioner>
    </BottomSheet.Root>,
    document.body,
  )
}
