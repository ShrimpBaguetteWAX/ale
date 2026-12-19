import{r as ta,j as C}from"./react-BnBjmWcX.js";import{L as na}from"./router-YOXIOte-.js";import{u as Ja,b as Za}from"./index-BDhED-UZ.js";const Be=`:host {\r
    --bg: #05070f; --panel: #0b1120; --panel2: #0f172b; --line: rgb(255 255 255 / 10%); --line2: rgb(255 255 255 / 18%);\r
    --text: #dfe6f3; --dim: #b8c2d6; --faint: #8a96ad;\r
    --gold: #f2c35a; --gold2: #ffe9a6; --cyan: #00baff; --mine: #19d3c5; --enemy: #ff4d5e; --green: #4ee07a; --violet: #8f7bff;\r
    --gem: #ff5fc8; --metal: #f2c35a; --air: #3fd8ff; --fire: #ff7a2e; --nature: #4ee07a; --neutral: #8f7bff;\r
  }\r
  * { box-sizing: border-box; }\r
  .gx { margin: 0; background: var(--bg); color: var(--text); font: 16px/1.55 'Titillium Web', 'Segoe UI', system-ui, sans-serif; }\r
  b, strong { color: #fff; }\r
  img { max-width: 100%; }\r
  button { font: inherit; color: inherit; }\r
\r
  /* ---------- the frame ---------- */\r
  .hero { position: relative; padding: 70px 24px 60px; text-align: center; overflow: hidden; background: radial-gradient(70% 90% at 50% 0%, rgb(0 186 255 / 18%), transparent 70%), linear-gradient(180deg, #0a1030, var(--bg)); }\r
  .hero::before { content: ''; position: absolute; inset: 0; background: url('%A%/background/bg-catch-and-conquer.webp') center/cover; opacity: 0.18; mask: linear-gradient(180deg, #000 40%, transparent); }\r
  .hero > * { position: relative; }\r
  .kick { font: 800 13px Orbitron; letter-spacing: 0.32em; color: var(--mine); text-transform: uppercase; }\r
  .hero h1 { margin: 12px 0 10px; font: 900 clamp(30px, 5vw, 52px)/1.05 Orbitron; text-transform: uppercase; letter-spacing: 0.04em; }\r
  .hero h1 em { font-style: normal; color: var(--gold); }\r
  .hero p { margin: 0 auto; max-width: 62ch; color: var(--dim); }\r
  .hero .loop { margin: 36px auto 0; }\r
\r
  .wrap { max-width: 1240px; margin: 0 auto; padding: 0 20px 100px; display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 40px; }\r
  .toc { position: sticky; top: 16px; align-self: start; max-height: calc(100vh - 32px); overflow: auto; padding: 16px 12px; border-radius: 16px; background: var(--panel); box-shadow: inset 0 0 0 1px var(--line); }\r
  .toc h4 { margin: 14px 8px 6px; font: 800 11px Orbitron; letter-spacing: 0.2em; color: var(--faint); text-transform: uppercase; }\r
  .toc h4:first-child { margin-top: 2px; }\r
  .toc a { display: flex; align-items: center; gap: 9px; padding: 6px 8px; border-radius: 8px; color: var(--dim); text-decoration: none; font-size: 14px; }\r
  .toc a img { width: 18px; height: 18px; opacity: 0.8; }\r
  .toc a:hover { background: rgb(255 255 255 / 5%); color: #fff; }\r
  .toc a.on { background: rgb(0 186 255 / 14%); color: #fff; box-shadow: inset 2px 0 0 var(--cyan); }\r
  .search { position: relative; margin: 2px 0 8px; }\r
  .search input { width: 100%; height: 38px; padding: 0 12px 0 34px; border: 0; border-radius: 10px; background: rgb(0 0 0 / 35%); box-shadow: inset 0 0 0 1px var(--line2); color: #fff; font: 600 14px 'Titillium Web'; }\r
  .search svg { position: absolute; left: 11px; top: 11px; width: 16px; height: 16px; stroke: var(--faint); fill: none; stroke-width: 2; }\r
\r
  main { min-width: 0; }\r
  .part { margin: 56px 0 6px; display: flex; align-items: center; gap: 14px; font: 900 14px Orbitron; letter-spacing: 0.3em; color: var(--gold); text-transform: uppercase; }\r
  .part::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, rgb(242 195 90 / 50%), transparent); }\r
  section.ch { margin: 26px 0 0; padding: 26px 28px 28px; border-radius: 20px; background: linear-gradient(180deg, var(--panel2), var(--panel)); box-shadow: inset 0 0 0 1px var(--line); scroll-margin-top: calc(var(--topbar-h, 0px) + 16px); }\r
  .chhead { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }\r
  .chhead img.ic { width: 40px; height: 40px; padding: 7px; border-radius: 12px; background: rgb(255 255 255 / 5%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .chhead h2 { margin: 0; font: 900 24px/1.1 Orbitron; text-transform: uppercase; letter-spacing: 0.03em; }\r
  .chhead h2 em { font-style: normal; color: var(--mine); }\r
  .chhead .n { margin-left: auto; font: 900 13px Orbitron; color: var(--faint); }\r
  .lead { margin: 0 0 16px; font-size: 17px; color: var(--dim); max-width: 75ch; }\r
  .lead b { color: #fff; }\r
  ul.pts { margin: 14px 0 0; padding: 0; list-style: none; display: grid; gap: 8px; }\r
  ul.pts li { position: relative; padding-left: 22px; color: var(--dim); }\r
  ul.pts li::before { content: ''; position: absolute; left: 4px; top: 10px; width: 7px; height: 7px; border-radius: 2px; transform: rotate(45deg); background: var(--mine); }\r
  .tip, .warn { position: relative; margin-top: 16px; padding: 12px 14px 12px 48px; border-radius: 12px; font-size: 15px; color: var(--dim); }\r
  .tip { background: rgb(0 186 255 / 8%); box-shadow: inset 0 0 0 1px rgb(0 186 255 / 30%); }\r
  .warn { background: rgb(255 77 94 / 8%); box-shadow: inset 0 0 0 1px rgb(255 77 94 / 35%); }\r
  .tip::before, .warn::before { position: absolute; left: 14px; top: 12px; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; font: 900 13px Orbitron; }\r
  .tip::before { content: 'i'; background: rgb(0 186 255 / 25%); color: #bfeaff; }\r
  .warn::before { content: '!'; background: rgb(255 77 94 / 25%); color: #ffc0c7; }\r
  .today { display: inline-block; padding: 0 6px; border-radius: 5px; background: rgb(255 255 255 / 7%); font-size: 12px; color: var(--faint); vertical-align: 1px; }\r
  .ex { display: inline-block; margin-left: 6px; padding: 1px 7px; border-radius: 6px; background: rgb(242 195 90 / 14%); color: var(--gold2); font: 800 10px Orbitron; letter-spacing: 0.12em; text-transform: uppercase; vertical-align: 2px; }\r
  .card { margin-top: 18px; padding: 18px; border-radius: 16px; background: rgb(0 0 0 / 28%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .cap { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; font: 800 12px Orbitron; letter-spacing: 0.16em; color: var(--faint); text-transform: uppercase; }\r
  .grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }\r
  .grid3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }\r
  .tile { padding: 14px; border-radius: 14px; background: rgb(255 255 255 / 3%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .tile h4 { display: flex; align-items: center; gap: 9px; margin: 0 0 6px; font: 800 15px Orbitron; letter-spacing: 0.03em; }\r
  .tile h4 img { width: 24px; height: 24px; }\r
  .tile p { margin: 0; font-size: 14.5px; color: var(--dim); }\r
  .seg { display: inline-flex; padding: 3px; border-radius: 10px; background: rgb(0 0 0 / 35%); box-shadow: inset 0 0 0 1px var(--line2); }\r
  .seg button { min-height: 34px; padding: 0 14px; border: 0; border-radius: 8px; background: none; color: var(--dim); font: 800 13px Orbitron; cursor: pointer; }\r
  .seg button.on { background: rgb(0 186 255 / 18%); color: #fff; box-shadow: inset 0 0 0 1px rgb(0 186 255 / 60%); }\r
  .btn { min-height: 38px; padding: 0 16px; border: 0; border-radius: 10px; background: rgb(255 255 255 / 7%); box-shadow: inset 0 0 0 1px var(--line2); color: #fff; font: 800 13px Orbitron; letter-spacing: 0.04em; cursor: pointer; }\r
  .btn.gold { background: linear-gradient(180deg, #ffe7a0, #e0a83c 60%, #b47a1e); color: #2a1a04; box-shadow: none; }\r
  .btn.cyan { background: rgb(0 186 255 / 16%); box-shadow: inset 0 0 0 1px rgb(0 186 255 / 70%); }\r
  .btn:disabled { opacity: 0.4; cursor: default; }\r
  input[type=range] { width: 100%; accent-color: var(--cyan); }\r
  .hide { display: none !important; }\r
  .ic { white-space: nowrap; }\r
  .ic > img { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.22em; vertical-align: -0.2em; object-fit: contain; }\r
\r
  /* gilded cards, as in the game */\r
  .gc { position: relative; display: inline-block; width: 92px; aspect-ratio: 3 / 4.25; padding: 3px; border-radius: 8px; background: linear-gradient(160deg, #fff4cf, #e9b54c 30%, #7c5418 60%, #d9a640 85%, #fff0bd); box-shadow: 0 6px 14px rgb(0 0 0 / 50%); vertical-align: top; }\r
  .gc > span { position: absolute; inset: 3px; overflow: hidden; border-radius: 6px; background-size: cover; background-position: center; }\r
  .gc img.art { position: absolute; left: -32%; top: -4%; width: 164%; max-width: none; }\r
  .gc .lv { position: absolute; left: 5px; top: 5px; z-index: 2; display: grid; place-items: center; width: 22px; height: 22px; transform: rotate(45deg); border-radius: 4px; background: #0d1630; box-shadow: inset 0 0 0 1.5px var(--gold); }\r
  .gc .lv b { transform: rotate(-45deg); font: 900 10px Orbitron; }\r
  .gc .el { position: absolute; right: 5px; top: 5px; z-index: 2; width: 22px; height: 22px; padding: 3px; border-radius: 50%; background: rgb(6 10 22 / 80%); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 30%); }\r
  .gc .nm { position: absolute; left: 0; right: 0; bottom: 6px; z-index: 2; text-align: center; font: 800 9.5px Orbitron; text-transform: uppercase; color: #fff; text-shadow: 0 0 4px #000, 0 0 4px #000; }\r
  .gc.big { width: 170px; padding: 5px; border-radius: 13px; }\r
  .gc.big > span { inset: 5px; border-radius: 9px; }\r
  .gc.big .lv { width: 32px; height: 32px; left: 9px; top: 9px; } .gc.big .lv b { font-size: 14px; }\r
  .gc.big .el { width: 32px; height: 32px; right: 9px; top: 9px; padding: 5px; }\r
  .gc.big .nm { font-size: 14px; bottom: 10px; }\r
  .enemyrow .gc .nm, .arenaq .gc .nm, .sock .gc .nm { display: none; }\r
  .enemyrow .gc .lv, .sock .gc .lv { width: 16px; height: 16px; left: 4px; top: 4px; } .enemyrow .gc .lv b, .sock .gc .lv b { font-size: 8px; }\r
  .enemyrow .gc .el, .sock .gc .el { width: 16px; height: 16px; padding: 2px; }\r
  .gc.sel { box-shadow: 0 0 0 3px var(--cyan), 0 6px 14px rgb(0 0 0 / 50%); }\r
  .gc.ko > span { filter: grayscale(1) brightness(0.45); }\r
  .gc.slot { background: rgb(255 255 255 / 5%); box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / 22%); }\r
  .gc.slot::after { content: '+'; position: absolute; inset: 0; display: grid; place-items: center; font: 900 26px Orbitron; color: rgb(255 255 255 / 30%); }\r
\r
  /* ---------- chapter pieces ---------- */\r
  /* getting started */\r
  .starts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }\r
  .starts div { position: relative; display: grid; justify-items: center; align-content: start; gap: 6px; padding: 22px 14px 18px; border-radius: 16px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); text-align: center; }\r
  .starts i { position: absolute; left: 12px; top: 12px; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: rgb(25 211 197 / 18%); box-shadow: inset 0 0 0 1px var(--mine); font: 900 12px Orbitron; font-style: normal; color: var(--mine); }\r
  .starts img { width: 44px; height: 44px; object-fit: contain; }\r
  .starts b { font: 800 15px Orbitron; }\r
  .starts span { font-size: 14.5px; color: var(--dim); }\r
  @media (max-width: 1200px) { .starts { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\r
  @media (max-width: 560px) { .starts { grid-template-columns: 1fr; } }\r
  /* the loop */\r
  .loop { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; max-width: 900px; }\r
  .loop button { display: grid; justify-items: center; gap: 4px; width: 132px; padding: 14px 8px; border: 0; border-radius: 14px; background: rgb(255 255 255 / 5%); box-shadow: inset 0 0 0 1px var(--line2); cursor: pointer; transition: transform .15s; }\r
  .loop button img { width: 34px; height: 34px; }\r
  .loop button b { font: 800 12.5px Orbitron; letter-spacing: 0.04em; }\r
  .loop button small { font-size: 12px; color: var(--faint); }\r
  .loop button.on { background: rgb(0 186 255 / 14%); box-shadow: inset 0 0 0 1.5px var(--cyan); transform: translateY(-3px); }\r
  .loop button .ics { display: flex; gap: 2px; } .loop button .ics img { width: 30px; height: 34px; object-fit: contain; }\r
  .hero .loopnote { margin: 30px auto 0; max-width: 640px; min-height: 52px; color: var(--dim); }\r
  .arrow { align-self: center; color: var(--faint); font-weight: 900; }\r
\r
  /* currencies */\r
  .coins { display: grid; grid-template-columns: 1fr auto 1fr; gap: 18px; align-items: start; }\r
  .coins > i { align-self: stretch; width: 1px; margin-top: 26px; background: linear-gradient(180deg, transparent, var(--line2) 20%, var(--line2) 80%, transparent); }\r
  .coingrp h5 { display: flex; justify-content: center; align-items: baseline; gap: 8px; margin: 0 0 4px; font: 800 11px Orbitron; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gold); }\r
  .coingrp h5 small { font: 600 12px 'Titillium Web'; letter-spacing: 0; text-transform: none; color: var(--faint); }\r
  .coingrp > div { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }\r
  .coin { display: grid; justify-items: center; gap: 8px; padding: 14px 4px 12px; border: 0; border-radius: 16px; background: none; cursor: pointer; transition: background .2s; }\r
  .coin span { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--c) 30%, transparent), rgb(255 255 255 / 3%) 70%); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--c) 45%, transparent); transition: transform .2s, box-shadow .2s; }\r
  .coin img { width: 34px; height: 34px; object-fit: contain; }\r
  .coin b { font: 800 13px Orbitron; color: var(--dim); }\r
  .coin:hover span { transform: translateY(-3px); }\r
  .coin.on { background: rgb(255 255 255 / 4%); }\r
  .coin.on span { transform: translateY(-3px) scale(1.06); box-shadow: inset 0 0 0 2px var(--c), 0 0 22px color-mix(in srgb, var(--c) 45%, transparent); }\r
  .coin.on b { color: #fff; }\r
  .coinx { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }\r
  .coinx.open { grid-template-rows: 1fr; }\r
  .coinx > div { overflow: hidden; }\r
  .coinbox { margin-top: 12px; padding: 16px 18px; border-radius: 16px; background: rgb(0 0 0 / 28%); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 40%, transparent); }\r
  .coinbox h3 { display: flex; align-items: center; gap: 10px; margin: 0 0 4px; font: 900 18px Orbitron; color: var(--c); }\r
  .coinbox h3 img { width: 26px; height: 26px; object-fit: contain; }\r
  .coinbox > p { margin: 0 0 14px; color: var(--dim); }\r
  .coinrow { display: grid; grid-template-columns: 96px 1fr; gap: 10px; align-items: start; margin-top: 8px; }\r
  .coinrow small { padding-top: 5px; font: 800 10.5px Orbitron; letter-spacing: 0.16em; text-transform: uppercase; color: var(--faint); }\r
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }\r
  .chips span { padding: 4px 10px; border-radius: 999px; background: rgb(255 255 255 / 6%); box-shadow: inset 0 0 0 1px var(--line); font-size: 13.5px; color: var(--text); }\r
  .coinbox .note { margin-top: 14px; padding: 9px 12px; border-radius: 10px; background: color-mix(in srgb, var(--c) 10%, transparent); font-size: 14px; color: var(--dim); }\r
  .coinhint { margin: 8px 0 0; text-align: center; font-size: 13.5px; color: var(--faint); }\r
\r
  /* map */\r
  .gmap { position: relative; aspect-ratio: 2 / 1; border-radius: 16px; overflow: hidden; background: #0d2a2c center / cover; box-shadow: inset 0 0 0 1px var(--line2), 0 10px 30px rgb(0 0 0 / 40%); transition: background-image .2s; }\r
  .gmap::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(120% 90% at 50% 50%, transparent 60%, rgb(0 0 0 / 45%)); }\r
  .gmap.warp { animation: warp .9s ease both; }\r
  @keyframes warp { 40% { filter: brightness(2.2) saturate(0) blur(6px); transform: scale(1.04); } }\r
  .gmap svg.route { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }\r
  .gmap svg.route path { fill: none; stroke: #ffe9a6; stroke-width: 2.5; stroke-dasharray: 7 6; filter: drop-shadow(0 0 3px rgb(0 0 0 / 80%)); animation: march 1s linear infinite; }\r
  @keyframes march { to { stroke-dashoffset: -26; } }\r
  .mk { position: absolute; z-index: 2; translate: -50% -88%; display: grid; justify-items: center; padding: 0; border: 0; background: none; cursor: pointer; }\r
  .mk img { width: clamp(30px, 5vw, 54px); filter: drop-shadow(0 3px 3px rgb(0 0 0 / 55%)); transition: transform .15s; }\r
  .mk:hover img, .mk.on img { transform: translateY(-3px) scale(1.08); }\r
  .mk em { margin-top: -4px; padding: 0 6px; border-radius: 6px; background: #1a1206; box-shadow: inset 0 0 0 1px #c9973a; font: 800 10.5px Orbitron; font-style: normal; color: #ffd98a; }\r
  .mk.hot img { filter: drop-shadow(0 0 2px #fff) drop-shadow(0 0 6px #ffb347) drop-shadow(0 0 14px #ff5a1f); animation: hot 2.4s ease-in-out infinite; }\r
  .mk.hot em { background: linear-gradient(180deg, #ffe7a0, #e0a83c); color: #2a1a04; box-shadow: 0 0 10px rgb(255 160 60 / 70%); }\r
  @keyframes hot { 50% { filter: drop-shadow(0 0 3px #fff) drop-shadow(0 0 10px #ffc266) drop-shadow(0 0 20px #ff5a1f); } }\r
  .gme { position: absolute; z-index: 3; translate: -50% -100%; display: grid; justify-items: center; pointer-events: none; transition: left .9s cubic-bezier(.5,0,.3,1), top .9s cubic-bezier(.5,0,.3,1); }\r
  .gme b { padding: 1px 7px; border-radius: 6px; background: #fff; color: #0a0d18; font: 900 9.5px Orbitron; }\r
  .gme i { width: clamp(26px, 3.4vw, 36px); aspect-ratio: 1; margin-top: 2px; border-radius: 50%; background: radial-gradient(circle, #ff3b3b 30%, #fff 33% 45%, #ff3b3b 48%); box-shadow: 0 0 0 3px #fff, 0 4px 10px rgb(0 0 0 / 60%); }\r
  .landcard { position: absolute; z-index: 4; display: flex; align-items: stretch; min-width: 240px; border-radius: 10px; overflow: hidden; background: #0c1426; box-shadow: 0 0 0 1px rgb(255 255 255 / 14%), 0 10px 24px rgb(0 0 0 / 60%); translate: -50% 14px; animation: pop .18s ease both; }\r
  @keyframes pop { from { opacity: 0; transform: translateY(6px); } }\r
  .landcard > div { display: grid; align-content: center; gap: 1px; padding: 8px 12px; }\r
  .landcard b { font: 800 13.5px Orbitron; color: #fff; white-space: nowrap; }\r
  .landcard small { font: 800 10px Orbitron; letter-spacing: 0.1em; color: var(--cyan); text-transform: uppercase; white-space: nowrap; }\r
  .landcard span { font-size: 12.5px; color: var(--dim); max-width: 220px; }\r
  .landcard button { display: flex; align-items: center; gap: 6px; padding: 0 16px; border: 0; background: linear-gradient(180deg, #ffd45a, #f0a81e); color: #2a1a04; font: 800 13px Orbitron; cursor: pointer; white-space: nowrap; }\r
  .landcard button.go { background: linear-gradient(180deg, #4fd6ff, #0096e0); color: #04121c; }\r
  .landcard button img { width: 16px; }\r
  .gmaphint { display: none; margin: 6px 0 0; font-size: 12.5px; color: var(--faint); text-align: center; }\r
  .gtabs { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; }\r
  .gtabs button { display: flex; align-items: center; gap: 7px; padding: 4px 12px 4px 4px; border: 0; border-radius: 999px; background: rgb(255 255 255 / 5%); box-shadow: inset 0 0 0 1px var(--line); color: var(--dim); font: 800 11.5px Orbitron; text-transform: uppercase; cursor: pointer; }\r
  .gtabs button img { width: 24px; height: 24px; border-radius: 50%; object-fit: cover; }\r
  .gtabs button.on { background: rgb(0 186 255 / 14%); box-shadow: inset 0 0 0 1.5px var(--cyan); color: #fff; }\r
  .gkeys { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; margin-top: 14px; }\r
  .gkeys div { display: flex; gap: 12px; align-items: center; padding: 10px 12px; border-radius: 12px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); font-size: 14px; color: var(--dim); }\r
  .gkeys img { flex: none; width: 40px; height: 40px; object-fit: contain; }\r
  .gkeys .hotkey img { filter: drop-shadow(0 0 2px #fff) drop-shadow(0 0 6px #ffb347) drop-shadow(0 0 12px #ff5a1f); }\r
  .gkeys b { display: block; font: 800 13.5px Orbitron; color: #fff; }\r
\r
  /* the tavern */\r
  .tav { padding: 0; overflow: hidden; }\r
  .tavtop { display: grid; grid-template-columns: 230px minmax(0, 1fr); }\r
  .tavrec { position: relative; display: grid; justify-items: center; align-content: center; gap: 10px; padding: 22px 16px; background: radial-gradient(90% 70% at 50% 40%, rgb(255 122 46 / 22%), transparent 70%), linear-gradient(180deg, #1a0f12, #0b0a14); border-right: 1px solid var(--line); }\r
  .tavrec .gc.big { width: 150px; }\r
  .tavrec b { font: 800 12px Orbitron; letter-spacing: 0.18em; color: var(--gold); text-transform: uppercase; }\r
  .tavrec small { font-size: 12.5px; color: var(--faint); text-align: center; }\r
  .tavdeal { display: grid; gap: 12px; align-content: start; padding: 18px 20px; }\r
  .tavcap { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }\r
  .tavcap b { font: 800 12px Orbitron; letter-spacing: 0.18em; text-transform: uppercase; color: #fff; }\r
  .tavcap span { font-size: 12.5px; color: var(--faint); }\r
  .price { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }\r
  .price s { font: 800 18px Orbitron; color: var(--faint); }\r
  .price strong { display: flex; align-items: center; gap: 6px; font: 900 30px Orbitron; color: var(--green); transition: color .2s; }\r
  .price strong img { width: 24px; }\r
  .price small { color: var(--faint); font-size: 13px; }\r
  .tmeter { position: relative; display: flex; height: 10px; border-radius: 5px; overflow: hidden; background: rgb(255 255 255 / 6%); }\r
  .tmeter i { background: linear-gradient(90deg, #1e8f5a, #4ee07a); transition: width .35s; }\r
  .tmeter u { background: repeating-linear-gradient(45deg, rgb(0 186 255 / 55%) 0 5px, rgb(0 186 255 / 25%) 5px 10px); transition: width .35s; }\r
  .tslots { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }\r
  .tslot { display: grid; grid-template-columns: 46px 1fr; grid-template-rows: auto auto; column-gap: 10px; align-items: center; min-height: 72px; padding: 8px; border: 0; border-radius: 12px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); text-align: left; color: inherit; cursor: pointer; animation: pop .2s ease both; }\r
  .tslot.empty { display: flex; align-items: center; justify-content: center; gap: 8px; cursor: default; box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / 14%); background: repeating-linear-gradient(45deg, rgb(255 255 255 / 2%) 0 8px, transparent 8px 16px); color: var(--faint); font-size: 12.5px; animation: none; }\r
  .tslot.empty i { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--line2); font: 900 11px Orbitron; font-style: normal; }\r
  .tslot img { grid-row: 1 / 3; width: 46px; border-radius: 5px; }\r
  .tslot b { font: 700 12.5px 'Titillium Web'; line-height: 1.2; }\r
  .tslot em { font: 800 12px Orbitron; font-style: normal; color: var(--air); }\r
  .tslot em.no { color: var(--faint); font-family: 'Titillium Web'; font-weight: 600; }\r
  .tslot.on { box-shadow: inset 0 0 0 1.5px rgb(63 216 255 / 60%); background: rgb(0 186 255 / 8%); }\r
  .wants { display: flex; flex-wrap: wrap; gap: 8px; }\r
  .want { display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 12px; border-radius: 999px; background: rgb(255 255 255 / 5%); box-shadow: inset 0 0 0 1px var(--line2); font-size: 13.5px; color: var(--dim); transition: all .25s; }\r
  .want em { padding: 1px 8px; border-radius: 999px; background: rgb(0 186 255 / 16%); font: 800 11.5px Orbitron; font-style: normal; color: #bfeaff; }\r
  .want.met { background: rgb(78 224 122 / 12%); box-shadow: inset 0 0 0 1.5px var(--green); color: #fff; }\r
  .want.met::before { content: '✓'; font-weight: 900; color: var(--green); }\r
  .want.met em { background: var(--green); color: #062016; }\r
  .tacts { display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; }\r
  .tacts .btn.gold { display: flex; align-items: center; gap: 6px; }\r
  .tacts .btn.gold img { width: 15px; }\r
  .twallet { padding: 16px 20px 20px; border-top: 1px solid var(--line); background: rgb(0 0 0 / 18%); }\r
  .twallet .tavcap { margin-bottom: 12px; }\r
  .nfts { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 10px; }\r
  .nft { position: relative; display: grid; gap: 6px; padding: 6px 6px 8px; border: 0; border-radius: 12px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); color: inherit; text-align: center; cursor: pointer; transition: transform .15s, box-shadow .15s; }\r
  .nft:hover { transform: translateY(-3px); }\r
  .nft img { width: 100%; border-radius: 7px; }\r
  .nft b { font: 700 12px 'Titillium Web'; line-height: 1.2; min-height: 2.4em; }\r
  .nft small { font-size: 11px; color: var(--faint); line-height: 1.3; }\r
  .nft em { position: absolute; top: 10px; right: 10px; padding: 1px 7px; border-radius: 999px; background: #0a2a3a; box-shadow: inset 0 0 0 1px var(--air); font: 800 11px Orbitron; font-style: normal; color: #bfeaff; }\r
  .nft em.no { background: rgb(0 0 0 / 70%); box-shadow: none; color: var(--faint); font: 600 10.5px 'Titillium Web'; }\r
  .nft.picked { box-shadow: inset 0 0 0 2px var(--cyan), 0 0 16px rgb(0 186 255 / 30%); }\r
  .nft.picked::after { content: 'On the table'; position: absolute; left: 6px; right: 6px; top: 46%; padding: 3px 0; border-radius: 5px; background: rgb(0 186 255 / 92%); font: 800 9.5px Orbitron; color: #04121c; text-transform: uppercase; }\r
  .nft.shake { animation: shake .35s; }\r
  @keyframes shake { 25% { translate: -4px 0; } 75% { translate: 4px 0; } }\r
\r
  /* the codex */\r
  .cdx { display: grid; grid-template-columns: minmax(0, 520px) minmax(0, 1fr); gap: 22px; align-items: start; }\r
  .codex { padding: 3px; border-radius: 18px; background: linear-gradient(160deg, #ffe7a0, #b47a1e 30%, #5a3d10 55%, #d9a640 80%, #fff0bd); box-shadow: 0 14px 34px rgb(0 0 0 / 50%); }\r
  .codex > div { display: grid; gap: 10px; padding: 16px; border-radius: 15px; background: linear-gradient(180deg, #0f1a3a, #0a1128); }\r
  .cx { border-radius: 10px; cursor: pointer; transition: box-shadow .15s, background .15s; }\r
  .cx:hover { box-shadow: 0 0 0 1.5px rgb(0 186 255 / 50%); }\r
  .cx.on { box-shadow: 0 0 0 2px var(--cyan), 0 0 18px rgb(0 186 255 / 35%); background: rgb(0 186 255 / 8%); }\r
  .cxhead { display: grid; grid-template-columns: auto 1fr auto; gap: 14px; align-items: start; }\r
  .cxhead .gc { width: 96px; }\r
  .cxhead .gc .nm { font-size: 8px; bottom: 4px; } .cxhead .gc .lv { width: 18px; height: 18px; } .cxhead .gc .lv b { font-size: 8px; } .cxhead .gc .el { width: 18px; height: 18px; padding: 2px; }\r
  .cxtitle { display: grid; gap: 4px; justify-items: start; min-width: 0; }\r
  .cxkick { padding: 0 4px; font: 800 10.5px Orbitron; letter-spacing: 0.12em; color: var(--mine); text-transform: uppercase; }\r
  .cxname { padding: 0 4px; margin: 0; font: 900 26px/1 Orbitron; text-transform: uppercase; color: #fff; }\r
  .cxrace { display: flex; align-items: center; gap: 6px; padding: 2px 4px; font-size: 13.5px; color: var(--dim); }\r
  .cxrace img { width: 16px; }\r
  .cxchips { display: flex; flex-wrap: wrap; gap: 5px; }\r
  .cxchips span { display: flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 999px; background: rgb(255 255 255 / 5%); box-shadow: inset 0 0 0 1px var(--line2); font-size: 12.5px; color: #fff; }\r
  .cxchips span.cx:hover { box-shadow: inset 0 0 0 1px var(--line2), 0 0 0 1.5px rgb(0 186 255 / 50%); }\r
  .cxscore { display: grid; place-items: center; align-content: center; width: 70px; height: 78px; clip-path: polygon(50% 0, 100% 22%, 100% 78%, 50% 100%, 0 78%, 0 22%); background: linear-gradient(180deg, #ffe7a0, #d39a33); color: #2a1a04; }\r
  .cxscore b { font: 900 24px/1 Orbitron; } .cxscore small { font: 800 9px Orbitron; letter-spacing: 0.14em; }\r
  .cxscore.on { filter: drop-shadow(0 0 8px var(--cyan)); }\r
  .cxup { display: flex; justify-content: space-between; gap: 6px; padding: 8px 12px; border-radius: 10px; box-shadow: inset 0 0 0 1px var(--line); font-size: 12.5px; color: var(--faint); }\r
  .cxup b { font: 800 13px Orbitron; color: #fff; } .cxup b.neg { color: var(--enemy); }\r
  .cxup .cx { padding: 2px 4px; }\r
  .cxsec { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 4px; font: 800 11px Orbitron; letter-spacing: 0.24em; color: var(--gold); text-transform: uppercase; }\r
  .cxsec::before, .cxsec::after { content: '◆'; font-size: 8px; }\r
  .cxstat { display: grid; grid-template-columns: 112px 1fr 76px 16px; align-items: center; gap: 10px; padding: 3px 6px; }\r
  .cxstat small { display: flex; align-items: center; gap: 7px; font: 800 11.5px Orbitron; letter-spacing: 0.06em; text-transform: uppercase; color: var(--dim); }\r
  .cxstat small img { width: 14px; }\r
  .cxseg { display: flex; gap: 3px; } .cxseg i { flex: 1; height: 7px; border-radius: 2px; background: rgb(255 255 255 / 9%); }\r
  .cxseg i.f { background: var(--g); }\r
  .cxstat b { font: 800 14px Orbitron; text-align: right; white-space: nowrap; } .cxstat b small { display: inline; font: 600 11px 'Titillium Web'; color: var(--faint); letter-spacing: 0; }\r
  .cxstat > img, .cxres img.g { width: 14px; }\r
  .cxres { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }\r
  .cxres > span { display: grid; justify-items: center; gap: 4px; padding: 6px 0; }\r
  .cxres .hex { display: grid; place-items: center; width: 34px; height: 38px; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); background: var(--ec); }\r
  .cxres .hex::before { content: ''; position: absolute; }\r
  .cxres .hex span { display: grid; place-items: center; width: 30px; height: 34px; clip-path: inherit; background: #0d1530; }\r
  .cxres .hex img { width: 16px; }\r
  .cxres b { display: flex; align-items: center; gap: 3px; font: 800 12.5px Orbitron; }\r
  .cxab { display: grid; gap: 4px; padding: 0 12px 10px; border-radius: 10px; box-shadow: inset 0 0 0 1px var(--line); }\r
  .cxab .rib { justify-self: start; display: flex; margin: -1px 0 2px; }\r
  .cxab .rib i { padding: 1px 12px; background: var(--r); clip-path: polygon(0 0, 100% 0, 92% 100%, 8% 100%); font: 800 9.5px Orbitron; font-style: normal; letter-spacing: 0.16em; color: #0a0d18; text-transform: uppercase; }\r
  .cxab .rib i.lock { background: #2b3550; color: #9fb0d6; margin-left: -4px; }\r
  .cxab b { font-size: 13.5px; color: #fff; } .cxab p { margin: 0; font-size: 12.5px; color: var(--dim); }\r
  .cxab .row { display: flex; justify-content: space-between; gap: 8px; align-items: baseline; } .cxab .row em { font: 800 10.5px Orbitron; font-style: normal; color: var(--faint); white-space: nowrap; }\r
  .cxab.locked b { color: var(--dim); }\r
  .cxwhat { position: sticky; top: 16px; display: grid; gap: 10px; padding: 18px; border-radius: 16px; background: rgb(0 186 255 / 7%); box-shadow: inset 0 0 0 1px rgb(0 186 255 / 30%); }\r
  .cxwhat h4 { margin: 0; font: 900 17px Orbitron; color: #fff; text-transform: uppercase; }\r
  .cxwhat p { margin: 0; color: var(--dim); font-size: 15px; }\r
  .cxwhat small { font: 800 10.5px Orbitron; letter-spacing: 0.2em; color: var(--cyan); text-transform: uppercase; }\r
  .grades { display: grid; gap: 5px; margin-top: 4px; }\r
  .grades span { display: flex; align-items: center; gap: 8px; font-size: 13.5px; color: var(--dim); }\r
  .grades img { width: 15px; } .grades i { width: 28px; height: 7px; border-radius: 2px; background: var(--g); }\r
  .explain { margin-top: 14px; min-height: 76px; padding: 12px 14px; border-radius: 12px; background: rgb(0 186 255 / 8%); box-shadow: inset 0 0 0 1px rgb(0 186 255 / 30%); font-size: 15px; color: var(--dim); }\r
  .explain b { color: #fff; }\r
\r
  /* building a team: the dungeon's picker */\r
  .tm { padding: 0; overflow: visible; }\r
  .tmhead { display: flex; align-items: baseline; gap: 10px; padding: 16px 18px 0; }\r
  .tmhead b { font: 900 15px Orbitron; letter-spacing: 0.1em; color: var(--cyan); text-transform: uppercase; }\r
  .tmhead span { font: 800 13px Orbitron; color: var(--faint); }\r
  .tmslots { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)) minmax(0, 1.25fr); gap: 10px; padding: 12px 18px 18px; }\r
  .tmslot { display: grid; place-items: center; align-content: center; gap: 2px; aspect-ratio: 3 / 4.1; border-radius: 10px; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 12%); background: rgb(0 0 0 / 22%); color: var(--faint); font-size: 12px; text-align: center; }\r
  .tmslot::before { content: '+'; font: 400 22px 'Titillium Web'; color: var(--dim); }\r
  .tmslot.full { padding: 0; box-shadow: none; background: none; cursor: pointer; }\r
  .tmslot.full::before { display: none; }\r
  .tmslot.nft { aspect-ratio: auto; display: flex; gap: 6px; padding: 8px; box-shadow: inset 0 0 0 1px rgb(143 123 255 / 55%); background: rgb(143 123 255 / 8%); }\r
  .tmslot.nft::before { display: none; }\r
  .tmslot.nft span { display: grid; gap: 3px; justify-items: center; font: 800 9.5px Orbitron; color: #cfc6ff; text-transform: uppercase; }\r
  .tmslot.nft img { width: 100%; max-width: 70px; border-radius: 6px; }\r
  .tmgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 12px; padding: 18px; border-top: 1px solid var(--line); background: rgb(0 0 0 / 16%); }\r
  .tmbar { display: flex; align-items: center; gap: 14px; padding: 12px 18px; border-top: 1px solid var(--line); border-radius: 0 0 16px 16px; background: rgb(6 10 22 / 70%); }\r
  .tmbar .mini { display: flex; gap: 6px; }\r
  .tmbar .mini i { width: 30px; height: 40px; border-radius: 5px; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 16%); background: center / cover; }\r
  .tmbar small { color: var(--dim); font-size: 13.5px; }\r
  .tmbar .btn { margin-left: auto; }\r
  .tmnote { padding: 0 18px 14px; min-height: 22px; font-size: 13.5px; color: var(--faint); }\r
  .tmnote b { color: #fff; }\r
\r
  /* the game's compact card */\r
  .rc { position: relative; display: block; width: 100%; aspect-ratio: 3 / 4.1; padding: 0; border: 0; border-radius: 10px; background: linear-gradient(165deg, #a9bbdc, #56688d 38%, #2e3a57 68%, #7d91b6); box-shadow: 0 5px 12px rgb(0 0 0 / 50%); cursor: pointer; transition: transform .15s, box-shadow .15s; }\r
  .rc:hover { transform: translateY(-3px); }\r
  .rc .pic { position: absolute; inset: 4px; overflow: hidden; border-radius: 7px; background: center / cover; box-shadow: inset 0 0 0 2px var(--ec); }\r
  .rc .pic img { position: absolute; left: -38%; top: -2%; width: 176%; max-width: none; }\r
  .rc .pic::after { content: ''; position: absolute; inset: auto 0 0; height: 42%; background: linear-gradient(transparent, rgb(3 7 18 / 88%)); }\r
  .rc .lv { position: absolute; left: -2px; top: -2px; z-index: 2; display: grid; place-items: center; width: 28%; aspect-ratio: 1; }\r
  .rc .lv::before { content: ''; position: absolute; inset: 14%; transform: rotate(45deg); border-radius: 3px; background: #0b1426; box-shadow: 0 0 0 1.5px rgb(255 255 255 / 55%); }\r
  .rc .lv b { position: relative; font: 900 clamp(9px, 1.05vw, 12px) Orbitron; color: #fff; }\r
  .rc .asc { position: absolute; left: 9%; top: 27%; z-index: 2; font: 800 clamp(8px, 0.9vw, 10.5px) Orbitron; color: #ffd979; text-shadow: 0 0 4px #000; }\r
  .rc .el { position: absolute; right: 7px; top: 7px; z-index: 2; width: 24%; aspect-ratio: 1; padding: 4%; border-radius: 50%; background: #0b1426; box-shadow: 0 0 0 1.5px var(--ec); }\r
  .rc .nm { position: absolute; left: 4px; right: 4px; bottom: 13%; z-index: 2; text-align: center; font: 800 clamp(8px, 0.95vw, 11.5px) Orbitron; text-transform: uppercase; color: #fff; text-shadow: 0 0 4px #000, 0 0 4px #000; white-space: nowrap; overflow: hidden; }\r
  .rc .nm.long { font-size: clamp(7px, 0.8vw, 9.5px); }\r
  .rc .xp { position: absolute; left: 18%; right: 18%; bottom: 7%; z-index: 2; height: 3px; background: repeating-linear-gradient(90deg, #f2c35a 0 17%, transparent 17% 20%); }\r
  .rc.picked { box-shadow: 0 0 0 2.5px var(--cyan), 0 0 18px rgb(0 186 255 / 55%); }\r
  .rc.busy .pic { filter: grayscale(0.85) brightness(0.55); }\r
  .rc .tag { position: absolute; left: 50%; top: -8px; z-index: 4; transform: translateX(-50%); padding: 1px 10px; clip-path: polygon(8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%, 0 50%); white-space: nowrap; font: 900 clamp(7px, 0.75vw, 9px) Orbitron; letter-spacing: 0.14em; text-transform: uppercase; pointer-events: none; }\r
  .rc .tag.team, .rc .tag.market { color: #062033; background: linear-gradient(180deg, #a8ecff, #00baff); }\r
  .rc .tag.payday { color: #fff; background: linear-gradient(180deg, #ff7a88, #c3203a); }\r
  .rc.due { animation: due 1.6s ease-in-out infinite; }\r
  @keyframes due { 50% { box-shadow: 0 0 0 2.5px var(--enemy), 0 0 16px rgb(255 77 94 / 60%); } }\r
  .rc.shake { animation: shake .35s; }\r
\r
  /* the overlay on a resting pointer, as the game's pickers open it */\r
  .hovc { position: fixed; z-index: 50; width: 560px; padding: 16px; border-radius: 14px; background: #0c1430; box-shadow: 0 0 0 1px rgb(120 160 255 / 45%), 0 18px 40px rgb(0 0 0 / 65%); pointer-events: none; animation: pop .14s ease both; }\r
  .hovc h4 { margin: 0 0 4px; font: 900 21px Orbitron; text-transform: uppercase; color: #fff; }\r
  .hovc .ln { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 13px; color: var(--dim); }\r
  .hovc .ln img { width: 15px; }\r
  .hovc .ln span { padding: 0 7px; border-radius: 5px; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 30%); font: 800 10.5px Orbitron; color: #fff; text-transform: uppercase; }\r
  .hovc .ln span.g { background: rgb(78 224 122 / 14%); box-shadow: inset 0 0 0 1px var(--green); color: var(--green); }\r
  .hovc .cols { display: grid; grid-template-columns: 1.15fr 1fr; gap: 6px 18px; }\r
  .hovc .r { display: grid; grid-template-columns: 94px 1fr 58px 12px; align-items: center; gap: 6px; font: 800 10.5px Orbitron; color: var(--dim); text-transform: uppercase; }\r
  .hovc .cols > div:last-child .r { grid-template-columns: 80px 1fr 40px 12px; }\r
  .hovc .r em { display: flex; align-items: center; gap: 5px; font-style: normal; }\r
  .hovc .r em img, .hovc .r > img { width: 12px; }\r
  .hovc .r i { display: flex; gap: 1.5px; } .hovc .r i u { flex: 1; height: 5px; background: rgb(255 255 255 / 10%); text-decoration: none; transform: skewX(-20deg); } .hovc .r i u.f { background: var(--g); }\r
  .hovc .r b { font-size: 12.5px; color: #fff; text-align: right; white-space: nowrap; } .hovc .r b small { font: 600 10px 'Titillium Web'; color: var(--faint); }\r
  .hovc .tg { margin: 10px 0 8px; font-size: 13px; color: var(--dim); } .hovc .tg b { color: #fff; }\r
  .hovc .abs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\r
  .hovc .ab { padding: 0 10px 8px; border-radius: 8px; box-shadow: inset 0 0 0 1px var(--line2); font-size: 12px; color: var(--dim); }\r
  .hovc .ab.wide { grid-column: 1 / -1; }\r
  .hovc .ab .rib { display: flex; margin: -1px 0 3px; }\r
  .hovc .ab .rib i { padding: 0 10px; background: var(--r); clip-path: polygon(0 0, 100% 0, 92% 100%, 8% 100%); font: 800 9px Orbitron; font-style: normal; letter-spacing: 0.14em; color: #0a0d18; text-transform: uppercase; }\r
  .hovc .ab .rib i.lock { background: #2b3550; color: #9fb0d6; margin-left: -3px; }\r
  .hovc .ab b { display: block; font-size: 12.5px; color: #fff; }\r
\r
  /* fight sim */\r
  .sim { display: grid; gap: 12px; }\r
  .lanes { display: grid; gap: 8px; }\r
  .lane { display: grid; grid-template-columns: 210px 1fr; align-items: center; gap: 12px; }\r
  .lane .who { display: flex; align-items: center; gap: 8px; font: 800 12.5px Orbitron; }\r
  .lane .who img { width: 30px; height: 30px; border-radius: 8px; object-fit: cover; object-position: top; background: #111; }\r
  .lane .who.me { color: var(--mine); } .lane .who.them { color: var(--enemy); }\r
  .track { position: relative; height: 30px; border-radius: 8px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .track i { position: absolute; top: 4px; width: 22px; height: 22px; margin-left: -11px; display: grid; place-items: center; border-radius: 50%; font: 900 10.5px Orbitron; font-style: normal; color: #041318; opacity: .35; transition: opacity .2s, transform .2s; }\r
  .track i.me { background: var(--mine); } .track i.them { background: var(--enemy); color: #fff; }\r
  .track i.done { opacity: 1; } .track i.now { opacity: 1; transform: scale(1.35); box-shadow: 0 0 0 3px #fff; }\r
  .clock { position: absolute; top: -4px; bottom: -4px; width: 2px; background: var(--gold); box-shadow: 0 0 8px var(--gold); transition: left .3s; }\r
  .simctl { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }\r
  .simlog { min-height: 48px; font-size: 14.5px; color: var(--dim); }\r
  .dmg { display: grid; grid-template-columns: 1fr auto; gap: 18px; align-items: center; }\r
  .dmgbar { position: relative; height: 34px; border-radius: 9px; overflow: hidden; background: rgb(255 255 255 / 5%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .dmgbar .hit { position: absolute; left: 0; top: 0; bottom: 0; background: linear-gradient(90deg, #ff7a2e, #ffb35a); transition: width .2s; }\r
  .dmgbar .blk { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(45deg, rgb(63 216 255 / 30%) 0 6px, rgb(63 216 255 / 14%) 6px 12px); transition: left .2s, width .2s; }\r
  .dmgbar span { position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-between; padding: 0 12px; font: 800 12.5px Orbitron; text-shadow: 0 0 4px #000; }\r
  .big { font: 900 30px Orbitron; color: var(--gold2); }\r
\r
  /* the battle view: the game's land stage, its fighters and their swings */\r
  .bvw { width: 100%; max-width: 720px; margin: 0 auto; border-radius: 14px; overflow: hidden; box-shadow: inset 0 0 0 1px var(--line2); background: #05101e; }\r
  .bv { position: relative; aspect-ratio: 16 / 9; overflow: hidden; container-type: size; --impact: 580ms; --cyc: 1450ms; --unit: 17cqw; --ratio: 0.5625; }\r
  .bv > .bk, .bv > .gd { position: absolute; left: 0; width: 100%; pointer-events: none; }\r
  .bv > .bk { top: 0; height: 37.9%; }\r
  .bv > .gd { top: 34.3%; height: 65.7%; }\r
  .bv > .fw { position: absolute; left: 0; right: 0; top: 37%; bottom: 0; overflow: hidden; perspective: 80cqw; perspective-origin: 50% 0; }\r
  .bv > .fw i { position: absolute; left: -150%; width: 400%; top: 0; height: 150%; transform-origin: 50% 0; transform: rotateX(74deg); background-repeat: repeat; background-size: 1.7% auto; }\r
  .bv > .fw::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgb(10 30 30 / 45%), transparent 40%); }\r
  .bv > .grade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgb(4 8 20 / 55%), transparent 26%, transparent 70%, rgb(4 8 20 / 55%)); }\r
  .bvtop { position: absolute; left: 3%; right: 3%; top: 4%; z-index: 6; display: grid; grid-template-columns: 1fr auto 1fr; gap: 12px; align-items: center; }\r
  .bvtop .side { display: grid; gap: 4px; font: 900 clamp(10px, 1.6cqw, 15px) Orbitron; text-transform: uppercase; text-shadow: 0 0 6px #000; }\r
  .bvtop .side.them { text-align: right; }\r
  .bvtop .side i { display: block; height: 7px; border-radius: 4px; background: rgb(0 0 0 / 45%); overflow: hidden; }\r
  .bvtop .side i u { display: block; height: 100%; background: linear-gradient(90deg, #19d3c5, #00baff); transition: width .4s var(--impact); }\r
  .bvtop .side.them i u { margin-left: auto; background: linear-gradient(90deg, #ff4d5e, #ff8a5a); }\r
  .bvtop .me { color: var(--mine); } .bvtop .them { color: var(--enemy); }\r
  .bvtop .mid { padding: 3px 12px; border-radius: 6px; background: rgb(0 0 0 / 60%); font: 800 clamp(9px, 1.3cqw, 12px) Orbitron; color: #fff; }\r
\r
  /* a fighter on the field, as the game's land stage draws it: the disc, the puppet, and over it the plate, the bar, the brackets and the numbers */\r
  .bu { position: absolute; z-index: 3; width: 17cqw; translate: -50% -100%; --su: calc(17cqw / 22); --away: -1; --lean: -1; }\r
  .bu.them { --away: 1; --lean: 1; }\r
  .bu .plat { position: absolute; left: 50%; bottom: -5%; width: 112%; height: 15%; translate: -50% 0; border: 2px solid var(--pr); border-radius: 50%; background: radial-gradient(closest-side, color-mix(in srgb, var(--pr) 45%, transparent), rgb(0 0 0 / 0%)); box-shadow: 0 0 14px rgb(0 0 0 / 55%); }\r
  .bu.me { --pr: rgb(25 211 197 / 80%); } .bu.them { --pr: rgb(255 77 94 / 75%); }\r
  .bu.atk .plat { border-color: rgb(255 196 90); box-shadow: 0 0 22px rgb(255 150 30 / 70%); }\r
  .bu.def .plat { border-color: rgb(255 90 110); box-shadow: 0 0 22px rgb(255 50 70 / 65%); }\r
  .bu .fig { position: relative; display: block; aspect-ratio: 357 / 512; }\r
  .bu .body, .bu .rig, .bu .torso, .bu .fallen { position: absolute; inset: 0; }\r
  .bu .body { transform-origin: 50% 100%; }\r
  .bu .art { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: bottom; filter: drop-shadow(0 6px 8px rgb(0 0 0 / 60%)); }\r
  .bu.them .art { transform: scaleX(-1); }\r
  /* the puppet: the legs stand, the upper half breathes, each fighter on its own beat */\r
  .bu .legs { clip-path: inset(56% 0 0 0); }\r
  .bu .torso > .art { clip-path: inset(0 0 41% 0); }\r
  .bu .torso { transform-origin: 50% 56%; animation: lunit-idle 2.4s ease-in-out var(--idl, 0s) infinite; }\r
  @keyframes lunit-idle { 50% { transform: translateY(-1.2%) rotate(calc(var(--lean) * -1.4deg)); } }\r
  /* hit: the upper half snaps back from the blow as it lands */\r
  .bu.def .torso { animation: lunit-hit 380ms ease-out var(--impact); }\r
  @keyframes lunit-hit { 0% { transform: rotate(calc(var(--lean) * 14deg)) translateX(calc(var(--lean) * 3%)); } 60% { transform: rotate(calc(var(--lean) * -4deg)); } }\r
  .bu .flash { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(50% 40% at 50% 55%, rgb(255 255 255 / 90%), rgb(255 255 255 / 0%) 70%); animation: flash 320ms ease-out var(--impact) both; }\r
  @keyframes flash { from { opacity: 1; transform: scale(0.8); } to { opacity: 0; transform: scale(1.3); } }\r
  /* down: a white flash, the knees give, it tips back around its feet, bounces once and lies greyed in a puff of dust */\r
  .bu .fallen { transform-origin: 50% 96%; transform: rotate(calc(var(--lean) * 90deg)); filter: grayscale(0.8) brightness(0.55); animation: land-ko 1400ms cubic-bezier(0.5, 0, 0.7, 1) var(--kod, 0s) both; }\r
  @keyframes land-ko { 0% { transform: none; filter: brightness(1); } 7% { transform: none; filter: brightness(2.4); } 16% { transform: translateY(2%) scaleY(0.93) rotate(calc(var(--lean) * -5deg)); filter: brightness(1.1); animation-timing-function: cubic-bezier(0.55, 0, 0.85, 0.4); } 58% { transform: rotate(calc(var(--lean) * 93deg)); filter: brightness(1); animation-timing-function: ease-out; } 67% { transform: translateY(-3%) rotate(calc(var(--lean) * 84deg)); } 76% { transform: rotate(calc(var(--lean) * 90deg)); filter: brightness(1); } }\r
  .bu .dust { position: absolute; left: 50%; bottom: -6%; width: 150%; height: 26%; translate: calc(-50% + var(--lean) * 30%) 0; border-radius: 50%; background: radial-gradient(closest-side, rgb(196 178 132 / 80%), rgb(150 132 92 / 35%) 55%, rgb(150 132 92 / 0%)); opacity: 0; pointer-events: none; animation: land-ko-dust 1400ms ease-out var(--kod, 0s) both; }\r
  @keyframes land-ko-dust { 0%, 56% { opacity: 0; transform: scale(0.3); } 64% { opacity: 0.9; transform: scale(1); } 100% { opacity: 0; transform: scale(1.5) translateY(-20%); } }\r
  .bu.dead .plat { animation: plat-down .4s ease-out var(--kod, 0s) both; }\r
  @keyframes plat-down { to { width: 150%; translate: calc(-50% + var(--lean) * 26%) 0; opacity: 0.45; } }\r
  .bu.dead .over { animation: over-out .4s var(--kod, 0s) forwards; }\r
  @keyframes over-out { to { opacity: 0; } }\r
  .bu.dead .ret { animation: over-out .2s var(--kod, 0s) forwards; }\r
  /* the plate and health bar over the head */\r
  .bu .over { position: absolute; left: 50%; bottom: 100%; translate: -50% -4px; display: grid; justify-items: center; gap: 3px; width: 100%; }\r
  .bu .plate { display: flex; align-items: center; gap: 5px; white-space: nowrap; font: 800 clamp(8px, 1.15cqw, 11px) Orbitron; color: #fff; text-shadow: 0 0 3px #000; }\r
  .bu .plate img { width: clamp(10px, 1.5cqw, 14px); }\r
  .bu .hpbar { position: relative; display: block; width: 62%; height: clamp(5px, 0.7cqw, 8px); background: #10151f; border: 1px solid #2b3547; border-radius: 2px; overflow: hidden; }\r
  .bu .hpbar i, .bu .hpbar u { position: absolute; left: 0; top: 0; width: 100%; height: 100%; transform-origin: left; scale: var(--from) 1; animation: hpdrain 170ms cubic-bezier(0.4, 0, 1, 1) var(--impact) forwards; }\r
  .bu .hpbar i { background: rgb(255 255 255 / 70%); animation: hpdrain 520ms cubic-bezier(0.4, 0, 0.2, 1) calc(var(--impact) + 260ms) forwards; }\r
  .bu .hpbar u { background: linear-gradient(180deg, #7ce85a, #35a814); text-decoration: none; }\r
  .bu .hpbar[data-band='mid'] u { background: linear-gradient(180deg, #ffd44d, #e09b12); }\r
  .bu .hpbar[data-band='low'] u { background: linear-gradient(180deg, #ff7a7a, #d81f3c); }\r
  @keyframes hpdrain { to { scale: var(--to) 1; } }\r
  /* the brackets round the target, snapping in as the attacker winds up */\r
  .bu .ret { position: absolute; inset: -6% -14% 0; z-index: 3; pointer-events: none; animation: lunit-ret-in 320ms cubic-bezier(0.2, 0.9, 0.3, 1.35) both, lunit-ret-breathe 900ms ease-in-out 320ms infinite; }\r
  .bu .ret i { position: absolute; width: 24%; height: 24%; border: 0.22cqw solid #ff5a6a; filter: drop-shadow(0 0 3px #ff5a6a); }\r
  .bu .ret i:nth-child(1) { top: 0; left: 0; border-right: 0; border-bottom: 0; }\r
  .bu .ret i:nth-child(2) { top: 0; right: 0; border-left: 0; border-bottom: 0; }\r
  .bu .ret i:nth-child(3) { bottom: 0; left: 0; border-right: 0; border-top: 0; }\r
  .bu .ret i:nth-child(4) { bottom: 0; right: 0; border-left: 0; border-top: 0; }\r
  @keyframes lunit-ret-in { from { opacity: 0; transform: scale(1.4) rotate(45deg); } }\r
  @keyframes lunit-ret-breathe { 50% { transform: scale(1.06); } }\r
  /* the number the blow throws up: swollen, settled to be read, lifted away */\r
  .bu .pop { position: absolute; left: 50%; top: 22%; z-index: 26; font: 900 3.4cqw/1 Orbitron; text-align: center; white-space: nowrap; color: #fff; text-shadow: 0 0 2px #000, 0 2px 0 #000, 0 0 14px rgb(0 0 0 / 80%); opacity: 0; pointer-events: none; animation: lunit-pop 1000ms ease-out var(--impact) forwards; --pop-min: -4.5cqw; }\r
  .bu .pop small { display: block; margin-top: 2px; font-size: 1.4cqw; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: #c4cde0; }\r
  .bu .pop.big { font-size: 4.6cqw; color: #ffd979; }\r
  .bu .pop.kill { font-size: 5cqw; color: #ff5a6a; }\r
  @keyframes lunit-pop { 0% { transform: translate(-50%, min(-20%, calc(var(--pop-min) * 0.13))) scale(0.4); opacity: 0; } 18% { transform: translate(-50%, min(-60%, calc(var(--pop-min) * 0.4))) scale(1.25); opacity: 1; } 32% { transform: translate(-50%, min(-70%, calc(var(--pop-min) * 0.47))) scale(1); } 80% { opacity: 1; } 100% { transform: translate(-50%, min(-150%, var(--pop-min))) scale(1); opacity: 0; } }\r
\r
  /* the swings, each class its own (Hunter: Piercing Shot; Juggernaut: Thunder Clap; Mystic: Moonbeam) */\r
  .bu.atk.c-hunter .body { animation: atk-draw var(--cyc) cubic-bezier(.35,.1,.3,1) both; }\r
  .bu.atk.c-juggernaut .body { animation: atk-slam var(--cyc) cubic-bezier(.35,.1,.3,1) both; }\r
  .bu.atk.c-mystic .body { animation: atk-lift var(--cyc) cubic-bezier(.35,.1,.3,1) both; }\r
  .bu.atk.c-mystic .rig { animation: atk-glow var(--cyc) ease-in-out calc(var(--cyc) * 0.1) both; --gc: #4ee6c2; }\r
  .bu.atk.c-hunter .rig { animation: atk-glow var(--cyc) ease-in-out calc(var(--cyc) * 0.12) both; --gc: #ffd979; }\r
  @keyframes atk-draw { 0%, 10% { transform: none; } 32% { transform: translateX(calc(var(--away) * 2 * var(--su))) scale(0.98); } 35% { transform: translateX(calc(var(--away) * 3.5 * var(--su))); } 38%, 100% { transform: none; } }\r
  @keyframes atk-slam { 0%, 14% { transform: none; } 26% { transform: translateY(calc(-7 * var(--su))) scale(1.04); } 31% { transform: translateY(calc(0.4 * var(--su))) scale(1.1, 0.9); } 38%, 100% { transform: none; } }\r
  @keyframes atk-lift { 0%, 10% { transform: none; } 24%, 40% { transform: translateY(calc(-3 * var(--su))) scale(1.03); } 52%, 100% { transform: none; } }\r
  @keyframes atk-glow { 0%, 24%, 100% { filter: drop-shadow(0 0 6px rgb(255 190 90 / 70%)) brightness(1); } 2% { filter: drop-shadow(0 0 8px var(--gc)) brightness(1.1); } 20% { filter: drop-shadow(0 0 22px var(--gc)) brightness(1.35); } }\r
  .bu.def.t-hunter .body { animation: took-big var(--cyc) cubic-bezier(.2,.9,.3,1) var(--impact) both; }\r
  .bu.def.t-juggernaut .body { animation: took-up var(--cyc) cubic-bezier(.2,.9,.3,1) var(--impact) both; }\r
  .bu.def.t-mystic .body { animation: took-crush var(--cyc) cubic-bezier(.2,.9,.3,1) var(--impact) both; }\r
  .bu.dead .body { animation: none; }\r
  @keyframes took-up { 0% { transform: none; } 2% { transform: translateY(calc(-6 * var(--su))) rotate(calc(var(--away) * -6deg)); } 8% { transform: translateY(calc(-9 * var(--su))) rotate(calc(var(--away) * -10deg)); } 14% { transform: translateY(0) scale(1.05, 0.93); } 18%, 100% { transform: none; } }\r
  @keyframes took-crush { 0% { transform: none; } 2% { transform: scale(1.08, 0.8); } 6% { transform: scale(0.94, 1.06); } 12%, 100% { transform: none; } }\r
  @keyframes took-big { 0% { transform: none; } 2% { transform: translateX(calc(var(--away) * 7 * var(--su))) rotate(calc(var(--away) * 9deg)) scale(0.92); } 9% { transform: translateX(calc(var(--away) * 5 * var(--su))) rotate(calc(var(--away) * 6deg)); } 24%, 100% { transform: none; } }\r
\r
  /* ---- from the game's battle.css: the blow's effect on the field ---- */\r
  .bv > .bfx { z-index: 5; }\r
  .bv.shake > :is(.bu, .bfx) { animation: field-shake-0 calc(var(--cyc) * 0.05) linear var(--impact) both; }\r
  @keyframes field-shake-0 {\r
    0%, 100% { transform: none; }\r
    20% { transform: translate(calc(-3px * var(--shake)), calc(2px * var(--shake))); }\r
    40% { transform: translate(calc(2.6px * var(--shake)), calc(-1.5px * var(--shake))); }\r
    60% { transform: translate(calc(-1.8px * var(--shake)), calc(0.9px * var(--shake))); }\r
    80% { transform: translate(calc(0.9px * var(--shake)), 0); }\r
  }\r
  @keyframes field-shake-1 {\r
    0%, 100% { transform: none; }\r
    20% { transform: translate(calc(-3px * var(--shake)), calc(2px * var(--shake))); }\r
    40% { transform: translate(calc(2.6px * var(--shake)), calc(-1.5px * var(--shake))); }\r
    60% { transform: translate(calc(-1.8px * var(--shake)), calc(0.9px * var(--shake))); }\r
    80% { transform: translate(calc(0.9px * var(--shake)), 0); }\r
  }\r
  @keyframes field-flurry-0 {\r
    0%, 20%, 40%, 60%, 80%, 100% { transform: none; }\r
    7%, 47%, 87% { transform: translate(calc(-2.4px * var(--shake)), calc(1.5px * var(--shake))); }\r
    13%, 53%, 93% { transform: translate(calc(2.1px * var(--shake)), calc(-1.2px * var(--shake))); }\r
  }\r
  @keyframes field-flurry-1 {\r
    0%, 20%, 40%, 60%, 80%, 100% { transform: none; }\r
    7%, 47%, 87% { transform: translate(calc(-2.4px * var(--shake)), calc(1.5px * var(--shake))); }\r
    13%, 53%, 93% { transform: translate(calc(2.1px * var(--shake)), calc(-1.2px * var(--shake))); }\r
  }\r
  \r
  \r
  /* ---- the effect layer ---- */\r
  .bfx {\r
    /* Where things are, from the two fighters' feet and depth. */\r
    --axp: calc(var(--ax) * 1%);\r
    --txp: calc(var(--tx) * 1%);\r
    --ach: calc(var(--ay) * 1% - var(--unit) * 0.79 * var(--da));\r
    --tch: calc(var(--ty) * 1% - var(--unit) * 0.79 * var(--dt));\r
    --tft: calc(var(--ty) * 1%);\r
    --aft: calc(var(--ay) * 1%);\r
    /* Chest to chest, and feet to feet. */\r
    --mx: calc((var(--tx) - var(--ax)) * 1cqw);\r
    --my: calc((var(--ty) - var(--ay)) * var(--ratio) * 1cqw - (var(--dt) - var(--da)) * var(--unit) * 0.79);\r
    --fx: calc((var(--tx) - var(--ax)) * 1cqw);\r
    --fy: calc((var(--ty) - var(--ay)) * var(--ratio) * 1cqw);\r
    /* One unit of the drawing, at the target and at the attacker. */\r
    --st: calc(var(--unit) / 22 * var(--dt));\r
    --sa: calc(var(--unit) / 22 * var(--da));\r
    position: absolute;\r
    inset: 0;\r
    z-index: 320;\r
    pointer-events: none;\r
  }\r
  \r
  /*\r
   * A piece, by default centred on a point near the target: --x drawing units\r
   * on past it (away from the attacker), --y below its feet, --w by --h in\r
   * size, starting --t of the way through the cycle. Pieces that start at the\r
   * attacker or fly across set their own place.\r
   */\r
  .bfx > i {\r
    --x: 0;\r
    --y: 0;\r
    --w: 10;\r
    --h: 10;\r
    --t: 0.4;\r
    --c: #fff;\r
    position: absolute;\r
    display: block;\r
    left: calc(var(--txp) + var(--dir) * var(--x) * var(--st));\r
    top: calc(var(--tft) + var(--y) * var(--st));\r
    width: calc(var(--w) * var(--st));\r
    height: calc(var(--h) * var(--st));\r
    margin: calc(var(--h) * var(--st) / -2) 0 0 calc(var(--w) * var(--st) / -2);\r
    opacity: 0;\r
    animation: sig-pop var(--cyc) ease-out calc(var(--cyc) * var(--t)) both;\r
  }\r
  /* Pieces drawn in layers: an inner shape with a motion of its own. */\r
  .bfx--consecration > i:nth-child(1)::before,\r
  .bfx--nether > i:nth-child(3)::before,\r
  .bfx--bombs > i:nth-child(-n + 3)::before,\r
  .bfx--bombs > i:nth-child(6)::before,\r
  .bfx--cluster > i:nth-child(1)::before {\r
    content: '';\r
    position: absolute;\r
    inset: 0;\r
  }\r
  \r
  /* Flying from the attacker's chest to the target's, over --span of the cycle. */\r
  @keyframes sig-go {\r
    0% { translate: 0 0; opacity: 0; }\r
    3%, 97% { opacity: 1; }\r
    100% { translate: calc(var(--mx) * var(--reach, 1)) calc(var(--my) * var(--reach, 1)); opacity: 0; }\r
  }\r
  @keyframes sig-arc {\r
    0% { transform: translateY(0); animation-timing-function: cubic-bezier(0.3, 0.6, 0.6, 1); }\r
    50% { transform: translateY(calc(var(--ah) * -1 * var(--sa))); animation-timing-function: cubic-bezier(0.4, 0, 0.7, 0.4); }\r
    100% { transform: translateY(0); }\r
  }\r
  \r
  /* One-shot shapes, placed in the cycle by their delay; each starts unseen.\r
     Percentages are of the whole cycle, so 1% is about 15 ms at full speed.\r
     Only transform, opacity and the transform properties move. */\r
  @keyframes sig-pop { 0% { opacity: 0; transform: scale(0.2); } 0.3% { opacity: 1; transform: scale(0.25); } 16%, 100% { opacity: 0; transform: scale(1.6); } }\r
  @keyframes sig-slash { 0% { opacity: 0; transform: scaleX(0); } 0.3% { opacity: 1; transform: scaleX(0); } 4% { opacity: 1; transform: scaleX(1); } 12%, 100% { opacity: 0; transform: scaleX(1.08); } }\r
  @keyframes sig-inhold { 0% { opacity: 0; transform: scale(0); } 0.3% { opacity: 1; transform: scale(0); } 8% { transform: scale(1); } 18% { opacity: 1; transform: scale(1); } 24%, 100% { opacity: 0; transform: scale(0.6); } }\r
  @keyframes sig-out { 0% { opacity: 0; transform: translate(0, 0) rotate(0) scale(1); } 0.3% { opacity: 1; } 14%, 100% { opacity: 0; transform: translate(var(--rx), var(--ry)) rotate(220deg) scale(0.5); } }\r
  @keyframes fx-pop { 0% { opacity: 0; transform: scale(var(--s0, 0.2)); } 0.5% { opacity: 1; } 12% { opacity: 0.85; } 26%, 100% { opacity: 0; transform: scale(var(--s1, 1.4)); } }\r
  @keyframes fx-ripple { 0% { opacity: 0; transform: scale(0.15); } 0.5% { opacity: 1; } 16% { opacity: 0.8; } 28%, 100% { opacity: 0; transform: scale(var(--s1, 3)); } }\r
  @keyframes fx-dome { 0% { opacity: 0; transform: scale(0.15, 0.1); } 1% { opacity: 1; } 13% { opacity: 0.85; transform: scale(1, 1); } 27%, 100% { opacity: 0; transform: scale(1.18, 1.1); } }\r
  @keyframes fx-dim { 0% { opacity: 0; } 0.5% { opacity: var(--o, 0.6); } 13%, 100% { opacity: 0; } }\r
  @keyframes fx-mark { 0% { opacity: 0; transform: scale(0.5); } 6% { opacity: 1; transform: scale(1.04); } 10% { transform: scale(1); } 26% { opacity: 1; transform: scale(1); } 32%, 100% { opacity: 0; transform: scale(1.08); } }\r
  @keyframes fx-rise { 0% { opacity: 0; transform: scale(1, 0); } 0.5% { opacity: 1; } 6% { transform: scale(1, 1); } 20% { opacity: 0.9; } 32%, 100% { opacity: 0; transform: scale(var(--sx1, 0.2), 1.05); } }\r
  @keyframes fx-hover { 0% { opacity: 0; transform: scale(0.6); } 6% { opacity: 1; transform: scale(1); } 25% { opacity: 1; } 35%, 100% { opacity: 0; transform: scale(1.15); } }\r
  @keyframes fx-fall { 0% { opacity: 0; translate: var(--fx) var(--fy); } 2% { opacity: 1; } 12% { opacity: 1; translate: 0 0; } 14%, 100% { opacity: 0; translate: 0 0; } }\r
  @keyframes fx-float { 0% { opacity: 0; transform: translate(0, 0) scale(0.4); } 4% { opacity: 1; transform: translate(0, calc(-4 * var(--st))) scale(1.15); } 22% { opacity: 1; } 34%, 100% { opacity: 0; transform: translate(0, calc(-14 * var(--st))) scale(1); } }\r
  @keyframes fx-scatter { 0% { opacity: 0; transform: scale(0.15); } 2% { opacity: 1; } 18% { opacity: 1; } 30%, 100% { opacity: 0; transform: scale(var(--s1, 1.6)); } }\r
  @keyframes fx-implode { 0% { opacity: 0; transform: scale(2) rotate(0deg); } 4% { opacity: 1; } 22% { opacity: 1; transform: scale(0.25) rotate(260deg); } 25%, 100% { opacity: 0; transform: scale(0.1) rotate(280deg); } }\r
  @keyframes fx-vortex { 0% { opacity: 0; transform: scale(0.15) rotate(0deg); } 7% { opacity: 1; transform: scale(1) rotate(200deg); } 26% { opacity: 1; transform: scale(1) rotate(560deg); } 34%, 100% { opacity: 0; transform: scale(0.1) rotate(760deg); } }\r
  @keyframes fx-sigil { 0% { opacity: 0; transform: scale(0) rotate(0deg); } 8% { opacity: 1; transform: scale(1) rotate(80deg); } 34% { opacity: 1; transform: scale(1) rotate(260deg); } 44%, 100% { opacity: 0; transform: scale(1.25) rotate(320deg); } }\r
  @keyframes fx-muzzle { 0% { opacity: 0; transform: scale(0.4); } 0.5% { opacity: 1; transform: scale(1); } 2% { opacity: 0; } 3.5% { opacity: 1; transform: scale(0.85) rotate(25deg); } 5% { opacity: 0; } 6.5% { opacity: 1; transform: scale(1.05) rotate(-15deg); } 8%, 100% { opacity: 0; transform: scale(1) rotate(-15deg); } }\r
  @keyframes fx-bolt { 0% { opacity: 0; transform: scaleX(0); } 0.5% { opacity: 1; transform: scaleX(1); } 2% { opacity: 0.15; } 3.5% { opacity: 1; } 4.5% { opacity: 0.3; } 6% { opacity: 1; } 14% { opacity: 0.8; transform: scaleX(1); } 20%, 100% { opacity: 0; transform: scale(1, 0.3); } }\r
  @keyframes fx-grow { from { scale: var(--g0, 0.3); } to { scale: var(--g1, 1.6); } }\r
  @keyframes fx-spin { to { rotate: var(--spin, 540deg); } }\r
  \r
  /* ---- the shapes the pieces are drawn with ---- */\r
  .bfx--pierce > i:nth-child(4) {\r
    /* A burst of light. */\r
    border-radius: 50%;\r
    background: radial-gradient(circle, #fff 0 12%, var(--c) 34%, color-mix(in srgb, var(--c) 40%, transparent) 55%, transparent 72%);\r
  }\r
  .bfx--pierce > i:nth-child(2),\r
  .bfx--lotus > i:nth-child(4),\r
  .bfx--lotus > i:nth-child(5) {\r
    /* A slash, or a streak of light. */\r
    height: max(2px, calc(var(--h) * var(--st)));\r
    border-radius: 999px;\r
    background: linear-gradient(90deg, transparent, #fff 45%, var(--c) 70%, transparent);\r
    box-shadow: 0 0 calc(1.2 * var(--st)) var(--c);\r
    rotate: calc(var(--dir) * var(--r, 0) * 1deg);\r
  }\r
  .bfx--wall > i:nth-child(n + 2) {\r
    /* A shard. */\r
    background: linear-gradient(135deg, #fff, var(--c));\r
    clip-path: polygon(50% 0, 100% 100%, 0 70%);\r
    animation-name: sig-out;\r
  }\r
  .bfx--thunderclap > i:nth-child(6),\r
  .bfx--bombs > i:nth-child(4),\r
  .bfx--bullettime > i:nth-child(6),\r
  .bfx--cluster > i:nth-child(n + 2):nth-child(-n + 4) {\r
    /* A blast: white core, the move's colours round it. */\r
    border-radius: 50%;\r
    background: radial-gradient(circle, #fff 0 10%, var(--c2, #fff) 20%, var(--c) 36%, color-mix(in srgb, var(--c) 30%, transparent) 56%, transparent 70%);\r
    animation-name: fx-pop;\r
  }\r
  .bfx--thunderclap > i:nth-child(3),\r
  .bfx--cluster > i:nth-child(5),\r
  .bfx--moonbeam > i:nth-child(3) {\r
    /* A ring rolling out over the ground. */\r
    border: max(1px, calc(0.3 * var(--st))) solid var(--c);\r
    border-radius: 50%;\r
    box-shadow: 0 0 calc(1.4 * var(--st)) var(--c), inset 0 0 calc(1.2 * var(--st)) var(--c);\r
    animation-name: fx-ripple;\r
  }\r
  .bfx--shadowfury > i:nth-child(1),\r
  .bfx--blizzard > i:nth-child(1),\r
  .bfx--nether > i:nth-child(2) {\r
    /* A warning circle on the ground where the blow will land, up before it does. */\r
    --t: 0.14;\r
    border: max(2px, calc(0.45 * var(--st))) solid var(--c);\r
    border-radius: 50%;\r
    background: radial-gradient(ellipse, color-mix(in srgb, var(--c) 8%, transparent) 0 52%, color-mix(in srgb, var(--c) 42%, transparent) 70%, color-mix(in srgb, var(--c) 12%, transparent));\r
    box-shadow: 0 0 calc(1.2 * var(--st)) var(--c);\r
    animation-name: fx-mark;\r
  }\r
  .bfx--thunderclap > i:nth-child(2),\r
  .bfx--shadowfury > i:nth-child(3) {\r
    /* A dome rising over the target. */\r
    --t: 0.39;\r
    top: calc(var(--tft) - var(--h) * var(--st));\r
    margin: 0 0 0 calc(var(--w) * var(--st) / -2);\r
    transform-origin: 50% 100%;\r
    border-radius: 50% 50% 0 0 / 100% 100% 0 0;\r
    background: radial-gradient(ellipse 50% 100% at 50% 100%, color-mix(in srgb, var(--c) 18%, transparent) 0 60%, color-mix(in srgb, var(--c) 55%, transparent) 84%, #fff 93%, transparent 100%);\r
    animation-name: fx-dome;\r
  }\r
  .bfx--consecration > i:nth-child(n + 2):nth-child(-n + 4),\r
  .bfx--moonbeam > i:nth-child(2),\r
  .bfx--nether > i:nth-child(4) {\r
    /* A column of light standing up out of the ground. */\r
    top: calc(var(--tft) - var(--h) * var(--st));\r
    margin: 0 0 0 calc(var(--w) * var(--st) / -2);\r
    transform-origin: 50% 100%;\r
    background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--c) 55%, transparent) 22%, #fff 50%, color-mix(in srgb, var(--c) 55%, transparent) 78%, transparent);\r
    animation-name: fx-rise;\r
  }\r
  .bfx--thunderclap > i:nth-child(1),\r
  .bfx--shadowfury > i:nth-child(2),\r
  .bfx--nether > i:nth-child(1),\r
  .bfx--consecration > i:nth-child(6) {\r
    /* The whole field: the light drops away round the blow, or a flash of it. */\r
    --t: 0.39;\r
    left: 0;\r
    top: 0;\r
    width: 100%;\r
    height: 100%;\r
    margin: 0;\r
    background: radial-gradient(ellipse at var(--txp) var(--tch), transparent 16%, rgb(8 4 22 / 62%) 78%);\r
    animation-name: fx-dim;\r
  }\r
  .bfx--lotus > i:nth-child(6),\r
  .bfx--shadowfury > i:nth-child(5),\r
  .bfx--bombs > i:nth-child(5),\r
  .bfx--bullettime > i:nth-child(5),\r
  .bfx--cluster > i:nth-child(6),\r
  .bfx--blizzard > i:nth-child(8),\r
  .bfx--consecration > i:nth-child(5),\r
  .bfx--moonbeam > i:nth-child(4),\r
  .bfx--nether > i:nth-child(5) {\r
    /* A spray of sparks: one dot, a dozen more as its shadows. */\r
    --y: -20;\r
    --w: 2;\r
    --h: 2;\r
    border-radius: 50%;\r
    background: var(--c2, #fff);\r
    box-shadow:\r
      calc(8 * var(--st)) calc(-3 * var(--st)) 0 0 var(--c), calc(-6.5 * var(--st)) calc(-4.3 * var(--st)) 0 0 var(--c2, #fff),\r
      calc(10.4 * var(--st)) calc(1.4 * var(--st)) 0 calc(-0.3 * var(--st)) var(--c), calc(-10.4 * var(--st)) calc(0.7 * var(--st)) 0 0 var(--c),\r
      calc(2.6 * var(--st)) calc(-6.5 * var(--st)) 0 0 var(--c2, #fff), calc(-2.6 * var(--st)) calc(4.3 * var(--st)) 0 0 var(--c),\r
      calc(5.2 * var(--st)) calc(5 * var(--st)) 0 0 var(--c2, #fff), calc(-9 * var(--st)) calc(-1.4 * var(--st)) 0 0 var(--c2, #fff),\r
      calc(11.7 * var(--st)) calc(-5 * var(--st)) 0 0 var(--c), calc(-3.9 * var(--st)) calc(-8 * var(--st)) 0 0 var(--c),\r
      calc(7.8 * var(--st)) calc(-8 * var(--st)) 0 0 var(--c2, #fff), calc(-11.7 * var(--st)) calc(-5.8 * var(--st)) 0 0 var(--c);\r
    animation-name: fx-scatter;\r
  }\r
  .bfx--consecration > i:nth-child(1),\r
  .bfx--nether > i:nth-child(3) {\r
    /* A rune circle lying on the ground, turning: the circle squashed flat, the rune spinning inside it. */\r
    --t: 0.08;\r
    opacity: 1;\r
    transform: scaleY(0.32);\r
    animation: none;\r
  }\r
  .bfx--consecration > i:nth-child(1)::before,\r
  .bfx--nether > i:nth-child(3)::before {\r
    border-radius: 50%;\r
    background:\r
      radial-gradient(circle, transparent 0 28%, var(--c) 29% 31%, transparent 32% 42%, #fff 43% 45%, transparent 46% 58%, var(--c) 59% 62%, transparent 63%),\r
      repeating-conic-gradient(var(--c2) 0 5deg, transparent 5deg 30deg);\r
    -webkit-mask: radial-gradient(circle, #000 0 66%, transparent 67%);\r
    mask: radial-gradient(circle, #000 0 66%, transparent 67%);\r
    opacity: 0;\r
    animation: fx-sigil var(--cyc) linear calc(var(--cyc) * var(--t)) both;\r
  }\r
  \r
  /* Pieces that fly: placed on the attacker's chest, carried by sig-go. */\r
  .bfx--wall > i:nth-child(1),\r
  .bfx--pierce > i:nth-child(3),\r
  .bfx--bombs > i:nth-child(-n + 3),\r
  .bfx--bullettime > i:nth-child(n + 2):nth-child(-n + 4),\r
  .bfx--cluster > i:nth-child(1) {\r
    left: var(--axp);\r
    top: var(--ach);\r
    animation: sig-go calc(var(--cyc) * var(--span)) linear calc(var(--cyc) * var(--t)) both;\r
  }\r
  \r
  /* Juggernaut, Thunder Clap: the light drops away, a dome of thunder goes up\r
     over the target with lightning cracking off it, and a ring rolls out. */\r
  .bfx--thunderclap > i { --c: #9fd8ff; --c2: #fff; }\r
  .bfx--thunderclap > i:nth-child(1) { --o: 0.9; }\r
  .bfx--thunderclap > i:nth-child(2) { --w: 64; --h: 24.5; }\r
  .bfx--thunderclap > i:nth-child(3) { --w: 21; --h: 3.6; --t: 0.39; --s1: 5; --c: #eaf7ff; }\r
  .bfx--thunderclap > i:nth-child(4),\r
  .bfx--thunderclap > i:nth-child(5) {\r
    --y: -20;\r
    --w: 28;\r
    --h: 4;\r
    --t: 0.39;\r
    left: var(--txp);\r
    margin: calc(var(--h) * var(--st) / -2) 0 0;\r
    transform-origin: 0 50%;\r
    rotate: -115deg;\r
    background: linear-gradient(180deg, transparent, var(--c) 28%, #fff 50%, var(--c) 72%, transparent);\r
    clip-path: polygon(0 48%, 10% 20%, 22% 62%, 35% 12%, 47% 58%, 60% 8%, 72% 60%, 85% 22%, 100% 50%, 86% 36%, 73% 82%, 60% 32%, 48% 84%, 35% 36%, 23% 88%, 10% 44%, 0 56%);\r
    animation-name: fx-bolt;\r
  }\r
  .bfx--thunderclap > i:nth-child(5) { --t: 0.41; rotate: -60deg; }\r
  .bfx--thunderclap > i:nth-child(6) { --y: -20; --w: 39; --h: 39; --t: 0.4; --s1: 1.3; --c: #bfe8ff; }\r
  \r
  /* Astral Knight, Consecration: a golden rune circle burns into the ground\r
     under the target, and three shafts of light stand up out of it. */\r
  .bfx--consecration > i { --c: #ffc93c; --c2: #fff6c8; }\r
  .bfx--consecration > i:nth-child(1) { --w: 57; --h: 57; }\r
  .bfx--consecration > i:nth-child(2) { --x: -11.7; --w: 6.5; --h: 42; --t: 0.376; }\r
  .bfx--consecration > i:nth-child(3) { --w: 11.7; --h: 61; --t: 0.4; }\r
  .bfx--consecration > i:nth-child(4) { --x: 11.7; --w: 6.5; --h: 37; --t: 0.424; }\r
  .bfx--consecration > i:nth-child(5) { --w: 1.6; --h: 1.6; --t: 0.41; --c: #ffe08a; --c2: #fff; animation-name: fx-float; }\r
  .bfx--consecration > i:nth-child(6) {\r
    --t: 0.4;\r
    --o: 0.35;\r
    background: radial-gradient(circle at var(--txp) var(--tch), #fff, color-mix(in srgb, var(--c) 55%, #fff) 22%, transparent 70%);\r
  }\r
  \r
  /* Mindblade, Death Lotus: darts in beside the target inside a whirling\r
     flower of blades, and cuts twice on the way out. */\r
  .bfx--lotus > i { --c: #ff4fd8; --c2: #fff; }\r
  .bfx--lotus > i:nth-child(1) {\r
    --y: -20;\r
    --w: 47;\r
    --h: 47;\r
    --t: 0.4;\r
    --s0: 0.7;\r
    --s1: 1.1;\r
    border-radius: 50%;\r
    background: radial-gradient(circle, rgb(10 6 24 / 60%), rgb(10 6 24 / 28%) 45%, transparent 70%);\r
    animation-name: fx-pop;\r
  }\r
  .bfx--lotus > i:nth-child(2),\r
  .bfx--lotus > i:nth-child(3) {\r
    --y: -20;\r
    --w: 52;\r
    --h: 52;\r
    --t: 0.3;\r
    border-radius: 50%;\r
    background: repeating-conic-gradient(transparent 0 8deg, color-mix(in srgb, var(--c) 75%, #fff) 8deg 13deg, #fff 13deg 15deg, transparent 15deg 45deg);\r
    -webkit-mask: radial-gradient(circle, transparent 0 18%, #000 24% 64%, transparent 70%);\r
    mask: radial-gradient(circle, transparent 0 18%, #000 24% 64%, transparent 70%);\r
    animation-name: fx-vortex;\r
  }\r
  .bfx--lotus > i:nth-child(3) { --w: 31; --h: 31; --t: 0.33; }\r
  .bfx--lotus > i:nth-child(4) { --y: -20; --w: 57; --h: 2; --r: 20; --t: 0.4; animation-name: sig-slash; }\r
  .bfx--lotus > i:nth-child(5) { --y: -20; --w: 57; --h: 2; --r: -50; --t: 0.45; animation-name: sig-slash; }\r
  .bfx--lotus > i:nth-child(6) { --t: 0.4; --s1: 2; }\r
  \r
  /* Voidwarden, Shadowfury: the ground is marked, the light drops away, and a\r
     dome of void bursts over the target. */\r
  .bfx--shadowfury > i { --c: #8a5cff; --c2: #e2d4ff; }\r
  .bfx--shadowfury > i:nth-child(1) { --w: 47; --h: 7; }\r
  .bfx--shadowfury > i:nth-child(2) { --o: 0.8; }\r
  .bfx--shadowfury > i:nth-child(3) { --w: 62; --h: 24.5; --c: #b48cff; }\r
  .bfx--shadowfury > i:nth-child(4) {\r
    --y: -20;\r
    --w: 26;\r
    --h: 26;\r
    --t: 0.4;\r
    --s1: 1.8;\r
    border-radius: 50%;\r
    background: radial-gradient(circle, #000 0 44%, #3a1580 52%, var(--c) 62%, transparent 72%);\r
    animation-name: fx-pop;\r
  }\r
  .bfx--shadowfury > i:nth-child(5) { --w: 2.3; --h: 2.3; --t: 0.4; --s1: 2.2; }\r
  \r
  /* Lunatic, Cackle Bombs: three grinning bombs lobbed on crazy arcs; they go\r
     off in a burst of confetti and a HA! */\r
  .bfx--bombs > i { --c: #8ff03a; --c2: #ff4fa0; }\r
  .bfx--bombs > i:nth-child(-n + 3) { --w: 6; --h: 6; --span: 0.14; }\r
  .bfx--bombs > i:nth-child(-n + 3)::before {\r
    border-radius: 50%;\r
    background: radial-gradient(ellipse 34% 16% at 50% 64%, #1b2a10 70%, transparent 74%), radial-gradient(circle at 34% 30%, #fff 0 9%, var(--c) 32%, #3b7d12 78%, transparent 80%);\r
    animation:\r
      sig-arc calc(var(--cyc) * var(--span)) linear calc(var(--cyc) * var(--t)) both,\r
      fx-spin calc(var(--cyc) * var(--span)) linear calc(var(--cyc) * var(--t)) both;\r
  }\r
  .bfx--bombs > i:nth-child(1) { --t: 0.19; --ah: 22; --spin: 540deg; }\r
  .bfx--bombs > i:nth-child(2) { --t: 0.23; --ah: 13; --spin: -420deg; }\r
  .bfx--bombs > i:nth-child(3) { --t: 0.28; --ah: 29; --spin: 620deg; }\r
  .bfx--bombs > i:nth-child(4) { --y: -20; --w: 26; --h: 26; --t: 0.4; }\r
  .bfx--bombs > i:nth-child(5) {\r
    --t: 0.4;\r
    --s1: 2.2;\r
    border-radius: 2px;\r
    background: #ffd84f;\r
    box-shadow:\r
      calc(8 * var(--st)) calc(-3 * var(--st)) 0 0 #ff4fa0, calc(-6.5 * var(--st)) calc(-4.3 * var(--st)) 0 0 #9dff4a,\r
      calc(10.4 * var(--st)) calc(1.4 * var(--st)) 0 0 #ffd84f, calc(-10.4 * var(--st)) calc(0.7 * var(--st)) 0 0 #4fd8ff,\r
      calc(2.6 * var(--st)) calc(-6.5 * var(--st)) 0 0 #ff4fa0, calc(-2.6 * var(--st)) calc(4.3 * var(--st)) 0 0 #b98cff,\r
      calc(5.2 * var(--st)) calc(5 * var(--st)) 0 0 #9dff4a, calc(-9 * var(--st)) calc(-1.4 * var(--st)) 0 0 #ffd84f,\r
      calc(11.7 * var(--st)) calc(-5 * var(--st)) 0 0 #4fd8ff, calc(-3.9 * var(--st)) calc(-8 * var(--st)) 0 0 #ff4fa0,\r
      calc(7.8 * var(--st)) calc(-8 * var(--st)) 0 0 #9dff4a, calc(-11.7 * var(--st)) calc(-5.8 * var(--st)) 0 0 #b98cff;\r
  }\r
  .bfx--bombs > i:nth-child(6) {\r
    --y: -38;\r
    --w: 13;\r
    --h: 6.5;\r
    --t: 0.42;\r
    display: grid;\r
    place-items: center;\r
    animation-name: fx-float;\r
  }\r
  .bfx--bombs > i:nth-child(6)::before {\r
    content: 'HA!';\r
    position: static;\r
    font: 900 calc(var(--h) * var(--st) * 0.8) / 1 var(--font-display);\r
    color: #fff;\r
    -webkit-text-stroke: calc(0.4 * var(--st)) var(--c2);\r
    paint-order: stroke;\r
    text-shadow: 0 0 calc(1 * var(--st)) var(--c);\r
  }\r
  \r
  /* Desperado, Bullet Time: both guns emptied in three waves of bullets\r
     that spread into a cone on the way over. */\r
  .bfx--bullettime > i { --c: #ffa53c; --c2: #fff6d0; }\r
  .bfx--bullettime > i:nth-child(1) {\r
    --x: 7.8;\r
    --y: -20;\r
    --w: 18;\r
    --h: 18;\r
    --t: 0.27;\r
    left: calc(var(--axp) + var(--dir) * var(--x) * var(--sa));\r
    top: calc(var(--aft) + var(--y) * var(--sa));\r
    width: calc(var(--w) * var(--sa));\r
    height: calc(var(--h) * var(--sa));\r
    margin: calc(var(--h) * var(--sa) / -2) 0 0 calc(var(--w) * var(--sa) / -2);\r
    background: radial-gradient(circle, #fff 0 14%, var(--c) 32%, color-mix(in srgb, var(--c) 40%, transparent) 50%, transparent 62%);\r
    clip-path: polygon(50% 0, 57% 43%, 100% 50%, 57% 57%, 50% 100%, 43% 57%, 0 50%, 43% 43%);\r
    animation-name: fx-muzzle;\r
  }\r
  .bfx--bullettime > i:nth-child(n + 2):nth-child(-n + 4) {\r
    --w: 2.6;\r
    --h: 1.2;\r
    --span: 0.1;\r
    rotate: atan2(var(--my), var(--mx));\r
    border-radius: 99px;\r
    background: var(--c2);\r
    box-shadow:\r
      calc(3.9 * var(--st)) calc(-2.2 * var(--st)) 0 0 var(--c), calc(7.8 * var(--st)) calc(1.4 * var(--st)) 0 0 var(--c2),\r
      calc(-2.6 * var(--st)) calc(2.9 * var(--st)) 0 0 var(--c), calc(10.4 * var(--st)) calc(-3.6 * var(--st)) 0 0 var(--c2),\r
      calc(5.2 * var(--st)) calc(4.3 * var(--st)) 0 0 var(--c), calc(-5.2 * var(--st)) calc(-4.3 * var(--st)) 0 0 var(--c2),\r
      calc(13 * var(--st)) 0 0 0 var(--c), calc(1.3 * var(--st)) calc(-5.8 * var(--st)) 0 0 var(--c),\r
      calc(9.1 * var(--st)) calc(5.8 * var(--st)) 0 0 var(--c2), calc(-7.8 * var(--st)) calc(0.7 * var(--st)) 0 0 var(--c),\r
      calc(15.6 * var(--st)) calc(-2.2 * var(--st)) 0 0 var(--c2), calc(14.3 * var(--st)) calc(3.6 * var(--st)) 0 0 var(--c);\r
    animation:\r
      sig-go calc(var(--cyc) * var(--span)) linear calc(var(--cyc) * var(--t)) both,\r
      fx-grow calc(var(--cyc) * var(--span)) linear calc(var(--cyc) * var(--t)) both;\r
  }\r
  .bfx--bullettime > i:nth-child(2) { --t: 0.27; }\r
  .bfx--bullettime > i:nth-child(3) { --t: 0.31; }\r
  .bfx--bullettime > i:nth-child(4) { --t: 0.35; }\r
  .bfx--bullettime > i:nth-child(5) { --t: 0.42; --s1: 2.2; }\r
  .bfx--bullettime > i:nth-child(6) { --y: -20; --w: 26; --h: 26; --t: 0.42; }\r
  \r
  /* Explosioneer, Cluster Bomb: one bomb lobbed high, that goes off as three\r
     blasts walking across the target. */\r
  .bfx--cluster > i { --c: #ff5a2a; --c2: #ffd13a; }\r
  .bfx--cluster > i:nth-child(1) { --w: 7.8; --h: 7.8; --t: 0.26; --span: 0.14; --ah: 24; }\r
  .bfx--cluster > i:nth-child(1)::before {\r
    border-radius: 50%;\r
    background: radial-gradient(circle, #fff 0 14%, #ff7a3a 38%, color-mix(in srgb, #ff7a3a 35%, transparent) 58%, transparent 70%);\r
    animation: sig-arc calc(var(--cyc) * var(--span)) linear calc(var(--cyc) * var(--t)) both;\r
  }\r
  .bfx--cluster > i:nth-child(2) { --x: -7.8; --y: -15.7; --w: 21; --h: 21; --t: 0.4; }\r
  .bfx--cluster > i:nth-child(3) { --y: -20; --w: 26; --h: 26; --t: 0.447; }\r
  .bfx--cluster > i:nth-child(4) { --x: 7.8; --y: -17.1; --w: 21; --h: 21; --t: 0.494; }\r
  .bfx--cluster > i:nth-child(5) { --w: 16; --h: 3; --t: 0.565; }\r
  .bfx--cluster > i:nth-child(6) { --t: 0.447; }\r
  \r
  /* Arcanist, Blizzard: a ring of frost on the ground, a freezing mist, and a\r
     storm of icicles driving down into it from the caster's side. */\r
  .bfx--blizzard > i { --c: #8fe6ff; --c2: #e9fdff; }\r
  .bfx--blizzard > i:nth-child(1) { --w: 52; --h: 8; }\r
  .bfx--blizzard > i:nth-child(2) {\r
    --y: -5.8;\r
    --w: 62;\r
    --h: 16;\r
    --t: 0.27;\r
    border-radius: 50%;\r
    background: radial-gradient(ellipse closest-side, rgb(236 252 255 / 85%), rgb(200 238 255 / 45%) 55%, transparent);\r
    animation-name: fx-hover;\r
  }\r
  .bfx--blizzard > i:nth-child(n + 3):nth-child(-n + 7) {\r
    --w: 5.4;\r
    --h: 13;\r
    --fx: calc(var(--dir) * -13 * var(--st));\r
    --fy: calc(-62 * var(--st));\r
    rotate: calc(var(--dir) * -12deg);\r
    background: linear-gradient(180deg, #f2feff, #8fe6ff 60%, #3fb8e8);\r
    clip-path: polygon(28% 0, 72% 0, 50% 100%);\r
    animation-name: fx-fall;\r
    animation-timing-function: cubic-bezier(0.6, 0, 1, 0.6);\r
  }\r
  .bfx--blizzard > i:nth-child(3) { --x: -15.6; --y: -4.3; --t: 0.186; }\r
  .bfx--blizzard > i:nth-child(4) { --x: -5.2; --y: -1.4; --t: 0.221; }\r
  .bfx--blizzard > i:nth-child(5) { --x: 6.5; --y: -5.8; --t: 0.256; }\r
  .bfx--blizzard > i:nth-child(6) { --x: 15.6; --y: -2.2; --t: 0.292; }\r
  .bfx--blizzard > i:nth-child(7) { --y: -8.6; --t: 0.327; }\r
  .bfx--blizzard > i:nth-child(8) { --y: -5.8; --w: 1.8; --h: 1.8; --t: 0.4; }\r
  \r
  /* Mystic, Moonbeam: a crescent moon rises over the target and pours a soft\r
     column of light down on it. */\r
  .bfx--moonbeam > i { --c: #4ee6c2; --c2: #ffe08a; }\r
  .bfx--moonbeam > i:nth-child(1) {\r
    --y: -41.6;\r
    --w: 15.6;\r
    --h: 15.6;\r
    --t: 0.27;\r
    rotate: calc(var(--dir) * -20deg);\r
    border-radius: 50%;\r
    background: radial-gradient(circle, #fffbe8 0 52%, var(--c2) 60%, transparent 70%);\r
    -webkit-mask: radial-gradient(circle at 72% 36%, transparent 0 44%, #000 47%);\r
    mask: radial-gradient(circle at 72% 36%, transparent 0 44%, #000 47%);\r
    animation-name: fx-hover;\r
  }\r
  .bfx--moonbeam > i:nth-child(2) { --w: 15.6; --h: 50; --t: 0.38; --sx1: 0.3; --c: #9df6e0; }\r
  .bfx--moonbeam > i:nth-child(3) { --w: 15.6; --h: 2.9; --t: 0.39; --s1: 2.2; }\r
  .bfx--moonbeam > i:nth-child(4) { --w: 1.6; --h: 1.6; --t: 0.41; --c: #fff8d0; --c2: #fff; animation-name: fx-float; }\r
  \r
  /* Voidcaller, Nether Grasp: the light drops away, a rune turns under the\r
     target, and a column of void lifts it off the ground and holds it. */\r
  .bfx--nether > i { --c: #b04bff; --c2: #e2c4ff; }\r
  .bfx--nether > i:nth-child(1) { --o: 0.7; }\r
  .bfx--nether > i:nth-child(2) { --w: 42; --h: 6.5; }\r
  .bfx--nether > i:nth-child(3) { --w: 49; --h: 49; }\r
  .bfx--nether > i:nth-child(4) { --w: 21; --h: 58; --t: 0.38; --sx1: 0.3; }\r
  .bfx--nether > i:nth-child(5) { --w: 1.8; --h: 1.8; --t: 0.3; animation-name: fx-implode; }\r
  .bfx--nether > i:nth-child(6) {\r
    --y: -20;\r
    --w: 21;\r
    --h: 21;\r
    --t: 0.576;\r
    --s1: 1.6;\r
    border-radius: 50%;\r
    background: radial-gradient(circle, #000 0 44%, #3a0a5e 52%, var(--c) 62%, transparent 72%);\r
    animation-name: fx-pop;\r
  }\r
  \r
  /* Tactician, Shield Wall Break: a wide crescent wave swept out from the\r
     blade crashes through the target and throws off sparks. */\r
  .bfx--wall > i:nth-child(1) {\r
    --w: 10;\r
    --h: 30;\r
    --t: 0.33;\r
    --span: 0.07;\r
    border-radius: 50%;\r
    border-right: max(3px, calc(1 * var(--st))) solid #fff;\r
    filter: drop-shadow(0 0 calc(0.6 * var(--st)) #ffd979) drop-shadow(0 0 calc(1.4 * var(--st)) #ffd979);\r
    scale: var(--dir) 1;\r
  }\r
  .bfx--wall > i:nth-child(2) { --y: -21.4; --w: 2.4; --h: 3; --c: #ffd979; --rx: calc(var(--dir) * 8 * var(--st)); --ry: calc(-8 * var(--st)); }\r
  .bfx--wall > i:nth-child(3) { --y: -16.9; --w: 2.4; --h: 3; --c: #ffd979; --rx: calc(var(--dir) * 9 * var(--st)); --ry: calc(6 * var(--st)); }\r
  \r
  /* Hunter, Piercing Shot: the bow gathers light, one streak, an arrow that\r
     tears straight through and on past the target. */\r
  .bfx--pierce > i:nth-child(1) {\r
    --x: 6;\r
    --y: -21.4;\r
    --w: 8;\r
    --h: 8;\r
    --t: 0.14;\r
    left: calc(var(--axp) + var(--dir) * var(--x) * var(--sa));\r
    top: calc(var(--aft) + var(--y) * var(--sa));\r
    background:\r
      linear-gradient(0deg, transparent 46%, #fff 50%, transparent 54%),\r
      linear-gradient(90deg, transparent 46%, #fff 50%, transparent 54%),\r
      radial-gradient(circle, #fff 0 8%, #ffd979 18%, transparent 42%);\r
    filter: drop-shadow(0 0 calc(0.8 * var(--st)) #ffd979);\r
    animation-name: sig-inhold;\r
  }\r
  .bfx--pierce > i:nth-child(2) {\r
    --h: 1.2;\r
    --t: 0.35;\r
    --c: #ffd979;\r
    left: var(--axp);\r
    top: var(--ach);\r
    width: calc(hypot(var(--mx), var(--my)) * 1.44);\r
    margin: calc(var(--h) * var(--st) / -2) 0 0;\r
    transform-origin: 0 50%;\r
    rotate: atan2(var(--my), var(--mx));\r
    animation-name: sig-slash;\r
  }\r
  .bfx--pierce > i:nth-child(3) {\r
    --w: 7;\r
    --h: 1.6;\r
    --t: 0.35;\r
    --span: 0.04;\r
    --reach: 1.44;\r
    rotate: atan2(var(--my), var(--mx));\r
    background: linear-gradient(90deg, transparent, #ffe9a8 30%, #fff 85%);\r
    clip-path: polygon(0 38%, 80% 38%, 80% 0, 100% 50%, 80% 100%, 80% 62%, 0 62%);\r
  }\r
  .bfx--pierce > i:nth-child(4) { --y: -21.4; --w: 16; --h: 16; --c: #ffd979; }\r
  \r
  \r
  .bvcards { display: flex; justify-content: center; gap: 10px; padding: 14px 10px 10px; background: linear-gradient(180deg, #0a1128, #070c1c); }\r
  .bvcards .gc { width: 64px; }\r
  .bvcards .gc.me { box-shadow: 0 0 0 2px rgb(25 211 197 / 60%), 0 6px 14px rgb(0 0 0 / 50%); }\r
  .bvcards .gc.them { box-shadow: 0 0 0 2px rgb(255 77 94 / 60%), 0 6px 14px rgb(0 0 0 / 50%); }\r
  .bvcards .gc.act { transform: translateY(-4px) scale(1.06); transition: transform .2s; }\r
  .bvcards .vs { align-self: center; margin: 0 8px; font: 900 14px Orbitron; color: var(--enemy); }\r
  .bvcards .gc .nm { font-size: 8px; }\r
  .bvcards .gc.ko > span { filter: grayscale(1) brightness(0.4); }\r
  .bvcards .rib { position: absolute; left: 50%; top: -9px; z-index: 4; translate: -50% 0; padding: 0 6px; border-radius: 3px; font: 800 8px Orbitron; font-style: normal; letter-spacing: 0.08em; white-space: nowrap; }\r
  .bvcards .rib.a { background: linear-gradient(180deg, #ffe7a0, #d39a33); color: #2a1a04; }\r
  .bvcards .rib.t { background: var(--enemy); color: #fff; }\r
  .bvend { position: absolute; inset: 0; z-index: 8; display: grid; place-items: center; align-content: center; gap: 4px; background: rgb(3 2 10 / 55%); font: 900 clamp(22px, 7cqw, 52px) Orbitron; color: var(--gold2); text-transform: uppercase; animation: pop .4s 1s ease both; }\r
  .bvend small { font: 700 clamp(11px, 1.8cqw, 15px) 'Titillium Web'; color: var(--dim); text-transform: none; }\r
\r
  /* the dungeon, as its screen looks: the vault, the difficulty stepper, the figures and the team it fields */\r
  .dg { padding: 0; overflow: hidden; }\r
  .dghead { position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 24px; padding: 20px; background: radial-gradient(70% 140% at 0% 100%, rgb(255 80 50 / 18%), transparent 60%), linear-gradient(180deg, #1a0c12, #10080e); border-bottom: 1px solid rgb(255 110 80 / 25%); }\r
  .dghead::after { content: ''; position: absolute; inset: auto 0 0; height: 2px; background: linear-gradient(90deg, transparent, #ff6a3d, transparent); opacity: .6; }\r
  .dgname { font: 900 26px Orbitron; text-transform: uppercase; color: #fff; text-shadow: 0 0 18px rgb(255 90 60 / 45%); }\r
\r
  /* the game's stepper: the number between two steps, the figures over twenty ticks */\r
  .dstep { display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 12px; background: rgb(0 0 0 / 55%); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 10%); }\r
  .dstep__arrow { width: 28px; height: 28px; display: grid; place-items: center; font: 400 20px Orbitron; line-height: 1; color: var(--dim); background: rgb(255 255 255 / 6%); border: 0; border-radius: 6px; cursor: pointer; }\r
  .dstep__arrow:hover:not(:disabled) { color: #fff; background: rgb(255 255 255 / 12%); }\r
  .dstep__arrow:disabled { opacity: 0.35; cursor: default; }\r
  .dstep__value { min-width: 46px; height: 38px; display: grid; place-items: center; padding: 0 8px; font: 700 20px Orbitron; font-variant-numeric: tabular-nums; color: #2a0910; background: linear-gradient(180deg, #ff8a5c, #e0344f); border-radius: 8px; box-shadow: 0 0 14px rgb(255 80 80 / 35%); }\r
  .dstep__side { display: grid; gap: 2px; margin-left: 4px; }\r
  .dstep__tally { font-size: 13px; color: var(--dim); white-space: nowrap; }\r
  .dstep__tally b { color: #fff; }\r
  .dstep__label { margin-right: 8px; font: 700 10px Orbitron; letter-spacing: 0.16em; text-transform: uppercase; color: var(--faint); }\r
  .dstep__ticks { display: flex; align-items: center; margin-left: -2px; touch-action: pan-y; cursor: pointer; }\r
  .dstep__tick { position: relative; width: 11px; height: 24px; padding: 0; background: none; border: 0; cursor: pointer; }\r
  .dstep__tick::before { content: ''; position: absolute; left: 2px; right: 2px; top: 6px; bottom: 6px; border-radius: 2px; background: rgb(255 255 255 / 16%); transition: background .12s, top .12s, bottom .12s; }\r
  .dstep__tick--lit::before { background: #ff7a5c; }\r
  .dstep__tick:hover::before { top: 4px; bottom: 4px; background: rgb(255 255 255 / 45%); }\r
  .dstep__tick--lit:hover::before { background: #ffa185; }\r
  .dstep__tick.on::before { top: 3px; bottom: 3px; background: #ff9d78; box-shadow: 0 0 6px rgb(255 120 90 / 70%); }\r
  .dstep__tick--nft::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; border-radius: 1px; background: #c9a0ff; }\r
  /* what the choice means */\r
  .dgfig { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(0, 1.6fr); gap: 12px; padding: 16px 20px; background: rgb(0 0 0 / 22%); }\r
  .dgtile { display: grid; align-content: start; gap: 2px; padding: 12px 14px; border-radius: 12px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .dgtile small { font: 800 10.5px Orbitron; letter-spacing: 0.16em; text-transform: uppercase; color: var(--faint); }\r
  .dgtile b { font: 900 28px Orbitron; font-variant-numeric: tabular-nums; transition: color .2s; }\r
  .dgtile span { font-size: 12.5px; color: var(--dim); }\r
  .dgtile.e b { color: #ff6a5c; } .dgtile.r b { color: var(--gold2); } .dgtile.x b { color: var(--green); }\r
  .dgchart { position: relative; padding: 10px 12px 6px; border-radius: 12px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .dgchart svg { display: block; width: 100%; height: 92px; overflow: visible; }\r
  .dgchart p { margin: 4px 0 0; font-size: 12px; color: var(--faint); }\r
  .dgchart p b { color: #ff6a5c; } .dgchart p em { font-style: normal; font-weight: 700; color: var(--gold2); }\r
  /* the team it fields */\r
  .dgteam { padding: 16px 20px 20px; background: radial-gradient(80% 120% at 50% 100%, rgb(255 70 40 / 14%), transparent 70%); }\r
  .dgteam h5 { display: flex; align-items: baseline; gap: 10px; margin: 0 0 12px; font: 900 13px Orbitron; letter-spacing: 0.14em; color: #ff6a5c; text-transform: uppercase; }\r
  .dgteam h5 span { font: 600 12.5px 'Titillium Web'; letter-spacing: 0; text-transform: none; color: var(--faint); }\r
  .dgrow { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; max-width: 640px; }\r
  .dgnft { position: relative; min-height: 100%; border-radius: 10px; perspective: 600px; }\r
  .dgnft .ghost { position: absolute; inset: 0; display: grid; place-items: center; align-content: center; gap: 4px; padding: 6px; border-radius: 10px; box-shadow: inset 0 0 0 1.5px rgb(201 160 255 / 40%); background: repeating-linear-gradient(45deg, rgb(201 160 255 / 5%) 0 8px, transparent 8px 16px); text-align: center; font: 800 10px Orbitron; color: #c9a0ff; text-transform: uppercase; transition: opacity .3s; }\r
  .dgnft .ghost small { font: 600 11px 'Titillium Web'; text-transform: none; color: var(--faint); }\r
  .dgnft .card { position: absolute; inset: 0; margin: 0; padding: 4px; border-radius: 10px; background: linear-gradient(165deg, #e3d2ff, #7c5bd6 38%, #3a2766 68%, #b89cff); box-shadow: 0 5px 12px rgb(0 0 0 / 50%), 0 0 18px rgb(166 124 255 / 45%); transform: rotateY(90deg); opacity: 0; transition: transform .45s cubic-bezier(.3,1.4,.5,1), opacity .2s; }\r
  .dgnft .card > span { position: absolute; inset: 4px; overflow: hidden; border-radius: 7px; background: center 18% / cover; }\r
  .dgnft .card > span::after { content: ''; position: absolute; inset: auto 0 0; height: 40%; background: linear-gradient(transparent, rgb(3 7 18 / 90%)); }\r
  .dgnft .card b { position: absolute; left: 0; right: 0; bottom: 9%; z-index: 2; text-align: center; font: 800 clamp(8px, 0.95vw, 11px) Orbitron; color: #fff; text-transform: uppercase; text-shadow: 0 0 4px #000; }\r
  .dgnft .card i { position: absolute; left: 50%; top: -8px; z-index: 3; transform: translateX(-50%); padding: 1px 10px; clip-path: polygon(8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%, 0 50%); white-space: nowrap; font: 900 8.5px Orbitron; font-style: normal; letter-spacing: 0.14em; color: #1b0b3a; background: linear-gradient(180deg, #e3d2ff, #a67cff); text-transform: uppercase; }\r
  .dgnft.in .card { transform: none; opacity: 1; }\r
  .dgnft.in .ghost { opacity: 0; }\r
  .dgrow .rc { cursor: default; }\r
  .dgrow .rc:hover { transform: none; }\r
  .nftf { display: flex; gap: 6px; align-items: center; padding: 6px; border-radius: 10px; background: rgb(143 123 255 / 12%); box-shadow: inset 0 0 0 1px rgb(143 123 255 / 50%); }\r
  .nftf img { width: 54px; border-radius: 6px; }\r
  .nftf small { display: block; font: 800 10px Orbitron; color: #cfc6ff; text-align: center; }\r
  .ar { padding: 0; overflow: hidden; }\r
  .arhead { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px; padding: 20px; background: radial-gradient(70% 140% at 0% 100%, rgb(242 195 90 / 16%), transparent 60%), linear-gradient(180deg, #19140b, #0f0c08); border-bottom: 1px solid rgb(242 195 90 / 25%); }\r
  .arname { font: 900 26px Orbitron; text-transform: uppercase; color: #fff; text-shadow: 0 0 18px rgb(242 195 90 / 40%); }\r
  .arwins { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 12px; background: rgb(0 0 0 / 55%); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 10%); font-size: 13px; color: var(--dim); }\r
  .arwins b { color: #fff; }\r
  .arwins i { display: flex; gap: 4px; }\r
  .arwins i u { width: 18px; height: 6px; border-radius: 2px; background: rgb(255 255 255 / 14%); transition: background .3s; }\r
  .arwins i u.on { background: linear-gradient(90deg, #ffe7a0, #e0a83c); box-shadow: 0 0 6px rgb(242 195 90 / 60%); }\r
  .arteam { padding: 16px 20px 18px; background: radial-gradient(80% 120% at 50% 100%, rgb(242 195 90 / 10%), transparent 70%); }\r
  .arteam h5 { display: flex; align-items: baseline; gap: 10px; margin: 0 0 14px; font: 900 13px Orbitron; letter-spacing: 0.14em; color: var(--gold); text-transform: uppercase; }\r
  .arteam h5 span { font: 600 12.5px 'Titillium Web'; letter-spacing: 0; text-transform: none; color: var(--faint); }\r
  .arow { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; max-width: 640px; }\r
  .acell { display: grid; gap: 7px; justify-items: center; min-width: 0; }\r
  .acell > small { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 700 11.5px 'Titillium Web'; color: var(--faint); }\r
  .acell.you > small { color: var(--mine); font-weight: 800; }\r
  .acell .rc { cursor: default; }\r
  .acell .rc:hover { transform: none; }\r
  .acell.you .rc { box-shadow: 0 0 0 2.5px var(--mine), 0 0 18px rgb(25 211 197 / 45%); }\r
  .rc .tag.yours { color: #062033; background: linear-gradient(180deg, #a8fff4, #19d3c5); }\r
  .acell.leave { animation: a-leave .38s ease-in both; }\r
  .acell.arrive { animation: a-arrive .45s cubic-bezier(.2,.9,.3,1.2) both; }\r
  @keyframes a-leave { to { opacity: 0; transform: translateX(-40%) scale(0.85); } }\r
  @keyframes a-arrive { from { opacity: 0; transform: translateX(40%) scale(0.9); } }\r
  .acell .dgnft { width: 100%; aspect-ratio: 3 / 4.1; min-height: 0; }\r
  .acell .dgnft.flip .card { animation: nft-flip .5s cubic-bezier(.3,1.4,.5,1) both; }\r
  @keyframes nft-flip { from { transform: rotateY(90deg); opacity: 0; } }\r
  .arctl { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 0 20px 18px; }\r
  .arctl .simlog { flex: 1; min-width: 240px; min-height: 0; }\r
\r
\r
  /* quests */\r
  .qscopes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\r
  .q { padding: 14px; border-radius: 14px; background: rgb(255 255 255 / 3%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .q h5 { margin: 0 0 10px; display: flex; justify-content: space-between; font: 800 12px Orbitron; letter-spacing: 0.18em; color: var(--gold); text-transform: uppercase; }\r
  .q h5 small { color: var(--faint); letter-spacing: 0.04em; }\r
  .qi { display: grid; grid-template-columns: 40px 1fr; gap: 10px; align-items: center; padding: 8px 0; border-top: 1px solid var(--line); }\r
  .qi:first-of-type { border-top: 0; }\r
  .qi img { width: 40px; height: 40px; border-radius: 8px; object-fit: cover; }\r
  .qi small em { font-style: normal; color: var(--dim); }\r
  .qi b { display: block; font-size: 14px; } .qi small { color: var(--faint); font-size: 12.5px; }\r
  .qprog { height: 6px; margin-top: 4px; border-radius: 3px; background: rgb(255 255 255 / 10%); overflow: hidden; }\r
  .qprog i { display: block; height: 100%; background: var(--mine); }\r
\r
  /* the tournament */\r
  .tw { display: flex; gap: 4px; margin-top: 4px; }\r
  .tw button { position: relative; display: grid; align-content: start; gap: 2px; min-width: 0; padding: 12px 12px 10px; border: 0; border-radius: 10px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); color: inherit; text-align: left; cursor: pointer; transition: background .15s; }\r
  .tw button::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 4px; border-radius: 10px 10px 0 0; background: var(--tc); }\r
  .tw button b { font: 800 12.5px Orbitron; text-transform: uppercase; letter-spacing: 0.06em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\r
  .tw button small { font-size: 12px; color: var(--faint); white-space: nowrap; }\r
  .tw button.on { background: color-mix(in srgb, var(--tc) 14%, transparent); box-shadow: inset 0 0 0 1.5px var(--tc); }\r
  .tw button.you b::after { content: ' ●'; color: var(--tc); }\r
  .twnote { margin-top: 12px; min-height: 46px; padding: 12px 14px; border-radius: 12px; background: rgb(0 0 0 / 25%); box-shadow: inset 0 0 0 1px var(--line); font-size: 14.5px; color: var(--dim); }\r
  .twnote b { color: #fff; }\r
  .tgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 18px; }\r
  .tgrid > .card { margin-top: 0; }\r
  .need { display: grid; gap: 10px; }\r
  .need > div { display: grid; grid-template-columns: 26px 1fr; gap: 12px; align-items: start; }\r
  .need .five .rc .nm, .tscore .rc .nm { display: none; }\r
  .need > div > i { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: rgb(78 224 122 / 16%); box-shadow: inset 0 0 0 1px var(--green); color: var(--green); font: 900 12px Orbitron; font-style: normal; }\r
  .need b { display: block; font-size: 14.5px; } .need small { font-size: 13px; color: var(--faint); }\r
  .need .five { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-top: 8px; max-width: 320px; }\r
  .need .five .rc { cursor: default; } .need .five .rc:hover { transform: none; }\r
  .need .pair { display: flex; gap: 6px; margin-top: 6px; } .need .pair img { width: 46px; border-radius: 5px; }\r
  .tscore { display: grid; gap: 10px; }\r
  .tscore .five { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }\r
  .tscore .five > div { display: grid; gap: 6px; justify-items: center; }\r
  .tscore .rc { cursor: default; } .tscore .rc:hover { transform: none; }\r
  .tscore .pts5 { font: 800 12px Orbitron; color: var(--gold2); }\r
  .tscore .asc { display: flex; align-items: center; gap: 4px; }\r
  .tscore .asc button { width: 22px; height: 22px; padding: 0; border: 0; border-radius: 6px; background: rgb(255 255 255 / 8%); color: #fff; font: 800 13px Orbitron; cursor: pointer; }\r
  .tscore .asc span { font: 800 11px Orbitron; color: #ffd979; min-width: 22px; text-align: center; }\r
  .tscore .sum { display: flex; align-items: baseline; justify-content: space-between; padding: 10px 14px; border-radius: 12px; background: rgb(242 195 90 / 8%); box-shadow: inset 0 0 0 1px rgb(242 195 90 / 30%); font-size: 13.5px; color: var(--dim); }\r
  .tscore .sum b { font: 900 26px Orbitron; color: var(--gold2); }\r
  .brk { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; position: relative; }\r
  .brk .col { display: grid; align-content: space-around; gap: 10px; padding: 0 14px; }\r
  .brk .col + .col { border-left: 1px dashed rgb(255 255 255 / 10%); }\r
  .brk h6 { margin: 0 0 6px; font: 800 10.5px Orbitron; letter-spacing: 0.2em; color: var(--faint); text-transform: uppercase; text-align: center; }\r
  .brk .col > div:first-child { align-self: start; }\r
  .mt { display: grid; gap: 2px; padding: 4px; border-radius: 12px; background: rgb(0 0 0 / 25%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .pl { display: grid; grid-template-columns: 30px 1fr auto; align-items: center; gap: 8px; padding: 5px 8px; border-radius: 9px; font: 700 13.5px 'Titillium Web'; color: var(--dim); }\r
  .pl img { width: 30px; height: 30px; border-radius: 8px; object-fit: cover; }\r
  .pl em { font: 800 11px Orbitron; font-style: normal; color: var(--faint); }\r
  .pl.win { background: rgb(25 211 197 / 12%); color: #fff; box-shadow: inset 0 0 0 1px rgb(25 211 197 / 50%); }\r
  .pl.win em { color: var(--mine); }\r
  .pl.out { opacity: 0.45; text-decoration: line-through; text-decoration-color: rgb(255 255 255 / 30%); }\r
  .pl.pass { background: rgb(242 195 90 / 10%); box-shadow: inset 0 0 0 1px rgb(242 195 90 / 45%); color: #fff; }\r
  .pl.pass em { color: var(--gold); }\r
  .mt .vs { justify-self: center; font: 800 9px Orbitron; color: var(--enemy); letter-spacing: 0.1em; }\r
  .champ { display: grid; justify-items: center; gap: 8px; padding: 16px 10px; border-radius: 14px; background: radial-gradient(80% 80% at 50% 30%, rgb(242 195 90 / 22%), transparent 70%); text-align: center; }\r
  .champ img.av { width: 64px; height: 64px; border-radius: 16px; box-shadow: 0 0 0 3px var(--gold), 0 0 24px rgb(242 195 90 / 55%); }\r
  .champ img.tr { width: 34px; }\r
  .champ b { font: 900 16px Orbitron; color: var(--gold2); text-transform: uppercase; }\r
  .champ small { font-size: 12.5px; color: var(--faint); }\r
  .brkrule { display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 14px; font-size: 13px; color: var(--dim); }\r
  .brkrule span { display: flex; align-items: center; gap: 7px; }\r
  .brkrule i { width: 14px; height: 14px; border-radius: 4px; }\r
  .prz { display: grid; grid-template-columns: 1.4fr 1fr; gap: 14px; margin-top: 18px; }\r
  .prz > .card { margin-top: 0; }\r
  .wax { display: grid; gap: 8px; }\r
  .wax > div { display: grid; grid-template-columns: 76px 1fr 150px; align-items: center; gap: 10px; font-size: 13.5px; color: var(--dim); cursor: default; }\r
  .wax > div b { font: 800 12.5px Orbitron; color: #fff; }\r
  .wax > div i { position: relative; height: 22px; border-radius: 6px; background: rgb(255 255 255 / 5%); overflow: hidden; }\r
  .wax > div i u { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 6px; background: linear-gradient(90deg, #b47a1e, #ffe7a0); text-decoration: none; }\r
  .wax > div i s { display: none; position: absolute; left: 8px; top: 50%; translate: 0 -50%; font: 800 10.5px Orbitron; text-decoration: none; color: #2a1a04; white-space: nowrap; }\r
  .wax > div em { font: 600 13px 'Titillium Web'; font-style: normal; color: var(--faint); text-align: right; white-space: nowrap; } .wax > div em b { font: 800 13px Orbitron; color: var(--gold2); }\r
  .podium { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); align-items: end; gap: 8px; }\r
  .podium > div { display: grid; justify-items: center; gap: 5px; text-align: center; }\r
  .podium img.av { width: 44px; height: 44px; border-radius: 12px; }\r
  .podium img.tr { width: 22px; }\r
  .podium u { display: grid; place-items: center; width: 100%; border-radius: 8px 8px 0 0; background: linear-gradient(180deg, rgb(242 195 90 / 35%), rgb(242 195 90 / 6%)); font: 900 16px Orbitron; color: var(--gold2); text-decoration: none; }\r
  .podium small { font-size: 12px; color: var(--dim); }\r
  .tlm { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; margin-top: 10px; }\r
  .tlm > div { display: grid; justify-items: center; gap: 4px; padding: 8px 4px; border-radius: 10px; background: rgb(255 255 255 / 4%); font-size: 12px; color: var(--faint); text-align: center; }\r
  .tlm > div b { font: 900 18px Orbitron; color: #fff; }\r
  .tlm > div i { display: flex; gap: 2px; } .tlm > div i u { width: 6px; height: 6px; border-radius: 50%; background: var(--mine); text-decoration: none; }\r
\r
  /* rewards & mining: few boxes, one accent each */\r
  .rw-panel { margin-top: 4px; border-radius: 16px; background: rgb(255 255 255 / 3%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .rw-pool { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 10px 32px; padding: 20px 22px 18px; }\r
  .rw-label { display: flex; align-items: center; gap: 8px; font: 700 12px Orbitron; letter-spacing: 0.18em; color: var(--faint); text-transform: uppercase; }\r
  .rw-label .live { display: inline-flex; align-items: center; gap: 5px; font: 700 10px Orbitron; letter-spacing: 0.12em; color: var(--faint); }\r
  .rw-label .live::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--green); }\r
  .rw-big { display: flex; flex-wrap: wrap; gap: 4px 30px; margin-top: 8px; }\r
  .rw-big span { display: flex; align-items: baseline; gap: 8px; font: 900 clamp(26px, 3.2vw, 36px) Orbitron; color: #fff; }\r
  .rw-big span img { align-self: center; width: 30px; height: 30px; object-fit: contain; }\r
  .rw-big span em { font: 600 13px 'Titillium Web'; font-style: normal; color: var(--faint); }\r
  .rw-mine { border-top: 1px solid var(--line); padding: 14px 22px 16px; }\r
  .rw-mine table { width: 100%; border-collapse: collapse; margin-top: 6px; }\r
  .rw-mine th { padding: 6px 0; font: 700 11px Orbitron; letter-spacing: 0.14em; color: var(--faint); text-transform: uppercase; text-align: right; }\r
  .rw-mine th:first-child { text-align: left; }\r
  .rw-mine td { padding: 9px 0; border-top: 1px solid rgb(255 255 255 / 6%); font-size: 14.5px; color: var(--dim); text-align: right; white-space: nowrap; }\r
  .rw-mine td:first-child { text-align: left; color: #fff; font-weight: 600; }\r
  .rw-mine td:first-child img { width: 22px; height: 22px; margin-right: 10px; vertical-align: -6px; }\r
  .rw-mine td b { font: 800 16px Orbitron; color: #fff; font-variant-numeric: tabular-nums; }\r
  .rw-mine td small { margin-left: 5px; font-size: 12px; color: var(--faint); }\r
  .rw-mine td .no { color: var(--faint); }\r
  .rw-steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin: 26px 0 0; padding: 0; list-style: none; counter-reset: st; }\r
  .rw-steps li { counter-increment: st; padding-left: 0; }\r
  .rw-steps li b { display: flex; align-items: center; gap: 8px; font: 800 14px Orbitron; color: #fff; }\r
  .rw-steps li b::before { content: counter(st); display: grid; place-items: center; flex: none; width: 22px; height: 22px; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--line2); font: 800 11px Orbitron; color: var(--dim); }\r
  .rw-steps li > span { display: block; margin: 6px 0 0 30px; font-size: 13.5px; color: var(--dim); }\r
  .rw-calc { margin-top: 26px; padding: 20px 22px 22px; }\r
  .rw-calc h4 { margin: 0; font: 800 15px Orbitron; color: #fff; }\r
  .rw-calc > p { margin: 4px 0 16px; font-size: 14px; color: var(--dim); }\r
  .rw-tools { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }\r
  .rw-tools button { display: flex; align-items: center; gap: 9px; min-width: 0; padding: 6px 8px 6px 6px; border: 0; border-radius: 10px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); color: var(--dim); text-align: left; cursor: pointer; }\r
  .rw-tools button img { width: 30px; border-radius: 4px; }\r
  .rw-tools button b { display: block; font-size: 12.5px; line-height: 1.25; color: #fff; }\r
  .rw-tools button small { font-size: 11.5px; color: var(--faint); }\r
  .rw-tools button.on { background: rgb(0 186 255 / 10%); box-shadow: inset 0 0 0 1.5px var(--cyan); }\r
  .rw-boost { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; margin-top: 16px; font-size: 13.5px; color: var(--dim); }\r
  .rw-boost b { font: 800 14px Orbitron; color: #fff; min-width: 52px; text-align: right; }\r
  .rw-res { margin-top: 18px; border-top: 1px solid var(--line); }\r
  .rw-row { display: grid; grid-template-columns: 150px 120px minmax(0, 1fr) 190px; align-items: center; gap: 16px; padding: 14px 0; border-bottom: 1px solid rgb(255 255 255 / 6%); }\r
  .rw-row .who { display: flex; align-items: center; gap: 9px; font: 800 13px Orbitron; color: var(--dim); text-transform: uppercase; letter-spacing: 0.06em; }\r
  .rw-row .who img { width: 20px; }\r
  .rw-row.leg .who { color: var(--gold2); }\r
  .rw-row.leg .pw { color: var(--gold2); }\r
  .rw-row.leg .out b { color: var(--gold2); }\r
  .rw-row.leg .bar { background: rgb(0 0 0 / 30%); }\r
  .rw-row .pw { font: 900 20px Orbitron; color: #fff; font-variant-numeric: tabular-nums; }\r
  .rw-row .pw small { display: block; font: 600 11.5px 'Titillium Web'; color: var(--faint); }\r
  .rw-row .bar { height: 6px; border-radius: 3px; background: rgb(255 255 255 / 8%); overflow: hidden; }\r
  .rw-row .bar u { display: block; height: 100%; border-radius: 3px; background: rgb(255 255 255 / 45%); text-decoration: none; transition: width .3s; }\r
  .rw-row.leg .bar u { background: linear-gradient(90deg, #c99a3e, #ffe7a0); }\r
  .rw-row .out { font-size: 13.5px; color: var(--dim); text-align: right; }\r
  .rw-row .out b { color: #fff; }\r
  .rw-pays { margin: 10px 0 0; font-size: 13px; color: var(--faint); }\r
  .rw-pays b { color: var(--dim); }\r
  .rw-leg { position: relative; display: grid; grid-template-columns: auto 1fr auto; gap: 18px; align-items: center; margin-top: 26px; padding: 22px 20px 18px; border: 2px solid transparent; border-radius: 14px; background: radial-gradient(80% 140% at 0% 50%, rgb(242 195 90 / 16%), transparent 60%) padding-box, linear-gradient(180deg, #1d1a10, #12110d) padding-box, linear-gradient(160deg, #fff4cf, #e9b54c 30%, #7c5418 60%, #d9a640 85%, #fff0bd) border-box; box-shadow: 0 0 28px rgb(242 195 90 / 35%), 0 12px 26px rgb(0 0 0 / 45%); }\r
  .rw-leg::before { content: 'Legend Pass'; position: absolute; left: 50%; top: -11px; transform: translateX(-50%); padding: 2px 18px; clip-path: polygon(8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%, 0 50%); background: linear-gradient(180deg, #ffe7a0, #d39a33); font: 900 10.5px Orbitron; letter-spacing: 0.18em; color: #2a1a04; text-transform: uppercase; white-space: nowrap; }\r
  .rw-leg img { width: 48px; filter: drop-shadow(0 0 12px rgb(242 195 90 / 55%)); }\r
  .rw-leg b { display: block; margin-bottom: 4px; font: 900 18px Orbitron; color: var(--gold2); text-transform: uppercase; text-shadow: 0 0 14px rgb(242 195 90 / 40%); }\r
  .rw-leg span { font-size: 14px; color: var(--dim); }\r
  .rw-leg .btn { white-space: nowrap; }\r
  .rw-notes { margin: 22px 0 0; padding: 0; list-style: none; display: grid; gap: 8px; font-size: 14px; color: var(--dim); }\r
  .rw-notes li { padding-left: 16px; position: relative; }\r
  .rw-notes li::before { content: ''; position: absolute; left: 0; top: 9px; width: 5px; height: 5px; border-radius: 50%; background: var(--faint); }\r
\r
  /* farming */\r
  .fm-grid { width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 4px; }\r
  .fm-grid th:first-child, .fm-grid td.r { width: 82px; }\r
  .fm-grid th { padding: 4px 2px; font: 700 10.5px Orbitron; letter-spacing: 0.1em; color: var(--faint); text-transform: uppercase; text-align: center; }\r
  .fm-grid th:first-child { text-align: left; }\r
  .fm-grid td button { width: 100%; min-height: 34px; border: 0; border-radius: 8px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); color: #fff; font: 800 12.5px Orbitron; cursor: pointer; font-variant-numeric: tabular-nums; }\r
  .fm-grid td button:hover { background: rgb(255 255 255 / 8%); }\r
  .fm-grid td button.on { background: rgb(0 186 255 / 14%); box-shadow: inset 0 0 0 1.5px var(--cyan); }\r
  .fm-grid td button:disabled { background: none; box-shadow: none; color: var(--faint); cursor: default; }\r
  .fm-grid td.r { font-size: 13px; color: var(--dim); white-space: nowrap; padding-right: 6px; }\r
  .fm-calc { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 24px; align-items: start; }\r
  .fm-ctl { display: grid; gap: 14px; }\r
  .fm-ctl .rw-boost { margin: 0; grid-template-columns: 130px 1fr 60px; }\r
  .fm-out { display: grid; gap: 12px; padding: 18px; border-radius: 14px; background: rgb(0 0 0 / 22%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .fm-out small { font: 700 11px Orbitron; letter-spacing: 0.14em; color: var(--faint); text-transform: uppercase; }\r
  .fm-out .big { display: flex; align-items: center; gap: 10px; font: 900 32px Orbitron; color: #fff; }\r
  .fm-out .big img { width: 30px; height: 30px; }\r
  .fm-out .bar { height: 8px; border-radius: 4px; background: rgb(255 255 255 / 8%); overflow: hidden; }\r
  .fm-out .bar u { display: block; height: 100%; background: rgb(255 255 255 / 55%); text-decoration: none; transition: width .3s; }\r
  .fm-out .bar.cap u { background: var(--gold); }\r
  .fm-out p { margin: 0; font-size: 13.5px; color: var(--dim); }\r
  .fm-out p b { color: #fff; }\r
\r
  /* my lands */\r
  .ld-ranks { display: grid; grid-template-columns: 110px repeat(5, minmax(0, 1fr)); gap: 6px 10px; align-items: end; padding: 16px 22px 18px; }\r
  .ld-ranks > span { font: 700 11px Orbitron; letter-spacing: 0.12em; color: var(--faint); text-transform: uppercase; align-self: center; }\r
  .ld-ranks figure { margin: 0; display: grid; justify-items: center; gap: 4px; }\r
  .ld-ranks figure img { width: 64px; height: 64px; object-fit: contain; }\r
  .ld-ranks figure.hot img { filter: drop-shadow(0 0 2px #fff) drop-shadow(0 0 6px #ffb347) drop-shadow(0 0 12px #ff5a1f); }\r
  .ld-ranks .ld-lvl { text-align: center; white-space: nowrap; font: 800 12px Orbitron; color: #fff; }\r
  .ld-ranks .ld-lvl small { display: block; font: 600 11.5px 'Titillium Web'; color: var(--faint); }\r
  .ld-keys { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; border-top: 1px solid var(--line); }\r
  .ld-keys > div { display: grid; grid-template-columns: 44px 1fr; gap: 12px; align-items: center; padding: 14px 22px; font-size: 13.5px; color: var(--dim); }\r
  .ld-keys > div + div { border-left: 1px solid rgb(255 255 255 / 6%); }\r
  .ld-keys img { width: 44px; height: 44px; object-fit: contain; }\r
  .ld-keys img.hot { filter: drop-shadow(0 0 2px #fff) drop-shadow(0 0 6px #ffb347) drop-shadow(0 0 12px #ff5a1f); }\r
  .ld-keys b { display: block; color: #fff; font-size: 13.5px; }\r
  .ld-cost { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: 4px; }\r
  .ld-cost button { display: grid; gap: 2px; padding: 12px; border: 0; border-radius: 12px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); color: var(--dim); text-align: left; cursor: pointer; }\r
  .ld-cost button small { font: 700 11px Orbitron; letter-spacing: 0.1em; text-transform: uppercase; }\r
  .ld-cost button b { display: flex; align-items: center; gap: 6px; font: 900 18px Orbitron; color: #fff; }\r
  .ld-cost button b img { width: 18px; }\r
  .ld-cost button span { font-size: 12px; color: var(--faint); }\r
  .ld-cost button.on { background: rgb(0 186 255 / 10%); box-shadow: inset 0 0 0 1.5px var(--cyan); }\r
\r
  /* candle */\r
  .cd-list { display: grid; gap: 0; }\r
  .cd-row { display: grid; grid-template-columns: 44px minmax(0, 1fr) auto; align-items: center; gap: 14px; padding: 14px 22px; border-top: 1px solid rgb(255 255 255 / 6%); }\r
  .cd-row:first-child { border-top: 0; }\r
  .cd-row > img { width: 40px; height: 40px; object-fit: contain; }\r
  .cd-row .pz { display: flex; align-items: baseline; gap: 8px; font: 900 22px Orbitron; color: #fff; }\r
  .cd-row .pz small { font: 600 13px 'Titillium Web'; color: var(--faint); }\r
  .cd-row .rq { margin-top: 2px; font-size: 13px; color: var(--dim); }\r
  .cd-row .rq b { color: #fff; }\r
  .cd-row .st { display: block; text-align: right; font-size: 12.5px; line-height: 1.6; color: var(--faint); white-space: nowrap; }\r
  .cd-row .st > span { display: block; }\r
  .cd-row .st b { font: 800 15px Orbitron; color: #fff; }\r
  .cd-row .st .soon { color: var(--dim); }\r
  .cd-calc { display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: 26px; align-items: center; }\r
  .cd-calc .rw-boost { margin: 0 0 14px; grid-template-columns: 170px 1fr 70px; }\r
  .cd-split { display: flex; height: 14px; border-radius: 7px; overflow: hidden; background: rgb(255 255 255 / 8%); }\r
  .cd-split u { background: var(--gold); text-decoration: none; transition: width .25s; }\r
  .cd-out { display: grid; gap: 4px; justify-items: center; padding: 20px; border-radius: 14px; background: rgb(0 0 0 / 22%); box-shadow: inset 0 0 0 1px var(--line); text-align: center; }\r
  .cd-out small { font: 700 11px Orbitron; letter-spacing: 0.14em; color: var(--faint); text-transform: uppercase; }\r
  .cd-out b { display: flex; align-items: center; gap: 8px; font: 900 26px Orbitron; color: #fff; white-space: nowrap; }\r
  .cd-out b img { width: 28px; height: 28px; }\r
  .cd-out span { font-size: 13px; color: var(--dim); }\r
  .slider { display: grid; gap: 4px; margin-bottom: 12px; font-size: 14px; color: var(--dim); }\r
  .slider label { display: flex; justify-content: space-between; } .slider label b { font: 800 13px Orbitron; }\r
\r
  /* keep them fighting: the card's states */\r
  .rc .tag.lvlup { color: #04210f; background: linear-gradient(180deg, #b9ffe0, #2bd28a); }\r
  .rc .tag.arena { color: #1a1205; background: linear-gradient(180deg, #ffe39a, #f6a800); }\r
  .rc .tag.dungeon { color: #1b0b3a; background: linear-gradient(180deg, #e3d2ff, #a67cff); }\r
  .rc .tag.tourney { color: #2a1204; background: linear-gradient(180deg, #ffd0a8, #ff8a3d); }\r
  @property --run { syntax: '<angle>'; inherits: false; initial-value: 0deg; }\r
  @keyframes run { to { --run: 360deg; } }\r
  .rc.up { background: conic-gradient(from var(--run), #0e6a45 0deg, #2bd28a 40deg, #eafff5 70deg, #2bd28a 100deg, #0e6a45 140deg, #1d3d33 220deg, #0e6a45 360deg); box-shadow: 0 5px 12px rgb(0 0 0 / 50%), 0 0 16px rgb(95 242 176 / 55%); animation: run 2.4s linear infinite; }\r
  .rc.up .lv::before { background: linear-gradient(135deg, #2bd28a, #0b6a44); box-shadow: 0 0 0 1.5px #b9ffe0; }\r
  .rc.up .xp, .rc.maxed .xp { background: #5ff2b0; box-shadow: 0 0 6px #5ff2b0; }\r
  .rc .mote { position: absolute; z-index: 5; bottom: 14%; width: 5px; height: 5px; border-radius: 50%; background: #b9ffe0; box-shadow: 0 0 6px #5ff2b0; opacity: 0; animation: mote 2.1s ease-out infinite; }\r
  @keyframes mote { 0% { transform: translateY(0) scale(1); opacity: 0; } 15% { opacity: 1; } 100% { transform: translateY(-70px) scale(.4); opacity: 0; } }\r
  .rc.over { background: linear-gradient(165deg, #ff9aa5, #c3203a 40%, #5a0d1c 70%, #ff7a88); box-shadow: 0 5px 12px rgb(0 0 0 / 50%), 0 0 16px rgb(255 60 80 / 55%); }\r
  .rc.over .pic { box-shadow: inset 0 0 0 2px #ff5a6a, inset 0 0 22px rgb(255 60 80 / 55%); animation: overdue 1.1s ease-in-out infinite; }\r
  @keyframes overdue { 50% { box-shadow: inset 0 0 0 2px #ff5a6a, inset 0 0 6px rgb(255 60 80 / 20%); } }\r
  .rc.iron { filter: saturate(0.6) brightness(0.85); }\r
  .rc.gone { filter: grayscale(1) brightness(0.35); }\r
  .kf-states { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px; padding: 22px 22px 6px; }\r
  .kf-states figure { margin: 0; display: grid; gap: 10px; justify-items: center; cursor: pointer; }\r
  .kf-states figure .rc { width: 100%; max-width: 120px; cursor: pointer; }\r
  .kf-states figcaption { text-align: center; }\r
  .kf-states figcaption b { display: block; font: 800 12.5px Orbitron; color: #fff; text-transform: uppercase; letter-spacing: 0.06em; }\r
  .kf-states figcaption small { font-size: 12.5px; color: var(--faint); }\r
  .kf-states figure.on figcaption b { color: var(--cyan); }\r
  .kf-what { margin: 8px 22px 20px; padding: 12px 16px; border-radius: 12px; background: rgb(0 0 0 / 22%); box-shadow: inset 0 0 0 1px var(--line); font-size: 14px; color: var(--dim); min-height: 48px; }\r
  .kf-what b { color: #fff; }\r
  .kf-pay { display: grid; grid-template-columns: 140px minmax(0, 1fr); gap: 26px; align-items: center; }\r
  .kf-pay .rc { width: 130px; }\r
  .kf-line { position: relative; height: 10px; margin: 30px 0 34px; border-radius: 5px; background: linear-gradient(90deg, #4ee07a 0 25%, #ff5a6a 25% 100%); }\r
  .kf-line i:first-child { translate: 0 0; } .kf-line i:first-child::after { margin-left: 0; }\r
  .kf-line i:nth-child(3) { translate: -100% 0; } .kf-line i:nth-child(3)::after { margin-right: 0; }\r
  .kf-line i { position: absolute; top: -26px; translate: -50% 0; font: 700 11px Orbitron; color: var(--dim); white-space: nowrap; font-style: normal; }\r
  .kf-line i::after { content: ''; display: block; width: 2px; height: 14px; margin: 3px auto 0; background: rgb(255 255 255 / 50%); }\r
  .kf-line input { position: absolute; left: -10px; right: -10px; top: -9px; width: calc(100% + 20px); height: 28px; margin: 0; background: none; cursor: grab; -webkit-appearance: none; appearance: none; }\r
  .kf-line input::-webkit-slider-runnable-track { height: 28px; background: none; }\r
  .kf-line input::-moz-range-track { height: 28px; background: none; }\r
  .kf-line input::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; margin-top: 3px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 4px rgb(0 186 255 / 50%), 0 2px 6px rgb(0 0 0 / 50%); }\r
  .kf-line input::-moz-range-thumb { width: 22px; height: 22px; border: 0; border-radius: 50%; background: #fff; box-shadow: 0 0 0 4px rgb(0 186 255 / 50%), 0 2px 6px rgb(0 0 0 / 50%); }\r
  .kf-line input:active { cursor: grabbing; }\r
  .kf-days { margin: -18px 0 12px; font-size: 13.5px; color: var(--faint); } .kf-days b { font: 800 14px Orbitron; color: #fff; }\r
  .kf-out { display: flex; flex-wrap: wrap; gap: 8px 24px; align-items: baseline; font-size: 14px; color: var(--dim); }\r
  .kf-out b { font: 900 22px Orbitron; color: #fff; }\r
  .kf-out .st { font: 800 14px Orbitron; }\r
  .kf-lvl { display: grid; grid-template-columns: 140px minmax(0, 1fr) 200px; gap: 26px; align-items: center; }\r
  .kf-lvl .rc { width: 130px; }\r
  .kf-lvl .kf-big { display: grid; justify-items: center; text-align: center; }\r
  .kf-lvl .kf-big b { font: 900 34px Orbitron; color: #fff; }\r
  .kf-lvl .kf-big small { font-size: 12.5px; color: var(--faint); }\r
\r
  /* payday timeline */\r
  .payline { position: relative; height: 70px; margin: 10px 10px 0; }\r
  .payline .bar { position: absolute; left: 0; right: 0; top: 30px; height: 10px; border-radius: 5px; background: linear-gradient(90deg, var(--green) 0 34%, #f2c35a 34% 40%, var(--enemy) 40% 100%); }\r
  .payline .pin { position: absolute; top: 0; translate: -50% 0; display: grid; justify-items: center; gap: 2px; font: 800 11px Orbitron; text-align: center; white-space: nowrap; }\r
  .payline .pin::after { content: ''; width: 2px; height: 22px; background: #fff; }\r
  .payline .pin span { order: -1; }\r
  .lvl { display: grid; grid-template-columns: minmax(0, 1fr) 220px; gap: 20px; align-items: center; }\r
  .lvlout { display: grid; gap: 6px; text-align: center; }\r
  .lvlout b { font: 900 34px Orbitron; color: var(--gold2); }\r
\r
  /* ascension: the altar */\r
  .as-top { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 26px; align-items: center; padding: 20px 22px; }\r
  .as-hero { display: grid; gap: 8px; justify-items: center; text-align: center; }\r
  .as-hero .rc { width: 140px; }\r
  .as-hero small { font-size: 12.5px; color: var(--faint); }\r
  .as-hero.glow .rc { box-shadow: 0 0 0 2px #ffd979, 0 0 30px rgb(255 217 121 / 60%); }\r
  .as-socks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }\r
  .as-sock { display: grid; grid-template-columns: 56px 1fr; gap: 12px; align-items: center; min-height: 92px; padding: 10px; border-radius: 12px; background: rgb(255 255 255 / 3%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .as-sock .slot { display: grid; place-items: center; width: 56px; aspect-ratio: 3 / 4.1; border-radius: 8px; box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / 14%); background: repeating-linear-gradient(45deg, rgb(255 255 255 / 2%) 0 6px, transparent 6px 12px); font: 400 20px 'Titillium Web'; color: var(--faint); }\r
  .as-sock .rc { width: 56px; cursor: pointer; }\r
  .as-sock .rc .nm, .as-sock .rc .asc { display: none; } .as-sock .rc .lv { width: 42%; left: -4px; top: -4px; } .as-sock .rc .lv b { font-size: 9px; } .as-sock .rc .el { width: 30%; right: 4px; top: 4px; }\r
  .as-sock > div > b { display: block; font: 800 12.5px Orbitron; color: #fff; text-transform: uppercase; letter-spacing: 0.04em; }\r
  .as-sock span { font-size: 12.5px; color: var(--faint); }\r
  .as-sock.ok { box-shadow: inset 0 0 0 1.5px var(--green); background: rgb(78 224 122 / 6%); }\r
  .as-sock.ok > div > b::after { content: ' ✓'; color: var(--green); }\r
  .as-roster { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; padding: 16px 22px 18px; border-top: 1px solid var(--line); }\r
  .as-roster > div { display: grid; gap: 6px; justify-items: center; text-align: center; }\r
  .as-roster .rc { width: 100%; max-width: 96px; }\r
  .as-roster small { font-size: 11.5px; line-height: 1.3; color: var(--faint); }\r
  .as-roster small i { display: inline-block; margin-top: 2px; padding: 0 6px; border-radius: 999px; background: rgb(255 90 106 / 16%); color: #ffb3bc; font-style: normal; font-weight: 700; }\r
  .as-roster .rc.sacd { box-shadow: 0 0 0 2.5px #ff5a6a, 0 0 16px rgb(255 90 106 / 45%); }\r
  .as-roster .rc.gone { opacity: 0.18; filter: grayscale(1); cursor: default; }\r
  .as-act { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 14px 22px 18px; border-top: 1px solid var(--line); }\r
  .as-act .msg { flex: 1; min-width: 240px; font-size: 14px; color: var(--dim); }\r
  .as-act .msg b { color: #fff; }\r
  .as-act .btn img { width: 15px; vertical-align: -2px; }\r
  .as-offers { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding: 0 22px 20px; }\r
  .as-offer { display: grid; gap: 4px; padding: 16px; border: 0; border-radius: 14px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line2); color: var(--dim); text-align: left; cursor: pointer; animation: pop .25s ease both; }\r
  .as-offer small { font: 700 10.5px Orbitron; letter-spacing: 0.14em; color: var(--faint); text-transform: uppercase; }\r
  .as-offer b { font: 900 20px Orbitron; color: #fff; }\r
  .as-offer span { font-size: 12.5px; }\r
  .as-offer:hover { box-shadow: inset 0 0 0 1.5px #ffd979; }\r
  .as-offer.taken { box-shadow: inset 0 0 0 2px #ffd979, 0 0 18px rgb(255 217 121 / 35%); background: rgb(255 217 121 / 8%); }\r
  .as-offer.lost { opacity: 0.3; text-decoration: line-through; cursor: default; }\r
\r
  /* account */\r
  .ac-card { display: grid; grid-template-columns: auto 1fr; gap: 18px; align-items: center; padding: 20px 22px; }\r
  .ac-card img.av { width: 76px; height: 76px; border-radius: 18px; box-shadow: 0 0 0 2px #ffd979, 0 0 18px rgb(255 217 121 / 35%); }\r
  .ac-card b { display: block; font: 900 22px Orbitron; color: #fff; text-transform: uppercase; }\r
  .ac-card .badge { display: inline-flex; align-items: center; gap: 6px; margin-top: 6px; padding: 2px 10px 2px 4px; border-radius: 999px; background: rgb(242 195 90 / 14%); box-shadow: inset 0 0 0 1px rgb(242 195 90 / 45%); font: 800 11px Orbitron; color: var(--gold2); }\r
  .ac-card .badge img { width: 18px; }\r
  .ac-tabs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid var(--line); }\r
  .ac-tabs > div { padding: 14px 18px; font-size: 13.5px; color: var(--dim); }\r
  .ac-tabs > div + div { border-left: 1px solid rgb(255 255 255 / 6%); }\r
  .ac-tabs b { display: block; margin-bottom: 2px; font: 800 13px Orbitron; color: #fff; }\r
  .as-panel { margin-top: 22px; }\r
  .as-two { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 16px; }\r
  .as-two > div { padding: 16px 18px; border-radius: 14px; background: rgb(78 224 122 / 5%); box-shadow: inset 0 0 0 1px rgb(78 224 122 / 30%); }\r
  .as-two > div.ask { background: rgb(255 90 106 / 5%); box-shadow: inset 0 0 0 1px rgb(255 90 106 / 30%); }\r
  .as-two h5 { margin: 0 0 12px; font: 800 12px Orbitron; letter-spacing: 0.12em; color: var(--green); text-transform: uppercase; }\r
  .as-two .ask h5 { color: #ff8a96; }\r
  .as-chips { display: flex; flex-wrap: wrap; gap: 6px; }\r
  .as-chips span { padding: 4px 11px; border-radius: 999px; background: rgb(255 255 255 / 6%); box-shadow: inset 0 0 0 1px var(--line); font-size: 13px; color: #fff; }\r
  .as-two ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; font-size: 13.5px; color: var(--dim); }\r
  .as-two ul li::before { content: '🔒 '; }\r
  .as-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 22px; align-items: start; }\r
  .as-list { display: grid; gap: 6px; max-height: 420px; overflow: auto; padding-right: 4px; }\r
  .as-item { display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center; padding: 10px 12px; border-radius: 10px; background: rgb(255 255 255 / 3%); box-shadow: inset 0 0 0 1px var(--line); cursor: pointer; }\r
  .as-item b { display: block; font-size: 13.5px; color: #fff; }\r
  .as-item small { font-size: 12px; color: var(--faint); }\r
  .as-item small i { display: block; font-style: normal; color: #ffb3bc; }\r
  .tg { position: relative; width: 40px; height: 22px; border-radius: 11px; background: rgb(255 255 255 / 12%); transition: background .2s; }\r
  .tg::after { content: ''; position: absolute; left: 3px; top: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: transform .2s; }\r
  .as-item.on { box-shadow: inset 0 0 0 1px rgb(78 224 122 / 45%); background: rgb(78 224 122 / 6%); }\r
  .as-item.on .tg { background: var(--green); } .as-item.on .tg::after { transform: translateX(18px); }\r
  .as-try { display: grid; gap: 12px; }\r
  .as-try .acts { display: flex; flex-wrap: wrap; gap: 8px; }\r
  .as-screen { position: relative; min-height: 190px; display: grid; place-items: center; padding: 18px; border-radius: 14px; background: rgb(0 0 0 / 28%); box-shadow: inset 0 0 0 1px var(--line); text-align: center; }\r
  .as-screen .ok { display: grid; justify-items: center; gap: 6px; font-size: 14px; color: var(--dim); animation: pop .25s ease both; }\r
  .as-screen .ok b { font: 900 18px Orbitron; color: var(--green); }\r
  .as-screen .ok i { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: rgb(78 224 122 / 16%); box-shadow: inset 0 0 0 2px var(--green); font: 900 22px 'Titillium Web'; font-style: normal; color: var(--green); }\r
  .wallet { width: min(100%, 290px); padding: 14px; border-radius: 14px; background: #f4f6fb; color: #1b2233; text-align: left; box-shadow: 0 16px 34px rgb(0 0 0 / 55%); animation: pop .25s ease both; }\r
  .wallet small { display: block; font: 700 11px 'Titillium Web'; letter-spacing: 0.08em; color: #6b7690; text-transform: uppercase; }\r
  .wallet b { display: block; margin: 4px 0 10px; font: 800 15px 'Titillium Web'; color: #1b2233; }\r
  .wallet code { display: block; padding: 8px 10px; border-radius: 8px; background: #e4e8f2; font-size: 12px; color: #33405e; }\r
  .wallet .row { display: flex; gap: 8px; margin-top: 12px; }\r
  .wallet .row span { flex: 1; padding: 8px 0; border-radius: 8px; text-align: center; font: 800 13px 'Titillium Web'; }\r
  .wallet .row span:first-child { background: #e4e8f2; color: #33405e; } .wallet .row span:last-child { background: #3b6cf6; color: #fff; }\r
  .as-safe { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; margin-top: 18px; border-top: 1px solid var(--line); }\r
  .as-safe > div { padding: 14px 16px 2px 0; font-size: 13.5px; color: var(--dim); }\r
  .as-safe > div + div { padding-left: 16px; border-left: 1px solid rgb(255 255 255 / 6%); }\r
  .as-safe b { display: block; margin-bottom: 2px; font: 800 13px Orbitron; color: #fff; }\r
  .cpu { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 22px; align-items: center; }\r
  .ring { position: relative; width: 112px; aspect-ratio: 1; border-radius: 50%; background: conic-gradient(var(--green) 0 calc(var(--p) * 1%), rgb(255 255 255 / 10%) 0); display: grid; place-items: center; }\r
  .ring::before { content: ''; position: absolute; inset: 10px; border-radius: 50%; background: var(--panel); }\r
  .ring span { position: relative; display: grid; justify-items: center; }\r
  .ring b { font: 900 24px Orbitron; color: #fff; } .ring small { font-size: 11.5px; color: var(--faint); }\r
  .avs { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; }\r
  .avs span { position: relative; }\r
  .avs img { width: 54px; height: 54px; border-radius: 14px; box-shadow: inset 0 0 0 1px var(--line); }\r
  .avs span.lock img { filter: grayscale(1) brightness(0.35); }\r
  .avs span.lock::after { content: '🔒'; position: absolute; inset: 0; display: grid; place-items: center; font-size: 16px; }\r
  .avs span.wear img { box-shadow: 0 0 0 2px #ffd979; }\r
\r
  /* shop & legend pass */\r
  .lp { position: relative; margin-top: 8px; padding: 26px 24px 22px; border: 2px solid transparent; border-radius: 18px; background: radial-gradient(60% 120% at 100% 0%, rgb(242 195 90 / 18%), transparent 60%) padding-box, radial-gradient(60% 120% at 0% 100%, rgb(143 123 255 / 18%), transparent 60%) padding-box, linear-gradient(180deg, #1b1810, #100f14) padding-box, linear-gradient(160deg, #fff4cf, #e9b54c 30%, #7c5418 60%, #d9a640 85%, #fff0bd) border-box; box-shadow: 0 0 36px rgb(242 195 90 / 25%), 0 14px 30px rgb(0 0 0 / 45%); }\r
  .lp::before { content: 'Legend Pass'; position: absolute; left: 50%; top: -12px; transform: translateX(-50%); padding: 3px 22px; clip-path: polygon(8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%, 0 50%); background: linear-gradient(180deg, #ffe7a0, #d39a33); font: 900 11px Orbitron; letter-spacing: 0.2em; color: #2a1a04; text-transform: uppercase; white-space: nowrap; }\r
  .lp-head { display: grid; grid-template-columns: auto 1fr; gap: 18px; align-items: center; }\r
  .lp-head img { width: 64px; filter: drop-shadow(0 0 14px rgb(242 195 90 / 55%)); }\r
  .lp-head h3 { margin: 0; font: 900 24px Orbitron; color: var(--gold2); text-transform: uppercase; }\r
  .lp-head p { margin: 4px 0 0; font-size: 15px; color: var(--dim); }\r
  .lp-perks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin: 20px 0; }\r
  .lp-perks > div { display: grid; grid-template-columns: 34px 1fr; gap: 10px; align-items: center; padding: 12px; border-radius: 12px; background: rgb(0 0 0 / 28%); box-shadow: inset 0 0 0 1px rgb(242 195 90 / 18%); }\r
  .lp-perks img { width: 30px; height: 30px; object-fit: contain; }\r
  .lp-perks b { display: block; font: 800 14px Orbitron; color: #fff; }\r
  .lp-perks span { font-size: 12.5px; color: var(--faint); }\r
  .lp-perks em { font-style: normal; color: var(--gold2); font-weight: 700; }\r
  .lp-plans { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }\r
  .lp-plan { position: relative; display: grid; grid-template-columns: 64px 1fr; gap: 14px; align-items: center; padding: 12px; border: 0; border-radius: 14px; background: rgb(0 0 0 / 30%); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 12%); color: var(--dim); text-align: left; cursor: pointer; transition: box-shadow .15s, transform .15s; }\r
  .lp-plan:hover { transform: translateY(-2px); }\r
  .lp-plan img { width: 64px; border-radius: 8px; }\r
  .lp-plan small { font: 700 11px Orbitron; letter-spacing: 0.12em; color: var(--faint); text-transform: uppercase; }\r
  .lp-plan b { display: flex; align-items: center; gap: 6px; margin: 2px 0; font: 900 22px Orbitron; color: #fff; }\r
  .lp-plan b img { width: 18px; border-radius: 0; }\r
  .lp-plan span { font-size: 12.5px; }\r
  .lp-plan i { position: absolute; right: 10px; top: -9px; padding: 1px 10px; border-radius: 999px; background: linear-gradient(180deg, #b9ffe0, #2bd28a); font: 800 10px Orbitron; font-style: normal; color: #04210f; letter-spacing: 0.06em; }\r
  .lp-plan.on { box-shadow: inset 0 0 0 2px #ffd979, 0 0 18px rgb(242 195 90 / 35%); }\r
  .lp-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin-top: 16px; font-size: 13.5px; color: var(--dim); }\r
  .lp-foot .btn { margin-left: auto; }\r
  .tv { width: 100%; border-collapse: collapse; }\r
  .tv th { padding: 0 14px 10px; font: 700 11px Orbitron; letter-spacing: 0.14em; color: var(--faint); text-transform: uppercase; text-align: left; }\r
  .tv th.l { color: var(--gold2); }\r
  .tv td { padding: 11px 14px; border-top: 1px solid rgb(255 255 255 / 6%); font-size: 14px; color: var(--dim); }\r
  .tv td:first-child { color: #fff; font-weight: 600; }\r
  .tv td.l { color: #fff; font-weight: 700; background: rgb(242 195 90 / 6%); }\r
  .tv td.l::before { content: '✓ '; color: var(--gold2); }\r
  .gp { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }\r
  .gp > div { position: relative; display: grid; gap: 8px; padding: 10px 10px 14px; border-radius: 14px; background: rgb(255 255 255 / 3%); box-shadow: inset 0 0 0 1px var(--line); text-align: center; }\r
  .gp > div.best { box-shadow: inset 0 0 0 1.5px #b48cff, 0 0 20px rgb(180 140 255 / 25%); }\r
  .gp img.art { width: 100%; aspect-ratio: 386 / 512; object-fit: cover; border-radius: 10px; }\r
  .gp small { font: 700 11px Orbitron; letter-spacing: 0.12em; color: var(--faint); text-transform: uppercase; }\r
  .gp b { display: flex; align-items: center; justify-content: center; gap: 6px; font: 900 22px Orbitron; color: #fff; }\r
  .gp b img { width: 20px; }\r
  .gp span { font-size: 13px; color: var(--dim); }\r
  .gp span img { width: 15px; vertical-align: -3px; }\r
  .gp i { position: absolute; left: 50%; top: -9px; transform: translateX(-50%); padding: 1px 10px; border-radius: 999px; background: linear-gradient(180deg, #e3d2ff, #a67cff); font: 800 10px Orbitron; font-style: normal; color: #1b0b3a; white-space: nowrap; }\r
  .sh-more { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 14px; }\r
  .sh-more > div { padding: 14px 16px; border-radius: 14px; background: rgb(255 255 255 / 3%); box-shadow: inset 0 0 0 1px var(--line); font-size: 13.5px; color: var(--dim); }\r
  .sh-more h5 { display: flex; align-items: center; gap: 8px; margin: 0 0 6px; font: 800 14px Orbitron; color: #fff; }\r
  .sh-more h5 img { width: 22px; }\r
  .sh-more ul { margin: 6px 0 0; padding: 0; list-style: none; display: grid; gap: 4px; }\r
  .sh-more li { display: flex; justify-content: space-between; gap: 8px; } .sh-more li b { text-align: right; }\r
  .sh-more li b { color: #fff; font-weight: 700; }\r
\r
  /* market: the auction */\r
  .mk-auc { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 26px; align-items: center; padding: 22px; }\r
  .mk-auc .rc { width: 140px; cursor: default; } .mk-auc .rc:hover { transform: none; }\r
  .mk-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }\r
  .mk-stats > div { padding: 10px 12px; border-radius: 12px; background: rgb(0 0 0 / 22%); box-shadow: inset 0 0 0 1px var(--line); }\r
  .mk-stats small { display: block; font: 700 10.5px Orbitron; letter-spacing: 0.12em; color: var(--faint); text-transform: uppercase; }\r
  .mk-stats b { display: flex; align-items: center; gap: 6px; margin-top: 4px; font: 900 19px Orbitron; color: #fff; font-variant-numeric: tabular-nums; }\r
  .mk-stats b img { width: 18px; }\r
  .mk-stats .you b { color: var(--mine); } .mk-stats .rival b { color: var(--enemy); }\r
  .mk-line { position: relative; height: 10px; margin: 34px 0 10px; border-radius: 5px; background: rgb(255 255 255 / 10%); }\r
  .mk-line .zone { position: absolute; top: 0; bottom: 0; border-radius: 5px; background: repeating-linear-gradient(45deg, rgb(255 90 106 / 55%) 0 6px, rgb(255 90 106 / 25%) 6px 12px); transition: left .3s, width .3s; }\r
  .mk-line .end { position: absolute; top: -28px; translate: -50% 0; font: 800 11px Orbitron; color: #fff; white-space: nowrap; transition: left .3s; }\r
  .mk-line .end::after { content: ''; display: block; width: 2px; height: 30px; margin: 3px auto 0; background: #fff; }\r
  .mk-line .lbl { position: absolute; top: 18px; font-size: 11.5px; color: var(--faint); white-space: nowrap; }\r
  .mk-line input { position: absolute; left: -10px; right: -10px; top: -9px; width: calc(100% + 20px); height: 28px; margin: 0; background: none; cursor: grab; -webkit-appearance: none; appearance: none; }\r
  .mk-line input::-webkit-slider-runnable-track { height: 28px; background: none; }\r
  .mk-line input::-moz-range-track { height: 28px; background: none; }\r
  .mk-line input::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; margin-top: 3px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 4px rgb(0 186 255 / 50%), 0 2px 6px rgb(0 0 0 / 50%); }\r
  .mk-line input::-moz-range-thumb { width: 22px; height: 22px; border: 0; border-radius: 50%; background: #fff; box-shadow: 0 0 0 4px rgb(0 186 255 / 50%); }\r
  .mk-act { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 14px 22px 18px; border-top: 1px solid var(--line); }\r
  .mk-act .msg { flex: 1; min-width: 260px; font-size: 14px; color: var(--dim); }\r
  .mk-act .msg b { color: #fff; }\r
  .mk-act .btn img { width: 15px; vertical-align: -2px; }\r
  .mk-sell { display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 26px; align-items: center; }\r
  .mk-sell .rw-boost { margin: 0; grid-template-columns: 120px 1fr 70px; }\r
  .mk-bill { display: grid; gap: 8px; padding: 16px 18px; border-radius: 14px; background: rgb(0 0 0 / 22%); box-shadow: inset 0 0 0 1px var(--line); font-size: 14px; color: var(--dim); }\r
  .mk-bill div { display: flex; justify-content: space-between; gap: 10px; }\r
  .mk-bill b { font: 800 14px Orbitron; color: #fff; }\r
  .mk-bill .tot { padding-top: 8px; border-top: 1px solid var(--line); }\r
  .mk-bill .tot b { display: flex; align-items: center; gap: 6px; font-size: 20px; color: var(--gold2); }\r
  .mk-bill img { width: 18px; height: 18px; }\r
\r
  /* ascension: the ✦5 unlock */\r
  .as5 { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 28px; align-items: center; margin-top: 22px; padding: 24px 24px 22px; border-radius: 16px; overflow: hidden; background: radial-gradient(70% 120% at 100% 50%, rgb(143 123 255 / 18%), transparent 65%), rgb(255 255 255 / 3%); box-shadow: inset 0 0 0 1px rgb(143 123 255 / 35%); }\r
  .as5 h4 { margin: 0 0 6px; font: 900 22px Orbitron; color: #fff; text-transform: uppercase; }\r
  .as5 h4 em { font-style: normal; color: #ffd979; }\r
  .as5 > div > p { margin: 0 0 16px; font-size: 14.5px; color: var(--dim); }\r
  .as5 > div > p b { color: #fff; }\r
  .as5-pips { display: flex; gap: 10px; }\r
  .as5-pips span { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / 16%); font: 900 13px Orbitron; color: var(--faint); transition: all .3s; }\r
  .as5-pips span.on { background: radial-gradient(circle, rgb(255 217 121 / 30%), rgb(255 217 121 / 6%)); box-shadow: inset 0 0 0 1.5px #ffd979; color: #ffd979; }\r
  .as5-pips span.five { width: 54px; height: 54px; font-size: 15px; box-shadow: inset 0 0 0 2px rgb(143 123 255 / 70%); color: #cfc6ff; }\r
  .as5-pips span.five.on { background: radial-gradient(circle, rgb(255 217 121 / 45%), rgb(143 123 255 / 20%)); box-shadow: inset 0 0 0 2px #ffd979, 0 0 22px rgb(255 217 121 / 55%); color: #fff; }\r
  .as5-pips { align-items: center; }\r
  .as5-ab { position: relative; display: grid; gap: 6px; padding: 18px 18px 16px; border-radius: 14px; background: #0d1530; box-shadow: inset 0 0 0 1px var(--line2); transition: all .4s; }\r
  .as5-ab .rib { display: flex; position: absolute; top: -1px; left: 16px; }\r
  .as5-ab .rib i { padding: 2px 12px; background: #3fd8ff; clip-path: polygon(0 0, 100% 0, 92% 100%, 8% 100%); font: 800 10px Orbitron; font-style: normal; letter-spacing: 0.16em; color: #0a0d18; text-transform: uppercase; }\r
  .as5-ab .rib i.lock { background: #2b3550; color: #9fb0d6; margin-left: -4px; }\r
  .as5-ab b { margin-top: 8px; font: 800 17px Orbitron; color: var(--dim); }\r
  .as5-ab span { font-size: 14px; color: var(--faint); }\r
  .as5-ab .lockicon { position: absolute; right: 16px; top: 16px; font-size: 22px; filter: grayscale(1); opacity: .7; }\r
  .as5.open .as5-ab { background: linear-gradient(180deg, #11204a, #0d1530); box-shadow: inset 0 0 0 1.5px #3fd8ff, 0 0 30px rgb(63 216 255 / 30%); animation: as5pop .6s cubic-bezier(.2,1.4,.4,1) both; }\r
  .as5.open .as5-ab b { color: #fff; } .as5.open .as5-ab span { color: var(--dim); }\r
  .as5.open .as5-ab .rib i.lock { background: linear-gradient(180deg, #ffe7a0, #d39a33); color: #2a1a04; }\r
  .as5.open .as5-ab .lockicon { filter: none; opacity: 1; }\r
  @keyframes as5pop { 0% { transform: scale(.94); } 60% { transform: scale(1.03); } }\r
\r
  /* ascension altar */\r
  .altar { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; gap: 22px; align-items: center; justify-items: center; }\r
  .socks { display: grid; gap: 10px; }\r
  .sock { display: flex; align-items: center; gap: 10px; padding: 8px 12px 8px 8px; border-radius: 12px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); font-size: 13.5px; color: var(--dim); }\r
  .sock .gc { width: 50px; }\r
  .sock b { display: block; font: 800 12.5px Orbitron; color: #fff; }\r
  .sock.ok { box-shadow: inset 0 0 0 1.5px var(--green); }\r
  .offers { display: grid; gap: 8px; }\r
  .offer { padding: 10px 14px; border: 0; border-radius: 12px; background: rgb(255 255 255 / 4%); box-shadow: inset 0 0 0 1px var(--line); text-align: left; cursor: pointer; font-size: 14px; color: var(--dim); }\r
  .offer b { font: 800 14px Orbitron; color: var(--green); }\r
  .offer.on { box-shadow: inset 0 0 0 1.5px var(--gold); background: rgb(242 195 90 / 10%); }\r
  .offer.lost { opacity: 0.35; text-decoration: line-through; }\r
\r
  /* market auction timeline */\r
  .auct { position: relative; height: 92px; margin: 8px 6px 0; }\r
  .auct .tl { position: absolute; left: 0; right: 0; top: 40px; height: 12px; border-radius: 6px; background: rgb(255 255 255 / 8%); }\r
  .auct .snipe { position: absolute; top: 40px; height: 12px; border-radius: 6px; background: repeating-linear-gradient(45deg, rgb(255 77 94 / 45%) 0 6px, rgb(255 77 94 / 20%) 6px 12px); }\r
  .auct .now { position: absolute; top: 26px; width: 4px; height: 40px; margin-left: -2px; border-radius: 2px; background: var(--gold); box-shadow: 0 0 10px var(--gold); }\r
  .auct .endmark { position: absolute; top: 18px; translate: -50% 0; font: 800 11px Orbitron; color: #fff; text-align: center; white-space: nowrap; transition: left .3s; }\r
  .auct .endmark::after { content: ''; display: block; width: 2px; height: 34px; margin: 2px auto 0; background: #fff; }\r
  .auct .lbl { position: absolute; bottom: 0; font-size: 12px; color: var(--faint); }\r
\r
  /* trial vs legend */\r
  .tvl { width: 100%; border-collapse: collapse; font-size: 14.5px; }\r
  .tvl th, .tvl td { padding: 10px 12px; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }\r
  .tvl th { font: 800 12px Orbitron; letter-spacing: 0.14em; color: var(--faint); text-transform: uppercase; }\r
  .tvl td:first-child { color: #fff; font-weight: 700; }\r
  .tvl td.l { color: var(--gold2); } .tvl td.t { color: var(--dim); }\r
  .tvl tr.hl td { background: rgb(242 195 90 / 6%); }\r
\r
  /* glossary */\r
  .gl-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-bottom: 16px; }\r
  .gl-bar .search { flex: 1; min-width: 220px; margin: 0; }\r
  .gl-cats { display: flex; flex-wrap: wrap; gap: 6px; }\r
  .gl-cats button { padding: 6px 12px; border: 0; border-radius: 999px; background: rgb(255 255 255 / 5%); box-shadow: inset 0 0 0 1px var(--line); color: var(--dim); font: 700 12.5px 'Titillium Web'; cursor: pointer; }\r
  .gl-cats button.on { background: rgb(0 186 255 / 14%); box-shadow: inset 0 0 0 1.5px var(--cyan); color: #fff; }\r
  .gl-letter { grid-column: 1 / -1; margin: 10px 0 0; font: 900 13px Orbitron; color: var(--gold); letter-spacing: 0.1em; }\r
  .gl-letter:first-child { margin-top: 0; }\r
  .gloss { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 10px; }\r
  .gloss > a { display: grid; grid-template-columns: 34px 1fr; gap: 12px; align-items: start; padding: 12px 14px; border-radius: 12px; background: rgb(255 255 255 / 3%); box-shadow: inset 0 0 0 1px var(--line); font-size: 13.5px; color: var(--dim); text-decoration: none; transition: background .15s, box-shadow .15s; }\r
  .gloss > a:hover { background: rgb(255 255 255 / 6%); box-shadow: inset 0 0 0 1px var(--line2); }\r
  .gloss > a img { width: 30px; height: 30px; object-fit: contain; }\r
  .gloss > a b { display: block; margin-bottom: 2px; font: 800 13.5px Orbitron; color: #fff; }\r
  .gloss > a small { display: block; margin-top: 5px; font: 600 12px 'Titillium Web'; color: rgb(0 186 255 / 80%); }\r
  .gl-none { grid-column: 1 / -1; color: var(--faint); }\r
  mark { background: rgb(242 195 90 / 35%); color: #fff; border-radius: 3px; }\r
\r
  @media (max-width: 900px) {\r
    .coins { grid-template-columns: 1fr; gap: 10px; } .coins > i { display: none; }\r
    .coinrow { grid-template-columns: 1fr; gap: 6px; }\r
    .wrap { grid-template-columns: 1fr; }\r
    .toc { position: static; max-height: none; }\r
    .nfts { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; } .nft small { display: none; } .nft b { font-size: 11px; }\r
    .tavtop { grid-template-columns: 1fr; } .tavrec { border-right: 0; border-bottom: 1px solid var(--line); } .tslots { grid-template-columns: 1fr; } .tslot.empty { min-height: 44px; }\r
    .lane { grid-template-columns: 1fr; gap: 4px; } .lane .who br { display: none; } .lane .who small { margin-left: 6px; }\r
    .bvcards .gc { width: 52px; } .bvcards { gap: 6px; }\r
    .dgfig { grid-template-columns: repeat(3, minmax(0, 1fr)); } .dgchart { grid-column: 1 / -1; } .dgtile b { font-size: 20px; } .dgtile span { display: none; }\r
    .dstep { flex-wrap: wrap; } .dstep__tally { white-space: normal; }\r
    .dgrow, .arow { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r
    .ld-ranks { grid-template-columns: 64px repeat(5, minmax(0, 1fr)); padding: 14px; gap: 6px; } .ld-ranks figure img { width: 44px; height: 44px; } .ld-keys { grid-template-columns: 1fr; } .ld-keys > div + div { border-left: 0; border-top: 1px solid rgb(255 255 255 / 6%); } .ld-cost { grid-template-columns: 1fr 1fr; }\r
    .kf-states { grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 16px 14px 4px; } .kf-what { margin: 6px 14px 16px; } .kf-pay, .kf-lvl { grid-template-columns: 1fr; justify-items: center; } .kf-pay > div:last-child, .kf-lvl .rw-boost { width: 100%; }\r
    .ac-tabs, .as-safe { grid-template-columns: 1fr 1fr; } .as-grid, .as-two, .cpu { grid-template-columns: 1fr; } .as-safe > div + div { border-left: 0; padding-left: 0; }\r
    .tgrid, .prz { grid-template-columns: 1fr; } .tw { flex-wrap: wrap; } .tw button { flex: 1 1 30% !important; } .brk { grid-template-columns: 1fr 1fr; row-gap: 14px; } .brk .col:nth-child(3) { border-left: 0; }\r
    .lp { padding: 22px 14px 16px; } .lp-perks, .lp-plans { grid-template-columns: 1fr; } .gp, .sh-more { grid-template-columns: 1fr 1fr; } .tv td, .tv th { padding-left: 8px; padding-right: 8px; }\r
    .mk-auc, .mk-sell { grid-template-columns: 1fr; justify-items: center; } .mk-auc > div:last-child, .mk-sell > * { width: 100%; } .mk-stats { grid-template-columns: 1fr 1fr; } .mk-act { padding: 12px 14px 16px; }\r
    .as5 { grid-template-columns: 1fr; padding: 18px 14px; } .as5-pips span { width: 36px; height: 36px; } .as5-pips span.five { width: 44px; height: 44px; }\r
    .as-top { grid-template-columns: 1fr; justify-items: center; padding: 16px 14px; } .as-socks { grid-template-columns: 1fr; width: 100%; } .as-roster { grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 14px; } .as-offers { grid-template-columns: 1fr; padding: 0 14px 16px; } .as-act { padding: 12px 14px 16px; }\r
    .cd-calc { grid-template-columns: 1fr; } .cd-calc .rw-boost { grid-template-columns: 1fr 60px; } .cd-calc .rw-boost span { grid-column: 1 / -1; } .cd-row { padding: 12px 14px; grid-template-columns: 34px 1fr; } .cd-row .st { grid-column: 2; justify-items: start; text-align: left; }\r
    .fm-calc { grid-template-columns: 1fr; } .rw-tools { grid-template-columns: 1fr 1fr; } .rw-steps { grid-template-columns: 1fr 1fr; } .rw-row { grid-template-columns: 1fr auto; } .rw-row .bar { grid-column: 1 / -1; } .rw-row .out { grid-column: 1 / -1; text-align: left; } .rw-pool, .rw-mine, .rw-calc { padding-left: 14px; padding-right: 14px; }\r
    .cdx, .diff, .candle, .lvl, .dmg { grid-template-columns: 1fr; }\r
    .cxwhat { position: static; } .cxname { font-size: 20px; } .cxhead .gc { width: 72px; } .cxscore { width: 54px; height: 62px; } .cxscore b { font-size: 18px; }\r
    .cxstat { grid-template-columns: 86px 1fr auto 14px; gap: 7px; } .cxup { flex-wrap: wrap; }\r
    .qscopes { grid-template-columns: 1fr; }\r
    .bracket { grid-template-columns: 1fr 1fr; }\r
    .altar { grid-template-columns: 1fr; }\r
    .gmapwrap { overflow-x: auto; border-radius: 16px; overscroll-behavior-x: contain; }\r
    .gmap { width: 700px; }\r
    .gmaphint { display: block !important; }\r
    .flow { grid-template-columns: 1fr; } .flow div { max-width: none; } .flow span { transform: rotate(90deg); justify-self: center; }\r
    .pool b { font-size: 18px; }\r
    .tmslots { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; padding: 10px 12px 14px; } .tmslot { font-size: 0; } .tmslot.nft { grid-column: 1 / -1; justify-content: center; } .tmslot.nft img { max-width: 48px; }\r
    .tmgrid { grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 12px; gap: 10px; } .tmbar .mini { display: none; }\r
    section.ch { padding: 20px 16px; }\r
  }\r
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }\r
\r
  /* ---------- phone ---------- */\r
  a.btn { display: inline-flex; align-items: center; justify-content: center; text-decoration: none; }\r
  .mnav, .toc-head { display: none; }\r
  .fm-grid .abbr { display: none; }\r
  .rw-mine th + th, .rw-mine td + td { padding-left: 14px; }\r
  @media (max-width: 900px) {\r
    body { font-size: 15px; }\r
    .wrap { padding: 0 14px 90px; gap: 0; }\r
    section.ch { padding: 20px 16px 22px; scroll-margin-top: calc(var(--topbar-h, 0px) + 74px); }\r
    .chhead h2 { font-size: 20px; }\r
    .lead { font-size: 15.5px; }\r
    .part { margin: 36px 0 4px; }\r
    /* the chapter bar: where you are, a step either way, and every chapter one tap away */\r
    .mnav { position: sticky; top: var(--topbar-h, 0px); z-index: 40; display: grid; grid-template-columns: 44px minmax(0, 1fr) 40px 40px; gap: 6px; align-items: center; margin: 0 -14px; padding: 8px 14px; background: rgb(5 7 15 / 94%); backdrop-filter: blur(10px); box-shadow: 0 1px 0 var(--line); }\r
    .mnav button { display: grid; place-items: center; height: 40px; padding: 0; border: 0; border-radius: 10px; background: rgb(255 255 255 / 6%); box-shadow: inset 0 0 0 1px var(--line2); color: #fff; cursor: pointer; }\r
    .mnav button:disabled { opacity: 0.35; }\r
    .mnav svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }\r
    .mnav-t { display: grid; min-width: 0; line-height: 1.2; }\r
    .mnav-t small { font: 700 10px Orbitron; letter-spacing: 0.18em; color: var(--gold); text-transform: uppercase; }\r
    .mnav-t b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 800 14px Orbitron; color: #fff; }\r
    .toc { display: none; position: fixed; z-index: 60; top: var(--topbar-h, 0px); left: 0; right: 0; bottom: 0; width: auto; height: auto; align-self: stretch; justify-self: stretch; max-height: none; margin: 0; padding: 14px 16px 110px; overflow: auto; border-radius: 0; background: var(--panel); }\r
    .toc.open { display: block; animation: pop .2s ease both; }\r
    .toc-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }\r
    .toc-head b { font: 900 16px Orbitron; text-transform: uppercase; color: #fff; }\r
    .toc-head button { width: 40px; height: 40px; border: 0; border-radius: 10px; background: rgb(255 255 255 / 6%); color: #fff; font-size: 16px; cursor: pointer; }\r
    .toc a { padding: 10px 8px; font-size: 15px; }\r
    /* the hero's five steps: one row of five */\r
    .hero { padding: 44px 14px 30px; }\r
    .hero h1 { font-size: 26px; }\r
    .loop { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; margin-top: 22px; }\r
    .loop .arrow { display: none; }\r
    .loop button { width: auto; padding: 10px 2px 8px; gap: 3px; }\r
    .loop button img { width: 26px; height: 26px; }\r
    .loop button .ics img { width: 18px; height: 22px; }\r
    .loop button b { font-size: 9.5px; letter-spacing: 0; }\r
    .loop button small { display: none; }\r
    .hero .loopnote { margin-top: 16px; font-size: 14px; }\r
    /* the codex */\r
    .cxhead { grid-template-columns: 64px minmax(0, 1fr) auto; gap: 10px; }\r
    .cxhead .gc { width: 64px; }\r
    .cxname { font-size: 15px; overflow-wrap: anywhere; }\r
    .cxscore { width: 46px; height: 52px; } .cxscore b { font-size: 16px; } .cxscore small { font-size: 7px; }\r
    .cxstat { grid-template-columns: 84px minmax(0, 1fr) auto 14px; gap: 6px; }\r
    .cxstat small { font-size: 9.5px; letter-spacing: 0; gap: 5px; }\r
    .cxstat b { font-size: 12.5px; }\r
    .cxres { gap: 3px; } .cxres .hex { width: 28px; height: 32px; } .cxres .hex span { width: 24px; height: 28px; } .cxres b { font-size: 10.5px; }\r
    /* the tournament's team score */\r
    .tscore .five { gap: 5px; }\r
    .tscore .asc { gap: 1px; } .tscore .asc button { width: 18px; height: 18px; font-size: 11px; } .tscore .asc span { min-width: 16px; font-size: 9.5px; }\r
    /* the farm's weights */\r
    .fm-grid { border-spacing: 3px; }\r
    .fm-grid .full { display: none; } .fm-grid .abbr { display: inline; }\r
    .fm-grid th { font-size: 9px; letter-spacing: 0; }\r
    .fm-grid th:first-child, .fm-grid td.r { width: 64px; font-size: 11.5px; }\r
    .fm-grid td button { min-height: 30px; padding: 0; font-size: 9.5px; }\r
    /* my lands: the boost ranks without their side labels */\r
    .ld-ranks { grid-template-columns: repeat(5, minmax(0, 1fr)); padding: 14px 12px; gap: 6px 4px; }\r
    .ld-ranks > span { display: none; }\r
    .ld-ranks .ld-lvl { font-size: 9.5px; }\r
    .ld-ranks figure img { width: 46px; height: 46px; }\r
    /* rewards: the Legend strip stacks, its button full width */\r
    .rw-leg { grid-template-columns: auto minmax(0, 1fr); padding: 20px 14px 14px; }\r
    .rw-leg .btn { grid-column: 1 / -1; }\r
    .rw-leg b { font-size: 15px; }\r
    .rw-mine th { font-size: 10px; letter-spacing: 0.08em; }\r
    .sh-more { grid-template-columns: 1fr; }\r
    .lp-foot .btn { width: 100%; margin-left: 0; }\r
  }\r
\r
  /* in the game: no backdrop of its own, the hero a rounded panel, the contents under the game's top bar */\r
  /* in the game the chapters run from the very top, beside the header */\r
  .gx.ingame { display: grid; grid-template-columns: 250px minmax(0, 1fr); column-gap: 40px; padding-bottom: 80px; }\r
  .gx.ingame .wrap { display: contents; }\r
  .gx.ingame .toc { grid-column: 1; grid-row: 1 / span 2; }\r
  .gx.ingame .hero { grid-column: 2; grid-row: 1; }\r
  .gx.ingame .hero { padding: 54px 24px 46px; } .gx.ingame .hero h1 { font-size: clamp(26px, 2.6vw, 40px); }\r
  .gx.ingame main { grid-column: 2; grid-row: 2; }\r
  @media (max-width: 900px) { .gx.ingame { display: block; } .gx.ingame .wrap { display: grid; padding: 20px 0 60px; } .gx.ingame :is(.toc, .hero, main) { grid-column: auto; grid-row: auto; } }\r
  .gx.ingame .hero { border-radius: 18px; }\r
  @media (min-width: 901px) { .toc { top: calc(var(--topbar-h, 0px) + 16px); max-height: calc(100vh - 32px - var(--topbar-h, 0px)); } }\r
`,Ge=`<div class="gx">\r
<header class="hero">\r
  <div class="kick">Trainer's guide</div>\r
  <h1>A quick guide to <em>Alien Legends</em></h1>\r
  <div class="loop" id="loop"></div>\r
  <p class="loopnote" id="loopnote"></p>\r
</header>\r
\r
<div class="wrap">\r
  <nav class="toc" id="toc">\r
    <div class="toc-head"><b>Chapters</b><button id="tocclose" aria-label="Close the chapters">✕</button></div>\r
    <div class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="q" type="search" placeholder="Search the guide…" aria-label="Search the guide"></div>\r
  </nav>\r
\r
  <main id="main">\r
    <div class="mnav" id="mnav"><button class="mnav-all" id="mnavopen" aria-label="All chapters"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><span class="mnav-t"><small id="mnavpart"></small><b id="mnavtitle"></b></span><button class="mnav-step" id="mnavprev" aria-label="Previous chapter"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="mnav-step" id="mnavnext" aria-label="Next chapter"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>\r
\r
    <!-- ======================= START ======================= -->\r
    <div class="part">Start</div>\r
\r
    <section class="ch" id="trainer" data-icon="menu/account.svg">\r
      <div class="chhead"><h2>Become a <em>trainer</em></h2></div>\r
      <p class="lead">You're a <b>trainer</b>: you recruit alien fighters, send them into fights, and turn wins into <b>TLM</b> and <b>Shards</b>. Getting started takes four steps.</p>\r
      <div class="starts">\r
        <div><i>1</i><img src="%A%/icons/wax-coin.webp" alt=""><b>Connect your wallet</b><span>Log in with your WAX wallet.</span></div>\r
        <div><i>2</i><img src="%A%/icons/menu/account.svg" alt=""><b>Pick a trainer name</b><span>Register once and choose the name other players see.</span></div>\r
        <div><i>3</i><img src="%A%/icons/menu/rewards.svg" alt=""><b>Equip your tools</b><span>In Rewards, equip up to 3 Alien Worlds tools. Without them, wins earn almost nothing.</span></div>\r
        <div><i>4</i><img src="%A%/icons/menu/briefing.svg" alt=""><b>Follow the Briefing</b><span>It shows your next step, starting with recruiting five fighters.</span></div>\r
      </div>\r
    </section>\r
\r
    <section class="ch" id="energy" data-icon="energy.svg">\r
      <div class="chhead"><h2><em>Currencies</em></h2></div>\r
      <p class="lead">Three currencies to play with, three you earn. <b>Energy</b> matters most: almost every action costs some, and it never refills by itself.</p>\r
      <div class="coins" id="coins" role="tablist"></div>\r
      <p class="coinhint" id="coinhint">Tap a currency to see where it comes from and what it's for.</p>\r
      <div class="coinx" id="coinx"><div><div class="coinbox" id="coinbox"></div></div></div>\r
    </section>\r
\r
    <section class="ch" id="map" data-icon="menu/world.svg">\r
      <div class="chhead"><h2>The <em>map</em></h2></div>\r
      <p class="lead">Your fighters live on a map of <b>six planets</b>. Travel to a building to use it: the farther you go, the more <b>energy</b> it costs. Try it: tap a building.</p>\r
      <div class="gtabs" id="gtabs"></div>\r
      <div class="gmapwrap"><div class="gmap" id="gmap"></div></div>\r
      <p class="gmaphint">Swipe the map to see the rest.</p>\r
      <div class="gkeys">\r
        <div class="hotkey"><img src="%A%/markers/buildings/arena.svg" alt=""><span><b>Glowing = best rewards</b>The arenas and dungeons with the highest boost light up.</span></div>\r
        <div><img src="%A%/markers/buildings/dungeon.svg" alt=""><span><b>The number is the boost</b>Higher boost, more Reward Power for a win there.</span></div>\r
        <div><img src="%A%/markers/buildings/portal-veles.svg" alt=""><span><b>Portals</b>Step on one to warp to the planet it leads to.</span></div>\r
        <div><img src="%A%/icons/weather.png" alt=""><span><b>Weather</b>A land's weather can change fighters' stats in a fight there.</span></div>\r
      </div>\r
    </section>\r
\r
    <!-- ======================= FIGHTERS ======================= -->\r
    <div class="part">Fighters</div>\r
\r
    <section class="ch" id="recruit" data-icon="/markers/buildings/tavern.svg">\r
      <div class="chhead"><h2>Recruit <em>fighters</em></h2></div>\r
      <p class="lead">You have your own list of taverns on the map. Travel to one, <b>reveal</b> its recruit (energy), and <b>hire</b> it. Revealing uses that tavern up, and a new one joins your list.</p>\r
      <div class="card tav">\r
        <div class="tavtop">\r
          <div class="tavrec"><b>A recruit is waiting</b><span class="gc big" data-f="lunatic_khaured,fire,1" data-name="Lunatic"></span><small>Khaured · Fire · Level 1</small><span class="ex">example</span></div>\r
          <div class="tavdeal">\r
            <div class="tavcap"><b>The deal</b><span>show up to 3 NFTs · they are not spent</span></div>\r
            <div class="price"><s id="tprev" class="hide">100</s><strong id="tcost"><img src="%A%/icons/energy.svg" alt="">100</strong><small>energy to hire</small></div>\r
            <div class="tmeter"><i id="tpay"></i><u id="tcut"></u></div>\r
            <div class="tslots" id="tslots"></div>\r
            <div class="tavcap"><b>The tavern wants</b><span>each objective is met once</span></div>\r
            <div class="wants" id="wants"></div>\r
            <div class="tacts"><button class="btn" id="tbest">Best pick</button><button class="btn gold" id="thire">Hire</button></div>\r
          </div>\r
        </div>\r
        <div class="twallet">\r
          <div class="tavcap"><b>Your NFTs</b><span>tap a card to put it on the table, tap again to take it back</span></div>\r
          <div class="nfts" id="nfts"></div>\r
          <div class="explain" id="hirenote"></div>\r
        </div>\r
      </div>\r
      <ul class="pts">\r
        <li><b>Objectives</b> are met by showing Alien Worlds NFTs from your own wallet (by rarity, shine, element, race…). Each objective counts once, up to <b>3 cards</b> per hire, and the cards are <b>not spent</b>.</li>\r
        <li>You must be <b>standing on the tavern</b> to hire. Revealing at another tavern first replaces a recruit you haven't hired.</li>\r
        <li>With a <b>Legend Pass</b>, the recruit is revealed for free when you arrive at one of your taverns.</li>\r
      </ul>\r
    </section>\r
\r
    <section class="ch" id="fighter" data-icon="stats/damage.svg">\r
      <div class="chhead"><h2>Understanding <em>fighters</em></h2></div>\r
      <p class="lead">Every fighter has a <b>codex</b> page: open one from My Fighters, the Market or a fight. Here's one, tap anything on it to see what it means.</p>\r
      <div class="cdx">\r
        <div class="codex"><div id="codex"></div></div>\r
        <div class="cxwhat" id="cxwhat"></div>\r
      </div>\r
    </section>\r
\r
    <section class="ch" id="squad" data-icon="/guide/team.svg">\r
      <div class="chhead"><h2>Building your <em>team</em></h2></div>\r
      <p class="lead">Every fight takes <b>exactly five</b> fighters plus a sixth: the <b>NFT fighter</b>, built from one Alien Worlds <b>crew</b> card and one <b>weapon</b> card. Tap fighters to put them in your team; rest the pointer on one to read it first.</p>\r
      <div class="card tm">\r
        <div class="tmhead"><b>Your team</b><span id="tmcount">0/5</span></div>\r
        <div class="tmslots" id="tmslots"></div>\r
        <div class="tmnote" id="tmnote"></div>\r
        <div class="tmgrid" id="tmgrid"></div>\r
        <div class="tmbar"><span class="mini" id="tmmini"></span><small id="tmbar">Your team · 0/5</small><button class="btn gold" id="tmgo" disabled>Start Fight</button></div>\r
      </div>\r
      <ul class="pts">\r
        <li>The <b>crew</b> card sets the NFT fighter's class, race and targeting; the <b>weapon</b> sets its element. Their stats and abilities add up.</li>\r
        <li>Order only matters on a tie: among equals, the fighter placed earlier acts first.</li>\r
        <li>A fighter can't join while it's <b>busy</b> (on the Market, defending an arena, in a tournament) or while its <b>payday is overdue</b>.</li>\r
      </ul>\r
    </section>\r
\r
    <section class="ch" id="fight" data-icon="swords.svg">\r
      <div class="chhead"><h2>How a <em>fight plays</em></h2></div>\r
      <p class="lead">Fights are <b>automatic</b> and settled on the chain; the battle screen is a replay. Whoever has the <b>lowest wind-up</b> acts next; after striking, its wind-up grows by its <b>cooldown</b>. Step through it:</p>\r
      <div class="card sim">\r
        <div class="cap">The battle <span class="ex">example</span></div>\r
        <div class="bvw"><div class="bv" id="bv"></div><div class="bvcards" id="bvcards"></div></div>\r
        <div class="cap" style="margin:6px 0 0">Who acts when: the same fight as a timeline</div>\r
        <div class="lanes" id="lanes"></div>\r
        <div class="simctl"><button class="btn cyan" id="simstep">Next blow</button><button class="btn" id="simplay">Play</button><button class="btn" id="simreset">Reset</button></div>\r
        <div class="simlog" id="simlog">Lower is better: a fighter with a low wind-up opens the fight, one with a low cooldown strikes often.</div>\r
      </div>\r
      <div class="card">\r
        <div class="cap">Element vs resistance</div>\r
        <div class="dmg">\r
          <div>\r
            <div class="slider"><label>Target's resistance to the blow's element <b id="resv">40%</b></label><input type="range" id="res" min="0" max="100" value="40"></div>\r
            <div class="dmgbar"><i class="hit" id="hit"></i><i class="blk" id="blk"></i><span><b id="dealt">60 dealt</b><b id="blocked">40 blocked</b></span></div>\r
          </div>\r
          <div style="text-align:center"><div class="big" id="dealtbig">60</div><small style="color:var(--faint)">of a 100 blow lands</small></div>\r
        </div>\r
        <div class="explain" id="resnote">Every blow comes in the attacker's element, and the target's resistance to that element cuts it. There's no element chart: resistances decide.</div>\r
      </div>\r
      <ul class="pts">\r
        <li>Each fighter picks targets by its own <b>targeting rule</b> (for example Highest Taunt or Lowest Health). <b>Taunt</b> draws enemy blows and drops each time the fighter is hit.</li>\r
        <li>On a tie in dungeons and arenas, <b>your side acts first</b>. The last team standing wins; a fight still going after 1,000 blows is a draw.</li>\r
        <li>Health and damage grow with <b>level</b> and fade with <b>age</b>. The land's <b>weather</b> can change stats for both teams.</li>\r
      </ul>\r
    </section>\r
\r
    <!-- ======================= PLAY ======================= -->\r
    <div class="part">Play</div>\r
\r
    <section class="ch" id="dungeons" data-icon="/markers/buildings/dungeon.svg">\r
      <div class="chhead"><h2><em>Dungeons</em></h2></div>\r
      <p class="lead">Pick a <b>difficulty</b>. Each dungeon can be <b>won once a day</b> (resets 00:00 UTC). A win gives XP and Reward Power; a loss gives nothing, and the energy is still spent.</p>\r
      <div class="card dg">\r
        <div class="dghead">\r
          <div class="dgname">Dungeon</div>\r
          <div class="dstep" id="dstep"></div>\r
        </div>\r
        <div class="dgfig">\r
          <div class="dgtile e"><small>Enemy strength</small><b id="dgE">×0.97</b><span>of their full health and damage</span></div>\r
          <div class="dgtile r"><small>Rewards</small><b id="dgR">×1.23</b><span>Reward Power for a win</span></div>\r
          <div class="dgtile x"><small>XP</small><b id="dgX">126</b><span>for a win <span class="today">today</span></span></div>\r
          <div class="dgchart"><svg id="dgchart" viewBox="0 0 300 92" preserveAspectRatio="none"></svg><p>Enemies grow <b>×1.15</b> a level, rewards only <em>×1.07</em>: climb as far as your team still wins.</p></div>\r
        </div>\r
        <div class="dgteam">\r
          <h5>The dungeon <span id="dgsub">fields five fighters at level 3</span></h5>\r
          <div class="dgrow" id="dgrow"></div>\r
        </div>\r
      </div>\r
      <div class="tip">Start with low difficulties: XP only comes from wins (and draws), and a loss still costs energy. From difficulty 5 a dungeon fields its own NFT fighter too.</div>\r
    </section>\r
\r
    <section class="ch" id="arenas" data-icon="/markers/buildings/arena.svg">\r
      <div class="chhead"><h2><em>Arenas</em></h2></div>\r
      <p class="lead">Challenge the defenders other trainers left. You can't challenge an arena that holds any of your fighters. Win, and one of your five (picked at random) and your NFT fighter join its defence.</p>\r
      <div class="card ar">\r
        <div class="arhead">\r
          <div class="arname">Arena</div>\r
          <div class="arwins">Wins since yours joined <i id="arpips"></i><b id="arcount">0/5</b></div>\r
        </div>\r
        <div class="arteam">\r
          <h5>Defenders <span>the last five winners' fighters, and the latest winner's NFT fighter <span class="ex">example</span></span></h5>\r
          <div class="arow" id="arenaq"></div>\r
        </div>\r
        <div class="arctl"><button class="btn cyan" id="arenawin">Another trainer wins</button><button class="btn" id="arenareset">Reset</button><div class="simlog" id="arenalog"></div></div>\r
      </div>\r
    </section>\r
\r
    <section class="ch" id="quests" data-icon="menu/quests.svg">\r
      <div class="chhead"><h2><em>Quests</em></h2></div>\r
      <p class="lead">Three <b>daily</b>, three <b>weekly</b> and three <b>monthly</b> quests. Finish one, claim it, and its <b>TLM</b> or <b>Shards</b> go straight to your wallet.</p>\r
      <div class="qscopes" id="qscopes"></div>\r
      <ul class="pts">\r
        <li>A claimed quest is replaced by a new one straight away.</li>\r
        <li>Don't like a quest? <b>Re-roll</b> it for credits.</li>\r
        <li>Each quest has its own deadline: it stays open until the end of the <b>next</b> day, week or month. If it runs out unfinished, it's gone.</li>\r
        <li>Without a Legend Pass, quest rewards are reduced.</li>\r
      </ul>\r
    </section>\r
\r
    <section class="ch" id="tournament" data-icon="menu/tournament.svg">\r
      <div class="chhead"><h2>The <em>tournament</em></h2></div>\r
      <p class="lead">Once a week, trainers' best teams meet in a <b>knockout</b>. Enter once; the fights then play out by themselves while you watch.</p>\r
      <div class="card">\r
        <div class="cap">A tournament week <span class="today">today</span></div>\r
        <div class="tw" id="tw"></div>\r
        <div class="twnote" id="twnote"></div>\r
      </div>\r
\r
      <div class="tgrid">\r
        <div class="card">\r
          <div class="cap">To enter</div>\r
          <div class="need">\r
            <div><i>1</i><span><b>Five fighters at level 10</b><small>Not busy anywhere else.</small><span class="five" id="tfive"></span></span></div>\r
            <div><i>2</i><span><b>A crew card and a weapon card</b><small>In your wallet: they make your NFT fighter.</small><span class="pair"><img src="%A%/cards/141566.webp" alt=""><img src="%A%/cards/19582.webp" alt=""></span></span></div>\r
            <div><i>3</i><span><b>100 energy</b> <span class="today">today</span><small>Paid when you sign up.</small></span></div>\r
          </div>\r
          <div class="warn">Entered fighters are <b>busy</b> until you're out, and an entry <b>can't be withdrawn</b>.</div>\r
        </div>\r
        <div class="card">\r
          <div class="cap">Your team score decides your seed</div>\r
          <div class="tscore" id="tscore"></div>\r
        </div>\r
      </div>\r
\r
      <div class="card">\r
        <div class="cap">How the knockout runs <span class="ex">example</span></div>\r
        <div class="brk" id="brk"></div>\r
        <div class="brkrule">\r
          <span><i style="background:rgb(242 195 90 / 45%)"></i>Free pass: a top seed skips the opening round, and it counts as a win</span>\r
          <span><i style="background:rgb(25 211 197 / 50%)"></i>Winner, on to the next round</span>\r
          <span>Every round, the strongest left meets the weakest left</span>\r
        </div>\r
      </div>\r
\r
      <div class="prz">\r
        <div class="card">\r
          <div class="cap"><img src="%A%/icons/wax-coin.webp" alt="" style="width:18px">WAX: the top 16 share the pot</div>\r
          <div class="wax" id="wax"></div>\r
          <div class="cap" style="margin:20px 0 0"><img src="%A%/icons/tlm.svg" alt="" style="width:18px">TLM: shared by points</div>\r
          <div class="tlm" id="tlmpts"></div>\r
        </div>\r
        <div class="card">\r
          <div class="cap"><img src="%A%/icons/trophy-gold.svg" alt="" style="width:18px">Hall of Fame</div>\r
          <div class="podium" id="podium"></div>\r
          <p style="margin:14px 0 0;font-size:13.5px;color:var(--dim)">The champion, the runner-up and the two beaten semi-finalists, who <b>share third</b>, are written into the Hall of Fame on the chain, for good.</p>\r
        </div>\r
      </div>\r
      <ul class="pts">\r
        <li>Prizes arrive in <b>Rewards</b>: claim them there.</li>\r
        <li>Without a Legend Pass, both prizes are <b>a tenth</b>.</li>\r
        <li>With fewer than two trainers signed up, the tournament is called off.</li>\r
      </ul>\r
    </section>\r
\r
    <section class="ch" id="leaderboards" data-icon="menu/leaderboard.svg">\r
      <div class="chhead"><h2><em>Leaderboards</em></h2></div>\r
      <div class="grid2">\r
        <div class="tile"><h4><img src="%A%/markers/buildings/dungeon.svg" alt="">Dungeons</h4><p>A rating built by winning dungeons that fades a little each day. The top places can <b>claim a reward once a day</b> (UTC), paid in TLM and Shards; higher places get more.</p></div>\r
        <div class="tile"><h4><img src="%A%/markers/buildings/arena.svg" alt="">Arena</h4><p>Runs in <b>seasons</b>. You earn points while your fighters hold arenas, more for higher-rated arenas and for holding several. When a season ends the top places share its pot, credited to Rewards, and the board starts over.</p></div>\r
      </div>\r
      <div class="tip">Your profile also ranks every lifetime stat against other trainers, just for bragging rights.</div>\r
    </section>\r
\r
    <!-- ======================= EARN ======================= -->\r
    <div class="part">Earn</div>\r
\r
    <section class="ch" id="rewards" data-icon="menu/rewards.svg">\r
      <div class="chhead"><h2>Rewards &amp; <em>mining</em></h2></div>\r
      <p class="lead">Win fights to fill your <b>Reward Power</b> bar. Every full bar is one <b>mine</b>, and each mine pays you <b>TLM</b> and <b>Shards</b> from the prize pool, straight to your wallet.</p>\r
\r
      <div class="rw-panel">\r
        <div class="rw-pool">\r
          <div>\r
            <div class="rw-label">Prize pool, past 7 days <span class="live" id="potlive">live</span></div>\r
            <div class="rw-big"><span><img src="%A%/icons/tlm.svg" alt=""><b id="inTlm">835,479</b><em>TLM</em></span><span><img src="%A%/icons/shards.svg" alt=""><b id="inShr">1,848,000</b><em>Shards</em></span></div>\r
          </div>\r
        </div>\r
        <div class="rw-mine">\r
          <table><thead><tr><th>One mine pays right now</th><th>TLM</th><th>Shards</th></tr></thead><tbody id="pools3"></tbody></table>\r
        </div>\r
      </div>\r
\r
      <ol class="rw-steps">\r
        <li><b>Equip tools</b><span>Up to 3 Alien Worlds tools, in Rewards.</span></li>\r
        <li><b>Win fights</b><span>Each win fills your bar with Reward Power.</span></li>\r
        <li><b>Reach 100%</b><span>A full bar is one mine. Extra power carries over.</span></li>\r
        <li><b>Mine</b><span>Each mine pays 1% of that pool, to your wallet.</span></li>\r
      </ol>\r
\r
      <div class="rw-panel rw-calc">\r
        <h4>How fast you fill the bar <span class="ex">example</span></h4>\r
        <p>A win is worth your three tools' mining power times the building's boost. Pick a set of Stone tools and a boost:</p>\r
        <div class="rw-tools" id="tools"></div>\r
        <div class="rw-boost"><span>Building boost</span><input type="range" id="bst" min="5" max="100" value="50"><b id="bstv">×5.0</b></div>\r
        <div class="rw-res" id="vsrow"></div>\r
        <p class="rw-pays" id="rwpays"></p>\r
        <div class="rw-leg"><img src="%A%/icons/account-legend.svg" alt=""><div><b>10× the Reward Power</b><span>Every win counts ten times as much, so you mine ten times as often. It also brings full quest and tournament prizes, free recruit reveals and a bigger daily flask.</span></div><a class="btn gold" href="#shop" data-shop="account">Get it in the Shop</a></div>\r
      </div>\r
\r
      <ul class="rw-notes">\r
        <li>These are <b>arena</b> wins. A <b>dungeon</b> win starts lower and grows 7% with every difficulty level: around difficulty 10 it's worth about the same, and more above that.</li>\r
        <li><b>Arena Domination</b> fills from holding arenas: the longer your fighters defend, the more you earn.</li>\r
        <li>The pools are shared and refill every minute. Prizes from tournaments, leaderboards and your lands also collect in Rewards to claim.</li>\r
      </ul>\r
    </section>\r
\r
    <section class="ch" id="farming" data-icon="menu/farming.svg">\r
      <div class="chhead"><h2><em>Farming</em></h2></div>\r
      <p class="lead">Put the Alien Worlds cards you're not using to work. Stake <b>tools</b>, <b>crew</b> and <b>weapons</b> in the farm, and claim <b>credits</b> from its three pools.</p>\r
\r
      <div class="rw-panel">\r
        <div class="rw-mine" style="border-top:0">\r
          <table><thead><tr><th>Farming pools right now <span class="live" style="margin-left:6px;font:700 10px Orbitron;color:var(--faint)">● live</span></th><th>Credits</th></tr></thead><tbody id="fmpools"></tbody></table>\r
          <p class="rw-pays" style="margin-top:12px"><b>15% of every credit</b> anyone spends in the game flows into these pools, on top of a daily top-up.</p>\r
        </div>\r
      </div>\r
\r
      <ol class="rw-steps">\r
        <li><b>Stake cards</b><span>Send tools, crew or weapons to the farm: 1 gem per card.</span></li>\r
        <li><b>Let it grow</b><span>Every day, your cards' weight adds to your share of each pool.</span></li>\r
        <li><b>Claim</b><span>One claim pays credits from all three pools at once.</span></li>\r
        <li><b>Unstake any time</b><span>Your cards come back to your wallet, no fee.</span></li>\r
      </ol>\r
\r
      <div class="rw-panel rw-calc">\r
        <h4>What a claim pays <span class="ex">example</span></h4>\r
        <p>Rarity and shine decide a card's weight. Tap your card, then set how many and how long since your last claim:</p>\r
        <div class="fm-calc">\r
          <table class="fm-grid" id="fmgrid"></table>\r
          <div class="fm-ctl">\r
            <div class="seg" id="fmpool"><button data-p="crew" class="on">Crew</button><button data-p="tool">Tools</button><button data-p="arms">Weapons</button></div>\r
            <div class="rw-boost"><span>Cards</span><input type="range" id="fmn" min="1" max="30" value="5"><b id="fmnv">5</b></div>\r
            <div class="rw-boost"><span>Days since claim</span><input type="range" id="fmd" min="1" max="60" value="7"><b id="fmdv">7</b></div>\r
            <div class="fm-out" id="fmout"></div>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <ul class="rw-notes">\r
        <li>Your share grows with weight × days, up to <b>1% of a pool per claim</b>. Once you reach it, waiting longer adds nothing: claim and start again.</li>\r
        <li>Staking or unstaking claims what you've earned first, then starts your clock again.</li>\r
        <li><b>Abundant</b> cards can't be staked. The pools are shared, so a claim takes from the same balance everyone draws on.</li>\r
      </ul>\r
    </section>\r
\r
    <section class="ch" id="candle" data-icon="menu/candle.svg">\r
      <div class="chhead"><h2><em>Candle</em></h2></div>\r
      <p class="lead">The Candle runs <b>missions</b>, each with a fixed prize in <b>WAX</b>, <b>TLM</b> or <b>Shards</b>. Put gems into a mission, and when it ends the prize is split by how many gems each trainer put in.</p>\r
\r
      <div class="rw-panel">\r
        <div class="rw-mine" style="border-top:0;padding-bottom:6px"><div class="rw-label">Missions <span class="ex">example</span></div></div>\r
        <div class="cd-list" id="cdlist"></div>\r
      </div>\r
\r
      <ol class="rw-steps">\r
        <li><b>Meet the requirement</b><span>Each mission asks for a lifetime stat, like distance travelled.</span></li>\r
        <li><b>Put gems in</b><span>As many as you like while it runs. Gems you put in are spent.</span></li>\r
        <li><b>Wait for it to end</b><span>A mission runs for one day.</span></li>\r
        <li><b>Collect</b><span>Shards arrive by themselves. WAX and TLM: claim them in the Candle.</span></li>\r
      </ol>\r
\r
      <div class="rw-panel rw-calc">\r
        <h4>Your share <span class="ex">example</span></h4>\r
        <p>The prize never grows: every gem anyone adds makes each gem worth a little less.</p>\r
        <div class="cd-calc">\r
          <div>\r
            <div class="rw-boost"><span>Your gems</span><input type="range" id="cy" min="10" max="5000" step="10" value="500"><b id="cyv">500</b></div>\r
            <div class="rw-boost"><span>Everyone else's gems</span><input type="range" id="co" min="0" max="30000" step="100" value="12000"><b id="cov">12,000</b></div>\r
            <div class="cd-split"><u id="cdbar"></u></div>\r
            <p class="rw-pays" id="cdnote"></p>\r
          </div>\r
          <div class="cd-out"><small>You get</small><b id="cdshare"></b><span id="cdpct"></span></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <section class="ch" id="lands" data-icon="menu/lands.svg">\r
      <div class="chhead"><h2>My <em>Lands</em></h2></div>\r
      <p class="lead">Own an Alien Worlds <b>land</b>? Build a tavern, dungeon or arena on it. Every win other trainers get there mines <b>TLM</b> and <b>Shards</b> for you too.</p>\r
\r
      <div class="rw-panel">\r
        <div class="rw-mine" style="border-top:0;padding-bottom:0"><div class="rw-label">On the map: the higher the boost, the grander the building</div></div>\r
        <div class="ld-ranks">\r
          <span>Boost</span>\r
          <div class="ld-lvl">up to ×2</div><div class="ld-lvl">up to ×4</div><div class="ld-lvl">up to ×6</div><div class="ld-lvl">up to ×8</div><div class="ld-lvl">over ×8</div>\r
          <span>Dungeon</span>\r
          <figure><img src="%A%/markers/buildings/dungeon-r1.svg" alt=""></figure><figure><img src="%A%/markers/buildings/dungeon-r2.svg" alt=""></figure><figure><img src="%A%/markers/buildings/dungeon-r3.svg" alt=""></figure><figure><img src="%A%/markers/buildings/dungeon-r4.svg" alt=""></figure><figure><img src="%A%/markers/buildings/dungeon-r5.svg" alt=""></figure>\r
          <span>Arena</span>\r
          <figure><img src="%A%/markers/buildings/arena-r1.svg" alt=""></figure><figure><img src="%A%/markers/buildings/arena-r2.svg" alt=""></figure><figure><img src="%A%/markers/buildings/arena-r3.svg" alt=""></figure><figure><img src="%A%/markers/buildings/arena-r4.svg" alt=""></figure><figure><img src="%A%/markers/buildings/arena-r5.svg" alt=""></figure>\r
        </div>\r
        <div class="ld-keys">\r
          <div><img class="hot" src="%A%/markers/buildings/arena-r5.svg" alt=""><span><b>Glowing</b>The arenas and dungeons with the highest boost right now.</span></div>\r
          <div><img src="%A%/markers/buildings/dungeon-r3-muted.svg" alt=""><span><b>Greyed out</b>A dungeon you already won today, or an arena your fighters hold.</span></div>\r
          <div><img src="%A%/markers/buildings/tavern.svg" alt=""><span><b>Taverns</b>Have no boost, so they always look the same.</span></div>\r
        </div>\r
      </div>\r
\r
      <ol class="rw-steps">\r
        <li><b>Own a land</b><span>Any Alien Worlds land NFT in your wallet.</span></li>\r
        <li><b>Build</b><span>One tavern, dungeon or arena, paid in credits.</span></li>\r
        <li><b>Keep it boosted</b><span>Boost draws trainers and raises every reward there.</span></li>\r
        <li><b>Claim</b><span>Shards arrive by themselves; claim the TLM in My Lands.</span></li>\r
      </ol>\r
\r
      <div class="rw-panel rw-calc">\r
        <h4>Building costs</h4>\r
        <p>Every building costs the same; rarer land takes a discount off it. Tap your land's rarity:</p>\r
        <div class="ld-cost" id="ldcost"></div>\r
      </div>\r
\r
      <ul class="rw-notes">\r
        <li><b>Boost</b> runs from ×0 to ×10. A new building starts at <b>×3.5</b>. It fades a little every hour and with every reward mined there; at ×0 the building closes. Top it up with credits: each step up costs a bit more than the last.</li>\r
        <li>You choose how your share is split between <b>TLM and Shards</b>.</li>\r
        <li>Pulling a building down costs <b>1,000 gems</b> and pays out what it was holding.</li>\r
      </ul>\r
    </section>\r
\r
    <!-- ======================= GROW & TRADE ======================= -->\r
    <div class="part">Grow &amp; trade</div>\r
\r
    <section class="ch" id="upkeep" data-icon="credits.svg">\r
      <div class="chhead"><h2>Keep them <em>fighting</em></h2></div>\r
      <p class="lead">Fighters need a little care: pay them, level them up, and watch their age. Their card always shows what each one needs.</p>\r
\r
      <div class="rw-panel">\r
        <div class="rw-mine" style="border-top:0;padding-bottom:0"><div class="rw-label">What a card tells you · tap one</div></div>\r
        <div class="kf-states" id="kfstates"></div>\r
        <div class="kf-what" id="kfwhat"></div>\r
      </div>\r
\r
      <ol class="rw-steps">\r
        <li><b>Pay paydays</b><span>Every 30 days, up to 1,000 credits a fighter.</span></li>\r
        <li><b>Level up</b><span>When the XP strip is full: 999 credits, up to level 10.</span></li>\r
        <li><b>Watch their age</b><span>Strength fades as a fighter gets older.</span></li>\r
        <li><b>Sell back</b><span>Fighters you don't need, for credits.</span></li>\r
      </ol>\r
\r
      <div class="rw-panel rw-calc">\r
        <h4>Payday</h4>\r
        <p>Paid in credits from My Fighters. Drag the dot along the timeline to see what happens as time passes:</p>\r
        <div class="kf-pay">\r
          <div id="kfpaycard"></div>\r
          <div>\r
            <div class="kf-line"><i style="left:0%">Paid</i><i style="left:25%">Payday due</i><i style="left:100%">Deleted</i><input type="range" id="kfd" min="0" max="120" value="12" aria-label="Days since the last payday"></div>\r
            <div class="kf-days"><b id="kfdv">12</b> days since the last payday</div>\r
            <div class="kf-out" id="kfout"></div>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="rw-panel rw-calc">\r
        <h4>Level up</h4>\r
        <p>Wins and draws give XP. When the strip under the name is full, the card lights up green: level up in My Fighters.</p>\r
        <div class="kf-lvl">\r
          <div id="kflvcard"></div>\r
          <div class="rw-boost" style="margin:0"><span>Level</span><input type="range" id="lv" min="1" max="10" value="5"><b id="lvv">5</b></div>\r
          <div class="kf-big"><small>Health &amp; damage</small><b id="lvmul">×2.01</b><small id="lvex">a 100-damage roll hits for 201</small></div>\r
        </div>\r
      </div>\r
\r
      <ul class="rw-notes">\r
        <li>Every win also brings the payday a little closer: about <b>3 hours</b> for a dungeon win, <b>6 hours</b> for an arena win.</li>\r
        <li>Paying early costs less, but only because less time has passed: the next payday is always 30 days later.</li>\r
        <li>A fighter that's <b>busy</b> (on the Market, defending an arena, in a tournament) can't be levelled, sold or picked for a fight until it's free.</li>\r
      </ul>\r
    </section>\r
\r
    <section class="ch" id="ascension" data-icon="menu/ascension.svg">\r
      <div class="chhead"><h2><em>Ascension</em></h2></div>\r
      <p class="lead">Level 10 is the top, but your best fighters can still grow. Give up three fighters of the <b>same class</b> and your fighter gains an upgrade, for good. There's no limit: ascend it again and again.</p>\r
\r
      <div class="rw-panel">\r
        <div class="as-top">\r
          <div class="as-hero" id="ashero"></div>\r
          <div class="as-socks" id="assocks"></div>\r
        </div>\r
        <div class="rw-mine" style="padding-bottom:0"><div class="rw-label">Your Arcanists · tap three to sacrifice <span class="ex">try it</span></div></div>\r
        <div class="as-roster" id="asroster"></div>\r
        <div class="as-act" id="asact"></div>\r
        <div class="as-offers" id="asoffers"></div>\r
      </div>\r
\r
      <div class="as5" id="as5">\r
        <div>\r
          <h4>✦5 opens a <em>hidden ability</em></h4>\r
          <p>Every fighter carries a third ability it can't use yet. It stays <b>locked until its fifth ascension</b>, then fights alongside the other two in every battle, for good. This is the big reason to keep ascending.</p>\r
          <div class="as5-pips" id="as5pips"></div>\r
        </div>\r
        <div class="as5-ab" id="as5ab"></div>\r
      </div>\r
\r
      <ol class="rw-steps">\r
        <li><b>Reach level 10</b><span>Only a fighter at the top level can ascend.</span></li>\r
        <li><b>Pick three sacrifices</b><span>Same class: one same race, one same element, one with the Sacrifice ability.</span></li>\r
        <li><b>Ascend</b><span>999 credits. The three are gone for good.</span></li>\r
        <li><b>Choose an upgrade</b><span>One of three random offers, or re-roll them for 499 credits.</span></li>\r
      </ol>\r
\r
      <ul class="rw-notes">\r
        <li>Upgrades are small but permanent, and they stack: usually a main stat (damage, health, cooldown, wind-up or taunt), sometimes a resistance.</li>\r
        <li>Each ascension adds a <b>✦</b> to the card and <b>10 points</b> to your tournament team score.</li>\r
      </ul>\r
    </section>\r
\r
    <section class="ch" id="market" data-icon="menu/market.svg">\r
      <div class="chhead"><h2><em>Market</em></h2></div>\r
      <p class="lead">Buy and sell fighters with other trainers, for <b>gems</b>. Every sale is a <b>48-hour auction</b>: the highest bid when the clock runs out wins.</p>\r
\r
      <div class="rw-panel">\r
        <div class="rw-mine" style="border-top:0;padding-bottom:0"><div class="rw-label">An auction · bid, get outbid, drag the clock <span class="ex">try it</span></div></div>\r
        <div class="mk-auc">\r
          <div id="mkcard"></div>\r
          <div>\r
            <div class="mk-stats" id="mkstats"></div>\r
            <div class="mk-line" id="mkline"><span class="zone" id="mkzone"></span><span class="end" id="mkend"></span><span class="lbl" style="left:0">Listed</span><input type="range" id="mkt" min="0" max="72" value="20" aria-label="Hours since listing"></div>\r
          </div>\r
        </div>\r
        <div class="mk-act" id="mkact"></div>\r
      </div>\r
\r
      <ol class="rw-steps">\r
        <li><b>List</b><span>An idle, paid-up fighter, from 10 gems. Listing costs 1 gem.</span></li>\r
        <li><b>Bids come in</b><span>Each bid beats the last by at least 10%.</span></li>\r
        <li><b>No sniping</b><span>A bid in the last 12 hours pushes the end to 12 hours later.</span></li>\r
        <li><b>Sold</b><span>The fighter goes to the top bidder; the seller gets the price minus 15%.</span></li>\r
      </ol>\r
\r
      <div class="rw-panel rw-calc">\r
        <h4>Selling: what you get</h4>\r
        <p>Drag to the price your fighter sells for:</p>\r
        <div class="mk-sell">\r
          <div><div class="rw-boost"><span>Sells for</span><input type="range" id="mkp" min="10" max="1000" step="10" value="200"><b id="mkpv">200</b></div><p class="rw-pays" style="margin-top:14px">The 1-gem listing fee is paid when you list, sold or not. The 15% sale fee only comes off when it sells.</p></div>\r
          <div class="mk-bill" id="mkbill"></div>\r
        </div>\r
      </div>\r
\r
      <ul class="rw-notes">\r
        <li>Your bid's gems are held while you're on top, and come straight back the moment someone outbids you. <b>My listings</b> shows the auctions you've been outbid on.</li>\r
        <li>A listing can be withdrawn until the first bid. The 1-gem listing fee isn't returned.</li>\r
        <li>No bids? Tick <b>Keep listed</b> and it stays up as a <b>Buy now</b> at your start price until the fighter's next payday.</li>\r
        <li>List up to 10 fighters at once.</li>\r
      </ul>\r
    </section>\r
\r
    <section class="ch" id="shop" data-icon="menu/shop.svg">\r
      <div class="chhead"><h2>Shop &amp; <em>Legend Pass</em></h2></div>\r
      <p class="lead"><b>Gems</b> unlock everything premium: the Legend Pass, credits, Market bids and Candle missions. Buy them with <b>WAX</b>, then make every win count ten times as much with the <b>Legend Pass</b>.</p>\r
\r
      <div class="lp" id="lp">\r
        <div class="lp-head"><img src="%A%/icons/account-legend.svg" alt=""><div><h3>Play as a Legend</h3><p>Every reward in the game, at full size. Without it you play as a Trial trainer, and most rewards are cut to a tenth.</p></div></div>\r
        <div class="lp-perks">\r
          <div><img src="%A%/icons/menu/rewards.svg" alt=""><div><b><em>10×</em> Reward Power</b><span>Every win mines ten times as much.</span></div></div>\r
          <div><img src="%A%/icons/menu/quests.svg" alt=""><div><b>Full quest rewards</b><span>Trial trainers get a tenth.</span></div></div>\r
          <div><img src="%A%/icons/menu/tournament.svg" alt=""><div><b>Full tournament prizes</b><span>WAX and TLM, not a tenth.</span></div></div>\r
          <div><img src="%A%/icons/energy.svg" alt=""><div><b><em>1,000</em> energy a day</b><span>The Legend flask, instead of 100.</span></div></div>\r
          <div><img src="%A%/markers/buildings/tavern.svg" alt=""><div><b>Free recruit reveals</b><span>When you arrive at your tavern.</span></div></div>\r
          <div><img src="%A%/icons/menu/account.svg" alt=""><div><b>Weekly CPU boost</b><span>So your actions don't fail.</span></div></div>\r
        </div>\r
        <div class="lp-plans" id="lpplans"></div>\r
        <div class="lp-foot"><span id="lpnote"></span><a class="btn gold" href="#shop" data-shop="account">Get it in the Shop</a></div>\r
      </div>\r
\r
      <div class="rw-panel rw-calc">\r
        <h4>Trial or Legend</h4>\r
        <p>The same game, the same fights. What changes is how much you take home:</p>\r
        <table class="tv"><thead><tr><th></th><th>Trial</th><th class="l">Legend Pass</th></tr></thead><tbody>\r
          <tr><td>Reward Power per win</td><td>10%</td><td class="l">100%</td></tr>\r
          <tr><td>Quest rewards</td><td>10%</td><td class="l">100%</td></tr>\r
          <tr><td>Tournament prizes</td><td>10%</td><td class="l">100%</td></tr>\r
          <tr><td>Daily energy flask</td><td>100, only while under 2,000</td><td class="l">1,000</td></tr>\r
          <tr><td>Recruit reveal</td><td>Costs energy</td><td class="l">Free on arrival</td></tr>\r
          <tr><td>Weekly CPU boost</td><td>–</td><td class="l">Included</td></tr>\r
        </tbody></table>\r
      </div>\r
\r
      <div class="rw-panel rw-calc">\r
        <h4>Gem packs</h4>\r
        <p>Paid in WAX. The bigger the pack, the more gems you get for each WAX:</p>\r
        <div class="gp" id="gempacks"></div>\r
        <div style="display:flex;justify-content:flex-end;margin-top:14px"><a class="btn gold" href="#shop" data-shop="gems">Buy gems in the Shop</a></div>\r
      </div>\r
\r
      <div class="sh-more">\r
        <div><h5><img src="%A%/icons/credits.svg" alt="">Credits</h5>Bought with gems, up to 69% more per gem in the big packs.<ul><li>3,500 credits <b>59 gems</b></li><li>40,000 credits <b>599 gems</b></li><li>500,000 credits <b>5,999 gems</b></li></ul></div>\r
        <div><h5><img src="%A%/icons/energy.svg" alt="">Energy</h5>Bought with credits, plus the free daily flask.<ul><li>300 energy <b>1,999 credits</b></li><li>1,500 energy <b>8,999 credits</b></li><li>10,000 energy <b>49,999 credits</b></li></ul></div>\r
        <div><h5><img src="%A%/icons/shards.svg" alt="">More in the Shop</h5><ul><li>AW Outpost <b>pay in Shards</b></li><li>NFT Market <b>Alien Worlds cards for WAX</b></li><li>Swap <b>TLM to WAX</b></li></ul></div>\r
      </div>\r
    </section>\r
\r
    <!-- ======================= ACCOUNT ======================= -->\r
    <div class="part">Account</div>\r
\r
    <section class="ch" id="account" data-icon="menu/account.svg">\r
      <div class="chhead"><h2>Your <em>account</em></h2></div>\r
      <p class="lead">Your trainer's home: how you look to others, how you sign, and the network power your actions need. Open it from your avatar.</p>\r
\r
      <div class="rw-panel">\r
        <div class="ac-card"><img class="av" src="%A%/avatar/1101.webp" alt=""><div><b>Nova</b><span class="badge"><img src="%A%/icons/account-legend.svg" alt="">Legend</span></div></div>\r
        <div class="ac-tabs">\r
          <div><b>Avatar</b>Your look and trainer name.</div>\r
          <div><b>CPU</b>Free network power for your actions.</div>\r
          <div><b>Auto-sign</b>Play without wallet pop-ups.</div>\r
          <div><b>Stats</b>Every lifetime stat, and where you rank.</div>\r
        </div>\r
      </div>\r
\r
      <div class="rw-panel rw-calc as-panel">\r
        <h4>Auto-sign: play without pop-ups</h4>\r
        <p>Normally your wallet asks you to approve every action. Turn on auto-sign once, and the everyday actions you choose sign themselves.</p>\r
        <div class="as-two">\r
          <div><h5>Can sign itself, if you choose</h5><div class="as-chips" id="aschips"></div></div>\r
          <div class="ask"><h5>Always asks your wallet</h5><ul><li>Sending WAX, TLM or NFTs</li><li>Buying gems or NFTs with WAX</li><li>Staking cards in the farm</li><li>Paying the sign-up fee</li></ul></div>\r
        </div>\r
        <div class="as-safe">\r
          <div><b>Your wallet stays safe</b>Auto-sign can never send WAX, TLM or NFTs. Buying with WAX or staking cards always asks.</div>\r
          <div><b>One approval to set up</b>Pick what to sign in Account › Auto-sign, then approve it once in your wallet.</div>\r
          <div><b>Yours to switch off</b>Change or remove it any time. Each browser or device sets up its own.</div>\r
        </div>\r
      </div>\r
\r
      <div class="grid2" style="margin-top:22px">\r
        <div class="rw-panel rw-calc" style="margin-top:0">\r
          <h4>CPU: free with the Legend Pass</h4>\r
          <p>Every action uses a little of your wallet's network power (CPU). Run out and actions fail.</p>\r
          <div class="cpu"><div class="ring" style="--p:72"><span><b>18</b><small>of 25 left</small></span></div><div style="font-size:14px;color:var(--dim)">Legend trainers get <b style="color:#fff">25 free CPU top-ups a week</b>, paid by the game. They reset every <b style="color:#fff">Monday 00:00 UTC</b>.</div></div>\r
        </div>\r
        <div class="rw-panel rw-calc" style="margin-top:0">\r
          <h4>Avatars and your name</h4>\r
          <p>Unlock avatars by reaching milestones in your lifetime stats, like dungeons won, then wear any you've unlocked. Your trainer name is 4 to 12 characters.</p>\r
          <div class="avs"><span class="wear"><img src="%A%/avatar/1101.webp" alt=""></span><span><img src="%A%/avatar/1105.webp" alt=""></span><span><img src="%A%/avatar/1002.webp" alt=""></span><span class="lock"><img src="%A%/avatar/1004.webp" alt=""></span><span class="lock"><img src="%A%/avatar/1003.webp" alt=""></span></div>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <section class="ch" id="glossary" data-icon="question.svg">\r
      <div class="chhead"><h2><em>Glossary</em></h2></div>\r
      <p class="lead">Every word the game uses, in one line each. Tap one to jump to where the guide explains it.</p>\r
      <div class="gl-bar">\r
        <div class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="glq" type="search" placeholder="Find a word…" aria-label="Find a word"></div>\r
        <div class="gl-cats" id="glcats"></div>\r
      </div>\r
      <div class="gloss" id="gloss"></div>\r
    </section>\r
  </main>\r
</div>\r
\r
</div>\r
`;function Ie(P,c){const X=P.querySelector(".gx"),B=[],G=new Set,rr=(r,a)=>{const e=window.setTimeout(()=>{G.delete(e),r()},a);return G.add(e),e},H=(r,a)=>{const e=window.setInterval(r,a);return G.add(e),e},N=r=>{G.delete(r),window.clearInterval(r)},I=(r,a,e)=>{window.addEventListener(r,a,e),B.push(()=>window.removeEventListener(r,a,e))};try{CSS.registerProperty({name:"--run",syntax:"<angle>",inherits:!1,initialValue:"0deg"})}catch{}X.addEventListener("click",r=>{const a=r.target.closest("[data-shop]");if(a){r.preventDefault(),window.location.hash="#/shop?c="+a.dataset.shop;return}const e=r.target.closest('a[href^="#"]');if(!e)return;r.preventDefault();const n=P.getElementById(e.getAttribute("href").slice(1));n&&n.scrollIntoView({behavior:"smooth",block:"start"})});const D=r=>`${c}/fighters/${r}.webp`,ia=r=>`${c}/fighter/classes/backgrounds/full/full_background_${r}.jpeg`,U=r=>`${c}/icons/elements/${r}.svg`,t=(r,a=P)=>a.querySelector(r),u=(r,a=P)=>[...a.querySelectorAll(r)],Er=(r,a,e,n,i="")=>`<span class="gc ${i}"><span style="background-image:url('${ia(a)}')"><img class="art" src="${D(r)}" alt=""></span><i class="lv"><b>${e}</b></i><img class="el" src="${U(a)}" alt=""><span class="nm">${n||r.split("_")[0]}</span></span>`;for(const r of u("[data-f]")){const[a,e,n]=r.dataset.f.split(",");r.outerHTML=Er(a,e,n,r.dataset.name,r.className.replace("gc","").trim())}const _r=[["/markers/buildings/tavern.svg","Recruit","at taverns","Reveal and hire alien fighters at your taverns on the map. Each has a class, a race, an element and abilities.","recruit"],[["/markers/buildings/dungeon.svg","/markers/buildings/arena.svg"],"Fight","dungeons & arenas","Send five fighters plus an NFT fighter into automatic fights. Wins earn XP and Reward Power.","dungeons"],["menu/rewards.svg","Mine","TLM & Shards","Bank 10,000 Reward Power and mine 1% of a pool, straight to your wallet.","rewards"],["menu/ascension.svg","Grow","level & ascend","Pay paydays, level fighters up to 10, ascend the best, trade the rest on the Market.","upkeep"],["menu/tournament.svg","Compete","tournaments & boards","Take your strongest team into tournaments and climb the leaderboards for TLM and WAX.","tournament"]],sa=r=>`<img src="${c}${r[0]==="/"?"":"/icons/"}${r}" alt="">`;t("#loop").innerHTML=_r.map(([r,a,e],n)=>`${n?'<span class="arrow">→</span>':""}<button data-i="${n}">${Array.isArray(r)?`<span class="ics">${r.map(sa).join("")}</span>`:sa(r)}<b>${a}</b><small>${e}</small></button>`).join("");const oa=r=>{u("#loop button").forEach((a,e)=>a.classList.toggle("on",e===r)),t("#loopnote").innerHTML=`${_r[r][3]} <a href="#${_r[r][4]}" style="color:var(--cyan)">Read more ↓</a>`};t("#loop").addEventListener("click",r=>{const a=r.target.closest("button");a&&oa(+a.dataset.i)}),oa(0);const la=t("#toc");for(const r of t("#main").children){if(r.classList.contains("part")){la.insertAdjacentHTML("beforeend",`<h4>${r.textContent}</h4>`);continue}if(r.tagName!=="SECTION")continue;const a=r.querySelector("h2").textContent;la.insertAdjacentHTML("beforeend",`<a href="#${r.id}" data-id="${r.id}"><img src="${c+(r.dataset.icon[0]==="/"?"":"/icons/")+r.dataset.icon}" alt="">${a}</a>`)}const K=u("section.ch");let Cr=0;const da=()=>{let r=0;K.forEach((i,s)=>{!i.classList.contains("hide")&&i.getBoundingClientRect().top<180&&(r=s)}),Cr=r;const a=K[r]&&K[r].id;u(".toc a").forEach(i=>i.classList.toggle("on",i.dataset.id===a));const e=K[r];if(!e)return;t("#mnavtitle").textContent=e.querySelector("h2").textContent;let n=e.previousElementSibling;for(;n&&!n.classList.contains("part");)n=n.previousElementSibling;t("#mnavpart").textContent=n?n.textContent:"",t("#mnavprev").disabled=r===0,t("#mnavnext").disabled=r===K.length-1},pa=r=>{const a=K[Math.max(0,Math.min(K.length-1,r))];a&&a.scrollIntoView({behavior:"smooth",block:"start"})};t("#mnavprev").onclick=()=>pa(Cr-1),t("#mnavnext").onclick=()=>pa(Cr+1),t("#mnavopen").onclick=()=>t("#toc").classList.add("open"),t("#tocclose").onclick=()=>t("#toc").classList.remove("open"),t("#toc").addEventListener("click",r=>{r.target.closest("a")&&t("#toc").classList.remove("open")}),I("scroll",da,{passive:!0}),da();const Pr={Energy:["energy.svg","#4ee07a","Your action budget.",["Daily flask","Legend Pass flask","Shop (credits)"],["Travel","Recruits","Dungeons","Arenas","Tournaments"],"Claim the <b>free flask</b> in the Shop once a day (resets 00:00 UTC). With a <b>Legend Pass</b> the flask is much bigger."],Credits:["credits.svg","#f2c35a","The game's working money.",["Farming","Selling fighters back","Your lands","Shop (gems)"],["Paydays","Level-ups","Ascension","Re-rolls","Boosts","Energy"]],Gems:["gems.svg","#b48cff","Premium currency.",["Shop (WAX)","Market sales"],["Credits","Legend Pass","Market bids","The Candle"]],WAX:["wax-coin.webp","#f7b53b","The blockchain's own coin.",["Tournament prizes","Candle prizes","Swapping TLM"],["Sign-up","Gems","Alien Worlds NFTs"]],TLM:["tlm.svg","#e8c26a","Your main reward.",["Mining","Quests","Leaderboards","Tournaments","Candle","Your lands"],["Swap for WAX","Keep it: it's yours"]],Shards:["shards.svg","#d16bff","Alien Worlds shards.",["Mining","Quests","Candle","Your lands"],["AW Outpost in the Shop"]]},re=r=>`<button class="coin" role="tab" aria-selected="false" data-c="${r}" style="--c:${Pr[r][1]}"><span><img src="${c}/icons/${Pr[r][0]}" alt=""></span><b>${r}</b></button>`,ca=(r,a,e)=>`<div class="coingrp"><h5>${r}<small>${a}</small></h5><div>${e.map(re).join("")}</div></div>`;t("#coins").innerHTML=ca("In-game","to play with",["Energy","Credits","Gems"])+"<i></i>"+ca("Rewards","paid to your wallet",["TLM","Shards","WAX"]);let q=null;const ae=r=>{if(q=q===r?null:r,u(".coin").forEach(l=>{const b=l.dataset.c===q;l.classList.toggle("on",b),l.setAttribute("aria-selected",b)}),t("#coinx").classList.toggle("open",!!q),t("#coinhint").classList.toggle("hide",!!q),!q)return;const[a,e,n,i,s,o]=Pr[q],p=l=>`<span class="chips">${l.map(b=>`<span>${b}</span>`).join("")}</span>`,d=t("#coinbox");d.style.setProperty("--c",e),d.innerHTML=`<h3><img src="${c}/icons/${a}" alt="">${q}</h3><p>${n}</p><div class="coinrow"><small>Get it</small>${p(i)}</div><div class="coinrow"><small>Spend it</small>${p(s)}</div>${o?`<div class="note">${o}</div>`:""}`};t("#coins").addEventListener("click",r=>{const a=r.target.closest(".coin");a&&ae(a.dataset.c)});const ee=["eyeke","kavian","magor","naron","neri","veles"],te=r=>`${c}/markers/buildings/${r}.svg`,Hr=[{k:"tavern",x:33,y:24,name:"Tavern",role:"Tavern",say:"Reveal and hire a recruit here."},{k:"dungeon",x:13,y:33,boost:"1.2x",name:"Mossfang Dungeon",role:"Dungeon",say:"Fight its team at a difficulty you pick."},{k:"arena",x:37,y:41,boost:"1.1x",name:"Rustpit Arena",role:"Arena",say:"Beat the team other trainers left here."},{k:"dungeon",x:59,y:36,boost:"3.8x",hot:1,name:"Ember Hollow",role:"Dungeon",say:"One of the highest boosts right now."},{k:"arena",x:80,y:24,boost:"5.7x",hot:1,name:"Sunspire Arena",role:"Arena",say:"The top boost on the map: the best rewards."},{k:"portal-veles",x:22,y:70,name:"Portal to Veles",role:"Portal",say:"Warp to Veles, onto the same spot.",portal:"veles"},{k:"dungeon",x:67,y:77,boost:"1.3x",name:"Tidewall Dungeon",role:"Dungeon",say:"Fight its team at a difficulty you pick."},{k:"tavern",x:31,y:82,name:"Tavern",role:"Tavern",say:"Reveal and hire a recruit here."}];let xr="eyeke",S={x:21,y:31},ar=null;const er=t("#gmap");t("#gtabs").innerHTML=ee.map(r=>`<button data-p="${r}"><img src="${c}/landing/worldcard-${r}-360.webp" alt="">${r}</button>`).join("");const ne=r=>Math.round(5+Math.hypot((r.x-S.x)*.4,(r.y-S.y)*.2)),pr=()=>{er.style.backgroundImage=`url('${c}/maps/${xr}.webp')`,u("#gtabs button").forEach(s=>s.classList.toggle("on",s.dataset.p===xr));const r=ar!==null?Hr[ar]:null,a=r&&r.x===S.x&&r.y===S.y,e=r&&!a?`<svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M${S.x} ${S.y} Q${(S.x+r.x)/2} ${Math.min(S.y,r.y)-12} ${r.x} ${r.y}"/></svg>`:"",n=r?a?r.portal?'<button class="go" data-act="warp">Warp</button>':'<button class="go" data-act="enter">Enter</button>':`<button data-act="travel">Travel <img src="${c}/icons/energy.svg" alt="">${ne(r)}</button>`:"",i=r?`<div class="landcard" style="left:${Math.min(72,Math.max(24,r.x))}%;top:${r.y}%"><div><b>${r.name}</b><small>${r.role}${r.boost?" · "+r.boost:""}</small><span>${r.say}</span></div>${n}</div>`:"";er.innerHTML=e+Hr.map((s,o)=>`<button class="mk${s.hot?" hot":""}${ar===o?" on":""}" data-i="${o}" style="left:${s.x}%;top:${s.y}%"><img src="${te(s.k)}" alt="${s.role}">${s.boost?`<em>${s.boost}</em>`:""}</button>`).join("")+`<span class="gme" style="left:${S.x}%;top:${S.y}%"><b>YOU</b><i></i></span>`+i};er.addEventListener("click",r=>{const a=r.target.closest("[data-act]");if(a){const n=Hr[ar];if(a.dataset.act==="travel"){S={x:n.x,y:n.y},pr();return}if(a.dataset.act==="warp"){xr=n.portal,er.classList.remove("warp"),er.offsetWidth,er.classList.add("warp"),pr();return}if(a.dataset.act==="enter"){a.textContent="You're in!";return}}const e=r.target.closest(".mk");ar=e?+e.dataset.i===ar?null:+e.dataset.i:null,pr()}),t("#gtabs").addEventListener("click",r=>{const a=r.target.closest("button");a&&(xr=a.dataset.p,pr())}),pr();const W=[["rarity","Epic","An Epic card",30],["element","Fire","A Fire card",25],["race","Nordic","A Nordic card",20],["shine","Gold","A Gold-shine card",15]],Wr=[{id:141526,name:"Enhanced Reptiloid",rarity:"Epic",shine:"Gold",element:"Gem",race:"Reptiloid"},{id:141445,name:"Plasma Shield",rarity:"Common",shine:"Gold",element:"Fire"},{id:141546,name:"Wise Ancient One",rarity:"Rare",shine:"Stardust",element:"Air",race:"Nordic"},{id:141566,name:"Explosives Specialist",rarity:"Rare",shine:"Antimatter",element:"Fire",race:"Human"},{id:19642,name:"Storm Giant",rarity:"Legendary",shine:"Stone",element:"Neutral",race:"Nordic"},{id:19582,name:"Waxon Fire Sword",rarity:"Mythical",shine:"Stone",element:"Fire"},{id:48187,name:"Basic Trilium Detector",rarity:"Common",shine:"Stardust"}];let w=[];const Fr=r=>{const a=new Set(W.keys()),e=[];for(const n of r){const i=Wr.find(o=>o.id===n),s=[];for(const o of[...a])i[W[o][0]]===W[o][1]&&(s.push(o),a.delete(o));e.push(s)}return{per:e,met:new Set([...W.keys()].filter(n=>!a.has(n))),off:e.flat().reduce((n,i)=>n+W[i][3],0)}},V=r=>{const a=Fr(w),e=100-a.off,n=`<img src="${c}/icons/energy.svg" alt="">`;t("#tcost").innerHTML=n+e,t("#tprev").classList.toggle("hide",!a.off),t("#tpay").style.width=e+"%",t("#tcut").style.width=a.off+"%",t("#tslots").innerHTML=[0,1,2].map(i=>{const s=w[i];if(!s)return`<div class="tslot empty"><i>${i+1}</i>Pick a card below</div>`;const o=Wr.find(d=>d.id===s),p=a.per[i].reduce((d,l)=>d+W[l][3],0);return`<button class="tslot${p?" on":""}" data-id="${s}"><img src="${c}/cards/${s}.webp" alt=""><b>${o.name}</b>${p?`<em>−${p}</em>`:'<em class="no">no match</em>'}</button>`}).join(""),t("#wants").innerHTML=W.map(([,,i,s],o)=>`<span class="want${a.met.has(o)?" met":""}">${i}<em>−${s}</em></span>`).join(""),t("#nfts").innerHTML=Wr.map(i=>{const s=w.includes(i.id),o=s?a.per[w.indexOf(i.id)].reduce((l,b)=>l+W[b][3],0):Fr([...w,i.id]).off-a.off,p=[i.rarity,i.shine,i.element,i.race].filter(Boolean).join(" · "),d=W.some(([l,b])=>i[l]===b);return`<button class="nft${s?" picked":""}" data-id="${i.id}"><img src="${c}/cards/${i.id}.webp" alt=""><b>${i.name}</b><small>${p}</small>${o?`<em>−${o}</em>`:`<em class="no">${d?"already met":"no match"}</em>`}</button>`}).join(""),t("#thire").innerHTML=`Hire for ${n}${e}`,t("#hirenote").innerHTML=r||(w.length?a.off===90?"<b>Every objective met.</b> The hire costs <b>10 energy</b>, and all three cards stay in your wallet.":`<b>${a.off} energy off.</b> An objective counts once: a second card that meets it takes nothing more off.`:"Every hire starts at <b>100 energy</b>. Each card you show takes off the objectives it meets: one card can meet several.")};t("#nfts").addEventListener("click",r=>{const a=r.target.closest(".nft");if(!a)return;const e=+a.dataset.id;if(w.includes(e)){w=w.filter(n=>n!==e),V();return}if(w.length>=3){V("<b>The table is full.</b> A hire takes up to 3 cards: tap one on the table to take it back."),t(`.nft[data-id="${e}"]`).classList.add("shake");return}w=[...w,e],V()}),t("#tslots").addEventListener("click",r=>{const a=r.target.closest(".tslot[data-id]");a&&(w=w.filter(e=>e!==+a.dataset.id),V())}),t("#tbest").onclick=()=>{w=[141526,141566,141546],V("<b>Best pick:</b> the Reptiloid meets Epic and Gold at once, then Fire and Nordic. Every objective met for <b>10 energy</b>.")},t("#thire").onclick=()=>V(`<b>Hired!</b> The Lunatic joins your fighters for <b>${100-Fr(w).off} energy</b>. Your cards stay in your wallet.`),V();const ur={"gold-up":"#f2c35a","green-duble-up":"#4ee07a","green-up":"#4ee07a",middle:"#5d86d6","red-down":"#ff4d5e","red-duble-down":"#ff4d5e"},Rr={"gold-up":"Exceptional for its class","green-duble-up":"Very good for its class","green-up":"Good for its class",middle:"Average for its class","red-down":"Below average for its class","red-duble-down":"Poor for its class"},ga=[["damage","Damage","172","18",9,"green-duble-up"],["health","Health","126","11",3,"red-down"],["taunt","Taunt","22","5",3,null],["attackspeed","Cooldown","89","17",5,"middle"],["initiative","Wind-up","41","5",10,"gold-up"]],fa=[["gem",45,"middle"],["metal",36,"red-down"],["air",59,"green-up"],["fire",71,"green-duble-up"],["nature",23,"red-duble-down"],["neutral",47,"middle"]],ie={gem:"#ff5fc8",metal:"#f2c35a",air:"#3fd8ff",fire:"#ff7a2e",nature:"#4ee07a",neutral:"#8f7bff"},vr=r=>r[0].toUpperCase()+r.slice(1),se={intro:["Tap anything","Each part of the codex explains itself here. The coloured bars and arrows grade the fighter against others of <b>its own class</b>:"+('<div class="grades">'+Object.keys(ur).filter(r=>r!=="green-up").map(r=>`<span><i style="--g:${ur[r]}"></i><img src="${c}/icons/arrows/${r}.svg" alt="">${Rr[r]}</span>`).join("")+"</div>")],card:["The card","Its picture, its <b>level</b> in the diamond and its <b>element</b> in the corner. The same card shows up across the game."],kick:["Status","What the fighter is doing: <b>Ready</b>, or busy on the Market, in an arena, a dungeon or a tournament. It also says what it would <b>sell back</b> for in credits."],race:["Class, race & element","Set when it's recruited and never change. The <b>element</b> is the element of its blows."],level:["Level","Wins give XP; level up with credits. <b>10 is the max</b>. Each level makes health and damage stronger."],asc:["Ascended","How many times it has been <b>ascended</b>: each time it gained an upgrade you picked."],target:["Targeting","Which enemy it strikes. <b>Highest Taunt</b> goes after whoever draws the most attention."],score:["Score","Its <b>combat score</b>: damage and survival together, a quick way to compare fighters."],age:["Age","A <b>bonus or penalty</b> on health and damage. It shrinks over time and with every win, and can turn into a penalty."],payday:["Payday","Pay it in <b>credits</b> before the date. An overdue fighter can't fight or be sold, and is <b>deleted</b> if it stays unpaid."],ability:["Abilities","Special talents that trigger on their own in a fight. The ribbon shows its <b>rarity</b>; a <b>locked</b> one opens at a higher ascension level."]},oe={damage:"How hard each blow lands, before the target's resistance.",health:"How much it can take before it's knocked out.",taunt:"Draws enemy blows; drops a little each time the fighter is hit. A role, so it isn't graded.",attackspeed:"Time between its blows. <b>Lower is better.</b>",initiative:"How soon it strikes first. <b>Lower is better.</b>"},F=(r,a,e="")=>`<span class="cx ${e}" data-x="${r}">${a}</span>`;t("#codex").innerHTML=`
    <div class="cxhead">
      ${F("card",Er("voidwarden_khaured","air",10,"Voidwarden"))}
      <div class="cxtitle">
        ${F("kick","Ready · sells for 888","cxkick")}
        <h3 class="cxname">Voidwarden</h3>
        ${F("race",`<img src="${U("air")}" alt="">Khaured · Air`,"cxrace")}
        <div class="cxchips">${F("level","Level 10 · max")}${F("asc","Ascended 2")}${F("target","◎ Highest Taunt")}</div>
      </div>
      <span class="cxscore cx" data-x="score"><b>84</b><small>SCORE</small></span>
    </div>
    <div class="cxup">${F("age",'Age <b class="neg">−1%</b>')}${F("payday","Next payday <b>11 Nov</b>")}${F("payday","Pay now <b>549</b>")}</div>
    <div class="cxsec">Stats</div>
    ${ga.map(([r,a,e,n,i,s])=>`<div class="cxstat cx" data-x="stat:${r}"><small><img src="${c}/icons/stats/${r}.svg" alt="">${a}</small><span class="cxseg" style="--g:${s?ur[s]:"#8d9bb8"}">${Array.from({length:10},(o,p)=>`<i class="${p<i?"f":""}"></i>`).join("")}</span><b>${e} <small>±${n}</small></b>${s?`<img src="${c}/icons/arrows/${s}.svg" alt="">`:"<i></i>"}</div>`).join("")}
    <div class="cxsec">Resistances</div>
    <div class="cxres">${fa.map(([r,a,e])=>`<span class="cx" data-x="res:${r}"><span class="hex" style="--ec:${ie[r]}"><span><img src="${U(r)}" alt=""></span></span><b>${a}%<img class="g" src="${c}/icons/arrows/${e}.svg" alt=""></b></span>`).join("")}</div>
    <div class="cxsec">Abilities</div>
    <div class="cxab cx" data-x="ability" style="--r:#9aa4b8"><span class="rib"><i>Common</i></span><b>Void Damage</b><p>This fighter deals void damage, ignoring 67% of resistance when striking</p></div>
    <div class="cxab cx" data-x="ability" style="--r:#c9d3e6"><span class="rib"><i>Unique</i></span><b>Sacrifice</b><p>Needed for ascension of another fighter from the same class</p></div>
    <div class="cxab cx locked" data-x="ability" style="--r:#3fd8ff"><span class="rib"><i>Rare</i><i class="lock">Locked</i></span><span class="row"><b>Group Buff: Air Damage</b><em>Unlocks at ascension 5</em></span><p>Before combat, increases allied air damage by 6%</p></div>`;const ba=r=>{let a,e;if(r.startsWith("stat:")){const[n,i,s,o,,p]=ga.find(d=>d[0]===r.slice(5));a=i,e=`${oe[n]} The fight rolls it fresh each time, within <b>${s} ±${o}</b>.${p?` This one is <b>${Rr[p].toLowerCase()}</b>.`:""}`}else if(r.startsWith("res:")){const[n,i,s]=fa.find(o=>o[0]===r.slice(4));a=vr(n)+" resistance",e=`${vr(n)} blows on this fighter lose <b>${i}%</b> of their damage (never more than 80%). That's <b>${Rr[s].toLowerCase()}</b>.`}else[a,e]=se[r];t("#cxwhat").innerHTML=`<small>${r==="intro"?"The codex":"What's this?"}</small><h4>${a}</h4><p>${e}</p>`,u("#codex .cx").forEach(n=>n.classList.toggle("on",n.dataset.x===r))};t("#codex").addEventListener("click",r=>{const a=r.target.closest(".cx");a&&ba(a.dataset.x)}),ba("intro");const le={metal:"#d9e4ff",air:"#9fe6ff",nature:"#7dffb0",gem:"#c8b4ff",fire:"#ffb070",neutral:"#dfe3ee"},R=(r,a,e="")=>`<button class="rc ${e}" data-i="${a}" style="--ec:${le[r.el]}"><span class="pic" style="background-image:url('${ia(r.el)}')"><img src="${D(r.art)}" alt=""></span><span class="lv"><b>${r.lv}</b></span>${r.asc?`<span class="asc">✦${r.asc}</span>`:""}<img class="el" src="${U(r.el)}" alt=""><span class="nm${r.art.split("_")[0].length>10?" long":""}">${r.art.split("_")[0]}</span><span class="xp"></span>${e.includes("picked")?'<span class="tag team">In team</span>':r.busy?`<span class="tag ${r.due?"payday":"market"}">${r.busy}</span>`:""}</button>`,de={debuff:["Common","#9aa4b8","Group Debuff: Windup","Before combat, increases the windup of all opposing fighters by 3.0"],dmaster:["Common","#9aa4b8","Dungeon Master","Has 16.2 increased damage and 16.2 increased health in dungeons"],amaster:["Rare","#3fd8ff","Arena Master","Has 17.3 increased damage and 18.6 increased health in arenas",1],void:["Common","#9aa4b8","Void Damage","This fighter deals void damage, ignoring 67% of resistance when striking"],sac:["Unique","#c9d3e6","Sacrifice","Needed for ascension of another fighter from the same class"],airbuff:["Rare","#3fd8ff","Group Buff: Air Damage","Before combat, increases allied air damage by 6%",1]},cr=[{art:"voidwarden_khaured",el:"air",lv:10,asc:2,race:"Khaured",age:-1,tg:"Highest Taunt",st:[[41,8,2,"red-duble-down"],[185,24,2,"red-duble-down"],[84,5,6],[45,17,7,"green-up"],[46,5,7,"green-up"]],res:[[48,"middle"],[30,"red-down"],[59,"green-up"],[71,"green-duble-up"],[47,"middle"],[45,"green-up"]],ab:["void","sac","airbuff"]},{art:"voidcaller_elgem",el:"nature",lv:10,asc:1,race:"Elgem",age:69,tg:"Highest Taunt",st:[[92,20,4,"red-down"],[93,45,4,"red-down"],[30,6,5],[54,10,5,"middle"],[76,15,5,"middle"]],res:[[21,"red-down"],[41,"green-up"],[43,"green-up"],[31,"middle"],[36,"middle"],[43,"green-duble-up"]],ab:["debuff","dmaster","amaster"]},{art:"lunatic_human",el:"air",lv:10,asc:3,race:"Human",age:57,tg:"Lowest Health",st:[[188,21,9,"green-duble-up"],[96,12,4,"red-down"],[18,3,2],[52,9,6,"green-up"],[38,6,8,"green-up"]],res:[[33,"middle"],[41,"middle"],[62,"green-up"],[29,"red-down"],[38,"middle"],[40,"middle"]],ab:["dmaster","void","amaster"]},{art:"astralknight_lopati",el:"metal",lv:9,asc:0,race:"Lopati",age:24,tg:"Highest Damage",st:[[121,14,6,"middle"],[240,30,8,"green-duble-up"],[96,8,8],[70,11,4,"red-down"],[61,9,5,"middle"]],res:[[52,"green-up"],[64,"green-duble-up"],[35,"middle"],[40,"middle"],[28,"red-down"],[44,"middle"]],ab:["sac","dmaster","airbuff"]},{art:"hunter_elgem",el:"nature",lv:8,asc:0,race:"Elgem",age:41,tg:"Lowest Health",st:[[150,16,7,"green-up"],[118,13,5,"middle"],[25,4,3],[48,8,7,"green-up"],[44,7,7,"green-up"]],res:[[36,"middle"],[31,"red-down"],[44,"middle"],[37,"middle"],[58,"green-up"],[39,"middle"]],ab:["amaster","void","debuff"]},{art:"mystic_altan",el:"air",lv:7,asc:0,race:"Altan",age:12,tg:"Highest Taunt",st:[[172,18,9,"green-duble-up"],[126,11,5,"middle"],[22,5,3],[89,17,5,"middle"],[41,5,10,"gold-up"]],res:[[45,"middle"],[36,"red-down"],[59,"green-up"],[71,"green-duble-up"],[23,"red-duble-down"],[47,"middle"]],ab:["debuff","sac","airbuff"]},{art:"tactician_elgem",el:"gem",lv:9,asc:1,race:"Elgem",age:30,tg:"Highest Damage",busy:"Market",st:[[110,12,5,"middle"],[150,18,6,"green-up"],[40,6,5],[60,10,5,"middle"],[55,8,6,"middle"]],res:[[60,"green-up"],[35,"middle"],[40,"middle"],[33,"middle"],[41,"middle"],[38,"middle"]],ab:["dmaster","sac","amaster"]},{art:"desperado_human",el:"neutral",lv:6,asc:0,race:"Human",age:-8,tg:"Lowest Health",busy:"Payday",due:1,st:[[133,15,6,"green-up"],[102,12,4,"red-down"],[20,3,2],[58,9,6,"middle"],[50,7,6,"middle"]],res:[[30,"red-down"],[38,"middle"],[36,"middle"],[42,"middle"],[35,"middle"],[55,"green-up"]],ab:["amaster","void","debuff"]},{art:"juggernaut_khaured",el:"metal",lv:8,asc:0,race:"Khaured",age:35,tg:"Highest Taunt",st:[[98,11,4,"red-down"],[260,28,9,"green-duble-up"],[110,9,9],[75,12,4,"red-down"],[66,9,4,"middle"]],res:[[55,"green-up"],[66,"green-duble-up"],[33,"middle"],[45,"middle"],[30,"red-down"],[40,"middle"]],ab:["sac","dmaster","amaster"]}],ma=[["damage","Damage"],["health","Health"],["taunt","Taunt"],["attackspeed","Cooldown"],["initiative","Wind-up"]],ha=["gem","metal","air","fire","nature","neutral"];let y=[];const _=document.createElement("div");_.className="hovc hide",X.append(_);const xa=(r,a)=>`<i style="--g:${a?ur[a]:"#8d9bb8"}">${Array.from({length:12},(e,n)=>`<u class="${n<Math.round(r*1.2)?"f":""}"></u>`).join("")}</i>`,pe=r=>`<h4>${r.art.split("_")[0]}</h4>
    <div class="ln"><img src="${U(r.el)}" alt="">${r.race} · ${vr(r.el)}<span>Level ${r.lv}</span><span class="${r.age>=0?"g":""}">Age ${r.age>=0?"+":"−"}${Math.abs(r.age)}%</span></div>
    <div class="cols"><div>${r.st.map(([a,e,n,i],s)=>`<div class="r"><em><img src="${c}/icons/stats/${ma[s][0]}.svg" alt="">${ma[s][1]}</em>${xa(n,i)}<b>${a} <small>±${e}</small></b>${i?`<img src="${c}/icons/arrows/${i}.svg" alt="">`:"<span></span>"}</div>`).join("")}</div>
    <div>${r.res.map(([a,e],n)=>`<div class="r"><em><img src="${U(ha[n])}" alt="">${ha[n]}</em>${xa(a/10,e)}<b>${a}%</b><img src="${c}/icons/arrows/${e}.svg" alt=""></div>`).join("")}</div></div>
    <div class="tg">◎ Targets <b>${r.tg}</b></div>
    <div class="abs">${r.ab.map((a,e)=>{const[n,i,s,o,p]=de[a];return`<div class="ab${e===2?" wide":""}" style="--r:${i}"><span class="rib"><i>${n}</i>${p?'<i class="lock">Locked</i>':""}</span><b>${s}</b>${o}</div>`}).join("")}</div>`,tr=r=>{t("#tmgrid").innerHTML=cr.map((a,e)=>R(a,e,`${y.includes(e)?"picked":""} ${a.busy?"busy":""} ${a.due?"due":""}`)).join(""),t("#tmslots").innerHTML=[0,1,2,3,4].map(a=>y[a]!==void 0?`<span class="tmslot full">${R(cr[y[a]],y[a],"slotted")}</span>`:`<span class="tmslot">Fighter ${a+1}</span>`).join("")+`<span class="tmslot nft"><span><img src="${c}/cards/141566.webp" alt="">Crew</span><span><img src="${c}/cards/19582.webp" alt="">Weapon</span></span>`,t("#tmmini").innerHTML=[0,1,2,3,4].map(a=>y[a]!==void 0?`<i style="background-image:url('${D(cr[y[a]].art)}')"></i>`:"<i></i>").join(""),t("#tmcount").textContent=`${y.length}/5`,t("#tmbar").textContent=`Your team · ${y.length}/5`,t("#tmgo").disabled=y.length<5,t("#tmnote").innerHTML=r||(y.length===5?"<b>Ready:</b> five fighters and the NFT fighter.":"")},ua=r=>{const a=cr[r];if(y.includes(r)){y=y.filter(e=>e!==r),tr();return}if(a.busy){tr(`<b>${vr(a.art.split("_")[0])} can't fight:</b> ${a.due?"its payday is overdue. Pay it in My Fighters first.":"it's listed on the Market."}`),t(`#tmgrid .rc[data-i="${r}"]`).classList.add("shake");return}if(y.length>=5){tr("<b>The team is full.</b> Tap a fighter in it to take it out.");return}y=[...y,r],tr()};if(t("#tmgrid").addEventListener("click",r=>{const a=r.target.closest(".rc");a&&ua(+a.dataset.i)}),t("#tmslots").addEventListener("click",r=>{const a=r.target.closest(".rc");a&&ua(+a.dataset.i)}),t("#tmgo").onclick=()=>tr("<b>Off they go!</b> The fight runs by itself; next, see how it plays."),matchMedia("(hover: hover) and (pointer: fine)").matches){let r=null;t("#tmgrid").addEventListener("pointerover",a=>{const e=a.target.closest(".rc");e&&(clearTimeout(r),r=rr(()=>{_.innerHTML=pe(cr[+e.dataset.i]),_.classList.remove("hide");const n=e.getBoundingClientRect(),i=_.offsetWidth,s=_.offsetHeight;let o=n.bottom+8;o+s>innerHeight-16&&(o=Math.max(16,n.top-8-s)),_.style.top=o+"px",_.style.left=Math.max(16,Math.min(innerWidth-16-i,n.left+n.width/2-i/2))+"px"},250))}),t("#tmgrid").addEventListener("pointerout",a=>{(!a.relatedTarget||!a.relatedTarget.closest||a.relatedTarget.closest(".rc")!==a.target.closest(".rc"))&&(clearTimeout(r),_.classList.add("hide"))}),I("scroll",()=>_.classList.add("hide"),{passive:!0})}tr();const x=[["Your Hunter","hunter_elgem","me",40,60,150,30,8,"nature",[22,82]],["Your Juggernaut","juggernaut_khaured","me",70,110,220,25,8,"metal",[36,68]],["Enemy Mystic","mystic_altan","them",55,90,200,35,9,"air",[74,76]]],k=[];x.forEach(([r,a,e,n,i],s)=>{for(let o=n;o<=400;o+=i)k.push({t:o,k:s})}),k.sort((r,a)=>r.t-a.t||(x[r.k][2]==="me"?-1:1));const nr=[x.map(r=>r[5]).slice()];for(const r of k){const a=nr[nr.length-1].slice();if(r.target=x[r.k][2]==="me"?2:1,a[r.target]=Math.max(0,a[r.target]-x[r.k][6]),nr.push(a),a[2]===0||a[0]===0&&a[1]===0)break}k.length=nr.length-1,k.forEach((r,a)=>r.n=a+1);const va=k[k.length-1].t+20;t("#lanes").innerHTML=x.map(([r,a,e,n,i],s)=>`<div class="lane"><span class="who ${e}"><img src="${D(a)}" alt="">${r}<br><small style="color:var(--faint);font-weight:600">wind-up ${n} · cooldown ${i}</small></span><div class="track" data-k="${s}">${k.filter(o=>o.k===s).map(o=>`<i class="${e}" data-n="${o.n}" style="left:${o.t/va*100}%">${o.n}</i>`).join("")}${s===0?'<span class="clock" id="clock" style="left:0"></span>':""}</div></div>`).join("");const ce={hunter:"pierce",juggernaut:"thunderclap",mystic:"moonbeam"},ge={pierce:4,thunderclap:6,moonbeam:4},fe={pierce:1.8,thunderclap:1.8,moonbeam:1},Nr={back:`${c}/stages/planets/eyeke/backdrop-wide.webp`,floor:`${c}/stages/lands/grassland/floor.webp`,ground:`${c}/stages/lands/grassland/ground-wide.webp`},be=()=>{const r=nr[$],a=k[$-1],e=nr[Math.max(0,$-1)],n=d=>x.map((l,b)=>[l,b]).filter(([l])=>l[2]===d),i=d=>n(d).reduce((l,[b,m])=>l+r[m],0)/n(d).reduce((l,[b])=>l+b[5],0),s=d=>n(d).filter(([,l])=>r[l]>0).length+"/"+n(d).length,o=d=>d.split("_")[0];let p="";if(a){const[d,l]=x[a.k][9],[b,m]=x[a.target][9],O=ce[o(x[a.k][1])];p=`<span class="bfx bfx--${O}" style="--ax:${d};--ay:${l};--tx:${b};--ty:${m};--da:1;--dt:1;--dir:${x[a.k][2]==="me"?1:-1}">${"<i></i>".repeat(ge[O])}</span>`,t("#bv").style.setProperty("--shake",fe[O])}t("#bv").classList.remove("shake"),t("#bv").offsetWidth,t("#bv").classList.toggle("shake",!!a),t("#bv").innerHTML=`<img class="bk" src="${Nr.back}" alt=""><div class="fw"><i style="background-image:url('${Nr.floor}')"></i></div><img class="gd" src="${Nr.ground}" alt=""><div class="grade"></div><div class="bvtop"><span class="side me">You ${s("me")}<i><u style="width:${i("me")*100}%"></u></i></span><span class="mid">${a?"Blow "+a.n:"Ready"}</span><span class="side them">Dungeon ${s("them")}<i><u style="width:${i("them")*100}%"></u></i></span></div>`+x.map(([d,l,b,,,m,O,v,We,[Fe,Re]],M)=>{const Ne=a&&a.k===M,Ka=a&&a.target===M&&r[M]>0,De=a?o(x[a.k][1]):"",Zr=a&&a.target===M&&r[M]===0&&e[M]>0,ra=r[M]===0,Va=jr=>(jr/m).toFixed(3),qe=jr=>jr/m>.5?"high":jr/m>.25?"mid":"low",Qa=`<img class="art" src="${D(l)}" alt="">`,Ye=ra?`<span class="fallen">${Qa}</span><span class="dust"></span>`:`<span class="rig"><img class="art legs" src="${D(l)}" alt=""><span class="torso">${Qa}</span></span>${Ka?'<span class="flash"></span>':""}`,aa=a&&a.target===M,ea=aa?x[a.k][6]:0,Xe=aa?Zr?`<span class="pop kill">${ea}<small>Knocked out</small></span>`:`<span class="pop${ea>=m*.3?" big":""}">${ea}</span>`:"";return`<span class="bu ${b} c-${o(l)}${Ne?" atk":""}${Ka?" def t-"+De:""}${ra?" dead":""}" style="left:${Fe}%;top:${Re}%;--idl:${(-(M*.83)%2.4).toFixed(2)}s;--kod:${Zr?"var(--impact)":"0s"}"><span class="plat"></span><span class="fig"><span class="body">${Ye}</span>${aa&&(!ra||Zr)?'<span class="ret"><i></i><i></i><i></i><i></i></span>':""}${Xe}</span><span class="over"><span class="plate"><img src="${U(We)}" alt="">Lv.${v}</span><span class="hpbar" data-band="${qe(r[M])}" style="--from:${Va(e[M])};--to:${Va(r[M])}"><i></i><u></u></span></span></span>`}).join("")+p+($===k.length?'<div class="bvend" style="animation-delay:2.2s">Victory<small>The Mystic is down: XP and Reward Power for your team.</small></div>':""),t("#bvcards").innerHTML=x.map(([d,l,b,,,,,m,O],v)=>(v===2?'<span class="vs">VS</span>':"")+Er(l,O,m,o(l),`${b}${r[v]===0?" ko":""}${a&&a.k===v?" act":""}`).replace(/<\/span><\/span>$/,"</span>"+(a&&a.k===v?'<i class="rib a">ACTING</i>':a&&a.target===v?'<i class="rib t">TARGET</i>':"")+"</span>")).join("")};let $=0,Y=null;const wr=()=>{u(".track i").forEach(a=>{const e=+a.dataset.n;a.classList.toggle("done",e<$),a.classList.toggle("now",e===$)});const r=k[$-1];t("#clock").style.left=r?`${r.t/va*100}%`:"0",t("#simlog").innerHTML=r?`Blow <b>${r.n}</b>: <b>${x[r.k][0]}</b> has the lowest wind-up (${r.t}), strikes ${x[r.target][0].replace(/^(Your|Enemy) /,"the ")} for ${x[r.k][6]}, and its wind-up grows by its cooldown (${x[r.k][4]}) to ${r.t+x[r.k][4]}.${$===k.length?" <b>The Mystic is knocked out: you win.</b>":""}`:"Lower is better: a fighter with a low wind-up opens the fight, one with a low cooldown strikes often.",t("#simstep").disabled=$>=k.length,be()};t("#simstep").onclick=()=>{$=Math.min(k.length,$+1),wr()},t("#simreset").onclick=()=>{N(Y),Y=null,t("#simplay").textContent="Play",$=0,wr()},t("#simplay").onclick=()=>{if(Y){N(Y),Y=null,t("#simplay").textContent="Play";return}$>=k.length&&($=0),t("#simplay").textContent="Pause",Y=H(()=>{$++,wr(),$>=k.length&&(N(Y),Y=null,t("#simplay").textContent="Play")},1700)},wr();const wa=()=>{const r=+t("#res").value,a=Math.min(r,80),e=100-a;t("#resv").textContent=r+"%",t("#hit").style.width=e+"%",t("#blk").style.left=e+"%",t("#blk").style.width=a+"%",t("#dealt").textContent=e+" dealt",t("#blocked").textContent=a+" blocked",t("#dealtbig").textContent=e,t("#resnote").innerHTML=r>80?`<b>Capped:</b> resistance never blocks more than 80%, so even a ${r}% resistance lets 20 of every 100 through.`:"Every blow comes in the attacker's element, and the target's resistance to that element cuts it. There's no element chart: resistances decide."};t("#res").oninput=wa,wa();const T={first:1,last:20,nft:5,held:{1:55,2:70,3:85},xp:42},gr=r=>Math.pow(1.15,r)*((T.held[r]??100)/100),yr=r=>Math.pow(1.07,r),me=[["hunter_robotron","metal"],["lunatic_khaured","fire"],["mindblade_onoros","gem"],["voidwarden_khaured","nature"],["explosioneer_lopati","fire"]];let z=3,Dr=!1;const he=()=>{const r=n=>(n-1)/19*300,a=n=>88-n/gr(20)*82,e=n=>Array.from({length:20},(i,s)=>`${s?"L":"M"}${r(s+1).toFixed(1)} ${a(n(s+1)).toFixed(1)}`).join(" ");t("#dgchart").innerHTML=`<line x1="0" y1="88" x2="300" y2="88" stroke="rgb(255 255 255 / 15%)"/><line x1="${r(T.nft)}" y1="4" x2="${r(T.nft)}" y2="88" stroke="#c9a0ff" stroke-dasharray="3 3" opacity=".6"/><path d="${e(gr)}" fill="none" stroke="#ff6a5c" stroke-width="2.5" vector-effect="non-scaling-stroke"/><path d="${e(yr)}" fill="none" stroke="#ffe9a6" stroke-width="2.5" vector-effect="non-scaling-stroke"/><line x1="${r(z)}" y1="0" x2="${r(z)}" y2="88" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke" opacity=".8"/><circle cx="${r(z)}" cy="${a(gr(z))}" r="4" fill="#ff6a5c" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke"/><circle cx="${r(z)}" cy="${a(yr(z))}" r="4" fill="#ffe9a6" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`},ya=()=>{const r=z;t("#dstep").innerHTML=`<button class="dstep__arrow" data-go="-1" ${r<=T.first?"disabled":""} aria-label="Lower difficulty">‹</button><span class="dstep__value">${r}</span><button class="dstep__arrow" data-go="1" ${r>=T.last?"disabled":""} aria-label="Higher difficulty">›</button>
      <div class="dstep__side"><span class="dstep__tally"><span class="dstep__label">Difficulty</span>Enemy <b>×${gr(r).toFixed(2)}</b> · Rewards <b>×${yr(r).toFixed(2)}</b> · <b>${T.xp*r} XP</b></span>
      <div class="dstep__ticks" id="dticks">${Array.from({length:T.last},(a,e)=>e+1).map(a=>`<button class="dstep__tick${a<=r?" dstep__tick--lit":""}${a===r?" on":""}${a===T.nft?" dstep__tick--nft":""}" data-d="${a}" title="${a===T.nft?`Difficulty ${a}: the dungeon's own NFT fighter joins from here`:`Difficulty ${a}`}" aria-label="Difficulty ${a}"></button>`).join("")}</div></div>`,t("#dgE").textContent="×"+gr(r).toFixed(2),t("#dgR").textContent="×"+yr(r).toFixed(2),t("#dgX").textContent=T.xp*r,he(),u("#dgrow .rc .lv b").forEach(a=>a.textContent=r),t("#dgnft").classList.toggle("in",r>=T.nft),t("#dgsub").textContent=r>=T.nft?`fields five fighters at level ${r}, and its own NFT fighter`:`fields five fighters at level ${r}; its NFT fighter joins at ${T.nft}`};t("#dgrow").innerHTML=me.map(([r,a],e)=>R({art:r,el:a,lv:z},e)).join("")+`<div class="dgnft" id="dgnft"><span class="ghost">NFT fighter<small>joins at difficulty ${T.nft}</small></span><span class="card"><i>NFT fighter</i><span style="background-image:url('${c}/cards/19642.webp')"></span><b>NFT fighter</b></span></div>`;const qr=r=>{r=Math.max(T.first,Math.min(T.last,r)),r!==z&&(z=r,ya())},ka=r=>{let a=z,e=1/0;return u("#dticks .dstep__tick").forEach(n=>{const i=n.getBoundingClientRect(),s=Math.abs(r-(i.left+i.width/2));s<e&&(e=s,a=+n.dataset.d)}),a};t("#dstep").addEventListener("click",r=>{const a=r.target.closest("[data-go]");a&&qr(z+ +a.dataset.go)}),t("#dstep").addEventListener("pointerdown",r=>{!r.target.closest("#dticks")||r.button!==0||(Dr=!0,r.target.closest("#dticks").setPointerCapture?.(r.pointerId),qr(ka(r.clientX)))}),t("#dstep").addEventListener("pointermove",r=>{Dr&&qr(ka(r.clientX))}),I("pointerup",()=>Dr=!1),ya();const xe=[["voidcaller_onoros","neutral","Nova"],["hunter_altan","neutral","Kael"],["astralknight_human","nature","Ivy"],["tactician_elgem","gem","Rook"],["mystic_altan","air","You",1]],fr=[["lunatic_human","fire","Vex"],["mindblade_lopati","air","Zed"],["desperado_khaured","metal","Orin"],["juggernaut_onoros","metal","Lyra"],["voidwarden_human","gem","Moss"]],ue=["19642","141566","141546","141526","254355","141566"];let Q=[],j=0;const ve=([r,a,e,n],i,s="")=>`<div class="acell${n?" you":""}${s}">${R({art:r,el:a,lv:10},i).replace("</button>",n?'<span class="tag yours">Yours</span></button>':"</button>")}<small>${n?"Your fighter":e}</small></div>`,$a=r=>{t("#arenaq").innerHTML=Q.map((e,n)=>ve(e,n,r==="arrive"&&n===Q.length-1?" arrive":"")).join("")+`<div class="acell"><div class="dgnft in${r==="arrive"?" flip":""}"><span class="card"><i>NFT fighter</i><span style="background-image:url('${c}/cards/${ue[j]}.webp')"></span><b>NFT fighter</b></span></div><small>${j?fr[j-1][2]+"'s":"Yours"}</small></div>`;const a=Q.some(e=>e[3]);t("#arpips").innerHTML=Array.from({length:5},(e,n)=>`<u class="${n<j?"on":""}"></u>`).join(""),t("#arcount").textContent=a?`${j}/5`:"free"},Ta=()=>{Q=xe.slice(),j=0,$a(),t("#arenawin").disabled=!1,t("#arenalog").innerHTML="<b>You just won here:</b> one of your five (picked at random) joined the defence, ringed teal, and your NFT fighter holds the last place."};t("#arenawin").onclick=()=>{j>=fr.length||(t("#arenaq").firstElementChild.classList.add("leave"),t("#arenawin").disabled=!0,rr(()=>{Q=[...Q.slice(1),fr[j++]],$a("arrive");const r=Q.some(a=>a[3]);t("#arenalog").innerHTML=r?`<b>${fr[j-1][2]} won.</b> The oldest defender left, one of theirs joined, and their NFT fighter took the last place. Yours is still defending.`:`<b>${j} wins later your fighter has left the defence</b> and is free again. While it held the arena it earned you Arena Domination points.`,t("#arenawin").disabled=j>=fr.length},380))},t("#arenareset").onclick=Ta,Ta();const we=[["Daily","new each day",[["dungeons_won_day","Win 3 dungeons","2 / 3",66,"0.5 TLM","1 day left"],["damage_dealt_day","Deal 5,000 damage","Done: claim it",100,"20 Shards","18 h left"]]],["Weekly","new each Thursday",[["arenas_won_week","Win 5 arenas","1 / 5",20,"2 TLM","10 days left"],["ascensions_completed_week","Ascend a fighter","0 / 1",0,"120 Shards","3 days left"]]],["Monthly","new on the 1st",[["arenas_won_month","Win 40 arenas","12 / 40",30,"10 TLM","60 days left"],["damage_blocked_month","Block 50,000 damage","18,400 / 50,000",37,"600 Shards","29 days left"]]]];t("#qscopes").innerHTML=we.map(([r,a,e])=>`<div class="q"><h5>${r}<small>${a}</small></h5>${e.map(([n,i,s,o,p,d])=>`<div class="qi"><img src="${c}/quests/${n}.webp" alt=""><span><b>${i}</b><small>${s} · ${p} · <em>${d}</em></small><span class="qprog"><i style="width:${o}%"></i></span></span></div>`).join("")}</div>`).join("")+'<p style="grid-column:1/-1;margin:0;font-size:12.5px;color:var(--faint)">Example quests and rewards.</p>';const La=[["Preparing","2 days","#8d9bb8",2,"<b>Preparing.</b> The prize pot is set aside for the week. Sign-up opens next."],["Sign-up","3 days 8 h","#19d3c5",3.33,"<b>Sign-up.</b> Enter your five fighters, crew and weapon. The rest of the week runs without you lifting a finger."],["Draw","2 h","#a67cff",.6,"<b>Draw.</b> Sign-up closes, teams are ranked by team score, the top seeds get their free passes and the opening fights are paired."],["Fights","12 h","#ff6a5c",1,"<b>Fights.</b> Each fight has a set time and plays itself out on the chain. Watch them live or later in the tournament screen. A fight still going after 1,000 blows goes to the higher seed."],["Prizes","then","#f2c35a",1.2,"<b>Prizes.</b> The top four go into the Hall of Fame, WAX and TLM are paid into Rewards, and the next week begins."]];t("#tw").innerHTML=La.map(([r,a,e,n],i)=>`<button data-i="${i}" style="--tc:${e};flex:${n} 1 0"><b>${r}</b><small>${a}</small></button>`).join("");const za=r=>{u("#tw button").forEach((a,e)=>a.classList.toggle("on",e===r)),t("#twnote").innerHTML=La[r][4]};t("#tw").addEventListener("click",r=>{const a=r.target.closest("button");a&&za(+a.dataset.i)}),za(1);const Yr=[["voidwarden_khaured","air",2],["lunatic_human","air",3],["mindblade_khaured","air",1],["astralknight_lopati","metal",0],["hunter_elgem","nature",1]];t("#tfive").innerHTML=Yr.map(([r,a,e],n)=>R({art:r,el:a,lv:10,asc:e},n)).join("");let br=Yr.map(r=>r[2]);const Aa=()=>{const r=br.map(e=>10+10*e),a=r.reduce((e,n)=>e+n,0);t("#tscore").innerHTML=`<div class="five">${Yr.map(([e,n],i)=>`<div>${R({art:e,el:n,lv:10,asc:br[i]},i)}<span class="asc"><button data-i="${i}" data-d="-1" aria-label="Fewer ascensions">−</button><span>✦${br[i]}</span><button data-i="${i}" data-d="1" aria-label="More ascensions">+</button></span><span class="pts5">${r[i]}</span></div>`).join("")}</div>
      <div class="sum"><span>Each fighter: its <b style="font:inherit;color:#fff">level</b> + <b style="font:inherit;color:#ffd979">10 per ascension</b>. Try the buttons.</span><b>${a}</b></div>
      <p style="margin:0;font-size:13.5px;color:var(--dim)">The higher the score, the higher the seed: the top seeds get the free passes, and every round pairs the strongest left with the weakest left. On equal scores, whoever signed up first ranks higher.</p>`};t("#tscore").addEventListener("click",r=>{const a=r.target.closest("button[data-d]");if(!a)return;const e=+a.dataset.i;br[e]=Math.max(0,Math.min(9,br[e]+ +a.dataset.d)),Aa()}),Aa();const Xr=r=>`${c}/avatar/${r}.webp`,Oa={Nova:[1101,120],Ivy:[1105,104],Vex:[1004,96],Kael:[1002,81],Rook:[1003,62]},E=(r,a,e)=>`<div class="pl ${a}"><img src="${Xr(Oa[r][0])}" alt=""><span>${r}</span><em>${e??Oa[r][1]}</em></div>`,kr=(r,a)=>`<div class="mt">${r}<span class="vs">VS</span>${a}</div>`;t("#brk").innerHTML=`<div class="col"><h6>Opening</h6>${E("Nova","pass","FREE PASS")}${E("Ivy","pass","FREE PASS")}${E("Vex","pass","FREE PASS")}${kr(E("Kael","win"),E("Rook","out"))}</div><div class="col"><h6>Semi-finals</h6>${kr(E("Nova","win"),E("Kael","out"))}${kr(E("Ivy","win"),E("Vex","out"))}</div><div class="col"><h6>Final</h6>${kr(E("Nova","win"),E("Ivy","out"))}</div><div class="col"><h6>Champion</h6><div class="champ"><img class="tr" src="${c}/icons/trophy-gold.svg" alt=""><img class="av" src="${Xr(1101)}" alt=""><b>Nova</b><small>Team score 120</small></div></div>`;const ye=[["1st",16,1],["2nd",8,1],["3rd–4th",4,2],["5th–8th",2,4],["9th–16th",1,8]];t("#wax").innerHTML=ye.map(([r,a,e])=>`<div><b>${r}</b><i><u style="width:${a/16*100}%"></u><s>${a} share${a>1?"s":""}${e>1?" each":""}</s></i><em>${a} share${a>1?"s":""}${e>1?" each":""} · <b>${(a/48*100).toFixed(1)}%</b></em></div>`).join("")+'<p style="margin:2px 0 0;font-size:13px;color:var(--faint)">Places are ranked by how far you went. 48 shares in all: the champion takes a third of the pot.</p>';const ke=[["Ivy",1105,2,"silver","Runner-up",70],["Nova",1101,1,"gold","Champion",96],["Kael",1002,3,"bronze","Third",46],["Vex",1004,3,"bronze","Third",46]];t("#podium").innerHTML=ke.map(([r,a,e,n,i,s])=>`<div><img class="tr" src="${c}/icons/trophy-${n}.svg" alt=""><img class="av" src="${Xr(a)}" alt=""><small>${r}</small><u style="height:${s}px">${e}</u></div>`).join(""),t("#tlmpts").innerHTML=[["Out first",0],["1 win",1],["2 wins",2],["3 wins",3]].map(([r,a])=>`<div><i>${Array.from({length:Math.max(1,a*a)},()=>"<u></u>").join("").replace(/<u><\/u>/g,a?"<u></u>":"")}</i><b>${["none","some","more","most"][a]}</b>${r}</div>`).join("")+"",t("#tlmpts").insertAdjacentHTML("afterend",'<p style="margin:8px 0 0;font-size:13px;color:var(--faint)">Every win earns points, and each round you win is worth more than the last. A free pass counts as a win. The TLM pot is shared by points.</p>');const Br=[{key:"dung",name:"Dungeon Wins",icon:"/markers/buildings/dungeon.svg",tlm:"tlmdung",shr:"shrddung",how:"Win dungeons.",t:5278.9,tf:12.3825,s:25768.7,sf:1900},{key:"arena",name:"Arena Wins",icon:"/markers/buildings/arena.svg",tlm:"tlmarena",shr:"shrdarena",how:"Win arenas.",t:3145,tf:16.6032,s:27953.9,sf:2500},{key:"dom",name:"Arena Domination",icon:"/icons/menu/leaderboard.svg",tlm:"tlmarenadom",shr:null,how:"Hold arenas.",t:57033,tf:8.9636,s:0,sf:0}],g=(r,a=0)=>r.toLocaleString("en-US",{maximumFractionDigits:a,minimumFractionDigits:a}),Ma=()=>{t("#pools3").innerHTML=Br.map(r=>`<tr><td><img src="${c}${r.icon}" alt="">${r.name}</td><td><b>${g(r.t/100,1)}</b></td><td>${r.shr?`<b>${g(r.s/100,1)}</b>`:'<span class="no">–</span>'}</td></tr>`).join(""),Ir()},$e=async()=>{const r=a=>fetch("https://wax.greymass.com/v1/chain/get_table_rows",{method:"POST",body:JSON.stringify({code:"pools.ale",scope:"pools.ale",table:a,json:!0,limit:50})}).then(e=>e.json());try{const[a,e]=await Promise.all([r("tlmpools"),r("shardpools")]),n=Date.now();for(const i of Br){const s=a.rows.find(p=>p.pool===i.tlm);if(s){const p=Math.max(0,(Math.min(n,Date.parse(s.fillrate_expiry+"Z"))-Date.parse(s.last_current_update+"Z"))/6e4),d=parseFloat(s.fillrate),l=parseFloat(s.tlm_reserve);i.t=parseFloat(s.tlm_current)+Math.min(l,d*p),i.tf=d}const o=i.shr&&e.rows.find(p=>p.pool===i.shr);o&&(i.s=(o.shard_current+o.fillrate_per_hour*(n-Date.parse(o.last_current_update+"Z"))/36e5)/10,i.sf=o.fillrate_per_hour/10)}Ma()}catch{t("#potlive").textContent="SNAPSHOT"}},Sa=[["19552","Standard Shovel",10,5],["19557","Basic Explosive",191,10],["19567","Large Explosive",367,122],["19576","Quantum Drill",1e3,125],["19579","AI Excavator",2037,2037]];let Gr=2;t("#tools").innerHTML=Sa.map(([r,a,e],n)=>`<button data-i="${n}"><img src="${c}/cards/${r}.webp" alt=""><span><b>3× ${a}</b><small>${g(e*3)} power</small></span></button>`).join("");const Ir=()=>{if(!t("#vsrow"))return;u("#tools button").forEach((d,l)=>d.classList.toggle("on",l===Gr));const r=+t("#bst").value/10;t("#bstv").textContent="×"+r.toFixed(1);const[,,a,e]=Sa[Gr],n=r/10,i=Math.round(a*3*n*2+1),s=Math.max(1,Math.round((a*3*n*2+1)*.1)),o=Br[1],p=(d,l,b,m)=>{const O=1e4/m,v=O<=1?`<b>${g(1/O,1)} mines</b> per win`:`<b>${g(Math.ceil(O))} wins</b> per mine`;return`<div class="rw-row ${d}"><span class="who"><img src="${c}/icons/${l}" alt="">${b}</span><span class="pw">${g(m)}<small>power a win</small></span><span class="bar"><u style="width:${Math.min(100,m/1e4*100)}%"></u></span><span class="out">${v}</span></div>`};t("#vsrow").innerHTML=p("","account-trial.svg","Trial",s)+p("leg","account-legend.svg","Legend Pass",i),t("#rwpays").innerHTML=`One mine of Arena Wins pays <b>${g(o.t/100,1)} TLM</b> and <b>${g(o.s/100,1)} Shards</b> right now. The bar shows how much of one mine a single win fills.`};t("#tools").addEventListener("click",r=>{const a=r.target.closest("button");a&&(Gr=+a.dataset.i,Ir())}),t("#bst").oninput=Ir,Ma(),$e(),(async()=>{try{const r=new Date(Date.now()-6048e5).toISOString();let a=0;for(let e=0,n=0;n<5;n++,e+=1e3){const s=(await fetch(`https://wax.eosusa.io/v2/history/get_actions?account=pools.ale&filter=alien.worlds:transfer&transfer.from=rewards.ale&after=${r}&limit=1000&skip=${e}&sort=asc`).then(o=>o.json())).actions||[];if(a+=s.filter(o=>o.act.data.from==="rewards.ale"&&o.act.data.to==="pools.ale").reduce((o,p)=>o+parseFloat(p.act.data.quantity),0),s.length<1e3)break}a>0&&(t("#inTlm").textContent=g(a))}catch{}try{const a=(await fetch("https://wax.greymass.com/v1/chain/get_table_rows",{method:"POST",body:JSON.stringify({code:"pools.ale",scope:"pools.ale",table:"shardpools",json:!0,limit:50})}).then(e=>e.json())).rows.reduce((e,n)=>e+Number(n.fillrate_per_hour||0),0)*168/10;a>0&&(t("#inShr").textContent=g(a))}catch{}})();const $r={Common:{Stone:12,Gold:27,Stardust:60},Rare:{Stone:90,Gold:203,Stardust:450,XDimension:315,Antimatter:1035},Epic:{Stone:250,Gold:563,Stardust:1250,XDimension:875,Antimatter:2875},Legendary:{Stone:675,Gold:1519,Stardust:3375,XDimension:2363,Antimatter:7763},Mythical:{Stone:3975,Gold:8944,Stardust:19875,XDimension:13913,Antimatter:45713}},ja=["Stone","Gold","Stardust","XDimension","Antimatter"],mr={crew:["Crew","crew.worlds","141566",5475272],tool:["Tools","tool.worlds","19576",3823743],arms:["Weapons","arms.worlds","19582",2373323]};let J=["Legendary","Stone"],Ur="crew";t("#fmgrid").innerHTML=`<tr><th>Rarity</th>${ja.map(r=>`<th><span class="full">${r==="XDimension"?"X-Dim":r}</span><span class="abbr">${{Stone:"Sto",Gold:"Gold",Stardust:"Star",XDimension:"X-D",Antimatter:"Anti"}[r]}</span></th>`).join("")}</tr>`+Object.keys($r).map(r=>`<tr><td class="r">${r}</td>${ja.map(a=>$r[r][a]?`<td><button data-r="${r}" data-h="${a}">${g($r[r][a])}</button></td>`:"<td><button disabled>–</button></td>").join("")}</tr>`).join("");const ir=()=>{t("#fmpools").innerHTML=Object.values(mr).map(([l,,b,m])=>`<tr><td><img src="${c}/cards/${b}.webp" alt="" style="width:20px;height:auto;border-radius:3px">${l}</td><td><b>${g(m)}</b></td></tr>`).join(""),u("#fmgrid button[data-r]").forEach(l=>l.classList.toggle("on",l.dataset.r===J[0]&&l.dataset.h===J[1])),u("#fmpool button").forEach(l=>l.classList.toggle("on",l.dataset.p===Ur));const r=+t("#fmn").value,a=+t("#fmd").value;t("#fmnv").textContent=r,t("#fmdv").textContent=a;const e=$r[J[0]][J[1]]*r,n=e*a/1e7,i=Math.min(n,.01),s=n>=.01,[o,,,p]=mr[Ur],d=Math.ceil(1e5/e);t("#fmout").innerHTML=`<small>This claim pays</small>
      <span class="big"><img src="${c}/icons/credits.svg" alt="">${g(p*i)}</span>
      <span class="bar${s?" cap":""}"><u style="width:${i/.01*100}%"></u></span>
      <p>${r} × ${J[0]} ${J[1]} = weight <b>${g(e)}</b>. After ${a} day${a>1?"s":""} that's <b>${(i*100).toFixed(3)}%</b> of the ${o} pool${s?": <b>the 1% cap</b>. Claim now, waiting adds nothing.":`. The 1% cap is reached after ${g(d)} days.`}</p>`};t("#fmgrid").addEventListener("click",r=>{const a=r.target.closest("button[data-r]");a&&(J=[a.dataset.r,a.dataset.h],ir())}),t("#fmpool").addEventListener("click",r=>{const a=r.target.closest("button");a&&(Ur=a.dataset.p,ir())}),t("#fmn").oninput=ir,t("#fmd").oninput=ir,ir(),fetch("https://wax.greymass.com/v1/chain/get_table_rows",{method:"POST",body:JSON.stringify({code:"farm.ale",scope:"farm.ale",table:"pools",json:!0,limit:20})}).then(r=>r.json()).then(r=>{for(const a of Object.keys(mr)){const e=r.rows.find(n=>n.schema===mr[a][1]);e&&(mr[a][3]=e.current_size)}ir()}).catch(()=>{});const Te=[["Common",0],["Rare",2e4],["Epic",4e4],["Legendary",6e4]];let Ea=1;const _a=()=>{t("#ldcost").innerHTML=Te.map(([r,a],e)=>`<button data-i="${e}" class="${e===Ea?"on":""}"><small>${r} land</small><b><img src="${c}/icons/credits.svg" alt="">${g(69999-a)}</b><span>${a?g(a)+" off":"full price"}</span></button>`).join("")};t("#ldcost").addEventListener("click",r=>{const a=r.target.closest("button");a&&(Ea=+a.dataset.i,_a())}),_a();const Tr={wax:["WAX","wax-coin.webp",1e8],tlm:["TLM","tlm.svg",1e4],shards:["Shards","shards.svg",10]},Ca=[{requirements:"Distance travelled",requirement_amount:22e3,total_gems:13080,reward_type:"wax",prize:5946,status:"live",left:"7 h"},{requirements:"Dungeons won",requirement_amount:150,total_gems:6e3,reward_type:"tlm",prize:4200,status:"live",left:"19 h"},{requirements:"Damage resisted",requirement_amount:25e3,total_gems:0,reward_type:"shards",prize:6e4,status:"soon",left:"7 h"}],Le=()=>{t("#cdlist").innerHTML=Ca.map(r=>{const[a,e,n]=Tr[r.reward_type]||Tr.tlm,i=r.prize,s=r.status==="live"?`<span><b>${g(r.total_gems)}</b> gems in</span><span>ends in ${r.left}</span>`:`<span class="soon">Starts in ${r.left}</span>`;return`<div class="cd-row"><img src="${c}/icons/${e}" alt=""><div><span class="pz">${g(i,i<100?2:0)}<small>${a} prize</small></span><div class="rq">Needs <b>${g(r.requirement_amount)} ${r.requirements.toLowerCase()}</b></div></div><div class="st">${s}</div></div>`}).join(""),Kr()},Kr=()=>{const r=Ca[0],[a,e]=Tr[r.reward_type]||Tr.tlm,n=r.prize,i=+t("#cy").value,s=+t("#co").value,o=i/(i+s);t("#cyv").textContent=g(i),t("#cov").textContent=g(s),t("#cdbar").style.width=(o*100).toFixed(2)+"%",t("#cdshare").innerHTML=`<img src="${c}/icons/${e}" alt="">${g(n*o,2)} ${a}`,t("#cdpct").textContent=`${(o*100).toFixed(1)}% of the prize`,t("#cdnote").innerHTML=`Prize <b>${g(n,0)} ${a}</b> × your gems ÷ all gems. Each gem is worth <b>${g(n/(i+s),4)} ${a}</b> in this example.`};t("#cy").oninput=Kr,t("#co").oninput=Kr,Le();const Vr={art:"lunatic_human",el:"fire",lv:7,asc:1},ze=()=>[12,30,52,70,86].map((r,a)=>`<span class="mote" style="left:${r}%;animation-delay:${(a*.42).toFixed(2)}s"></span>`).join(""),sr=(r,a,e,n=Vr.lv)=>R({...Vr,lv:n},0,r).replace("</button>",(r.includes("up")?ze():"")+(a?`<span class="tag ${e}">${a}</span>`:"")+"</button>"),Pa=[["","","","Ready","nothing to do","<b>Ready.</b> Paid, free and fighting fit: pick it for any fight."],["over","Payday","payday","Payday","red rim, pulsing","<b>Payday overdue.</b> It can't fight or be listed until you pay it in My Fighters. Left unpaid for about 90 days, it's deleted."],["up","Level up","lvlup","Level up","green, glowing","<b>Level waiting.</b> Its XP strip is full: level it up for credits to make it stronger."],["maxed","","","Max level","full green strip","<b>Level 10, the top.</b> The strip stays full and green; it can't level any further, but it can ascend."],["iron","Market","market","Busy","ribbon says where","<b>Busy.</b> The ribbon says where: Market, Arena, Dungeon or Tourney. It comes back when that's over."]];let Qr=1;const Ha=()=>{t("#kfstates").innerHTML=Pa.map(([r,a,e,n,i],s)=>`<figure data-i="${s}" class="${s===Qr?"on":""}">${sr(r,a,e,r==="maxed"?10:Vr.lv)}<figcaption><b>${n}</b><small>${i}</small></figcaption></figure>`).join(""),t("#kfwhat").innerHTML=Pa[Qr][5]};t("#kfstates").addEventListener("click",r=>{const a=r.target.closest("figure");a&&(Qr=+a.dataset.i,Ha())}),Ha();const Wa=()=>{const r=+t("#kfd").value;t("#kfdv").textContent=r;const a=r>=30,e=r>=120,n=Math.floor(Math.min(r,30)/30*999+1);t("#kfpaycard").innerHTML=e?sr("gone","Deleted","payday"):a?sr("over","Payday","payday"):sr("","",""),t("#kfout").innerHTML=e?'<span class="st" style="color:#ff5a6a">Deleted</span><span>Unpaid for 90 days after its payday: the fighter is gone for good.</span>':a?`<span class="st" style="color:#ff5a6a">Can't fight</span><span>Pay <b>${g(n)}</b> credits to bring it back. Deleted in ${120-r} days.</span>`:`<span class="st" style="color:var(--green)">Fighting</span><span>Paying now costs <b>${g(n)}</b> credits. Payday in ${30-r} days.</span>`};t("#kfd").oninput=Wa,Wa();const Fa=()=>{const r=+t("#lv").value,a=Math.pow(1.15,r);t("#lvv").textContent=r,t("#lvmul").textContent="×"+a.toFixed(2),t("#lvex").textContent=`a 100-damage roll hits for ${Math.round(100*a)}`,t("#kflvcard").innerHTML=r>=10?sr("maxed","","",10):sr("up","Level up","lvlup",r)};t("#lv").oninput=Fa,Fa();const A={art:"arcanist_altan",el:"air",race:"Altan",lv:10,asc:4},or=[{art:"arcanist_altan",el:"fire",race:"Altan",lv:6},{art:"arcanist_human",el:"air",race:"Human",lv:4},{art:"arcanist_robotron",el:"metal",race:"Robotron",lv:8,sac:1},{art:"arcanist_elgem",el:"nature",race:"Elgem",lv:5},{art:"arcanist_altan",el:"air",race:"Altan",lv:7},{art:"hunter_altan",el:"air",race:"Altan",lv:9,other:1}],lr=[["Same race","Another Altan",r=>r.race===A.race],["Same element","Another Air fighter",r=>r.el===A.el],["Sacrifice ability",'Has "Sacrifice"',r=>!!r.sac]];let h=[],L="pick",Lr=[],dr=null,Ra="";const Na=()=>{const r=h.map(n=>or[n]);for(const n of[0,1,2])for(const i of[0,1,2])for(const s of[0,1,2])if(!(new Set([n,i,s]).size<3||!r[n]||!r[i]||!r[s])&&lr[0][2](r[n])&&lr[1][2](r[i])&&lr[2][2](r[s]))return[h[n],h[i],h[s]];const a=new Set,e=[null,null,null];return lr.forEach(([,,n],i)=>{const s=h.find(o=>!a.has(o)&&n(or[o]));s!==void 0&&(e[i]=s,a.add(s))}),e},Z=(r,a)=>r+Math.random()*(a-r),Ae=[()=>{const r=Z(.5,1.5);return["Damage","+"+r.toFixed(1),`≈ +${(r*4.05).toFixed(1)} in a level-10 fight`]},()=>{const r=Z(1,2.5);return["Health","+"+r.toFixed(1),`≈ +${(r*4.05).toFixed(1)} in a level-10 fight`]},()=>["Cooldown","−"+Z(.5,1.5).toFixed(1),"strikes more often"],()=>["Wind-up","−"+Z(1.5,5).toFixed(1),"strikes first sooner"],()=>["Taunt","+"+Z(2,5).toFixed(1),"draws more blows"],()=>["Taunt","−"+Z(.5,2).toFixed(1),"draws fewer blows"]],Oe=["Gem","Metal","Air","Fire","Nature","Neutral"],Da=()=>Array.from({length:3},()=>Math.random()<.8?Ae[Math.floor(Math.random()*6)]():(()=>{const r=Oe[Math.floor(Math.random()*6)];return[r+" resistance","+"+Z(1.5,5).toFixed(1)+"%","takes less from "+r]})()),zr=()=>{const r=Na(),a=r.every(d=>d!==null),e=(d,l,b="")=>R({art:d.art,el:d.el,lv:d.lv,asc:d.asc},l,b);t("#ashero").className="as-hero"+(L==="done"?" glow":""),t("#ashero").innerHTML=e(A,0)+`<small>Altan · Air · Level 10 · ✦${A.asc}${L==="done"?`<br><b style="color:#ffd979">${Ra}</b>`:""}</small>`,t("#assocks").innerHTML=lr.map(([d,l],b)=>`<div class="as-sock${r[b]!==null&&L!=="done"?" ok":""}">${r[b]!==null&&L!=="done"?e(or[r[b]],r[b]):'<span class="slot">+</span>'}<div><b>${d}</b><span>${l}</span></div></div>`).join("");const n=L==="done"?new Set(r):new Set;t("#asroster").innerHTML=or.map((d,l)=>`<div>${e(d,l,(h.includes(l)&&!n.has(l)?"sacd":"")+(n.has(l)?" gone":"")).replace("</button>",h.includes(l)&&!n.has(l)?'<span class="tag payday">Sacrifice</span></button>':"</button>")}<small>${d.art.startsWith("hunter")?"Hunter":"Arcanist"} · ${d.race} · ${d.el[0].toUpperCase()+d.el.slice(1)}${d.sac?"<br><i>Sacrifice</i>":""}</small></div>`).join("");const i=`<img src="${c}/icons/credits.svg" alt="">`;let s="",o="";L==="pick"?(s=a?"<b>All three slots filled.</b> Ascend to see your upgrades.":h.length===3?"<b>These three don't cover all three slots.</b> Swap one out.":`Pick ${3-h.length} more. Each one has to fill a different slot.`,o=`<button class="btn gold" id="asgo" ${a?"":"disabled"}>Ascend · ${i} 999</button>`):L==="offers"?(s="<b>Three random upgrades.</b> Take one: the other two are lost. Or re-roll all three.",o=`<button class="btn" id="asroll">Re-roll · ${i} 499</button>`):(s=`<b>Ascended to ✦${A.asc}.</b> The three sacrifices are gone. ${A.asc>=5?'<b style="color:#ffd979">Its hidden ability is now open: see below.</b>':`${5-A.asc} more to open its hidden ability.`}`,o='<button class="btn" id="asagain">Try again</button>'),t("#asact").innerHTML=o+`<span class="msg">${s}</span>`;const p=A.asc>=5;t("#as5").classList.toggle("open",p),t("#as5pips").innerHTML=[1,2,3,4,5].map(d=>`<span class="${d===5?"five ":""}${d<=A.asc?"on":""}">✦${d}</span>`).join(""),t("#as5ab").innerHTML=`<span class="rib"><i>Rare</i><i class="lock">${p?"Unlocked":"Locked"}</i></span><span class="lockicon">${p?"🔓":"🔒"}</span><b>Group Buff: Air Damage</b><span>Before combat, increases allied air damage by 6%</span><span style="font-size:12.5px">${p?"Active in every fight from now on.":`Opens at ✦5: this fighter is at ✦${A.asc}.`}</span>`,t("#asoffers").innerHTML=L==="pick"?"":Lr.map(([d,l,b],m)=>`<button class="as-offer${dr===m?" taken":dr!==null?" lost":""}" data-i="${m}"><small>${d}</small><b>${l}</b><span>${b}</span></button>`).join("")};t("#asroster").addEventListener("click",r=>{if(L!=="pick")return;const a=r.target.closest(".rc");if(!a)return;const e=+a.dataset.i;if(or[e].other){t("#asact .msg").innerHTML="<b>That's a Hunter.</b> Sacrifices must be the same class as your fighter: Arcanists only.";return}if(!h.includes(e)){if(h.length>=3){t("#asact .msg").innerHTML="<b>All three are picked.</b> Tap one of them to take it back.";return}const n=i=>{const s=h;h=i;const o=Na().filter(p=>p!==null).length;return h=s,o};if(n([...h,e])<=n(h)){const i=or[e],s=lr.filter(([,,o])=>o(i)).map(([o])=>o.toLowerCase());t("#asact .msg").innerHTML=s.length?`<b>That slot is already filled.</b> This one only counts as ${s.join(" or ")}.`:"<b>This one doesn't fit any slot.</b> It isn't an Altan, isn't Air and has no Sacrifice ability.",t(`#asroster .rc[data-i="${e}"]`).classList.add("shake");return}}h=h.includes(e)?h.filter(n=>n!==e):[...h,e],zr()}),t("#asact").addEventListener("click",r=>{const a=r.target.closest("button");!a||a.disabled||(a.id==="asgo"&&(L="offers",Lr=Da(),dr=null),a.id==="asroll"&&(Lr=Da()),a.id==="asagain"&&(L="pick",h=[],dr=null,A.asc=4),zr())}),t("#asoffers").addEventListener("click",r=>{const a=r.target.closest(".as-offer");if(!a||L!=="offers")return;dr=+a.dataset.i;const[e,n]=Lr[dr];Ra=`${n} ${e.toLowerCase()}`,A.asc+=1,L="done",zr()}),zr();const Me={start:20};let f={cur:20,bids:0,top:null,end:48,t:20};const Ar=()=>Math.max(f.cur+2,Math.trunc(f.cur*1.1)),Se=()=>{f={cur:Me.start,bids:0,top:null,end:48,t:20},t("#mkt").value=20},je=r=>{if(f.t>=f.end)return;const a=f.top;f.cur=(f.bids,Ar()),f.bids++,f.top=r;const e=f.end-f.t<12;return e&&(f.end=f.t+12),{prev:a,late:e}},Or=()=>`<img src="${c}/icons/gems.svg" alt="">`,hr=r=>{const a=f.t>=f.end,e=72;t("#mkcard").innerHTML=R({art:"mindblade_khaured",el:"gem",lv:9,asc:1},0,a&&f.top?"picked":"").replace(/<span class="tag team">In team<\/span>/,a&&f.top?`<span class="tag ${f.top==="you"?"team":"payday"}">Sold</span>`:"");const n=Math.max(0,f.end-f.t);t("#mkstats").innerHTML=`<div><small>${f.bids?"Top bid":"Starts at"}</small><b>${Or()}${g(f.cur)}</b></div><div class="${f.top==="you"?"you":f.top?"rival":""}"><small>Top bidder</small><b>${f.top==="you"?"You":f.top?"Rival":"–"}</b></div><div><small>Next bid</small><b>${a?"–":Or()+g(Ar())}</b></div><div><small>${a?"Status":"Ends in"}</small><b>${a?"Ended":n+" h"}</b></div>`,t("#mkzone").style.left=Math.max(0,f.end-12)/e*100+"%",t("#mkzone").style.width=12/e*100+"%",t("#mkend").style.left=f.end/e*100+"%",t("#mkend").textContent="Ends "+f.end+"h";let i=r||"";r||(a?i=f.top==="you"?`<b>You won it</b> for ${g(f.cur)} gems. The fighter joins your roster.`:f.top?`<b>The rival won</b> at ${g(f.cur)} gems. Your gems came back when you were outbid.`:"<b>No bids.</b> With Keep listed ticked, it stays up as a Buy now at 20 gems until its payday.":i=f.top==="you"?`<b>You're on top.</b> Your ${g(f.cur)} gems are held until you win or get outbid.`:"Place a bid, or drag the clock along the timeline. The red zone is the last 12 hours."),t("#mkact").innerHTML=`<button class="btn gold" id="mkbid" ${a||f.top==="you"?"disabled":""}>Bid ${Or()} ${g(Ar())}</button><button class="btn" id="mkrival" ${a?"disabled":""}>A rival bids</button><button class="btn" id="mkreset">Reset</button><span class="msg">${i}</span>`};t("#mkact").addEventListener("click",r=>{const a=r.target.closest("button");if(!a||a.disabled)return;if(a.id==="mkreset")return Se(),hr();const e=a.id==="mkbid"?"you":"rival",n=je(e);if(!n)return hr();const i=n.late?` It came in the last 12 hours, so the auction now ends at <b>${f.end}h</b>.`:"";hr(e==="you"?`<b>You bid ${g(f.cur)} gems.</b> They're held while you're on top.${i}`:n.prev==="you"?`<b>Outbid!</b> The rival bid ${g(f.cur)} gems and yours came straight back.${i}`:`<b>A rival bid ${g(f.cur)} gems.</b>${i}`)}),t("#mkt").oninput=()=>{f.t=Math.min(+t("#mkt").value,72),hr()},hr();const qa=()=>{const r=+t("#mkp").value,a=Math.max(1,Math.trunc(r*.15)),e=r>a?r-a:r;t("#mkpv").textContent=g(r),t("#mkbill").innerHTML=`<div><span>Sold for</span><b>${g(r)}</b></div><div><span>Sale fee (15%)</span><b>−${g(a)}</b></div><div><span>Listing fee, paid up front</span><b>−1</b></div><div class="tot"><span>You get</span><b>${Or()} ${g(e)}</b></div>`};t("#mkp").oninput=qa,qa(),t("#aschips").innerHTML=["Travelling","Dungeons and arenas","Your fighters","Quests","Rewards","Market","Shop (gems, credits)","Farming (claims)","Ascension","Candle","Lands and buildings","Tournament","CPU","Account settings"].map(r=>`<span>${r}</span>`).join("");const Ya=[["leg.one","1 month",999,1],["leg.three","3 months",2499,3],["leg.six","6 months",3999,6]];let Jr=2;const Xa=()=>{t("#lpplans").innerHTML=Ya.map(([e,n,i,s],o)=>{const p=i/s,d=Math.round((1-p/999)*100);return`<button class="lp-plan${o===Jr?" on":""}" data-i="${o}">${d?`<i>Save ${d}%</i>`:""}<img src="${c}/shop/${e}.webp" alt=""><div><small>${n}</small><b><img src="${c}/icons/gems.svg" alt="">${g(i)}</b><span>${g(p)} gems a month</span></div></button>`}).join("");const[,r,a]=Ya[Jr];t("#lpnote").innerHTML=`<b style="color:#fff">${r} for ${g(a)} gems.</b> Buying more adds to the time you have left.`};t("#lpplans").addEventListener("click",r=>{const a=r.target.closest(".lp-plan");a&&(Jr=+a.dataset.i,Xa())}),Xa();const Ee=[["gem.small","Pack S",100,49],["gem.medium","Pack M",1100,499],["gem.large","Pack L",12500,4999],["gem.giant","Pack XL",14e4,49999]];t("#gempacks").innerHTML=Ee.map(([r,a,e,n],i)=>{const s=Math.round((e/n/2.0408163265306123-1)*100);return`<div class="${i===3?"best":""}">${i===3?`<i>Best value · +${s}%</i>`:s>0?`<i>+${s}% gems</i>`:""}<img class="art" src="${c}/shop/${r}.webp" alt=""><small>${a}</small><b><img src="${c}/icons/gems.svg" alt="">${g(e)}</b><span><img src="${c}/icons/wax-coin.webp" alt=""> ${g(n)} WAX</span></div>`}).join("");const _e=[["Age","Fighters","/icons/stats/health.svg","upkeep","A bonus or penalty on health and damage that fades over time and with every win."],["Arena","Fighting","/markers/buildings/arena.svg","arenas","A building where you beat the team other trainers left. Win, and one of your fighters joins its defence."],["Arena Domination","Rewards","/icons/menu/leaderboard.svg","rewards","A TLM pool you fill by holding arenas with your fighters."],["Ascension","Fighters","/icons/menu/ascension.svg","ascension","Sacrificing three same-class fighters to give a level-10 fighter a permanent upgrade. Shown as ✦."],["Auto-sign","Account","/icons/menu/account.svg","account","Lets the everyday actions you choose sign themselves, without a wallet pop-up."],["Boost","World","/markers/buildings/dungeon-r3.svg","lands","A building's strength, ×0 to ×10. Higher boost, bigger rewards there. It fades with time and use."],["Candle","Rewards","/icons/menu/candle.svg","candle","Missions with a fixed prize, split by how many gems each trainer put in."],["Cooldown","Fighting","/icons/stats/attackspeed.svg","fight","The time between a fighter's blows. Lower is better."],["CPU","Account","/icons/menu/account.svg","account","The network power every action uses. Legend trainers get 25 free top-ups a week."],["Credits","Currencies","/icons/credits.svg","energy","The game's working money: paydays, level-ups, ascension, boosts and energy."],["Difficulty","Fighting","/markers/buildings/dungeon.svg","dungeons","How hard a dungeon fight is. Higher pays more Reward Power and XP."],["Energy","Currencies","/icons/energy.svg","energy","What almost every action costs. It never refills by itself: claim the daily flask."],["Farming","Rewards","/icons/menu/farming.svg","farming","Staking Alien Worlds cards to claim credits from three pools."],["Free pass","Fighting","/icons/menu/tournament.svg","tournament","A top tournament seed skipping the opening round. It counts as a win."],["Gems","Currencies","/icons/gems.svg","shop","The premium currency, bought with WAX."],["Hall of Fame","Fighting","/icons/trophy-gold.svg","tournament","Where each tournament's champion, runner-up and two semi-finalists are kept for good."],["Legend Pass","Account","/icons/account-legend.svg","shop","The premium pass: 10× Reward Power, full prizes, 1,000 energy a day and free CPU."],["Level","Fighters","/icons/stats/damage.svg","upkeep","A fighter's rank, 1 to 10. Each level makes health and damage stronger."],["Locked ability","Fighters","/icons/menu/ascension.svg","ascension","A fighter's hidden third ability. It opens at ✦5."],["Mine","Rewards","/icons/tlm.svg","rewards","Spending a full Reward Power bar to take 1% of a pool, straight to your wallet."],["NFT fighter","Fighters","/icons/add-fighter.svg","squad","Your sixth fighter, built from one Alien Worlds crew card and one weapon card."],["Objective","Fighters","/markers/buildings/tavern.svg","recruit","A tavern's wish, met by showing an Alien Worlds card. Each one takes energy off the hire."],["Payday","Fighters","/icons/credits.svg","upkeep","A fighter's wages, up to 1,000 credits every 30 days. Overdue: it can't fight."],["Prize pool","Rewards","/icons/menu/rewards.svg","rewards","The TLM and Shards your mines are paid from. Shared by every trainer and refilled all the time."],["Resistance","Fighting","/icons/elements/fire.svg","fight","Cuts the damage of one element's blows, up to 80%."],["Reward Power","Rewards","/icons/menu/rewards.svg","rewards","What every win banks. A full bar of 10,000 is one mine."],["Sacrifice","Fighters","/icons/menu/ascension.svg","ascension","An ability some fighters have. Ascension needs one sacrifice that has it."],["Shards","Currencies","/icons/shards.svg","energy","Alien Worlds shards, spent at the AW Outpost."],["Taunt","Fighting","/icons/stats/taunt.svg","fight","Draws enemy blows. It drops a little each time the fighter is hit."],["TLM","Currencies","/icons/tlm.svg","rewards","Trilium, the main reward. It goes straight to your wallet."],["Trainer","Account","/icons/menu/account.svg","trainer","You: the player who recruits fighters and sends them into fights."],["Trial","Account","/icons/account-trial.svg","shop","Playing without a Legend Pass. Most rewards are a tenth."],["WAX","Currencies","/icons/wax-coin.webp","shop","The blockchain's coin. Buys gems and Alien Worlds cards; some prizes pay it."],["Weather","World","/icons/weather.png","map","A land's daily roll that can raise or lower stats, for both teams alike."],["Wind-up","Fighting","/icons/stats/initiative.svg","fight","How soon a fighter strikes first. Lower is better."]],Ce=["All","Currencies","Fighters","Fighting","Rewards","World","Account"];let Mr="All",Ba="";const Pe=r=>r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Sr=(r=Ba)=>{Ba=r;const a=r?new RegExp("("+Pe(r)+")","ig"):null,e=_e.filter(([i,s,,,o])=>(Mr==="All"||s===Mr)&&(!r||(i+" "+o).toLowerCase().includes(r.toLowerCase())));let n="";for(const[i,s,o,p,d]of e){i[0].toUpperCase();const l=P.getElementById(p);n+=`<a href="#${p}"><img src="${c}${o}" alt=""><span><b>${a?i.replace(a,"<mark>$1</mark>"):i}</b>${a?d.replace(a,"<mark>$1</mark>"):d}<small>${l?l.querySelector("h2").textContent:s} →</small></span></a>`}t("#gloss").innerHTML=n||'<p class="gl-none">Nothing in the glossary for that. Try another word.</p>'};t("#glcats").innerHTML=Ce.map(r=>`<button data-c="${r}" class="${r===Mr?"on":""}">${r}</button>`).join(""),t("#glcats").addEventListener("click",r=>{const a=r.target.closest("button");a&&(Mr=a.dataset.c,u("#glcats button").forEach(e=>e.classList.toggle("on",e===a)),Sr())}),t("#glq").addEventListener("input",r=>Sr(r.target.value.trim())),Sr(),t("#q").addEventListener("input",r=>{const a=r.target.value.trim().toLowerCase();Sr(a);for(const e of u("section.ch")){const n=!a||e.id==="glossary"||e.textContent.toLowerCase().includes(a);e.classList.toggle("hide",!n);const i=t(`.toc a[data-id="${e.id}"]`);i&&(i.style.opacity=n?1:.35)}for(const e of u(".part")){let n=e.nextElementSibling,i=!1;for(;n&&!n.classList.contains("part");)n.tagName==="SECTION"&&!n.classList.contains("hide")&&(i=!0),n=n.nextElementSibling;e.classList.toggle("hide",!i)}});const He=[[/Legend Pass(?:es)?/g,"account-legend.svg"],[/\b[Cc]redits\b/g,"credits.svg"],[/\b[Gg]ems\b|\b[Gg]em(?= fee)/g,"gems.svg"],[/\b[Ee]nergy\b/g,"energy.svg"]],Ga="script, style, title, svg, input, textarea, .btn, #gloss, .gl-cats, .ic, .toc, .coin, .coinbox h3, .search, .legcta b, .rw-leg b, .rw-row .who, .lp-plans, .lp-perks, .gp, .sh-more li, .tv, .as-chips",Ia=r=>{if(!r||r.nodeType===1&&r.closest(Ga))return;const a=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&!n.parentElement.closest(Ga)&&/Legend Pass|redits|ems|em fee|nergy/.test(n.data)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),e=[];for(;a.nextNode();)e.push(a.currentNode);for(const n of e){const i=[];for(const[l,b]of He)for(const m of n.data.matchAll(l))i.push([m.index,m[0],b]);if(!i.length)continue;i.sort((l,b)=>l[0]-b[0]);let s=n.previousSibling;for(;s&&s.nodeType===3&&!s.data.trim();)s=s.previousSibling;const o=s&&s.nodeName==="IMG"&&!n.data.slice(0,i[0][0]).trim(),p=document.createDocumentFragment();let d=0;i.forEach(([l,b,m],O)=>{if(!(l<d)){if(p.append(n.data.slice(d,l)),O===0&&o){const v=document.createElement("span");v.className="ic",v.textContent=b,p.append(v)}else{const v=document.createElement("span");v.className="ic",v.innerHTML=`<img src="${c}/icons/${m}" alt="">${b}`,p.append(v)}d=l+b.length}}),p.append(n.data.slice(d)),n.replaceWith(p)}};Ia(X);const Ua=new MutationObserver(r=>{for(const a of r)for(const e of a.addedNodes)Ia(e.nodeType===3?e.parentElement:e)});return Ua.observe(X,{childList:!0,subtree:!0}),()=>{for(const r of B)r();for(const r of G)window.clearTimeout(r),window.clearInterval(r);Ua.disconnect()}}function rt(){const P=Ja(H=>H.player),c=Ja(H=>H.account),X=ta.useRef(null),B=!!P,G=P?"/map":c?"/signup":"/connect",rr=P?{to:"/map",label:"Back to game"}:{to:"/",label:"Home"};return ta.useEffect(()=>{document.title="Trainer's guide | Alien Legends",window.scrollTo(0,0)},[]),ta.useEffect(()=>{const H=X.current;if(!H)return;const N=H.shadowRoot??H.attachShadow({mode:"open"}),I=Za("/assets").replace(/\/$/,"");N.innerHTML=`<style>${Be.split("%A%").join(I)}</style>${Ge.split("%A%").join(I)}`,N.querySelector(".gx")?.classList.toggle("ingame",B);const D=Ie(N,I);return()=>{D(),N.innerHTML=""}},[B]),C.jsxs("div",{className:`guide${B?" guide--ingame":""}`,children:[!B&&C.jsxs("header",{className:"guide__bar",children:[C.jsxs(na,{to:rr.to,className:"guide__back","aria-label":rr.label,children:[C.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:C.jsx("path",{d:"M15 5l-7 7 7 7"})}),C.jsx("span",{children:rr.label})]}),C.jsx(na,{to:"/",className:"guide__logo","aria-label":"Alien Legends home",children:C.jsx("img",{src:Za("/assets/logo.webp"),alt:"Alien Legends",width:337,height:152,decoding:"async"})}),C.jsx(na,{to:G,className:"btn btn--primary guide__play",children:"Play"})]}),C.jsx("div",{ref:X})]})}export{rt as default};
