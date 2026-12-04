---
title: Properties
author: Dainius Jenkus
date: 2010-06-30
last_updated: 4 December 2026
category: Properties
layout: post
nav_order: 40
title_in_card: true
---

<style>
.os-props-page {
  --blue: #0a4e76;
  --blue2: #0f6e9f;
  --orange: #f16b21;
  --orange2: #ff8a3d;
  --ink: #14202b;
  --muted: #617180;
  --line: rgba(20, 35, 50, 0.12);
  --soft: #f7fafc;
  --shadow: 0 14px 34px rgba(20, 35, 50, 0.10);
  --shadow2: 0 22px 58px rgba(10, 78, 118, 0.18);
}

.os-props-page * {
  box-sizing: border-box;
}

.os-props-hero {
  position: relative;
  overflow: hidden;
  margin: 0 0 26px;
  padding: 38px;
  border-radius: 28px;
  background:
    radial-gradient(circle at 88% 10%, rgba(241, 107, 33, 0.30), transparent 30%),
    linear-gradient(135deg, #062f50, var(--blue), var(--blue2));
  color: white;
  box-shadow: var(--shadow2);
}

.os-props-hero::after {
  content: "OptimalSlope";
  position: absolute;
  right: -30px;
  top: 50%;
  transform: translateY(-50%) rotate(-6deg);
  font-size: clamp(70px, 11vw, 150px);
  font-weight: 1000;
  letter-spacing: -0.06em;
  color: rgba(255, 255, 255, 0.08);
  pointer-events: none;
  white-space: nowrap;
}

.os-props-hero .kicker,
.os-props-hero-title,
.os-props-hero p {
  position: relative;
  z-index: 1;
}

.os-props-hero .kicker {
  color: #ffd9c4;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.os-props-hero .os-props-hero-title {
  padding: 0;
  border: 0;
  margin: 10px 0 12px;
  color: white;
  font-size: clamp(38px, 5vw, 64px);
  font-weight: 900;
  line-height: 0.98;
  letter-spacing: -0.055em;
}

.os-props-hero p {
  max-width: 840px;
  margin: 0;
  color: rgba(255, 255, 255, 0.86);
  font-size: 18px;
  line-height: 1.5;
}

.os-props-nav {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 14px;
  margin: 0 0 30px;
}

.os-props-nav a {
  display: block;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background:
    radial-gradient(circle at 100% 0%, rgba(241, 107, 33, 0.09), transparent 35%),
    linear-gradient(180deg, #ffffff, #f7fafc);
  color: var(--ink);
  text-decoration: none;
  box-shadow: var(--shadow);
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
}

.os-props-nav a:hover {
  transform: translateY(-3px);
  border-color: rgba(241, 107, 33, 0.36);
  box-shadow: 0 18px 42px rgba(20, 35, 50, 0.14);
  text-decoration: none;
}

.os-props-nav .icon {
  display: inline-grid;
  place-items: center;
  width: 34px;
  height: 34px;
  margin-bottom: 10px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--blue), var(--blue2));
  color: white;
  font-weight: 1000;
}

.os-props-nav strong {
  display: block;
  margin-bottom: 6px;
  color: var(--blue);
  font-size: 17px;
}

.os-props-nav span {
  display: block;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.4;
}

.os-props-section {
  margin: 32px 0;
  border: 1px solid var(--line);
  border-radius: 26px;
  background: white;
  box-shadow: var(--shadow);
  overflow: hidden;
}

.os-props-section-head {
  padding: 24px 28px 18px;
  border-bottom: 1px solid rgba(20, 35, 50, 0.08);
  background:
    radial-gradient(circle at 96% 0%, rgba(241, 107, 33, 0.12), transparent 28%),
    radial-gradient(circle at 0% 0%, rgba(10, 78, 118, 0.11), transparent 34%),
    linear-gradient(180deg, #ffffff, #f6fafc);
}

.os-props-section-head .label {
  color: var(--orange);
  font-weight: 1000;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 12px;
}

.os-props-section-head h2,
.os-props-section-head h3 {
  margin: 8px 0 8px;
  color: var(--ink);
  font-size: clamp(26px, 3vw, 40px);
  line-height: 1.05;
  letter-spacing: -0.04em;
  scroll-margin-top: 90px;
}

.os-props-section-head p {
  margin: 0;
  max-width: 900px;
  color: var(--muted);
  line-height: 1.5;
}

.os-props-section-body {
  padding: 24px 28px 30px;
}

.os-props-page p,
.os-props-page li {
  line-height: 1.58;
}

.os-subtitle {
  margin: 24px 0 10px;
  color: var(--blue);
  font-size: 20px;
  font-weight: 900;
}

.os-note,
.os-tip,
.os-warning,
.os-recommendation {
  margin: 18px 0;
  padding: 16px 18px;
  border-radius: 16px;
  line-height: 1.5;
}

.os-note {
  border: 1px solid rgba(10, 78, 118, 0.18);
  background: #eef6fb;
}

.os-tip,
.os-recommendation {
  border: 1px solid rgba(241, 107, 33, 0.28);
  background: #fff7f1;
}

.os-warning {
  border: 1px solid rgba(197, 73, 50, 0.28);
  background: #fff3f0;
}

.os-note strong,
.os-tip strong,
.os-warning strong,
.os-recommendation strong {
  color: var(--blue);
}

.os-card-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(240px, 1fr));
  gap: 14px;
  margin: 18px 0;
}

.os-card {
  padding: 16px 18px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background:
    radial-gradient(circle at 100% 0%, rgba(241, 107, 33, 0.06), transparent 34%),
    linear-gradient(180deg, #ffffff, #f8fbfd);
  box-shadow: 0 8px 22px rgba(20, 35, 50, 0.06);
}

.os-card strong {
  display: block;
  margin-bottom: 7px;
  color: var(--blue);
  font-size: 17px;
}

.os-card p {
  margin: 0;
  color: var(--muted);
}

.os-props-table {
  width: 100%;
  border-collapse: collapse;
  margin: 18px 0;
  overflow: hidden;
  border-radius: 16px;
  box-shadow: 0 8px 22px rgba(20, 35, 50, 0.06);
}

.os-props-table th,
.os-props-table td {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(20, 35, 50, 0.09);
  text-align: left;
  vertical-align: top;
}

.os-props-table th {
  background: #eef6fb;
  color: var(--blue);
  font-weight: 900;
}

.os-props-table tr:last-child td {
  border-bottom: none;
}

.os-props-table td:first-child {
  font-weight: 900;
  color: var(--blue);
}

.os-props-page code {
  color: var(--blue);
  background: #eef6fb;
  border: 1px solid rgba(10, 78, 118, 0.12);
  border-radius: 6px;
  padding: 1px 6px;
}

.os-checklist {
  display: grid;
  gap: 12px;
  margin: 18px 0;
}

.os-check {
  padding: 15px 17px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: linear-gradient(180deg, #ffffff, #f8fbfd);
  box-shadow: 0 8px 22px rgba(20, 35, 50, 0.05);
}

.os-check strong {
  display: block;
  color: var(--blue);
  margin-bottom: 5px;
}

.os-include-frame {
  margin: 20px 0;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #f8fbfd;
  box-shadow: 0 8px 22px rgba(20, 35, 50, 0.06);
}

@media (max-width: 850px) {
  .os-card-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 650px) {
  .os-props-hero {
    padding: 28px;
  }

  .os-props-section-body {
    padding: 20px;
  }

  .os-props-table {
    font-size: 14px;
  }
}
</style>

<div class="os-props-page" markdown="1">

<section class="os-props-hero" markdown="0">
<div class="kicker">Simulation input reference</div>
<h1 id="{{ page.id }}" class="os-props-hero-title no_toc">Properties</h1>
<p>Reference guide for slope anchors, bench and rock inputs, loads, faults, roads, and groundwater settings used to define simulations.</p>
</section>

<div class="os-props-nav" markdown="0">
<a href="#defining-bench-height">
<span class="icon">1</span>
<strong>Bench Height</strong>
<span>Understand fixed and estimated bench height definitions.</span>
</a>

<a href="#bench-properties">
<span class="icon">2</span>
<strong>Bench Properties</strong>
<span>Review unit weight, bench face angle, berm width, and bench count.</span>
</a>

<a href="#rock-properties">
<span class="icon">3</span>
<strong>Rock Properties</strong>
<span>Set rock-mass strength, CNI joint sets and ALM2 bedding parameters.</span>
</a>

<a href="#general-section-properties">
<span class="icon">4</span>
<strong>Section Properties</strong>
<span>Define the slope anchor, slope geometry, target FoS, loads, roads, and water-pressure method.</span>
</a>

<a href="#transfer-section-properties">
<span class="icon">5</span>
<strong>Transfer Properties</strong>
<span>Reuse section settings and mapped layer properties on another section.</span>
</a>

<a href="#faults">
<span class="icon">6</span>
<strong>Faults</strong>
<span>Add fault polylines, define fault segmentation, and assign material properties.</span>
</a>

<a href="#water-table">
<span class="icon">7</span>
<strong>Water Table</strong>
<span>Define the piezometric line for selected cross-sections.</span>
</a>
</div>

<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Bench geometry</div>
<h2 id="defining-bench-height">Defining Bench Height</h2>
<p>Bench height can be fixed for a section or inherited from a parent 3D rock model during slicing.</p>
</div>
<div class="os-props-section-body" markdown="1">

At this stage, a **fixed bench height** is used for each rock or section layer.

When working with **3D rock models**, if a bench height is defined, it is automatically **inherited by the section** from its parent shape during the slicing operation. This ensures consistency between the 3D model and the generated section geometry. If required, the section's bench height can be edited later.

By default, bench height is set by **specifying a bench height** for either:

- a **section**, or
- a **3D rock model (stratigraphy)**.

Alternatively, in the **section properties**, the bench height can be **estimated** by specifying:

- the **number of benches**, and
- the **slope height**.

The software will calculate the corresponding bench height automatically.

<div class="os-callout os-callout--important" markdown="1">
For example, if slope height = 120 m and number of benches = 12, then bench height = 10 m.
</div>

<div class="os-subtitle">Bench-compatible slope height</div>

Bench-compatible slope height is the greatest height that accommodates full benches at their specified heights without exceeding the target slope height.

<div class="os-callout os-callout--important" markdown="1">
For example, slope height = 385 m and bench height = 10 m gives a bench-compatible slope height of 380 m. Adding another full bench would exceed the defined slope height.
</div>

See [Target and Bench-Compatible Slope Heights](#target-and-bench-compatible-slope-heights) for the difference between retaining full-height benches and using a shorter crest bench to reach the target.

</div>
</section>

<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Bench input table</div>
<h2 id="bench-properties">Bench Properties</h2>
<p>Bench properties describe the basic geometry and unit weight used for bench generation.</p>
</div>
<div class="os-props-section-body" markdown="1">

<table class="os-props-table">
<thead>
<tr>
<th>Name</th>
<th>Measurement type</th>
<th>Info</th>
</tr>
</thead>
<tbody>
<tr>
<td>Unit Weight</td>
<td>kN/m³</td>
<td>Unit weight in kN/m³.</td>
</tr>
<tr>
<td>Bench Face Angle</td>
<td>Degrees</td>
<td>Bench face inclination.</td>
</tr>
<tr>
<td>Min Berm Width</td>
<td>m</td>
<td>Minimum berm width.</td>
</tr>
<tr>
<td>Number of benches</td>
<td>-</td>
<td>Number of benches, set only if <strong>Bench defined by</strong> = <strong>No. of benches</strong>.</td>
</tr>
<tr>
<td>Bench Height</td>
<td>m</td>
<td>The height of each bench.</td>
</tr>
</tbody>
</table>

</div>
</section>

<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Material strength</div>
<h2 id="rock-properties">Rock Properties</h2>
<p>Rock strength properties are set according to the selected strength model.</p>
</div>
<div class="os-props-section-body" markdown="1">

Select the strength model for the material, then enter its corresponding parameters. The models below use different descriptions of rock-mass strength; choose inputs appropriate to the geological conditions and available test data.

Choose a model: [Hoek-Brown](#hoek-brown-strength-model), [Mohr-Coulomb](#mohr-coulomb-strength-model), [CNI](#cni-strength-model) or [ALM2](#alm2-strength-model).

<h3 id="hoek-brown-strength-model" class="os-subtitle">Hoek-Brown Strength Model</h3>

<table class="os-props-table">
<thead>
<tr>
<th>Name</th>
<th>Measurement type</th>
<th>Info</th>
</tr>
</thead>
<tbody>
<tr>
<td>σ_ci</td>
<td>MPa</td>
<td>Unconfined compressive strength of the intact rock.</td>
</tr>
<tr>
<td>Geological Strength Index</td>
<td>-</td>
<td>Geological Strength Index for the rock mass.</td>
</tr>
<tr>
<td>Intact rock m_i value</td>
<td>-</td>
<td>Value controlling the Hoek-Brown curvature.</td>
</tr>
<tr>
<td>σ3_max</td>
<td>MPa</td>
<td>Minor principal stress averaged along the likely slope failure surface. If unavailable, set to <code>-1</code>.</td>
</tr>
<tr>
<td>Disturbance Factor</td>
<td>-</td>
<td>Factor accounting for rock mass strength reduction due to stress relaxation and blasting.</td>
</tr>
</tbody>
</table>

<h3 id="mohr-coulomb-strength-model" class="os-subtitle">Mohr-Coulomb Strength Model</h3>

<table class="os-props-table">
<thead>
<tr>
<th>Name</th>
<th>Measurement type</th>
<th>Info</th>
</tr>
</thead>
<tbody>
<tr>
<td>Friction Angle</td>
<td>Degrees</td>
<td>Angle of shearing resistance, also known as internal friction, of the rock mass.</td>
</tr>
<tr>
<td>Cohesion</td>
<td>kPa</td>
<td>Cohesion of the rock mass.</td>
</tr>
</tbody>
</table>

<div class="os-callout os-callout--important" markdown="1">
Bench and rock properties can be set for individual 3D stratigraphic models. If sections are generated using the slicing tool, they automatically inherit these properties. If sections are imported directly, properties can be set manually for each layer in a particular section.
</div>

For anisotropic strength, see the [CNI model and joint-set guide](#cni-strength-model) or the [ALM2 setup guide](#alm2-strength-model).

</div>
</section>

<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Anisotropic strength</div>
<h3 id="cni-strength-model">Anisotropic CNI (Cylwik, 2021)</h3>
<p>Describe joint sets and inspect how rock-mass strength varies with shear-plane orientation.</p>
</div>
<div class="os-props-section-body" markdown="1">

CNI calculates direction-dependent cohesion and friction angle using fracture strength, intact-rock strength, RQD and the orientation and dimensions of the joint sets within a rock material.

Follow the six steps below to enter the material inputs, check the directional strength previews and apply the settings.

**Before you start:** have the fracture and intact-rock strengths, RQD, section orientation and joint-set measurements available. Use parameters selected for your material; screenshot values are examples.

{% include cni-guide.html %}

<h4 id="cni-joint-set-guide">CNI Joint-Set Guide</h4>

{% include cni-joint-guide.html %}

<details class="os-reference">
<summary>CNI inputs and section orientation</summary>
<div class="os-reference-body" markdown="1">

- Enter fracture and intact-rock cohesion in **kPa**, friction angles in **degrees**, and **RQD as a percentage**. The intact-rock weighting factor is estimated from RQD; **Override estimate** allows an explicit value to be entered.
- Each joint set has an occurrence probability between **0 and 1**, a dip and geographic dip direction, and mean length and spacing in **metres**.
- Geographic bearings are **clockwise from North**. **Model +Y geographic bearing** relates the model coordinate system to North. The section azimuth can be entered or calculated from the section geometry, according to the selected orientation source.
- The section plot and numerical table use the same directional strength values as the simulation export. The app accounts for the selected failure direction, including reversed section orientations. The stereonets describe the material across 3D orientations.

</div>
</details>

<details class="os-reference">
<summary id="cni-inherited-settings-and-section-overrides">Use 3D settings or edit a section</summary>
<div class="os-reference-body" markdown="1">

Cross-sections generated from a 3D rock unit initially use its CNI inputs. Use **Edit section inputs** to change the selected section layer independently. Applying the changes leaves the source rock unit and other sections unchanged. **Use 3D source settings** restores inheritance from the source unit. Materials in directly imported sections have their own inputs.

</div>
</details>

<details class="os-reference">
<summary id="cni-model-reference">CNI model reference</summary>
<div class="os-reference-body" markdown="1">

Cylwik, S. D. (2021). [Three-Dimensional Anisotropic Shear Strength of Jointed Rock Masses](https://www.cnitucson.com/publications/2021_cylwik_a1799_2_v2.pdf). 55th U.S. Rock Mechanics/Geomechanics Symposium, Houston, Texas, 20–23 June. ARMA 21–1799.

</div>
</details>

For a worked example with input tables, app screenshots and a saved simulation result, follow [Tutorial 5: Anisotropic Slope Optimisation with CNI]({{ '/pages/tutorials/case-5/' | relative_url }}).

</div>
</section>

{% include task-guide-styles.html %}

<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Anisotropic strength</div>
<h3 id="alm2-strength-model">Anisotropic Linear Model (ALM2)</h3>
<p>Enter bedding and rock-mass strengths, define bedding orientation, and check the settings for your section.</p>
</div>
<div class="os-props-section-body" markdown="1">

**Anisotropic linear (ALM2)** represents **strength anisotropy**: shear strength varies with the orientation of the shear plane relative to bedding. It uses separate Mohr-Coulomb cohesion and friction-angle parameters for the **bedding planes** and the **rock mass**. Four transition angles allow different transitions between bedding and rock-mass strength on either side of the bedding plane.

Select **Anisotropic linear (ALM2)** in the material's strength-model selector and open its parameters. Follow the five steps below to enter the inputs, check the previews and apply the settings.

**Before you start:** have the bedding and rock-mass strength parameters, bedding orientation and four transition angles available. Use parameters selected for your material; screenshot values are examples.

A **3D rock unit** requires true bedding dip and geographic dip direction. An apparent dip entered directly is a section-specific input; it cannot define the bedding orientation of a shared 3D material.

{% include alm2-guide.html %}

#### ALM2 Details
{: #alm2-details }

Expand a topic for definitions and additional guidance.

<details class="os-reference">
<summary>Strength parameters and units</summary>
<div class="os-reference-body" markdown="1">

| Input | Units | Meaning |
| --- | --- | --- |
| **Bedding strength — Cohesion** | kPa | Cohesion of the bedding planes. |
| **Bedding strength — Friction angle** | Degrees | Friction angle of the bedding planes. |
| **Rock-mass strength — Cohesion** | kPa | Cohesion of the rock mass. |
| **Rock-mass strength — Friction angle** | Degrees | Friction angle of the rock mass. |
{: .os-props-table }

Cohesion must be non-negative. Friction angles must be at least 0° and less than 90°. Use parameters selected for your material; screenshot values are examples.

If rock-mass cohesion or friction angle is below its bedding value, the app shows a **warning**. This does not prevent applying otherwise valid inputs. Transition pairs must still satisfy **0 ≤ A < B ≤ 90°**, and all required inputs must be finite and within their allowed ranges.

</div>
</details>

<details class="os-reference">
<summary>Transition angle definitions</summary>
<div class="os-reference-body" markdown="1">

The editor measures the angle of the shear plane relative to bedding as **shear-plane dip minus bedding dip**. Angles are expressed between −90° and +90° because a plane repeats every 180°. **A1/B1** apply to negative relative angles, and **A2/B2** to positive relative angles.

- Bedding strength applies from **−A1 to +A2**.
- Between **−B1 and −A1**, and between **+A2 and +B2**, strength transitions between the bedding and rock-mass envelopes.
- Rock-mass strength is reached at **−B1** and **+B2**.

When using true dip and dip direction, the two sides are defined relative to the bedding dip direction. For directly entered apparent dip, they are defined relative to the section's reference +X direction. The app accounts for section orientation automatically; do not manually swap A1/A2 and B1/B2 simply because a section is reversed.

The diagram displays the angular transition, rather than a factor-of-safety result. It can be previewed as soon as the four transition angles are valid, even while other fields are incomplete.

</div>
</details>

<details class="os-reference">
<summary>True and apparent dip</summary>
<div class="os-reference-body" markdown="1">

Apparent dip depends on the section orientation. A section along the bedding dip direction shows the true dip. A section along strike shows an apparent dip of 0° for non-vertical bedding. The app accounts for section orientation and any mirroring required by the selected failure direction when preparing simulation inputs.

For vertical bedding, apparent dip cannot be determined when the section plane is parallel to the bedding plane. The app flags this as undefined. Review the bedding and section orientations before exporting simulation inputs.

</div>
</details>

<details class="os-reference">
<summary id="inherited-settings-and-section-overrides">Use 3D settings or edit a section</summary>
<div class="os-reference-body" markdown="1">

Cross-sections generated from a 3D rock unit use that unit's ALM2 parameters. Use **Edit section inputs** to change the parameters for a rock layer in one section. Applying the changes affects only that layer in the selected section; the 3D rock unit and other sections keep their existing parameters. **Use 3D source settings** restores the link to the 3D rock unit, so the section uses its latest parameters.

</div>
</details>

<details class="os-reference">
<summary>ALM2 references</summary>
<div class="os-reference-body" markdown="1">

The parameter window also includes **ALM2 transition angles and references**. It links to both parts of Mercer's model-development overview:

- Mercer, K. G. (2012). [The history and development of the anisotropic linear model: Part 1](https://acg.uwa.edu.au/wp-content/uploads/2020/06/NL38_web.pdf#page=13). Australian Centre for Geomechanics Newsletter, Vol. 38, July, pp. 13–16.
- Mercer, K. G. (2013). [The history and development of the anisotropic linear model: Part 2](https://acg.uwa.edu.au/wp-content/uploads/2020/06/NL40_web_refs.pdf#page=1). Australian Centre for Geomechanics Newsletter, Vol. 40, July, pp. 1–5.

The documented ALM2 inputs require a simulation solver that supports ALM2.

</div>
</details>

</div>
</section>

<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Section-level inputs</div>
<h2 id="general-section-properties">General Section Properties</h2>
<p>General section properties define the fixed slope endpoint, slope geometry, target factor of safety, loads, and road inputs.</p>
</div>
<div class="os-props-section-body" markdown="1">

<table class="os-props-table">
<thead>
<tr>
<th>Name</th>
<th>Measurement type</th>
<th>Info</th>
</tr>
</thead>
<tbody>
<tr>
<td>Slope Anchor</td>
<td>-</td>
<td>Selects the fixed endpoint used to define the slope: <strong>Crest</strong> or <strong>Toe</strong>.</td>
</tr>
<tr>
<td>Crest Position</td>
<td>m</td>
<td>Local horizontal crest coordinate. Available when <strong>Crest</strong> is the active slope anchor.</td>
</tr>
<tr>
<td>Toe Position</td>
<td>m</td>
<td>Local horizontal toe coordinate. Available when <strong>Toe</strong> is the active slope anchor.</td>
</tr>
<tr>
<td>Toe Elevation</td>
<td>m</td>
<td>Vertical toe coordinate. It can be entered or selected in the visualiser after the toe position is defined.</td>
</tr>
<tr>
<td>Target Slope Height</td>
<td>m</td>
<td>Target slope height in crest-anchor mode. In toe-anchor mode, slope height is calculated from the selected toe and section geometry.</td>
</tr>
<tr>
<td>Bench-Compatible Slope Height</td>
<td>m</td>
<td>Calculated height of the full-bench arrangement that fits within the target slope height. It may be lower than the target.</td>
</tr>
<tr>
<td>Target FoS</td>
<td>-</td>
<td>Target factor of safety.</td>
</tr>
<tr>
<td>Failure Direction</td>
<td>-</td>
<td>Defines whether failure and slope generation proceed from right to left or left to right.</td>
</tr>
<tr>
<td>Road width</td>
<td>m</td>
<td>Width of a road.</td>
</tr>
<tr>
<td>Road Vertical Position (Z)</td>
<td>m</td>
<td>Road Z position coordinate.</td>
</tr>
</tbody>
</table>

<h3 id="target-and-bench-compatible-slope-heights" class="os-subtitle">Target and Bench-Compatible Slope Heights</h3>

The two heights describe different aspects of the slope geometry:

- **Target slope height** is the requested overall vertical height, not the height of an individual bench. In **Crest** anchor mode, enter it in the **Slope Geometry** panel.
- **Bench-compatible slope height** is the height that can be formed using full benches at their specified heights without exceeding the target. It matches the target when the benches fit exactly; otherwise, it is lower because another full bench would exceed the target.

For example, with a **330 m target** and a uniform bench height:

<table class="os-props-table">
<thead>
<tr><th>Bench height</th><th>Height option</th><th>Bench arrangement</th><th>Resulting slope height</th></tr>
</thead>
<tbody>
<tr><td>15 m</td><td>Use full benches</td><td>22 full benches × 15 m</td><td>330 m — exact fit</td></tr>
<tr><td>20 m</td><td>Use full benches</td><td>16 full benches × 20 m</td><td>320 m — below the target</td></tr>
<tr><td>20 m</td><td>Use target height</td><td>16 full benches × 20 m + one 10 m crest bench</td><td>330 m — reaches the target</td></tr>
</tbody>
</table>

With 20 m benches, a seventeenth full bench would give **340 m**, exceeding the 330 m target. **Use target height** reaches the target slope height by shortening the top (crest) bench if needed. All other benches keep their specified height.

{% include expandable-image.html
   src="/assets/tutorial/use-target-height-v2.png"
   title="Use Target Height"
   alt="Illustration of the Use target height button explaining that only the top crest bench is shortened if needed and all other benches keep their specified height"
   width="2172" height="724" preview_width="354"
   caption="Illustration of the Use target height control."
%}

<div class="os-callout os-callout--recommendation" markdown="1">
Select **Use full benches** when every bench must keep its specified height. Select **Use target height** when the requested overall height is needed and a shorter crest bench is acceptable.
</div>

The panel displays the button for changing the current height option. After using the target height, **Use full benches** returns to the full-bench arrangement. Target-height conversion applies in **Crest** anchor mode with **Bench definition** set to **Bench height** and the same positive bench height assigned to every rock layer.

Hover over either height field to read its explanation. The tooltip appears beside the field and closes when the pointer moves onto either height-conversion button.

{% include expandable-image.html
   src="/assets/tutorial/slope-height-tooltip.png"
   title="Slope-Height Field Help"
   alt="Bench-compatible height tooltip beside the slope-geometry fields, leaving the height values and Use target height button visible"
   width="771" height="295" preview_width="600"
   caption="Field explanations appear beside the values and buttons."
%}

In **Toe** anchor mode, define the toe position and elevation instead of entering a crest-mode target height. The software calculates the slope height and bench-compatible height from the toe and section geometry.

<div class="os-subtitle">Choosing the Slope Anchor</div>

The **Slope Anchor** is the fixed endpoint used to generate the candidate slope geometry.

- Select **Crest** when the upper endpoint is fixed by topography, a pit limit, or the planned crest alignment. Define the crest position and target slope height.
- Select **Toe** when the lower endpoint is fixed by the pit floor, haul road, excavation boundary, or another design constraint. Define the toe horizontal position and elevation; the slope height and bench-compatible height are calculated automatically.
- The property panel displays the resolved global coordinates and the estimated minimum and maximum OSA for the active anchor.

Choose the anchor based on which endpoint must remain fixed, then set **Failure Direction** separately to match the slope orientation.

The animation below shows how changing the anchor keeps either the crest or toe fixed and updates the related slope values.

{% include expandable-animation.html
   src="/assets/tutorial/slope-anchor.gif"
   title="Choosing a Crest or Toe anchor"
   alt="Switching between Crest and Toe slope anchors and reviewing the recalculated slope height and OSA range"
%}

The toe must lie inside the section, at or below the topography, and above the section floor. Toe elevations are resolved to the whole-unit elevation used by the solver. If a new value is invalid, review the message in the interface and adjust the toe position or elevation.

<div class="os-callout os-callout--warning" markdown="1">
<strong>Water-table update required:</strong> Changing the active anchor or toe geometry can invalidate an existing water table. If the application removes the water table, redraw or re-import it after the slope geometry is finalised.
</div>

<div class="os-subtitle">How should I choose the crest point?</div>

The **crest point** defines the uppermost starting location of the slope in the model. Its position directly affects how the slope geometry is generated during optimisation.

If the crest is placed **too close to the outer edge** of the section or terrain, the calculated slope, based on the **initial maximum overall slope angle**, may project outward beyond the existing ground surface. In this case, parts of the slope will extend into **open space**, effectively creating geometry that intersects “thin air.” This can lead to unrealistic results and may cause instability or inaccuracies in subsequent simulations.

To avoid this, position the crest point **further inland**, so that:

- the entire slope profile remains within the defined ground surface,
- the slope toe and face are generated against actual material, not empty space,
- the optimisation process has valid geometry to work with in all iterations.

When the crest point is set correctly, the section preview shows the preliminary **minimum** and **maximum Overall Slope Angle (OSA)** limits. These are indicated by the **green triangular search region**. This triangle represents the area where the simulation will search for the optimal slope profile shape.

The preliminary OSA limits are calculated from the selected crest point and the section properties. If the crest point and properties result in a very narrow difference between the minimum and maximum OSA, the simulation has only a limited search range. In this case, the optimiser will not be able to explore many possible slope profiles, which may reduce the quality or usefulness of the optimisation result.

A wider, realistic OSA search range gives the optimiser more flexibility to investigate alternative slope shapes while remaining within the valid section geometry.

<div class="os-callout os-callout--recommendation" markdown="1">

- Position the crest point slightly further inside the section boundary than you think is necessary.
- Check that the green triangular search region remains within the available ground/material area.
- Avoid crest point positions that create a very narrow minimum-to-maximum OSA range.
- If the green triangle is too narrow or extends outside the model, adjust the crest point or review the section properties before running the simulation.
</div>

<div class="os-subtitle">Section Loads</div>

Loads are defined under **Optional Properties > Loads** and placed directly on the section topography.

<table class="os-props-table">
<thead>
<tr>
<th>Load type</th>
<th>Selection</th>
<th>Magnitude</th>
</tr>
</thead>
<tbody>
<tr>
<td>Line</td>
<td>Select one point on the topography.</td>
<td>Enter one magnitude greater than zero.</td>
</tr>
<tr>
<td>Distributed — Uniform</td>
<td>Select the left and right endpoints of the loaded interval.</td>
<td>Enter one magnitude greater than zero.</td>
</tr>
<tr>
<td>Distributed — Linear</td>
<td>Select the left and right endpoints of the loaded interval.</td>
<td>Enter left and right magnitudes. Both must be non-negative and at least one must be greater than zero.</td>
</tr>
</tbody>
</table>

<figure class="os-svg-figure">
  <img src="{{ '/assets/docs_images/section-loads-types.svg' | relative_url }}"
       alt="Line load applies one magnitude at a single topography point; a uniform distributed load applies one magnitude across an interval; a linear distributed load varies between separate left and right magnitudes.">
  <figcaption>How each load type is applied to the section topography.</figcaption>
</figure>

To add a load:

1. Choose **Line** or **Distributed**. For a distributed load, also choose **Uniform** or **Linear**.
2. Enter the required magnitude value or values.
3. Click **Select** and choose the point or interval on the section topography. The pointer snaps to valid topography positions.
4. Review the new entry in the load table.

Loads may not overlap. If the selected location overlaps another load, the existing load is highlighted and the new load is not accepted. Select a different position or delete the conflicting entry. Use **Cancel** to leave selection mode and **Delete** to remove the selected load.

The animation below demonstrates a line load, a distributed linear load with different endpoint magnitudes, and a distributed uniform load with one fixed magnitude. It also shows the warning displayed when a new load overlaps an existing load.

{% include expandable-animation.html
   src="/assets/tutorial/distributed-loads.gif"
   title="Adding section loads"
   alt="Adding line, distributed linear, and distributed uniform loads and responding to an overlapping-load warning"
%}

Roads remain separate optional inputs and are defined using their width and vertical position.

</div>
</section>

<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Reuse a section setup</div>
<h2 id="transfer-section-properties">Transfer Section Properties</h2>
<p>Copy reusable settings and mapped layer properties from an existing section to another section in the same project.</p>
</div>
<div class="os-props-section-body" markdown="1">

Open **Tools > Settings > Transfer Section Properties**, select the newly imported or receiving cross-section, and click **Transfer Section Properties**. In the transfer window, select the source section and choose what to copy:

The animation below shows properties being transferred from an existing section to a receiving section with different geometry. The receiving section gains the selected reusable properties while retaining its own geometry.

{% include expandable-animation.html
   src="/assets/tutorial/property-transfer.gif"
   title="Transferring properties between sections"
   alt="Selecting a receiving section, reviewing layer mappings, transferring section properties, and confirming that the receiving geometry remains unchanged"
%}

- **Section settings** — target FoS, bench and strength-model definitions, water-pressure option, and fault discretization method, maximum segment length, and geometry tolerance.
- **Entity types** — rock material, fault/joint, or piezometric-line classification.
- **Layer properties** — defined material, strength, and bench-property values.

The layer table automatically includes unique exact-name matches. Review every mapping, manually select a source layer where required, and clear **Include** for layers that should remain unchanged. A source layer can be mapped only once. Blank numerical fields in the source do not overwrite defined values in the receiving section.

<div class="os-callout os-callout--important" markdown="1">
<strong>Not transferred:</strong> Crest and toe coordinates, slope height, water-line points, roads, loads, simulation folders, plot data, simulation results, and result logs remain tied to their original geometry or simulation. The receiving section keeps its own geometry-dependent data. If it already has results, they are retained but marked as out of date after transferred properties change the setup.
</div>

Properties cannot be transferred while the receiving section has an active or submitted simulation. Use **Fetch results** or stop the simulation first.

</div>
</section>

<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Discontinuities</div>
<h2 id="faults">Faults</h2>
<p>Faults represent discontinuities or fractures that can influence rock mass behaviour, stability, and stress distribution.</p>
</div>
<div class="os-props-section-body" markdown="1">

Faults represent discontinuities or fractures within the geological model that can influence rock mass behaviour, stability, and stress distribution.

In the Slope Optimiser, faults are defined as **open polylines** and can be added to a section in two different ways.

<figure class="os-svg-figure">
  <img src="{{ '/assets/docs_images/fault-or-joint.png' | relative_url }}"
       alt="A fault or joint drawn as an open polyline crossing the rock layers of a cross-section, shown alongside the water table.">
  <figcaption>A fault or joint is an open polyline crossing the section geometry.</figcaption>
</figure>

<div class="os-card-grid" markdown="1">
<div class="os-card" markdown="1">
<strong>Assign faults in an imported section</strong>

1. Import the DXF file as a regular section.
2. In the **Explorer** menu, locate and select the layer containing the fault geometry.
3. Tick **This entity is a fault/joint (open polyline)**.
4. Assign the fault properties shown below.
</div>

<div class="os-card" markdown="1">
<strong>Import faults as a separate DXF</strong>

1. In the **Explorer** menu, select the target section.
2. In the **Properties** panel, open **Optional Properties > Faults**.
3. Click **Add** to import the fault DXF file.
4. Assign the fault properties in the fault layer properties.
</div>
</div>

<h3 id="fault-settings" class="os-subtitle">Fault settings</h3>

Select the cross-section, then expand **Optional Properties > Faults**. These settings are saved for that section.

<table class="os-props-table">
<thead>
<tr>
<th>Name</th>
<th>Measurement type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>Discretization</td>
<td>Choice</td>
<td><strong>Fixed spacing</strong> (default) or <strong>Adaptive</strong>. The method determines how the original fault geometry is represented by straight segments for analysis.</td>
</tr>
<tr>
<td>Maximum fault segment length</td>
<td>m</td>
<td>Available for both methods. Range: <code>10–100 m</code>; default: <code>20 m</code>. Fixed spacing uses this interval along the fault. Adaptive may create shorter segments to follow bends.</td>
</tr>
<tr>
<td>Fault geometry tolerance</td>
<td>m</td>
<td>Shown when <strong>Adaptive</strong> is selected. Limits the geometric deviation when approximating curved fault geometry. Default: <code>0.10 m</code>; range: <code>0.001–5 m</code>. Smaller values can create more segments.</td>
</tr>
</tbody>
</table>

<div class="os-card-grid" markdown="1">
<div class="os-card" markdown="1">
<strong>Fixed spacing settings</strong>

{% include expandable-image.html src="/assets/docs_images/faults/settings-fixed-spacing.png" title="Fixed spacing settings" alt="Expanded Faults panel with Discretization set to Fixed spacing, its preview info button, and maximum fault segment length set to 100 metres" width="990" height="501" preview_width="350" caption="Fixed spacing shows the maximum-length field." %}
</div>
<div class="os-card" markdown="1">
<strong>Adaptive settings</strong>

{% include expandable-image.html src="/assets/docs_images/faults/settings-adaptive.png" title="Adaptive settings" alt="Expanded Faults panel with Adaptive selected, maximum fault segment length 100 metres, geometry tolerance 0.1 metres, and the note that more curved faults may require more segments" width="990" height="702" preview_width="350" caption="Selecting Adaptive reveals the geometry tolerance." %}
</div>
</div>

The screenshots use **100 m** to make the comparison easier to see. The default maximum length remains **20 m**. The **ⓘ** preview button is beside **Discretization**, inside the expanded Faults settings.

<h3 id="fault-discretization-methods" class="os-subtitle">Fixed spacing and Adaptive</h3>

<div class="os-card-grid" markdown="0">
<div class="os-card">
<strong>Fixed spacing</strong>
<p>Samples the original fault at regular distances and joins the sampled points with straight segments. The final interval may be shorter. A segment that spans a bend can cut across the original geometry.</p>
</div>
<div class="os-card">
<strong>Adaptive</strong>
<p>Keeps the original polyline corners and uses the same maximum-length limit. Curved portions are subdivided further until they meet the geometry tolerance. Straight portions retain length-based spacing. More curved faults may require more segments.</p>
</div>
</div>

On a single straight edge **105 m** long, a **20 m** length setting gives five 20 m segments and one 5 m remainder. Around bends, the two methods can produce different points and segment counts.

{% include expandable-image.html src="/assets/docs_images/faults/fixed-vs-adaptive.svg" title="Fixed spacing versus Adaptive" alt="The same illustrative fault segmented with a 20 metre maximum length: Fixed spacing uses 7 segments and cuts across a bend, with maximum deviation 3.911 metres; Adaptive uses 22 segments to follow the bend, with maximum deviation 0.016 metres at a 0.10 metre tolerance" width="2184" height="1554" preview_width="950" caption="Illustrative sampler example at the default 20 m maximum length. Grey is the original fault polyline; the coloured lines and points show the segmented representation. The red line marks the deviation." %}

**Maximum deviation** is the largest separation between the original and segmented geometry, measured in metres. In the illustration, it falls from **3.911 m** to **0.016 m**. A tolerance of **0.10 m** is an allowed maximum; the resulting deviation can be smaller.

Tolerance indirectly controls segment count:

- **Smaller tolerance:** closer fit to curves, usually more segments.
- **Larger tolerance:** allows more deviation, potentially fewer segments.

<div class="os-callout os-callout--important" markdown="1">
Adaptive preserves existing polyline corners. If a fault consists entirely of straight edges, changing the geometry tolerance may leave the segment count unchanged. The tolerance controls extra refinement of curved geometry; increasing it does not remove original corners. Geometry tolerance is separate from the **FoS tolerance** in Optimiser Settings.
</div>

<div class="os-subtitle">Fault Layer Properties</div>

The following properties are assigned to the imported fault or joint polyline layer.

<table class="os-props-table">
<thead>
<tr>
<th>Name</th>
<th>Measurement type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>Friction Angle</td>
<td>Degrees</td>
<td>The angle of shearing resistance, also known as internal friction, of the fault material.</td>
</tr>
<tr>
<td>Cohesion</td>
<td>kPa</td>
<td>The cohesive strength of the fault material, measured in kilopascals.</td>
</tr>
</tbody>
</table>

<h3 id="fault-segmentation-preview" class="os-subtitle">Preview the original and segmented faults</h3>

1. Select the section and expand **Optional Properties > Faults**.
2. Set **Discretization** and **Maximum fault segment length**. For **Adaptive**, also set **Fault geometry tolerance**.
3. Click **ⓘ** beside **Discretization** to open the resizable **Fault segmentation preview** window.
4. Choose **All faults** or an individual fault in the **Fault** selector. The footer reports the segment count for that selection.
5. Switch **Preview method** between **Fixed spacing** and **Adaptive** to compare them without closing the window. The plot, legend, and counts update while preserving the selected fault, zoom, and visibility settings.
6. Use **Original**, **Segmented**, and **Vertices** to control the overlays and point markers. Scroll to zoom, left-drag to pan, or use **−**, **+**, and **Fit**.

The grey legend entry is **Original fault polyline**. Fixed spacing segments are orange; Adaptive segments are teal.

{% include expandable-image.html src="/assets/docs_images/faults/preview-fixed-spacing.png" title="Fixed spacing preview at 100 m" alt="Fault segmentation preview for the Test section with Fixed spacing selected and a 100 metre maximum length, showing orange segments cutting across some bends in the grey original fault polylines; the footer reports 5 faults and 65 segments" width="3180" height="2220" preview_width="950" caption="Test section, zoomed around fault bends: Fixed spacing produces 65 segments across five faults at a 100 m maximum length." %}

{% include expandable-image.html src="/assets/docs_images/faults/preview-adaptive.png" title="Adaptive preview at 100 m" alt="The same area of the Test section preview after switching to Adaptive, using a 100 metre maximum length and 0.1 metre tolerance; teal segments follow the original bends and the footer reports 5 faults and 164 segments" width="3180" height="2220" preview_width="950" caption="The same Test section and view with Adaptive selected: 164 segments at a 100 m maximum length and 0.10 m tolerance. Counts depend on the input geometry and settings." %}

<div class="os-callout os-callout--important" markdown="1">
**Preview method changes affect the preview only.** To use the chosen method for a simulation, close the preview and select it under **Discretization** in the Faults settings. Maximum length and tolerance are captured when the preview opens: to compare different values, close the window, change those settings, and reopen it.
</div>

<h3 id="fault-segment-count" class="os-subtitle">Segment count and computation time</h3>

A smaller length limit or tighter Adaptive tolerance can increase the segment count. Adaptive can retain more segments even at a large length limit because it preserves original corners. More faults and segments can increase computation time; compare the geometry and counts in the preview before running a detailed model.

The app shows a computation-time warning at **50 or more total fault segments**. This is a warning, not a segment-count limit. The **100 m** maximum in the length field is a distance limit, not a limit on the number of segments.

<div class="os-callout os-callout--recommendation" markdown="1">

Faults should be defined where they are expected to have a meaningful influence on the slope, such as where a fault crosses the slope face, slope toe, or potential failure region.

When defining faults, make sure that:

- the fault geometry is correctly positioned relative to the section,
- the fault intersects the relevant part of the slope model if it is expected to influence the result,
- fault material properties are representative of the expected geological conditions,
- the fault is included only where it is geologically justified.

When testing fault sensitivity, duplicate the section and create separate scenarios with different fault positions, orientations, or material properties.
</div>

</div>
</section>

<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Groundwater</div>
<h2 id="water-table">Water Table</h2>
<p>The water table, also referred to as the piezometric line, can be defined for a selected cross-section.</p>
</div>
<div class="os-props-section-body" markdown="1">

The water table, also referred to as the **piezometric line**, can be defined for a selected cross-section under:

`Cross-section > Optional Properties > Water`

<div class="os-subtitle">Water Pressure Method</div>

Select the pressure method that matches the analysis assumptions:

- **Inclination-corrected** accounts for the gradient of the phreatic line: `u = γw hw cos² α`.
- **Hydrostatic** applies no inclination correction: `u = γw hw`.

Here, `γw` is the unit weight of water, `hw` is the water head, and `α` is the inclination of the water-table segment. Confirm the selected method before running the simulation, particularly when the piezometric line is steep.

Hydraulic conductivity is not currently available as an editable interface input.

*The water table is displayed as a blue polyline in the section visualiser.*

<div class="os-subtitle">Water Table Interface</div>

<table class="os-props-table">
<thead>
<tr>
<th>Column</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>Index</td>
<td>Point index, starting from <code>1</code> at the slope toe and continuing to <code>N</code> at the last boundary point.</td>
</tr>
<tr>
<td>Vertical Position (Z)</td>
<td>Z coordinate of the corresponding bench line where the point is located. This value is fixed to the bench Z position.</td>
</tr>
<tr>
<td>X</td>
<td>Horizontal coordinate of the water table point. This value is editable.</td>
</tr>
</tbody>
</table>

<div class="os-subtitle">Defining the Water Table</div>

To define the water table:

1. Click **Draw**.
2. In the visualiser, select the slope toe on the lowest bench line to add the first water table point.
3. Move upwards through the section, selecting one water table point on each required bench line.
4. To close the piezometric line, hover over the section boundary on the left or right side, depending on the section orientation. When a valid boundary point is detected, a red circle is displayed around it. Select the highlighted point to add the final boundary point.
5. Press **Enter** to confirm, or press **Esc** to cancel.

If a water table was previously imported from a DXF file, the application asks which water table to use for the simulation. Select **Yes** to use the manually drawn points instead, or **No** to keep the imported water table.

The animation below shows the complete drawing workflow, from selecting the first point at the toe to confirming the final point at the section boundary.

{% include expandable-animation.html
   src="/assets/tutorial/water-table-drawing.gif"
   title="Drawing a water table"
   alt="Drawing water-table points from the slope toe to the section boundary and choosing between the manually drawn and imported water tables"
%}

<div class="os-callout os-callout--important" markdown="1">

- Define the water table from the slope toe upwards, beginning on the lowest bench line.
- Only one water table point is allowed per bench.
- The water table should be defined so that it follows the expected groundwater conditions for the selected cross-section.
</div>

</div>
</section>


<section class="os-props-section" markdown="1">
<div class="os-props-section-head" markdown="0">
<div class="label">Related help</div>
<h2 id="related-help">Related help</h2>
<p>Use these pages for the recommended first workflow, common issue checks, and terminology.</p>
</div>
<div class="os-props-section-body" markdown="1">

- [Quick Start]({{ '/pages/quick-start/' | relative_url }}) — shortest route through the first simulation workflow.
- [Help and Solutions]({{ '/pages/troubleshooting/' | relative_url }}) — common geometry, OSA search region, simulation, and export checks.
- [Glossary]({{ '/pages/glossary/' | relative_url }}) — definitions of common OptimalSlope terms.

</div>
</section>

</div>
