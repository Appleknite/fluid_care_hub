---
layout: ../../layouts/ArticleLayout.astro
title: "Thermic Fluid Testing and Analysis"
metaTitle: "Thermic Fluid Testing — Sampling & Interpretation"
description: "Learn how to sample thermic fluid, which laboratory tests matter, how to interpret trends and what action to take."
published: "2026-07-29"
updated: "2026-08-03"
schemaType: "TechArticle"
breadcrumbs:
  - { label: "Home", url: "/" }
  - { label: "Thermic fluid", url: "/thermic-fluid/" }
  - { label: "Testing and analysis", url: "/thermic-fluid/testing-and-analysis/" }
related:
  - { label: "Signs fluid needs replacement", url: "/thermic-fluid/signs-fluid-needs-replacement/" }
  - { label: "Maintenance schedule", url: "/thermic-fluid/maintenance-schedule/" }
faqs:
  - question: "How frequently should thermic fluid be analysed?"
    answer: "A practical general orientation is yearly for stable standard-duty systems and more often for severe or continuous duty, worsening trends or after an upset. Follow supplier and site requirements."
  - question: "Should testing be done in-house or by a specialist?"
    answer: "Routine visual and operating checks can be handled by trained site staff. Laboratory analysis and full-panel interpretation benefit from a qualified laboratory or fluid specialist."
cta: false
---

Thermic-fluid testing should answer a maintenance question: is the fluid stable, is a fault damaging it, can it remain in service, will treatment help, or is replacement needed? A result without a representative sample, fresh-fluid baseline and operating history can mislead.

## 1. Sampling procedure

1. Use an approved live-circulation sample point, not a dead leg or stored drain-off.
2. Put the system in the defined sampling condition and follow site burn and vapour controls.
3. Flush the sample line safely so stagnant material does not dominate.
4. Use a clean, compatible laboratory bottle and avoid water, dirt, lint and solvent.
5. Label the date, system ID, sample point, temperature and operating condition.

> **Sampling rule:** A poor sample location can produce a false reading regardless of laboratory quality. Follow the fluid supplier, laboratory and site procedure for the hot system.

## 2. Testing frequency

| System condition | General testing orientation |
|---|---|
| Stable standard duty at moderate temperature | About every 12 months |
| High-temperature, continuous or severe duty | About every 6 months, or as supplier/site risk requires |
| After overheat, contamination or another major upset | Immediately after the system is made safe and a representative sample can be taken |

<p class="table-note">These are general planning intervals, not universal rules. Increase frequency for worsening trends, critical service, a new charge, treatment follow-up or supplier requirements. See the <a href="/thermic-fluid/maintenance-schedule/">Maintenance Schedule</a> for shift, weekly and monthly operating checks.</p>

## 3. Visual examination

Appearance, odour and sediment can reveal early signs, but they cannot show every degradation mechanism. A falling flash point, for example, may not be visible.

<div class="fluid-swatches" role="img" aria-label="Fluid appearance from fresh amber to used brown to heavily degraded dark fluid"><span class="swatch fresh"><b>Fresh</b></span><span class="swatch used"><b>Used</b></span><span class="swatch degraded"><b>Heavily degraded</b></span></div>

## 4. Viscosity

Rising viscosity can indicate oxidation products, heavy components or contamination by a more viscous fluid. Falling viscosity can indicate lighter contamination or thermal cracking. Compare the same method and temperature with the exact product's fresh-fluid baseline.

<figure class="reference-visual gauge-visual"><svg viewBox="0 0 500 260" role="img" aria-labelledby="gauge-title"><title id="gauge-title">Example viscosity comparison gauge</title><path class="gauge-track" d="M90 205A160 160 0 0 1 410 205"/><path class="gauge-normal" d="M145 95A160 160 0 0 1 355 95"/><line class="gauge-needle" x1="250" y1="205" x2="328" y2="85"/><circle class="gauge-hub" cx="250" cy="205" r="12"/><text class="chart-label" x="76" y="230">Lower</text><text class="chart-label" x="365" y="230">Higher</text></svg><figcaption>Compare change from the product baseline; do not treat this illustrative zone as a specification.</figcaption></figure>

## 5. Acid number

Acid number tracks acidic oxidation products. A rising trend can signal increasing oxygen exposure and is often more useful than one isolated value.

## 6. Flash point

Flash point measures the temperature at which vapours ignite under a specified test. A significant drop can indicate light products from thermal cracking and is fire-risk relevant; method, fluid type and supplier interpretation matter, and flash point is not the same as a safe operating-temperature limit.

## 7. Carbon residue

Carbon residue indicates deposit-forming tendency under the defined test. A rising trend supports the sludge and deposit evidence described in [Signs Fluid Needs Replacement](/thermic-fluid/signs-fluid-needs-replacement/#sludge-deposits-and-filter-blockage).

## 8. Moisture content

Moisture testing detects water ingress. Confirm the result and source because sample handling, cleaning residue, condensation, storage or process leakage can contribute.

## 9. Low boilers

Low boilers are lighter, more volatile fragments associated with thermal cracking. Interpret them against the specific fluid and method.

## 10. High boilers

High boilers are heavier compounds associated with oxidation or polymerisation. Review them with viscosity, acid number and residue rather than in isolation.

## 11. Test interpretation

| Test | What it measures | Directional baseline* | Warning sign | Indicates |
|---|---|---:|---|---|
| Viscosity | Thickness / flow resistance | Within about ±10% of fresh-fluid spec | Sustained change over about 15–20% | Oxidation, cracking or contamination |
| Acid number | Oxidation acids | Often <0.5 mg KOH/g for fresh/healthy fluid; verify product | Steadily rising trend | Active oxidation or acidic contamination |
| Flash point ⚠ | Vapour ignition under a specified test | Near fresh-fluid result; method-specific | Material drop, often evaluated around 10–15°C from baseline | Volatile cracking products; fire-risk relevant |
| Carbon residue | Deposit-forming tendency | Low, product-specific baseline | Noticeable upward trend | Deposit-forming breakdown |
| Moisture | Water in fluid | Often below 0.05%; verify method/product | Any material increase | Water ingress or sampling contamination |
| Low boilers | Lighter volatile fragments | Low, product-specific baseline | Rising percentage | Thermal cracking |
| High boilers | Heavy oxidised/polymerised material | Low, product-specific baseline | Rising percentage | Oxidation / polymerisation |

<p class="table-note"><strong>*Do not use these directional industry-typical figures as universal acceptance limits.</strong> Compare the exact laboratory method and result against the specific product's fresh-fluid baseline, supplier guidance, trend and operating history.</p>

## 12. Recommended action

<figure class="reference-visual"><svg viewBox="0 0 900 320" role="img" aria-labelledby="action-title"><title id="action-title">Action path from laboratory findings</title><g class="diagram-box"><rect x="300" y="20" width="300" height="60" rx="8"/><text x="450" y="56">Review trend + severity</text><rect x="25" y="210" width="250" height="70" rx="8"/><text x="150" y="240">No material flags</text><text x="150" y="261">Continue monitoring</text><rect x="325" y="210" width="250" height="70" rx="8"/><text x="450" y="240">Several moderate flags</text><text x="450" y="261">Investigate + retest</text><rect x="625" y="210" width="250" height="70" rx="8"/><text x="750" y="240">Any severe safety flag</text><text x="750" y="261">Stop and review risk</text></g><path class="flow-line" d="M360 80L150 210M450 80V210M540 80L750 210"/></svg><figcaption>Severity overrides simple flag counting. Always interpret the whole panel with system evidence.</figcaption></figure>

Assign an owner and due date, then take a follow-up sample after treatment, cleaning or replacement. QuickPetro can help interpret results against the system duty and product baseline.

## Common questions

### How frequently should the fluid be analysed?

See [Testing frequency](#testing-frequency). A stable system may use an annual baseline, while severe duty, worsening trends or an upset justify earlier analysis.

### Should testing be done in-house or by a specialist?

Trained site staff can perform routine visual and operating checks. Use a qualified laboratory or fluid specialist for chemical analysis and complex full-panel interpretation.
