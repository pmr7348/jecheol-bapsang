# SEED 카탈로그 (설치본 기준)

> 생성: 2026-11-14 · 출처: `app/node_modules/@seed-design/react` · `@seed-design/css` 설치본 **3.3.0** (두 패키지 `package.json` 의 `version`)
> 쓰는 곳: `harness/workflow.md` W3 · W3.5. **SEED 버전을 올리면 다시 만든다.**
> 이 문서의 이름 · 값은 모두 설치본 파일에서 읽은 것이다. 읽지 못한 것은 「확인 못 함 — <본 곳>」으로 적었다.
> 「없다」고 판정하기 전에 이 표 → 설치본 recipe(`css/recipes/*.css` · `*.d.ts`) 순으로 다시 확인한다.
> 대상 서비스: 제철밥상 (모바일 우선 · 화면 3개 — `Docs/prd/PRD.md`).

읽은 파일 (경로는 `app/node_modules/@seed-design/` 기준):

| 무엇 | 파일 |
|---|---|
| 컴포넌트 export | `react/package.json`(exports `.` → `lib/index.d.ts`) · `react/lib/index.d.ts` · `react/lib/components/index.d.ts` · 각 `react/lib/components/<이름>/*.d.ts` |
| recipe(스타일) | `css/recipes/*.css` · `css/recipes/*.d.ts` |
| 토큰 | `css/base.css` (`:root` 와 light/dark 블록) · `css/all.css` (대조) · `css/vars/*.mjs` · `css/vars/component/typography.d.ts` |
| 브레이크포인트 | `css/breakpoints/index.mjs` |

---

## 1. 컴포넌트 (`@seed-design/react` export)

`react/lib/components/index.d.ts` 의 `export * from './…'` 는 **79줄**이다 (아래 표가 전수).

| 묶음 | 컴포넌트 |
|---|---|
| 레이아웃 · 기본 (15) | `Box` · `Flex` · `Stack`(`VStack` · `HStack`) · `Grid` · `GridItem` · `Float` · `Layout` · `AspectRatio` · `Divider` · `Text` · `Icon` · `VisuallyHidden` · `Portal` · `ConsistentWidth` · `ResponsivePair` |
| 행동 (6) | `ActionButton` · `ToggleButton` · `FloatingActionButton` · `ContextualFloatingButton` · `ReactionButton` · `FieldButton` |
| 입력 (18) | `TextField` · `Field` · `Fieldset` · `Checkbox` · `RadioGroup` · `RadioGroupField` · `Switch` · `Select` · `SelectBox` · `SegmentedControl` · `SegmentedTextInput` · `Slider` · `QuantityPicker` · `DatePicker` · `WheelPicker` · `SearchInput` · `AttachmentInput` · `AttachmentDisplay` |
| 선택 · 태그 (7) | `Chip` · `ChipTabs` · `Tabs` · `TagGroup` · `Badge` · `NotificationBadge` · `Count` |
| 덮개 (12) | `Dialog` · `AlertDialog` · `ResponsiveDialog` · `BottomSheet`(손잡이는 `BottomSheet.Handle`) · `MenuSheet` · `SwipeableMenuSheet` · `Menu` · `Popover` · `HelpBubble` · `HelpBubbleTooltip` · `SidePanel` · `ResponsiveSidePanel` |
| 탐색 (5) | `NavigationMenu` · `SideNavigation` · `Accordion` · `List` · `Footer` |
| 상태 · 피드백 (10) | `Snackbar` · `Callout` · `PageBanner` · `Skeleton` · `LoadingIndicator` · `ProgressCircle` · `ContentPlaceholder` · `IdentityPlaceholder` · `PullToRefresh` · `ScrollFog` |
| 이미지 (2) | `ImageFrame` · `Avatar` |
| 기타 (4) | `Article` · `MannerTemp` · `MannerTempBadge` · `Celsius` (뒤 3개는 당근 전용 — 제철밥상에서 쓰지 않는다) |

컴포넌트 외 export (`react/lib/index.d.ts`): `useBreakpoint` · `useBreakpointValue` · `BreakpointProvider` · `useScaleFeedback` · `ScaleFeedback` · `ContentScale` · `usePagination` · `useTablePagination` · `useTimePicker` (뒤 3개는 훅만 있고 React 컴포넌트는 없다).

**3.1.0 판 문서와 달라진 것** (3.1.0 설치본은 없어 옛 문서의 목록과만 대조했다):
- 새로 적힌 것: `SegmentedTextInput` (옛 문서에 없음).
- 위치가 다른 것: `BottomSheetHandle` — 옛 문서는 최상위 컴포넌트로 적었지만, 3.3.0 의 `components/index.d.ts` 에는 `./BottomSheetHandle` export 줄이 없다. `BottomSheet.namespace.d.ts` 가 `BottomSheet.Handle` 로만 내보낸다.
- 없어진 것: 없음 (옛 문서의 나머지 78개는 모두 3.3.0 에 있다).

### recipe 목록 (`css/recipes/*.css`, layered 판 제외 **89개**)

accordion · action-button · alert-dialog · **app-bar** · **app-bar-main** · **app-screen** · article · aspect-ratio · attachment-input · attachment-input-item · attachment-input-trigger · avatar · avatar-stack · badge · bottom-sheet · bottom-sheet-handle · callout · checkbox · checkbox-group · checkmark · chip · chip-tabs · content-placeholder · contextual-floating-button · date-picker · dialog · field · field-label · floating-action-button · footer · help-bubble · identity-placeholder · image-frame · image-frame-icon · image-frame-indicator · image-frame-reaction-button · input-button · layout · list-header · list-item · manner-temp · manner-temp-badge · menu · menu-item · menu-sheet · menu-sheet-item · notification-badge · notification-badge-positioner · page-banner · pagination-button · pagination-page-item · popover · progress-circle · pull-to-refresh · quantity-picker · radio · radio-group · radiomark · reaction-button · scroll-fog · search-input · segmented-control · segmented-text-input · select · select-box · select-box-checkmark · select-box-group · select-item · select-trigger · shared · side-navigation · side-navigation-inset · side-navigation-menu-item · side-panel · skeleton · slider · slider-marker · slider-tick · snackbar · snackbar-region · switch · switchmark · tabs · tag-group · tag-group-item · text · text-input · time-picker · toggle-button · wheel-picker

**recipe 만 있고 React 컴포넌트가 없는 것:** `app-bar` · `app-bar-main` · `app-screen` · `avatar-stack` · `pagination-button` · `pagination-page-item` · `time-picker` (`react/lib` 와 `react/src` 에서 `app-bar` · `appbar` · `appscreen` 을 검색해 0건. 나머지는 `components/` 에 같은 이름 폴더가 없음).
`Divider` 는 반대로 React 컴포넌트만 있고 `css/recipes/divider.*` 가 없다.

### 제철밥상에서 쓸 가능성이 높은 것

variant 이름 · 기본값은 `css/recipes/<이름>.d.ts`, props 는 `react/lib/components/<이름>/<이름>.d.ts` 에서 읽었다.

| 컴포넌트 | 용도 (제철밥상) | 주요 variant / props | 실제로 그리는 것 |
|---|---|---|---|
| **상단 바** — React 컴포넌트 **없음**. recipe `app-bar` · `app-bar-main` · `app-screen` 만 있다 | 화면 제목 · 뒤로 가기 | `app-bar`: `theme` cupertino(기본) \| android · `transitionStyle` slideFromRightIOS(기본) \| fadeFromBottomAndroid \| fadeIn · `tone` layer(기본) \| transparent. slot: root · background · left · right · iconButton · icon · textButton · textButtonLabel · custom. `app-bar-main`: `layout` titleOnly(기본) \| withSubtitle + theme · transitionStyle · tone. slot: root · title · subtitle | 높이 `56px + safe-area-top`(두 theme 모두) · 좌우 여백 x4 · 배경 `bg-layer-default`(tone=layer) · 제목 t6 bold(titleOnly), cupertino 는 가운데 · android 는 왼쪽. 아이콘 버튼 44px(android) · 아이콘 24px. root 는 `position: absolute` 이고 `z-index: var(--z-index-app-bar)` — 이 변수는 `app-screen` recipe 가 정의한다 (app-screen 안에 놓는 전제) |
| `Chip` | 달 고르기 후보 (하나 고르기) | 부품: `Chip.Button` · `Chip.Toggle` · `Chip.RadioRoot` · `Chip.RadioItem` · `Chip.Label` · `Chip.PrefixIcon` · `Chip.PrefixAvatar` · `Chip.SuffixIcon`. `variant` solid(기본) \| outlineStrong \| outlineWeak · `size` large \| medium(기본) \| small · `layout` iconOnly \| withText(기본) | 알약 모양 버튼 한 개. 하나 고르기는 `RadioRoot` + `RadioItem` 조합. 가로 스크롤 줄은 직접 만든다 (간격 토큰 `--seed-dimension-spacing-x-between-chips` = x2) |
| `ChipTabs` | 달 고르기 후보 (칩 모양 탭 12개) | 부품: `Root` · `List` · `Trigger` · `Content` · `Carousel` · `CarouselCamera`. `size` medium(기본) \| large · `variant` neutralSolid(기본) \| neutralOutline · `contentLayout` fill \| hug(기본) · `stickyList` · `extendSafeAreaX`. Root: `value` · `defaultValue` · `onValueChange` · `lazyMount` · `unmountOnExit` | 칩 줄(list 좌우 여백 x4, 칩 높이 최소 36px / large 40px, 글자 t4, 반지름 full). 고른 칩은 `bg-neutral-solid`(짙은 회색) — **브랜드 색 variant 는 없다** |
| `Tabs` | 달 고르기 후보 (밑줄 탭) | 부품: `Root` · `List` · `Trigger` · `Indicator` · `Content` · `Carousel` · `CarouselCamera`. `triggerLayout` fill(기본) \| hug · `contentLayout` fill \| hug(기본) · `size` small(기본) \| medium · `stickyList` · `extendSafeAreaX` | 밑줄 표시자가 움직이는 탭. 12개면 `triggerLayout="hug"` 로 가로 스크롤 — 실제 스크롤 동작은 확인 못 함 (`css/recipes/tabs.css` 본문 미열람) |
| `SegmentedControl` | 달 고르기 후보 (비추천 가능성) | 부품: `Root` · `Indicator` · `Item` · `ItemHiddenInput`. variant 없음. Root: `value` · `defaultValue` · `onValueChange` | 한 줄 분할 선택. variant · 스크롤 장치가 없어 12칸은 폭이 모자랄 수 있다 (판단은 W3.5) |
| `BottomSheet` | 달 고르기를 시트로 띄울 때 | 부품: `Root` · `Trigger` · `Positioner` · `Backdrop` · `Content` · `Header` · `Title` · `Description` · `Body` · `Footer` · `CloseButton` · `Handle`. `headerAlign` left(기본) \| center · `skipAnimation` | 아래에서 올라오는 시트 (`drawer-slide-from-bottom` keyframes). Body 는 `paddingX` · `height` · `maxHeight` · `minHeight` 를 받는다 |
| `ImageFrame` | 식재료 · 레시피 사진 | `src` · `alt`(필수) · `fallback` · `loading` · `ratio` · `stroke`(기본 false) + Box props(`borderRadius` 등). 딸린 것: `ImageFrameFloater` · `ImageFrameBadge` · `ImageFrameIcon` · `ImageFrameIndicator` · `ImageFrameReactionButton` | 비율 상자 + `object-fit: cover` 이미지. 불러오기 전 · 실패 시 `fallback` 을 뒤에 깐다. `stroke` 는 안쪽 1px 선(`stroke-neutral-subtle`). namespace 없음 — 낱개 이름으로 import |
| `AspectRatio` | 사진 자리 비율 고정 | `ratio?: number` + Box props | 비율만 잡는 상자 |
| `List` | 레시피 목록 한 줄 | 부품: `List.Root`(`itemBorderRadius`) · `Item`(`highlighted` · `alignItems`) · `Prefix` · `Content` · `Title` · `Detail` · `Suffix` · `CheckItem` · `RadioRoot` · `RadioItem` · `SwitchItem`, 그리고 `ListHeader`(`variant` mediumWeak(기본) \| boldSolid · `as`) | 한 줄: 좌우 여백 `spacing-x-global-gutter`(x4) · 위아래 x3 · prefix 오른쪽 여백 x3 · suffix 글자 t5 / `fg-neutral-subtle`. Prefix 자리에 사진을, Detail 에 칼로리를 넣을 수 있다 (자유 슬롯) |
| `Skeleton` | 불러오는 중 | `radius` "0" \| "8"(기본) \| "16"(카드 · 썸네일용) \| "full" · `tone` neutral(기본) \| magic · `width` · `height` | 회색(`palette-gray-200`) 상자 위로 빛줄기가 지나간다. **움직임 시간은 `1.5s` 로 박혀 있다** (토큰 아님 — `css/recipes/skeleton.css`), 곡선은 `timing-function-easing` |
| `ContentPlaceholder` | 사진이 없을 때 자리 채움 | `ContentPlaceholder.Root` · `.Asset`. `type` default(기본) \| buySell \| car \| commerce \| coupon \| **food** \| group \| image \| jobs \| business \| post \| realty | 회색(`palette-gray-200`) 상자 가운데에 회색(`gray-400`) 그림 하나(높이 50% · 최대 160px). **글 · 버튼 자리는 없다 — 빈 화면 · 오류 화면 컴포넌트가 아니다** |
| `LoadingIndicator` | 버튼 안 로딩 | `indicator: ReactNode`(필수) | `position: absolute` 인 span 에 넘겨준 indicator 를 얹을 뿐이다. 돌아가는 원은 `ProgressCircle` 이 따로 있다 |
| `Callout` | 화면 안 안내 · 오류 안내 | 부품: `Root` · `Content` · `Title` · `Description` · `Link` · `CloseButton`. `tone` neutral(기본) \| informative \| positive \| warning \| critical \| magic | 색 띠 상자 안의 제목 · 설명 · 링크 |
| `Snackbar` | 잠깐 뜨는 알림 (다시 시도 등) | 부품: `RootProvider` · `Region` · `Root` · `Content` · `Message` · `PrefixIcon` · `ActionButton` · `HiddenCloseButton` · `Renderer` · `AvoidOverlap` + `useSnackbarAdapter`(`create` · `dismiss` · `visible`). `variant` default(기본) \| positive \| critical | 아래쪽에 뜨는 알림 한 줄 + 행동 버튼 하나 |
| `ActionButton` | 다시 시도 · 주 행동 | `variant` brandSolid(기본) \| neutralSolid \| neutralWeak \| criticalSolid \| brandOutline \| neutralOutline \| ghost · `size` xsmall \| small \| medium(기본) \| large · `layout` withText(기본) \| iconOnly · `loading` · `disabled` · `color` · `fontWeight` | 버튼. brandSolid 는 `bg-brand-solid`(기본값 당근 주황) 을 쓴다 |
| `Text` | 모든 글 | `textStyle`(아래 2-4) · `as` · `color` · `fontSize` · `lineHeight` · `fontWeight` · `maxLines?: number` · `align` · `whiteSpace` · `textDecorationLine` | 글 한 덩이. `maxLines` 로 줄 수 자르기 |
| `Badge` | 칼로리 · 제철 표시 | 부품: `Root` · `Prefix` · `Label` · `Action`. `size` medium(기본) \| large · `variant` weak \| solid(기본) \| outline · `tone` neutral(기본) \| brand \| informative \| positive \| warning \| critical | 작은 딱지. 사진 위에는 `ImageFrameBadge` 로 얹을 수 있다 |
| `Divider` | 구분선 | `as` hr \| div \| li · `color` · `thickness` · `orientation` horizontal \| vertical · `inset` | 선 하나 (recipe 없음 — 기본 색 · 두께 값은 확인 못 함 — `Divider.d.ts` 만 봄) |
| `ScrollFog` | 가로 스크롤 줄 끝 흐림 | `placement` · `size` · `sizes`(top · bottom · left · right) · `hideScrollBar`(기본 false) | 스크롤 가장자리를 흐리게 가리는 상자 (`--seed-gradient-fade-mask`) |
| `PullToRefresh` | 당겨서 새로고침 | 부품: `Root` · `Indicator` · `Content` + `preventPull`. Root: `threshold` · `displacementMultiplier` · `onPtrRefresh: () => Promise<void>` · `onPtrReady` · `onPtrPullStart/Move/End` · `disabled` | 당기면 위에 표시자가 내려오고 놓으면 `onPtrRefresh` 를 부른다 |
| `Grid` · `GridItem` · `VStack` · `HStack` · `Box` | 카드 격자 · 카드 조립 | Grid: `columns` · `rows` · `gap` · `align` · `justify`(반응형 값 가능). Box: `bg` · `borderRadius` 등 style props | 카드 컴포넌트가 없으므로 이것들로 조립한다 (3장) |

SEED 에 **없는 이름** (`components/index.d.ts` 79줄과 recipe 89개에서 확인): `Card` · `EmptyState` · `ErrorState` · `Result` · `AppBar`(React) · `TopNavigation` · `Carousel`(독립) · `MonthPicker`.

---

## 2. 토큰

출처: `css/base.css`. 색 값은 **light** 블록(`:root, … [data-seed-color-mode="light-only"]`) 기준이다. dark 블록은 같은 파일 바로 아래에 따로 있다.

### 2-1. 색

**바탕 (bg)** — `--seed-color-bg-…`

| 토큰 | 값 |
|---|---|
| `layer-default` / `-pressed` | gray-00 `#fff` / gray-100 |
| `layer-basement` | gray-200 `#f3f4f5` |
| `layer-floating` / `-pressed` | gray-00 / gray-100 |
| `neutral-subtle` | gray-00 |
| `neutral-muted` | gray-100 `#f7f8f9` |
| `neutral-weak` / `-pressed` | gray-200 / gray-300 |
| `neutral-weak-alpha` / `-pressed` | gray-alpha-200 / gray-alpha-300 |
| `neutral-solid` / `-pressed` | gray-900 `#2a3038` / gray-800 |
| `neutral-solid-muted` / `-pressed` | gray-800 / gray-900 |
| `neutral-inverted` / `-pressed` | gray-900 / gray-800 |
| `brand-solid` / `-pressed` | **carrot-600 `#f60`** / carrot-700 `#e14d00` |
| `brand-weak` / `-pressed` | **carrot-100 `#fff2ec`** / carrot-200 `#ffe8db` |
| `positive-solid` / `-pressed` · `positive-weak` / `-pressed` | green-700 / green-800 · green-100 / green-200 |
| `informative-solid` / `-pressed` · `informative-weak` / `-pressed` | blue-700 / blue-800 · blue-100 / blue-200 |
| `warning-solid` / `-pressed` · `warning-weak` / `-pressed` | yellow-300 / yellow-400 · yellow-100 / yellow-200 |
| `critical-solid` / `-pressed` · `critical-weak` / `-pressed` | red-700 / red-800 · red-100 / red-200 |
| `disabled` | gray-200 |
| `magic-weak` | `#f9f2ee` |
| `overlay` / `overlay-muted` | static-black-alpha-700 `#00000074` / static-black-alpha-500 `#0000002c` |
| `transparent` / `-pressed` / `-selected` / `-selected-pressed` | `#0000` / static-black-alpha-100 / -200 / -300 |

**글자 (fg)** — `--seed-color-fg-…`

| 토큰 | 값 |
|---|---|
| `neutral` | gray-1000 `#1a1c20` |
| `neutral-muted` | gray-800 `#555d6d` |
| `neutral-subtle` | gray-700 `#868b94` |
| `neutral-inverted` | gray-00 |
| `placeholder` | gray-600 `#b0b3ba` |
| `disabled` | gray-500 `#d1d3d8` |
| `brand` / `brand-contrast` | **carrot-600 `#f60`** / carrot-700 |
| `positive` / `-contrast` | green-700 / green-900 |
| `informative` / `-contrast` | blue-700 / blue-900 |
| `warning` / `-contrast` | yellow-700 / yellow-900 |
| `critical` / `-contrast` | red-700 / red-900 |
| `on-brand-solid` · `on-critical-solid` · `on-informative-solid` · `on-positive-solid` | static-white |
| `on-neutral-solid` | gray-00 |
| `on-warning-solid` | static-black-alpha-900 |

**선 (stroke)** — `--seed-color-stroke-…`

| 토큰 | 값 |
|---|---|
| `neutral-weak` | gray-alpha-400 `#000f3323` |
| `neutral-subtle` | static-black-alpha-200 `#0000000c` |
| `neutral-muted` | static-black-alpha-300 `#00000010` |
| `neutral-solid` | gray-800 |
| `neutral-contrast` | gray-1000 |
| `brand-solid` / `brand-weak` | **carrot-700** / **carrot-300** |
| `positive-solid` / `-weak` | green-700 / green-300 |
| `informative-solid` / `-weak` | blue-700 / blue-300 |
| `warning-solid` / `-weak` | yellow-700 / yellow-300 |
| `critical-solid` / `-weak` | red-700 / red-300 |
| `focus-ring` | blue-600 `#5e98fe` |

**팔레트** — `--seed-color-palette-{색}-{단계}` (light)

| 색 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 |
|---|---|---|---|---|---|---|---|---|---|---|
| gray (`-00` = `#fff`) | `#f7f8f9` | `#f3f4f5` | `#eeeff1` | `#dcdee3` | `#d1d3d8` | `#b0b3ba` | `#868b94` | `#555d6d` | `#2a3038` | `#1a1c20` |
| carrot | `#fff2ec` | `#ffe8db` | `#ffd5c0` | `#ffb999` | `#ff9364` | `#f60` | `#e14d00` | `#b93901` | `#862b00` | `#471601` |
| green | `#edfaf6` | `#d9f6e9` | `#b9e9d2` | `#7ddcb3` | `#42c593` | `#10ab7d` | `#079171` | `#00745f` | `#075445` | `#0a2b24` |
| blue | `#eff6ff` | `#e2edfc` | `#cbdffa` | `#aacefd` | `#85b8fd` | `#5e98fe` | `#217cf9` | `#135fcd` | `#0b4596` | `#032451` |
| red | `#fdf0f0` | `#fde7e7` | `#fed4d2` | `#feb7b3` | `#fe928d` | `#fc6a66` | `#fa342c` | `#ca1d13` | `#921708` | `#4a1209` |
| yellow | `#fff7de` | `#fdefb9` | `#fbdc65` | `#e9c647` | `#d4ab28` | `#c49725` | `#9b7821` | `#755b22` | `#4f3e1f` | `#2c2512` |
| purple | `#f5f3fe` | `#efeafe` | `#e1d8ff` | `#d0c0ff` | `#b8a1ff` | `#9f84fb` | `#8969ea` | `#6d50cb` | `#50379b` | `#29175d` |

그 밖의 팔레트: `gray-alpha-100…1000` · `static-black` `#000` · `static-black-alpha-100…1000` · `static-white` `#fff` · `static-white-alpha-50…1000`.
그 밖의 색 묶음: `--seed-color-banner-{blue,cool-gray,green,orange,pink,purple,red,teal,warm-gray,yellow}` (옅은 배너 바탕 10색) · `--seed-color-manner-temp-l1…l10-{bg,text}` (당근 전용) · `--seed-gradient-{fade-mask,glow-magic,glow-magic-pressed,highlight-magic,highlight-magic-pressed,shimmer-magic,shimmer-neutral}`.

### 2-2. 간격 · 크기 (dimension)

| 토큰 | 값 |
|---|---|
| `--seed-dimension-x0_5` · `x1` · `x1_5` · `x2` · `x2_5` · `x3` · `x3_5` · `x4` · `x4_5` · `x5` | 2 · 4 · 6 · 8 · 10 · 12 · 14 · 16 · 18 · 20px |
| `--seed-dimension-x6` · `x7` · `x8` · `x9` · `x10` · `x12` · `x13` · `x14` · `x16` | 24 · 28 · 32 · 36 · 40 · 48 · 52 · 56 · 64px (x11 · x15 는 없다) |
| `--seed-dimension-spacing-x-global-gutter` | x4 (16px) — 화면 좌우 여백 |
| `--seed-dimension-spacing-x-between-chips` | x2 (8px) |
| `--seed-dimension-spacing-y-component-default` | x3 (12px) |
| `--seed-dimension-spacing-y-between-text` | x1_5 (6px) |
| `--seed-dimension-spacing-y-nav-to-title` | x5 (20px) |
| `--seed-dimension-spacing-y-screen-bottom` | x14 (56px) |
| `--seed-safe-area-{top,bottom,left,right}` | 0px (지원 기기에서는 `env(safe-area-inset-*)`) |

브레이크포인트 (`css/breakpoints/index.mjs`): base 0 · sm 480 · md 768 · lg 1280 · xl 1440.

### 2-3. 글꼴 — 크기 · 줄 높이 · 굵기 (전수)

글꼴 모음 `--seed-font-family`: `-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard Variable", Pretendard, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, …이모지 글꼴` (SEED 가 웹폰트 파일을 싣지는 않는다 — `css/` 에 글꼴 파일 없음).

| 단계 | `--seed-font-size-tN` (rem 기준값 = static px) | `--seed-line-height-tN` (static px) |
|---|---|---|
| t1 | .6875rem = 11px | 15px |
| t2 | .75rem = 12px | 16px |
| t3 | .8125rem = 13px | 18px |
| t4 | .875rem = 14px | 19px |
| t5 | 1rem = 16px | 22px |
| t6 | 1.125rem = 18px | 24px |
| t7 | 1.25rem = 20px | 27px |
| t8 | 1.375rem = 22px | 30px |
| t9 | 1.5rem = 24px | 32px |
| t10 | 1.625rem = 26px | 35px |
| t11 | 1.75rem = 28px | 38px |
| t12 | 2rem = 32px | 42px |
| t13 | 2.5rem = 40px | 52px |
| t14 | 3rem = 48px | 60px |

- `--seed-font-size-tN` 은 고정값이 아니라 `clamp(static × limit-min, rem × multiplier, static × limit-max)` 이다. 관련 변수: `--seed-font-size-multiplier` 1 · `--seed-font-size-limit-min` .8 · `--seed-font-size-limit-max` 1.5 (iOS 1.35) · `--seed-line-height-limit-min` .8 · `--seed-line-height-limit-max` 1.5 (iOS 1.35) · `--seed-static-font-scale` 1.
- 고정 크기는 `--seed-font-size-tN-static` · `--seed-line-height-tN-static` (위 표의 px 값).
- 굵기: `--seed-font-weight-regular` 400 · `-medium` 500 · `-bold` 700 (3단계가 전부).

### 2-4. 글 스타일 (`Text` 의 `textStyle` — `css/recipes/text.d.ts` · `css/vars/component/typography.d.ts`)

| textStyle | 크기 / 줄 높이 / 굵기 | 설명 (설치본 주석) |
|---|---|---|
| `screenTitle` | t10 / t10 / bold | 화면에 크게 표시되는 주요 제목 |
| `articleBody` | t5 / **t6** / regular | 게시물 · 콘텐츠 본문 (레시피 긴 글 후보) |
| `articleNote` | t4 / **t5** / regular | 주석 · 참고 사항 · 상세 리스트 |
| `t1Regular` … `t14Bold` | tN / tN / {Regular, Medium, Bold} — 14 × 3 = 42개 | t11 ~ t14 는 「sm breakpoint 이상에서만 권장」 |
| `t1StaticRegular` … `t14StaticBold` | static 크기 · 줄 높이 — 42개 | 글자 크기 조절에 반응하지 않음 |

자간(letter-spacing) 토큰은 없다 (`base.css` 에 `--seed-letter-spacing` 0건).

### 2-5. 모서리 (radius)

`--seed-radius-r0_5` 2px · `r1` 4px · `r1_5` 6px · `r2` 8px · `r2_5` 10px · `r3` 12px · `r3_5` 14px · `r4` 16px · `r5` 20px · `r6` 24px · `full` 9999px.

### 2-6. 그림자 (shadow)

| 토큰 | light | dark |
|---|---|---|
| `--seed-shadow-s1` | `0px 1px 4px 0px #00000014` | `0px 1px 4px 0px #00000080` |
| `--seed-shadow-s2` | `0px 2px 10px 0px #0000001a` | `0px 2px 10px 0px #000000ad` |
| `--seed-shadow-s3` | `0px 4px 16px 0px #0000001f` | `0px 4px 16px 0px #000c` |

### 2-7. 움직임 (전수 — 이 프로젝트는 시간 · 곡선을 이 토큰으로만 쓴다)

`base.css` 와 `all.css` 를 `--seed-duration-` · `--seed-timing-function-` 로 전수 검색한 결과다. 아래 15개가 전부다.

**시간 (duration) — 8개**

| 토큰 | 값 |
|---|---|
| `--seed-duration-d1` | 50ms |
| `--seed-duration-d2` | .1s (100ms) |
| `--seed-duration-d3` | .15s (150ms) |
| `--seed-duration-d4` | .2s (200ms) |
| `--seed-duration-d5` | .25s (250ms) |
| `--seed-duration-d6` | .3s (300ms) |
| `--seed-duration-color-transition` | `var(--seed-duration-d3)` = 150ms |
| `--seed-duration-pressed-scale` | `var(--seed-duration-d3)` = 150ms |

**곡선 (timing-function) — 7개**

| 토큰 | 값 |
|---|---|
| `--seed-timing-function-linear` | `cubic-bezier(0, 0, 1, 1)` |
| `--seed-timing-function-easing` | `cubic-bezier(.35, 0, .35, 1)` |
| `--seed-timing-function-enter` | `cubic-bezier(0, 0, .15, 1)` |
| `--seed-timing-function-exit` | `cubic-bezier(.35, 0, 1, 1)` |
| `--seed-timing-function-enter-expressive` | `cubic-bezier(.03, .4, .1, 1)` |
| `--seed-timing-function-exit-expressive` | `cubic-bezier(.35, 0, .95, .55)` |
| `--seed-timing-function-pressed-scale` | `cubic-bezier(0, 0, .15, 1)` |

**함께 쓰이는 것**

| 무엇 | 값 |
|---|---|
| 눌림 크기 `--seed-scale-s95` · `s97` · `s98` | .95 · .97 · .98 (`prefers-reduced-motion: reduce` 에서는 모두 1) |
| `--seed-feedback-scale-transition` | `scale var(--seed-duration-pressed-scale) var(--seed-timing-function-pressed-scale)` |
| keyframes (`base.css`) | `seed-enter` · `seed-exit` (변수 `--seed-enter-opacity` · `-translate-x` · `-translate-y` · `-scale` · `-rotate` 와 `--seed-exit-*` 로 조절) · `fade-in` · `fade-out` · `rotate` · `slide-x` · `progress-circle-head` · `progress-circle-tail` · `caret-blink` · `drawer-slide-from-bottom` · `drawer-slide-to-bottom` |

- 가장 긴 시간 토큰은 d6 = 300ms 다. 그보다 긴 토큰은 없다.
- 토큰이 아닌 시간이 recipe 안에 박혀 있는 예: `skeleton` 의 `animation-duration: 1.5s`. 다른 recipe 의 박힌 값은 전수 확인 못 함 — `skeleton.css` · `app-bar.css` · `chip-tabs.css` 만 열어 봄.

---

## 3. 제철밥상에서 본 빈자리 (W4 후보) — **모두 잠정**

설치본에서 확인한 사실만 적었다. **판정은 W3.5 에서 다시 한다.**

| # | 필요한 것 | 잠정 판정 | 근거 (본 파일) |
|---|---|---|---|
| (a) | 식재료 사진 카드 (사진 + 이름) | **조합하면 된다 (잠정)** — 카드 컴포넌트는 **없다** | `react/lib/components/index.d.ts` 79줄 · `css/recipes/` 89개에 `Card` 없음. 재료는 있음: `ImageFrame`(`ratio` · `borderRadius` · `fallback` · `stroke` — `ImageFrame.d.ts` · `image-frame.css`) + `Text`(`maxLines`) + `Grid`(`columns` · `gap` — `Grid.d.ts`) + `VStack`. 카드 전체를 누르는 영역 · 눌림 표현을 주는 전용 부품은 확인 못 함 — `Box` 의 `data-has-active-bg` 규칙(`base.css` 356행)만 봄 |
| (b) | 레시피 카드 (사진 + 이름 + 칼로리) | **조합하면 된다 (잠정)** — 두 길이 있다 | ① `List.Item` 한 줄: `Prefix`(사진) + `Content` > `Title`(이름) · `Detail`(칼로리) + `Suffix` (`List.d.ts` · `list-item.css` — 좌우 x4 · 위아래 x3). ② (a) 와 같은 조립 + `Badge`(`tone` · `variant` — `badge.d.ts`) 또는 `ImageFrameBadge` 로 칼로리 표시. 전용 「레시피 카드」는 없음 |
| (c) | 달 고르기 (1 ~ 12월 중 하나) | **그대로 있다 (잠정)** — 후보 4개, 달 전용 부품은 없다 | `ChipTabs`(`chip-tabs.d.ts` · `ChipTabs.d.ts` — 가로 줄 · `value` / `onValueChange`) · `Chip.RadioRoot` + `Chip.RadioItem`(`Chip.d.ts`) · `Tabs`(`tabs.d.ts`) · `SegmentedControl`(`segmented-control.d.ts` — variant 없음). `BottomSheet` 에 담는 길도 있음. **주의:** `ChipTabs` 의 고른 상태는 `bg-neutral-solid` 뿐 — 브랜드 색으로 고른 달을 보이려면 예외가 필요할 수 있다 (`chip-tabs.css` 84 ~ 121행). `DatePicker` · `WheelPicker` 가 「달만 고르기」를 지원하는지는 확인 못 함 — 두 d.ts 미열람 |
| (d) | 빈 화면 · 오류 화면 | **없다 (잠정)** — 조합해야 한다 | `EmptyState` · `ErrorState` · `Result` 류 이름이 export · recipe 어디에도 없음. `ContentPlaceholder` 는 회색 상자 + 그림 하나뿐이고 글 · 버튼 slot 이 없다 (`content-placeholder.css` · slot `root` · `asset`). 조립 재료: `VStack` + `Text` + `ActionButton`(다시 시도), 또는 화면 안 안내는 `Callout`(`tone="critical"`), 잠깐 알림은 `Snackbar`(`variant="critical"`). 빈 화면용 그림(일러스트)은 SEED 에 없음 — `ContentPlaceholder` 의 `type="food"` preset 그림이 유일한 후보 (`contentPlaceholderAssetPresetMap`, 그림 모양은 확인 못 함) |
| (e) | 상단 바 | **React 컴포넌트는 없다 · 스타일(recipe)은 있다 (잠정)** | `react/lib` · `react/src` 에서 `app-bar` · `appbar` · `appscreen` 검색 0건. `css/recipes/app-bar.{css,d.ts}` · `app-bar-main` · `app-screen` 은 있음 (variant · slot 은 1장 표). recipe 의 class 를 직접 붙여 조립할 수 있으나, root 가 `position: absolute` 이고 `--z-index-app-bar` 를 `app-screen` recipe 가 정의하므로 app-screen 구조를 함께 써야 한다. 이 recipe 를 감싼 컴포넌트를 내는 다른 SEED 패키지는 `app/node_modules/@seed-design/` 에 설치돼 있지 않다 (설치된 것: `css` · `react` · `dom-utils` · `react-*` headless 묶음) |

### 브랜드 색 기본값

SEED 의 brand 는 기본이 **당근 주황(carrot)** 이다 (`css/base.css`).

| 토큰 | light | dark |
|---|---|---|
| `--seed-color-bg-brand-solid` | carrot-600 `#f60` | carrot-700 |
| `--seed-color-bg-brand-solid-pressed` | carrot-700 `#e14d00` | carrot-800 |
| `--seed-color-bg-brand-weak` | carrot-100 `#fff2ec` | carrot-100 |
| `--seed-color-bg-brand-weak-pressed` | carrot-200 `#ffe8db` | carrot-200 |
| `--seed-color-fg-brand` | carrot-600 `#f60` | carrot-700 |
| `--seed-color-fg-brand-contrast` | carrot-700 `#e14d00` | carrot-700 |
| `--seed-color-fg-on-brand-solid` | static-white `#fff` | static-white |
| `--seed-color-stroke-brand-solid` | carrot-700 | carrot-700 |
| `--seed-color-stroke-brand-weak` | carrot-300 `#ffd5c0` | carrot-300 |

(dark 의 carrot 단계별 색값은 light 와 다르다 — dark 팔레트 hex 는 이 문서에 옮기지 않았다. `base.css` 813행 아래.)

- brand 를 쓰는 부품: `ActionButton` 의 `brandSolid`(기본 variant) · `brandOutline`, `Badge` 의 `tone="brand"`. 제철밥상의 브랜드 색을 주황이 아닌 것으로 정하면 위 9개 별칭을 다시 연결해야 한다 — **W4 후보** (SEED 팔레트 안에서는 green 100 ~ 1000 이 있다).
- 그 밖의 W4 후보가 될 수 있는 사실: 가장 긴 시간 토큰이 300ms (2-7) · 자간 토큰 없음 (2-4) · 카드 · 빈 화면 · 상단 바 컴포넌트 없음 (위 표).

### 확인 못 한 것

| 무엇 | 본 곳 / 안 본 곳 |
|---|---|
| 3.1.0 설치본과의 실제 차이 | 3.1.0 설치본이 없다. 옛 문서의 컴포넌트 목록과만 대조했다 |
| `Tabs` 가 12개 탭에서 가로 스크롤되는지 | `tabs.d.ts` 만 봄 · `tabs.css` 본문 미열람 |
| `DatePicker` · `WheelPicker` 의 달 단위 선택 | 두 컴포넌트의 d.ts 미열람 |
| `Divider` 의 기본 색 · 두께 | `Divider.d.ts`(props) 만 봄 · recipe 없음 |
| `ContentPlaceholder` preset 그림의 모양 | 이름(`type`)만 확인 · 렌더해 보지 않음 |
| recipe 안에 박힌 시간값 전수 | `skeleton.css` · `app-bar.css` · `chip-tabs.css` 만 열어 봄 |
| dark 팔레트 hex · alpha 팔레트 전 단계 hex | `base.css` 에 있으나 이 문서에 옮기지 않음 |
| 각 컴포넌트를 실제로 띄운 모습 | 이 문서는 d.ts · CSS 를 읽은 것이다. 렌더 확인은 하지 않았다 |
