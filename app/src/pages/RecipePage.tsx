import { IconChevronRightLine, IconClockLine, IconFlameLine } from '@karrotmarket/react-monochrome-icon'
import { ActionButton, Skeleton } from '@seed-design/react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ItemArt } from '../components/custom/ItemArt'
import { Kcal } from '../components/custom/Kcal'
import { PhotoSlot } from '../components/custom/PhotoSlot'
import { RecipeList } from '../components/custom/RecipeList'
import { Screen } from '../components/custom/Screen'
import { StateView } from '../components/custom/StateView'
import { StepArt, stepPictures } from '../components/custom/StepArt'
import { StepSheet } from '../components/custom/StepSheet'
import { TopBar } from '../components/custom/TopBar'
import { copy } from '../content'
import { getDataSource, getIngredient, getRecipe, getRecipesByIngredient, seasonOf } from '../data/api'
import { cuesOf } from '../data/stepInfo'
import { useAsync } from '../lib/useAsync'
import { useReveal } from '../lib/useReveal'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useScrollRestore } from '../lib/useScrollRestore'
import { useTitlePassed } from '../lib/useTitlePassed'
import styles from './RecipePage.module.css'

/**
 * 레시피 상세 — 어떤 재료의 레시피인지와 함께 레시피 내용을 보여 준다 (PRD 4장).
 * 주 행동: 읽고 따라 만든다. 한 장으로 내려 읽는 글 화면이고, 끝이 막다른 길이 되지 않게 한다.
 * 모습: 붙여 둔 사진 → 어느 재료의 레시피인지 → 이름 · 설명 → 점선 꼬리표 수치
 *       → 메모지 위 재료 표(이름 … 양) → 큰 숫자 단계.
 */
export function RecipePage() {
  const { recipeId = '' } = useParams()
  const navigate = useNavigate()

  const page = useAsync(
    async () => {
      const recipe = await getRecipe(recipeId)
      const ingredient = await getIngredient(recipe.ingredientId)
      const siblings = (await getRecipesByIngredient(recipe.ingredientId)).filter((item) => item.id !== recipe.id)
      const source = await getDataSource()
      return { recipe, ingredient, siblings, source }
    },
    [recipeId],
  )
  useScrollRestore(page.status === 'ready')
  // 카드 · 줄이 화면에 들어올 때 드러난다
  useReveal(page.status)
  useDocumentTitle(
    page.status === 'ready'
      ? copy.documentTitle.recipe(page.data.recipe.name)
      : page.status === 'notFound'
        ? copy.documentTitle.recipeNotFound
        : copy.appName,
  )

  // 본문 제목이 화면 위로 지나가면 상단 바에 이름을 보인다 — 지금 무엇을 읽는지 놓치지 않게 (M3)
  const [titleRef, titlePassed] = useTitlePassed<HTMLHeadingElement>(`${page.status}:${recipeId}`)

  // 크게 보는 단계 (null 이면 닫혀 있다)
  const [openStep, setOpenStep] = useState<number | null>(null)
  // 못 불러온 단계 사진 — 그 자리는 동작 그림으로 바꾼다
  const [brokenPhotos, setBrokenPhotos] = useState<Set<string>>(new Set())

  const season = page.status === 'ready' ? seasonOf(page.data.ingredient.months) : null
  // 단계 그림은 레시피 전체를 보고 한 번에 정한다 — 목록과 「크게 보기」가 같은 것을 쓴다
  const recipe = page.status === 'ready' ? page.data.recipe : null
  const pictures = useMemo(() => (recipe ? stepPictures(recipe.steps, recipe.items) : []), [recipe])
  const fallbackTo = page.status === 'ready' ? `/ingredients/${page.data.ingredient.id}` : '/'

  return (
    <Screen>
      <TopBar
        fallbackTo={fallbackTo}
        title={page.status === 'ready' ? page.data.recipe.name : page.status === 'loading' ? undefined : copy.appName}
        titleVisible={page.status === 'ready' ? titlePassed : true}
      />

      {page.status === 'loading' ? (
        <div aria-busy="true" aria-label={copy.state.loading(copy.ingredient.what)}>
          <div className={styles.photoWrap}>
            <Skeleton radius="0" className={styles.skeletonPhoto} />
          </div>
          <div className={styles.intro}>
            <Skeleton radius="full" className={styles.skeletonLink} />
            <Skeleton radius="8" className={styles.skeletonTitle} />
            <Skeleton radius="8" className={styles.skeletonFacts} />
          </div>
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
          title={copy.recipe.notFoundTitle}
          body={copy.recipe.notFoundBody}
          actionLabel={copy.state.goMain}
          onAction={() => navigate('/')}
        />
      ) : null}

      {page.status === 'ready' ? (
        <article>
          {/* 종이에 붙여 둔 사진 — 흰 테두리 · 살짝 기울임 · 테이프 (장식) */}
          {/* 사진이 없는 레시피는 액자를 쓰지 않는다 — 빈 액자에 엉뚱한 그림이 붙지 않게 (W9 검수) */}
          {page.data.recipe.photo ? (
            <div className={styles.photoWrap}>
              <span className={styles.tape} aria-hidden />
              <PhotoSlot
                src={page.data.recipe.photo}
                alt={copy.alt.recipe(page.data.recipe.name)}
                kind="recipe"
                ratio="wide"
                radius="none"
                artId={page.data.recipe.id}
                name={page.data.recipe.name}
              />
            </div>
          ) : null}

          <header className={styles.intro}>
            <Link
              to={`/ingredients/${page.data.ingredient.id}`}
              className={`${styles.from} pressable`}
              aria-label={copy.recipe.ingredientLink(
                page.data.ingredient.name,
                season ? copy.season(season.from, season.to) : undefined,
              )}
            >
              <span className={styles.fromPhoto}>
                <PhotoSlot
                  src={page.data.ingredient.photo}
                  alt={copy.alt.decorative}
                  kind="ingredient"
                  radius="none"
                  glyph="small"
                  artId={page.data.ingredient.id}
                  name={page.data.ingredient.name}
                />
              </span>
              {page.data.ingredient.name}
              {season ? <span className={styles.fromSeason}>{copy.season(season.from, season.to)}</span> : null}
              <IconChevronRightLine className={styles.fromChevron} aria-hidden />
            </Link>

            <h1 className={styles.title} ref={titleRef}>
              {page.data.recipe.name}
            </h1>
            {page.data.recipe.intro ? <p className={styles.lead}>{page.data.recipe.intro}</p> : null}

            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt className="sr-only">{copy.recipe.kcalLabel}</dt>
                <dd>
                  {page.data.recipe.kcal === null ? (
                    <span className={styles.factNone}>{copy.kcalNone}</span>
                  ) : (
                    <Kcal value={page.data.recipe.kcal} size="large" />
                  )}
                </dd>
              </div>
              <div className={styles.fact}>
                <dt>{copy.recipe.items}</dt>
                <dd>
                  <strong>{page.data.recipe.items.length}</strong>
                  {copy.recipe.itemUnit}
                </dd>
              </div>
              <div className={styles.fact}>
                <dt className="sr-only">{copy.recipe.steps}</dt>
                <dd>
                  <strong>{page.data.recipe.steps.length}</strong>
                  {copy.recipe.stepUnit}
                </dd>
              </div>
            </dl>
            {page.data.recipe.kcal === null ? null : <p className={styles.note}>{copy.recipe.kcalNote}</p>}
          </header>

          <section className={styles.sheet} aria-labelledby="recipe-items">
            <h2 className={styles.h2} id="recipe-items">
              {copy.recipe.items}
              {page.data.recipe.servings ? <span className={styles.h2Sub}>{copy.recipe.servingsFor(page.data.recipe.servings)}</span> : null}
            </h2>
            <dl className={styles.items}>
              {page.data.recipe.items.map((item, index, all) => (
                <div key={`${item.group ?? ''}:${item.name}:${index}`}>
                  {/* 묶음이 바뀌는 자리에 감색 이름표 — 「주재료」 「양념」 (ref:recipe-detail-07) */}
                  {item.group && item.group !== all[index - 1]?.group ? <p className={styles.group}>{item.group}</p> : null}
                  <div className={styles.item} data-reveal style={{ '--i': Math.min(index, 8) } as React.CSSProperties}>
                    <dt className={styles.itemName}>
                      <ItemArt name={item.name} group={item.group} />
                      <span>{item.name}</span>
                    </dt>
                    {/* 이름과 양을 잇는 점선 — 눈이 오른쪽 끝까지 따라간다 */}
                    <span className={styles.leader} aria-hidden />
                    <dd className={styles.amount}>{item.amount}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>

          <section className={styles.section} aria-labelledby="recipe-steps">
            <div className={styles.sectionHead}>
              <h2 className={styles.h2} id="recipe-steps">
                {copy.recipe.steps}
              </h2>
              <ActionButton variant="neutralWeak" size="xsmall" onClick={() => setOpenStep(0)}>
                {copy.recipe.stepsOpen}
              </ActionButton>
            </div>
            <ol className={styles.steps}>
              {page.data.recipe.steps.map((step, index) => {
                // 동작 · 그림은 레시피 전체를 보고 정한다 — 한 레시피 안에서 같은 그림이 되풀이되지 않게 (StepArt.stepPictures)
                const picture = pictures[index]
                const cues = cuesOf(step.text)
                const showPhoto = step.photo !== null && !brokenPhotos.has(step.photo)
                // 그 단계 글에 나온 재료의 그림 — 「무엇을」 써는지 · 볶는지가 그림에서도 보인다 (두 개까지)
                const used = picture.used.slice(0, 2).map((item) => item.src)
                return (
                  <li key={index} className={styles.step} data-reveal>
                    {/* 줄 전체를 덮는 누름 영역 — 누르면 그 단계를 크게 본다 */}
                    <button
                      type="button"
                      className={`${styles.stepHit} pressable`}
                      onClick={() => setOpenStep(index)}
                      aria-label={copy.recipe.stepOpen(index + 1)}
                    />
                    <span className={styles.stepNo} aria-hidden>
                      {index + 1}
                    </span>
                    <div className={styles.stepBody}>
                      {picture.label ? <p className={styles.stepAction}>{picture.label}</p> : null}
                      <p className={styles.stepText}>{step.text}</p>
                      {step.tip ? (
                        <p className={styles.stepTip}>
                          <span>{copy.recipe.stepTip}</span>
                          {step.tip}
                        </p>
                      ) : null}
                      {cues.length > 0 ? (
                        <ul className={styles.cues}>
                          {cues.map((cue) => (
                            <li key={cue.label} className={styles.cue} data-kind={cue.kind}>
                              {cue.kind === 'time' ? (
                                <IconClockLine className={styles.cueIcon} aria-hidden />
                              ) : (
                                <IconFlameLine className={styles.cueIcon} aria-hidden />
                              )}
                              <mark>{cue.label}</mark>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                    <span className={styles.stepPic}>
                    {showPhoto ? (
                      <img
                        className={styles.stepThumb}
                        src={step.photo as string}
                        alt={copy.alt.decorative}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setBrokenPhotos((prev) => new Set(prev).add(step.photo as string))}
                      />
                    ) : picture.art ? (
                      <StepArt src={picture.art} />
                    ) : picture.only ? (
                      // 동작 그림이 없거나 앞 단계와 겹치는 단계 — 재료 그림이 그 자리를 채운다
                      <span className={styles.stepOnly}>
                        <img src={picture.only} alt="" loading="lazy" decoding="async" />
                      </span>
                    ) : null}
                    {!showPhoto && picture.art && used.length > 0 ? (
                      <span className={styles.stepUsed} aria-hidden>
                        {used.map((src) => (
                          <img key={src} src={src} alt="" loading="lazy" decoding="async" />
                        ))}
                      </span>
                    ) : null}
                    </span>
                  </li>
                )
              })}
            </ol>
            <StepSheet steps={page.data.recipe.steps} pictures={pictures} index={openStep} onChange={setOpenStep} />
          </section>

          <footer className={styles.end}>
            {page.data.siblings.length > 0 ? (
              <section aria-labelledby="recipe-more">
                <h2 className={styles.moreTitle} id="recipe-more">
                  {copy.recipe.more(page.data.ingredient.name)}
                </h2>
                <RecipeList recipes={page.data.siblings} />
              </section>
            ) : null}
            <div className={styles.endAction}>
              <ActionButton
                variant="neutralWeak"
                size="large"
                onClick={() => navigate(`/ingredients/${page.data.ingredient.id}`)}
              >
                {copy.recipe.backToIngredient(page.data.ingredient.name)}
              </ActionButton>
            </div>
            {page.data.source ? (
              <p className={styles.source}>
                {copy.dataSource(page.data.source.name, page.data.source.date)}
                <br />
                {copy.madeHere}
              </p>
            ) : null}
          </footer>
        </article>
      ) : null}
    </Screen>
  )
}
