/* Amazon.in product picks (Resources gear pages + the marketing-books shelf).
   Rules (editorial standard): every ASIN was resolved from an indexed
   amazon.in listing (title + ASIN captured 2026-12-18; the ASUS TUF entry
   was additionally fetched and fully verified from the owner's short link).
   Amazon bot-walls automated re-fetching, so specs below stick to
   listing-title facts and every card carries a verify-before-buying caution;
   NO prices are stored (they change — buttons link to Amazon.in for the
   current price); picks are chosen by the criteria on each page, never by
   commission rate; manufacturers cannot pay for placement. Tag is the
   owner's public Associate ID for amazon.in. */
export const AMAZON_TAG = "marketersguid-21";
export const amazonLink = asin => `https://www.amazon.in/dp/${asin}/?tag=${AMAZON_TAG}`;

export const BOOK_PICKS = [
  { name:"Ogilvy on Advertising — David Ogilvy", asin:"1853756156",
    bestFor:"The positioning and copywriting foundation text",
    specs:["Paperback classic (first published 1963)","Read for mechanism: research, positioning, headlines and long-copy discipline"],
    why:"Ogilvy's own account of building an agency on research and clear propositions. Still the sharpest short statement of why vague copy loses.",
    caution:"Check the edition/format on the product page before ordering — several printings exist." },
  { name:"Positioning: The Battle for Your Mind — Ries & Trout", asin:"0071373586",
    bestFor:"Start here for positioning decisions",
    specs:["Paperback","Read for mechanism: own a word in the prospect's mind, then ladder claims to proof"],
    why:"The book that named positioning. Pair its ladder with the STP guide on this site and most “me-too” pages explain themselves.",
    caution:"Examples are dated US retail; the mechanism, not the cases, is the point." },
  { name:"Influence: The Psychology of Persuasion — Cialdini", asin:"0063138808",
    bestFor:"Understand why messages persuade (and when they shouldn't be used)",
    specs:["New and expanded edition, paperback","Read for mechanism: reciprocity, social proof, authority, scarcity — with warrants and limits"],
    why:"The evidence-based map of persuasion principles every copywriter uses. Read the limits chapters too: ethical use is part of the method.",
    caution:"Persuasion techniques without a real offer underneath produce complaints, not customers." },
  { name:"Thinking, Fast and Slow — Daniel Kahneman", asin:"0141033576",
    bestFor:"Judgement under uncertainty: research, forecasting, pricing",
    specs:["Paperback","Read for mechanism: System 1/System 2, base rates, loss aversion — then apply to your funnel numbers"],
    why:"The deepest available check on a marketer's own intuition. Slow, but one careful read changes how you brief research and read dashboards.",
    caution:"Multiple editions exist on Amazon.in — confirm you are ordering the paperback, not a used/library binding." }
];

export const PICK_PAGES = [
{
  slug:"books", code:"G01", integratedInto:"/marketing-books/",
  name:"Marketing books to buy", short:"Marketing Book Picks",
  desc:"The durable shelf, with honest buy links for the titles you will annotate and reread.",
  metaTitle:"Marketing Books Worth Buying — The Durable Shelf | MarketersGuide.org",
  metaDesc:"Five marketing classics worth owning: Ogilvy, Ries & Trout, Cialdini, Kahneman and Miller — chosen by the criteria our marketing-books guide uses.",
  intro:"Twenty books professionals keep re-reading beat two hundred skimmed once. This shelf covers positioning, psychology, storytelling and judgement — the crafts behind every tactic in this library.\n\nBuy what you will annotate and revisit with a live problem in hand. Borrow the rest. A book earns shelf space when it changes a decision you actually face this quarter.",
  criteria:[
    ["Read with a live problem","One question per book, notes written as decisions, one applied test per title. A book read without a problem is entertainment."],
    ["Buy to annotate, borrow to explore","Physical copies reward marginalia and lending; ebooks reward search. Own the format you will actually revisit."],
    ["Edition matters","Revised editions sometimes fix dated examples and sometimes dilute the original. Check the edition note on the product page."],
    ["Retire what stops working","When a title no longer changes a brief, pass it on. Shelf space is a budget too."]
  ],
  mistakes:["Buying the shelf as decoration — two hundred unread spines signal the opposite of a learning system.","Chasing the newest title over rereading a classic with a new problem.","Duplicate formats of the same book (paperback + ebook + audio) before finishing any of them."],
  products:BOOK_PICKS,
  guidePath:"/marketing-books/", guideLabel:"marketing books guide",
  faqs:[
    {q:"Paperback, Kindle or Audible?", a:"Whichever format you annotate and revisit. Teams share physical libraries better; ebooks win on search and highlights; audio is for exposure, rarely mastery — pair it with notes and one applied test."},
    {q:"Which three should I buy first?", a:"One positioning title (Ries & Trout), one psychology title (Cialdini or Kahneman) and Ogilvy for craft — matched to your current constraint, not bought as a set."},
    {q:"Do you earn commission on these?", a:"Yes — these are Amazon.in affiliate links with a disclosed tag. The price you pay is the normal Amazon price; selection follows the criteria above, and no publisher pays for placement."}
  ]
},
{
  slug:"creator-kit", code:"G02",
  name:"Creator kit for video marketers", short:"Creator Kit Picks",
  desc:"Microphone, lighting and camera basics that make video marketing look and sound professional.",
  metaTitle:"Creator Kit for Video Marketing — Mic, Light, Camera Picks | MarketersGuide.org",
  metaDesc:"Video creator kit picks for marketers: USB microphones, lighting and webcams chosen by sound-before-pixels criteria. Amazon.in links, no hard-coded prices.",
  intro:"Video marketing fails on sound and light long before it fails on resolution. A clean voice recording and a softly lit face make a phone camera look professional; a dull room and echoing mic make a 4K camera look amateur.\n\nBuy in order — audio first, light second, camera last — and let each purchase fix the current bottleneck instead of collecting gear.",
  criteria:[
    ["Audio first","A dedicated USB microphone close to the mouth beats every built-in laptop mic. Room treatment (soft furnishings, closed door) is free and matters more than model upgrades."],
    ["Light second","One large soft source near the camera, slightly above eye level, beats ring-light sparkle in the eyes. Daylight-facing windows work when rearranged."],
    ["Camera third","1080p at a good angle beats shaky 4K. Prioritise autofocus that does not hunt, and a tripod at eye level."],
    ["Mounts and cables are part of the kit","Boom arms, stands and strain relief decide whether the mic sits in frame or drifts. Budget for the boring parts."]
  ],
  mistakes:["Buying a 4K webcam for a dark, echoing room — resolution magnifies bad light.","Clip-on mics with alligator-clip hiss and clothing rustle on every movement.","RGB gaming lights as a substitute for one proper soft key light."],
  products:[
    { name:"RØde NT-USB Mini", asin:"B084P1CXFD",
      bestFor:"First proper desk microphone for narration and calls",
      specs:["USB condenser microphone","Studio-quality voice capture (per listing title)"],
      why:"The compact default recommendation: close-miked voice that sounds finished without an audio interface or XLR chain.",
      caution:"Check what mount and cable are included in the box on the product page before ordering accessories separately." },
    { name:"Logitech Blue Yeti", asin:"B08F82B7LJ",
      bestFor:"Multi-purpose recording: voice, meetings, streaming and gaming",
      specs:["USB microphone for recording, streaming and gaming (per listing title)"],
      why:"The versatile desk classic for creators who record in different positions around a desk. Buy for flexibility, then learn its gain and placement.",
      caution:"Confirm the exact bundle/variant (colour and included accessories vary by listing) on the product page." },
    { name:"Elgato Key Light Neo", asin:"B0CWL5BP5L",
      bestFor:"Soft, app-controlled key light for desk video",
      specs:["Professional video-calling light (per listing title)","App-controlled LED key light for desk setups"],
      why:"One soft source near the camera fixes more video than a new camera does. App control keeps brightness and warmth consistent across recording days.",
      caution:"Elgato sells monitor-clip and stand variants — make sure you order the mount type your desk supports." }
  ],
  guidePath:"/content-marketing/video-marketing/", guideLabel:"video marketing guide",
  guide2Path:"/social-media-marketing/youtube-marketing/", guide2Label:"YouTube marketing guide",
  faqs:[
    {q:"Is a phone camera enough to start?", a:"Yes — with a tripod at eye level, window light and a separate microphone, a modern phone outperforms most entry webcams. Spend on sound and light before replacing the camera."},
    {q:"USB microphone or headset?", a:"For recording narration and tutorials, a desktop USB mic on an arm gives cleaner, more consistent audio. Headsets only win on calls where mobility matters more than tone."},
    {q:"Do creators need a capture card?", a:"Only when capturing a console or second computer. A single-PC video marketer recording screen + webcam does not — software capture handles it without extra hardware latency."}
  ]
},
{
  slug:"desk-setup", code:"G03",
  name:"Desk setup for remote marketers", short:"Desk Setup Picks",
  desc:"Monitor, input devices, chair and connection gear for marketers who work from a desk all day.",
  metaTitle:"Desk Setup for Remote Marketers — Monitor, Chair, Input Picks | MarketersGuide.org",
  metaDesc:"Home-office desk setup picks: monitor size and resolution, mouse/keyboard, chair and connectivity chosen for long marketing workdays. Amazon.in links.",
  intro:"Remote marketing work is reading, writing and dashboards for eight hours a day. The desk exists to remove friction from exactly that: eye strain from a small screen, wrist ache from a bad mouse, and calls dropped by bad connectivity.\n\nBuy for daily repetition, not for a photo. The experience difference comes from the monitor, the chair and the input devices you touch thousands of times a day.",
  criteria:[
    ["Monitor first","A 27-inch 4K-class display (or ultrawide if you live in split sheets) ends constant window-juggling. Check USB-C power delivery if it will charge your laptop too."],
    ["Chair second","Adjustable lumbar support and armrests beat style. Sit capacity: if you work 6+ hours seated, this is a health purchase disguised as furniture."],
    ["Input devices third","An ergonomic mouse shape and a low-force keyboard protect the hands that write every brief. Try before committing to exotic layouts."],
    ["Connectivity quietly matters","A wired dock connection and decent router placement prevent the dropped-call tax that no software fixes."]
  ],
  mistakes:["A second small monitor at a bad angle — neck rotation all day instead of one good large screen.","Gaming chairs bought for looks; flat lumbar support and overheating foam punish long sessions.","Spending on RGB desk décor before fixing glare, cable chaos and Wi-Fi dead zones."],
  products:[
    { name:"LG 27US500 — 27in 4K UHD IPS monitor", asin:"B0DMWFVQDX",
      bestFor:"Text-first desk monitor for documents, sheets and dashboards",
      specs:["68.4cm (27in) Ultra HD 4K (3840×2160) IPS (per listing title)"],
      why:"Pixel density is the upgrade: 4K at 27 inches keeps small spreadsheet and document text crisp through a full workday.",
      caution:"Confirm stand adjustability and ports (USB-C power delivery is not guaranteed by the size/resolution alone) on the product page." },
    { name:"Logitech MX Master 3S wireless mouse", asin:"B0B11LJ69K",
      bestFor:"All-day pointer work: documents, timelines and dashboards",
      specs:["Wireless performance mouse (per listing title)"],
      why:"The default ergonomic productivity mouse for long desk days — sculpted shape and thumb controls suit scroll-heavy marketing work.",
      caution:"Shape fit is personal: check dimensions and return policy if you grip unusually small or large." },
    { name:"Green Soul Seoul X ergonomic chair", asin:"B08SC4TNFC",
      bestFor:"Mid-back fabric chair with lumbar support for long seated days",
      specs:["Mid-back fabric ergonomic office chair (per listing title)"],
      why:"A budget-conscious ergonomic pick from an Indian desk-chair specialist: lumbar support and adjustability where 6-hour workdays need it.",
      caution:"Chair comfort is body-specific — check weight capacity, seat depth and warranty/returns on the product page." }
  ],
  guidePath:"/martech-ai/", guideLabel:"martech & AI library",
  guide2Path:"/content-marketing/content-creation/", guide2Label:"content creation guide",
  faqs:[
    {q:"Laptop screen or external monitor?", a:"For full-day desk work, external. A 27-inch display at correct height pays back in posture and window management within weeks; keep the laptop as a secondary screen if space allows."},
    {q:"Is a standing desk worth it?", a:"Only with a mat, good shoes and a sit-stand rhythm you will actually use. Most people benefit more from a proper chair and hourly movement than from standing still all day."},
    {q:"What resolution matters for text work?", a:"Pixel density, not headline size: 4K at 27 inches keeps spreadsheet and document text crisp. Below that, check scaling comfort in your OS before buying ultrawide."}
  ]
},
{
  slug:"reading-setup", code:"G04",
  name:"Kindle picks for the marketing shelf", short:"Kindle Picks",
  desc:"E-readers matched to how marketers actually read: annotation, commuting and the durable shelf.",
  metaTitle:"Best Kindle for Marketers — Reading Setup Picks | MarketersGuide.org",
  metaDesc:"Kindle picks for reading marketing books: screen size, lighting and storage trade-offs explained, with Amazon.in links and no hard-coded prices.",
  intro:"The durable marketing shelf works best when the books travel with you. An e-reader with a front light turns commutes, flights and waiting rooms into reread time — and search makes a highlighted passage findable in seconds.\n\nStorage is nearly irrelevant for text books. Screen size, lighting warmth and how you annotate are the decisions that matter.",
  criteria:[
    ["Screen size for your reading","6-inch readers vanish into a pocket; 6.8–7-inch screens kinder for long sessions and diagrams. Bigger is not better if it stays at home."],
    ["Front light matters more than storage","Adjustable warm light makes night reading sustainable. Thousands of books is marketing; a few hundred across years is reality."],
    ["Annotation workflow","If you highlight and export notes into a commonplace file, check the export path works for you before buying on storage size."],
    ["Case and sleeve","Readers crack at edges in bags. A slim case is part of the purchase, not an upsell to skip."]
  ],
  mistakes:["Buying a tablet as an e-reader — glare and notifications fight long-form reading.","Chasing storage tiers for text PDFs you will never load.","Reading on a phone with notifications interrupting every chapter."],
  products:[
    { name:"Kindle Paperwhite (16 GB)", asin:"B0DKTZ6592",
      bestFor:"The default e-reader for the marketing shelf",
      specs:["All-new Kindle Paperwhite, 16GB (per listing title)"],
      why:"The balanced pick: warm front light for night reading, weeks of battery, and storage that is already more than text libraries need.",
      caution:"Confirm generation/storage variant and whether the listing includes ads or a bundle on the product page." },
    { name:"Kindle (16 GB, 2024 model)", asin:"B0CNV9F72P",
      bestFor:"Smaller, lighter reader for commuting and travel",
      specs:["Amazon Kindle 16GB (2024 model) including Matcha colourway (per indexed listing title)"],
      why:"The pocketable option: same front-light reading habit as the Paperwhite in a smaller, lighter body that actually leaves the house.",
      caution:"Confirm this ASIN is the India listing and the colour/storage variant you want on the product page before ordering." }
  ],
  guidePath:"/marketing-books/", guideLabel:"marketing books guide",
  guide2Path:"/content-marketing/content-creation/", guide2Label:"content creation guide",
  faqs:[
    {q:"E-reader or tablet for marketing books?", a:"E-reader for sustained reading: matte screen, weeks of battery and no notifications. Tablet only if your reading is mostly PDFs, dashboards and annotated research papers."},
    {q:"Paperback or Kindle for the shelf classics?", a:"Paper for annotation, lending and team shelves; Kindle for travel and search. Many marketers own both formats of two or three core titles — avoid duplicate formats before finishing one format."},
    {q:"How much storage do I need?", a:"A few hundred text books fit comfortably in the smallest tier. Storage only matters if you load large PDFs and documents regularly."}
  ]
},
{
  slug:"gaming-laptops", code:"G05",
  name:"Gaming laptops for creators & streamers", short:"Gaming Laptop Picks",
  desc:"Gaming laptops chosen for playing, streaming and editing — the creator's three jobs in one machine.",
  metaTitle:"Gaming Laptops for Creators & Streamers (India) — Picks | MarketersGuide.org",
  metaDesc:"Gaming laptop picks for creators and streamers in India: GPU wattage, cooling, upgradeable RAM and display explained before the picks. Amazon.in links, no stale prices.",
  intro:"A gaming laptop for a creator has three jobs: play the game, capture or stream it, and edit the footage afterwards. Machines tuned only for benchmark frames often fail the second and third jobs — hot, loud and sealed shut.\n\nThis page exists for video marketers, streamers and editors choosing one portable machine. Judge the GPU's wattage and the cooling before the model name, and every pick below states the job it is actually good at.",
  criteria:[
    ["GPU model × wattage (TGP)","The same RTX 4060 at 45W and at 115W are different laptops. Always find the TGP — it, not the badge, sets sustained frame rates."],
    ["Cooling and weight","Sustained loads throttle thin chassis. Two kilograms plus charger is a different life than 2.3kg — check total travel weight, not the lid spec."],
    ["Upgradeable RAM and storage","A free SO-DIMM slot and M.2 bay extend a laptop by years. Soldered single-channel memory is a permanent tax on editing timelines."],
    ["Display for editing, not only gaming","High refresh is for play; colour accuracy and brightness decide whether your video grades look right. FHD 144Hz+ is the gaming floor; creators should ask about gamut coverage."]
  ],
  mistakes:["Buying on GPU name alone — a low-wattage “4060” in a thin body underperforms a higher-wattage lower-tier card.","Thin-and-light gaming laptops that throttle after ten minutes of export renders.","Sealed machines with soldered RAM bought for a launch discount, then unupgradeable for editing workloads."],
  products:[
    { name:"ASUS TUF A15 (2026)", asin:"B0H25X3W7F",
      bestFor:"1080p gaming + streaming/editing, with room to upgrade",
      specs:["AMD Ryzen 7 8845HS","NVIDIA RTX 3050","16GB RAM (upgradeable to 64GB)","512GB SSD","15.6in FHD","2.3kg"],
      why:"The upgradeable RAM and honest mid-range CPU make this the rare gaming laptop that also ages well as an editing machine. TUF cooling intent is sustained load, not burst benchmarks.",
      caution:"The RTX 3050 is an entry-level GPU: comfortable at 1080p esports and lighter AAA settings, not a 1440p high-refresh card. Verify the exact wattage variant on the product page." },
    { name:"Lenovo LOQ gaming laptop (RTX 4050)", asin:"B0D5YCW1V6",
      bestFor:"1080p gaming with headroom above entry-level GPUs",
      specs:["NVIDIA GeForce RTX 4050 (per listing title)","Verify CPU, RAM, storage and GPU wattage variant on the product page"],
      why:"The LOQ line is Lenovo's mainstream gaming tier: the RTX 4050 class suits 1080p play plus capture/editing if the wattage and cooling variant are the higher ones.",
      caution:"LOQ variants differ widely by wattage and screen — read the full specification table on the listing, not the headline." },
    { name:"Acer Nitro V 15 (Intel Core i7 / RTX)", asin:"B0FK8QVFJ5",
      bestFor:"Intel-based 1080p gaming and creator workloads",
      specs:["Intel Core i7-13620H (per listing title)","NVIDIA GeForce RTX (verify tier and wattage on the product page)"],
      why:"A strong CPU paired with RTX graphics makes the Nitro V a credible play-plus-edit machine when the GPU wattage variant is the higher one.",
      caution:"Nitro V listings span several RTX tiers — confirm the exact GPU, wattage, RAM and display variant before ordering." }
  ],
  guidePath:"/content-marketing/video-marketing/", guideLabel:"video marketing guide",
  guide2Path:"/social-media-marketing/youtube-marketing/", guide2Label:"YouTube marketing guide",
  faqs:[
    {q:"Is an RTX 3050 enough for a creator in 2026?", a:"For 1080p esports titles, recording and timeline editing, yes — with sensible settings. For AAA at high settings or 1440p streaming weekends, step up a GPU tier and check wattage before paying for the name."},
    {q:"Can a gaming laptop replace a desktop for editing?", a:"For most solo creators, yes — modern 8-core laptop CPUs with a discrete GPU handle 1080p/4K timelines, provided cooling is sustained and RAM is 16GB+. Desktops still win on cost-per-performance and silence."},
    {q:"Why no prices on this page?", a:"Laptop prices and variants change weekly. We link to the live Amazon.in page instead of printing numbers that rot — check the current price, variant and wattage there before buying."}
  ]
},
{
  slug:"software-picks", code:"G06",
  name:"Software worth paying for", short:"Software Picks",
  desc:"Subscriptions marketers actually renew: office suites, PDF tools and security — judged on total cost.",
  metaTitle:"Software Worth Paying For — Subscriptions Marketers Renew | MarketersGuide.org",
  metaDesc:"Software picks for marketers on Amazon.in: Microsoft 365, PDF tools and security judged on first-year and renewal cost, region and account fit. Disclosed affiliate links.",
  intro:"The software on this page is the boring kind that keeps a marketing practice running: documents, PDFs and endpoint security. Boring is the point — each pick is judged on total cost including renewal, region and account fit, not on launch-week excitement.\n\nOur tool guides score software by job and total cost. These picks apply the same rule to the subscriptions sold through Amazon.in, with the renewal price checked before the recommendation.",
  criteria:[
    ["Total cost, including renewal","First-year discounts are marketing. Compare year-two renewal at list price before committing a practice to a suite."],
    ["Region and account fit","Subscription codes are usually region- and account-bound. Confirm your Microsoft/Adobe account region matches before buying a code."],
    ["Buy only below direct price","Amazon.in subscription cards earn their place when they undercut buying direct. At parity, buy direct for simpler renewals."],
    ["Security is hygiene, not theatre","One reputable suite on every work machine, auto-updates on. Two competing antiviruses fight each other and the user."]
  ],
  mistakes:["Buying a discounted code for the wrong region/account, then discovering it cannot activate.","Judging cost on year one only — renewals quietly double the real price.","Stacking overlapping suites (two offices, two PDF tools) nobody configured."],
  products:[
    { name:"Microsoft 365 Personal — 12-month subscription", asin:"B0F67LQ2C7",
      bestFor:"The default office suite for a solo marketing practice",
      specs:["Microsoft 365 Personal, 1 user, 12-month subscription (per listing title)"],
      why:"Documents, spreadsheets and presentations in the formats clients already use. Buy on Amazon.in only when the code price beats the renewal math below.",
      caution:"Subscription codes are account- and region-bound: confirm your Microsoft account region matches, and note the renewal price/date the day you activate." },
    { name:"Adobe Acrobat subscription — 12-month, digital delivery", asin:"B0FK9ZW68Y",
      bestFor:"PDF editing, forms and client-ready documents",
      specs:["12-month subscription with digital delivery (per listing)"],
      why:"PDF is the exchange format of client work — editing, signing and form-filling without round-tripping through screenshots and print-to-PDF hacks.",
      caution:"Confirm the exact plan on the product page (Acrobat Pro, Standard and Creative Cloud bundles differ) and that the code activates in your region/account before paying." },
    { name:"Norton 360 Deluxe — 3 users, 3 years", asin:"B086XT81QV",
      bestFor:"Endpoint security hygiene for work laptops",
      specs:["Norton 360 Deluxe, 3 users / 3 years (per listing title)"],
      why:"One licensed suite per machine with updates on beats free tools nobody maintains. The 3-year term removes annual renewal friction — if the renewal terms suit you.",
      caution:"Check the auto-renewal price and how to turn recurring billing off on the product/account pages the day you activate; never stack two suites on one machine." }
  ],
  guidePath:"/martech-ai/", guideLabel:"martech & AI library",
  guide2Path:"/content-marketing/content-creation/", guide2Label:"content creation guide",
  faqs:[
    {q:"Why buy software on Amazon.in instead of direct?", a:"Only price and convenience: these picks are listed when the Amazon.in price beats buying direct. If they are at parity when you check, buy direct and skip the code-redemption friction."},
    {q:"What happens at renewal?", a:"Renewal bills to the account the code activated, usually at list price unless you stop recurring billing. Set a calendar check for the renewal month when you activate any subscription."},
    {q:"Do you earn commission on software?", a:"These are disclosed Amazon.in affiliate links. Commission never decides a pick — the renewal-cost and region checks above do — and no vendor pays for placement."}
  ]
}
];
