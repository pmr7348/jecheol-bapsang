import { ActionButton, Skeleton } from '@seed-design/react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { PhotoSlot } from '../components/custom/PhotoSlot'
import { RecipeList } from '../components/custom/RecipeList'
import { Screen } from '../components/custom/Screen'
import { StateView } from '../components/custom/StateView'
import { TopBar } from '../components/custom/TopBar'
import { copy } from '../content'
import { getIngredient, getRecipesByIngredient, seasonOf } from '../data/api'
import type { Ingredient } from '../data/types'
import { useAsync } from '../lib/useAsync'
import { useReveal } from '../lib/useReveal'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useGoBack } from '../lib/useGoBack'
import { useScrollRestore } from '../lib/useScrollRestore'
import { useTitlePassed } from '../lib/useTitlePassed'
import styles from './IngredientPage.module.css'

/**
 * 고르는 법 · 보관하는 법 · 손질하는 법 — 접힌 한 줄 상자. 누르면 그 자리에서 펼쳐진다.
 * 접어 두는 까닭: 이 화면의 주인공은 레시피 목록이라 첫 화면에 목록이 보여야 한다
 * (레퍼런스 대조 G1 · ref:recipe-list-09 「얕은 머리」).
 */
function Tips({ ingredient }: { ingredient: Ingredient }) {
  const [open, setOpen] = useState(false)
  const tips = ingredient.tips ?? []
  if (tips.length === 0) return null
  return (
    <section className={styles.tips} data-open={open}>
      {/* 머리 줄 어디를 눌러도 펼쳐진다 — 버튼의 누름은 이 줄로 올라온다 */}
      <div className={styles.tipsHead} onClick={() => setOpen((value) => !value)}>
        <p className={styles.tipsTitle}>{tips.map((tip) => tip.title).join(' · ')}</p>
        <ActionButton variant="neutralWeak" size="xsmall" aria-expanded={open}>
          {open ? copy.ingredient.tipsLess : copy.ingredient.tipsMore}
        </ActionButton>
      </div>
      {open ? (
        <dl className={styles.tipList}>
          {tips.map((tip) => (
            <div key={tip.title} className={styles.tip}>
              <dt className={styles.tipLabel}>{tip.title}</dt>
              {tip.lines.map((line) => (
                <dd key={line} className={styles.tipText}>
                  {line}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  )
}

/**
 * 식재료 상세 — 고른 재료와 그 레시피 목록 · 칼로리 (PRD 4장). 주 행동: 레시피 하나를 고른다.
 * 모습: 표본 그림과 이름 → 어떤 재료인지 두 줄 → 접힌 정보 상자 → 레시피 줄 카드.
 */
export function IngredientPage() {
  const { ingredientId = '' } = useParams()

  const page = useAsync(
    async () => {
      const ingredient = await getIngredient(ingredientId)
      const recipes = await getRecipesByIngredient(ingredientId)
      return { ingredient, recipes }
    },
    [ingredientId],
  )
  useScrollRestore(page.status === 'ready')
  // 카드 · 줄이 화면에 들어올 때 드러난다
  useReveal(page.status)
  useDocumentTitle(
    page.status === 'ready'
      ? copy.documentTitle.ingredient(page.data.ingredient.name)
      : page.status === 'notFound'
        ? copy.documentTitle.ingredientNotFound
        : copy.appName,
  )

  // 메인으로 — 앞 화면이 있으면 그리로 돌아가 고른 달을 지킨다 (P8)
  const goMain = useGoBack('/')
  const [titleRef, titlePassed] = useTitlePassed<HTMLHeadingElement>(`${page.status}:${ingredientId}`)
  const season = page.status === 'ready' ? seasonOf(page.data.ingredient.months) : null

  return (
    <Screen>
      <TopBar
        fallbackTo="/"
        title={page.status === 'ready' ? page.data.ingredient.name : page.status === 'loading' ? undefined : copy.appName}
        titleVisible={page.status === 'ready' ? titlePassed : true}
      />

      {page.status === 'loading' ? (
        <div aria-busy="true" aria-label={copy.state.loading(copy.ingredient.what)}>
          <div className={styles.head}>
            <Skeleton radius="16" className={styles.skeletonPhoto} />
            <div className={styles.headText}>
              <Skeleton radius="8" className={styles.skeletonSub} />
              <Skeleton radius="8" className={styles.skeletonTitle} />
            </div>
          </div>
          <div className={styles.skeletonAbout}>
            <Skeleton radius="8" className={styles.skeletonLine} />
            <Skeleton radius="16" className={styles.skeletonBox} />
          </div>
          <ul className={styles.skeletonList}>
            {Array.from({ length: 3 }, (_, index) => (
              <li key={index}>
                <Skeleton radius="16" className={styles.skeletonRow} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {page.status === 'error' ? (
        <StateView
          kind="error"
          title={copy.state.errorTitle(copy.ingredient.what)}
          body={copy.state.errorBody}
          actionLabel={copy.state.retry}
          onAction={page.retry}
        />
      ) : null}

      {page.status === 'notFound' ? (
        <StateView
          kind="notFound"
          title={copy.ingredient.notFoundTitle}
          body={copy.ingredient.notFoundBody}
          actionLabel={copy.state.goMain}
          onAction={goMain}
        />
      ) : null}

      {page.status === 'ready' ? (
        <>
          <div className={styles.head}>
            <div className={styles.headPhoto}>
              <PhotoSlot
                src={page.data.ingredient.photo}
                alt={copy.alt.decorative}
                kind="ingredient"
                radius="large"
                artId={page.data.ingredient.id}
                name={page.data.ingredient.name}
              />
            </div>
            <div className={styles.headText}>
              {season ? <p className={styles.season}>{copy.season(season.from, season.to)}</p> : null}
              <h1 className={styles.title} ref={titleRef}>
                {page.data.ingredient.name}
              </h1>
            </div>
          </div>

          <div className={styles.about}>
            {/* 왜 이 달인가 — 출처에 근거가 있는 재료는 그 까닭을, 없는 재료는 누가 골랐는지만 말한다 */}
            {page.data.ingredient.why ? (
              <p className={styles.why}>
                <span className={styles.whyLabel}>{copy.ingredient.whyLabel(page.data.ingredient.months[0])}</span>
                {page.data.ingredient.why}
                <span className={styles.whySource}>
                  {page.data.ingredient.whyBy === 'own' ? copy.ingredient.whyOwn : copy.ingredient.whySource}
                </span>
              </p>
            ) : (
              <p className={styles.whyNone}>{copy.ingredient.whyNone(page.data.ingredient.months[0])}</p>
            )}
              {page.data.ingredient.intro ? <p className={styles.intro}>{page.data.ingredient.intro}</p> : null}
              <Tips ingredient={page.data.ingredient} />
          </div>

          {page.data.recipes.length === 0 ? (
            <StateView
              kind="empty"
              title={copy.ingredient.emptyTitle}
              body={copy.ingredient.emptyBody}
              actionLabel={copy.ingredient.emptyAction}
              onAction={goMain}
            />
          ) : (
            <section aria-labelledby="ingredient-recipes">
              <h2 className={styles.listTitle} id="ingredient-recipes">
                {copy.ingredient.heading(page.data.ingredient.name)}
                <span className={styles.listCount}>{copy.ingredient.count(page.data.recipes.length)}</span>
              </h2>
              <RecipeList recipes={page.data.recipes} />
            </section>
          )}
        </>
      ) : null}
    </Screen>
  )
}
