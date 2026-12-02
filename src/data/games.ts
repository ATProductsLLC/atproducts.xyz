// Single source of truth for every game. Seeded by scripts/seed-games.mjs, then edited by hand.
export type GameType = 'flash' | 'html' | 'rom';

export interface Game {
  /** Page path without leading slash, e.g. "papa/sushiria". */
  slug: string;
  /** Display name: sidebar list and installed app name. */
  title: string;
  /** Page <title>/heading when it differs from `title`. */
  pageTitle?: string;
  /** false = page exists but is left out of the sidebar list. */
  listed?: false;
  type: GameType;
  /** Game file the page loads: .swf, ROM, or HTML entry. */
  path: string;
  /** EmulatorJS core, ROM games only. */
  core?: string;
  /** Manifest orientation lock. Defaults to 'any'. */
  orientation?: 'landscape' | 'portrait' | 'any';
  /**
   * HTML games only: design size of a fixed-size game. When set, the installed
   * app scales the page to fit the screen and keeps its aspect ratio.
   */
  scale?: { width: number; height: number };
  /** Optional art inside the game's folder, used as an icon source. */
  icon?: string;
  scrolling?: boolean;
  /** Smoke-test findings: scaling or loading quirks, so they aren't rediscovered. */
  notes?: string;
}

// Icon art (`icon`) was reviewed in Nov 2026. Candidates found in game folders but NOT used:
//   12minibattles, twoball3d      ucbg-big-logo.png is another site's branding
//   highwayriderextreme           splashLogo.png is a Happylander / Famobi credit card
//   castelwarsmodern              icons/icon-*.png is the Construct engine logo
//   bigflappytowertinysquare      loading-logo.png is a loading-screen screenshot
//   fnf                           logoBumpin.png is a sprite sheet of four logos
//   footballbros                  icon.png has "PLAY NOW!" baked in (usable if you want it)
// Games without `icon` or a public/media/icons/<slug>.png override get a title card.
// Art supplied by the site owner lives in art/supplied/<slug>.<ext> and is turned into the override by
// scripts/supplied-icons.mjs (it only fits, enlarges and cleans the file). draw-icons.mjs skips those slugs.
export const games: Game[] = [
  { slug: "12minibattles", title: "12 Minibattles", pageTitle: "12 Mini Battles", type: "html", path: "/games/12-minibattles/index.html" },
  { slug: "2048", title: "2048", type: "html", path: "/games/2048/index.html", scrolling: true },
  { slug: "2playerdinorun", title: "2 Player Dino Run", type: "html", path: "/games/2-player-dino-run/index.html" },
  { slug: "3dash", title: "3Dash", type: "html", path: "/games/3dash/index.html" },
  { slug: "8ballpool", title: "8 Ball Pool", type: "html", path: "/games/8-ball-pool/index.html", scrolling: true },
  { slug: "amateursurgeon", title: "Amateur Surgeon", type: "flash", path: "/games/amateursurgeon.swf" },
  { slug: "amongus", title: "Among Us", type: "html", path: "/games/among-us/index.html" },
  { slug: "angrybirds", title: "Angry Birds 1", pageTitle: "Angry Birds", type: "flash", path: "/games/angry-birds-chrome.swf" },
  { slug: "angrybirds2", title: "Angry Birds 2", pageTitle: "Angry Birds", type: "flash", path: "/games/angrybirds.swf" },
  { slug: "angrybirdsgocrazy", title: "Angry Birds Go Crazy", type: "flash", path: "/games/angry-birds-go-crazy.swf" },
  { slug: "angrybirdsrio", title: "Angry Birds Rio", type: "flash", path: "/games/angrybirdsrio.swf" },
  { slug: "angrybirdsspace", title: "Angry Birds Space", type: "flash", path: "/games/angry-birds-space-1596.swf" },
  { slug: "archers", title: "Archers", type: "html", path: "/games/archers/index.html" },
  { slug: "badpiggies", title: "Bad Piggies", type: "html", path: "/games/bad-piggies/index.html" },
  { slug: "baldi", title: "Baldi's Basics", type: "html", path: "/games/baldis-basics/index.html", scrolling: true },
  { slug: "basketballstars", title: "Basketball Stars", type: "html", path: "/games/basketball-stars/index.html" },
  { slug: "bfdia5b", title: "BFDIA 5b", type: "flash", path: "/games/bfdia5b.swf" },
  { slug: "bigflappytowertinysquare", title: "Big Flappy Tower Tiny Square", type: "html", path: "/games/bigflappytowertinysquare/index.html" },
  { slug: "bitlife", title: "BitLife", type: "html", path: "/games/bitlife/index.html", icon: "/games/bitlife/logo.png" },
  { slug: "blackjack", title: "Blackjack 1", pageTitle: "Blackjack", type: "html", path: "/games/blackjack/index.html", scrolling: true },
  { slug: "blackjack2", title: "Blackjack 2", pageTitle: "Blackjack", type: "html", path: "/games/blackjack-master/blackjack.html", scrolling: true },
  { slug: "blockblast", title: "Block Blast", type: "html", path: "/games/blockblast/index.html" },
  { slug: "blocktown", title: "Blocktown", type: "html", path: "/games/blocktown.html" },
  { slug: "bloxorz", title: "Bloxorz", type: "flash", path: "/games/bloxorz.swf" },
  { slug: "bondtown", title: "Bondtown", type: "html", path: "/games/bondtown.html" },
  { slug: "breakingthebank", title: "Breaking the Bank", type: "flash", path: "/games/breaking_the_bank.swf" },
  { slug: "bt/bloons", title: "Bloons TD", type: "flash", path: "/games/bt/bloons_tower_defense_1.swf" },
  { slug: "bt/bloons2", title: "Bloons TD 2", type: "flash", path: "/games/bt/btd2.swf" },
  { slug: "bt/bloons3", title: "Bloons TD 3", type: "flash", path: "/games/bt/bloonstd3.swf" },
  { slug: "bt/bloons4", title: "Bloons TD 4", type: "flash", path: "/games/bt/bloonstd4.swf" },
  { slug: "bt/bloons5", title: "Bloons TD 5", type: "flash", path: "/games/bt/BloonsTD5.swf" },
  { slug: "castelwarsmodern", title: "Castel Wars Modern", type: "html", path: "/games/castel-wars-modern/index.html", scrolling: true },
  { slug: "chess", title: "Chess", type: "html", path: "/games/chess/Chess.html", scrolling: true },
  { slug: "chromedino", title: "Chrome Dino", type: "html", path: "/games/chrome-dino/index.html", icon: "/games/chrome-dino/icons/icon-256.png" },
  { slug: "cookieclicker", title: "Cookie Clicker", type: "html", path: "/games/cookieclicker/index.html", icon: "/games/cookieclicker/img/icon.png" },
  { slug: "crazycattle3d", title: "Crazy Cattle 3D", type: "html", path: "/games/crazycattle3d/index.html" },
  { slug: "diamond", title: "Stealing the Diamond", type: "flash", path: "/games/Stealing_the_Diamond.swf" },
  { slug: "dontwhackyourboss", title: "Don't Whack Your Boss", type: "flash", path: "/games/dont_whack_your_boss.swf" },
  { slug: "doodlejump", title: "Doodle Jump", type: "html", path: "/games/doodle-jump/index.html" },
  { slug: "doom", title: "DOOM", type: "html", path: "/games/doom/index.html" },
  { slug: "drifthunters", title: "Drift Hunters", type: "html", path: "/games/drift-hunters-pro/index.html" },
  { slug: "driftking", title: "Drift King", type: "html", path: "/games/drift-king/index.html", notes: "Page requests /assets/scripts/game.js and /assets/promo/promo.js, which are not in the repo (404, harmless: the game still loads). Analytics/ad scripts are blocked by the CSP." },
  { slug: "ducklife", title: "Duck Life", type: "flash", path: "/games/ducklife.swf" },
  { slug: "ducklife4", title: "Duck Life 4", type: "flash", path: "/games/ducklife4.swf" },
  { slug: "ducklife5", title: "Duck Life 5", type: "flash", path: "/games/ducklife5.swf" },
  { slug: "dunedash", title: "Dune Dash", type: "html", path: "/games/dune-dash/index.html" },
  { slug: "edgesurf", title: "Edge Surf", type: "html", path: "/games/edge-surf/index.html", icon: "/games/edge-surf/icons/icon-256.png" },
  { slug: "escapingtheprison", title: "Escaping the Prison", type: "flash", path: "/games/escapingtheprisongame.swf" },
  { slug: "farmsim3d", title: "Farm Sim 3D", type: "html", path: "/games/farmsim3d.html" },
  { slug: "feedthehead", title: "Feed the Head", type: "flash", path: "/games/feedthehead/headInner.swf" },
  { slug: "flappybirdhtml", title: "Flappy Bird (HTML)", type: "html", path: "/games/flappy-bird/index.html" },
  { slug: "flappybirdswf", title: "Flappy Bird (SWF)", type: "flash", path: "/games/flappybird.swf" },
  { slug: "fleeingthecomplex", title: "Fleeing the Complex", type: "flash", path: "/games/complex.swf" },
  { slug: "flightsim", title: "Microsoft Flight Simulator", type: "html", path: "/games/microsoft-flight-simulator/index.html" },
  { slug: "flow", title: "flOw", type: "flash", path: "/games/flOw.swf" },
  { slug: "flyingcarsim", title: "Flying Car Simulator", type: "html", path: "/games/FlyingCarSim/flying-car-simulator.html" },
  { slug: "fnae", title: "Five Nights at Epstein's", type: "html", path: "/games/fnae/index.html" },
  { slug: "fnaf", title: "Five Nights at Freddy's", type: "html", path: "/games/five-night's-at-freddy's.html" },
  { slug: "fnf", title: "Friday Night Funkin'", type: "html", path: "/games/fnf/index.html" },
  { slug: "footballbros", title: "Football Bros", type: "html", path: "/games/footballbros/index.html" },
  { slug: "friendlyfire", title: "Friendly Fire", type: "html", path: "/games/friendlyfire/index.html", icon: "/games/friendlyfire/assets/appicon.iconset/icon_1024x1024.png" },
  { slug: "fruitninja", title: "Fruit Ninja", type: "html", path: "/games/fruit-ninja/index.html" },
  { slug: "geometrydash", title: "Geometry Dash (Scratch)", type: "html", path: "/games/geometry/index.html" },
  { slug: "gettingoverit", title: "Getting Over It (Scratch)", type: "html", path: "/games/getting-over-it.html" },
  { slug: "gopherkart", title: "Gopher Kart", type: "html", path: "/games/gopher-kart/index.html" },
  { slug: "happywheels", title: "Happy Wheels", type: "flash", path: "/games/HappyWheels.swf" },
  { slug: "hardgame", title: "The World's Hardest Game 1", pageTitle: "The World's Hardest Game", type: "flash", path: "/games/hardgame.swf" },
  { slug: "hardgame2", title: "The World's Hardest Game 2", type: "flash", path: "/games/hardgame2.swf" },
  { slug: "hardgame3", title: "The World's Hardest Game 3", type: "flash", path: "/games/hardgame3.swf" },
  { slug: "hardgame4", title: "The World's Hardest Game 4", type: "flash", path: "/games/hardgame4.swf" },
  { slug: "haulsim3d", title: "Haul Sim 3D", type: "html", path: "/games/haulsim3d.html" },
  { slug: "hextris", title: "Hextris", type: "html", path: "/games/hextris/index.html" },
  { slug: "highwayriderextreme", title: "Highway Rider Extreme", type: "html", path: "/games/highwayriderextreme/index.html" },
  { slug: "highwaytraffic", title: "Highway Traffic", type: "html", path: "/games/highway-traffic/index.html" },
  { slug: "hillclimb", title: "Hill Climb Racing", type: "html", path: "/games/hillclimb/main.html" },
  { slug: "idonteven", title: "I Don't Even", type: "flash", path: "/games/idonteven.swf" },
  { slug: "idontevenknow", title: "I Don't Even Know", type: "flash", path: "/games/idontevenknow.swf" },
  { slug: "impossiblequiz", title: "Impossible Quiz", type: "flash", path: "/games/impossiblequiz.swf" },
  { slug: "impossiblequiz2", title: "Impossible Quiz 2", type: "flash", path: "/games/theimpossiblequiz2.swf" },
  { slug: "impossiblequizbook", title: "Impossible Quiz Book", type: "flash", path: "/games/theimpossiblequizbook.swf" },
  { slug: "infiltratingtheairship", title: "Infiltrating the Airship", type: "flash", path: "/games/infiltrating_the_airship.swf" },
  { slug: "jacksmith", title: "Jacksmith", type: "flash", path: "/games/jacksmith.swf" },
  { slug: "jellymario", title: "Jelly Mario", type: "html", path: "/games/jelly_mario/index.html" },
  { slug: "jetpack-joyride", title: "Jetpack Joyride", type: "html", path: "/games/jetpack-joyride/index.html" },
  { slug: "mario", title: "Mario Bros (HTML)", type: "html", path: "/games/mario/index.html" },
  { slug: "mariobros", title: "Mario Bros (NES)", type: "rom", path: "/games/smbros.nes", core: "nes" },
  { slug: "minecraft", title: "Minecraft", type: "html", path: "/games/minecraft.html" },
  { slug: "minesweeper", title: "Minesweeper", type: "html", path: "/games/minesweeper/index.html" },
  { slug: "onechance", title: "One Chance", type: "flash", path: "/games/OneChance.swf" },
  { slug: "orangeroulette", title: "Orange Roulette", type: "flash", path: "/games/OrangeRoulette.swf" },
  { slug: "orb", title: "Orb", type: "flash", path: "/games/orb.swf" },
  { slug: "orb2", title: "Orb 2", type: "flash", path: "/games/orb2.swf" },
  { slug: "pacman", title: "Pacman", type: "html", path: "/games/pacman/index.html" },
  { slug: "pants", title: "Don't Poop Your Pants", type: "flash", path: "/games/540127_Finalv1NG.swf" },
  { slug: "papa/bakeria", title: "Papa's Bakeria", type: "flash", path: "/games/papa/bakeria.swf" },
  { slug: "papa/burgeria", title: "Papa's Burgeria", type: "flash", path: "/games/papa/burgeria.swf" },
  { slug: "papa/cheeseria", title: "Papa's Cheeseria", type: "flash", path: "/games/papa/cheeseria.swf" },
  { slug: "papa/cupcakeria", title: "Papa's Cupcakeria", type: "flash", path: "/games/papa/cupcakeria.swf" },
  { slug: "papa/donuteria", title: "Papa's Donuteria", type: "flash", path: "/games/papa/donuteria.swf" },
  { slug: "papa/freezeria", title: "Papa's Freezeria", type: "flash", path: "/games/papa/freezeria.swf" },
  { slug: "papa/pancakeria", title: "Papa's Pancakeria", type: "flash", path: "/games/papa/pancakeria.swf" },
  { slug: "papa/pastaria", title: "Papa's Pastaria", type: "flash", path: "/games/papa/pastaria.swf" },
  { slug: "papa/pizzeria", title: "Papa's Pizzeria", type: "flash", path: "/games/papa/pizzeria.swf" },
  { slug: "papa/scooperia", title: "Papa's Scooperia", type: "flash", path: "/games/papa/scooperia.swf" },
  { slug: "papa/sushiria", title: "Papa's Sushiria", type: "flash", path: "/games/papa/sushiria.swf" },
  { slug: "papa/tacomia", title: "Papa's Tacomia", pageTitle: "Papa's Taco Mia!", type: "flash", path: "/games/papa/taco-mia.swf" },
  { slug: "papa/wingeria", title: "Papa's Wingeria", type: "flash", path: "/games/papa/wingeria.swf" },
  { slug: "parking/extremeparkingmania", title: "Extreme Parking Mania", type: "flash", path: "/games/parking/ExtremeParkingMania13.swf" },
  { slug: "parking/extremeparkingmania2", title: "Extreme Parking Mania 2", type: "flash", path: "/games/parking/EPM2-12.swf" },
  { slug: "parking/parkingmania", title: "Parking Mania", type: "flash", path: "/games/parking/parkingmania.swf" },
  { slug: "parking/parkingmania2", title: "Parking Mania 2", type: "flash", path: "/games/parking/parking-mania-2-locked-secure.swf" },
  { slug: "pcbreakdown", title: "PC Breakdown", type: "flash", path: "/games/pc_breakdown.swf" },
  { slug: "pico", title: "Pico's School", type: "flash", path: "/games/pico.swf" },
  { slug: "pokemonemerald", title: "Pokemon Emerald", type: "rom", path: "/games/pokemonemerald.gba", core: "gba" },
  { slug: "pokemonfirered", title: "Pokemon Fire Red", type: "rom", path: "/games/pokemonfirered.gba", core: "gba" },
  { slug: "pokemonleafgreen", title: "Pokemon Leaf Green", type: "rom", path: "/games/pokemonleafgreen.gba", core: "gba" },
  { slug: "pokemonruby", title: "Pokemon Ruby", type: "rom", path: "/games/pokemonruby.gba", core: "gba" },
  { slug: "pokemonsapphire", title: "Pokemon Sapphire", type: "rom", path: "/games/pokemonsapphire.gba", core: "gba" },
  { slug: "poker", title: "Poker", type: "html", path: "/games/poker/index.html", scrolling: true },
  { slug: "portal", title: "Portal", type: "flash", path: "/games/Portal_wcs2.swf" },
  { slug: "punchout", title: "Punch Out!!", pageTitle: "Punch-Out!!", type: "rom", path: "/games/punchout.nes", core: "nes" },
  { slug: "pvz", title: "Plants Vs. Zombies", type: "flash", path: "/games/pvz/pvz.swf" },
  { slug: "retrobowl", title: "Retro Bowl", type: "html", path: "/games/retrobowl/index.html" },
  { slug: "retrobowlcollege", title: "Retro Bowl College", type: "html", path: "/games/retrobowlcollege/index.html" },
  { slug: "riddle/riddleschool", title: "Riddle School 1", type: "flash", path: "/games/riddle/riddleschool.swf" },
  { slug: "riddle/riddleschool2", title: "Riddle School 2", type: "flash", path: "/games/riddle/riddleschool2.swf" },
  { slug: "riddle/riddleschool3", title: "Riddle School 3", type: "flash", path: "/games/riddle/riddleschool3.swf" },
  { slug: "riddle/riddleschool4", title: "Riddle School 4", type: "flash", path: "/games/riddle/riddleschool4.swf" },
  { slug: "riddle/riddleschool5", title: "Riddle School 5", type: "flash", path: "/games/riddle/riddleschool5.swf" },
  { slug: "riddle/riddletransfer1", title: "Riddle Transfer 1", type: "flash", path: "/games/riddle/riddle-transfer.swf" },
  { slug: "riddle/riddletransfer2", title: "Riddle Transfer 2", type: "flash", path: "/games/riddle/riddle-transfer-2.swf" },
  { slug: "rocketsoccerdurby", title: "Rocket Soccer Durby", type: "html", path: "/games/rocketsoccerdurby/index.html" },
  { slug: "roulette", title: "Roulette", type: "html", path: "/games/roulette/index.html", scrolling: true },
  { slug: "run/run", title: "Run", type: "flash", path: "/games/run/Run.swf" },
  { slug: "run/run2", title: "Run 2", type: "flash", path: "/games/run/Run_2.swf" },
  { slug: "run/run3", title: "Run 3", type: "flash", path: "/games/run/Run3.swf" },
  { slug: "shrekmyneighbor", title: "Shrek My Neighbor", type: "html", path: "/games/shrekmyneighbor/index.html", scrolling: true },
  { slug: "simpsons", title: "Simpsons", type: "flash", path: "/games/simphome.swf" },
  { slug: "slope", title: "Slope", type: "html", path: "/games/slope/index.html" },
  { slug: "sm64", title: "Super Mario 64 (N64)", type: "rom", path: "/games/sm64.n64", core: "n64" },
  { slug: "sm64html", title: "Super Mario 64 (HTML)", type: "html", path: "/games/sm64/index.html" },
  { slug: "smashflash", title: "Super Smash Flash", type: "flash", path: "/games/SuperSmash.swf" },
  { slug: "snowrider3d", title: "Snow Rider 3D", type: "html", path: "/games/snowrider3d/index.html" },
  { slug: "solitaire", title: "Solitaire", type: "html", path: "/games/solitaire/standalone.html" },
  { slug: "sonic/advance1", title: "Sonic Advance 1", type: "rom", path: "/games/sonic/advance1.gba", core: "gba" },
  { slug: "sonic/advance2", title: "Sonic Advance 2", type: "rom", path: "/games/sonic/advance2.gba", core: "gba" },
  { slug: "sonic/advance3", title: "Sonic Advance 3", type: "rom", path: "/games/sonic/advance3.gba", core: "gba" },
  { slug: "sonic/genesis", title: "Sonic (Genesis)", type: "rom", path: "/games/sonic/sonicgenesis.bin", core: "segaMD" },
  { slug: "spaceinvaders", title: "Space Invaders", listed: false, type: "html", path: "/games/spaceinvaders/index.html" },
  { slug: "spongebobcrossword", title: "SpongeBob Crossword", type: "flash", path: "/games/xword_spongebob.swf" },
  { slug: "spongebobroulette", title: "SpongeBob Roulette", type: "html", path: "/games/spongebobroulette/index.html" },
  { slug: "subwaysurfers", title: "Subway Surfers", type: "html", path: "/games/subway-surfers-san-francisco/index.html" },
  { slug: "supermarketsimulator", title: "Supermarket Simulator", type: "html", path: "/games/supermarketsimulator/index.html" },
  { slug: "supersizedmariobros", title: "Super Sized Mario Bros", type: "flash", path: "/games/supersizedmariobros.swf" },
  { slug: "survivalrace", title: "Survival Race", type: "html", path: "/games/survivalrace.html" },
  { slug: "taptapshots", title: "Tap Tap Shots", type: "html", path: "/games/taptapshots/index.html" },
  { slug: "templerun2", title: "Temple Run 2", type: "html", path: "/games/templerun2/index.html" },
  { slug: "tetralegends", title: "Tetra Legends", type: "html", path: "/games/tetris/index.html" },
  { slug: "texasholdem", title: "Texas Hold'em", type: "html", path: "/games/texasholdem/index.html", scrolling: true },
  { slug: "thevisitor", title: "The Visitor", type: "flash", path: "/games/thevisitor.swf" },
  { slug: "thevisitorreturns", title: "The Visitor Returns", type: "flash", path: "/games/the_visitor_returns.swf" },
  { slug: "thirtydollar", title: "Thirty Dollar Haircut", type: "html", path: "/games/thirtydollarwebsite/index.html" },
  { slug: "thornsandballoons", title: "Thorns and Balloons", type: "html", path: "/games/thornsandballoons/index.html" },
  { slug: "thumbfighter", title: "Thumb Fighter", type: "flash", path: "/games/thumbfighter.swf" },
  { slug: "tictactoe", title: "Tic Tac Toe", type: "html", path: "/games/tictactoe/Tic Tac Toe.html", scrolling: true },
  { slug: "trafficrider", title: "Traffic Rider", type: "html", path: "/games/traffic-rider/index.html" },
  { slug: "truckingsimulator", title: "Trucking Simulator", type: "html", path: "/games/trucking-simulator/index.html" },
  { slug: "twoball3d", title: "Two Ball 3D", type: "html", path: "/games/two-ball-3d/index.html" },
  { slug: "unfairmario", title: "Unfair Mario", type: "flash", path: "/games/unfair_mario.swf" },
  { slug: "wbwwb", title: "We Become What We Behold", type: "html", path: "/games/wbwwb/index.html" },
  { slug: "windowsrg", title: "Windows RG", type: "flash", path: "/games/windowsreallygoodedition.swf" },
  { slug: "windowsxp", title: "Windows XP Version 19.914", type: "flash", path: "/games/windowsxpversion19914.swf" },
  { slug: "builda170team", title: "Build a 17-0 Team", type: "html", path: "/games/build-a-17-0-team.html" },
];
