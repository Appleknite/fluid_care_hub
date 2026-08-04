---
layout: ../../layouts/ArticleLayout.astro
title: "Thermic Fluid Maintenance Schedule"
metaTitle: "Thermic Fluid Maintenance Schedule & Checklist"
description: "A complete shift, weekly, monthly and shutdown maintenance schedule for thermic fluid systems, with what to check and why it matters."
published: "2026-07-30"
updated: "2026-08-03"
schemaType: "TechArticle"
breadcrumbs:
  - label: "Home"
    url: "/"
  - label: "Thermic fluid"
    url: "/thermic-fluid/"
  - label: "Maintenance schedule"
    url: "/thermic-fluid/maintenance-schedule/"
related:
  - label: "Testing and analysis"
    url: "/thermic-fluid/testing-and-analysis/"
  - label: "Signs fluid needs replacement"
    url: "/thermic-fluid/signs-fluid-needs-replacement/"
faqs:
  - question: "Can filtration extend thermic fluid life?"
    answer: "Filtration removes particles and can slow deposit buildup, but it cannot reverse chemical degradation such as oxidation or thermal cracking."
  - question: "Why is the circulation pump noisy or cavitating?"
    answer: "Common causes include low fluid level, air ingress, restriction, excessive cold viscosity or pump-condition problems. Follow the approved inspection procedure."
  - question: "Why is the expansion tank becoming hot?"
    answer: "Some warmth can be normal, but unexpected or excessive heat can point to circulation, venting or system-design problems that increase oxidation exposure."
  - question: "How can thermic fluid life be increased?"
    answer: "Maintain circulation, respect bulk and film-temperature limits, control air exposure, prevent contamination, inspect the system and analyse the fluid on schedule."
cta: false
---

Use this schedule to answer one practical question: what should operators and maintenance teams check each shift, week, month and shutdown? Adapt it to the fluid supplier, equipment manufacturer, site risk assessment and legal requirements.

## Shift checks

An operator should check these items every shift:

- fluid level at the expansion tank;
- visible leaks around pumps, flanges and valves;
- unusual noise, vibration or smell from the system;
- temperature and pressure gauges reading within the normal operating range.

> **Beginner note:** These are quick visual and gauge checks—seconds per item, not a formal inspection. The goal is to catch anything obviously wrong before it becomes serious.

## Weekly checks

Add these checks once a week:

- filter or strainer visual condition;
- pump sound and vibration;
- expansion-tank level trend compared with the previous week, not only the current reading.

> **Beginner note:** These build on the shift checks with a few extra items that do not need attention every shift but should not wait a full month.

## Monthly checks

Carry out a more detailed monthly review:

- inspect flanges, seals and valve packing directly for leaks;
- review the month’s logged temperature and pressure trends;
- inspect the physical condition of the expansion tank, not only its level.

## Fluid-level monitoring

Keep the fluid level consistent. A low level increases the risk of air entering the circuit and can cause pump cavitation. Check the current level each shift and compare its trend each week.

> **Beginner note:** A slowly dropping fluid level over several weeks, even with no visible leak, is worth investigating. It can indicate a slow leak or excessive venting during thermal expansion.

## Temperature monitoring

Track bulk temperature, return temperature and heater surface or film temperature where the system is instrumented for it. A trend over time is more useful than one isolated reading. It shows gradual drift and makes abnormal events easier to identify.

<figure class="trend-chart">
  <svg viewBox="0 0 760 300" role="img" aria-labelledby="temperature-trend-title temperature-trend-desc">
    <title id="temperature-trend-title">Example thermic fluid temperature trend over six weeks</title>
    <desc id="temperature-trend-desc">Bulk temperature stays near 285 degrees Celsius for five weeks, then rises to 306 degrees in week six and is marked for investigation.</desc>
    <line class="chart-grid" x1="76" y1="48" x2="720" y2="48"></line>
    <line class="chart-grid" x1="76" y1="118" x2="720" y2="118"></line>
    <line class="chart-grid" x1="76" y1="188" x2="720" y2="188"></line>
    <line class="chart-axis" x1="76" y1="24" x2="76" y2="236"></line>
    <line class="chart-axis" x1="76" y1="236" x2="720" y2="236"></line>
    <text class="chart-label" x="16" y="53">310°C</text>
    <text class="chart-label" x="16" y="123">290°C</text>
    <text class="chart-label" x="16" y="193">270°C</text>
    <text class="chart-label" x="91" y="268">W1</text>
    <text class="chart-label" x="207" y="268">W2</text>
    <text class="chart-label" x="323" y="268">W3</text>
    <text class="chart-label" x="439" y="268">W4</text>
    <text class="chart-label" x="555" y="268">W5</text>
    <text class="chart-label" x="671" y="268">W6</text>
    <path class="chart-line" d="M105 137 L221 130 L337 134 L453 126 L569 119 L685 63"></path>
    <circle class="chart-point" cx="105" cy="137" r="5"></circle>
    <circle class="chart-point" cx="221" cy="130" r="5"></circle>
    <circle class="chart-point" cx="337" cy="134" r="5"></circle>
    <circle class="chart-point" cx="453" cy="126" r="5"></circle>
    <circle class="chart-point" cx="569" cy="119" r="5"></circle>
    <circle class="chart-alert" cx="685" cy="63" r="7"></circle>
    <text class="chart-alert-label" x="568" y="36">Investigate</text>
  </svg>
  <figcaption>Example only: a logged trend exposes a developing change that a single spot-check may miss.</figcaption>
</figure>

> **Beginner note:** Film temperature is the value most closely linked to fluid degradation. See [Choosing Fluid by Industry](/thermic-fluid/choosing-fluid-by-industry/) for why bulk and film temperature differ.

## Pressure and flow monitoring

A drop in pressure or flow can indicate an early circulation problem. It may appear before the warning signs described in [Signs Fluid Needs Replacement](/thermic-fluid/signs-fluid-needs-replacement/) become visible.

> **Beginner note:** This is your earliest warning system. Catching a flow drop here can prevent the symptoms covered in Signs Fluid Needs Replacement from developing at all.

## Filter and strainer care

Inspect filters and strainers weekly. Clean or replace them monthly, or sooner when differential pressure or visual condition shows a restriction. Record what the filter captured before discarding the debris.

- Carbon-like particles can indicate thermal cracking.
- Fine sludge can indicate oxidation.
- Metal or foreign material can indicate wear or contamination.

> **Beginner note:** What is caught in the filter is a free diagnostic. Carbon-like particles suggest thermal cracking, while fine sludge suggests oxidation. Look before you clean and discard it.

Filtration can extend useful life to a degree by removing particulates and slowing deposit buildup. It cannot reverse chemical degradation such as oxidation or thermal cracking, so it is not a substitute for analysis and eventual replacement.

## Pump inspection

Listen for abnormal pump noise and vibration during weekly checks. Each month, inspect seal condition, bearing condition and any change in vibration. Use the pump manufacturer’s requirements for formal inspection and service intervals.

Noise or cavitation can result from low fluid level, air ingress, restriction, excessive cold viscosity or a pump problem. Check system level and approved operating evidence before assuming the pump itself is the only cause.

## Leak inspection

Common leak points include flanges, pump seals and valve packing. Check them each shift, then inspect them directly during the monthly review and planned shutdown.

<blockquote class="safety-warning"><p><strong>⚠ Safety warning:</strong> A small drip in a hot thermic fluid system is not a minor issue. High-temperature fluid contact and fire risk mean any leak should be treated as urgent, not scheduled for “next time.”</p></blockquote>

## Fluid analysis

Fluid analysis confirms whether condition is stable, changing or near the end of practical service. The sampling method, test schedule and interpretation are covered in the dedicated guide.

<a class="learn-more-card" href="/thermic-fluid/testing-and-analysis/">
  <strong>Thermic Fluid Testing and Analysis</strong>
  <span>Review sampling, core tests, interpretation and follow-up actions.</span>
</a>

## Heater and exchanger cleaning

Set cleaning frequency from evidence, not a fixed calendar date. Fluid-analysis results, filter debris, pressure and temperature trends, and measured heat-transfer performance should show when cleaning is justified.

> **Beginner note:** Cleaning frequency should be driven by what fluid analysis and filter debris show, not a fixed calendar. See Fluid Analysis and Filter Care above.

## Shutdown maintenance

Complete tasks that cannot be done safely or fully while the system is operating:

- carry out a full internal inspection where components are accessible;
- clean the heater or exchanger when the evidence indicates it;
- inspect leak points that are inaccessible during operation;
- check components that cannot be assessed while the system is running.

## Maintenance records

Log temperature and pressure trends, fluid-analysis results, maintenance actions and dates. These records make trend-based monitoring possible and help the next person understand why work was performed.

> **Beginner note:** Good records are what make trend-watching possible. A single reading tells you little; a logged history shows direction and rate of change.

## Master maintenance schedule

| Task | Shift | Weekly | Monthly | Shutdown | Est. time |
|---|---:|---:|---:|---:|---:|
| Fluid level check | ✓ |  |  |  | ~2 min |
| Visual leak inspection | ✓ |  | ✓ thorough | ✓ | ~5 min / ~30 min / approx. 1–2 hrs |
| Temperature and pressure gauge check | ✓ |  |  |  | ~2 min |
| Filter or strainer visual check |  | ✓ |  |  | ~10 min |
| Pump sound and vibration check |  | ✓ |  |  | ~10 min |
| Expansion-tank level trend |  | ✓ | ✓ condition |  | ~5 min / ~20 min |
| Filter or strainer cleaning |  |  | ✓ or as needed |  | approx. 30–60 min |
| Pump seal and bearing inspection |  |  | ✓ |  | approx. 30–60 min |
| Detailed leak inspection |  |  | ✓ | ✓ | ~30 min / approx. half day |
| Fluid sample for lab analysis |  |  | Per testing schedule |  | — |
| Heater or exchanger cleaning |  |  | As indicated by analysis | ✓ | approx. half day–full day |

<p class="table-note">This schedule is a general starting point. Always follow your specific system manufacturer’s recommendations where they differ. Time estimates are approximate and vary by system size.</p>

## Common questions

### Can filtration extend the fluid's life?

Yes, to a degree. Filtration removes particles and can slow deposit buildup, but it cannot reverse oxidation or thermal cracking.

### Why is the circulation pump noisy or cavitating?

Common causes include low level, air ingress, restriction, excessive cold viscosity or pump-condition problems. Follow the approved inspection procedure.

### Why is the expansion tank becoming hot?

Some warmth can be normal. Unexpected or excessive heat can indicate circulation, venting or design problems that increase oxidation exposure; see [Operational and design causes](/thermic-fluid/signs-fluid-needs-replacement/#operational-and-design-causes).

### How can thermic fluid life be increased?

Maintain adequate circulation, respect bulk and film-temperature limits, control air exposure, prevent contamination, inspect the system and analyse the fluid on schedule.
