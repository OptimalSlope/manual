export const images = {
  parameters: { file: 'case5-cni-parameters.png', width: 1100, height: 950, caption: 'CNI parameters · strengths, section orientation and joint sets', note: 'The azimuth note in this capture mentions a shared material reference. When using Edit section inputs, Apply saves changes only to that section layer; edit the 3D source itself to update inherited sections.' },
  curve: { file: 'case5-strength-curve.png', width: 1100, height: 690, caption: 'CNI preview · section strength curves' },
  table: { file: 'case5-strength-table.png', width: 1100, height: 690, caption: 'CNI preview · numerical section strength samples' },
  stereonets: { file: 'case5-stereonets.png', width: 1200, height: 840, caption: 'CNI preview · 3D rock-mass strength stereonets', annotations: false }
};

const control = (label, description, image, rect) => ({ label, description, image, rect });

export function getSteps() {
  return [
    { label: 'Strength and RQD', title: 'Enter the Strengths and RQD', intro: 'Select Anisotropic CNI (Cylwik, 2021) in the material’s strength-model selector and open its parameters. CNI combines fracture and intact-rock strengths with the joint-set properties.', check: 'Cohesion must be non-negative; friction angles must be at least 0° and less than 90°. Use RQD from 0 to 100%. The screenshot values are examples, not defaults.', controls: [
      control('Fracture strength', 'Enter cohesion in kPa and friction angle in degrees for the fractures. These describe shear resistance along the discontinuities.', 'parameters', [18, 80, 524, 138]),
      control('Intact rock strength', 'Enter cohesion in kPa and friction angle in degrees for the intact rock between fractures. These are separate from the fracture strengths.', 'parameters', [557, 80, 525, 138]),
      control('RQD (Rock Quality Designation)', 'Enter the rock-quality value as a percentage. For example, enter 30 for 30%, rather than 0.30.', 'parameters', [32, 244, 510, 35]),
      control('Intact rock weighting factor', 'The app estimates a dimensionless factor from RQD: w = 0.44 × (RQD / 100)² + 0.06. At RQD 30%, w is 0.0996. Enable Override estimate only when supplying a calibrated value from 0 to 1; turn it off to restore the estimate.', 'parameters', [32, 389, 759, 35])
    ] },
    { label: 'Section direction', title: 'Set the Section Orientation', intro: 'The section orientation determines which directional strength curve CNI uses. Keep the geographic bearing separate from the model’s coordinate axes and the slicer’s polar angle.', check: 'Geographic bearings are clockwise from North: 0° North, 90° East, 180° South and 270° West. In a section editor, the displayed azimuth includes its failure direction; do not add another 180° manually.', controls: [
      control('Section orientation source', 'Choose Entered geographic azimuth when you know the section bearing. Choose Calculate from 3D slice to derive each sliced section’s bearing from its geometry.', 'parameters', [172, 308, 591, 37]),
      control('Section geographic azimuth', 'For entered orientation, supply the section bearing in degrees. In a section editor, this field shows the exported +X direction, including left/right mirroring. With Calculate from 3D slice selected, the field is calculated and read-only for that section.', 'parameters', [942, 244, 105, 35]),
      control('Model +Y geographic bearing', 'Enter the bearing of the model’s positive Y axis, clockwise from North. Use 0° when model +Y points North. This relates the slice geometry to geographic joint-set directions.', 'parameters', [782, 309, 266, 72])
    ] },
    { label: 'Joint sets', title: 'Describe Each Joint Set', intro: 'Use one row for each family of fractures with a similar orientation. Enter the individual properties of every set; the seven rows in the screenshot are one example.', check: 'Probabilities must be from 0 to 1, dip directions from 0° to 360°, dips from 0° to 90°, and mean lengths and spacings greater than zero. The illustrated joint-set guide below explains the geometry.', controls: [
      control('Add or remove a joint set', 'Use Add joint set to create a row. Select a row and use Remove selected to delete a set.', 'parameters', [821, 488, 246, 35]),
      control('Probability', 'Enter the occurrence probability for this joint set, from 0 to 1. This is a probability, not an angle or a percentage.', 'parameters', [67, 554, 246, 246]),
      control('Dip direction and dip', 'Dip direction is the bearing towards which the joint plane slopes down, clockwise from North. Dip is its inclination from horizontal, from 0° to 90°. Enter the true orientation of each set, rather than its apparent dip in this section.', 'parameters', [313, 554, 375, 246]),
      control('Mean length and mean spacing', 'Enter both in metres. Mean length describes the fracture’s extent along the joint; mean spacing is the perpendicular distance between adjacent joints in the same set.', 'parameters', [688, 554, 377, 246])
    ] },
    { label: 'Section strength', title: 'Check the Section Strength', intro: 'Open Plot / table from the parameter window. The section plot and numerical table show the directional cohesion and friction angle prepared for the selected section.', check: 'The horizontal variable is the candidate shear-plane dip, not another material input. These previews show strength parameters; they do not calculate a slope factor of safety.', controls: [
      control('Plot / table', 'Open the preview after completing the required material and joint-set inputs.', 'parameters', [18, 899, 95, 34]),
      control('Section plot', 'Inspect cohesion against the left axis in kPa and friction angle φ against the right axis in degrees. The horizontal axis spans signed shear-plane dips from −90° to +90° in the section. Check the azimuth in the window heading.', 'curve', [30, 178, 1040, 438]),
      control('Section table', 'Select Section table to inspect the numerical dip, dip direction, cohesion and friction-angle values. The 91 sampled rows correspond to the values used for simulation export.', 'table', [30, 178, 1040, 438])
    ] },
    { label: '3D stereonets', title: 'Review Strength Across 3D Orientations', intro: 'Select 3D stereonets in the preview, or open it directly from the parameter window. The two maps show how cohesion and friction angle vary across shear-plane orientations.', check: 'The stereonets describe the material in 3D and are independent of the selected section azimuth. Changing only the section direction can change its section curve while leaving these maps unchanged.', controls: [
      control('3D stereonets tab', 'Switch from the section-specific plot or table to the full 3D strength view.', 'stereonets', [811, 148, 353, 34]),
      control('Cohesion and friction-angle maps', 'Use each map’s own colour scale and units. These are lower-hemisphere, equal-area maps of shear-plane poles: the centre represents a horizontal plane and the rim represents vertical planes.', 'stereonets', [82, 226, 1050, 463]),
      control('Joint-set markers and minima', 'The + JS labels mark the poles of your entered joint sets. The outlined circle marks a sampled minimum; its dip and dip direction appear below the map. Move over a map in the app to inspect values.', 'stereonets', [31, 726, 1095, 20])
    ] },
    { label: 'Apply', title: 'Check and Apply the Settings', intro: 'Close the preview and review the parameter window. Apply saves the CNI inputs for the material being edited.', check: 'For an inherited section layer, use Edit section inputs to make a local change. Use 3D source settings restores inheritance. Editing the source material itself updates the sections that still inherit from it.', controls: [
      control('Check the inputs', 'Confirm the strength units, RQD, weighting factor and section orientation. Check that every joint-set row is complete and resolve any validation message.', 'parameters', [18, 80, 1064, 806]),
      control('Apply', 'Click Apply in the app to save. Cancel closes the parameter editor without applying its changes. Start the simulation from the section’s Simulation view when you are ready.', 'parameters', [975, 898, 107, 35])
    ] }
  ];
}

export const anchorSteps = {
  'cni-strength-inputs': { step: 0 },
  'cni-section-orientation': { step: 1 },
  'cni-joint-set-inputs': { step: 2 },
  'cni-section-strength-preview': { step: 3 },
  'cni-stereonets': { step: 4 },
  'apply-cni-inputs': { step: 5 }
};
