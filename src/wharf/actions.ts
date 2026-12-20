import { CONTRACTS } from '@/chain/config'
import { transact, type ActionInput, type Session } from './session'
import type { GameConfig } from '@/chain/types'
import type { Quest } from '@/quests/types'
import type { TableKey } from '@/chain/tables'

/**
 * Step 1 of signup: send the WAX fee to `players.ale`.
 *
 * The contract's `eosio.token::transfer` handler checks the amount matches
 * `config.signup_fee` exactly, refuses if the player already exists or has
 * already paid, then writes a `signupstat` row and forwards the WAX on to
 * `config.signup_fee_wallet`. The memo may be anything except "gift", which
 * the handler treats as a donation and ignores.
 */
export function paySignupFee(session: Session, config: GameConfig) {
  const action: ActionInput = {
    account: CONTRACTS.token,
    name: 'transfer',
    data: {
      from: String(session.actor),
      to: CONTRACTS.players,
      quantity: config.signup_fee,
      memo: 'signup',
    },
  }
  return transact(session, [action])
}

/**
 * Step 2 of signup: claim the paid slot and pick a tag.
 *
 * `playertag` must be 4-12 characters — the contract asserts
 * `length() <= 12 && length() > 3`.
 */
/**
 * Create the player. `recruited_by` is optional in the ABI (`name$`), so it
 * is only sent when there is one; the contract stores `none` otherwise.
 */
export function signup(session: Session, playertag: string, recruitedBy?: string) {
  const action: ActionInput = {
    account: CONTRACTS.players,
    name: 'signup',
    data: recruitedBy
      ? { wallet: String(session.actor), playertag, recruited_by: recruitedBy }
      : { wallet: String(session.actor), playertag },
  }
  return transact(session, [action])
}

export const PLAYERTAG_MIN = 4
export const PLAYERTAG_MAX = 12

export function validatePlayertag(tag: string): string | null {
  const t = tag.trim()
  if (t.length < PLAYERTAG_MIN) return `At least ${PLAYERTAG_MIN} characters.`
  if (t.length > PLAYERTAG_MAX) return `At most ${PLAYERTAG_MAX} characters.`
  return null
}

/** Move to a tile. Costs action points; may teleport via a portal land. */
export function travel(session: Session, x: number, y: number) {
  return travelVia(session, [{ x, y }])
}

/**
 * One or more moves, signed together.
 *
 * A trip to another planet is two ordinary travels: onto a portal tile, which
 * swaps the planet and leaves you at that tile's coordinates on the far side,
 * and then from there to where you were actually going. Antelope runs a
 * top-level action and all of its inline actions to completion before
 * starting the next, so the second `travel` reads a player row the first has
 * already moved and already charged — the legs compose exactly as if they had
 * been sent one after another, but the player signs once and cannot end up
 * stranded on the portal tile because a transaction is all-or-nothing.
 */
export function travelVia(
  session: Session,
  hops: { x: number; y: number }[],
) {
  const actions: ActionInput[] = hops.map(({ x, y }) => ({
    account: CONTRACTS.players,
    name: 'travel',
    data: { wallet: String(session.actor), x, y },
  }))
  return transact(session, actions)
}

/** Choose an unlocked avatar. */
export function setAvatar(session: Session, avatarId: number) {
  const action: ActionInput = {
    account: CONTRACTS.players,
    name: 'setavatar',
    data: { wallet: String(session.actor), avatar_id: avatarId },
  }
  return transact(session, [action])
}

/**
 * Roll the fighter currently on offer at the tavern you are standing on.
 *
 * Costs `tavern.ale` config's `cost_reveal_ap` action points (10 today) and
 * writes the result into the player's `last_tavern_fighter`. Note the live
 * ABI takes only `wallet` — an older build of the site sent a `use_gems`
 * flag that the deployed contract no longer has.
 */
export function revealFighter(session: Session) {
  const action: ActionInput = {
    account: CONTRACTS.tavern,
    name: 'reveal',
    data: { wallet: String(session.actor) },
  }
  return transact(session, [action])
}

/**
 * Walk to another tavern and, where the walk does not do it already, reveal
 * its recruit: one signature.
 *
 * `users::travel` reveals on arrival for Legend Pass holders; everyone else
 * gets the `reveal` in the same transaction, after the travels, so it reads
 * the player row they have already moved. All or nothing: a reveal that
 * fails leaves the player where they were.
 */
export function travelAndReveal(
  session: Session,
  hops: { x: number; y: number }[],
  reveal: boolean,
) {
  const wallet = String(session.actor)
  const actions: ActionInput[] = hops.map(({ x, y }) => ({
    account: CONTRACTS.players,
    name: 'travel',
    data: { wallet, x, y },
  }))
  if (reveal) actions.push({ account: CONTRACTS.tavern, name: 'reveal', data: { wallet } })
  return transact(session, actions)
}

/**
 * Hire the revealed fighter.
 *
 * `cost_action_points` must equal what the contract computes or it aborts with
 * "Cost mismatch" — see `calculateHire`. The NFTs are not spent: `nfts.ale`
 * only records that they were used, capping how often one asset can be shared
 * between different accounts.
 */
export function hireFighter(
  session: Session,
  assetIds: string[],
  costActionPoints: number,
) {
  const action: ActionInput = {
    account: CONTRACTS.players,
    name: 'hire',
    data: {
      wallet: String(session.actor),
      asset_ids: assetIds,
      cost_action_points: costActionPoints,
    },
  }
  return transact(session, [action])
}

/**
 * Hire the revealed fighter and walk on to the next tavern: one signature.
 *
 * The hire runs first and empties the player's tavern; the travels then move
 * them, and a `reveal` follows for anyone whose walk does not reveal by
 * itself (Legend Pass holders). All or nothing, so a trip that fails takes
 * the hire back with it and nothing is spent.
 */
export function hireAndTravel(
  session: Session,
  assetIds: string[],
  costActionPoints: number,
  hops: { x: number; y: number }[],
  reveal: boolean,
) {
  const wallet = String(session.actor)
  const actions: ActionInput[] = [
    {
      account: CONTRACTS.players,
      name: 'hire',
      data: { wallet, asset_ids: assetIds, cost_action_points: costActionPoints },
    },
    ...hops.map(({ x, y }) => ({ account: CONTRACTS.players, name: 'travel', data: { wallet, x, y } })),
  ]
  if (reveal) actions.push({ account: CONTRACTS.tavern, name: 'reveal', data: { wallet } })
  return transact(session, actions)
}

/**
 * Buy a shop item that is paid for in-game (gems, credits or energy).
 *
 * `shop::buyshopitem` explicitly refuses anything with a WAX price —
 * `check(cost_wax.amount == 0, "This item needs to be purchased with WAX")` —
 * so gem packs go through `buyShopItemWithWax` instead.
 */
export function buyShopItem(session: Session, item: string) {
  const action: ActionInput = {
    account: CONTRACTS.shop,
    name: 'buyshopitem',
    data: { wallet: String(session.actor), item },
  }
  return transact(session, [action])
}

/**
 * Buy a WAX-priced item by transferring to the shop.
 *
 * The contract's notify handler parses the item out of the memo after the
 * first comma and asserts the amount matches exactly, so both the memo shape
 * and the quantity have to be right.
 */
export function buyShopItemWithWax(
  session: Session,
  item: string,
  costWax: string,
) {
  const action: ActionInput = {
    account: CONTRACTS.token,
    name: 'transfer',
    data: {
      from: String(session.actor),
      to: CONTRACTS.shop,
      quantity: costWax,
      memo: `purchase,${item}`,
    },
  }
  return transact(session, [action])
}

/**
 * Swap TLM for WAX on Alcor: one transfer of the TLM to `swap.alcor`.
 *
 * The memo is the swap — the route, who receives the WAX, and the least it
 * may pay — and Alcor refuses rather than pay below that minimum. It comes
 * from Alcor's router and is checked by `fetchSwapQuote` before it gets here.
 * A transfer, so it never signs itself.
 */
export function swapTlmForWax(session: Session, params: { tlm: number; memo: string }) {
  const action: ActionInput = {
    account: CONTRACTS.alienWorlds,
    name: 'transfer',
    data: {
      from: String(session.actor),
      to: CONTRACTS.alcorSwap,
      quantity: `${params.tlm.toFixed(4)} TLM`,
      memo: params.memo,
    },
  }
  return transact(session, [action])
}

/**
 * Buy one Alien Worlds card on AtomicMarket, through `shop.ale`.
 *
 * Three actions in one transaction, so they stand or fall together:
 *
 * 1. `assertsale` — the sale still holds exactly this card at exactly this
 *    price, settled in WAX. If the seller relisted, repriced or it sold,
 *    this fails and so does everything after it: nothing is spent.
 * 2. a transfer of that same price to `atomicmarket` as a deposit — the
 *    listing's own figure, never a rounded or padded one.
 * 3. `purchasesale` with `shop.ale` as the taker marketplace, which spends
 *    the deposit. The marketplace's share comes out of the seller's
 *    proceeds, so the buyer pays the listed price and nothing on top.
 */
export function buyMarketSale(
  session: Session,
  sale: { saleId: string; assetId: string; price: string },
) {
  const buyer = String(session.actor)
  const actions: ActionInput[] = [
    {
      account: CONTRACTS.atomicmarket,
      name: 'assertsale',
      data: {
        sale_id: sale.saleId,
        asset_ids_to_assert: [sale.assetId],
        listing_price_to_assert: sale.price,
        settlement_symbol_to_assert: '8,WAX',
      },
    },
    {
      account: CONTRACTS.token,
      name: 'transfer',
      data: { from: buyer, to: CONTRACTS.atomicmarket, quantity: sale.price, memo: 'deposit' },
    },
    {
      account: CONTRACTS.atomicmarket,
      name: 'purchasesale',
      data: {
        buyer,
        sale_id: sale.saleId,
        intended_delphi_median: 0,
        taker_marketplace: CONTRACTS.shop,
      },
    },
  ]
  return transact(session, actions)
}

/**
 * Enter a dungeon and fight it.
 *
 * `history_id` is chosen by the client before signing, because it is the only
 * handle on the resulting battle: `dungeons::playdungeon` files the fight
 * under that name and `battle.ale`/`fights` is then read back by it. The row
 * is short-lived — `deloldfights` erases anything older than sixty seconds —
 * so the caller has to start polling immediately after this resolves.
 *
 * `use_gems` is carried by the action but ignored by the current contract,
 * which always spends energy; it is passed as the original client does.
 */
export function playDungeon(
  session: Session,
  params: {
    planet: string
    landId: string
    x: number
    y: number
    crewAssetId: string
    weaponAssetId: string
    fighterIds: number[]
    difficulty: number
    historyId: string
  },
) {
  const action: ActionInput = {
    account: CONTRACTS.dungeons,
    name: 'playdungeon',
    data: {
      wallet: String(session.actor),
      planet: params.planet,
      land_id: params.landId,
      crew_asset_id: params.crewAssetId,
      weapon_asset_id: params.weaponAssetId,
      fighter_ids: params.fighterIds,
      difficulty: params.difficulty,
      use_gems: true,
      history_id: params.historyId,
      x: params.x,
      y: params.y,
    },
  }
  return transact(session, [action])
}

/**
 * Challenge the team holding an arena.
 *
 * The same shape as `playDungeon` without a difficulty: an arena has one
 * standing team rather than a ladder, and `arena::playarena` takes no
 * difficulty argument at all — `inline_fight` is called with 0.
 *
 * The contract refuses outright if any defender belongs to the caller, and
 * spends `arena.ale`/`config.energy_cost` rather than the dungeon's, so both
 * are checked on the screen before this is reached.
 */
export function playArena(
  session: Session,
  params: {
    planet: string
    landId: string
    x: number
    y: number
    crewAssetId: string
    weaponAssetId: string
    fighterIds: number[]
    historyId: string
  },
) {
  const action: ActionInput = {
    account: CONTRACTS.arena,
    name: 'playarena',
    data: {
      wallet: String(session.actor),
      planet: params.planet,
      land_id: params.landId,
      crew_asset_id: params.crewAssetId,
      weapon_asset_id: params.weaponAssetId,
      fighter_ids: params.fighterIds,
      history_id: params.historyId,
      x: params.x,
      y: params.y,
    },
  }
  return transact(session, [action])
}

/**
 * List a fighter for auction, priced in gems.
 *
 * Costs `gems_listing_price` whether or not it sells, and marks the fighter
 * in use for the duration. `keep_after_auction` decides what happens when
 * nobody bids: false returns the fighter, true relists it as a fixed-price
 * offer at the starting price instead.
 */
export function addAuction(
  session: Session,
  params: { fighterId: number; startPrice: number; keepAfterAuction: boolean },
) {
  return addAuctions(session, {
    fighterIds: [params.fighterId],
    startPrice: params.startPrice,
    keepAfterAuction: params.keepAfterAuction,
  })
}

/**
 * List several fighters in one transaction, at the same starting bid.
 *
 * `addauction` takes one fighter and has no vector form — unlike `sellfighter`
 * or `levelup`, which the contract does batch — so this is N actions signed
 * together rather than one action over a list. That has two consequences worth
 * knowing about:
 *
 *   • The listing fee is charged per action, so the gems come out N times.
 *   • Each call ends with `compauct(10)` and `rmvoldoffers()`, the contract's
 *     housekeeping sweeps. They are cheap when nothing is due and not free
 *     when it is, so a very long list is the one way this can run out of CPU.
 *     A transaction is all-or-nothing, so the failure mode is "nothing
 *     happened", not a half-listed roster.
 *
 * One signature either way, which is the point: listing eight fighters by hand
 * was eight trips through the wallet.
 */
export function addAuctions(
  session: Session,
  params: { fighterIds: number[]; startPrice: number; keepAfterAuction: boolean },
) {
  const actions: ActionInput[] = params.fighterIds.map((fighterId) => ({
    account: CONTRACTS.market,
    name: 'addauction',
    data: {
      wallet: String(session.actor),
      fighter_id: fighterId,
      startprice: params.startPrice,
      keep_after_auction: params.keepAfterAuction,
    },
  }))
  return transact(session, actions)
}

/**
 * Bid on an auction.
 *
 * The gems are taken immediately and the previous leader is refunded in the
 * same transaction, so a bid is a real spend rather than a promise. `scope`
 * is the fighter's class — the contract uses it only to keep its per-class
 * counters straight, not to find the auction.
 */
export function bidAuction(
  session: Session,
  params: { scope: string; auctionId: number; gems: number },
) {
  const action: ActionInput = {
    account: CONTRACTS.market,
    name: 'bidauction',
    data: {
      wallet: String(session.actor),
      scope: params.scope,
      auction_id: params.auctionId,
      gems_bid: params.gems,
    },
  }
  return transact(session, [action])
}

/** Withdraw an auction. Refused once anybody has bid. */
export function cancelAuction(
  session: Session,
  params: { scope: string; auctionId: number },
) {
  const action: ActionInput = {
    account: CONTRACTS.market,
    name: 'cancelauct',
    data: {
      wallet: String(session.actor),
      scope: params.scope,
      auction_id: params.auctionId,
    },
  }
  return transact(session, [action])
}

/** Withdraw a fixed-price offer; the fighter comes back to the roster. */
export function cancelOffer(
  session: Session,
  params: { scope: string; offerId: number },
) {
  const action: ActionInput = {
    account: CONTRACTS.market,
    name: 'canceloffer',
    data: {
      wallet: String(session.actor),
      scope: params.scope,
      offer_id: params.offerId,
    },
  }
  return transact(session, [action])
}

/**
 * Buy a fixed-price listing outright.
 *
 * The price is sent as well as the id and the contract checks the two agree
 * — "Price mismatch" — so a stale screen fails cleanly rather than spending
 * more than the player was shown.
 */
export function buyOffer(
  session: Session,
  params: { scope: string; offerId: number; gems: number },
) {
  const action: ActionInput = {
    account: CONTRACTS.market,
    name: 'buyoffer',
    data: {
      wallet: String(session.actor),
      scope: params.scope,
      offer_id: params.offerId,
      gems: params.gems,
    },
  }
  return transact(session, [action])
}

/**
 * Claim the banked mining power for one or more pools.
 *
 * Dungeon and arena runs do not pay out directly — they add mining power to
 * a pool on the player row, and `pools.ale::claimpreward` turns that into
 * Trilium or Shards. The contract takes one pool per action, so claiming both
 * halves of a run is two actions in one transaction.
 *
 * `history_id` ties the claim to the fight that earned it.
 */
export function claimPoolRewards(
  session: Session,
  pools: string[],
  historyId: string,
) {
  const actions: ActionInput[] = pools.map((pool) => ({
    account: CONTRACTS.pools,
    name: 'claimpreward',
    data: {
      wallet: String(session.actor),
      player: String(session.actor),
      pool,
      history_id: historyId,
    },
  }))
  return transact(session, actions)
}

/* ---------- roster upkeep ---------- */

/**
 * Level fighters up.
 *
 * The contract recomputes the bill and aborts on `Cost mismatch`, so the two
 * totals passed here have to be exactly `sum(levels[fighter.level])` over the
 * same ids — note that is the level being *left*, not the one being entered.
 * `levelUpPlan` in `@/fighters/rules` is the only thing that should be
 * producing these numbers.
 */
export function levelUpFighters(
  session: Session,
  fighterIds: number[],
  cost: { credits: number; gems: number },
) {
  const action: ActionInput = {
    account: CONTRACTS.fighters,
    name: 'levelup',
    data: {
      wallet: String(session.actor),
      fighter_ids: fighterIds,
      cost_gems: cost.gems,
      cost_credits: cost.credits,
    },
  }
  return transact(session, [action])
}

/**
 * Enter the tournament.
 *
 * One signature, and it costs energy rather than credits — the only entry
 * fee in the game that does. It also takes the five fighters out of
 * circulation: `tournament::signup` sets `in_use` on each of them with the
 * reason "Tournament", and no action in the contract as deployed sets it
 * back, so the screen warns before this is called rather than after.
 *
 * The cards are passed by asset id, not template id — the same pair a
 * dungeon or an arena run is fielded with, resolved from the player's own
 * assets immediately before signing.
 */
export function tournamentSignup(
  session: Session,
  params: {
    tournamentName: string
    fighterIds: number[]
    crewAssetId: string
    weaponAssetId: string
  },
) {
  const action: ActionInput = {
    account: CONTRACTS.tournament,
    name: 'signup',
    data: {
      wallet: String(session.actor),
      tournament_name: params.tournamentName,
      fighter_ids: params.fighterIds,
      crew_asset_id: params.crewAssetId,
      arms_asset_id: params.weaponAssetId,
    },
  }
  return transact(session, [action])
}

/**
 * Pay a fighter's upkeep.
 *
 * This *spends* credits — `den::payday` ends in `inline_spendcur` — and in
 * return resets the fighter's clock to a full interval and pushes their
 * deletion date out with it. The cost is priced by elapsed time and worked
 * out by the contract, so nothing is quoted to it here.
 *
 * The action's parameter really is the singular `fighter_id` holding a
 * vector; that is the deployed ABI, not a typo on this side.
 */
export function payFighters(session: Session, fighterIds: number[]) {
  const action: ActionInput = {
    account: CONTRACTS.fighters,
    name: 'payday',
    data: { wallet: String(session.actor), fighter_id: fighterIds },
  }
  return transact(session, [action])
}

/**
 * Sell fighters back for their credit value.
 *
 * Irreversible: the row is not deleted but its owner becomes `sold`, which
 * takes it out of the owner index for good. A fighter that is `in_use` is
 * refused outright.
 */
export function sellFighters(session: Session, fighterIds: number[]) {
  const action: ActionInput = {
    account: CONTRACTS.fighters,
    name: 'sellfighter',
    data: { wallet: String(session.actor), fighter_ids: fighterIds },
  }
  return transact(session, [action])
}

/**
 * Pin a marker on a fighter, or clear it with an empty string.
 *
 * Purely a player-side label — no contract reads it — but it is the only
 * organisational tool a large roster has, so it is stored on chain and
 * filterable.
 */
export function setFighterMarker(
  session: Session,
  fighterId: number,
  marker: string,
) {
  const action: ActionInput = {
    account: CONTRACTS.fighters,
    name: 'setmarker',
    data: { wallet: String(session.actor), fighter_id: fighterId, marker },
  }
  return transact(session, [action])
}

/* ---------- quests ---------- */

/**
 * Top every quest cadence back up to its full slot count.
 *
 * `quest::getquests` drops anything expired, refills each scope to
 * `max_quests`, and inline-calls `pools.ale::qpremine` to price and escrow the
 * reward for each new quest — so this is the action that decides what the
 * cards are worth, not the one that pays them.
 *
 * It reads the player's existing `activequests` row without first checking
 * that one exists, so a player who has never held a quest can see it abort.
 * There is nothing the client can do about that beyond reporting it clearly.
 */
export function getQuests(session: Session) {
  const action: ActionInput = {
    account: CONTRACTS.quests,
    name: 'getquests',
    data: { wallet: String(session.actor) },
  }
  return transact(session, [action])
}

/**
 * Claim a finished quest.
 *
 * The contract matches the quest on all four of name, scope, reward and end
 * value, so every one of them has to be sent back exactly as stored — and it
 * re-checks `task_end_value <= permstats[task_type]` itself, quietly leaving
 * the quest in place if the goal is not actually met. Payment is a direct
 * transfer of the escrowed TLM or Shards, after which it refills the slot.
 */
export function finishQuest(session: Session, quest: Quest) {
  const action: ActionInput = {
    account: CONTRACTS.quests,
    name: 'finishquest',
    data: {
      wallet: String(session.actor),
      quest_name: quest.quest_name,
      quest_scope: quest.quest_scope,
      reward_amount: quest.reward_amount,
      task_end_value: quest.task_end_value,
    },
  }
  return transact(session, [action])
}

/**
 * Trade a quest for a different one in the same cadence.
 *
 * Costs `config.reroll_cost` credits, and returns this quest's escrowed
 * reward to the pool before rolling a replacement — so the new quest's reward
 * is priced independently and can be worth less. The goal is re-snapshotted
 * against the player's counters as they stand now.
 */
export function rerollQuest(session: Session, quest: Quest) {
  const action: ActionInput = {
    account: CONTRACTS.quests,
    name: 'reroll',
    data: {
      wallet: String(session.actor),
      scope: quest.quest_scope,
      quest_name: quest.quest_name,
      reward_amount: quest.reward_amount,
      task_end_value: quest.task_end_value,
    },
  }
  return transact(session, [action])
}

/* ---------- land ---------- */

/**
 * Build a new building, or upgrade one a level.
 *
 * `maps::build` asserts three things the caller has to get right: the land NFT
 * is in this wallet, the level is exactly one above what stands there now, and
 * `cost_credits + rarityDiscount == buildingcost.cost_credits` — so the
 * credits sent are the *discounted* figure, not the listed one. It also
 * refuses a second primary building on a land, and any non-primary before the
 * first.
 */
export function buildBuilding(
  session: Session,
  params: {
    planet: string
    x: number
    y: number
    building: string
    level: number
    costGem: number
    costCredits: number
  },
) {
  const action: ActionInput = {
    account: CONTRACTS.lands,
    name: 'build',
    data: {
      wallet: String(session.actor),
      planet: params.planet,
      x: params.x,
      y: params.y,
      building: params.building,
      level: params.level,
      cost_gem: params.costGem,
      cost_credits: params.costCredits,
    },
  }
  return transact(session, [action])
}

/**
 * Raise a building's boost to a target, on the contract's 0–1,000,000 scale.
 *
 * The contract computes and charges its own price and only checks that the
 * quoted one is not more than about a percent above it, so `costCredits` is a
 * declaration rather than the amount spent — but a stale quote still aborts
 * with "Submitted costs mismatch". The target must be strictly above the
 * building's current, already-decayed boost.
 */
export function boostBuilding(
  session: Session,
  params: {
    planet: string
    building: string
    x: number
    y: number
    costCredits: number
    target: number
  },
) {
  const action: ActionInput = {
    account: CONTRACTS.lands,
    name: 'boost',
    data: {
      wallet: String(session.actor),
      planet: params.planet,
      building: params.building,
      x: params.x,
      y: params.y,
      cost_gems: 0,
      cost_credits: params.costCredits,
      boost_target: params.target,
    },
  }
  return transact(session, [action])
}

/**
 * Collect everything a land's buildings have earned.
 *
 * Pays out TLM, gems and credits across every building on the land at once.
 * It also zeroes each building's accrued shards *without* paying them —
 * `gaincur` is called with 0 in its `unclaimed_shards` argument — so claiming
 * destroys those. Nothing the client can do about it beyond warning first.
 */
export function claimLandRewards(
  session: Session,
  params: { planet: string; x: number; y: number },
) {
  return transact(session, [claimLandAction(session, params)])
}

/**
 * Claim several lands in one transaction, one `claimlndrwrd` per land.
 *
 * One signature instead of one per land, and all or nothing: if any claim
 * is refused none of them go through, rather than stopping half way.
 */
export function claimAllLandRewards(
  session: Session,
  lands: { planet: string; x: number; y: number }[],
) {
  return transact(
    session,
    lands.map((l) => claimLandAction(session, l)),
  )
}

function claimLandAction(
  session: Session,
  params: { planet: string; x: number; y: number },
): ActionInput {
  return {
    account: CONTRACTS.lands,
    name: 'claimlndrwrd',
    data: {
      wallet: String(session.actor),
      planet: params.planet,
      x: params.x,
      y: params.y,
    },
  }
}

/**
 * Tear a building down.
 *
 * Costs `config.delete_building_gems_cost` gems, and the contract asserts the
 * figure matches. It pays out the building's accrued TLM, gems and credits on
 * the way — but, as with claiming, silently drops its shards.
 */
export function destroyBuilding(
  session: Session,
  params: {
    planet: string
    x: number
    y: number
    building: string
    costGems: number
  },
) {
  const action: ActionInput = {
    account: CONTRACTS.lands,
    name: 'delbuilding',
    data: {
      wallet: String(session.actor),
      player: String(session.actor),
      x: params.x,
      y: params.y,
      planet: params.planet,
      building: params.building,
      cost: params.costGems,
    },
  }
  return transact(session, [action])
}

/* ---------- farming ---------- */

/**
 * Stake cards by sending them to the farm.
 *
 * There is no stake action: `farm.ale` picks the cards up through an
 * `atomicassets::transfer` notification, and the memo has to be exactly
 * `nftstake` or the handler ignores it and the cards are simply gone into the
 * contract's inventory. The contract claims first, charges `gem_fee` gems per
 * card, and rejects any rarity-and-shine pair missing from `stakeweight`.
 */
export function stakeCards(session: Session, assetIds: string[]) {
  const action: ActionInput = {
    account: CONTRACTS.atomicassets,
    name: 'transfer',
    data: {
      from: String(session.actor),
      to: CONTRACTS.farm,
      asset_ids: assetIds,
      memo: 'nftstake',
    },
  }
  return transact(session, [action])
}

/**
 * Take cards back out.
 *
 * `unstake` claims the pending credits first and then returns the assets, so
 * pulling out never forfeits what has accrued — which is worth saying on the
 * button, because players expect the opposite.
 */
export function unstakeCards(session: Session, assetIds: string[]) {
  const action: ActionInput = {
    account: CONTRACTS.farm,
    name: 'unstake',
    data: { wallet: String(session.actor), asset_ids: assetIds },
  }
  return transact(session, [action])
}

/**
 * Collect the credits every staked card has earned.
 *
 * One action covers all three pools. It resets the clock on the whole
 * position, so claiming one pool early gives up the power banked in the
 * others — there is no per-pool claim.
 */
export function claimFarming(session: Session) {
  const action: ActionInput = {
    account: CONTRACTS.farm,
    name: 'claim',
    data: { wallet: String(session.actor) },
  }
  return transact(session, [action])
}

/* ---------- leaderboard ---------- */

/**
 * Claim the dungeon leaderboard's daily reward.
 *
 * `dungeons.ale::lbclaim` pays from the `tlmdunglb` pool according to the
 * player's rank and then writes a `cdclaim` row holding the wallet on
 * cooldown for `lb_cooldown_minutes` — a day. Only the top
 * `lb_reward_count` places earn anything, so an unranked player can call it
 * and receive nothing.
 */
export function claimLeaderboardReward(session: Session) {
  const action: ActionInput = {
    account: CONTRACTS.dungeons,
    name: 'lbclaim',
    data: { wallet: String(session.actor) },
  }
  return transact(session, [action])
}

/* ---------- candle ---------- */

/**
 * Throw gems at the running campaign.
 *
 * `recovery.ale::contribute` spends the gems immediately and adds them both
 * to the campaign's pot and to this player's stake in it. It refuses unless
 * the campaign is open *and* the player's lifetime
 * `permstats[requirement_type]` already meets the requirement — the gate is
 * pass-or-fail, with no partial credit.
 *
 * The reward is fixed, so every gem added dilutes the pot for everybody
 * including the contributor.
 */
export function contributeGems(session: Session, offerId: string, gems: number) {
  const action: ActionInput = {
    account: CONTRACTS.candle,
    name: 'contribute',
    data: { wallet: String(session.actor), offer_id: offerId, gems },
  }
  return transact(session, [action])
}

/**
 * Take the winnings.
 *
 * `payout` sends the whole claim — TLM and WAX together — and then erases the
 * row, which also wipes the lifetime gem tallies stored alongside. There is
 * no partial claim.
 */
export function claimCandle(session: Session) {
  const action: ActionInput = {
    account: CONTRACTS.candle,
    name: 'payout',
    data: { wallet: String(session.actor) },
  }
  return transact(session, [action])
}

/* ---------- account ---------- */

/** Rename. `settag` asserts 4–12 characters. */
export function setPlayertag(session: Session, playertag: string) {
  const action: ActionInput = {
    account: CONTRACTS.players,
    name: 'settag',
    data: { wallet: String(session.actor), playertag },
  }
  return transact(session, [action])
}

/** Wear an avatar the player has already unlocked. */
export function setAvatarId(session: Session, avatarId: number) {
  const action: ActionInput = {
    account: CONTRACTS.players,
    name: 'setavatar',
    data: { wallet: String(session.actor), avatar_id: avatarId },
  }
  return transact(session, [action])
}

/**
 * Claim avatars whose requirement has been met.
 *
 * `unlockavatar` checks each id's `permstats_requirement` and quietly skips
 * any that fall short — no error, no avatar. So only ids the client has
 * already confirmed as earned should be sent, or a player gets a successful
 * transaction that did nothing.
 */
export function unlockAvatars(session: Session, avatarIds: number[]) {
  const action: ActionInput = {
    account: CONTRACTS.players,
    name: 'unlockavatar',
    data: { wallet: String(session.actor), avatar_ids: avatarIds },
  }
  return transact(session, [action])
}

/**
 * Choose which Alien Worlds cards to mine with.
 *
 * The contract resolves each asset id to its template and stores both, so the
 * ids have to be assets the wallet actually holds. Duplicates are rejected
 * outright.
 */
export function setMiningNfts(session: Session, assetIds: string[]) {
  const action: ActionInput = {
    account: CONTRACTS.players,
    name: 'setminenfts',
    data: {
      wallet: String(session.actor),
      player: String(session.actor),
      mine_nfts: assetIds,
    },
  }
  return transact(session, [action])
}

/**
 * How a landowner takes the cut other players generate by mining on their
 * land: `landowner_tlm_share` percent as Trilium, the rest as Shards.
 * `pools.cpp` reads this from the *landowner*'s row, so it changes nothing
 * for a player who owns no land.
 */
export function setLandownerShare(session: Session, share: number) {
  const action: ActionInput = {
    account: CONTRACTS.players,
    name: 'setlndowshr',
    data: { wallet: String(session.actor), landowner_tlm_share: share },
  }
  return transact(session, [action])
}

/**
 * Sweep whatever the game is holding for the player.
 *
 * `claimcur` folds unclaimed gems and credits into the live balances and
 * transfers unclaimed TLM and WAX (tournament prizes). It zeroes
 * `unclaimed_shards` **without paying them** — shards are paid out directly
 * and sit at zero, so the screen never calls this a claim for shards.
 */
export function claimCurrencies(session: Session) {
  const action: ActionInput = {
    account: CONTRACTS.players,
    name: 'claimcur',
    data: { wallet: String(session.actor) },
  }
  return transact(session, [action])
}

/**
 * Buy more reward-history rows for one currency.
 *
 * `unlockrows` charges gems, insists the order is a whole multiple of
 * `order_increments`, and caps the total at `max_datarows`. Until a currency
 * has rows unlocked, `addhistory` drops its payments on the floor — so this
 * is what turns an empty ledger on.
 */
export function unlockRewardRows(session: Session, currency: string, rows: number) {
  const action: ActionInput = {
    account: CONTRACTS.rewardLog,
    name: 'unlockrows',
    data: { wallet: String(session.actor), type: currency, rows },
  }
  return transact(session, [action])
}

/**
 * Spend banked Reward Power on one pool.
 *
 * `claimpreward` takes `pool_current * power / 1,000,000`, spending at most
 * 10,000 power per call, and refuses outright below a full 10,000 unless the
 * pool is a leaderboard one. It files the payment under `history_id`, which
 * the client picks so it can read the result back.
 */
/**
 * Mine one pool.
 *
 * The id is the caller’s rather than made here, because it is the key to
 * `pools.ale` / `rwrdhistory` — the contract's own record of what this
 * claim paid. Generating it inside and throwing it away left the screen
 * with no way to ask.
 */
export function mineRewardPool(
  session: Session,
  pool: string,
  historyId: string,
  /**
   * How many banked mines to spend, in one signature.
   *
   * The action itself spends at most `max_mine_power` — 10,000 — and takes
   * that off the player's banked power, so mining ten is ten copies of it.
   * They go in one transaction, which makes it one signature and all or
   * nothing: a batch that runs out of CPU part way leaves the player exactly
   * as they were rather than half mined.
   *
   * They deliberately share a `history_id`. `claimpreward` looks that row up
   * and adds to it when it already exists — `total_tlm + row.total_tlm`,
   * `total_shards +=` — so the whole batch lands as a single record of what
   * this claim paid, which is the same row the celebration reads afterwards.
   */
  times = 1,
) {
  const action: ActionInput = {
    account: CONTRACTS.pools,
    name: 'claimpreward',
    data: {
      wallet: String(session.actor),
      player: String(session.actor),
      pool,
      history_id: historyId,
    },
  }
  return transact(session, Array.from({ length: Math.max(1, times) }, () => action))
}

/**
 * Claim a CPU powerup from the game.
 *
 * `cpu.ale::maxpowerup` buys `wax_per_claim` of network CPU for the player
 * out of the game's own funds, up to `claims_per_week`.
 *
 * Two things it does quietly, which the screen has to say instead: it returns
 * without error for a player who is not registered, and — importantly — for
 * one whose `legend_access_expiry` has passed. So a trial player can sign
 * this, have it succeed, and receive nothing at all.
 *
 * The only cosigned action in the game. A player asking for CPU is by
 * definition a player who has none, so this is the one transaction they
 * cannot be asked to pay for themselves.
 */
export function claimCpu(session: Session) {
  const action: ActionInput = {
    account: CONTRACTS.cpu,
    name: 'maxpowerup',
    data: { user: String(session.actor) },
  }
  return transact(session, [action], { cosign: true })
}

/**
 * Spend three fighters to push a maxed one past its cap.
 *
 * `ascend` checks all three sacrifices share the ascending fighter's class,
 * that between them they cover element, race and the Sacrifice ability with
 * no fighter counted twice, and that the ascender is exactly
 * `min_ascension_level`. It then charges credits, rolls three upgrade offers,
 * and marks the sacrifices for deletion.
 *
 * The `fee` argument is sent for the contract's own record; the price check
 * that used it is commented out, and the flat config fee is what gets spent.
 */
export function ascendFighter(
  session: Session,
  fighterId: number,
  sacrifices: number[],
  fee: number,
) {
  const action: ActionInput = {
    account: CONTRACTS.ascension,
    name: 'ascend',
    data: {
      wallet: String(session.actor),
      ascending_fighter: fighterId,
      sacrifices,
      fee,
    },
  }
  return transact(session, [action])
}

/** Re-roll the three offers. Costs `ascension_reroll_credit_cost` credits. */
export function rerollAscension(session: Session, fighterId: number, fee: number) {
  const action: ActionInput = {
    account: CONTRACTS.ascension,
    name: 'rerollasc',
    data: { wallet: String(session.actor), ascending_fighter: fighterId, fee },
  }
  return transact(session, [action])
}

/**
 * Take one of the three offers, ending the ascension.
 *
 * The contract matches the chosen stat, value and direction against the
 * fighter's stored offers and refuses anything that is not one of them, so
 * all three fields have to be passed back exactly as they were rolled.
 */
export function claimAscensionUpgrade(
  session: Session,
  fighterId: number,
  stat: string,
  value: number,
  positive: boolean,
) {
  const action: ActionInput = {
    account: CONTRACTS.ascension,
    name: 'ascupgrade',
    data: {
      wallet: String(session.actor),
      ascending_fighter: fighterId,
      stat_name: stat,
      value,
      positiveval: positive,
    },
  }
  return transact(session, [action])
}

/* ---------- what each action changes ---------- */

/**
 * The tables an action leaves stale, by the name of the action.
 *
 * Declared beside the actions rather than at the screens that call them,
 * because it is a fact about the contract and not about the screen: paying a
 * fighter moves credits on the player row and the payday date on the fighter
 * row whether it was done from the roster or from anywhere else. Two screens
 * calling the same action cannot disagree about what it touched.
 *
 * Every entry names the *player's own* consequences. A dungeon run writes a
 * fight row and a history row too, but nothing reads those from cache — they
 * are fetched fresh by id or not at all.
 *
 * Scopes are deliberately not recorded. Dropping every scope of `lands`
 * rather than the one planet that changed costs at most five extra cache
 * entries, and dropping a cache entry is free — it is the *next read* that
 * costs, and a screen only reads the planets it is showing.
 */
export const DIRTIES = {
  /* Signup and identity. */
  paySignupFee: ['player'],
  signup: ['player'],
  setPlayertag: ['player'],
  setAvatar: ['player'],
  setAvatarId: ['player'],
  unlockAvatars: ['player'],

  /* Moving. */
  travel: ['player'],
  travelVia: ['player'],

  /* The tavern. `hire` empties the recruit on the player row and writes a
     new fighter. */
  revealFighter: ['player'],
  travelAndReveal: ['player'],
  hireAndTravel: ['player', 'fighters'],
  hireFighter: ['player', 'fighters'],

  /* The shop, where the daily items go on cooldown. */
  buyShopItem: ['player', 'shopCooldowns'],
  buyShopItemWithWax: ['player', 'shopCooldowns'],

  /* Fighting. A dungeon spends the daily allowance; an arena rewrites who is
     standing in it, including one of your own fighters if you win. */
  playDungeon: ['player', 'fighters', 'dungeonCooldowns'],
  playArena: ['player', 'fighters', 'arena'],

  /* The market. A listed fighter leaves the roster's available set. */
  addAuction: ['player', 'fighters', 'auctions'],
  addAuctions: ['player', 'fighters', 'auctions'],
  bidAuction: ['player', 'auctions'],
  cancelAuction: ['fighters', 'auctions'],
  cancelOffer: ['fighters', 'offers'],
  buyOffer: ['player', 'fighters', 'offers'],

  /* The roster. */
  levelUpFighters: ['player', 'fighters'],
  payFighters: ['player', 'fighters'],
  sellFighters: ['player', 'fighters'],
  setFighterMarker: ['fighters'],

  /* The tournament. Energy off the player row, five fighters marked busy,
     one more entrant on the stage row and one more row in the field. */
  tournamentSignup: ['player', 'fighters', 'tournament', 'tournamentSignups'],

  /* Ascension: three fighters are destroyed and a fourth is rewritten. */
  ascendFighter: ['player', 'fighters'],
  rerollAscension: ['player', 'fighters'],
  claimAscensionUpgrade: ['fighters'],

  /* Quests. Claiming refills the slot on chain, so the board changes either
     way, and the reward lands on the player row. */
  getQuests: ['player', 'quests'],
  finishQuest: ['player', 'quests'],
  rerollQuest: ['player', 'quests'],

  /* Land. */
  buildBuilding: ['player', 'lands'],
  boostBuilding: ['player', 'lands'],
  destroyBuilding: ['player', 'lands'],
  claimLandRewards: ['player', 'lands'],

  /* Farming. Staking is a transfer the contract charges gems for. */
  stakeCards: ['player', 'farmUser', 'farmStaked'],
  unstakeCards: ['player', 'farmUser', 'farmStaked'],
  claimFarming: ['player', 'farmUser'],

  /* Rewards and pools. */
  claimPoolRewards: ['player', 'rewardUsers'],
  claimCurrencies: ['player', 'rewardUsers'],
  mineRewardPool: ['player', 'rewardUsers'],
  unlockRewardRows: ['player'],
  setMiningNfts: ['player'],
  setLandownerShare: ['player'],
  claimCpu: ['player', 'cpuUsage'],
  claimLeaderboardReward: ['player', 'leaderboard'],

  /* The Candle. */
  contributeGems: ['player', 'candleStakes'],
  claimCandle: ['player', 'candleClaims'],

  /* Wallet balances only, which no table here holds. */
  swapTlmForWax: [],
} as const satisfies Record<string, readonly TableKey[]>

/**
 * Redeem an Alien Worlds Outpost offer, paying in Alien Worlds shards.
 *
 * `uspts.worlds::redeempntnft(user, offer_id)` — it reads the price off the
 * offer row itself, so there is no amount to pass and none to get wrong.
 *
 * The shards are the ones this game's reward pools pay out, held on Alien
 * Worlds' own ledger. The NFT is minted to the wallet by the Outpost. So both
 * sides of this sit outside the game and neither is ours to reverse, which is
 * why the shop says so before it is signed.
 *
 * Requires a `userpoints` row, which the contract will not create — a wallet
 * that has never mined in Alien Worlds cannot redeem, and the screen checks
 * for the row rather than letting the wallet pop up and fail.
 */
export function redeemOutpostOffer(session: Session, offerId: number) {
  const action: ActionInput = {
    account: CONTRACTS.outpost,
    name: 'redeempntnft',
    data: { user: String(session.actor), offer_id: offerId },
  }
  return transact(session, [action])
}
