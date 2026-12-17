// Per-city deep-dive sections for location hubs — unique local authority content.

export const LOCATION_DEEP_DIVE = {
  mississauga: {
    h2: "What drives project cost in Mississauga",
    html: `<p>Mississauga pricing tracks Brampton closely, with two local wrinkles. <strong>Lot vintage:</strong> 1970s–80s Streetsville and Meadowvale stock has wide side yards and standard 8-inch poured walls — the most economical cuts we do. Port Credit and Lakeview's older homes often mean block foundations and tighter access, which add engineering review and hand-work time. <strong>The permit side:</strong> Mississauga's below-grade entrance sits in its own $244 fee class with a published drawings checklist, and second units follow the City's registration rules — a different paper trail than Brampton's Two-Unit package, and one we run weekly.</p>`,
  },
  caledon: {
    h2: "What drives project cost in Caledon",
    html: `<p>Caledon's wide rural lots keep machine access easy and spoil removal cheap — the dig itself is often our cheapest in the GTA. The variables are rural: <strong>septic beds</strong> constrain where stairwells and wells can go (we map the bed before drawing), <strong>conservation regulated areas</strong> along the Credit and Humber headwaters can add a clearance step, and <strong>wells and long driveways</strong> mean drainage planning matters more than in the city. Town of Caledon permits run their own desk and timeline — we submit there directly.</p>`,
  },
  georgetown: {
    h2: "What drives project cost in Georgetown",
    html: `<p>Georgetown splits in two for our purposes. <strong>The older core</strong> — block and sometimes stone foundations — needs a wall assessment and often an engineer's detail before any structural cut; that review is the main cost variable. <strong>Georgetown South and Stewarttown</strong> — 1970s–90s subdivisions on poured concrete — cut cleanly and price predictably. Properties near the Credit River floodplain add Credit Valley Conservation screening. Permits run through the Town of Halton Hills.</p>`,
  },
  milton: {
    h2: "What drives project cost in Milton",
    html: `<p>Milton's subdivisions are young — Scott, Harrison, Dempsey and Beaty sit on 2000s-era poured foundations with deep basements and predictable soil. That makes Milton our most predictable pricing in the GTA: cuts behave, drainage ties in cleanly, and quotes hold. The watch-items are <strong>grading easements</strong> (newer subdivisions control surface drainage tightly) and <strong>escarpment-adjacent lots</strong> that sometimes carry extra review. Town of Milton review times move with the town's construction volume — we quote the current timeline at the site visit.</p>`,
  },
  vaughan: {
    h2: "What drives project cost in Vaughan",
    html: `<p>Vaughan's big Woodbridge and Maple detached homes are ideal work sites — wide setbacks, easy machine access, deep poured basements. The cost variables are <strong>drainage swales</strong> (1980s–2000s subdivisions use them heavily; stairwell siting must respect them), and <strong>older Thornhill and Kleinburg pockets</strong> where foundation age adds engineering review. The City of Vaughan runs its own building standards desk with its own second-unit registration process — we submit and track there directly.</p>`,
  },
  etobicoke: {
    h2: "What drives project cost in Etobicoke",
    html: `<p>Etobicoke's post-war bungalows are the best-value entrance projects we build: wide side yards, block or early poured foundations that cut predictably, and basements shallow enough that many need only a cut-down door or short stairwell — often thousands less than a full-depth dig. The variables: <strong>Toronto Building's review queue</strong> (the longest in the GTA — start early), <strong>TRCA screening</strong> near the Humber floodplain, and tighter Mimico/New Toronto lots where machine access takes planning.</p>`,
  },
  toronto: {
    h2: "What drives project cost in Toronto",
    html: `<p>Toronto pricing carries two premiums we quote honestly. <strong>Access:</strong> tight side yards and laneway-only machine routes can force smaller machines or hand-digging. <strong>Age:</strong> 1920s–40s foundations in East York and the Danforth need engineer-stamped details before cutting; North York's 1950s–70s poured stock is more predictable. On permits: Toronto Building runs the GTA's longest review queue, and complete drawing sets are the only fast lane — we submit nothing incomplete.</p>`,
  },
  gta: {
    h2: "What drives project cost across the GTA",
    html: `<p>Three variables set the price anywhere we work: <strong>foundation type and depth</strong> (poured walls cut cheapest; block costs more; stone needs an engineer), <strong>site access</strong> (wide Caledon lots vs. tight Toronto laneways), and <strong>the municipal permit track</strong> (Mississauga's $244 entrance class, Brampton's two-unit package, Toronto's long queue). The construction itself — 32 MPa concrete, steel lintels, drained wells — never changes. Neither does our rule: one written, line-itemed quote before anyone digs.</p>`,
  },
};

// Per-neighbourhood detail paragraphs (Bano-style local proof) for each city hub.
export const LOCATION_HOOD_DETAILS = {
  mississauga: [
    { name: "Streetsville", text: "1970s–80s detached homes with wide side yards and standard 8-inch poured foundation walls — the most economical side-entrance projects we build anywhere. Stairwells here are textbook: machines fit, drainage ties in, quotes hold." },
    { name: "Erin Mills & Churchill Meadows", text: "1990s–2000s two-storeys with deep basements. These homes almost always need egress enlargements rather than new cuts for legal bedrooms, and their foundation depth makes window wells a two-day job instead of three." },
    { name: "Port Credit, Lakeview & Applewood", text: "Older post-war stock on tighter lots — block foundations, narrower side yards, more hand-work. We check the wall before promising a cut, and we're honest when a rear entrance beats the side yard." },
  ],
  caledon: [
    { name: "Bolton", text: "1960s–80s sidesplits and bungalows on generous lots. Most Bolton jobs start with a septic-bed check before drawings — the stairwell goes where the bed isn't, and we map it at the free site visit." },
    { name: "Caledon East & Mayfield West", text: "Newer estate subdivisions on poured concrete with deep basements. Clean cuts, easy drainage, and the fewest surprises we see anywhere in our service area." },
    { name: "Rural concessions, Alton & Terra Cotta", text: "Big lots, wells and septic systems, and conservation-authority overlays near the Credit headwaters. More screening up front, easier digging after — machine access here is the best in the GTA." },
  ],
  georgetown: [
    { name: "Downtown Georgetown", text: "The character stock: block and occasionally stone foundations that need an engineer's detail before any structural cut. We verify the wall at the site visit and coordinate the stamp — older homes get honesty, not guesses." },
    { name: "Georgetown South", text: "1970s–90s subdivisions on poured concrete with family-sized side yards. Straightforward stairwells and egress enlargements, and most second units here pass on standard code compliance." },
    { name: "Stewarttown, Glen Williams & Norval", text: "Semi-rural pockets where conservation mapping and drainage drive the design. We screen regulated areas before quoting and plan wells and stairwells around the water table." },
  ],
  milton: [
    { name: "Scott & Harrison", text: "2000s two-storeys with deep poured basements and wide side yards — our most predictable jobs in the GTA. Egress enlargements here are half-day cuts, and quotes hold to the dollar." },
    { name: "Dempsey, Beaty & Coates", text: "Milton's newest stock: builder rough-ins already in the basement, 8-foot ceilings, and grading easements that shape where stairwells can sit. We design around the easement, not into it." },
    { name: "Old Milton & Dorset Park", text: "The town's older core — smaller lots, older foundations, more careful assessment. Closer to the escarpment, some lots carry extra review; we screen addresses before drawings." },
  ],
  vaughan: [
    { name: "Woodbridge", text: "1980s–2000s detached homes with wide setbacks and deep basements — ideal side-entrance candidates. Drainage swales run through many of these subdivisions and shape where the stairwell can go; we design around them on the site plan." },
    { name: "Maple", text: "Same era, same strengths — big driveways, machine-friendly side yards, poured walls that cut cleanly. Most Maple second units need the standard package: entrance, one or two egress windows, slab work." },
    { name: "Thornhill & Concord", text: "Older pockets of sidesplits and bungalows where a rear walkout often beats a side stairwell. We measure the grade and tell you which one your lot supports before you spend on drawings." },
  ],
  etobicoke: [
    { name: "Alderwood & Long Branch", text: "Post-war bungalows on 60-foot lots — the best-value entrance work in the GTA. Basements sit shallow, so many homes need only a cut-down door or a short stairwell instead of a full dig." },
    { name: "Rexdale & Islington", text: "1950s–60s bungalows and back-splits with wide side yards and block foundations that cut predictably. Second-unit demand here is strong and our pricing reflects the straightforward stock." },
    { name: "The Kingsway & Princess Anne", text: "Larger lots, sloped pockets, walkout potential. These projects start with grading and a TRCA screen near the Humber — and often end with a door at grade instead of stairs." },
  ],
  toronto: [
    { name: "East York & The Danforth", text: "1920s–40s semis on rubble or early concrete foundations. Every cut gets an engineer's detail first, party walls get documented, and some walls tell us no — we say it before you pay for drawings." },
    { name: "North York", text: "1950s–70s bungalows and splits on poured concrete. Predictable cuts and standard drainage — our smoothest Toronto stock for entrances and egress enlargements." },
    { name: "Downtown & older west end", text: "Tight side yards and laneway access. Machine logistics drive cost here, and we price them honestly at the quote stage — smaller machines, hand-dig options, and a plan before excavation day." },
  ],
  gta: [
    { name: "Post-war bungalow belts", text: "Etobicoke, older Brampton, Scarborough — shallow basements, wide yards, and the cheapest entrances we build, often a cut-down door instead of a full stairwell." },
    { name: "1980s–2000s subdivisions", text: "Woodbridge, Springdale, Heart Lake, Erin Mills — the standard GTA second-unit stock: poured walls, deep basements, and predictable permits." },
    { name: "Newest growth areas", text: "Milton's south, Mayfield West, Bram West — deep basements, builder rough-ins, and grading easements that shape stairwell siting more than anything else." },
  ],
};

// Per-city "common problems" section (Bano-style) — issues we fix most in each market.
export const LOCATION_PROBLEMS = {
  mississauga: [
    "Window wells with gravel but no drain — flooded rec rooms every spring, especially in older Lakeview homes.",
    "Builder basement sliders that fail the 0.35 m² egress math by centimetres and hold up second-unit registration.",
    "Stairwells poured by cut-rate crews without landing drains — we repair two or three of these a season.",
    "Basement floors cracked from clay settlement under Erin Mills two-storeys — breakout and repour with vapour barrier.",
  ],
  caledon: [
    "Stairwells and wells sited too close to septic beds by builders who never checked the layout — we re-site and fix drainage.",
    "Estate-lot garage slabs poured on uncompacted fill — heaving and cracking within five years.",
    "Older Bolton block foundations cut without an engineer's detail — sagging veneer and failed inspections.",
    "Rural drainage that sends driveway meltwater straight at basement doors — swale and landing redesigns.",
  ],
  georgetown: [
    "Stone and rubble foundations opened without engineering — we assess first and coordinate the P.Eng detail.",
    "Window wells draining into finished basements in Georgetown South's 1970s stock — footing-level tie-ins fix it.",
    "Egress windows under low decks that fail the 550 mm clearance rule — relocated openings that pass.",
    "Slab floors in the older core sitting 10 cm short of legal ceiling height — lowering and repour on one permit.",
  ],
  milton: [
    "Builder-grade basement sliders that fail egress math in nearly every 2000s two-storey — enlargement is routine here.",
    "Stairwells designed into grading easements by other contractors — rejected at review; we design around easements from day one.",
    "Garage-side walls with no man-door — the most-requested one-day job in Harrison and Scott.",
    "New-build basements poured without vapour barrier — moisture wicking that ruins flooring within a year.",
  ],
  vaughan: [
    "Garage slabs from the 1980s–90s reaching end of life together across Woodbridge — scaling, settlement, replacement.",
    "Stairwells flooded by subdivision drainage swales nobody designed around — relocation and proper landing drains.",
    "Egress openings cut too small by window companies that don't do the openable-area math — we re-cut to code.",
    "Second units that failed registration on fire separation — rated assemblies done right the first time.",
  ],
  etobicoke: [
    "1950s bungalow floors cracked and unlevel — breakout, lower for ceiling height, and repour on one permit.",
    "Tiny original basement windows failing every egress requirement — enlargements with drained wells.",
    "Cut-down doors installed without lintels by handymen — sagging block walls and brick cracks above.",
    "Tight Mimico lots where other contractors quoted full digs — cut-down doors at a third of the price.",
  ],
  toronto: [
    "1920s foundations cut without engineering — we document, stabilize and cut properly with P.Eng details.",
    "Window wells tied into century-old drainage that no longer exists — new sump connections instead of guesswork.",
    "Hand-dug entrances started by crews that underestimated the access — we finish them with proper shoring.",
    "Permit files stalled in Toronto Building's queue on incomplete drawings — complete resubmissions that move.",
  ],
  gta: [
    "Gravel-only window wells flooding finished basements across every city we serve — footing tie-ins are the fix.",
    "Openings cut without lintels by cut-rate operators — sagging brick and distorted frames within two seasons.",
    "Slabs poured on unprepared clay — settlement cracks within two winters, repoured properly with base and barrier.",
    "Second units built without permits — we legalize with drawings, staged inspections and registration.",
  ],
};
