---
title: "Case 5: Anisotropic Slope Optimisation with CNI"
author: Dainius Jenkus
date: 2026-11-27
last_updated: 27 November 2026
layout: post
category: Tutorials
permalink: /pages/tutorials/case-5/
nav_parent: Tutorials
nav_order: 35.7
toc_h_min: 2
toc_h_max: 2
exercise_folder: Case_5_CNI
models_url: /assets/tutorials/cni/tutorial-5-cni.zip
models_filename: tutorial-5-cni.zip
tutorial_image_path: /assets/tutorials/cni/images/
section_name: DIP_30_AZ_90
project_file: Case5_working.cbf
previous_case_url: /pages/tutorials/case-4/
previous_case_title: "Case 4: Groundwater and Faults"
next_case_url: /pages/tutorials/case-6/
next_case_title: "Case 6: Anisotropic Slope Optimisation with ALM2"
---

{% include tutorial-styles.html %}

<div class="os-tutorials-page os-tutorial-case" markdown="1">

<section class="os-tutorials-hero" markdown="0">
<div class="kicker">Case 5</div>
<h1 id="{{ page.id }}" class="os-tutorials-hero-title no_toc">Anisotropic Slope Optimisation with CNI</h1>
</section>

<div class="os-tutorials-case-body" markdown="1">

See [CNI model properties]({{ '/pages/properties/6-properties/' | relative_url }}#cni-strength-model) for input definitions and [Cylwik (2021)](https://www.cnitucson.com/publications/2021_cylwik_a1799_2_v2.pdf) for the model reference.

{% include tutorial-case-start.html %}

The example contains seven joint sets, with a **30° dip for the first set and a 90° section azimuth**. Joint orientations affect strength; the material boundary remains horizontal.

## Create and Import the Section

1. Download and extract the **Tutorial 5 models ZIP** above.
2. Choose **File > New**.
3. Choose **File > Import Section > DXF** and open `CNI_GroundModel.dxf` from `Files for users/Case_5_CNI`.
4. Select **Meters** under **Import as**, then click **OK**.
5. Click the **South** face of the view cube. Expand the imported section in **Navigation** and select **MATERIAL_1_Homogeneous_CNI_rock**.
6. Rename the section to **DIP_30_AZ_90** before running the simulation.

To skip the import steps, open `Case5_starter.cbf` and continue below.

The supplied closed region extends from **X = 0 to 1600 m** and **Z = -200 to 195 m**. Its lower boundary extends below the planned pit floor so that the analysis has material beneath the 195 m slope. The joint orientations are strength inputs, not instructions to rotate this rectangle.

## Define Bench and Material Properties

Select **MATERIAL_1_Homogeneous_CNI_rock**, then enter:

| Property | Value |
| --- | --- |
| Bench height | 15 m |
| Bench face angle | 78.5° |
| Minimum berm width | 7.5 m |
| Unit weight | 26.2 kN/m³ |
| Strength model | Anisotropic CNI (Cylwik, 2021) |

Open the CNI parameter editor from the **Strength Model** panel.

## Enter the CNI Parameters

Enter the following strength and orientation values:

| CNI Input | Value |
| --- | --- |
| Fracture cohesion | 27.8 kPa |
| Fracture friction angle | 24.2° |
| Intact rock cohesion | 8924 kPa |
| Intact rock friction angle | 48.6° |
| RQD | 30% |
| Section orientation source | Entered geographic azimuth |
| Section geographic azimuth | 90° |
| Model +Y geographic bearing | 0° |
| Override estimate | Off |

The section azimuth is measured **clockwise from North**, so **90° points east**. The first joint set dips **30° towards 180° (south)**.

Click **Add joint set** until there are seven rows, then enter every row below. Probabilities are decimal values between 0 and 1, lengths and spacings are in metres, and dip directions are bearings clockwise from North.

See the [CNI joint-set guide]({{ '/pages/properties/6-properties/#cni-joint-set-guide' | relative_url }}) for an explanation of dip, dip direction, mean spacing and mean length.

| Joint Set | Probability | Dip Direction (°) | Dip (°) | Mean Length (m) | Mean Spacing (m) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 1.00 | 180 | 30 | 15.8 | 0.2 |
| 2 | 0.44 | 106 | 80 | 10.1 | 1.4 |
| 3 | 0.33 | 348 | 72 | 6.1 | 1.3 |
| 4 | 0.26 | 36 | 74 | 7.5 | 1.3 |
| 5 | 0.42 | 279 | 64 | 7.0 | 1.4 |
| 6 | 0.19 | 348 | 55 | 7.7 | 1.6 |
| 7 | 0.37 | 42 | 57 | 7.1 | 1.3 |

{% include tutorial-image.html file="case5-cni-parameters.png" title="Case 5 CNI Parameters" alt="CNI parameter editor for DIP_30_AZ_90 showing fracture strength 27.8 kPa and 24.2 degrees, intact strength 8924 kPa and 48.6 degrees, RQD 30 percent, section azimuth 90 degrees and all seven joint sets" caption="CNI inputs for this exercise. The shared-reference note shown in the screenshot does not apply to local edits made through Edit section inputs." %}

## Inspect the Directional Strength

Before applying the inputs, click **Plot / table**.

1. On **Section plot**, check that the heading reports **section azimuth 90°**.
2. Inspect the cohesion and friction-angle curves. Cohesion uses the left axis in **kPa**; friction angle uses the right axis in **degrees**.
3. Check the calculated values below, then close the preview and click **Apply** in the CNI parameter editor.

For these inputs, the preview reports:

| Calculated Quantity | Reference Value |
| --- | ---: |
| Intact rock weighting factor | 0.0996 |
| Rock bridge cohesion | 913.862 kPa |
| Rock bridge friction angle | 33.646° |

These rock-bridge values are calculated from the inputs. Do not enter them in place of the fracture or intact-rock strengths.

{% include tutorial-image.html file="case5-strength-curve.png" title="Case 5 Section Strength Curve" alt="CNI cohesion and friction angle versus signed shear-plane dip for section azimuth 90 degrees, with calculated bridge cohesion 913.862 kPa and bridge friction angle 33.646 degrees" caption="The curve uses 91 samples from -90° to +90°. These dips describe possible shear-plane orientations in the section, not the bench face or overall slope angle." %}

Positive signed dip falls towards the section's **+X** direction; negative signed dip falls towards **-X**. At this orientation, those geographic bearings are **90°** and **270°**, respectively. Horizontal planes have no unique down-dip bearing.

<details class="os-tutorials-optional-preview">
<summary>Optional: inspect the numerical table and 3D stereonets</summary>
<div markdown="1">

Open **Section table** to inspect the strength values at individual signed shear-plane dips.

{% include tutorial-image.html file="case5-strength-table.png" title="Case 5 Directional Strength Table" alt="Numerical CNI strength samples and geographic down-dip bearings for the 90-degree section" caption="The table, section plot and simulation export use the same directional strength values." %}

Open **3D stereonets** to inspect the material across other plane orientations.

{% include tutorial-image.html file="case5-stereonets.png" title="Case 5 CNI Stereonets" alt="Paired lower-hemisphere equal-area maps of cohesion and friction angle for the seven-joint-set CNI example" caption="The stereonets describe the material across 3D orientations and remain unchanged when only the section azimuth changes." %}

</div>
</details>

## Set the Slope Geometry

Select **DIP_30_AZ_90** in **Navigation** and enter:

| Section Input | Value |
| --- | --- |
| Bench definition | Bench height |
| Target FoS | 1.30 |
| Slope Anchor > Prescribed point | Crest |
| Horizontal Crest Position | 800 m |
| Crest elevation | 195 m, on the upper surface |
| Failure Direction | Right to left |
| Target slope height | 195 m |
| Bench-compatible slope height | 195 m |
| Roads, water table, faults and external loads | None |

The height fits **13 × 15 m = 195 m**. Check that the crest is at **X = 800 m, Z = 195 m**, the planned toe elevation is **Z = 0 m**, and the estimated OSA search range is approximately **13.7° to 54.9°**.

{% include tutorial-case-run.html %}

## Review the Results

The completed saved run reports:

| Result | Reference Value |
| --- | ---: |
| Target FoS | 1.30 |
| Achieved FoS | **1.3164** |
| Overall slope angle | **52.8°** |
| Slope height | 195 m |
| Bench intervals | 13 × 15 m |
| Fixed crest | X = 800 m, Z = 195 m |

{% include tutorial-image.html file="case5-result.png" title="Case 5 Saved Simulation Result" alt="App output plot for the completed CNI 30-degree joint-dip and 90-degree section-azimuth run, showing the benched profile, failure mechanism and achieved FoS of 1.316" caption="Saved result for this exercise. The plot rounds FoS to 1.316; green OFA labels describe individual profile segments." %}

Confirm that FoS meets the target, the crest stays at **X = 800 m, Z = 195 m**, the toe is at **Z = 0 m**, and the slope retains **13 × 15 m benches** over **195 m**. Use the **overall slope angle** for comparison, rather than an individual green **OFA** label.

Results may vary with solver version. If yours differs substantially, check the seven joint sets, section orientation, failure direction, crest coordinates and optimiser settings.

{% include tutorial-case-export.html %}

</div>

{% include tutorial-case-navigation.html %}

</div>
