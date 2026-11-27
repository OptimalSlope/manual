---
title: Controls
author: Dainius Jenkus
date: 2010-06-30
category: Controls
layout: post
nav_order: 60
nav_parent: Project Management
nav_position: bottom
title_in_card: true
---

<style>
.os-controls-page {
  --blue: #0a4e76;
  --blue2: #0f6e9f;
  --orange: #f16b21;
  --ink: #14202b;
  --muted: #617180;
  --line: rgba(20, 35, 50, 0.12);
  --shadow: 0 14px 34px rgba(20, 35, 50, 0.10);
  --shadow2: 0 22px 58px rgba(10, 78, 118, 0.18);
}

.os-controls-page * {
  box-sizing: border-box;
}

.os-controls-hero {
  position: relative;
  overflow: hidden;
  margin: 0 0 24px;
  padding: 34px;
  border-radius: 26px;
  background:
    radial-gradient(circle at 90% 10%, rgba(241, 107, 33, 0.30), transparent 30%),
    linear-gradient(135deg, #062f50, var(--blue), var(--blue2));
  color: white;
  box-shadow: var(--shadow2);
}

.os-controls-hero::after {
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

.os-controls-hero .kicker,
.os-controls-hero .hero-title,
.os-controls-hero p {
  position: relative;
  z-index: 1;
}

.os-controls-hero .kicker {
  color: #ffd9c4;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.os-controls-hero .hero-title {
  padding: 0;
  border: 0;
  margin: 8px 0 10px;
  color: white;
  font-size: clamp(38px, 5vw, 58px);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.045em;
}

.os-controls-hero p {
  max-width: 780px;
  margin: 0;
  color: rgba(255,255,255,0.86);
  font-size: 17px;
  line-height: 1.5;
}

.os-controls-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 22px;
  padding: 8px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: white;
  box-shadow: var(--shadow);
}

.os-controls-nav a {
  padding: 8px 14px;
  border-radius: 999px;
  color: var(--blue);
  text-decoration: none;
  font-weight: 900;
}

.os-controls-nav a:hover {
  background: #eef6fb;
  text-decoration: none;
}

.os-summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 0 0 26px;
}

.os-summary-card {
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background:
    radial-gradient(circle at 100% 0%, rgba(241, 107, 33, 0.08), transparent 35%),
    linear-gradient(180deg, #fff, #f7fafc);
  box-shadow: var(--shadow);
}

.os-summary-card .summary-title {
  display: block;
  margin-bottom: 6px;
  color: var(--blue);
  font-size: 17px;
  font-weight: 900;
}

.os-summary-card p {
  margin: 0;
  color: var(--muted);
  line-height: 1.45;
}

.os-section {
  margin: 28px 0;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: white;
  box-shadow: var(--shadow);
  overflow: hidden;
}

.os-section-head {
  padding: 22px 26px;
  border-bottom: 1px solid rgba(20,35,50,0.08);
  background:
    radial-gradient(circle at 96% 0%, rgba(241,107,33,0.12), transparent 28%),
    linear-gradient(180deg, #fff, #f6fafc);
}

.os-section-head .label {
  color: var(--orange);
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 12px;
}

.os-section-head h2 {
  margin: 7px 0;
  color: var(--ink);
  font-size: 32px;
  line-height: 1.1;
}

.os-section-head p {
  margin: 0;
  color: var(--muted);
  line-height: 1.45;
}

.os-section-body {
  padding: 22px 26px 26px;
}

.os-control-list {
  display: grid;
  gap: 12px;
}

.os-control {
  display: grid;
  grid-template-columns: 58px 1fr;
  gap: 15px;
  margin: 0;
  padding: 15px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: linear-gradient(180deg, #fff, #f8fbfd);
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
}

.os-control:hover {
  transform: translateY(-2px);
  border-color: rgba(241, 107, 33, 0.34);
  box-shadow: 0 12px 28px rgba(20, 35, 50, 0.11);
}

.os-control img {
  width: 36px;
  height: 36px;
  object-fit: contain;
  padding: 8px;
  border-radius: 13px;
  background: #eef6fb;
  border: 1px solid rgba(10, 78, 118, 0.12);
}

.os-control .control-title {
  margin: 0 0 5px;
  color: var(--blue);
  font-size: 18px;
  font-weight: 900;
  line-height: 1.25;
}

.os-control p {
  margin: 0;
  color: var(--muted);
  line-height: 1.45;
}

.os-tip {
  margin-top: 8px !important;
  padding: 8px 10px;
  border-left: 4px solid var(--orange);
  border-radius: 10px;
  background: #fff7f1;
  color: #4d5965 !important;
  font-size: 14px;
}

@media (min-width: 1050px) {
  .os-control-list.two-column {
    grid-template-columns: repeat(2, minmax(260px, 1fr));
  }
}

@media (max-width: 800px) {
  .os-summary {
    grid-template-columns: 1fr;
  }

  .os-control {
    grid-template-columns: 1fr;
  }

  .os-controls-nav {
    border-radius: 18px;
  }
}
</style>

<div class="os-controls-page" markdown="0">

<section class="os-controls-hero">
<div class="kicker">Interface guide</div>
<h1 id="{{ page.id }}" class="hero-title no_toc">Visualisation Controls</h1>
<p>Use the visualisation controls to navigate the model, change the viewing direction, adjust object display styles, and manage selected slices or 3D models in the project.</p>
</section>

<nav class="os-controls-nav">
<a href="#keyboard-and-mouse-navigation">Shortcuts</a>
<a href="#slices-and-3d-models">Delete / Hide</a>
<a href="#fit-zoom-pan-flip-and-rotate">Position</a>
<a href="#wireframe-shading-colour-and-transparency">Style</a>
</nav>

<div class="os-summary">
<div class="os-summary-card">
<span class="summary-title">Manage Items</span>
<p>Hide selected shapes from the visualiser or delete selected items from the project.</p>
</div>

<div class="os-summary-card">
<span class="summary-title">Control Position</span>
<p>Fit, zoom, pan, rotate, or flip the model to a standard viewing direction.</p>
</div>

<div class="os-summary-card">
<span class="summary-title">Change Style</span>
<p>Display selected objects as wireframe or shaded geometry, and adjust colour or transparency.</p>
</div>
</div>

<section class="os-section" id="keyboard-and-mouse-navigation">
<div class="os-section-head">
<div class="label">Navigate the view</div>
<h2 id="keyboard-and-mouse-navigation-heading">Keyboard and Mouse Navigation</h2>
<p>Use these controls to move the camera without changing model geometry.</p>
</div>
<div class="os-section-body">
<p>Click inside the visualiser before using the navigation keys. Property fields retain their normal arrow-key editing behaviour.</p>
<table>
<thead><tr><th>Action</th><th>Control</th><th>Behaviour</th></tr></thead>
<tbody>
<tr><td>Pan</td><td>Arrow keys</td><td>Move the view left, right, up, or down. Hold an arrow to continue panning.</td></tr>
<tr><td>Change viewing direction</td><td><code>Ctrl</code> + arrow keys</td><td>Move to an adjacent view-cube face in 90° steps. From an oblique view, the first press snaps to a cube face. Each press makes one change; holding the keys does not repeat it.</td></tr>
<tr><td>Free rotation</td><td>Hold the right mouse button briefly, then drag</td><td>Hold for about 350 ms before dragging to rotate the view freely.</td></tr>
<tr><td>Immediate free rotation</td><td><code>Ctrl</code> + right-button drag</td><td>Rotate immediately, without the hold delay.</td></tr>
<tr><td>Context menu</td><td>Quick right-click</td><td>Open the context menu when the button is released.</td></tr>
</tbody>
</table>
<p class="os-callout os-callout--important">These controls change the view only, not the position or orientation of model geometry.</p>
<p>Press <code>Esc</code> to cancel an active right-button gesture. Moving focus away from the visualiser also cancels it.</p>
</div>
</section>

<section class="os-section" id="slices-and-3d-models">
<div class="os-section-head">
<div class="label">Delete / hide items</div>
<h2 id="slices-and-3d-models-heading">Slices and 3D Models</h2>
<p>These controls are used to hide selected shapes in the visualiser or delete selected items from the project.</p>
</div>
<div class="os-section-body">
<div class="os-control-list">

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/eye-off-custom.png" alt="Hide selected shape">
<div>
<div class="control-title">Hide Selected Shape</div>
<p>Hides the selected shape in the visualiser without deleting it from the project.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/delete-custom.png" alt="Delete selected item">
<div>
<div class="control-title">Delete Selected Item</div>
<p>Deletes the selected item from the project.</p>
<p class="os-callout os-callout--warning">Deleting an item removes it from the project structure. Confirm that the selected item is no longer required.</p>
</div>
</div>

</div>
</div>
</section>

<section class="os-section" id="fit-zoom-pan-flip-and-rotate">
<div class="os-section-head">
<div class="label">Visualisation position</div>
<h2 id="fit-zoom-pan-flip-and-rotate-heading">Fit, Zoom, Pan, Flip and Rotate</h2>
<p>These controls are used to move around the visualiser and change the view direction.</p>
</div>
<div class="os-section-body">
<div class="os-control-list two-column">

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/fit-to-screen.png" alt="Fit visualiser content to screen">
<div>
<div class="control-title">Fit Visualiser Content to Screen</div>
<p>Fits the visualiser content to the available screen area.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/loupe-custom.png" alt="Dynamic zooming">
<div>
<div class="control-title">Dynamic Zooming</div>
<p>Press the left mouse button, then move the pointer left or right to zoom in or out.</p>
<p class="os-callout os-callout--tip">Alternatively, hold <code>Ctrl</code> and drag with the left mouse button.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/pan-custom.png" alt="Dynamic panning">
<div>
<div class="control-title">Dynamic Panning</div>
<p>Select the Pan toolbar tool, then drag with the left mouse button to pan around the visualiser.</p>
<p class="os-callout os-callout--tip">Alternatively, drag with the middle mouse button or use the arrow keys while the visualiser has focus. Hold an arrow to continue panning.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/flip-to-front-custom.png" alt="Flip shape to front">
<div>
<div class="control-title">Flip Shape to Front</div>
<p>Changes the visualiser to the front viewing direction.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/flip-to-back-custom.png" alt="Flip shape to back">
<div>
<div class="control-title">Flip Shape to Back</div>
<p>Changes the visualiser to the back viewing direction.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/border-top-variant-custom.png" alt="Flip shape to top">
<div>
<div class="control-title">Flip Shape to Top</div>
<p>Changes the visualiser to the top viewing direction.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/border-bottom-variant-custom.png" alt="Flip shape to bottom">
<div>
<div class="control-title">Flip Shape to Bottom</div>
<p>Changes the visualiser to the bottom viewing direction.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/border-left-variant-custom.png" alt="Flip shape to left">
<div>
<div class="control-title">Flip Shape to Left</div>
<p>Changes the visualiser to the left viewing direction.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/border-right-variant-custom.png" alt="Flip shape to right">
<div>
<div class="control-title">Flip Shape to Right</div>
<p>Changes the visualiser to the right viewing direction.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/rotate-360-custom.png" alt="Dynamic rotation">
<div>
<div class="control-title">Dynamic Rotation</div>
<p>Select the Rotate toolbar tool, then drag with the left mouse button to rotate the view.</p>
<p class="os-callout os-callout--tip">Alternatively, hold the right mouse button briefly, then drag for free rotation. Use <code>Ctrl</code> + right-button drag to rotate immediately, or <code>Ctrl</code> + arrows to move between cube faces.</p>
</div>
</div>

</div>
</div>
</section>

<section class="os-section" id="wireframe-shading-colour-and-transparency">
<div class="os-section-head">
<div class="label">Visualisation style</div>
<h2 id="wireframe-shading-colour-and-transparency-heading">Wireframe, Shading, Colour and Transparency</h2>
<p>These controls change the appearance of selected objects in the visualiser.</p>
</div>
<div class="os-section-body">
<div class="os-control-list two-column">

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/panorama-fisheye-custom.png" alt="Display selected as wireframe">
<div>
<div class="control-title">Display Selected as Wireframe</div>
<p>Displays the selected object as wireframe geometry.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/circle-custom.png" alt="Display selected with shading">
<div>
<div class="control-title">Display Selected with Shading</div>
<p>Displays the selected object with shaded solid geometry.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/palette-custom.png" alt="Change colour">
<div>
<div class="control-title">Change Colour</div>
<p>Changes the display colour of the selected object.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/texture-box-custom.png" alt="Change transparency">
<div>
<div class="control-title">Change Transparency</div>
<p>Adjusts the transparency of the selected object.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/eye-off-custom.png" alt="Hide selected shape">
<div>
<div class="control-title">Hide Selected Shape</div>
<p>Hides the selected shape in the visualiser.</p>
</div>
</div>

<div class="os-control">
<img src="https://OptimalSlope.github.io/manual/assets/control-icons/delete-custom.png" alt="Delete selected item">
<div>
<div class="control-title">Delete Selected Item</div>
<p>Deletes the selected item from the project.</p>
</div>
</div>

</div>

<p class="os-callout os-callout--tip">Use transparency together with wireframe display when checking internal stratigraphy, overlapping geometry, fault surfaces, or trimmed cross-section boundaries.</p>

</div>
</section>

</div>
