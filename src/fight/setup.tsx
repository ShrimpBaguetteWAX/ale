import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import type { CardTemplate } from '@/chain/atomic'
import { FighterHoverCard, FighterPanel, type PanelFighter } from '@/components/FighterPanel'
import { HoverPopover, useHoverCard } from '@/components/HoverPopover'
import { fighterAvailable } from '@/dungeon/rules'
import { ageBonus, ageDays, ageNote } from '@/fighters/rules'
import { ageFactor, levelFactor } from '@/fight/scaling'
import {
  ELEMENTS,
  EMPTY_FILTER,
  NO_VERSUS,
  SORTS,
  STATUSES,
  VERSUS_SORTS,
  applyFilter,
  facetsOf,
  countActiveFilters,
  MARKERS,
  isFilterActive,
  markerIcon,
  type Element,
  type QualityRule,
  type RosterFilter,
  type Status,
} from '@/dungeon/filters'
import type { Matchup } from '@/fight/matchup'
import {
  weatherEffectText,
  weatherIsCalm,
  weatherLean,
  weatherTargets,
  type Weather,
} from '@/fight/weather'
import { byQuality, rarityRank, shineRank, type NftValue } from '@/dungeon/nftFighter'
import type { BattleFighter, RosterFighter } from '@/dungeon/types'
import {
  FILTER_STATS,
  GRADE_ICON,
  GRADE_LABEL,
  GRADE_ORDER,
  STAT_LABEL,
  elementBackground,
  isGradedStat,
  statIcon,
  fighterArt,
  fighterArtFallback,
  formatScaled,
  statDisplay,
  abilityColor,
  abilityName,
  abilityRarity,
  resolveAbilityDescription,
  RESISTANCE_FIELDS,
  type ClassTemplate,
  gradeStat,
  type StatGrade,
  elementIcon,
} from '@/tavern/fighterStats'
import { asset, ipfsImage } from '@/assets'
import { rarityColor } from '@/map/terrain'
import { usePhone } from '@/components/usePhone'
import { CodexSheet, PanelCodexSheet } from '@/fighters/CodexSheet'
import { useMedallions } from '@/fight/matchupStyle'
import { ELEMENT_RIM } from '@/fight/GildedCards'
import { useModal } from '@/components/useModal'
import { useSwipeToClose } from '@/components/useSwipeToClose'
import {
  combatFigures,
  gradeCombatScore,
  gradeDamagePerSecond,
  gradeSurvival,
  meanResistance,
  ROLE_LIST,
} from '@/fighters/derived'
import { useConfigStore } from '@/state/useConfig'
import { formatDecimals, NUM_LOCALE } from '@/format'
import { GameImg } from '@/components/GameImg'
import { AscStars, RosterCardFace, placeRibbon, type Ribbon } from '@/fighters/RosterCard'
import { DensitySeg, HolderRow, ViewSeg, figuresOf, type View } from '@/fighters/DeskRoster'
import { portraitCut } from '@/fighters/portraitFrame'
import { EmptyState } from '@/components/EmptyState'
import { useProgressive } from '@/components/useProgressive'
import { Link } from 'react-router-dom'

/**
 * The parts of a fight setup screen that the dungeon and the arena share.
 *
 * Both screens ask the same question — which five fighters, which crew card,
 * which weapon — and only differ in who is on the other side and what the
 * fight costs. Everything that answers the shared question lives here; what
 * makes a dungeon a dungeon (the difficulty ladder) or an arena an arena (the
 * defenders' power) stays in the screen that owns it.
 */

/** What a fighter detail overlay is showing. */
export type Detail = {
  kind: 'panel'
  panel: PanelFighter
  template?: ClassTemplate
  /** The player's own fighter behind the panel: a phone opens it as the codex page. */
  fighter?: RosterFighter
} | null

/** How long to keep asking the chain for the fight row before giving up. */
export const POLL_ATTEMPTS = 20
export const POLL_INTERVAL_MS = 700

/** Which picker tab is open. */
export type Tab = 'fighters' | 'crew' | 'weapon'

export const mid = (min: number, max: number) => Math.round((min + max) / 2)

/**
 * What a crew or weapon card grants, in the roster's own order.
 *
 * Damage and health first because they are what a player compares, then the
 * two timers and taunt. Every card carries all five — a card is a bundle of
 * bonuses rather than a fighter, so there is no such thing as one it does not
 * touch.
 */
const NFT_STATS: [string, string][] = [
  ['damage', 'DMG'],
  ['health', 'HP'],
  ['attackspeed', 'Cool'],
  ['initiative', 'Wind'],
  ['taunt', 'Taunt'],
]

/** What the crew and weapon plates show. */
type CardView = 'stats' | 'res' | 'ability'

const CARD_VIEWS: [CardView, string][] = [
  ['stats', 'Bonus'],
  ['res', 'Resistances'],
  ['ability', 'Ability'],
]

type CardSort = 'rarity' | 'damage' | 'health'

const CARD_SORTS: [CardSort, string][] = [
  ['rarity', 'Rarity & shine'],
  ['damage', 'Damage added'],
  ['health', 'Health added'],
]

/**
 * The same faces on a fighter, plus the one a card does not have.
 *
 * Stats, resistances and abilities are the three a crew card turns over, and
 * a fighter answers all three too. Combat is the fourth, because a fighter
 * has a level and an age scaling those stats and a card does not — what it
 * does is not readable off the roll the way a card's bonuses are.
 */
export type PickView = 'stats' | 'res' | 'combat' | 'ability'

const PICK_VIEWS: [PickView, string][] = [
  ['stats', 'Stats'],
  ['res', 'Res'],
  ['combat', 'Combat'],
  ['ability', 'Abilities'],
]

/**
 * A fighter's rolled stats, and which of them level and age grow.
 *
 * `apply_weather_and_age` multiplies health and damage before the first blow
 * and leaves the timers and taunt alone, so only two of the five carry the
 * factor. The same split the roster's own Stats tab makes.
 */
const PICK_STATS: [string, string, boolean][] = [
  ['damage', 'Damage', true],
  ['health', 'Health', true],
  ['attackspeed', 'Cooldown', false],
  ['initiative', 'Wind-up', false],
  ['taunt', 'Taunt', false],
]

/**
 * The one control that turns every card in a grid to the same face.
 *
 * Shared rather than repeated, because a picker is a picker: the grid on the
 * dungeon screen and the grid on the ascension screen are choosing between
 * the same fighters and should offer the same four readouts in the same
 * order under the same labels.
 */
/**
 * How much of each fighter the picker draws.
 *
 * `full` is the card this screen has always used — portrait, name, level,
 * age, matchup and a readout you can tab through. `compact` is the portrait,
 * the marker and the age bonus, and nothing else.
 *
 * Asked for by players, and the reason is the one the full card cannot
 * answer: choosing five out of sixty is a scanning job, and a card that
 * carries everything worth knowing about one fighter fits four to a row. The
 * three things kept are the three a roster is actually scanned by — what it
 * looks like, what you labelled it, and whether age has eaten it.
 */
export type PickDensity = 'full' | 'compact'

const DENSITY_KEY = 'al.pickdensity'
/*
   The phone's picker sheet keeps its own, and starts compact: it opens over
   the fight to fill one slot, and six fighters to a row is what lets a
   player see enough of the roster to choose without scrolling past it.
*/
const SHEET_DENSITY_KEY = 'al.pickdensity.sheet'

/**
 * Remembered across visits, and across the two screens that offer it.
 *
 * It is a preference about reading rather than a choice about this fight, so
 * re-asking every time the picker opens would make the switch a chore rather
 * than a setting. Not keyed by wallet, for the same reason: it is about the
 * person looking at the screen, not the account they are looking at.
 */
export function recallDensity(sheet = false): PickDensity {
  try {
    if (sheet) return localStorage.getItem(SHEET_DENSITY_KEY) === 'full' ? 'full' : 'compact'
    return localStorage.getItem(DENSITY_KEY) === 'compact' ? 'compact' : 'full'
  } catch {
    return sheet ? 'compact' : 'full'
  }
}

export function rememberDensity(density: PickDensity, sheet = false): void {
  try {
    localStorage.setItem(sheet ? SHEET_DENSITY_KEY : DENSITY_KEY, density)
  } catch {
    /* A blocked localStorage costs the setting, not the screen. */
  }
}

/**
 * The card size: My Fighters' icon switch, so the control looks and sits the
 * same on every list (left of what the cards show). 'full' is its Cards.
 */
export function PickDensitySwitch({
  density,
  onChange,
}: {
  density: PickDensity
  onChange: (density: PickDensity) => void
}) {
  return (
    <DensitySeg
      density={density === 'full' ? 'cards' : 'compact'}
      onChange={(d) => onChange(d === 'cards' ? 'full' : 'compact')}
    />
  )
}

export function PickViewSwitch({
  view,
  onChange,
}: {
  view: PickView
  onChange: (view: PickView) => void
}) {
  return (
    <div className="showtabs" role="group" aria-label="Readout">
      {PICK_VIEWS.map(([key, label]) => (
        <button
          type="button"
          key={key}
          className="showtabs__btn"
          aria-pressed={view === key}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

/** A rolled stat at the size the card prints it: the midpoint, scaled. */
function shownStat(f: RosterFighter, field: string, factor: number): number {
  const s = f.stats as unknown as Record<string, number>
  return statDisplay(s[`${field}_min`] * factor, s[`${field}_max`] * factor).value
}

/**
 * A grade arrow on a picker card's stat row.
 *
 * The same icons and the same grading My Fighters uses, so a fighter is marked
 * the same wherever it is being compared. Renders nothing for an ungraded stat
 * — taunt is a role, not a quality — so the caller does not have to know which
 * those are.
 */
function PickGrade({ grade }: { grade: StatGrade | null | undefined }) {
  if (!grade) return null
  return (
    <img
      className="grade cardstats__grade"
      src={GRADE_ICON[grade]}
      alt={GRADE_LABEL[grade]}
      title={GRADE_LABEL[grade]}
      width={12}
      height={12}
    />
  )
}

/* ---------- adapters into the shared panel ---------- */

/**
 * A roster fighter as the panel shows it: fielded, not stored.
 *
 * The numbers on the row are the roll, and nothing fights at its roll —
 * `apply_weather_and_age` multiplies health and damage by `level_mod ^ level`
 * and by `age_decay ^ (days²)` before the first blow. At the live 1.15 a
 * level 7 fighter hits for two and a half times what this screen used to
 * print, and a fortnight-old one for rather less than it. Both were being
 * shown raw, so the detail view disagreed with the card that opened it and
 * with the fight that followed.
 *
 * The grade arrows compare the roll against the class bands, with health
 * and damage taken after age (not level): an old fighter's arrows say what
 * it brings to the fight, and level would grade every levelled fighter gold.
 */
export function rosterPanel(
  f: RosterFighter,
  levelMod: number,
  ageDecay: number,
  now = Date.now(),
): PanelFighter {
  const s = f.stats
  const age = ageFactor(f.creation_date, ageDecay, now)
  const factor = levelFactor(s.level, levelMod) * age
  return {
    classname: f.classname,
    racename: f.racename,
    element: f.element,
    target: s.target,
    level: s.level,
    age: { bonus: ageBonus(f, ageDecay, now), days: ageDays(f, now), factor: age },
    health: {
      min: s.health_min * factor,
      max: s.health_max * factor,
      grade: mid(s.health_min, s.health_max) * age,
    },
    damage: {
      min: s.damage_min * factor,
      max: s.damage_max * factor,
      grade: mid(s.damage_min, s.damage_max) * age,
    },
    taunt: { min: s.taunt_min, max: s.taunt_max },
    attackspeed: { min: s.attackspeed_min, max: s.attackspeed_max },
    initiative: { min: s.initiative_min, max: s.initiative_max },
    res_gem: s.res_gem,
    res_metal: s.res_metal,
    res_air: s.res_air,
    res_fire: s.res_fire,
    res_nature: s.res_nature,
    res_neutral: s.res_neutral,
    abilities: s.abilities ?? [],
  }
}

/**
 * The crew and weapon templates behind an NFT fighter, crew first.
 *
 * A dungeon or arena row keeps them in `template_ids`; the catalogue names
 * them. Anything the catalogue does not know is left out rather than shown
 * as a bare number.
 */
export function nftCards(
  ids: readonly (number | string)[],
  catalogue: Map<number, CardTemplate> | undefined,
): CardTemplate[] {
  if (!catalogue) return []
  return ids
    .map((id) => catalogue.get(Number(id)))
    .filter((c): c is CardTemplate => !!c)
    .sort((a, b) => Number(b.schema === 'crew.worlds') - Number(a.schema === 'crew.worlds'))
}

/**
 * A standing NFT fighter, read the way your own is: named, and with no level.
 *
 * On chain it carries neither class nor race, so the plain battle panel
 * titled it with nothing, and a level it does not climb.
 */
export function enemyNftPanel(f: BattleFighter, base?: BaseRoll): PanelFighter {
  return {
    ...battlePanel(f, base),
    level: undefined,
    title: 'NFT Fighter',
    subtitle: `crew + weapon · ${f.element}`,
  }
}

/**
 * What an opponent's health and damage were before the fight scaled them.
 *
 * Straight off the row they were read from: a dungeon's standing team before
 * the difficulty multiplier, an arena's defenders before their own level and
 * age. The class bands describe a roll, so the roll is what the grade arrows
 * have to be given — grading the fielded figure marked every opponent in
 * every dungeon exceptional, because at difficulty 10 it is four times the
 * number the band was drawn around.
 */
export interface BaseRoll {
  health: number
  damage: number
}

export function battlePanel(f: BattleFighter, base?: BaseRoll): PanelFighter {
  return {
    classname: f.classname,
    racename: f.racename,
    element: f.element,
    target: f.target,
    level: f.level,
    /* Shown as fought with, graded as rolled — the same split the player's
       own fighters have had all along (see `rosterPanel`). */
    health: { min: f.health, grade: base?.health },
    damage: { min: f.damage, grade: base?.damage },
    taunt: { min: f.taunt },
    attackspeed: { min: f.attackspeed },
    initiative: { min: f.initiative },
    res_gem: f.res_gem,
    res_metal: f.res_metal,
    res_air: f.res_air,
    res_fire: f.res_fire,
    res_nature: f.res_nature,
    res_neutral: f.res_neutral,
    abilities: f.specialAbility ?? [],
  }
}/* ---------- portraits ---------- */

export function Portrait({
  element,
  classname,
  racename,
}: {
  element: string
  classname: string
  racename: string
}) {
  return (
    <span
      className="portrait portrait--slot"
      style={{ backgroundImage: `url('${elementBackground(element)}')` }}
    >
      <GameImg
        className="portrait__art"
        src={fighterArt({ classname, racename })}
        alt={`${classname} ${racename}`}
        loading="lazy"
        fallback={fighterArtFallback()}
      />
    </span>
  )
}

/* ---------- the versus line-up ---------- */

/**
 * The weather standing over the land, on one line.
 *
 * `apply_weather_and_age` runs before the first blow and before the level and
 * age scaling, so this is the first thing that happens to a fighter and
 * everything else compounds on top of it. It was on the screen nowhere.
 *
 * It is a strip rather than a panel because it is one fact, and the chain
 * already words it: `displayname` names the effect *and* who it falls on —
 * "-20 arcanist damage", "+15 gem fighter cooldown". Spelling that out again
 * in stat chips and a "falls on" line cost five rows to repeat one sentence.
 *
 * It carried a count of how many fighters on each side it reached, which
 * looked like the most useful thing on the row and was not: "5 of yours · 6
 * of the defenders" reads as a score without saying what is being scored, and
 * a number nobody can act on is worse than no number. The weather's effect on
 * the two teams belongs in the balance bar, where it can be felt rather than
 * counted.
 */
export function WeatherPanel({
  weather,
  /**
   * The hover text, which is not always wanted.
   *
   * On the dungeon and the arena the row is one line in a column of them and
   * the detail has nowhere else to go. The tournament shows its rolls as a
   * strip under the prize, where a tooltip that cannot be opened on a phone
   * is a promise to half the players — so that screen asks for them off.
   */
  tooltip = true,
  /**
   * The dungeon's desktop title line, where it sits beside the difficulty
   * stepper and takes the stepper's shape: a small-capitals label over the
   * roll itself, no box, its leading figure in the colour of what it does
   * to you. Who it falls on and that it changes daily are on the hover.
   */
  twin = false,
}: {
  weather: Weather | null | undefined
  tooltip?: boolean
  twin?: boolean
}) {
  if (!weather) return null

  const calm = weatherIsCalm(weather)
  const lean = weatherLean(weather)
  const icons = weatherStatIcons(weather)
  /*
     Three or more stats fold into a small grid, three to a row: a roll on
     every resistance carried six icons in a line and left its name no room.
  */
  const grid = icons.length >= 3

  /* The detail the strip drops, kept for anyone who hovers it. */
  const detail = calm
    ? 'This roll carries no effects.'
    : weather.weather_effects
        .map((e) => `${STAT_LABEL[e.statname] ?? prettyStatname(e.statname)} ${weatherEffectText(e)}`)
        .join(' · ')
  const targets = weatherTargets(weather)
  const falls = targets.length
    ? `Falls on ${targets.join(', ')}`
    : 'Falls on every fighter on the field'

  if (twin) {
    const name = weatherTitle(weather.displayname)
    /* "+15%", "-20%", "+3": the part of the name that is the change. */
    const lead = name.match(/^[+\-−]?\d+(?:\.\d+)?%?/)?.[0] ?? ''
    return (
      <div className={`weathertwin weathertwin--${lean}`} title={`${detail}. ${falls}. Changes daily.`}>
        <span className="weathertwin__label">Weather</span>
        <span className="weathertwin__line">
          <span className={`weathertwin__stats${grid ? ' is-grid' : ''}`}>
            {icons.map(({ src, label }) => (
              <img className="weathertwin__stat" key={label} src={src} alt={label} width={18} height={18} />
            ))}
          </span>
          <span className="weathertwin__name">
            {lead && <span className="weathertwin__lead">{lead}</span>}
            {name.slice(lead.length)}
          </span>
        </span>
      </div>
    )
  }

  return (
    <div
      className={`weather weather--${lean}`}
      title={tooltip ? `${detail}. ${falls}. Changes daily.` : undefined}
    >
      {/*
        The stats the roll touches, as their own icons. A generic weather
        glyph said only "this row is about weather", which the sentence beside
        it already says; the stat symbols say which numbers move, and that is
        what a player scans a row like this for.
      */}
      {!!icons.length && (
        <span className={`weather__stats${grid ? ' weather__stats--grid' : ''}`}>
          {icons.map(({ src, label }) => (
            <img
              className="weather__stat"
              key={label}
              src={src}
              alt={label}
              title={tooltip ? label : undefined}
              width={18}
              height={18}
            />
          ))}
        </span>
      )}
      <span className="weather__name">{weatherTitle(weather.displayname)}</span>
    </div>
  )
}

/** The element a resistance stat belongs to, or nothing. */
function resElement(statname: string): string | null {
  const m = /^res_([a-z]+)$/.exec(statname)
  return m ? m[1] : null
}

/**
 * A roll's name in the game's own capitalisation.
 *
 * The chain stores these in running prose — "-25% mystic health", "+15 gem
 * fighter cooldown" — where every other surface in the game writes Mystic,
 * Gem and Cooldown as proper terms. Title-casing the lot reads as a label
 * rather than a sentence fragment, which is what a row under a heading should
 * be. The joining words stay lower so it does not shout: "-40 Air Resistance
 * and +20 Nature Resistance".
 */
const LOWER = new Set(['and', 'or', 'the', 'a', 'an', 'of', 'to', 'per', 'in', 'on'])

function weatherTitle(name: string): string {
  return name
    .split(/(\s+)/)
    .map((word, i) => {
      if (!word.trim()) return word
      if (i > 0 && LOWER.has(word.toLowerCase())) return word.toLowerCase()
      /*
         The first character only. Reaching for the first *lowercase* letter
         instead turns "Altan" into "ALtan", and "+15" and "-20%" are left
         alone either way because they do not start with one.
      */
      return word.charAt(0).toUpperCase() + word.slice(1)
    })
    .join('')
}

/**
 * One icon per stat a roll touches, in the order the contract lists them.
 *
 * Resistances have no icon of their own in `icons/stats`, but each belongs to
 * an element that does — and the element icon is the one a player already
 * reads on every fighter card. Deduplicated, because a roll that moves the
 * same stat twice is still one stat moving.
 */
function weatherStatIcons(weather: Weather): { src: string; label: string }[] {
  const seen = new Set<string>()
  const out: { src: string; label: string }[] = []
  for (const e of weather.weather_effects) {
    if (seen.has(e.statname)) continue
    seen.add(e.statname)
    const el = resElement(e.statname)
    out.push({
      src: el ? elementIcon(el) : statIcon(e.statname),
      label: STAT_LABEL[e.statname] ?? prettyStatname(e.statname),
    })
  }
  return out
}

/** `res_fire` reads as "Fire res" rather than as a column name. */
function prettyStatname(statname: string): string {
  const el = resElement(statname)
  if (!el) return statname
  return el[0].toUpperCase() + el.slice(1) + ' res'
}


/**
 * What the elements do to one side's totals.
 *
 * The two figures beside a team's health and damage are the part of the
 * matchup the raw sums cannot say: how much of its damage survives the far
 * side's resistances, and how much of what is aimed at it is turned away.
 * They are the difference between a team that looks even on paper and one
 * that is about to lose, and until now the screen never mentioned them.
 */
export function Elemental({
  side,
  against,
  who,
}: {
  side: { landShare: number; blockShare: number; bonuses: number }
  /**
   * Ability firings the *other* side gets out of this one.
   *
   * Each header showed only what its own team's abilities did, which reads as
   * a scoreboard of one team's strengths rather than a matchup — and it is
   * the same asymmetry the fighter cards used to have. Both counts on both
   * sides means a header can be read without looking across at the other.
   */
  against: number
  who: string
}) {
  const land = Math.round(side.landShare * 100)
  const block = Math.round(side.blockShare * 100)
  return (
    <span className="elemental">
      <span
        className={`elemental__bit elemental__bit--${land >= 80 ? 'good' : land >= 55 ? 'fair' : 'poor'}`}
        title={`${who} land ${land}% of that damage once the other side's resistances are applied`}
      >
        <img src={asset("/assets/icons/swords.svg")} alt="" width={11} height={11} />
        {land}%
      </span>
      <span
        className={`elemental__bit elemental__bit--${block >= 45 ? 'good' : block >= 25 ? 'fair' : 'poor'}`}
        title={`${who} turn away ${block}% of the damage coming the other way`}
      >
        <img src={asset("/assets/icons/shield.svg")} alt="" width={11} height={11} />
        {block}%
      </span>
      {side.bonuses > 0 && (
        <span
          className="elemental__bit elemental__bit--bonus"
          title={`${side.bonuses} of ${who === 'You' ? 'your' : 'their'} ability firing${side.bonuses === 1 ? '' : 's'} that only this matchup allows, across the whole line-up — the crew-and-weapon fighter included`}
        >
          <img src={asset("/assets/icons/medal.svg")} alt="" width={11} height={11} />
          {side.bonuses}
        </span>
      )}
      {against > 0 && (
        <span
          className="elemental__bit elemental__bit--exposed"
          title={`${against} ability firing${against === 1 ? '' : 's'} the other side gets out of ${who === 'You' ? 'your' : 'their'} line-up`}
        >
          <img src={asset("/assets/icons/exclamation.svg")} alt="" width={11} height={11} />
          {against}
        </span>
      )}
    </span>
  )
}

/**
 * The same matchup figures as `Elemental`, as a line of text.
 *
 * Wider screens put this under each team's name instead of the coloured
 * pills: a label and a figure each, colour on the figure only. The count of
 * abilities the other side gets out of a line-up is left out; the cards
 * that switch them on still carry it.
 */
export function MatchupReadout({
  side,
  who,
}: {
  side: { landShare: number; blockShare: number; bonuses: number }
  who: string
}) {
  const land = Math.round(side.landShare * 100)
  const block = Math.round(side.blockShare * 100)
  return (
    <div className="readout">
      <span
        className="readout__bit"
        title={`${who} land ${land}% of that damage once the other side's resistances are applied`}
      >
        Lands <b className={`readout__v--${land >= 80 ? 'good' : land >= 55 ? 'fair' : 'poor'}`}>{land}%</b>
      </span>
      <span className="readout__bit" title={`${who} turn away ${block}% of the damage coming the other way`}>
        Blocks <b className={`readout__v--${block >= 45 ? 'good' : block >= 25 ? 'fair' : 'poor'}`}>{block}%</b>
      </span>
      {side.bonuses > 0 && (
        <span
          className="readout__bit"
          title={`${side.bonuses} of ${who === 'You' ? 'your' : 'their'} ability firing${side.bonuses === 1 ? '' : 's'} that only this matchup allows, across the whole line-up — the crew-and-weapon fighter included`}
        >
          Bonus abilities <b className="readout__v--bonus">+{side.bonuses}</b>
        </span>
      )}
    </div>
  )
}

/**
 * One fighter on the versus screen.
 *
 * Deliberately bigger than a picker tile: this is the line-up a player is
 * about to commit energy to, so the class art gets room to read as a
 * character rather than a thumbnail. The name plate sits over a scrim at the
 * foot of the art, which is what keeps the card legible whatever the
 * illustration behind it does.
 */
export function CombatCard({
  element,
  classname,
  racename,
  level,
  health,
  damage,
  side,
  art,
  badge,
  abilities,
  owner,
  onOpen,
  onRemove,
  dormant,
  preview,
  marker,
  selected,
  ascension,
}: {
  element: string
  classname: string
  racename: string
  level?: number
  health: number
  damage: number
  side: "mine" | "enemy"
  art?: string
  badge?: string
  /**
   * The two ability counts for this combatant, when there is an opposing
   * line to read them against.
   *
   * On the line-up rather than only in the picker because the sixth fighter
   * — the crew and weapon fused together — never passes through the picker at
   * all, and its abilities count towards the totals beside the bar. Without
   * this the balance bar's tally could not be reconciled with anything on
   * screen.
   */
  abilities?: { bonuses: number; bonusNames: string[]; exposure: number; exposureNames: string[] }
  /**
   * Whose fighter this is, when that is not obvious.
   *
   * A dungeon's team belongs to nobody, so this stays unset there. An arena's
   * defenders are other players' fighters, and which player is worth knowing
   * — you may be about to knock a friend off a land, or recognise the tag
   * that keeps beating you.
   */
  owner?: string
  /**
   * Open this combatant's details. Left out where the screen offers none —
   * a desktop Dungeon or Arena, whose hover card already says it all — and
   * the face is then a picture rather than a button that does nothing.
   */
  onOpen?: () => void
  /**
   * Take this combatant back out of the line-up, when it can be taken out.
   *
   * Unset on the opposing side and on anything not being chosen, so the
   * button exists only where it means something — but the *space* it takes
   * is reserved by the row (`--removerow`), so the cards on a side stay level
   * whether or not every slot in it happens to be filled.
   */
  onRemove?: () => void
  /** Picked out on a phone, where a tap selects rather than opens. */
  selected?: boolean
  /** How far it has been ascended, as stars at the card's foot. */
  ascension?: number
  /**
   * Why this fighter is on the card but not in the fight.
   *
   * The dungeon’s own NFT fighter only joins from a difficulty the
   * contract sets, and below it the card used to be dropped from the row
   * altogether — which tells a player nothing, and specifically not that
   * the dungeon has a sixth fighter waiting three difficulties up. Shown
   * greyed with the reason on it instead.
   */
  dormant?: string
  /**
   * The fighter's full read, shown beside the card while it is hovered.
   *
   * A function so it is only built when a pointer actually rests on the
   * card. Desktop with a mouse only; the click still opens the sheet.
   */
  preview?: () => { panel: PanelFighter; template?: ClassTemplate; cards?: CardTemplate[] }
  /**
   * The player's own marker on this fighter, beside the element mark.
   *
   * Only ever passed for the player's side — an opponent's markers are their
   * private labels — and only drawn on a desktop, where the card has the
   * width for a second badge in that corner.
   */
  marker?: string
}) {
  /*
     On a phone the ability counts move out from under the card and sit
     below it.

     They are a row on the plate, and the plate is the dark band painted
     over the bottom of the portrait — so on a 58px card those two little
     chips were costing a fifth of the artwork to say something a player
     reads once while choosing. Below the card the band gets that height
     back and the chips are easier to read for not being over a portrait.

     They cannot simply be positioned outside: `.combatcard__hit` is 124%
     of the card wide by design — that is what covers the wedges the skew
     leaves — so the card must go on clipping, and anything that escapes
     it has to be a sibling rather than a descendant.
  */
  const phone = usePhone()

  /*
     Always a row, whether or not there is anything to put in it.

     It used to appear only when `abilities` was given, and the NFT fighter
     is never given any - so its plate was one row shorter than the five
     beside it, and because the plate is anchored to the bottom of the card
     that shortfall came off the top: its name sat 15px lower than every
     other name in the line-up and its damage and health with it.

     A card in a line-up is read across the row, so the rows have to agree
     more than any one card has to be compact.
  */
  const counts = (
    <span className="combatcard__vs">
      {!!abilities && abilities.bonuses > 0 && (
        <span
          className="combatcard__vsbit combatcard__vsbit--bonus"
          title={`Fires here: ${abilities.bonusNames.join(', ')}`}
        >
          <img src={asset('/assets/icons/medal.svg')} alt="" width={10} height={10} />
          {abilities.bonuses}
        </span>
      )}
      {!!abilities && abilities.exposure > 0 && (
        <span
          className="combatcard__vsbit combatcard__vsbit--exposed"
          title={`Switches on for the other side: ${abilities.exposureNames.join(', ')}`}
        >
          <img src={asset('/assets/icons/exclamation.svg')} alt="" width={10} height={10} />
          {abilities.exposure}
        </span>
      )}
    </span>
  )

  /*
     The hover read. Opens after a short rest so sweeping the pointer along
     the line-up does not flicker through six popovers, and closes the moment
     the pointer leaves the card — or the page scrolls out from under it.
  */
  const hoverable = !!preview && !phone
  const { ref: slot, shown: hover, close: closeHover, handlers } = useHoverCard(
    preview,
    hoverable,
  )

  /*
     The HUD look (see matchupStyle): the fighter as the card it is in the
     fight (the gilded frame, the level in its diamond, the element, the
     name), the two figures below it, like a party frame. Same clicks, hover
     read and remove.
  */
  const hud = useMedallions()
  if (hud) {
    const medalFace = (
      <>
        <span
          className={`scard gcard gcard--${side}${ascension ? ' is-asc' : ''}`}
          style={{ '--ec': ELEMENT_RIM[element] ?? '#dfe3ee' } as React.CSSProperties}
        >
          <span className="gcard__frame">
            {/*
              The fighter on its element, as in My Fighters' cards: the portrait
              cut from the full art (portraitFrame) - the _avatar crops are
              stretched for some fighters. Art handed in (an NFT, a card) keeps
              its own cover.
            */}
            <span
              className="gcard__pic"
              style={
                element
                  ? {
                      backgroundImage: `url('${elementBackground(element)}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }
                  : undefined
              }
            >
              <GameImg
                className={art ? undefined : 'rocard__art'}
                style={art ? undefined : portraitCut(classname, racename)}
                src={art ?? fighterArt({ classname, racename })}
                alt={`${classname} ${racename}`}
                /* Not lazy, as RosterCardFace: a few dozen files, and a team is six. */
                decoding="async"
                fallback={fighterArtFallback()}
              />
            </span>
            {badge ? (
              <span className="gcard__lv gcard__lv--badge">
                <b>{badge}</b>
              </span>
            ) : (
              level !== undefined && level > 0 && (
                <span className="gcard__lv">
                  <b>{level}</b>
                </span>
              )
            )}
            {element && <img className="gcard__el" src={elementIcon(element)} alt={element} title={element} />}
            {!!marker && <img className="gcard__mk" src={markerIcon(marker)} alt={`Marked ${marker}`} title={`Marked ${marker}`} />}
          </span>
          <span className="gcard__name">{classname || racename || 'Fighter'}</span>
          <AscStars level={ascension ?? 0} />
        </span>
        {owner && <span className="medal__owner">{owner}</span>}
        <span className="medal__figs mono">
          <span>
            <img src={asset('/assets/icons/stats/damage.svg')} alt="" />
            {formatScaled(damage)}
          </span>
          <span>
            <img src={asset('/assets/icons/stats/health.svg')} alt="" />
            {formatScaled(health)}
          </span>
        </span>
        {counts}
      </>
    )
    return (
      <div
        className={`medal medal--${side}${dormant ? ' medal--dormant' : ''}${selected ? ' medal--selected' : ''}`}
        ref={slot}
        {...handlers}
      >
        {hover && (
          <HoverPopover anchor={hover.rect}>
            <FighterHoverCard fighter={hover.value.panel} template={hover.value.template} cards={hover.value.cards} />
          </HoverPopover>
        )}
        {onOpen ? (
          <button
            type="button"
            className="medal__hit"
            onClick={() => {
              closeHover()
              onOpen()
            }}
            title={hoverable ? undefined : `${classname} — details`}
            aria-label={`${classname} — details`}
          >
            {medalFace}
          </button>
        ) : (
          <span className="medal__hit">{medalFace}</span>
        )}
        {dormant && <span className="medal__dormant">{dormant}</span>}
        {onRemove && (
          <button
            type="button"
            className="medal__remove"
            onClick={onRemove}
            aria-label={`Remove ${classname || 'this fighter'} from your team`}
            title={`Remove ${classname || 'this fighter'} from your team`}
          >
            ×
          </button>
        )}
      </div>
    )
  }

  const cardFace = (
    <>
      <span className="combatcard__art">
        <GameImg
          className="combatcard__fighter"
          src={art ?? fighterArt({ classname, racename })}
          alt={`${classname} ${racename}`}
          loading="lazy"
          fallback={fighterArtFallback()}
        />
        {element && (
          <img
            className="combatcard__element"
            src={elementIcon(element)}
            alt={element}
            title={element}
            width={20}
            height={20}
          />
        )}
        {!!marker && !phone && (
          <img
            className="combatcard__marker"
            src={markerIcon(marker)}
            alt={`Marked ${marker}`}
            title={`Marked ${marker}`}
            width={18}
            height={18}
          />
        )}
        {badge && <span className="combatcard__badge">{badge}</span>}
        {level !== undefined && level > 0 && (
          <span className="combatcard__level">
            {/*
              The L is dropped on a phone. It is a sixth of the chip's width
              spent on a letter that the chip's own corner already says, and
              at six cards to a row that sixth is what put "L10" over the
              element mark opposite it.
            */}
            <span className="combatcard__levelL">L</span>
            {level}
          </span>
        )}
      </span>

      <span className="combatcard__plate">
        {/*
          Never empty.

          The plate is a grid, and a span with no text contributes no line
          box at all — so a nameless fighter loses a whole row and every
          other card in the line-up sits higher than it should. The
          dungeon's own NFT fighter is exactly that case:
          `getFighterFromNFT` leaves it with no class or race, because no
          crew row on chain carries either.
        */}
        <span className="combatcard__name">{classname || racename || 'Fighter'}</span>
        {owner && <span className="combatcard__owner">{owner}</span>}
        {/*
          Damage first, health second, here and everywhere else a pair of
          them is printed. Damage is what a player is choosing on - it is
          the number the elements move, the number the matchup badges
          qualify, and the one that decides whether a fighter belongs in
          this fight; health is how long it keeps doing it.
        */}
        <span className="combatcard__stats mono">
          <span className="combatcard__dmg">{formatScaled(damage)}</span>
          <span className="combatcard__hp">{formatScaled(health)}</span>
        </span>
        {/*
          Rendered whenever there is an opposing line to read, even when
          both counts are zero.

          The plate is what paints the dark band over the bottom of the
          art, so a card that dropped this row painted a shorter band than
          the ones beside it and the whole line-up looked ragged along the
          bottom. An empty row costs nothing to look at; an uneven band is
          immediately visible.
        */}
        {counts}
      </span>
    </>
  )

  return (
    <div className={`combatslot${selected ? ' combatslot--selected' : ''}`} ref={slot} {...handlers}>
      {hover && (
        <HoverPopover anchor={hover.rect}>
          <FighterHoverCard
            fighter={hover.value.panel}
            template={hover.value.template}
            cards={hover.value.cards}
          />
        </HoverPopover>
      )}
      {/*
        The elemental backdrop sits on the skewed card itself, not on the
        content inside it. The content is counter-skewed to keep the art
        upright, which leaves wedges of its own background uncovered at two
        corners however much bleed it is given; painting the backdrop on the
        parallelogram fills it exactly, by construction.
      */}
      <div
        className={`combatcard combatcard--${side}${dormant ? ' combatcard--dormant' : ''}`}
        style={{ backgroundImage: `url('${elementBackground(element)}')` }}
      >
      {onOpen ? (
        <button
          type="button"
          className="combatcard__hit"
          onClick={() => {
            closeHover()
            onOpen()
          }}
          /* The native tooltip would sit on top of the hover read. */
          title={hoverable ? undefined : `${classname} — details`}
          aria-label={`${classname} — details`}
        >
          {cardFace}
        </button>
      ) : (
        <span className="combatcard__hit">{cardFace}</span>
      )}

      {/*
         A child of the card, not of the artwork.

         `.combatcard__art` is 124% of the card wide - that overhang is what
         covers the wedges the lean leaves - so a strip spanning the art hung
         outside the card on both sides and the card clipped the ends off the
         words. Spanning the card instead means it spans what you can see.

         The counter-skew goes on a layer the size of the whole card rather
         than on the band, and that is what makes the words sharp. A skew
         displaces a line by its distance from the transform-origin, so a
         counter-skew only cancels the card's lean exactly when the two are
         taken about the same height. Sitting where it does, the band's own
         centre is 30px above the card's, which left the text translated
         2.62px sideways - two whole pixels and a smear across the third.
         A layer that fills the card shares its centre, so the two skews
         cancel to nothing. This is the arrangement `.combatcard__hit`
         already had, which is why the name below has always been sharper.
      */}
      {dormant && (
        <span className="combatcard__dormantlayer">
          <span className="combatcard__dormant">{dormant}</span>
        </span>
      )}
      </div>

      {/*
        The ability counts, under the card rather than on it.

        The row is rendered whether or not it has anything to say. It is
        what makes every slot in a line-up the same height, and a slot that
        skipped it grew to fill the row on its own — which is what the NFT
        fighter, alone in never being given counts, was doing.
      */}


      {/*
        Undo, at the thing it undoes.

        Taking a fighter out meant finding it again in the picker below and
        tapping it a second time — a list of a hundred, filtered and sorted
        for choosing rather than for finding one particular card, and on a
        phone it is not even on screen. The line-up is where a player decides
        somebody does not belong; the control belongs there too.

        A bar rather than a corner cross: at six cards to a row the card is
        58px wide on a phone, and a floating × over the artwork is both a
        smaller target and something to mistake for part of the portrait. It
        stays upright while the card leans, for the same reason the ability
        chips out here do — skewing a 20px bar shifts its edges by under a
        pixel while the card's bottom edge moves by six, so a matching lean
        would only look like a misalignment.
      */}
      {onRemove && (
        <button
          type="button"
          className="combatslot__remove"
          onClick={onRemove}
          aria-label={`Remove ${classname || 'this fighter'} from your team`}
          title={`Remove ${classname || 'this fighter'} from your team`}
        >
          <span aria-hidden="true">×</span>
          {/* The word is desktop-only: 58px does not hold it, and the cross
              on a red bar under a chosen fighter is not ambiguous. */}
          <span className="combatslot__removeword">Remove</span>
        </button>
      )}
    </div>
  )
}

/* ---------- filters ---------- */

/**
 * The filter bar, following the live site's controls rather than a search box.
 *
 * Element is a row of toggles because it is the one axis players think in
 * sets about — "show me fire and metal" — while class, race and status are
 * single choices and belong in pickers. Ability stays free text because it
 * genuinely is.
 */
/** A screen's own order (the Market's), with the direction flipped by the arrow beside it. */
export interface ScreenSort {
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
  /** Reversed, and the arrow that reverses it; left out where the order has one way only. */
  reversed?: boolean
  onFlip?: () => void
}

/* The sort's direction, the arrow My Fighters has beside its sort: every sorted list can turn round. */
function SortFlip({ asc, onFlip, className = 'drost__dir' }: { asc: boolean; onFlip: () => void; className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={onFlip}
      title={asc ? 'Reversed: tap for the usual order' : 'Tap to reverse the order'}
      aria-label={asc ? 'Order reversed' : 'Reverse the order'}
      aria-pressed={asc}
    >
      {asc ? '↑' : '↓'}
    </button>
  )
}

/** The sort's name as the toolbar wears it. */
function sortLabelOf(value: string): string {
  return [...VERSUS_SORTS, ...SORTS].find((o) => o.value === value)?.label ?? 'Sort'
}

export function RosterFilters({
  filter,
  onChange,
  roster,
  count,
  omit = [],
  versus,
  atLevelOne,
  onAtLevelOne,
  sheet,
  drop: dropProp = false,
  bar,
}: {
  filter: RosterFilter
  onChange: (f: RosterFilter) => void
  roster: RosterFighter[]
  /**
   * Open the filters as a panel floating over the cards, with Clear and
   * Done at its foot — the desktop tournament's picker. Elsewhere they open
   * in the page and push the cards down.
   */
  drop?: boolean
  /**
   * The level-1 lens, when the screen offers it.
   *
   * Both handlers or neither: without somewhere to put the answer the switch
   * would be a control that does nothing, so it is simply not rendered.
   */
  atLevelOne?: boolean
  onAtLevelOne?: (on: boolean) => void
  /**
   * What the fighters are being measured against, when there is an opponent.
   *
   * Its presence is what turns on the matchup controls and sorts: the roster
   * screen has nobody to compare to, and a filter that cannot change the
   * result is worse than a missing one. The tallies are shown beside the
   * controls so a player can see *why* a fighter scores badly here without
   * opening five enemy cards.
   */
  versus?: {
    elements: { name: string; count: number }[]
    classes: { name: string; count: number }[]
  }
  /**
   * Controls this screen has no use for.
   *
   * The roster and the market ask overlapping but not identical questions,
   * and a control that cannot change the result is worse than a missing one:
   * it looks like it works. The market drops `status` — every listing is
   * stamped "Market", so four of the five options match nothing and the fifth
   * matches everything — and `sort`, which it overrides with its own.
   */
  /**
   * How many fighters the filters are letting through, from the grid below.
   *
   * Beside the controls that decide it rather than above the grid it
   * describes: a filter with nothing on screen to say what it did is the
   * thing this number exists to prevent, and the controls are where a player
   * looks when the grid is shorter than they expected.
   */
  count?: { shown: number; total: number } | null
  omit?: ('status' | 'sort' | 'markers')[]
  /**
   * Drawn as the phone sheet's toolbar.
   *
   * One row instead of four: a Filters button that names what is switched
   * on and clears it, the sort as an icon, and the card size as an icon.
   * Everything else — the markers too — opens under it from Filters.
   *
   * The card size only where there are two sizes of card; and a screen that
   * orders by its own sorts (the market) hands them in as `sort`, drawn as
   * the same icon in place of the roster's.
   */
  sheet?: {
    density?: PickDensity
    onDensity?: (density: PickDensity) => void
    sort?: ScreenSort
    /** The filter panel itself, in place of the old fields when Filter is open; as `bar.filters`. */
    filters?: (close: () => void) => ReactNode
    /** What the full cards show (Default, Stats, Combat, Abilities): a line of the pinned bar, so it never scrolls away. */
    views?: ReactNode
  }
  /**
   * Drawn as My Fighters' desktop toolbar: what the cards show on the left,
   * then Filters, the sort and the card size on the right, one line — with
   * the filters dropping over the cards. `lead` and `tail` are the
   * caller's switches; this draws the rest between them.
   */
  bar?: {
    lead?: ReactNode
    tail?: ReactNode
    /** A screen that orders by its own sorts (the Market), in place of the roster's. */
    sort?: ScreenSort
    /**
     * The filter panel itself, dropped over the cards when Filters is open —
     * My Fighters' panel, handed in by the screen, which knows the count and
     * the matchup. Given `close` for its own "Show" button.
     */
    filters?: (close: () => void) => ReactNode
  }
}) {
  const drop = dropProp || !!bar
  const { classes, races } = useMemo(() => facetsOf(roster), [roster])

  /*
     Only markers this roster actually carries, counted.

     There are thirty in the vocabulary and a player uses two or three, so
     offering all of them is twenty-seven switches that match nothing — and
     the count doubles as the answer to "how many did I mark".
  */
  const usedMarkers = useMemo(() => {
    const counts = new Map<string, number>()
    for (const f of roster) {
      if (f.marker) counts.set(f.marker, (counts.get(f.marker) ?? 0) + 1)
    }
    return counts
  }, [roster])
  const set = (patch: Partial<RosterFilter>) => onChange({ ...filter, ...patch })

  /*
     The controls are folded away behind a button, and the markers are not.

     Nine controls and a matchup read-out is a screenful and a half before a
     single fighter is visible, on the screen whose whole job is showing
     fighters. This used to be a phone-only fold on the grounds that a desktop
     has the room — but room is not the same as use, and the row that is
     actually reached for is the markers: a player who has labelled a fighter
     is looking for that fighter, and everything else here is a way of
     describing one they have not found yet.

     So the markers stay out, at every width, and the rest is behind "More
     filters". The count of what is switched on rides on the button, because a
     hidden filter that is still filtering leaves a short grid with nothing on
     screen to explain it.
  */
  const [open, setOpen] = useState(false)
  const active = countActiveFilters(filter)
  const folded = !open

  const sortOptions = (
    <>
      {versus && (
        <optgroup label="Against this team">
          {VERSUS_SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </optgroup>
      )}
      {SORTS.map((s) => (
        <option key={s.value} value={s.value}>
          {s.label}
        </option>
      ))}
    </>
  )

  const toggleElement = (el: Element) =>
    set({
      elements: filter.elements.includes(el)
        ? filter.elements.filter((e) => e !== el)
        : [...filter.elements, el],
    })

  return (
    <>
    {sheet && (
      <div className="sheetbar">
        <div className={`sheetbar__filter${active > 0 ? ' sheetbar__filter--on' : ''}`}>
          <button
            type="button"
            className="sheetbar__main"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M1.5 3h13l-5 6v4.5l-3-1.5V9z" />
            </svg>
            {active > 0 ? (
              <span className="sheetbar__what">{filterSummary(filter)}</span>
            ) : (
              <>
                <span className="sheetbar__label">Filter</span>
                <span className="sheetbar__hint">
                  {omit.includes('markers') ? 'Element, class, race…' : 'Markers, element, class…'}
                </span>
              </>
            )}
          </button>
          {active > 0 ? (
            <button
              type="button"
              className="sheetbar__end"
              aria-label="Clear filters"
              onClick={() => onChange({ ...EMPTY_FILTER, sort: filter.sort })}
            >
              ✕
            </button>
          ) : (
            <button
              type="button"
              className="sheetbar__end"
              aria-hidden="true"
              tabIndex={-1}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? '▴' : '▾'}
            </button>
          )}
        </div>
        {/* The sort as an icon over a real select: the phone's own picker
            opens on a tap, with every option and the current one ticked. */}
        {!omit.includes('sort') && (
          <label className="sheetbar__icon" title="Sort by">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 2.5v11M2.5 11 5 13.5 7.5 11M11 13.5v-11M8.5 5 11 2.5 13.5 5" />
            </svg>
            <select aria-label="Sort by" value={filter.sort} onChange={(e) => set({ sort: e.target.value })}>
              {sortOptions}
            </select>
          </label>
        )}
        {!omit.includes('sort') && (
          <SortFlip className="sheetbar__icon sheetbar__dir" asc={!!filter.sortAsc} onFlip={() => set({ sortAsc: !filter.sortAsc })} />
        )}
        {sheet.sort && (
          <label className="sheetbar__icon" title="Order">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 2.5v11M2.5 11 5 13.5 7.5 11M11 13.5v-11M8.5 5 11 2.5 13.5 5" />
            </svg>
            <select aria-label="Order" value={sheet.sort.value} onChange={(e) => sheet.sort!.onChange(e.target.value)}>
              {sheet.sort.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        )}
        {sheet.sort?.onFlip && (
          <SortFlip className="sheetbar__icon sheetbar__dir" asc={!!sheet.sort.reversed} onFlip={sheet.sort.onFlip} />
        )}
        {sheet.density && sheet.onDensity && (
        <button
          type="button"
          className="sheetbar__icon sheetbar__icon--on"
          aria-label={sheet.density === 'compact' ? 'Compact cards, show full cards' : 'Full cards, show compact cards'}
          title={sheet.density === 'compact' ? 'Compact cards' : 'Full cards'}
          onClick={() => sheet.onDensity!(sheet.density === 'compact' ? 'full' : 'compact')}
        >
          {sheet.density === 'compact' ? (
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <rect x="1.5" y="1.5" width="3.6" height="3.6" rx=".8" />
              <rect x="6.2" y="1.5" width="3.6" height="3.6" rx=".8" />
              <rect x="10.9" y="1.5" width="3.6" height="3.6" rx=".8" />
              <rect x="1.5" y="6.2" width="3.6" height="3.6" rx=".8" />
              <rect x="6.2" y="6.2" width="3.6" height="3.6" rx=".8" />
              <rect x="10.9" y="6.2" width="3.6" height="3.6" rx=".8" />
              <rect x="1.5" y="10.9" width="3.6" height="3.6" rx=".8" />
              <rect x="6.2" y="10.9" width="3.6" height="3.6" rx=".8" />
              <rect x="10.9" y="10.9" width="3.6" height="3.6" rx=".8" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <rect x="1.5" y="1.5" width="5.8" height="13" rx="1.2" />
              <rect x="8.7" y="1.5" width="5.8" height="13" rx="1.2" />
            </svg>
          )}
        </button>
        )}
        {sheet.views && <div className="sheetbar__views">{sheet.views}</div>}
      </div>
    )}
    {bar && (
      <div className="pickbar">
        {bar.lead}
        <span className="pickbar__sp" />
        {count && count.shown < count.total && (
          <span className="pickbar__count">
            <b className="mono">{count.shown}</b> of {count.total}
          </span>
        )}
        <button
          type="button"
          className={`drost__tool${open || active > 0 ? ' is-on' : ''}`}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 5h18l-7 8v5l-4 2v-7z" />
          </svg>
          Filters
          {active > 0 && <em>{active}</em>}
        </button>
        {active > 0 && (
          <button
            type="button"
            className="drost__dir"
            aria-label="Clear filters"
            title="Clear filters"
            onClick={() => onChange({ ...EMPTY_FILTER, sort: filter.sort })}
          >
            ✕
          </button>
        )}
        {!omit.includes('sort') && (
          <label className="drost__tool pickbar__sort">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4" />
            </svg>
            <small>Sort</small> {sortLabelOf(filter.sort)}
            <span className="pickbar__caret" aria-hidden="true">
              ▾
            </span>
            <select aria-label="Sort by" value={filter.sort} onChange={(e) => set({ sort: e.target.value })}>
              {sortOptions}
            </select>
          </label>
        )}
        {!omit.includes('sort') && <SortFlip asc={!!filter.sortAsc} onFlip={() => set({ sortAsc: !filter.sortAsc })} />}
        {bar.sort && (
          <label className="drost__tool pickbar__sort">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4" />
            </svg>
            <small>Sort</small> {bar.sort.options.find((o) => o.value === bar.sort!.value)?.label}
            <span className="pickbar__caret" aria-hidden="true">
              ▾
            </span>
            <select aria-label="Sort by" value={bar.sort.value} onChange={(e) => bar.sort!.onChange(e.target.value)}>
              {bar.sort.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        )}
        {bar.sort?.onFlip && <SortFlip asc={!!bar.sort.reversed} onFlip={bar.sort.onFlip} />}
        {bar.tail}
      </div>
    )}
    {drop && !folded && <div className="filters__dropshade" onClick={() => setOpen(false)} />}
    {bar?.filters && !folded && bar.filters(() => setOpen(false))}
    {sheet?.filters && !folded && sheet.filters(() => setOpen(false))}
    {(!drop || !folded) && !bar?.filters && !sheet?.filters && (
    <div className={drop ? 'filters__drop' : 'filters__inpage'}>
    <div className={`filters${folded ? ' filters--folded' : ''}${sheet ? ' filters--sheet' : ''}`}>

      {/*
         Markers first, because a player who has labelled a fighter is
         looking for that fighter, and every other control here is a way of
         describing one you have not found yet.

         Offered only where the roster is your own — a marker is private,
         and a market listing carries none, so on those tabs it would be a
         row of switches that match nothing.
      */}
      {!omit.includes('markers') && usedMarkers.size > 0 && (
        <div
          className="filters__markers filters__keep"
          role="group"
          aria-label="Marker"
        >
          {MARKERS.filter((m) => usedMarkers.has(m)).map((m) => (
            <button
              type="button"
              key={m || 'none'}
              className="markbtn"
              aria-pressed={filter.markers.includes(m)}
              onClick={() =>
                set({
                  markers: filter.markers.includes(m)
                    ? filter.markers.filter((x) => x !== m)
                    : [...filter.markers, m],
                })
              }
              title={`${m} — ${usedMarkers.get(m)} fighter${usedMarkers.get(m) === 1 ? '' : 's'}`}
            >
              <img src={markerIcon(m)} alt={m} />
              <span className="markbtn__count">{usedMarkers.get(m)}</span>
            </button>
          ))}
        </div>
      )}

      {!sheet && (
      <div className="filters__foot filters__keep">
        <button
          type="button"
          className="filters__toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="filters__togglelabel">
            {open ? 'Fewer filters' : 'More filters'}
          </span>
          {active > 0 && <span className="filters__badge">{active}</span>}
          <span className="filters__chev" aria-hidden="true">
            {open ? '▴' : '▾'}
          </span>
        </button>
        {/*
           The sort stays out here rather than inside the panel.

           Which order the grid is in is not a filter — it is how the player
           reads what is left after filtering, and it is wanted as often with
           the panel shut as open. Folded away it could only be reached by
           opening the whole panel and shutting it again.
        */}
        {!omit.includes('sort') && (
          <label className="field field--sort filters__keep">
            <span className="field__label">Sort by</span>
            <select
              className="input"
              value={filter.sort}
              onChange={(e) => set({ sort: e.target.value })}
            >
              {sortOptions}
            </select>
          </label>
        )}

        {count && (
          <p className="faint picker__count">
            Showing {count.shown} of {count.total}
          </p>
        )}
      </div>
      )}

      <div className="filters__elements" role="group" aria-label="Element">
        {ELEMENTS.map((el) => (
          <button
            type="button"
            key={el}
            className="elembtn"
            aria-pressed={filter.elements.includes(el)}
            onClick={() => toggleElement(el)}
            title={el}
          >
            <img src={elementIcon(el)} alt={el} />
          </button>
        ))}
      </div>

      <div className="filters__row">
        <label className="field">
          <span className="field__label">Class</span>
          <select
            className="input"
            value={filter.classname}
            onChange={(e) => set({ classname: e.target.value })}
          >
            <option value="">Any</option>
            {classes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Race</span>
          <select
            className="input"
            value={filter.racename}
            onChange={(e) => set({ racename: e.target.value })}
          >
            <option value="">Any</option>
            {races.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>

        {!omit.includes('status') && (
          <label className="field">
            <span className="field__label">Status</span>
            <select
              className="input"
              value={filter.status}
              onChange={(e) => set({ status: e.target.value as Status })}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        )}

        {onAtLevelOne && (
          /*
             The same lens the roster has, for the same reason.

             Health and damage are fought with at `level_mod ^ level`, so the
             figures on the cards — and the sorts that rank them — put a
             levelled fighter above a better roll every time. Holding the
             exponent at 1 answers "which of these rolled well", which is the
             question when a team is being built out of a mixed roster.
          */
          <div className="field">
            <span className="field__label">Compare</span>
            <div className="showtabs" role="group" aria-label="Compare">
              <button
                type="button"
                className="showtabs__btn"
                aria-pressed={!!atLevelOne}
                onClick={() => onAtLevelOne(!atLevelOne)}
                title="Show every fighter as it would be at level 1, so rolls can be compared across levels"
              >
                At level 1
              </button>
            </div>
          </div>
        )}

        <label className="field field--grow">
          <span className="field__label">Ability</span>
          <input
            className="input"
            placeholder="Search ability names"
            value={filter.ability}
            onChange={(e) => set({ ability: e.target.value })}
          />
        </label>

        {isFilterActive(filter) && (
          <button
            type="button"
            className="btn btn--ghost btn--sm filters__clear"
            onClick={() => onChange({ ...EMPTY_FILTER, sort: filter.sort })}
          >
            Clear
          </button>
        )}
      </div>

      {/*
        The matchup controls.

        The elemental system decides a great deal of a fight and the setup
        screen never mentioned it: damage is cut by the defender's resistance
        to the attacker's element, and a good many abilities only fire against
        a particular class, race or element. So the same fighter is excellent
        against one dungeon and useless against the next, and nothing on its
        card says which. These ask the three questions that answer separately
        - who can hurt them, who can survive them, whose abilities fire.
      */}
      {versus && (
        <div className="matchupbar">
          <p className="matchupbar__who">
            <span className="matchupbar__label">They field</span>
            {versus.elements.map((e) => (
              <span className="matchupbar__tally" key={e.name} title={e.name}>
                <img src={elementIcon(e.name)} alt={e.name} width={14} height={14} />
                {e.count}
              </span>
            ))}
            {versus.classes.length > 0 && (
              <span className="matchupbar__classes">
                {versus.classes.map((c) => `${c.count}\u00d7 ${c.name}`).join(' \u00b7 ')}
              </span>
            )}
          </p>

          <div className="filters__row">
            <VersusFloors filter={filter} onChange={onChange} />
          </div>
        </div>
      )}

    </div>

    {/*
       The roll-quality rules, on every screen that picks a fighter.

       Written for the market and left there, then given to the roster, and
       missing from the one screen where the question is sharpest: this is
       where a team is chosen, and "damage green or better" is the whole of
       what a player is doing when they scroll a roster of sixty.

       Beside `.filters` rather than inside it, which is where the other two
       screens already put it. `.filters select.input` sets a full width that
       out-specifies the rule sizing these two selects, so nested they came
       out stacked one per line.

       Folded with the rest, though — it is one of the filters, and being a
       sibling for a styling reason is not a reason to leave it on screen
       when they are all put away. Hidden by not rendering rather than by
       the fold's CSS, which can only reach children of `.filters`.
    */}
    {!folded && <QualityFilters filter={filter} onChange={onChange} />}
    {drop && (
      <div className="filters__dropfoot">
        {active > 0 && (
          <button type="button" className="filters__dropclear" onClick={() => onChange({ ...EMPTY_FILTER, sort: filter.sort })}>
            Clear
          </button>
        )}
        <button type="button" className="btn btn--sm filters__dropdone" onClick={() => setOpen(false)}>
          Done
        </button>
      </div>
    )}
    </div>
    )}
    </>
  )
}

/**
 * What is switched on, in a few words, for the sheet's Filters button:
 * "Fire · Tactician". Each filter by its value where that is short, and by
 * its name where it is not.
 */
function filterSummary(f: RosterFilter): string {
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
  const parts: string[] = []
  if (f.markers.length) parts.push(f.markers.length === 1 ? `${cap(f.markers[0] || 'Unmarked')} marker` : `${f.markers.length} markers`)
  if (f.elements.length) parts.push(f.elements.map(cap).join(', '))
  if (f.roles?.length) parts.push(f.roles.length === 1 ? (ROLE_LIST.find((r) => r.key === f.roles![0])?.name ?? 'Role') : `${f.roles.length} roles`)
  if (f.classname) parts.push(f.classname)
  if (f.racename) parts.push(f.racename)
  if (f.status !== 'All') parts.push(f.status)
  if (f.ability) parts.push(`"${f.ability}"`)
  if (f.levelReady) parts.push('Level ready')
  if ((f.qualities?.length ?? 0) > 0) parts.push(`${f.qualities.length} stat rule${f.qualities.length === 1 ? '' : 's'}`)
  if ((f.versus?.offense ?? 0) > 0 || (f.versus?.defense ?? 0) > 0 || (f.versus?.bonuses ?? 0) > 0) parts.push('Matchup')
  return parts.join(' · ')
}

/* ---------- filtering on how well a fighter rolled ---------- */

/**
 * Stat-quality floors, stacked.
 *
 * The market's own filter, and the one the roster never needed: everything
 * above narrows *which* fighters are listed, this narrows how good they are.
 * Rules are added one at a time and AND together, so "green damage" and "at
 * least average fire resistance" is one search rather than two.
 */
/**
 * Stat floors, stacked.
 *
 * The market's own filter, and the one the roster never needed: everything
 * above narrows *which* fighters are listed, this narrows how good they are.
 * Rules AND together, so "green damage" and "at least 40 taunt" is one search
 * rather than two passes.
 *
 * The second control changes shape with the stat, because the stats do not
 * all answer the same way. Ten of them have a grade and take one; taunt does
 * not and takes a number. Putting taunt in its own bar said they were
 * different questions, and to a buyer they are the same question with
 * different units.
 */
/**
 * Why the two ungraded stats take a number rather than an arrow.
 *
 * Worth saying: a player who has learnt to read the arrows would otherwise
 * read their absence here as an omission rather than as the point.
 */
function numberNote(stat: string): string {
  return stat === 'age'
    ? 'Condition rather than a roll: +100% is untouched, 0% has lost half its stats.'
    : 'Taunt has no quality arrow — high suits a tank, low keeps a fighter out of the way — so it takes a number instead.'
}

export function QualityFilters({
  filter,
  onChange,
}: {
  filter: RosterFilter
  onChange: (f: RosterFilter) => void
}) {
  const rules = filter.qualities ?? []
  const [stat, setStat] = useState(FILTER_STATS[0].field)
  const [grade, setGrade] = useState<StatGrade>('green-up')
  /* Taunt and age live on different scales, so the box starts somewhere
     useful for whichever is picked rather than on one number for both. */
  const [value, setValue] = useState('40')

  const graded = isGradedStat(stat)
  const label = (field: string) =>
    FILTER_STATS.find((g) => g.field === field)?.label ?? field

  const add = () => {
    const min: StatGrade | number = graded
      ? grade
      : Math.max(0, Math.floor(Number(value) || 0))
    /* One rule per stat: two floors on the same stat is just the higher one. */
    const kept = rules.filter((r) => r.stat !== stat)
    onChange({ ...filter, qualities: [...kept, { stat, min }] })
  }

  const drop = (rule: QualityRule) =>
    onChange({ ...filter, qualities: rules.filter((r) => r.stat !== rule.stat) })

  return (
    <div className="qfilter">
      <div className="qfilter__add">
        {/*
          "Roll" alone on a phone. Spelled out the label wrapped to two lines
          and took fifty pixels to name a hundred and forty of controls, which
          came off the two selects it was naming — and "Roll ≥ Good for this
          class" is the same sentence with the same meaning.
        */}
        <span className="qfilter__lead">
          Roll<span className="qfilter__leadLong"> quality</span>
        </span>

        <select
          className="input qfilter__stat"
          value={stat}
          onChange={(e) => {
            const next = e.target.value
            setStat(next)
            if (!isGradedStat(next)) setValue(next === 'age' ? '80' : '40')
          }}
          aria-label="Stat"
        >
          {FILTER_STATS.map((g) => (
            <option key={g.field} value={g.field}>
              {g.label}
            </option>
          ))}
        </select>

        {/*
          "at least" in full where there is room for it, the symbol where
          there is not — a phone spends a third of this row on two words that
          the comparison either side of them already implies.
        */}
        <span className="qfilter__at">
          <span className="qfilter__atLong">at least</span>
          <span className="qfilter__atShort" aria-hidden="true">
            ≥
          </span>
        </span>

        {graded ? (
          <select
            className="input qfilter__grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value as StatGrade)}
            aria-label="Minimum grade"
          >
            {/* Best first: the useful end of the scale is the top of it. */}
            {[...GRADE_ORDER].reverse().map((g) => (
              <option key={g} value={g}>
                {/* "for this class" goes without saying in a filter over one class's rolls, and it cut the option off. */}
                {GRADE_LABEL[g].replace(' for this class', '')}
              </option>
            ))}
          </select>
        ) : (
          <input
            className="input qfilter__num"
            type="number"
            /* Age bonus runs down to -100, so this one is not floored at 0. */
            min={stat === 'age' ? -100 : 0}
            inputMode="numeric"
            value={value}
            /* Also the note beside it, which a phone has no room to print. */
            aria-label={`Minimum ${label(stat)}. ${numberNote(stat)}`}
            title={numberNote(stat)}
            onChange={(e) => setValue(e.target.value)}
          />
        )}

        <button type="button" className="btn btn--ghost btn--sm" onClick={add}>
          Add
        </button>

        {!graded && <span className="qfilter__note">{numberNote(stat)}</span>}
      </div>

      {rules.length > 0 && (
        <div className="qfilter__rules">
          {rules.map((r) => (
            <button
              type="button"
              className="qfilter__rule"
              key={r.stat}
              onClick={() => drop(r)}
              title="Remove this rule"
            >
              {typeof r.min === 'number' ? (
                <span className="qfilter__min mono">
                  {r.min}
                  {r.stat === 'age' ? '%+' : '+'}
                </span>
              ) : (
                <img className="qfilter__arrow" src={GRADE_ICON[r.min]} alt="" />
              )}
              {label(r.stat)}
              <span className="qfilter__x" aria-hidden="true">
                ×
              </span>
            </button>
          ))}
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => onChange({ ...filter, qualities: [] })}
          >
            Clear
          </button>
        </div>
      )}
    </div>
  )
}

/* ---------- the roster ---------- */

export function FighterGrid({
  roster,
  filter,
  ageDecay,
  teamIds,
  full,
  onCount,
  levelMod = 1,
  atLevelOne = false,
  matchups,
  onToggle,
  onInspect,
  density: heldDensity,
  onDensity,
  view: heldView,
  rows,
}: {
  roster: RosterFighter[] | null
  filter: RosterFilter
  ageDecay: number
  /** Show and rank every fighter as it would be at level 1. */
  atLevelOne?: boolean
  /**
   * Per-level growth, so the card can show a fighter as it will be fielded.
   *
   * Defaults to 1 — no growth — rather than being required, so a caller with
   * no battle config loaded shows stored stats instead of nothing at all.
   */
  levelMod?: number
  /**
   * How each fighter fares against the team on the other side.
   *
   * Shown on every card rather than only when filtered on, because the point
   * is to make the elemental system visible - a player who has to switch a
   * filter on to discover that half their roster cannot hurt this dungeon has
   * already been failed by the screen.
   */
  matchups?: Map<number, Matchup>
  teamIds: number[]
  full: boolean
  /**
   * How many fighters survived the filter, for whoever wants to say so.
   *
   * The count belongs beside the filters that decide it, and the filters are
   * a sibling of this grid rather than its parent — so it is reported rather
   * than rendered here. Only this component can answer it: the filtering
   * needs the age curve, the level curve and the matchups, and a second
   * caller working it out from `filter` alone would print a different number
   * the moment an age or quality rule is on.
   */
  onCount?: (shown: number, total: number) => void
  onToggle: (f: RosterFighter) => void
  /** Open a fighter's details; left out where the screen offers none. */
  onInspect?: (f: RosterFighter) => void
  /**
   * The card size, when the caller keeps it.
   *
   * The phone's picker sheet puts the switch in its own toolbar, beside the
   * filters, so it holds the setting and this grid only reads it — and
   * leaves its own switch out.
   */
  density?: PickDensity
  onDensity?: (density: PickDensity) => void
  /**
   * What every card shows, when the caller keeps it — the desktop toolbar
   * puts the switch in its own line, beside the filters, and this grid then
   * draws no switches of its own.
   */
  view?: PickView
  /**
   * My Fighters' card in place of the full card. The screen draws it — it
   * holds the card's view and the figures — and the grid keeps the filter,
   * the order and who is in the team. `switch` is that view's switch, for a
   * grid that draws its own toolbar (a phone's sheet).
   */
  rows?: {
    render: (f: RosterFighter, state: { inTeam: boolean; blocked: boolean; reason?: string }) => ReactNode
    switch?: ReactNode
  }
}) {
  /* Which face every card shows, until one is turned over on its own. */
  const [ownView] = useState<PickView>('combat')
  const view = heldView ?? ownView
  /* Read once here rather than in every card: a grid is 150 of them. */
  const phone = usePhone()
  /* How much of each fighter to draw, remembered from last time. */
  const [ownDensity, setOwnDensity] = useState<PickDensity>(recallDensity)
  const density = heldDensity ?? ownDensity
  const chooseDensity = (next: PickDensity) => {
    setOwnDensity(next)
    rememberDensity(next)
  }

  const classes = useConfigStore((st) => st.classes)
  const fightersConfig = useConfigStore((st) => st.fighters)
  /* The holder's own view, where the screen does not keep one. */
  const [holderView, setHolderView] = useState<View>('default')
  const [holderNow] = useState(() => Date.now())
  const defaultHolder = (f: RosterFighter, state: { inTeam: boolean; blocked: boolean; reason?: string }) => (
    <HolderRow
      f={f}
      fig={figuresOf(f, classes.get(f.classname), fightersConfig, levelMod, ageDecay, holderNow, !!atLevelOne)}
      view={holderView}
      now={holderNow}
      inTeam={state.inTeam}
      blocked={state.blocked}
      reason={state.reason}
      onClick={() => {
        if (state.inTeam || !state.blocked) onToggle(f)
      }}
      note={matchups ? <VersusBadges matchup={matchups.get(f.fighter_id)} /> : undefined}
    />
  )
  const shown = useMemo(
    () =>
      roster
        ? applyFilter(
            roster,
            filter,
            ageDecay,
            undefined,
            /* The class bands: the role and the quality floors are graded against them, and without them hide nothing. */
            classes,
            matchups,
            levelMod,
            atLevelOne,
          )
        : [],
    [roster, filter, ageDecay, classes, matchups, levelMod, atLevelOne],
  )
  /* A thousand fighters are drawn as the list is scrolled, not all before it moves. */
  const { shown: drawn, more } = useProgressive(shown, { id: 'fightergrid' })

  /* Reported after render, never during one, so the filters redraw with the
     new number rather than this grid re-entering its own render. */
  const total = roster?.length ?? 0
  const kept = shown.length
  useEffect(() => {
    onCount?.(kept, total)
  }, [kept, total, onCount])

  if (!roster) {
    return (
      <div className="fightergrid">
        {Array.from({ length: 10 }, (_, i) => (
          <div className="skeleton fightercard fightercard--loading" key={i} />
        ))}
      </div>
    )
  }

  if (shown.length === 0) {
    return roster.length === 0 ? (
      <EmptyState
        action={
          <Link className="btn btn--primary btn--sm" to="/map">
            Find a tavern on the map
          </Link>
        }
      >
        No fighters in this wallet yet. Recruits are hired at a tavern.
      </EmptyState>
    ) : (
      <EmptyState>No fighters match those filters.</EmptyState>
    )
  }

  return (
    <>
      {/*
        One readout for every card at once, as on the roster and the card
        tabs. Comparing forty fighters on fire resistance is what a grid is
        for, and per-card tabs make that forty taps.
      */}
      {/* The count used to sit here and now rides with the filters that
          decide it, which leaves this row to the two switches: what the
          cards show on the left, how big they are on the right. */}
      {heldView === undefined && (!onDensity || density === 'full') && (
        <div className="picker__countrow">
          {/* The readout switch is what the compact card does not have, so it
              goes away with the thing it controls rather than sitting there
              changing nothing. */}
          {!onDensity && <PickDensitySwitch density={density} onChange={chooseDensity} />}
          {density === 'full' && (rows ? rows.switch : <ViewSeg view={holderView} onChange={setHolderView} />)}
        </div>
      )}
      {density === 'full' ? (
        /* My Fighters' own list, in its own wrapper, so the cards are drawn exactly as there. */
        <div className={`drost pickdrost${phone ? ' drost--phone drost--stack' : ''}`}>
        <div className="drost__holders">
          {drawn.map((f) => {
            const state = fighterAvailable(f)
            const inTeam = teamIds.includes(f.fighter_id)
            return (
              <Fragment key={f.fighter_id}>
                {(rows?.render ?? defaultHolder)(f, {
                  inTeam,
                  blocked: !state.available || (full && !inTeam),
                  reason: state.available ? (full && !inTeam ? 'Team full' : undefined) : state.reason,
                })}
              </Fragment>
            )
          })}
          {more}
        </div>
        </div>
      ) : (
      <div
        className={`fightergrid${density === 'compact' ? ' fightergrid--compact' : ''}`}
      >
        {drawn.map((f) => {
          const state = fighterAvailable(f)
          const inTeam = teamIds.includes(f.fighter_id)
          return (
            <PickCard
              key={f.fighter_id}
              fighter={f}
              ageDecay={ageDecay}
              levelMod={levelMod}
              atLevelOne={atLevelOne}
              matchup={matchups?.get(f.fighter_id)}
              picked={inTeam}
              view={view}
              density={density}
              blocked={!state.available || (full && !inTeam)}
              blockedNote={state.available ? undefined : state.reason}
              tick={inTeam ? 'In team' : undefined}
              hint={
                state.available
                  ? inTeam
                    ? 'Remove from team'
                    : full
                      ? 'Your team is full'
                      : 'Add to team'
                  : state.reason
              }
              hoverStats={!phone}
              onClick={() => onToggle(f)}
              onInspect={onInspect ? () => onInspect(f) : undefined}
            />
          )
        })}
        {more}
      </div>
      )}
    </>
  )
}

/**
 * One fighter, on any screen that asks a player to choose one.
 *
 * Lifted out of the team picker so ascension can use it too: that screen was
 * asking the same question — which of these sixty — off a 56px thumbnail and
 * a damage/health pair, while this one had the portrait, the level and the
 * five figures the choice is actually made on. A player comparing fighters
 * should not have to learn two cards to do it.
 *
 * What differs between the two screens is what the card is being picked
 * *for*, so that is what the props carry: the tick that says it is already
 * chosen, the note that says why it cannot be, and the matchup badges, which
 * only exist where there is an opponent to be matched against.
 */
export function PickCard({
  fighter: f,
  ageDecay,
  levelMod = 1,
  atLevelOne = false,
  matchup,
  picked,
  blocked,
  blockedNote,
  tick,
  hint,
  variant,
  banner,
  view = 'combat',
  density = 'full',
  hoverStats,
  onClick,
  onInspect,
}: {
  fighter: RosterFighter
  ageDecay: number
  levelMod?: number
  atLevelOne?: boolean
  matchup?: Matchup
  /**
   * Which face the grid is showing; a card can be turned over on its own.
   *
   * Combat by default: what a fighter does is the question a picker asks,
   * and the rolled stats it is made of are one tap away.
   */
  view?: PickView
  /** How much of the fighter to draw. Full unless the grid says otherwise. */
  density?: PickDensity
  picked: boolean
  blocked?: boolean
  /** Why it cannot be picked, printed on the card. */
  blockedNote?: string
  /** What being picked means here — "In team", "Sacrifice", "Ascending". */
  tick?: string
  hint?: string
  /**
   * A part this card has already been cast in, rather than a candidate for
   * one. A picked card in a grid is a choice that can be changed; a card
   * standing in an ascension's slots is a fighter about to be improved or
   * about to be destroyed, and the two must not look alike.
   */
  variant?: 'ascending' | 'sacrifice'
  /** One word across the portrait, for those cards. */
  banner?: string
  /**
   * Open the fighter's full read on hover, for the compact card.
   *
   * The compact card says class, race and level and nothing else, so on a
   * desktop resting on one answers what it left out rather than making the
   * player open the details sheet for every candidate. Passed down rather
   * than read here: the grid asks the media query once for all of its cards.
   */
  hoverStats?: boolean
  onClick: () => void
  onInspect?: () => void
}) {
  /*
     The numbers this fighter will actually bring, not the ones stored on its
     row. `apply_weather_and_age` scales health and damage by the fighter's
     own level and by `age_decay ^ (days²)` before the first blow.
  */
  const age = ageFactor(f.creation_date, ageDecay)
  /* Only the level term is held at 1: age is a fact about the fighter rather
     than a consequence of how far it has been taken. */
  const factor = levelFactor(atLevelOne ? 1 : f.stats.level, levelMod) * age
  const figures = combatFigures(f.stats as unknown as Record<string, number>, factor)

  /*
     Graded on the rolled numbers against the class band, exactly as My
     Fighters grades them: the level and age factor lifts every fighter of a
     level alike and says nothing about the roll. Read with a selector, so a
     card re-renders only when its own class band arrives. Until it does the
     arrows stay off rather than guessing at a grade.
  */
  const template = useConfigStore((s) => s.classes.get(f.classname))
  const raw = f.stats as unknown as Record<string, number>
  const rolled = (field: string) => (raw[`${field}_min`] + raw[`${field}_max`]) / 2
  const meanRes = meanResistance(raw)
  const bonus = ageBonus(f, ageDecay)

  const [override, setOverride] = useState<PickView | null>(null)
  /* The next change to the shared view takes every card back into step. */
  useEffect(() => setOverride(null), [view])
  const tab = override ?? view
  const abilities = f.stats.abilities ?? []

  /*
     The same read the line-up cards show, built only once the pointer has
     settled on this card.
  */
  const hoverPreview = useCallback(
    () => ({ panel: rosterPanel(f, levelMod, ageDecay), template }),
    [f, levelMod, ageDecay, template],
  )
  const {
    ref: hoverRef,
    shown: hovered,
    close: closeHover,
    handlers: hoverHandlers,
  } = useHoverCard(hoverPreview, !!hoverStats && density === 'compact')

  /*
     The compact card: the battle's gilded card, as My Fighters draws it
     (RosterCardFace), so a fighter looks the same where it is kept and
     where it is chosen.

     Everything the full card asks is deliberately absent rather than
     shrunk — a smaller version of it would still be its questions asked in
     a font nobody can read. This answers the ones a roster is scanned by;
     on a desktop, resting on the card reads out the rest. The level, the
     element and the marker ride on the frame; in the team, or why not
     available, is the ribbon over its crown.
  */
  if (density === 'compact') {
    /*
       The ribbon over the crown says what being picked means here, else
       why the fighter cannot be: a payday owed, or where it is busy.
    */
    const ribbon: Ribbon | null = banner
      ? { key: variant ?? 'team', label: banner }
      : picked && tick
        ? { key: 'team', label: tick }
        : blockedNote
          ? blockedNote === 'Wants a payday'
            ? { key: 'payday', label: 'Payday' }
            : placeRibbon(blockedNote)
          : null
    const xp = f.stats.required_experience > 0 ? f.stats.experience / f.stats.required_experience : 0
    return (
      <div
        className={'rocard rocard--pick' + (picked ? ' is-picked' : '') + (blocked ? ' is-locked' : '')}
        ref={hoverRef}
        {...hoverHandlers}
      >
        {hovered && (
          <HoverPopover anchor={hovered.rect}>
            <FighterHoverCard fighter={hovered.value.panel} template={hovered.value.template} />
          </HoverPopover>
        )}
        <button
          type="button"
          className="rocard__hit"
          onClick={() => {
            closeHover()
            onClick()
          }}
          disabled={blocked}
          /* The card does not say race or the whole note, so the tooltip has to - and
             on a desktop the hover read says it at length, where a native
             tooltip would sit on top of it. */
          title={
            hoverStats
              ? undefined
              : `${f.classname} · ${f.racename} · L${f.stats.level}${hint ? ` — ${hint}` : ''}`
          }
          aria-label={`${f.classname} · ${f.racename} · L${f.stats.level}`}
        >
          <RosterCardFace
            f={f}
            ribbon={ribbon}
            xp={xp}
            busy={!!blockedNote && blockedNote !== 'Wants a payday'}
            due={blockedNote === 'Wants a payday'}
          />
        </button>
      </div>
    )
  }

  return (
    <div
      className={
        'fightercard' +
        (picked ? ' fightercard--picked' : '') +
        (blocked ? ' fightercard--off' : '') +
        (variant ? ` fightercard--${variant}` : '')
      }
    >
      <button
        type="button"
        className="fightercard__hit"
        onClick={onClick}
        disabled={blocked}
        title={hint}
      >
        <span className="fightercard__portrait">
          <Portrait element={f.element} classname={f.classname} racename={f.racename} />
          {/* Across the art, not under the name: what is about to happen to
              this fighter has to be read before its stats are. */}
          {banner && <span className="fightercard__banner">{banner}</span>}
        </span>
        <span className="fightercard__name">{f.classname}</span>
        <span className="fightercard__meta">
          {f.racename}
          {/*
            A chip, not a suffix on the race. Level is what health and damage
            are multiplied by before the first blow — `level_mod ^ level`,
            four times over at the cap — so a card being judged on those
            figures has to say it louder than "· L7" in the same faint grey
            as the race beside it.
          */}
          <span className="fightercard__lv">
            L{f.stats.level}
            {atLevelOne && f.stats.level !== 1 && <>&thinsp;→&thinsp;1</>}
          </span>
          {f.ascension_level > 0 && (
            <span className="chip chip--asc">Asc {f.ascension_level}</span>
          )}
          {/*
            Age, beside level, because they are the two things scaling the
            figures underneath — and the only one of the two that can quietly
            halve a fighter while the player is not watching.
          */}
          {ageDecay > 0 && (
            <span
              className="fightercard__age"
              title={ageNote(bonus, ageDays(f), age)}
            >
              {bonus > 0 ? '+' : ''}
              {bonus.toFixed(0)}%
            </span>
          )}
        </span>

        <VersusBadges matchup={matchup} />
        {/*
          Always here, empty or not. "In team" is a line of text that appears
          on the cards that have it and on no others, and it was pushing
          their tab bars a line lower than the rest of the row's — the picked
          card, the one the eye is already on, sitting out of step with its
          neighbours. The slot is kept whether or not anything fills it.
        */}
        <span className="fightercard__status">
          {tick && <span className="fightercard__tick">{tick}</span>}
          {blockedNote && <span className="fightercard__block">{blockedNote}</span>}
        </span>
      </button>

      {/*
        Outside the pick button, because a tab is a control of its own —
        nested buttons are invalid, and reading a fighter's resistances
        should not be a mis-tap away from putting it in the team.
      */}
      <div className="fightercard__tabs" role="tablist">
        {PICK_VIEWS.map(([key, label]) => (
          <button
            type="button"
            key={key}
            role="tab"
            aria-selected={tab === key}
            className="fightercard__tab"
            onClick={() => setOverride(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        className="fightercard__panel"
        title={`As fielded: level ${f.stats.level} and ${ageDays(f)} days of age already applied (×${factor.toFixed(3)} of the roll)`}
      >
        {tab === 'stats' && (
          <dl className="cardstats">
            {PICK_STATS.map(([field, label, grow]) => (
              <div className="cardstats__row" key={field}>
                <dt>
                  <img src={statIcon(field)} alt="" width={13} height={13} />
                  {label}
                </dt>
                <dd className="mono">
                  {shownStat(f, field, grow ? factor : 1)}
                  {template && (
                    <PickGrade grade={gradeStat(field, rolled(field), template)} />
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {tab === 'res' && (
          <dl className="cardstats cardstats--res">
            {RESISTANCE_FIELDS.map((field) => {
              const el = field.slice(4)
              return (
                <div className="cardstats__row" key={field}>
                  <dt>
                    <img src={elementIcon(el)} alt="" width={13} height={13} />
                    {el}
                  </dt>
                  <dd className="mono">
                    {formatScaled((f.stats as unknown as Record<string, number>)[field])}%
                    {template && <PickGrade grade={gradeStat(field, raw[field], template)} />}
                  </dd>
                </div>
              )
            })}
          </dl>
        )}

        {/*
          What the fighter does, rather than what it is made of. The same
          figures the roster's Combat tab prints, from the same function, so
          a fighter reads the same wherever it is being compared.
        */}
        {tab === 'combat' && (
          <dl className="cardstats">
            <div className="cardstats__row">
              <dt>
                <img src={statIcon('damage')} alt="" width={13} height={13} />
                DPS
              </dt>
              <dd className="mono">
                {formatDecimals(figures.dps, 2)}
                {template && (
                  <PickGrade
                    grade={gradeDamagePerSecond(rolled('damage'), rolled('attackspeed'), template)}
                  />
                )}
              </dd>
            </div>
            <div className="cardstats__row">
              <dt>
                <img src={statIcon('survival')} alt="" width={13} height={13} />
                Survival
              </dt>
              <dd className="mono">
                {Math.round(figures.survival).toLocaleString(NUM_LOCALE)}
                {template && (
                  <PickGrade grade={gradeSurvival(rolled('health'), meanRes, template)} />
                )}
              </dd>
            </div>
            <div className="cardstats__row">
              <dt>
                <img src={statIcon('initiative')} alt="" width={13} height={13} />
                Wind-up
              </dt>
              <dd className="mono">
                {shownStat(f, 'initiative', 1)}
                {template && (
                  <PickGrade grade={gradeStat('initiative', rolled('initiative'), template)} />
                )}
              </dd>
            </div>
            <div className="cardstats__row">
              <dt>
                <img src={statIcon('taunt')} alt="" width={13} height={13} />
                Taunt
              </dt>
              <dd className="mono">{shownStat(f, 'taunt', 1)}</dd>
            </div>
            <div className="cardstats__row cardstats__row--total">
              <dt>
                <img src={statIcon('block')} alt="" width={13} height={13} />
                Score
              </dt>
              <dd className="mono">
                {Math.round(figures.score).toLocaleString(NUM_LOCALE)}
                {template && (
                  <PickGrade
                    grade={gradeCombatScore(
                      rolled('health'),
                      meanRes,
                      rolled('damage'),
                      rolled('attackspeed'),
                      template,
                    )}
                  />
                )}
              </dd>
            </div>
          </dl>
        )}

        {/*
          What distinguishes two fighters of the same class at the same level,
          and the one thing the figures above cannot say. Named and explained,
          the way a crew card's ability is — a fighter rolls its last ability
          locked, so the padlock is on the name rather than left implied.
        */}
        {tab === 'ability' &&
          (abilities.length === 0 ? (
            <p className="faint nftcard__none">No abilities.</p>
          ) : (
            abilities.map((a, i) => (
              <div className="nftability" key={`${a.ability}-${i}`}>
                <span
                  className={`nftability__name${a.locked ? ' nftability__name--locked' : ''}`}
                  style={{ '--pip': abilityColor(a.displayname) } as React.CSSProperties}
                >
                  {!!a.locked && (
                    <img
                      src={asset('/assets/icons/lock.svg')}
                      alt="Locked"
                      width={10}
                      height={10}
                    />
                  )}
                  {abilityName(a.displayname)}
                </span>
                <p className="nftability__text">{resolveAbilityDescription(a)}</p>
              </div>
            ))
          ))}
      </div>

      {/*
         The marker a player put on this fighter.

         It is a private label, set on the roster screen and used for exactly
         this — finding a fighter again in a grid of forty. Not a control
         here: the roster screen owns setting it, and a second way to change
         it inside a picker would be a mis-tap away from re-labelling a
         fighter you meant to choose.
      */}
      {!!f.marker && (
        <span
          className="fightercard__marker"
          title={`Marked ${f.marker}`}
          aria-label={`Marked ${f.marker}`}
        >
          <img src={markerIcon(f.marker)} alt="" width={16} height={16} />
        </span>
      )}

      {onInspect && (
        <button
          type="button"
          className="fightercard__info"
          onClick={onInspect}
          aria-label={`Details for ${f.classname}`}
        >
          i
        </button>
      )}
    </div>
  )
}

/**
 * The three matchup numbers, on a roster card.
 *
 * Percentages rather than a single grade, because the two halves pull apart:
 * a fighter can land everything and die immediately, or block everything and
 * tickle. Collapsing that into one letter would hide the choice the player is
 * making.
 */
export function VersusBadges({ matchup }: { matchup?: Matchup }) {
  if (!matchup) return null
  const atk = Math.round(matchup.offense * 100)
  const def = Math.round(matchup.defense * 100)
  return (
    <span className="vsbadges">
      <span
        className={`vsbadge vsbadge--${atk >= 80 ? 'good' : atk >= 55 ? 'fair' : 'poor'}`}
        title={`${atk}% of this fighter's damage gets past their resistances`}
      >
        <img src={asset("/assets/icons/swords.svg")} alt="Damage lands" width={11} height={11} />
        {atk}%
      </span>
      <span
        className={`vsbadge vsbadge--${def >= 45 ? 'good' : def >= 25 ? 'fair' : 'poor'}`}
        title={`${def}% of their damage is turned away by this fighter's resistances`}
      >
        <img src={asset("/assets/icons/shield.svg")} alt="Damage blocked" width={11} height={11} />
        {def}%
      </span>
      {matchup.bonuses > 0 && (
        <span
          className="vsbadge vsbadge--bonus"
          title={`Fires against this team: ${matchup.bonusNames.join(', ')}`}
        >
          <img src={asset("/assets/icons/medal.svg")} alt="Ability bonuses" width={11} height={11} />
          {matchup.bonuses}
        </span>
      )}
      {/*
        The same trade, seen from their side.

        Ability conditions are symmetric — a dungeon fighter can carry
        "against fire" exactly as readily as yours can — so a pick can be the
        reason the enemy gets extra firings. Showing only the half that
        flatters the player would make the screen an advocate rather than an
        instrument.
      */}
      {matchup.exposure > 0 && (
        <span
          className="vsbadge vsbadge--exposed"
          title={`Picking this fighter switches on, for them: ${matchup.exposureNames.join(', ')}`}
        >
          <img src={asset("/assets/icons/exclamation.svg")} alt="Gives them" width={11} height={11} />
          {matchup.exposure}
        </span>
      )}
    </span>
  )
}

/* ---------- crew and weapons ---------- */

/**
 * A panel whose body folds away, with the heading as the switch.
 *
 * Written once because the dungeon and the arena are the same screen with a
 * different opponent, and their Loadout panels were identical markup.
 *
 * Controlled rather than holding its own `open`: the dungeon's empty sixth
 * slot scrolls to this panel and expects to land on the card slots, so it has
 * to be able to open it. A panel that owned its own state could only be
 * scrolled to while shut.
 *
 * The summary is what keeps folding honest. A closed panel that hides a crew
 * and a weapon the player already chose is a screen lying by omission, so
 * what is inside is named in the heading whenever it is shut.
 */
export function FoldingPanel({
  title,
  summary,
  className = '',
  open,
  onToggle,
  panelRef,
  aside,
  children,
}: {
  title: string
  /** Said in the heading — the blurb when open, what is inside when shut. */
  summary?: React.ReactNode
  className?: string
  open: boolean
  onToggle: () => void
  panelRef?: React.Ref<HTMLElement>
  /**
   * A control that belongs to the panel but has to outlive the fold.
   *
   * The heading is the only part of a shut panel on the screen, so anything
   * worth reaching while it is shut has to live there.
   */
  aside?: React.ReactNode
  children: React.ReactNode
}) {
  const heading = (
    <>
      {title}
      {summary && <span className="faint dungeon__tally">{summary}</span>}
    </>
  )

  return (
    <section
      className={`panel ${className}${open ? '' : ' panel--folded'}`}
      ref={panelRef}
    >
      {aside ? (
        /*
           The heading, split in three, because a button cannot contain
           another one.

           Normally the whole heading is the fold target — it is the widest
           thing on the row and where a thumb goes anyway. A control sitting
           in it has to be a sibling instead, so the row becomes: the part
           that names the panel and toggles it, the control, then a chevron
           that toggles it too. The bar's empty middle stops being a target,
           which is the price of putting something usable in it — and both
           ends of the row still are one.
        */
        <div className="panel__foldrow">
          <button
            type="button"
            className="panel__title panel__fold panel__fold--named"
            aria-expanded={open}
            onClick={onToggle}
          >
            {heading}
          </button>
          {aside}
          <span className="spacer" />
          <button
            type="button"
            className="panel__fold panel__foldchev"
            aria-expanded={open}
            aria-label={`${open ? 'Collapse' : 'Expand'} ${title}`}
            onClick={onToggle}
          >
            <span className="panel__chev" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="panel__title panel__fold"
          aria-expanded={open}
          onClick={onToggle}
        >
          {heading}
          <span className="spacer" />
          <span className="panel__chev" aria-hidden="true" />
        </button>
      )}
      {open && children}
    </section>
  )
}

/**
 * What the Loadout heading says, open or shut.
 *
 * Open, it is the blurb explaining what the pair is for. Shut, it has to be
 * the pair itself — the panel is folded by default, so without this a player
 * whose crew and weapon were restored from their last team would see no sign
 * of either, and the sixth fighter would appear from nowhere.
 */
export function loadoutSummary(
  crew: CardTemplate | null,
  weapon: CardTemplate | null,
  open: boolean,
): string {
  if (open) return 'crew and weapon combine into your sixth fighter'
  if (!crew && !weapon) return 'no crew or weapon chosen'
  return [crew?.name ?? 'no crew', weapon?.name ?? 'no weapon'].join(' · ')
}

/**
 * The crew and weapon, as a second toolbar in the line-up.
 *
 * Wider screens have no loadout panel: this line is the whole of it. The
 * card auto-pick sits directly under the fighters' one, and the pair is two
 * chips with their art. A chip opens its card's details and has a cross to
 * take it out; an empty one goes to the tab its card is picked from, below.
 * A phone keeps the folded panel instead.
 */
export function CardsToolbar({
  crew,
  weapon,
  autoPick,
  onOpen,
  onClear,
  onChoose,
}: {
  crew: CardTemplate | null
  weapon: CardTemplate | null
  autoPick: React.ReactNode
  onOpen: (card: CardTemplate) => void
  onClear: (kind: 'crew' | 'weapon') => void
  onChoose: (kind: 'crew' | 'weapon') => void
}) {
  const chip = (label: string, card: CardTemplate | null) => {
    const kind = label === 'Crew' ? 'crew' : 'weapon'
    return card ? (
      <span className="cardchip">
      <button type="button" className="cardchip__open" onClick={() => onOpen(card)} title={`${label}: ${card.name}`}>
        <img
          className="cardchip__art"
          src={asset(`/assets/cards/${card.template_id}.webp`)}
          alt=""
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget
            const next = img.dataset.tried ? undefined : ipfsImage(card.img)
            img.dataset.tried = '1'
            img.src = next ?? asset('/assets/default-card.png')
          }}
        />
        <span className="cardchip__text">
          <span className="cardchip__kind" style={{ color: rarityColor(card.rarity.toLowerCase()) }}>
            {label}
          </span>
          {card.name}
        </span>
      </button>
      <button
        type="button"
        className="cardchip__clear"
        onClick={() => onClear(kind)}
        aria-label={`Take out the ${label.toLowerCase()} card`}
        title={`Take out the ${label.toLowerCase()} card`}
      >
        ×
      </button>
      </span>
    ) : (
      <button
        type="button"
        className="cardchip cardchip--empty"
        onClick={() => onChoose(kind)}
        title={`Pick a ${label.toLowerCase()} card below`}
      >
        + {label}
      </button>
    )
  }

  return (
    <div className="cardsbar">
      <span className="cardsbar__label">Cards</span>
      {autoPick}
      {chip('Crew', crew)}
      {chip('Weapon', weapon)}
    </div>
  )
}

export function CardSlot({
  label,
  card,
  onClear,
  onOpen,
}: {
  label: string
  card: CardTemplate | null
  onClear: () => void
  onOpen: () => void
}) {
  return (
    <div className={`cardslot${card ? ' cardslot--filled' : ''}`}>
      <span className="cardslot__label">{label}</span>
      {card ? (
        <>
          <button type="button" className="cardslot__open" onClick={onOpen}>
            <img
              className="cardslot__art"
              src={asset(`/assets/cards/${card.template_id}.webp`)}
              alt=""
              loading="lazy"
              onError={(e) => {
                const img = e.currentTarget
                const next = img.dataset.tried ? undefined : ipfsImage(card.img)
                img.dataset.tried = '1'
                img.src = next ?? asset('/assets/default-card.png')
              }}
            />
            <span className="cardslot__name">{card.name}</span>
          </button>
          <button type="button" className="slot__remove" onClick={onClear}>
            Remove
          </button>
        </>
      ) : (
        <span className="cardslot__empty">
          Pick one from the {label.toLowerCase()} tab
        </span>
      )}
    </div>
  )
}

/**
 * The crew and weapon tabs: the Fighters tab's filter bar over the cards,
 * each in the gilded frame with what it adds as codex strips under it.
 *
 * The bar is the Fighters tab's, on a desktop and in a phone's sheet alike -
 * what the plates show on the left, Filters and the sort on the right - so
 * the three tabs of the picker work as one. The rarities sit under it as a
 * line of chips in their colours, the quickest filter there is; element,
 * shine and name open under the bar.
 */
export function CardGrid({
  cards,
  values,
  query,
  onQuery,
  selected,
  onPick,
  onInspect,
  kind,
}: {
  cards: CardTemplate[]
  values: Map<number, NftValue>
  query: string
  onQuery: (q: string) => void
  selected: CardTemplate | null
  onPick: (c: CardTemplate) => void
  onInspect: (c: CardTemplate) => void
  kind: 'crew' | 'weapon'
}) {
  const phone = usePhone()
  const [rarities, setRarities] = useState<string[]>([])
  const [elements, setElements] = useState<string[]>([])
  const [shines, setShines] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  /* What every plate shows: the bonus, the resistances or the ability. */
  const [view, setView] = useState<CardView>('stats')
  /* Best cards first, which is the order a player looks for them in. */
  const [sort, setSort] = useState<CardSort>('rarity')

  const valued = useMemo(() => cards.filter((c) => values.has(c.template_id)), [cards, values])
  const facet = (pick: (v: NftValue) => string) =>
    [...new Set(valued.map((c) => pick(values.get(c.template_id)!)).filter(Boolean))]
  const rarityList = useMemo(
    () => facet((v) => v.rarity).sort((a, b) => rarityRank(b) - rarityRank(a)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [valued, values],
  )
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shineList = useMemo(() => facet((v) => v.shine).sort((a, b) => shineRank(b) - shineRank(a)), [valued, values])
  const countOf = (r: string) => valued.filter((c) => values.get(c.template_id)!.rarity === r).length

  /* The strips measure each bonus against the best of the player's own cards. */
  const best = useMemo(() => {
    const out: Record<string, number> = {}
    for (const c of valued) {
      const s = values.get(c.template_id)!.stats as unknown as Record<string, number>
      for (const [field] of NFT_STATS) out[field] = Math.max(out[field] ?? 0, s[field] ?? 0)
    }
    return out
  }, [valued, values])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return valued
      .filter((c) => {
        const v = values.get(c.template_id)!
        if (rarities.length && !rarities.includes(v.rarity)) return false
        if (elements.length && !elements.includes(v.element)) return false
        if (shines.length && !shines.includes(v.shine)) return false
        if (q && !c.name.toLowerCase().includes(q)) return false
        return true
      })
      .sort((a, b) => {
        const av = values.get(a.template_id)!
        const bv = values.get(b.template_id)!
        if (sort === 'rarity') return byQuality(av, bv)
        /* Same numbers, better card first. */
        return bv.stats[sort] - av.stats[sort] || byQuality(av, bv)
      })
  }, [valued, values, query, rarities, elements, shines, sort])

  if (cards.length === 0) {
    return (
      <p className="faint">
        No usable {kind === 'crew' ? 'crew' : 'weapon'} cards in this wallet. A
        dungeon run needs one of each.
      </p>
    )
  }

  const toggle = (list: string[], set: (l: string[]) => void, x: string) =>
    set(list.includes(x) ? list.filter((y) => y !== x) : [...list, x])
  /* The rarity chips are out on show, so only what is behind the bar counts as on. */
  const active = elements.length + shines.length + (query.trim() ? 1 : 0)
  const clear = () => {
    setElements([])
    setShines([])
    onQuery('')
  }
  const summary = [...elements, ...shines, query.trim() && `“${query.trim()}”`].filter(Boolean).join(' · ')

  const seg = (
    <span className="drost__seg drost__seg--sm drost__viewseg" role="tablist" aria-label="Cards show">
      {CARD_VIEWS.map(([v, label]) => (
        <button type="button" role="tab" key={v} aria-selected={view === v} onClick={() => setView(v)}>
          {label}
        </button>
      ))}
    </span>
  )
  const sortSelect = (
    <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value as CardSort)}>
      {CARD_SORTS.map(([key, label]) => (
        <option key={key} value={key}>
          {label}
        </option>
      ))}
    </select>
  )

  const drop = open && (
    <div className="nftpick__drop">
      <span className="nftpick__fhead">Element</span>
      <div className="nftpick__opts" role="group" aria-label="Element">
        {ELEMENTS.map((el) => (
          <button
            type="button"
            key={el}
            className="nftpick__opt"
            aria-pressed={elements.includes(el)}
            onClick={() => toggle(elements, setElements, el)}
          >
            <img src={elementIcon(el)} alt="" />
            {el}
          </button>
        ))}
      </div>
      {shineList.length > 1 && (
        <>
          <span className="nftpick__fhead">Shine</span>
          <div className="nftpick__opts" role="group" aria-label="Shine">
            {shineList.map((s) => (
              <button
                type="button"
                key={s}
                className="nftpick__opt"
                aria-pressed={shines.includes(s)}
                onClick={() => toggle(shines, setShines, s)}
              >
                {s}
              </button>
            ))}
          </div>
        </>
      )}
      <span className="nftpick__fhead">Name</span>
      <input
        className="input nftpick__name"
        placeholder="Search card names"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
      />
    </div>
  )

  return (
    <div className={`nftpick${phone ? ' nftpick--phone' : ''}`}>
      {phone ? (
        <div className="sheetbar">
          <div className={`sheetbar__filter${active > 0 ? ' sheetbar__filter--on' : ''}`}>
            <button type="button" className="sheetbar__main" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M1.5 3h13l-5 6v4.5l-3-1.5V9z" />
              </svg>
              {active > 0 ? (
                <span className="sheetbar__what">{summary}</span>
              ) : (
                <>
                  <span className="sheetbar__label">Filter</span>
                  <span className="sheetbar__hint">Element, shine, name…</span>
                </>
              )}
            </button>
            {active > 0 ? (
              <button type="button" className="sheetbar__end" aria-label="Clear filters" onClick={clear}>
                ✕
              </button>
            ) : (
              <button
                type="button"
                className="sheetbar__end"
                aria-hidden="true"
                tabIndex={-1}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? '▴' : '▾'}
              </button>
            )}
          </div>
          <label className="sheetbar__icon" title="Sort by">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 2.5v11M2.5 11 5 13.5 7.5 11M11 13.5v-11M8.5 5 11 2.5 13.5 5" />
            </svg>
            {sortSelect}
          </label>
          <div className="sheetbar__views">{seg}</div>
        </div>
      ) : (
        <div className="pickbar">
          {seg}
          <span className="pickbar__sp" />
          {shown.length < valued.length && (
            <span className="pickbar__count">
              <b className="mono">{shown.length}</b> of {valued.length}
            </span>
          )}
          <button
            type="button"
            className={`drost__tool${open || active > 0 ? ' is-on' : ''}`}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 5h18l-7 8v5l-4 2v-7z" />
            </svg>
            Filters
            {active > 0 && <em>{active}</em>}
          </button>
          {active > 0 && (
            <button type="button" className="drost__dir" aria-label="Clear filters" title="Clear filters" onClick={clear}>
              ✕
            </button>
          )}
          <label className="drost__tool pickbar__sort">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4" />
            </svg>
            <small>Sort</small> {CARD_SORTS.find(([k]) => k === sort)![1]}
            <span className="pickbar__caret" aria-hidden="true">
              ▾
            </span>
            {sortSelect}
          </label>
        </div>
      )}

      {drop}
      {/* A desktop's filters drop over the cards; a click beside them shuts them. */}
      {open && !phone && <div className="filters__dropshade" onClick={() => setOpen(false)} />}

      {rarityList.length > 1 && (
        <div className={`nftpick__rar${rarities.length ? ' is-on' : ''}`} role="group" aria-label="Rarity">
          {rarityList.map((r) => (
            <button
              type="button"
              key={r}
              className={`nftpick__rchip r-${r}`}
              aria-pressed={rarities.includes(r)}
              onClick={() => toggle(rarities, setRarities, r)}
            >
              {r}
              <b>{countOf(r)}</b>
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <p className="faint">No cards match those filters.</p>
      ) : (
        <div className="nftpick__grid">
          {shown.map((c) => (
            <NftCard
              key={c.template_id}
              card={c}
              value={values.get(c.template_id)!}
              kind={kind}
              picked={selected?.template_id === c.template_id}
              view={view}
              best={best}
              onPick={() => onPick(c)}
              onInspect={() => onInspect(c)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * One crew or weapon card: the Alien Worlds card in the gilded frame of the
 * fighters, its rarity on the crown diamond and its shine as a foil over it;
 * under it a plate with the name, the rarity ribbon and what the grid's view
 * asks for - the bonus as codex strips, the resistances, or the ability
 * under its ribbon.
 *
 * The whole card picks it. The details sit on their own small button, so
 * reading a card is never a mis-tap away from putting it in the fight.
 */
function NftCard({
  card,
  value: v,
  kind,
  picked,
  view,
  best,
  onPick,
  onInspect,
}: {
  card: CardTemplate
  value: NftValue
  kind: 'crew' | 'weapon'
  picked: boolean
  view: CardView
  /** The best of each bonus among the player's cards, a full strip. */
  best: Record<string, number>
  onPick: () => void
  onInspect: () => void
}) {
  const s = v.stats as unknown as Record<string, number>
  const bonuses = NFT_STATS.filter(([field]) => s[field] > 0)
  const res = RESISTANCE_FIELDS.filter((field) => s[field] > 0)
  const abilities = v.ability ?? []
  const shine = (v.shine || 'stone').toLowerCase()

  return (
    <div className={`ncard r-${v.rarity} s-${shine}${picked ? ' is-pick' : ''}`}>
      <button type="button" className="ncard__hit" aria-pressed={picked} onClick={onPick}>
        <span className="ncard__frame">
          <img
            className="ncard__art"
            src={asset(`/assets/cards/${card.template_id}.webp`)}
            alt=""
            decoding="async"
            /* Ours, then the card's own picture on IPFS for a template minted
               since this build, then the blank back. */
            onError={(e) => {
              const img = e.currentTarget
              const next = img.dataset.tried ? undefined : ipfsImage(card.img)
              img.dataset.tried = '1'
              img.src = next ?? asset('/assets/default-card.png')
            }}
          />
          {picked && <span className="ncard__tag">In fight</span>}
          {card.owned > 1 && <span className="ncard__cnt">×{card.owned}</span>}
        </span>

        <span className="ncard__plate">
          <span className="ncard__nm">{card.name}</span>
          <span className="ncard__meta">
            <span className="ncard__rib">{v.rarity}</span>
            {/*
              The element belongs to the weapon alone: it is what the sixth
              fighter's damage counts as, and `combineNftFighter` takes it from
              the weapon. On a crew card it changes nothing about the fight.
            */}
            {kind === 'weapon' && v.element && (
              <span className="ncard__el">
                <img src={elementIcon(v.element)} alt="" />
                {v.element}
              </span>
            )}
          </span>

          {view === 'stats' &&
            (bonuses.length === 0 ? (
              <span className="ncard__none">No bonus</span>
            ) : (
              bonuses.map(([field, label]) => (
                <span className="ncard__st" key={field}>
                  <span className="ncard__k">
                    <img src={statIcon(field)} alt="" />
                    {label}
                  </span>
                  <span
                    className="codex__seg is-green-up"
                    style={{ '--n': Math.max(1, Math.round((s[field] / (best[field] || 1)) * 10)) } as React.CSSProperties}
                  />
                  <b>+{formatScaled(s[field])}</b>
                </span>
              ))
            ))}

          {view === 'res' &&
            (res.length === 0 ? (
              <span className="ncard__none">No resistances</span>
            ) : (
              <span className="ncard__res">
                {res.map((field) => (
                  <span key={field} title={`${field.slice(4)} resistance`}>
                    <img src={elementIcon(field.slice(4))} alt={field.slice(4)} />+{formatScaled(s[field])}%
                  </span>
                ))}
              </span>
            ))}

          {view === 'ability' &&
            (abilities.length === 0 ? (
              <span className="ncard__none">No ability</span>
            ) : (
              abilities.map((a, i) => (
                <span
                  className="ncard__ab"
                  key={`${a.displayname}-${i}`}
                  style={{ '--ab': abilityColor(a.displayname) } as React.CSSProperties}
                >
                  {/* Most card abilities carry no rarity of their own; the card's is the ribbon above. */}
                  {abilityRarity(a.displayname) && <span className="codex__rib">{abilityRarity(a.displayname)}</span>}
                  <b>{abilityName(a.displayname)}</b>
                  {/* The description with its placeholders filled in: the number is what the player chooses on. */}
                  <small>{resolveAbilityDescription(a)}</small>
                </span>
              ))
            ))}
        </span>
      </button>

      <button
        type="button"
        className="ncard__info"
        onClick={onInspect}
        aria-label={`Details for ${card.name}`}
      >
        i
      </button>
    </div>
  )
}

/* ---------- detail overlay ---------- */

export function DetailSheet({
  fighter,
  ...props
}: {
  panel: PanelFighter
  template?: ClassTemplate
  /** The player's own fighter, when it is one: a phone shows it as the codex page, as My Fighters does. */
  fighter?: RosterFighter
  onClose: () => void
}) {
  const phone = usePhone()
  if (phone && fighter) return <CodexSheet f={fighter} onClose={props.onClose} />
  if (phone) return <PanelCodexSheet {...props} />
  return <PanelSheet {...props} />
}

/** The panel in a sheet: an opponent, the NFT fighter, a desktop's fighter in full. */
function PanelSheet({
  panel,
  template,
  onClose,
}: {
  panel: PanelFighter
  template?: ClassTemplate
  onClose: () => void
}) {
  /* Named for the box rather than the fighter: `panel` here is already the
     fighter being shown. */
  const box = useModal(onClose)
  /* A phone also closes it by swiping the head of the sheet down. */
  const { grip } = useSwipeToClose(onClose, box)

  return (
    <div className="sheet sheet--fighter" role="dialog" aria-modal="true" aria-label={`${panel.classname}, in full`} onClick={onClose}>
      <div
        className="sheet__panel panel sheet__panel--fighter"
        ref={box}
        onClick={(e) => e.stopPropagation()}
      >
        {/* First in the panel, so the modal's focus lands at the top: with
            only the Close button to focus, the sheet opened scrolled to the
            bottom, the fighter itself off screen. A phone closes here. */}
        <div className="sheet__grip" aria-hidden="true" {...grip} />
        <button type="button" className="sheet__x" onClick={onClose} aria-label="Close">
          ×
        </button>
        {/* One way out: the × in the corner, as every sheet has it. */}
        <FighterPanel fighter={panel} template={template} />
      </div>
    </div>
  )
}

/**
 * The markers in one line, each in or out of the filter, as My Fighters
 * draws them over its rows. Only the markers this roster carries; the
 * filter panel keeps them too.
 */
export function MarkerLine({
  roster,
  filter,
  onChange,
}: {
  roster: RosterFighter[]
  filter: RosterFilter
  onChange: (filter: RosterFilter) => void
}) {
  const used = useMemo(() => new Set(roster.map((f) => f.marker).filter(Boolean)), [roster])
  /*
     Whether the line has dropped under the tabs for want of room: then it,
     and the bar of Filters and Sort under it, stand at the left with the
     tabs rather than hanging off the right.
  */
  const [el, setEl] = useState<HTMLElement | null>(null)
  const [wrapped, setWrapped] = useState(false)
  useLayoutEffect(() => {
    const row = el?.parentElement
    if (!el || !row) return
    const check = () => {
      const first = row.firstElementChild as HTMLElement | null
      setWrapped(!!first && first !== el && el.offsetTop > first.offsetTop + first.offsetHeight / 2)
    }
    check()
    window.addEventListener('resize', check)
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(check)
    ro?.observe(row)
    return () => {
      window.removeEventListener('resize', check)
      ro?.disconnect()
    }
  }, [el, used.size])
  if (used.size === 0) return null
  return (
    <span
      ref={setEl}
      className={`drost__seg drost__seg--sm drost__markseg pickmarks${wrapped ? ' is-wrapped' : ''}`}
      role="group"
      aria-label="Marker"
    >
      {MARKERS.filter((m) => m && used.has(m)).map((m) => {
        const on = filter.markers.includes(m)
        return (
          <button
            type="button"
            key={m}
            aria-pressed={on}
            title={m}
            onClick={() =>
              onChange({ ...filter, markers: on ? filter.markers.filter((x) => x !== m) : [...filter.markers, m] })
            }
          >
            <img src={markerIcon(m)} alt={m} />
          </button>
        )
      })}
    </span>
  )
}

/* The floors against the team on the other side, each a share or a count. */
const OFFENSE_FLOORS = [50, 65, 80, 95]
const DEFENSE_FLOORS = [20, 35, 50, 65]
const BONUS_FLOORS = [1, 2, 3]

/**
 * Three floors on how a fighter fares against the team it is about to face:
 * how much of its damage lands, how much of theirs it blocks, and how many of
 * its abilities fire because of who is on the other side. `labelClass` is
 * the caption's class, so each filter panel sets them in its own type.
 */
export function VersusFloors({
  filter,
  onChange,
  labelClass = 'field__label',
}: {
  filter: RosterFilter
  onChange: (filter: RosterFilter) => void
  labelClass?: string
}) {
  const v = filter.versus ?? NO_VERSUS
  const setV = (patch: Partial<typeof v>) => onChange({ ...filter, versus: { ...v, ...patch } })
  return (
    <>
      <label className="field">
        <span className={labelClass}>Damage lands</span>
        <select
          className="input"
          value={v.offense}
          onChange={(e) => setV({ offense: Number(e.target.value) })}
          title="Share of this fighter's damage that survives the enemy's resistance to its element"
        >
          <option value={0}>Any</option>
          {OFFENSE_FLOORS.map((n) => (
            <option key={n} value={n}>
              {n}% or more
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className={labelClass}>Damage blocked</span>
        <select
          className="input"
          value={v.defense}
          onChange={(e) => setV({ defense: Number(e.target.value) })}
          title="Share of the enemy's damage this fighter's resistances turn away, across their elements"
        >
          <option value={0}>Any</option>
          {DEFENSE_FLOORS.map((n) => (
            <option key={n} value={n}>
              {n}% or more
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className={labelClass}>Ability bonuses</span>
        <select
          className="input"
          value={v.bonuses}
          onChange={(e) => setV({ bonuses: Number(e.target.value) })}
          title="Abilities that fire because of who is on the other side"
        >
          <option value={0}>Any</option>
          {BONUS_FLOORS.map((n) => (
            <option key={n} value={n}>
              At least {n}
            </option>
          ))}
        </select>
      </label>
    </>
  )
}

/**
 * What a fight's fighter card adds at its end: in the team, or why it cannot
 * be picked. Nothing when neither, so the card keeps My Fighters' layout.
 */
export function PickRowAside({ inTeam, reason }: { inTeam: boolean; reason?: string }) {
  if (!inTeam && !reason) return null
  return <span className={`pickrow__state${inTeam ? ' is-in' : ''}`}>{inTeam ? 'In team' : reason}</span>
}
