export const images = {
  orientation: { base: 'docs', file: 'alm2-strength-orientation.png', width: 1082, height: 714, caption: 'ALM2 parameters · strength and geographic bedding orientation' },
  transition: { base: 'docs', file: 'alm2-transition-angles.png', width: 1082, height: 681, caption: 'ALM2 parameters · transition angles and Apply' },
  preview: { base: 'docs', file: 'alm2-apparent-dip-preview.png', width: 1082, height: 1190, caption: 'ALM2 parameters · apparent dip by section direction' },
  apparent: { base: 'guide', file: 'apparent-dip-input.png', width: 880, height: 910, caption: 'ALM2 parameters · apparent dip entered for a section', note: 'This genuine capture uses an earlier label: “Section dip — measured from reference +X”. In the current app, select “Apparent dip — entered for this section”. Follow the instructions here for the current workflow; screenshot values are examples.' }
};

const control = (label, description, image, rect) => ({ label, description, image, rect });

export function getSteps(bedding = 'geographic') {
  const geographic = bedding === 'geographic';
  return [
    { label: 'Strength', title: 'Enter the Strength Parameters', intro: 'Select Anisotropic linear (ALM2) in the material’s strength-model selector and open its parameters. Enter separate Mohr-Coulomb strengths for the bedding planes and rock mass.', check: 'Use material-specific parameters. Cohesion is in kPa and must be non-negative; friction angles are in degrees, from 0° to less than 90°. The screenshot values are examples.', controls: [
      control('Bedding strength', 'Enter the cohesion and friction angle for the bedding planes in the left-hand panel.', 'orientation', [41, 188, 464, 108]),
      control('Rock-mass strength', 'Enter the cohesion and friction angle for the rock mass in the right-hand panel. Keep these separate from the bedding strengths.', 'orientation', [557, 188, 463, 108])
    ] },
    { label: 'Bedding orientation', title: 'Set the Bedding Orientation', chooseOrientation: true, intro: geographic ? 'Use true dip and dip direction for a 3D rock unit, or for a section whose geographic orientation is known. The app calculates the apparent bedding dip for the section.' : 'Use directly entered apparent dip when the bedding dip is already known in this section. Enter the signed value relative to the section’s reference +X direction.', check: geographic ? 'Bearings run clockwise from North. The slicer’s polar angle runs counter-clockwise from model +X; use the correct angle reference.' : 'Positive dip falls towards reference +X; negative dip falls towards −X. Use the section reference direction before any mirroring for the selected failure direction.', controls: geographic ? [
      control('Bedding orientation mode', 'For a 3D rock unit, true dip and dip direction are required and the mode is fixed. In a section editor, select True dip and dip direction — calculate apparent dip.', 'orientation', [41, 424, 979, 42]),
      control('True bedding dip', 'Enter the bedding dip from horizontal, from 0° to 90°, measured in its direction of steepest descent.', 'orientation', [871, 480, 139, 42]),
      control('Bedding dip direction', 'Enter the geographic bearing towards which the bedding dips, clockwise from North.', 'orientation', [871, 539, 139, 41]),
      control('Model +Y geographic bearing', 'Enter the geographic bearing of the model’s positive Y axis. Use 0° if model +Y points North.', 'orientation', [871, 597, 139, 41])
    ] : [
      control('Apparent-dip mode', 'Select Apparent dip — entered for this section. This earlier capture calls it Section dip — measured from reference +X.', 'apparent', [32, 274, 798, 33]),
      control('Signed bedding dip', 'Enter the apparent bedding dip for this section between −90° and +90°. Check its sign against the section’s reference +X direction.', 'apparent', [718, 315, 112, 33])
    ] },
    { label: 'Transition angles', title: 'Set the Transition Angles', intro: 'A1/B1 define the negative-side transition and A2/B2 the positive-side transition relative to bedding. A ends the bedding-strength range; B marks where rock-mass strength is reached.', check: 'Both pairs must satisfy 0 ≤ A < B ≤ 90°. The two sides may differ. Do not manually swap them simply because a section is reversed; the app handles section orientation.', controls: [
      control('Negative side: A1 and B1', 'Enter the angles for the negative side of the shear-plane dip minus bedding dip relationship.', 'transition', [371, 85, 140, 94]),
      control('Positive side: A2 and B2', 'Enter the corresponding angles for the positive side. They do not have to match A1 and B1.', 'transition', [871, 85, 139, 94]),
      control('Transition diagram', 'Check that bedding strength applies between −A1 and +A2, with transitions to rock-mass strength at −B1 and +B2. This diagram shows the angular transition, not a factor-of-safety result.', 'transition', [168, 267, 824, 177])
    ] },
    { label: 'Check dip', title: 'Check the Apparent Dip', chooseOrientation: true, intro: geographic ? 'Review Apparent dip by section direction. In a section editor, use the section’s final +X direction to check the dip used for its simulation.' : 'Check the signed apparent dip against your section reference direction. The geographic bearing preview applies when you use true dip and dip direction.', check: geographic ? 'Resolve an undefined-dip message before exporting simulation inputs. Exploring the preview changes neither the section orientation nor the saved bedding inputs.' : 'Keep the entered dip in the section reference axes. The app accounts for the selected failure direction when preparing simulation inputs.', controls: geographic ? [
      control('Use this section’s final +X direction', 'Keep this checked when reviewing the section that will be simulated. To explore other bearings, uncheck it and use the bearing field, slider or plot.', 'preview', [41, 375, 379, 20]),
      control('Section bearing and dip plot', 'Check the selected section bearing and the signed apparent dip on the curve. Geographic bearings run clockwise from North.', 'preview', [100, 534, 442, 413]),
      control('Plan and vertical views', 'Compare the bedding dip direction with section +X in plan, then compare the true and apparent dips in the vertical views.', 'preview', [590, 505, 420, 510]),
      control('Calculated apparent dip', 'Read the value calculated for the selected section direction. The example shows about 28.48°; use your own section’s result.', 'preview', [41, 1058, 770, 44])
    ] : [
      control('Check the signed dip', 'Confirm that this value is the apparent bedding dip seen in your section, with positive dip towards reference +X and negative dip towards −X.', 'apparent', [718, 315, 112, 33]),
      control('Confirm the orientation mode', 'If you instead know true dip and geographic dip direction, switch to that mode in the app and use the geographic preview instructions.', 'apparent', [32, 274, 798, 33])
    ] },
    { label: 'Apply', title: 'Check and Apply the Settings', intro: 'Review the strengths, orientation and both transition pairs, then apply the parameters in the app.', check: 'If the editor warns that a rock-mass strength parameter is below its bedding counterpart, review both strength envelopes. This advisory does not change values or prevent Apply; missing or invalid required inputs prevent simulation export.', controls: [
      control('Check both transition pairs', 'Confirm 0 ≤ A1 < B1 ≤ 90° and 0 ≤ A2 < B2 ≤ 90°. Check the strength units and bedding orientation in the panels above.', 'transition', [41, 80, 979, 108]),
      control('Apply', 'Click Apply in the app to save the parameters. For a section layer, Edit section inputs changes only that layer in that section; Use 3D source settings restores its link to the source rock unit.', 'transition', [963, 617, 97, 42])
    ] }
  ];
}

export const anchorSteps = {
  'alm2-strength-inputs': { step: 0 },
  'alm2-bedding-orientation': { step: 1 },
  'bedding-orientation-in-a-3d-model': { step: 1, bedding: 'geographic' },
  'bedding-orientation-in-a-standalone-2d-section': { step: 1, bedding: 'apparent' },
  'transition-angles': { step: 2 },
  'check-the-apparent-dip-preview': { step: 3 },
  'apply-alm2-inputs': { step: 4 }
};
