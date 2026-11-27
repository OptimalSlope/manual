---
title: "Case 6: Anisotropic Slope Optimisation with ALM2"
author: Dainius Jenkus
date: 2026-11-27
last_updated: 27 November 2026
layout: post
category: Tutorials
permalink: /pages/tutorials/case-6/
nav_parent: Tutorials
nav_order: 35.8
toc_h_min: 2
toc_h_max: 2
exercise_folder: Case_6_ALM2
models_url: /assets/tutorials/alm2/tutorial-6-alm2.zip
models_filename: tutorial-6-alm2.zip
tutorial_image_path: /assets/tutorials/alm2/images/
section_name: Case6_ALM2
project_file: Case6_working.cbf
previous_case_url: /pages/tutorials/case-5/
previous_case_title: "Case 5: Anisotropic Slope Optimisation with CNI"
---

{% include tutorial-styles.html %}

<div class="os-tutorials-page os-tutorial-case" markdown="1">

<section class="os-tutorials-hero" markdown="0">
<div class="kicker">Case 6</div>
<h1 id="{{ page.id }}" class="os-tutorials-hero-title no_toc">Anisotropic Slope Optimisation with ALM2</h1>
</section>

<div class="os-tutorials-case-body" markdown="1">

This example uses the **second-generation Anisotropic Linear Model (ALM2)**. See [ALM2 model properties]({{ '/pages/properties/6-properties/' | relative_url }}#alm2-strength-model) for input definitions and model references.

{% include tutorial-case-start.html %}

## Create and Import the Section

1. Download and extract the **Tutorial 6 models ZIP** above.
2. Choose **File > New**.
3. Choose **File > Import Section > DXF** and open `ALM2_GroundModel.dxf` from `Files for users/Case_6_ALM2`.
4. Select **Meters** under **Import as**, then click **OK**.
5. Click the **South** face of the view cube. Expand the section in **Navigation** and select **ALM2_rock**.
6. Rename the section to **Case6_ALM2** before running the simulation.

To skip the import steps, open `Case6_starter.cbf` and continue below.

The imported topography has a **59° planar face** between elevations **0 and 195 m**, with horizontal ground on either side. The region extends below the toe to allow trial failure surfaces.

## Define Bench and Material Properties

Select **ALM2_rock**, then enter:

| Property | Value |
| --- | --- |
| Bench height | 15 m |
| Bench face angle | 90° |
| Minimum berm width | 7.5 m |
| Unit weight | 26.2 kN/m³ |
| Strength model | Anisotropic linear (ALM2) |

Open the ALM2 parameter editor from the **Strength Model** panel.

## Enter the ALM2 Parameters

Enter the two strength envelopes:

| Strength Input | Bedding | Rock Mass |
| --- | ---: | ---: |
| Cohesion (kPa) | 11 | 385 |
| Friction angle (°) | 21 | 53 |

Define the bedding orientation directly in this section:

| Orientation Input | Value |
| --- | --- |
| Bedding orientation | Apparent dip — entered for this section |
| Apparent bedding dip | +90° |

The **+90° dip** represents vertical bedding; no geographic dip direction is required. For the alternative true-dip method, see the [ALM2 setup guide]({{ '/pages/properties/6-properties/#alm2-strength-model' | relative_url }}).

Enter the estimated transition angles:

| Transition Input | Estimated Value | Side |
| --- | ---: | --- |
| A1 | 2.3° | Negative |
| B1 | 52.8° | Negative |
| A2 | 0° | Positive |
| B2 | 21.3° | Positive |

These are **estimated example values**, not calibrated design parameters.

{% include tutorial-image.html file="case6-alm2-parameters.png" title="Case 6 ALM2 Parameters" alt="ALM2 editor showing bedding strength 11 kPa and 21 degrees, rock-mass strength 385 kPa and 53 degrees, apparent dip 90 degrees, and estimated transition angles A1 2.3, B1 52.8, A2 0 and B2 21.3 degrees" caption="ALM2 editor with the inputs for this exercise." %}

## Check the Strength Transition

The horizontal axis is **shear-plane dip minus bedding dip**. Check the transition graph before clicking **Apply**:

1. Bedding strength applies from **−2.3° to 0°**.
2. Rock-mass strength applies at **−52.8° and below**, and **+21.3° and above**.
3. Between these ranges, strength transitions linearly between the two envelopes.

**A2 = 0° is valid.** Each side must satisfy **0 ≤ A < B ≤ 90°**; both transition widths remain greater than zero.

{% include tutorial-image.html file="case6-transition-preview.png" title="Case 6 Estimated Strength Transition" alt="App transition graph with a bedding-strength range from minus 2.3 to zero degrees, reaching rock-mass strength at minus 52.8 and plus 21.3 degrees" caption="Angular transition between bedding and rock-mass strength." %}

## Set the Slope Geometry

Select **Case6_ALM2** in **Navigation** and enter:

| Section Input | Value |
| --- | --- |
| Bench definition | Bench height |
| Target FoS | 1.30 |
| Slope Anchor > Prescribed point | Crest |
| Horizontal Crest Position | 165.479 m |
| Crest elevation | 195 m, on the upper plateau |
| Failure Direction | Right to left |
| Target slope height | 195 m |
| Bench-compatible slope height | 195 m |
| Roads, water table, faults and external loads | None |

Check that the estimated OSA search range is approximately **49.7° to 63.4°**. The prescribed crest lies behind the top of the imported planar face.

{% include tutorial-case-run.html %}

## Review the Results

The supplied completed project contains this saved example result:

| Result | Saved Example Value |
| --- | ---: |
| Target FoS | 1.30 |
| Achieved FoS | **1.7225** |
| Overall slope angle | **56.55°** |
| Slope height | 195 m |
| Bench intervals | 13 × 15 m |
| Fixed crest | X = 165.479 m, Z = 195 m |

{% include tutorial-image.html file="case6-result.png" title="Case 6 Saved Simulation Result" alt="App output plot of the ALM2 example with the benched slope, failure mechanism, and displayed FoS 1.723" caption="The plot displays FoS rounded to 1.723." %}

Confirm that the crest remains at **X = 165.479 m, Z = 195 m**, the toe is at **Z = 0 m**, and the profile retains **13 × 15 m benches** over **195 m**. Compare the **overall slope angle**, rather than an individual green **OFA** label.

The saved FoS exceeds **1.30**, but is **not within the specified 1% tolerance of that target**. Results may vary with solver version; review the final log and compare the inputs if your run differs.

{% include tutorial-case-export.html %}

</div>

{% include tutorial-case-navigation.html %}

</div>
