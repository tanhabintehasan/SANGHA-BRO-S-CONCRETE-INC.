// Deep-dive extra sections per service — rendered after the main sections on
// service pages. Render-time merge (not DB) so they're version-controlled.

export const SERVICE_EXTRAS = {
  "basement-side-entrance": [
    {
      h2: "Materials we use — and why each one earns its place",
      html: `<p><strong>Concrete:</strong> 32 MPa air-entrained ready-mix for every exterior pour — stairs, walls, landings. Air entrainment is what lets concrete survive Peel Region's freeze-thaw cycles without scaling; interior mixes skip it, exterior mixes never do. <strong>Steel:</strong> 3.5″ × 3.5″ × ¼″ lintel angles on standard openings, engineered beams on wide or load-bearing cuts. <strong>Waterproofing:</strong> sheet membrane on every cut face and stairwell wall — not the thin dampproofing spray that fails under hydrostatic pressure. <strong>Drainage:</strong> 4-inch perforated pipe in ¾″ clear stone, tied to the weeping tile at footing level. <strong>Door:</strong> insulated steel with proper weatherstripping — fire-rated where the OBC requires separation between units.</p>`,
    },
    {
      h2: "What to ask any contractor before they dig — including us",
      html: `<p>Ask these five questions of everyone who quotes you: <strong>1)</strong> Show me the lintel detail on the drawings. <strong>2)</strong> Where does the stairwell drain go? (The answer must be a pipe to the footing tile or a sump — never "the gravel".) <strong>3)</strong> What MPa and air content is the mix? <strong>4)</strong> Who pulls the permit and attends inspections? <strong>5)</strong> Show me your WSIB clearance certificate, dated this year. A contractor who answers all five in writing is a contractor you can hire. We answer all five on every quote.</p>`,
    },
  ],
  "side-door-installation": [
    {
      h2: "The cut sequence that protects your wall",
      html: `<p>Order of operations is everything when you cut a wall people live above. We snap chalk lines and confirm the opening against the drawings, grind the lintel slot and set the steel angle with proper bearing on both sides, core the corners to control the cut line, then make the full diamond-saw cut from outside — water-fed, with the interior polyed off. The wall never goes unsupported, the brick above never drops, and the cut edge is clean enough for the jamb to seat without shimming gymnastics.</p>`,
    },
    {
      h2: "Doors we install and when each is right",
      html: `<p><strong>Insulated steel slab</strong> — the workhorse for side entrances and garage-side doors: secure, weather-tight, paintable, and priced right. <strong>20-minute fire-rated assembly</strong> — required where the OBC calls for separation between a second unit and the main home; self-closing hardware included. <strong>Half-lite steel</strong> — when you want daylight in a basement corridor without losing security. Every door we hang gets new weatherstripping, an adjustable threshold, and a drip cap above — the $40 detail that keeps water off the sill for decades.</p>`,
    },
  ],
  "egress-windows": [
    {
      h2: "How we size the cut for your specific window",
      html: `<p>We start from the code number and work backwards: 0.35 m² net clear opening, no dimension under 380 mm. Then we subtract what the frame and hardware eat. A single-slider loses roughly half its width plus track depth; a casement loses almost nothing; a tilt-and-turn loses nothing. That math decides the rough opening — and the rough opening decides the lintel size and the cut cost. Doing this on paper before touching the wall is why our windows pass inspection the first time.</p>`,
    },
    {
      h2: "What your installation week looks like",
      html: `<p>One opening: dig to the weeping tile on day one morning, cut and set the lintel by afternoon, well and drainage day two, window in and sealed by day three. Multiple openings on the same permit run faster per window — the excavation moves down the wall while the first well is being drained. Inside your home: poly walls, water-fed saws, and a broom-clean room each evening. Permit review runs 8–12 weeks in Brampton before any of this, so the real calendar starts with drawings, not the dig.</p>`,
    },
  ],
  "concrete-slabs": [
    {
      h2: "The four failure modes we engineer against",
      html: `<p><strong>Cracking</strong> — controlled by saw-cut joints within 24 hours, placed so the slab cracks where we chose. <strong>Curling</strong> — edges lift when the top dries faster than the bottom; managed by mix design and curing method. <strong>Moisture wicking</strong> — stopped by the 6-mil vapour barrier that cheap pours skip. <strong>Settlement</strong> — prevented by compacting the granular base in lifts, not dumping gravel and hoping. Every one of these has a line on our quote and a photo in your handover package.</p>`,
    },
    {
      h2: "Ready-mix specs we order and why",
      html: `<p>Interior basement floors: <strong>32 MPa</strong>, standard slump, no air entrainment needed indoors. Exterior flatwork, garage aprons and pads: <strong>32 MPa with 4–7% air entrainment</strong> — the tiny air bubbles give freezing water somewhere to expand into. Structural elements like stairwell walls: higher early-strength mixes with rebar per the engineer's detail. Ready-mix in Ontario runs $175–270/m³ in 2026 — the concrete is rarely the expensive part; the prep under it is, and that is where quotes differ.</p>`,
    },
  ],
  "city-permits": [
    {
      h2: "What examiners actually review, line by line",
      html: `<p>Brampton examiners check the same things every time: the legal survey is legible and signed; the site plan shows setbacks, lot coverage and the 1.2 m path of travel; floor plans show alarm locations and room dimensions; elevations show the new opening with its lintel; the OBC matrix is filled; SB-12 energy compliance is addressed where the scope requires it. Each missing line is a comment cycle, and each comment cycle is weeks. Our sets go in complete because we review them against the examiner's checklist before submission, not after.</p>`,
    },
    {
      h2: "When you need a Committee of Adjustment instead",
      html: `<p>Some projects don't fit the zoning box: a stairwell inside the setback, a third unit on a smaller lot, coverage just over the limit. That route runs through a minor-variance application to the Committee of Adjustment — 2–4 months, a hearing, neighbour notices. We tell you at the feasibility stage whether your project needs it, because a variance-path project has a different calendar and a different risk profile than a straight permit. Knowing early is free; finding out after drawings is not.</p>`,
    },
  ],
};
