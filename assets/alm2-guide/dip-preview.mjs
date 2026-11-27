const radians = degrees => degrees * Math.PI / 180;
export const normalizeBearing = bearing => (bearing % 360 + 360) % 360;

// Matches Alm2JsonExport.CalculateApparentDip in the frontend.
export function calculateApparentDip(trueDip, dipDirection, sectionBearing) {
  if (!Number.isFinite(trueDip) || trueDip < 0 || trueDip > 90) throw new RangeError('Enter a true bedding dip from 0° to 90°.');
  if (!Number.isFinite(dipDirection) || dipDirection < 0 || dipDirection > 360) throw new RangeError('Enter a bedding dip direction from 0° to 360°.');
  if (!Number.isFinite(sectionBearing)) throw new RangeError('Enter a finite section bearing.');
  const cosine = Math.cos(radians(normalizeBearing(sectionBearing - dipDirection)));
  if (trueDip === 90 && Math.abs(cosine) < 1e-10) return null;
  if (Math.abs(cosine) < 1e-12 || trueDip === 0) return 0;
  return Math.atan2(Math.sin(radians(trueDip)) * cosine, Math.cos(radians(trueDip))) * 180 / Math.PI;
}

const format = value => Math.abs(value) < .00005 ? '0' : Number(value.toFixed(4)).toString();

function curveMarkup(dip, direction, bearing, apparent) {
  const limit = Math.max(10, Math.ceil(dip / 15) * 15);
  const x = value => 54 + value / 360 * 616;
  const y = value => 133 - value / limit * 95;
  let path = ''; let last = null;
  for (let angle = 0; angle <= 360; angle++) {
    const value = calculateApparentDip(dip, direction, angle);
    if (value === null) { last = null; continue; }
    const command = last === null || (dip === 90 && Math.sign(value) !== Math.sign(last)) ? 'M' : 'L';
    path += `${command}${x(angle).toFixed(2)},${y(value).toFixed(2)} `; last = value;
  }
  let grid = '';
  for (let angle = 0; angle <= 360; angle += 60) grid += `<line x1="${x(angle)}" y1="38" x2="${x(angle)}" y2="228"/><text x="${x(angle)}" y="249" text-anchor="middle">${angle}°</text>`;
  for (const value of [-limit, 0, limit]) grid += `<line x1="54" y1="${y(value)}" x2="670" y2="${y(value)}"/><text x="43" y="${y(value) + 4}" text-anchor="end">${value}°</text>`;
  const marker = apparent === null ? '' : `<circle class="ag-dip-dot" cx="${x(bearing)}" cy="${y(apparent)}" r="6"/>`;
  return `<title>Signed apparent dip versus section bearing</title><g class="ag-dip-grid">${grid}</g><text x="54" y="19" class="ag-dip-label">Signed apparent dip</text><path class="ag-dip-curve" d="${path}"/><line class="ag-dip-marker" x1="${x(bearing)}" y1="38" x2="${x(bearing)}" y2="228"/>${marker}<text x="362" y="275" text-anchor="middle" class="ag-dip-label">Section +X bearing · clockwise from North</text>`;
}

function arrow(bearing, css, marker) {
  const x = 160 + Math.sin(radians(bearing)) * 66;
  const y = 93 - Math.cos(radians(bearing)) * 66;
  return `<line class="${css}" x1="160" y1="93" x2="${x}" y2="${y}" marker-end="url(#${marker})"/>`;
}

function planMarkup(direction, bearing) {
  return `<title>Plan view of bedding dip direction and section +X</title><defs><marker id="ag-dip-green-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="ag-dip-green-fill"/></marker><marker id="ag-dip-blue-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" class="ag-dip-blue-fill"/></marker></defs><circle class="ag-dip-grid" cx="160" cy="93" r="66"/><path class="ag-dip-grid" d="M85 93H235 M160 18V168"/><g class="ag-dip-label"><text x="160" y="13" text-anchor="middle">N</text><text x="243" y="97">E</text><text x="160" y="184" text-anchor="middle">S</text><text x="77" y="97" text-anchor="end">W</text></g>${arrow(direction, 'ag-dip-bedding', 'ag-dip-green-arrow')}${arrow(bearing, 'ag-dip-section', 'ag-dip-blue-arrow')}<text x="16" y="211" class="ag-dip-green-text">Bedding dip direction: ${format(direction)}°</text><text x="16" y="232" class="ag-dip-blue-text">Section +X: ${format(bearing)}°</text>`;
}

function verticalMarkup(dip, apparent) {
  function panel(value, top, css, title, reference) {
    const cy = top + 39;
    const line = value === null ? `<text x="160" y="${cy + 5}" text-anchor="middle" class="ag-dip-label">Undefined at this bearing</text>` : `<line class="${css}" x1="${160 - 66 * Math.cos(radians(value))}" y1="${cy - 66 * Math.sin(radians(value))}" x2="${160 + 66 * Math.cos(radians(value))}" y2="${cy + 66 * Math.sin(radians(value))}"/><text x="248" y="${cy + 4}" class="ag-dip-label">${format(value)}°</text>`;
    return `<text x="12" y="${top - 34}" class="ag-dip-label">${title}</text><path class="ag-dip-marker" d="M65 ${cy}H245"/>${line}<text x="12" y="${top + 126}" class="ag-dip-label">${reference}</text>`;
  }
  return `<title>True dip and apparent dip in vertical views</title>${panel(dip, 48, 'ag-dip-bedding', 'True dip · along bedding dip direction', 'Positive direction: towards bedding dip direction')}${panel(apparent, 265, 'ag-dip-section', 'Apparent dip · in the selected section', 'Positive dip falls towards section +X')}`;
}

export function mountDipPreview(root) {
  const $ = selector => root.querySelector(selector);
  const fields = { dip: $('#ag-true-dip'), direction: $('#ag-dip-direction'), bearing: $('#ag-section-bearing') };
  const slider = $('#ag-bearing-slider');
  const defaults = { dip: '30', direction: '65', bearing: '45' };
  function reset() { for (const key of Object.keys(fields)) fields[key].value = defaults[key]; slider.value = defaults.bearing; }
  reset();
  function update() {
    try {
      if (Object.values(fields).some(field => field.value.trim() === '')) throw new RangeError('Enter all three orientation values to see the preview.');
      const dip = Number(fields.dip.value), direction = Number(fields.direction.value), bearing = Number(fields.bearing.value);
      if (!Number.isFinite(bearing) || bearing < 0 || bearing > 360) throw new RangeError('Enter a section bearing from 0° to 360°.');
      const apparent = calculateApparentDip(dip, direction, bearing);
      slider.value = bearing;
      $('#ag-dip-visuals').hidden = false;
      $('#ag-dip-error').hidden = true;
      $('#ag-dip-result').textContent = apparent === null ? 'Undefined' : `${format(apparent)}°`;
      $('#ag-dip-status').textContent = apparent === null ? 'Vertical bedding is parallel to this section. Choose a section that intersects the bedding plane.' : `Signed apparent bedding dip for section +X at ${format(bearing)}°.`;
      $('#ag-dip-chart').innerHTML = curveMarkup(dip, direction, bearing, apparent);
      $('#ag-dip-plan').innerHTML = planMarkup(direction, bearing);
      $('#ag-dip-vertical').innerHTML = verticalMarkup(dip, apparent);
    } catch (error) {
      $('#ag-dip-visuals').hidden = true;
      $('#ag-dip-result').textContent = '—';
      $('#ag-dip-status').textContent = '';
      $('#ag-dip-error').hidden = false; $('#ag-dip-error').textContent = error.message;
    }
  }
  $('#ag-live-preview').addEventListener('input', event => {
    if (event.target === slider) fields.bearing.value = slider.value;
    if (event.target === slider || Object.values(fields).includes(event.target)) update();
  });
  $('#ag-live-preview').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.id === 'ag-dip-reset') reset();
    else if (button.dataset.bearingOffset !== undefined) {
      const direction = fields.direction.value.trim() === '' ? NaN : Number(fields.direction.value);
      if (Number.isFinite(direction) && direction >= 0 && direction <= 360) fields.bearing.value = normalizeBearing(direction + Number(button.dataset.bearingOffset)).toString();
    } else return;
    update();
  });
  $('#ag-dip-chart').addEventListener('pointerdown', event => {
    const box = event.currentTarget.getBoundingClientRect();
    if (!box.width) return;
    const x = (event.clientX - box.left) / box.width * 720;
    fields.bearing.value = Math.max(0, Math.min(360, (x - 54) / 616 * 360)).toFixed(1);
    update();
  });
  return update;
}
