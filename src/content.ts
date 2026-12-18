/**
 * All copy and links. `en` and `th` share one shape, so a missing line fails the type check.
 * Code, service names and product names stay in English.
 */

export const links = {
  github: "https://github.com/xprgroupcorporation/MASFramework",
  releases: "https://github.com/xprgroupcorporation/MASFramework/releases/latest",
  discord: "https://discord.gg/YqbkxwRKgW",
  handbook: "https://canva.link/y5f98pi02r9isz0",
  xpr: "https://xpr.xprgroupcorporation.workers.dev",
} as const;

/** Check these before each release. */
export const versions = { framework: "v2.1.0", plugin: "v0.9.0L" };

/** Experiment of 2026-12-18 (RESULTS.md). Sky Obby rows are [tokens, model calls, lines]. */
export const result = {
  obby: { zero: [628_980, 41, 366], skill: [532_339, 26, 239] },
  dodge: { no: 819_576, yes: 309_925 },
  coin: { no: 1_005_091, yes: 265_547 },
};

export const levels = [
  { id: 1, name: "Exotic", at: 0 },
  { id: 2, name: "Passionate", at: 0.34 },
  { id: 3, name: "Revolutionize", at: 0.68 },
] as const;

const en = {
  skip: "Skip intro",
  introLabel: "XPR formula intro",
  skipToContent: "Skip to content",
  switchTo: "EN / ไทย: เปลี่ยนเป็นภาษาไทย",
  gauge: "Page progress",
  newTab: "opens in a new tab",
  back: "Back to MAS",
  levels: ["Modular", "Scalable", "MAS"],
  nav: ["Home", "For you", "Inside", "Start", "Research", "Games", "Versions", "Tools", "Add-ons", "Links"],
  hero: {
    label: "Free Roblox framework",
    line: "Got a game idea? Skip the setup.",
    sub: "A free starter kit for Roblox games. Saving, spawning, zones and networking are already built. You make the fun part.",
    start: "Download free",
    release: "See how it works",
    shot: "AOT: New Hope V3, built on MAS",
  },
  kick: { why: "Who", start: "How", inside: "What you get", research: "Tested", built: "Proof", history: "Our path", tools: "Plugin", addons: "Optional · Work in progress", resources: "More" },
  why: {
    title: "Who's it for?",
    people: [
      { who: "You have an idea", text: "Characters, saving, camera and UI are already built. Start on your game." },
      { who: "You code with AI", text: "Comes with an AI Skill, so your AI knows where code goes. Works with any AI that can use skills." },
      { who: "You're chasing a hit", text: "It's free. Your game can make money with it. Just don't sell MAS itself." },
      { who: "You're a developer", text: "Small swappable parts (COP + OOP: components and classes). Studio plugin, no Rojo (sync tool) or npm (package manager)." },
    ],
  },
  start: {
    title: "Empty place to playing",
    steps: [
      { name: "Download", text: "Get the framework (.rbxm) and the plugin (.rbxmx)." },
      { name: "Add plugin", text: "Plugins Folder, drop the .rbxmx in, restart Studio." },
      { name: "Add MAS", text: "Drag the .rbxm into your place. It lands in Workspace." },
      { name: "Install and play", text: "Open MAS Tool Lite, press Package Framework, then Play." },
    ],
    releases: "GitHub Releases",
  },
  inside: {
    title: "Already done for you",
    note: "Some of these arrive with v2.2.0, coming soon.",
    items: [
      { name: "Characters", text: "Spawns, respawns, lives, custom rigs. Run by GCC, the character controller." },
      { name: "Camera and feel", text: "First person, face the mouse, speed lines, footsteps." },
      { name: "Player saves", text: "Profiles with save slots, plus ban and whitelist." },
      { name: "Tools and effects", text: "Tool handling, visual effects and damage numbers." },
      { name: "The world", text: "Safe zones, area music, day and night, rain." },
      { name: "The wiring", text: "Networking: server and client talk. Shared loop, keybinds, UI." },
      { name: "Multi-place", text: "One project, many places. MapType tags say what runs where." },
      { name: "Studio plugin + AI skill", text: "Installs the parts and checks their health. The AI skill tells your AI where code goes." },
      { name: "Extras", text: "Pathfinding, screen shake, collision groups, sun flare." },
    ],
  },
  research: {
    title: "Does MAS save AI tokens?",
    big: "-15%",
    short: "tokens against building from zero. Same assets, same model.",
    cap: "Sky Obby. MAS + skill.",
    link: "Read the research",
  },
  shot: {
    alt: "A Roblox character fires a shot that bursts into the MAS key features",
    systems: [
      { name: "Modular", text: "Clean structure", more: "Each system is its own module. Change one, keep the rest." },
      { name: "Services", text: "Basics built in", more: "Saves, spawns, zones and networking (server to player messages) come ready." },
      { name: "Multi-place", text: "Update once", more: "Many places, one codebase. Update it once." },
      { name: "Add-ons", text: "Plug in more", more: "Optional extras like ProjectileService, as separate downloads (in development)." },
    ],
    tag: "add-on · in development",
    captions: ["Pull the trigger.", "Boom. The setup is done.", "Build with MAS."],
  },
  code: ["Fire", "Fly", "Hit"],
  paper: {
    sub: "MAS + skill against building from zero.",
    lead: ["tokens", "model calls", "lines written"],
    testTitle: "The test",
    steps: [
      ["Chat 1", "Builds the map and UI once. No scripts."],
      ["Chat 2", "Adds the game logic from zero. No MAS."],
      ["Chat 3", "Adds the same logic on MAS + skill."],
    ],
    caption: "Same assets, same model (Sonnet 5.5), same spec, separate chats. Only the framework changes.",
    measured: "We measured tokens until the AI said the game was done. Weights: cache read ×0.1, new cache ×2, AI output ×5.",
    resultTitle: "Result: Sky Obby",
    metrics: ["Tokens", "Model calls", "Lines"],
    cols: ["From zero", "MAS + skill", "Change"],
    shotAlt: ["Sky Obby built from zero: the first platform and the HUD", "Sky Obby built on MAS + skill: the first platform and the HUD"],
    shotCap: ["From zero", "MAS + skill", "Same map and HUD. Same game."],
    skillTitle: "The skill matters",
    skillCols: ["No skill", "With skill", "Change"],
    skillRows: ["Dodge Arena", "Coin Rush"],
    skillLine: "Without the skill, MAS costs more than building from zero. With it, MAS costs less.",
    alsoTitle: "Also tried",
    also: "On a small arena game (Dodge Arena, each chat built its own assets), from zero was 21% cheaper. MAS pays off as a game grows.",
    limitsTitle: "Limits",
    limits: ["One run per game. Runs of the same skill varied by about 20%.", "Saving and touch input were not tested.", "Early data, not proof."],
    whyTitle: "Why we tested this",
    why: "Research on AI coding finds that models struggle with private libraries and long documentation [1][2][5], so a heavy framework normally costs more tokens. MAS without the skill shows it: 3.2 times the cost of building from zero on Dodge Arena. A skill gives the AI a short guide instead [4], so MAS + skill saves tokens and gives you more to build with.",
    refsTitle: "References",
  },
  history: {
    title: "Versions",
    proof: "Our build files since July 2025.",
    count: "Scripts per build",
    steps: [
      { version: "Prototype", when: "Jul to Aug 2025", text: "Loaders, one shared loop, first data saving.", tags: ["MASServer", "MASClient", "SharedLoop", "DataStore", "ServerAPI"] },
      { version: "v1", when: "Oct to Nov 2025", text: "One folder you can share across places.", tags: ["One MAS folder", "Auto cleanup", "Tag system", "Keybinds", "Stamina"] },
      { version: "v2.0.0", when: "Jul 2026", text: "Full rebuild. First public release on GitHub.", tags: ["Service contracts", "Ragdoll + respawn", "Zones", "VFX", "Save slots", "Tool+ plugin"] },
      { version: "v2.1.0", when: "Oct to Nov 2026", text: "Ready for real games.", tags: ["PathService", "R6 starter rig", "Data cache", "Admin config"] },
      { version: "v2.2.0", when: "Coming soon", text: "Health and character stats.", tags: ["HealthService", "CharacterStat", "Group folders"] },
    ],
  },
  built: {
    title: "Games built on it",
    games: [
      { status: "Open alpha", tagline: "Action RPG on Roblox.", benefit: "Swing on grappling gear and take down giants with your team.", features: ["Physics-based grappling", "Gear you can build", "Built on MAS"], play: "Play on Roblox" },
      { status: "Demo", tagline: "Horror puzzle, point and click.", benefit: "Wake in an abandoned school with a light you don't remember picking up.", features: ["Black and white 3D", "Choices change the ending", "Built on MAS"], play: "Play the demo" },
    ],
  },
  tools: {
    title: "Tools",
    free: "Free",
    soon: "Coming soon",
    lite: ["One-click install", "Dev and sub-place setup", "Health check", "Settings auto-fix", "Framework updates", "Module and Service templates", "Export to files", "Map Type and tags"],
    plus: ["Everything in Lite", "Pack and unpack assets", "Settings", "Early-bird price, first 20"],
    join: "Get launch news",
    shotAlt: "MAS Framework Tool Lite, the Studio plugin",
  },
  addons: {
    title: "Add a whole system",
    sub: "Separate downloads. MAS works fine without any of them.",
    note: "In development. Screenshots and downloads will come later.",
    items: [
      { id: "simulator", name: "SimulatorKit", text: "Taps, upgrades, worlds, rebirths, daily rewards, offline earnings." },
      { id: "tycoon", name: "TycoonKit", text: "Plots, droppers, conveyors, upgraders, buy buttons." },
      { id: "pet", name: "PetKit", text: "Eggs with odds, inventory, pets that follow you and boost income." },
      { id: "farm", name: "FarmKit", text: "Seeds, growing, harvesting, selling." },
      { id: "hangout", name: "HangoutKit", text: "Claimable houses, roles, teleport menu." },
      { id: "rpg", name: "RPGKit", text: "Mobs, melee, XP, levels, gold." },
      { id: "fps", name: "FPSKit", text: "Guns, ammo, reload, aim, hitmarkers, kill feed, teams." },
      { id: "projectile", name: "ProjectileService", text: "Bullets, hit detection, damage falloff, explosions." },
    ],
  },
  resources: { title: "Join MAS.", sub: "Read it, try it, talk to us.", join: "Join us", learn: "Learn", official: "Official", handbook: "Handbook", research: "Research" },
  closing: ["Build modular.", "Build scalable.", "Build with MAS."],
  footer: { note: "Early startup from Thailand" },
};

export type Copy = typeof en;

const th: Copy = {
  skip: "ข้ามอินโทร",
  introLabel: "อินโทรสูตร XPR",
  skipToContent: "ข้ามไปที่เนื้อหา",
  switchTo: "EN / ไทย: switch to English",
  gauge: "ความคืบหน้าของหน้า",
  newTab: "เปิดในแท็บใหม่",
  back: "กลับไปหน้า MAS",
  levels: ["แยกส่วน", "ขยายได้", "MAS"],
  nav: ["หน้าแรก", "เหมาะกับใคร", "มีอะไร", "เริ่ม", "งานวิจัย", "เกม", "เวอร์ชัน", "เครื่องมือ", "ส่วนเสริม", "ลิงก์"],
  hero: {
    label: "เฟรมเวิร์ก Roblox ใช้ฟรี",
    line: "มีไอเดียเกม? ข้ามงานตั้งระบบไปเลย",
    sub: "ชุดเริ่มต้นสำหรับสร้างเกมใน Roblox ฟรี พร้อมมี ระบบเซฟ จุดเกิด โซน และ networking คุณทำแค่ส่วนที่สนุกๆ!",
    start: "โหลดฟรี",
    release: "ดูว่าทำอะไรได้",
    shot: "AOT: New Hope V3 สร้างบน MAS",
  },
  kick: { why: "สำหรับใคร", start: "วิธีเริ่ม", inside: "สิ่งที่ได้", research: "ทดลองแล้ว", built: "ของจริง", history: "ที่ผ่านมา", tools: "ปลั๊กอิน", addons: "ไม่บังคับ · กำลังทำ", resources: "เพิ่มเติม" },
  why: {
    title: "เหมาะกับใคร?",
    people: [
      { who: "มีแค่ไอเดีย", text: "มีตัวละคร เซฟข้อมูล กล้อง และ UI ให้แล้ว เริ่มทำเกมได้เลย" },
      { who: "เขียนโค้ดด้วย AI", text: "มี AI Skill ให้ AI รู้ว่าโค้ดไหนควรอยู่ตรงไหน ใช้ได้กับทุก AI ที่รองรับ skill" },
      { who: "อยากปั้นเกมทำเงิน", text: "ใช้ฟรี เอาไปทำเกมหาเงินได้ แต่ห้ามเอา MAS ไปขายต่อ" },
      { who: "เป็นนักพัฒนา", text: "แบ่งโค้ดเป็นชิ้นเล็กๆ สลับได้ (COP + OOP คือ component และ class) ปลั๊กอินใน Studio ไม่ต้องใช้ Rojo (เครื่องมือซิงก์) หรือ npm (ตัวจัดการแพ็กเกจ)" },
    ],
  },
  start: {
    title: "จาก place เปล่าถึงกดเล่นได้",
    steps: [
      { name: "ดาวน์โหลด", text: "โหลดตัว framework (.rbxm) และปลั๊กอิน (.rbxmx)" },
      { name: "ใส่ปลั๊กอิน", text: "เปิด Plugins Folder วางไฟล์ .rbxmx แล้วเปิด Studio ใหม่" },
      { name: "ใส่ MAS", text: "ลากไฟล์ .rbxm เข้า place ของคุณ มันจะอยู่ใน Workspace" },
      { name: "ติดตั้งแล้วเล่น", text: "เปิด MAS Tool Lite กด Package Framework แล้วกด Play" },
    ],
    releases: "GitHub Releases",
  },
  inside: {
    title: "ทำไว้ให้แล้ว",
    note: "บางระบบจะมาใน v2.2.0 เร็วๆ นี้",
    items: [
      { name: "ตัวละคร", text: "การเกิด เกิดใหม่ จำนวนชีวิต และ rig กำหนดเอง ควบคุมด้วย GCC ตัวคุมตัวละคร" },
      { name: "กล้องและฟีล", text: "มุมมองบุคคลที่หนึ่ง หันตามเมาส์ เส้นความเร็ว เสียงเดิน" },
      { name: "เซฟผู้เล่น", text: "โปรไฟล์มีช่องเซฟ พร้อมระบบแบนและ whitelist" },
      { name: "เครื่องมือและเอฟเฟกต์", text: "จัดการ Tool เอฟเฟกต์ภาพ และตัวเลขดาเมจ" },
      { name: "โลกในเกม", text: "เขตปลอดภัย เพลงตามพื้นที่ กลางวันกลางคืน ฝน" },
      { name: "ระบบเชื่อมต่อ", text: "networking: server คุยกับ client ได้ มีลูปกลาง ปุ่มลัด และ UI" },
      { name: "หลาย place", text: "โปรเจกต์เดียวหลาย place แท็ก MapType บอกว่าอะไรรันที่ไหน และซิงก์ asset ที่ใช้ร่วมกัน" },
      { name: "ปลั๊กอิน Studio + AI skill", text: "ติดตั้งส่วนต่างๆ และเช็คสุขภาพ AI skill บอก AI ว่าโค้ดควรอยู่ตรงไหน" },
      { name: "ของแถม", text: "หาเส้นทาง จอสั่น collision group แสงแฟลร์" },
    ],
  },
  research: {
    title: "MAS ช่วยประหยัด Token ของ AI ไหม?",
    big: "-15%",
    short: "Token เทียบกับสร้างจากศูนย์ ใช้ asset และโมเดลเดียวกัน",
    cap: "Sky Obby MAS + skill",
    link: "อ่านงานวิจัย",
  },
  shot: {
    alt: "ตัวละคร Roblox ยิงกระสุน แล้วแตกออกเป็นระบบต่างๆ ของ MAS",
    systems: [
      { name: "Modular", text: "โครงสร้างชัด", more: "แต่ละระบบแยกเป็น module แก้อันเดียว อันอื่นไม่พัง" },
      { name: "Services", text: "ระบบพื้นฐานครบ", more: "เซฟ จุดเกิด โซน และ networking มีมาให้แล้ว" },
      { name: "Multi-place", text: "อัปเดตจุดเดียว", more: "หลาย place โค้ดชุดเดียว อัปเดตครั้งเดียว" },
      { name: "Add-ons", text: "เสริมได้ตามใจ", more: "ฟีเจอร์เสริม เช่น ProjectileService ดาวน์โหลดแยก (กำลังพัฒนา)" },
    ],
    tag: "ส่วนเสริม · กำลังพัฒนา",
    captions: ["เหนี่ยวไก", "ตูม! ตั้งระบบเสร็จ", "สร้างด้วย MAS"],
  },
  code: ["ยิง", "พุ่ง", "โดน"],
  paper: {
    sub: "MAS + skill เทียบกับสร้างจากศูนย์",
    lead: ["Token", "model call", "บรรทัดโค้ด"],
    testTitle: "การทดสอบ",
    steps: [
      ["แชท 1", "สร้างแมพและ UI ครั้งเดียว ไม่มีสคริปต์"],
      ["แชท 2", "เพิ่มโลจิกเกมจากศูนย์ ไม่ใช้ MAS"],
      ["แชท 3", "เพิ่มโลจิกเดียวกันบน MAS + skill"],
    ],
    caption: "asset เดียวกัน โมเดลเดียวกัน (Sonnet 5.5) สเปกเดียวกัน แชทแยกกัน เปลี่ยนแค่เฟรมเวิร์ก",
    measured: "วัด Token จนกว่า AI จะบอกว่าเกมเสร็จ น้ำหนัก: อ่านแคช ×0.1 แคชใหม่ ×2 AI เขียน ×5",
    resultTitle: "ผล: Sky Obby",
    metrics: ["Token", "Model call", "บรรทัด"],
    cols: ["จากศูนย์", "MAS + skill", "เปลี่ยน"],
    shotAlt: ["Sky Obby ที่สร้างจากศูนย์: แพลตฟอร์มแรกและ HUD", "Sky Obby ที่สร้างบน MAS + skill: แพลตฟอร์มแรกและ HUD"],
    shotCap: ["จากศูนย์", "MAS + skill", "แมพและ HUD เดียวกัน เกมเดียวกัน"],
    skillTitle: "skill สำคัญ",
    skillCols: ["ไม่มี skill", "มี skill", "เปลี่ยน"],
    skillRows: ["Dodge Arena", "Coin Rush"],
    skillLine: "ถ้าไม่มี skill MAS แพงกว่าสร้างจากศูนย์ ถ้ามี MAS ถูกกว่า",
    alsoTitle: "ที่ลองเพิ่ม",
    also: "ในเกมสนามเล็ก (Dodge Arena แต่ละแชทสร้าง asset เอง) การสร้างจากศูนย์ถูกกว่า 21% MAS คุ้มขึ้นเมื่อเกมใหญ่ขึ้น",
    limitsTitle: "ข้อจำกัด",
    limits: ["ทดสอบเกมละ 1 รอบ skill เดียวกันยังต่างกันประมาณ 20%", "การเซฟและการแตะจอยังไม่ได้ทดสอบ", "เป็นข้อมูลเบื้องต้น ยังไม่ใช่หลักฐาน"],
    whyTitle: "ทำไมเราจึงทดสอบ",
    why: "งานวิจัยด้าน AI เขียนโค้ดพบว่าโมเดลทำงานยากขึ้นกับไลบรารีส่วนตัวและเอกสารยาวๆ [1][2][5] เฟรมเวิร์กหนักๆ จึงมักเปลือง Token กว่า MAS ที่ไม่ใช้ skill ก็เป็นอย่างนั้น แพงกว่าสร้างจากศูนย์ 3.2 เท่าใน Dodge Arena skill ให้คู่มือสั้นๆ แก่ AI แทน [4] MAS + skill จึงประหยัด Token และเหลือแรงให้สร้างได้มากขึ้น",
    refsTitle: "อ้างอิง",
  },
  history: {
    title: "เวอร์ชัน",
    proof: "ไฟล์ที่เราสร้างมาตั้งแต่ ก.ค. 2025",
    count: "จำนวนสคริปต์แต่ละรุ่น",
    steps: [
      { version: "Prototype", when: "ก.ค. ถึง ส.ค. 2025", text: "ตัวโหลด ลูปกลางตัวเดียว เซฟข้อมูลชุดแรก", tags: ["MASServer", "MASClient", "SharedLoop", "DataStore", "ServerAPI"] },
      { version: "v1", when: "ต.ค. ถึง พ.ย. 2025", text: "รวมเป็นโฟลเดอร์เดียว ใช้ร่วมกันได้หลาย place", tags: ["One MAS folder", "Auto cleanup", "Tag system", "Keybinds", "Stamina"] },
      { version: "v2.0.0", when: "ก.ค. 2026", text: "เขียนใหม่ทั้งหมด เปิดใช้บน GitHub ครั้งแรก", tags: ["Service contracts", "Ragdoll + respawn", "Zones", "VFX", "Save slots", "Tool+ plugin"] },
      { version: "v2.1.0", when: "ต.ค. ถึง พ.ย. 2026", text: "พร้อมใช้ทำเกมจริง", tags: ["PathService", "R6 starter rig", "Data cache", "Admin config"] },
      { version: "v2.2.0", when: "เร็วๆ นี้", text: "ระบบพลังชีวิตและค่าสถานะตัวละคร", tags: ["HealthService", "CharacterStat", "Group folders"] },
    ],
  },
  built: {
    title: "เกมที่สร้างบน MAS",
    games: [
      { status: "Open Alpha", tagline: "เกมแอ็กชัน RPG บน Roblox", benefit: "โหนสลิงแล้วล้มยักษ์ไปกับทีม", features: ["สลิงแบบฟิสิกส์", "ประกอบอุปกรณ์เองได้", "สร้างบน MAS"], play: "เล่นบน Roblox" },
      { status: "เดโม", tagline: "สยองขวัญไขปริศนา ชี้และคลิก", benefit: "ตื่นขึ้นในโรงเรียนร้าง พร้อมแสงที่จำไม่ได้ว่าหยิบมาเมื่อไร", features: ["ภาพ 3D ขาวดำ", "การเลือกเปลี่ยนตอนจบ", "สร้างบน MAS"], play: "เล่นเดโม" },
    ],
  },
  tools: {
    title: "เครื่องมือ",
    free: "ฟรี",
    soon: "เร็วๆ นี้",
    lite: ["ติดตั้งคลิกเดียว", "ตั้งค่า Dev และ Sub-place", "ตรวจสุขภาพโปรเจกต์", "แก้ค่าตั้งอัตโนมัติ", "อัปเดตเฟรมเวิร์ก", "เทมเพลต Module และ Service", "ส่งออกเป็นไฟล์", "คุม Map Type และแท็ก"],
    plus: ["ทุกอย่างใน Lite", "แพ็กและแตกไฟล์ asset", "Settings", "ราคา early-bird 20 คนแรก"],
    join: "รอข่าวเปิดตัว",
    shotAlt: "MAS Framework Tool Lite ปลั๊กอินสำหรับ Studio",
  },
  addons: {
    title: "เสริมได้ทั้งระบบ",
    sub: "ดาวน์โหลดแยก ไม่ใช้สักตัว MAS ก็ทำงานได้ปกติ",
    note: "กำลังพัฒนาอยู่ รูปและลิงก์ดาวน์โหลดจะตามมาทีหลัง",
    items: [
      { id: "simulator", name: "SimulatorKit", text: "กดเก็บแต้ม อัปเกรด โลกใหม่ rebirth รางวัลรายวัน รายได้ตอนออฟไลน์" },
      { id: "tycoon", name: "TycoonKit", text: "แปลงที่ดิน dropper สายพาน upgrader ปุ่มซื้อ" },
      { id: "pet", name: "PetKit", text: "ไข่สุ่มตามเรท กระเป๋า สัตว์เลี้ยงเดินตามและเพิ่มรายได้" },
      { id: "farm", name: "FarmKit", text: "เมล็ด ปลูก เก็บเกี่ยว ขาย" },
      { id: "hangout", name: "HangoutKit", text: "บ้านให้จอง บทบาท เมนูวาร์ป" },
      { id: "rpg", name: "RPGKit", text: "ม็อบ โจมตีระยะใกล้ XP เลเวล ทอง" },
      { id: "fps", name: "FPSKit", text: "ปืน กระสุน รีโหลด เล็ง hitmarker kill feed แบ่งทีม" },
      { id: "projectile", name: "ProjectileService", text: "กระสุน ตรวจการโดน ดาเมจลดตามระยะ ระเบิด" },
    ],
  },
  resources: { title: "มาใช้ MAS กัน", sub: "อ่าน ลอง แล้วคุยกับเรา", join: "เข้าร่วม", learn: "เรียนรู้", official: "ทางการ", handbook: "คู่มือ", research: "งานวิจัย" },
  closing: ["สร้างเป็นโมดูล", "ต่อยอดง่าย", "สร้างด้วย MAS"],
  footer: { note: "สตาร์ตอัปช่วงเริ่มต้นจากประเทศไทย" },
};

export const copy = { en, th };
export type Lang = keyof typeof copy;
export const sections = ["top", "why", "inside", "start", "research", "built", "history", "tools", "addons", "resources"] as const;
