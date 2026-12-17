export type InteractiveReferenceKey =
  | 'spiral'
  | 'cubical'
  | 'radial'
  | 'octave-cycle'
  | 'color-shell';

export interface InteractiveReferenceView {
  key: InteractiveReferenceKey;
  label: string;
  title: string;
  sourceId: string;
  cameraView: 'iso' | 'polar' | 'equatorial' | 'diagonal' | 'vortex';
  method: string;
}

export const INTERACTIVE_REFERENCE_VIEWS: InteractiveReferenceView[] = [
  {
    key: 'spiral',
    label: '01 // SPIRAL MOTION',
    title: 'Spiral motion and the octave sequence',
    sourceId: 'periodic-atom-spiral',
    cameraView: 'vortex',
    method: 'Each record follows a continuous spiral path. Octave sets radial distance; the source tone sets angular position.',
  },
  {
    key: 'cubical',
    label: '02 // CUBICAL SEQUENCE',
    title: 'Cubical octave arrangement',
    sourceId: 'periodic-cubical-arrangement',
    cameraView: 'diagonal',
    method: 'Records are placed in nine stacked octave cells. Tone and record order determine each cell position; the cube is a schematic layout, not measured geometry.',
  },
  {
    key: 'radial',
    label: '03 // RADIAL CHART',
    title: 'Radial periodicity and tone positions',
    sourceId: 'periodic-radial-element-chart',
    cameraView: 'polar',
    method: 'Each octave occupies a concentric track. Tone positions follow the dataset’s tone order; labels are the supplied model’s terms.',
  },
  {
    key: 'octave-cycle',
    label: '04 // OCTAVES 4–6',
    title: 'Fourth, fifth, and sixth octave cycles',
    sourceId: 'periodic-fourth-sixth-octaves',
    cameraView: 'equatorial',
    method: 'All nine source octaves stay selectable. Tracks four through six receive visual emphasis to match the reference’s stated focus.',
  },
  {
    key: 'color-shell',
    label: '05 // COLOR SHELL',
    title: 'Color-coded radial shell view',
    sourceId: 'periodic-radial-color-chart',
    cameraView: 'iso',
    method: 'Octave is mapped to nested elliptical tracks and model role to color. Circle size is decorative and does not encode measured atomic radius.',
  },
];

export interface InteractiveReferenceElement {
  id: string;
  name: string;
  modern: string;
  sym: string;
  tone: string;
  role: string;
  oct: number;
  russell: boolean;
  note: string;
}

export interface InteractiveReferenceDiagramState {
  selectedId: string;
  mateId?: string;
  waveId: string;
  matches: (element: InteractiveReferenceElement) => boolean;
  roleColors: Record<string, string>;
  tonePhase: (tone: string) => number;
  amplitude: number;
  sectionAxis: 'x' | 'y' | 'z';
  sectionDepth: number;
  sectionEnabled: boolean;
}

const escapeHTML = (value: unknown) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] ?? character);

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(maximum, Math.max(minimum, value));

export function renderInteractiveReferenceDiagram(
  view: InteractiveReferenceKey,
  elements: InteractiveReferenceElement[],
  state: InteractiveReferenceDiagramState,
): string {
  const width = 1000;
  const height = 760;
  const centerX = 500;
  const centerY = 380;
  const amplitudeScale = 0.8 + clamp(state.amplitude, 0.45, 1.55) * 0.2;
  const grouped = new Map<string, InteractiveReferenceElement[]>();
  for (const element of elements) {
    const key = `${element.oct}:${element.tone}`;
    const group = grouped.get(key) ?? [];
    group.push(element);
    grouped.set(key, group);
  }
  const toneOffsets = new Map<string, number>();
  for (const group of grouped.values()) {
    group.forEach((element, index) => {
      toneOffsets.set(
        element.id,
        (index - (group.length - 1) / 2) * 0.028,
      );
    });
  }
  const angleFor = (element: InteractiveReferenceElement) =>
    (state.tonePhase(element.tone) + (toneOffsets.get(element.id) ?? 0)) * Math.PI * 2 - Math.PI / 2;

  const node = (element: InteractiveReferenceElement, x: number, y: number, size = 1) => {
    const selected = element.id === state.selectedId;
    const mate = element.id === state.mateId;
    const wave = element.id === state.waveId;
    const color = state.roleColors[element.role] ?? '#ffe7c2';
    const radius = (element.role === 'inert' ? 7.4 : element.role === 'lock' ? 6.6 : 5.3) * size;
    const label = selected || mate || wave || element.role === 'inert' || element.role === 'lock';
    const accessibleName = `${element.name}, ${element.modern}, octave ${element.oct}, tone ${element.tone}`;
    const labelAnchor = x > centerX ? 'start' : 'end';
    const labelX = x + (x > centerX ? radius + 5 : -(radius + 5));
    const labelColor = selected ? '#ffffff' : wave ? '#54ffa0' : mate ? '#71e8ff' : '#f2dfc5';
    const classes = [
      'periodic-node',
      selected ? 'is-selected' : '',
      mate ? 'is-mate' : '',
      wave ? 'is-wave-hit' : '',
      state.matches(element) ? '' : 'is-dimmed',
    ].filter(Boolean).join(' ');

    return `<g class="${classes}" data-element-id="${escapeHTML(element.id)}" data-reference-node="true"
      role="button" tabindex="0" aria-pressed="${selected}" aria-label="${escapeHTML(accessibleName)}"
      style="color:${color}">
      <title>${escapeHTML(accessibleName)}</title>
      ${selected || wave ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(radius + 5).toFixed(1)}" fill="none" stroke="${selected ? '#ffffff' : '#54ffa0'}" stroke-width="1.5" stroke-dasharray="3 2"/>` : ''}
      ${mate ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(radius + 4).toFixed(1)}" fill="none" stroke="#71e8ff" stroke-width="1.4"/>` : ''}
      <circle class="periodic-node-hit-area" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(13, radius + 5).toFixed(1)}" fill="transparent"/>
      <circle class="periodic-node-ring" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius.toFixed(1)}"
        fill="${selected ? color : '#100d0a'}" stroke="${color}" stroke-width="${selected ? 2.4 : 1.6}"/>
      <text x="${x.toFixed(1)}" y="${(y + 2.6).toFixed(1)}" text-anchor="middle"
        fill="${selected ? '#090807' : color}" font-family="Share Tech Mono, monospace"
        font-size="${element.sym.length > 2 ? '4.8' : '6.2'}" font-weight="700">${escapeHTML(element.sym.slice(0, 3))}</text>
      ${label ? `<text x="${labelX.toFixed(1)}" y="${(y + 3.2).toFixed(1)}" text-anchor="${labelAnchor}"
        fill="${labelColor}" font-family="Share Tech Mono, monospace" font-size="${selected || element.role === 'inert' ? '9' : '7.5'}"
        font-weight="${selected || element.role === 'lock' ? '700' : '400'}">${escapeHTML(element.name)}</text>` : ''}
    </g>`;
  };

  const plane = (() => {
    if (!state.sectionEnabled) return '';
    const amount = (clamp(state.sectionDepth, -100, 100) + 100) / 200;
    if (state.sectionAxis === 'x') {
      const x = 100 + amount * 800;
      return `<line x1="${x}" y1="44" x2="${x}" y2="714" stroke="#63e8ff" stroke-width="1.6" stroke-dasharray="8 5"/>
        <text x="${clamp(x + 8, 110, 910)}" y="60" fill="#63e8ff" font-size="11">LIVE X PLANE ${state.sectionDepth}%</text>`;
    }
    if (state.sectionAxis === 'y') {
      const y = 48 + amount * 650;
      return `<line x1="70" y1="${y}" x2="930" y2="${y}" stroke="#63e8ff" stroke-width="1.6" stroke-dasharray="8 5"/>
        <text x="82" y="${clamp(y - 8, 64, 704)}" fill="#63e8ff" font-size="11">LIVE Y PLANE ${state.sectionDepth}%</text>`;
    }
    const y = 52 + amount * 640;
    return `<path d="M 116 ${y.toFixed(1)} L 884 ${(712 - (y - 52)).toFixed(1)}" fill="none"
        stroke="#63e8ff" stroke-width="1.6" stroke-dasharray="8 5"/>
      <text x="122" y="${clamp(y - 8, 64, 704)}" fill="#63e8ff" font-size="11">LIVE Z PLANE ${state.sectionDepth}%</text>`;
  })();

  const radial = (options: { emphasize?: number[]; octaveSizes?: number[]; ellipses?: boolean } = {}) => {
    const focus = new Set(options.emphasize ?? []);
    let rings = '';
    let nodes = '';
    for (let octave = 1; octave <= 9; octave++) {
      const radius = options.octaveSizes?.[octave - 1]
        ?? (options.ellipses ? 50 + octave * 38 : 38 + octave * 31) * amplitudeScale;
      const ry = options.ellipses ? (24 + octave * 21) * amplitudeScale : radius;
      const emphasized = focus.has(octave);
      rings += `<ellipse cx="${centerX}" cy="${centerY}" rx="${radius.toFixed(1)}" ry="${ry.toFixed(1)}"
        fill="${emphasized ? 'rgba(255,155,66,0.055)' : 'none'}"
        stroke="${emphasized ? '#ffb66e' : 'rgba(213,133,70,0.34)'}"
        stroke-width="${emphasized ? '2.2' : '1'}" ${emphasized ? '' : 'stroke-dasharray="4 5"'}/>
        <text x="${centerX + 8}" y="${(centerY - ry + 13).toFixed(1)}" fill="${emphasized ? '#ffe7c2' : '#a98261'}"
          font-family="Share Tech Mono, monospace" font-size="${emphasized ? 11 : 9}">OCT ${String(octave).padStart(2, '0')}</text>`;
      const octaveElements = elements.filter((element) => element.oct === octave);
      for (const element of octaveElements) {
        const angle = angleFor(element);
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * ry;
        nodes += node(element, x, y, emphasized ? 1.05 : 1);
      }
    }
    return { rings, nodes };
  };

  let visual = '';
  let title = '';
  let summary = '';

  if (view === 'spiral') {
    title = 'SPIRAL / OCTAVE FIELD';
    summary = 'Spiral position is a visual mapping of octave and tone, not a measured atomic orbit.';
    const points = Array.from({ length: 360 }, (_, index) => {
      const progress = index / 359;
      const angle = -Math.PI / 2 + progress * Math.PI * 5.5;
      const radius = (24 + progress * 310) * amplitudeScale;
      return `${index === 0 ? 'M' : 'L'} ${(centerX + Math.cos(angle) * radius).toFixed(2)} ${(centerY + Math.sin(angle) * radius).toFixed(2)}`;
    }).join(' ');
    let octaveMarks = '';
    let nodes = '';
    for (let octave = 1; octave <= 9; octave++) {
      const progress = (octave - 1) / 9;
      const radius = (24 + progress * 310) * amplitudeScale;
      octaveMarks += `<circle cx="${centerX}" cy="${centerY}" r="${radius.toFixed(1)}" fill="none"
        stroke="rgba(213,133,70,0.20)" stroke-width="1" stroke-dasharray="2 6"/>
        <text x="${centerX + 8}" y="${(centerY - radius + 12).toFixed(1)}" fill="#c49a72"
        font-family="Share Tech Mono, monospace" font-size="9">O${octave}</text>`;
      for (const element of elements.filter((entry) => entry.oct === octave)) {
        const progressOnTrack = ((octave - 1) + state.tonePhase(element.tone)) / 9;
        const angle = -Math.PI / 2 + progressOnTrack * Math.PI * 5.5 + (toneOffsets.get(element.id) ?? 0);
        const nodeRadius = (24 + progressOnTrack * 310) * amplitudeScale;
        nodes += node(element, centerX + Math.cos(angle) * nodeRadius, centerY + Math.sin(angle) * nodeRadius);
      }
    }
    visual = `${octaveMarks}
      <path d="${points}" fill="none" stroke="#ff9b42" stroke-width="1.8" opacity="0.66"/>
      <path d="M ${centerX - 360} ${centerY + 25} Q ${centerX - 190} ${centerY + 125} ${centerX - 45} ${centerY + 10}"
        fill="none" stroke="#ff8c1a" stroke-width="3" opacity="0.45"/>
      <path d="M ${centerX + 360} ${centerY - 25} Q ${centerX + 190} ${centerY - 125} ${centerX + 45} ${centerY - 10}"
        fill="none" stroke="#00e5ff" stroke-width="3" opacity="0.45"/>
      <text x="82" y="94" fill="#ff9b42" font-family="Share Tech Mono, monospace" font-size="11">CHARGING / INWARD</text>
      <text x="918" y="94" text-anchor="end" fill="#00e5ff" font-family="Share Tech Mono, monospace" font-size="11">DISCHARGING / OUTWARD</text>
      <circle cx="${centerX}" cy="${centerY}" r="24" fill="#100d0a" stroke="#22ff88" stroke-width="2"/>
      <text x="${centerX}" y="${centerY + 4}" text-anchor="middle" fill="#22ff88" font-family="Share Tech Mono, monospace" font-size="10">ZERO</text>
      ${nodes}`;
  } else if (view === 'cubical') {
    title = 'CUBICAL / NINE-OCTAVE STACK';
    summary = 'Every record is selectable within its octave cell. Cube faces organize the chart; they do not assert a measured 3D atomic structure.';
    const left = 330;
    const frontWidth = 390;
    const faceHeight = 47;
    const depth = 32 * amplitudeScale;
    let cubes = '';
    let nodes = '';
    for (let octave = 1; octave <= 9; octave++) {
      const y = 20 + (octave - 1) * 79;
      const top = y + 11;
      cubes += `<polygon points="${left},${top} ${left + depth},${y} ${left + frontWidth + depth},${y} ${left + frontWidth},${top}"
          fill="rgba(255,140,26,0.08)" stroke="rgba(255,176,110,0.58)" stroke-width="1.2"/>
        <polygon points="${left + frontWidth},${top} ${left + frontWidth + depth},${y} ${left + frontWidth + depth},${y + faceHeight - 11} ${left + frontWidth},${y + faceHeight}"
          fill="rgba(0,229,255,0.07)" stroke="rgba(99,232,255,0.56)" stroke-width="1.2"/>
        <rect x="${left}" y="${top}" width="${frontWidth}" height="${faceHeight - 1}" fill="rgba(9,7,6,0.82)"
          stroke="rgba(255,176,110,0.64)" stroke-width="1.2"/>
        <line x1="${left + frontWidth / 2}" y1="${top}" x2="${left + frontWidth / 2}" y2="${y + faceHeight}"
          stroke="rgba(255,176,110,0.22)" stroke-width="1"/>
        <line x1="${left}" y1="${top + (faceHeight - 1) / 2}" x2="${left + frontWidth}" y2="${top + (faceHeight - 1) / 2}"
          stroke="rgba(255,176,110,0.22)" stroke-width="1"/>
        <text x="62" y="${y + 26}" fill="#ffb66e" font-family="Share Tech Mono, monospace" font-size="12">OCTAVE 0${octave}</text>
        <text x="62" y="${y + 42}" fill="#9a795e" font-family="Share Tech Mono, monospace" font-size="8">${octave === 1 ? 'MASTER-TONE' : 'SOURCE RECORDS'}</text>`;
      const octaveElements = elements.filter((element) => element.oct === octave);
      const columns = 11;
      const rows = Math.max(1, Math.ceil(octaveElements.length / columns));
      octaveElements.forEach((element, index) => {
        const column = index % columns;
        const row = Math.floor(index / columns);
        const x = left + 20 + column * ((frontWidth - 40) / (columns - 1));
        const yPosition = top + 9 + row * ((faceHeight - 19) / Math.max(1, rows - 1));
        nodes += node(element, x, yPosition, 0.88);
      });
    }
    visual = `${cubes}
      <text x="820" y="52" fill="#ff9b42" font-family="Share Tech Mono, monospace" font-size="9">OCTAVE STACK</text>
      <path d="M 795 66 L 795 680" stroke="#d58546" stroke-width="1" stroke-dasharray="4 6" opacity="0.48"/>
      ${nodes}`;
  } else if (view === 'radial') {
    title = 'RADIAL / TONE-ORDER MAP';
    summary = 'Concentric tracks show the supplied octave field. The angular positions are derived from Russell-model tone labels.';
    const { rings, nodes } = radial();
    let spokes = '';
    for (let index = 0; index < 10; index++) {
      const angle = index / 10 * Math.PI * 2 - Math.PI / 2;
      const x = centerX + Math.cos(angle) * 330;
      const y = centerY + Math.sin(angle) * 330;
      spokes += `<line x1="${centerX}" y1="${centerY}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"
        stroke="rgba(0,229,255,0.12)" stroke-width="1"/>`;
    }
    visual = `${spokes}${rings}${nodes}
      <circle cx="${centerX}" cy="${centerY}" r="27" fill="#100d0a" stroke="#22ff88" stroke-width="2"/>
      <text x="${centerX}" y="${centerY + 4}" text-anchor="middle" fill="#22ff88" font-family="Share Tech Mono, monospace" font-size="9">INERTIA</text>`;
  } else if (view === 'octave-cycle') {
    title = 'OCTAVE CYCLE / 4–5–6 EMPHASIS';
    summary = 'Octaves four, five, and six are highlighted to match this source. The other six octaves remain visible, selectable, and in the shared sequence.';
    const sizes = [35, 55, 75, 118, 181, 245, 278, 311, 344].map((value) => value * amplitudeScale);
    const { rings, nodes } = radial({
      emphasize: [4, 5, 6],
      octaveSizes: sizes,
      ellipses: true,
    });
    const emphasis = `<path d="M 182 474 A 342 342 0 0 0 812 501" fill="none" stroke="#ff9b42" stroke-width="3"
      stroke-dasharray="7 5" opacity="0.68"/>
      <path d="M 188 283 A 340 340 0 0 1 814 256" fill="none" stroke="#00e5ff" stroke-width="3"
      stroke-dasharray="7 5" opacity="0.55"/>
      <text x="128" y="612" fill="#ff9b42" font-family="Share Tech Mono, monospace" font-size="10">INTEGRATING / CHARGING</text>
      <text x="872" y="145" text-anchor="end" fill="#00e5ff" font-family="Share Tech Mono, monospace" font-size="10">DISINTEGRATING / DISCHARGING</text>`;
    visual = `${emphasis}${rings}${nodes}`;
  } else {
    title = 'COLOR SHELL / OCTAVE MAP';
    summary = 'Nested elliptical tracks use role colors from the source dataset. Node size is not a physical measurement.';
    const { rings, nodes } = radial({ ellipses: true });
    let bands = '';
    for (let octave = 1; octave <= 9; octave++) {
      const rx = (50 + octave * 38) * amplitudeScale;
      const ry = (24 + octave * 21) * amplitudeScale;
      const hue = [147, 32, 45, 186, 270, 322, 18, 205, 122][octave - 1];
      bands += `<ellipse cx="${centerX}" cy="${centerY}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"
        fill="none" stroke="hsl(${hue} 80% 58% / 0.20)" stroke-width="${octave % 3 === 0 ? 9 : 5}"/>`;
    }
    visual = `<defs><radialGradient id="reference-shell-glow">
        <stop offset="0%" stop-color="#22ff88" stop-opacity=".18"/>
        <stop offset="55%" stop-color="#ff8c1a" stop-opacity=".10"/>
        <stop offset="100%" stop-color="#00e5ff" stop-opacity="0"/>
      </radialGradient></defs>
      <ellipse cx="${centerX}" cy="${centerY}" rx="390" ry="310" fill="url(#reference-shell-glow)"/>
      ${bands}${rings}${nodes}
      <line x1="${centerX}" y1="48" x2="${centerX}" y2="712" stroke="rgba(255,231,194,0.36)" stroke-dasharray="4 6"/>
      <text x="${centerX + 8}" y="66" fill="#ffe7c2" font-family="Share Tech Mono, monospace" font-size="9">INERTIA LINE</text>`;
  }

  const filterSummary = state.sectionEnabled
    ? `CROSS-SECTION ${state.sectionAxis.toUpperCase()} ${state.sectionDepth}%`
    : 'CROSS-SECTION PLANE OFF';

  return `<div class="reference-diagram-shell">
    <div class="reference-diagram-head">
      <span>${escapeHTML(title)}</span>
      <span>${filterSummary}</span>
    </div>
    <svg id="pt-reference-diagram" viewBox="0 0 ${width} ${height}" role="group"
      aria-label="${escapeHTML(title)} with ${elements.length} keyboard-accessible element records"
      class="reference-diagram block h-auto w-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="reference-node-glow"><feGaussianBlur stdDeviation="2.4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect x="0" y="0" width="${width}" height="${height}" fill="rgba(6,5,4,0.64)"/>
      ${visual}
      <g class="reference-plane" pointer-events="none">${plane}</g>
      <text x="500" y="744" text-anchor="middle" fill="#9c8067" font-family="Share Tech Mono, monospace" font-size="9">
        VISUAL INDEX ONLY · OCTAVE + TONE RECORD MAPPING · NOT A MODERN CHEMICAL OR ATOMIC MODEL
      </text>
    </svg>
    <p class="reference-diagram-note">${escapeHTML(summary)}</p>
  </div>`;
}
