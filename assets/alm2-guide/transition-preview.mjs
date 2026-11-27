export function validateTransitionAngles(a1, b1, a2, b2) {
  if (![a1, b1, a2, b2].every(Number.isFinite)) throw new RangeError('Enter all four transition angles.');
  if (!(0 <= a1 && a1 < b1 && b1 <= 90)) throw new RangeError('Negative side: use 0 ≤ A1 < B1 ≤ 90°.');
  if (!(0 <= a2 && a2 < b2 && b2 <= 90)) throw new RangeError('Positive side: use 0 ≤ A2 < B2 ≤ 90°.');
}

// Matches Alm2JsonExport.TransitionFraction in the frontend.
export function transitionFraction(relativeDip, a1, b1, a2, b2) {
  validateTransitionAngles(a1, b1, a2, b2);
  if (!Number.isFinite(relativeDip)) throw new RangeError('Enter a finite relative angle.');
  const relative = ((relativeDip + 90) % 180 + 180) % 180 - 90;
  const a = relative < 0 ? a1 : a2;
  const b = relative < 0 ? b1 : b2;
  return Math.max(0, Math.min(1, (Math.abs(relative) - a) / (b - a)));
}

const format = angle => Number(angle.toFixed(3)).toString();
const signed = angle => `${angle > 0 ? '+' : ''}${format(angle)}°`;

function diagram(a1, b1, a2, b2) {
  const x = angle => 86 + (angle + 90) / 180 * 590;
  const y = fraction => 213 - fraction * 160;
  const band = (from, to, css) => `<rect class="${css}" x="${x(from)}" y="53" width="${x(to) - x(from)}" height="160"/>`;
  const shading = band(-90, -b1, 'ag-transition-rock') + band(-b1, -a1, 'ag-transition-zone') + band(-a1, a2, 'ag-transition-bedding') + band(a2, b2, 'ag-transition-zone') + band(b2, 90, 'ag-transition-rock');
  let grid = '';
  for (let angle = -90; angle <= 90; angle += 30) grid += `<line x1="${x(angle)}" y1="53" x2="${x(angle)}" y2="213"/><text x="${x(angle)}" y="238" text-anchor="middle">${angle}°</text>`;
  grid += '<path d="M86 53H676 M86 213H676"/>';
  const points = [[-90, 1], [-b1, 1], [-a1, 0], [a2, 0], [b2, 1], [90, 1]];
  const path = points.map(([angle, value], index) => `${index ? 'L' : 'M'}${x(angle)},${y(value)}`).join(' ');
  const markers = [[-b1, '−B1', 29], [-a1, '−A1', 265], [a2, '+A2', 265], [b2, '+B2', 29]].map(([angle, label, textY]) => {
    const anchor = label.startsWith('−') ? (x(angle) < 170 ? 'start' : 'end') : (x(angle) > 590 ? 'end' : 'start');
    const labelX = x(angle) + (anchor === 'start' ? 4 : -4);
    return `<line class="ag-transition-boundary" x1="${x(angle)}" y1="45" x2="${x(angle)}" y2="221"/><circle class="ag-transition-point" cx="${x(angle)}" cy="${y(transitionFraction(angle, a1, b1, a2, b2))}" r="4"/><text class="ag-transition-label" x="${labelX}" y="${textY}" text-anchor="${anchor}">${label} (${signed(angle)})</text>`;
  }).join('');
  return `<title>ALM2 strength transition from bedding to rock mass</title>${shading}<g class="ag-dip-grid">${grid}</g><line class="ag-dip-marker" x1="${x(0)}" y1="45" x2="${x(0)}" y2="221"/><path class="ag-transition-curve" d="${path}"/>${markers}<text x="6" y="57" class="ag-transition-label">Rock mass</text><text x="6" y="217" class="ag-transition-label">Bedding</text><text x="381" y="299" text-anchor="middle" class="ag-transition-label">Shear-plane dip − bedding dip (°)</text>`;
}

export function mountTransitionPreview(root) {
  const $ = selector => root.querySelector(selector);
  const keys = ['a1', 'b1', 'a2', 'b2'];
  const fields = Object.fromEntries(keys.map(key => [key, $(`#ag-transition-${key}`)]));
  const sliders = Object.fromEntries(keys.map(key => [key, $(`#ag-transition-${key}-slider`)]));
  const defaults = [12, 22, 29, 46];
  function setValues(values) {
    keys.forEach((key, index) => { fields[key].value = values[index]; sliders[key].value = values[index]; });
  }
  setValues(defaults);
  function update() {
    try {
      if (keys.some(key => fields[key].value.trim() === '')) throw new RangeError('Enter all four transition angles to see the diagram.');
      const values = keys.map(key => Number(fields[key].value));
      validateTransitionAngles(...values);
      keys.forEach((key, index) => { sliders[key].value = values[index]; });
      const [a1, b1, a2, b2] = values;
      $('#ag-transition-chart').innerHTML = diagram(...values);
      $('#ag-transition-chart').setAttribute('aria-label', `Bedding strength from ${signed(-a1)} to ${signed(a2)}; rock-mass strength reached at ${signed(-b1)} and ${signed(b2)}.`);
      $('#ag-transition-negative').textContent = `${signed(-b1)} to ${signed(-a1)}`;
      $('#ag-transition-range').textContent = `${signed(-a1)} to ${signed(a2)}`;
      $('#ag-transition-positive').textContent = `${signed(a2)} to ${signed(b2)}`;
      $('#ag-transition-status').textContent = `Rock-mass strength is reached at ${signed(-b1)} and ${signed(b2)}, and applies beyond those angles.`;
      $('#ag-transition-visuals').hidden = false;
      $('#ag-transition-error').hidden = true;
    } catch (error) {
      $('#ag-transition-visuals').hidden = true;
      $('#ag-transition-error').hidden = false;
      $('#ag-transition-error').textContent = error.message;
    }
  }
  $('#ag-transition-preview').addEventListener('input', event => {
    const key = keys.find(key => event.target === fields[key] || event.target === sliders[key]);
    if (!key) return;
    if (event.target === sliders[key]) fields[key].value = sliders[key].value;
    update();
  });
  $('#ag-transition-preview').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.id === 'ag-transition-reset') setValues(defaults);
    else if (button?.id === 'ag-transition-symmetric') setValues([12, 22, 12, 22]);
    else return;
    update();
  });
  return update;
}
