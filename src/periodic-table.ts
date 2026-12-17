import elementRecords from './periodic-elements.json';

export interface PeriodicArchivalPlate {
  id: string;
  num: string;
  title: string;
  year: string;
  subtitle: string;
  model: string;
  view: string;
  src: string;
  desc: string;
}

export const PERIODIC_ARCHIVAL_PLATES: PeriodicArchivalPlate[] = [
  {
    id: 'plate-6',
    num: 'PLATE-06',
    title: 'Nine-Octave Stepped Wave Periodic Chart',
    year: '1926 // WALTER RUSSELL',
    subtitle: 'Russell’s chart states 121 units across nine octaves',
    model: 'ten-octaves',
    view: 'iso',
    src: './plates/plate-6.jpg',
    desc: 'Walter Russell’s 1926 stepped-wave chart places its proposed units across nine octaves around a central Inertia Line. Its claims are presented here as historical material, not modern scientific consensus.',
  },
  {
    id: 'plate-7',
    num: 'PLATE-07',
    title: 'Integrating and Disintegrating Light',
    year: '1926 // THE UNIVERSAL ONE SPREAD',
    subtitle: 'Charging and discharging wave directions',
    model: 'ten-octaves',
    view: 'polar',
    src: './plates/plate-7.jpg',
    desc: 'A two-page historical spread pairing Russell’s octave spiral with a polarity diagram. The labels reflect Russell’s model and are not established descriptions of modern chemistry or physics.',
  },
  {
    id: 'periodic-nine-octave-summary',
    num: 'SOURCE-01',
    title: 'Nine-Octave Periodic Chart',
    year: '1926 // WALTER RUSSELL',
    subtitle: 'Scanned original with its printed 121-unit summary',
    model: 'ten-octaves',
    view: 'iso',
    src: './plates/periodic-nine-octave-summary.gif',
    desc: 'The supplied scan is shown without redrawing or changing its geometry. Its printed summary states 121 units; the companion source-code dataset contains 125 records.',
  },
  {
    id: 'periodic-ten-octave-plate',
    num: 'SOURCE-02',
    title: 'Ten Octaves of Integrating Light',
    year: 'DATE NOT SUPPLIED',
    subtitle: 'Uploaded scan // original plate geometry',
    model: 'ten-octaves',
    view: 'iso',
    src: './plates/periodic-ten-octave-plate.png',
    desc: 'The uploaded scan shows the nested octave drawing, side traces, and annotations. It is preserved as supplied rather than normalized into a new diagram.',
  },
  {
    id: 'periodic-1936-radial',
    num: 'SOURCE-03',
    title: 'The Russell Periodic Chart of the Elements',
    year: '1936 // FIGURE 177',
    subtitle: 'Radial chart // original scan',
    model: 'ten-octaves',
    view: 'polar',
    src: './plates/periodic-1936-radial.jpeg',
    desc: 'The image caption identifies this as Figure 177 and dates it to 1936. Its concentric radial geometry is a separate historical view from the 1926 stepped-wave plate.',
  },
  {
    id: 'periodic-derived-color',
    num: 'SOURCE-04',
    title: 'Color Chart Based on Russell',
    year: 'DERIVATIVE // DATE NOT SUPPLIED',
    subtitle: 'Modern redraw with added atomic detail',
    model: 'ten-octaves',
    view: 'equatorial',
    src: './plates/periodic-derived-color.jpeg',
    desc: 'The supplied image describes itself as based on Russell’s chart with additional detail. It is presented as a derivative, not as Russell’s original geometry.',
  },
  {
    id: 'periodic-ten-octave-photo',
    num: 'SOURCE-05',
    title: 'Ten-Octave Spiral Photograph',
    year: 'DATE NOT SUPPLIED',
    subtitle: 'Photographed source // perspective preserved',
    model: 'ten-octaves',
    view: 'diagonal',
    src: './plates/periodic-ten-octave-photo.jpeg',
    desc: 'A photographed version of the octave spiral. The original page perspective and proportions are preserved in the image viewer.',
  },
  {
    id: 'periodic-atom-spiral',
    num: 'SOURCE-06',
    title: 'Structure of the Atom: Spiral Motion',
    year: 'DATE NOT SUPPLIED',
    subtitle: 'Charging and discharging spiral-orbit diagram',
    model: 'ten-octaves',
    view: 'vortex',
    src: './plates/periodic-structure-of-the-atom.jpeg',
    desc: 'The supplied scan describes spiral motion and charging/discharging orbits in Russell’s model. Its historical claims are not presented as established modern physics.',
  },
  {
    id: 'periodic-cubical-arrangement',
    num: 'SOURCE-07',
    title: 'Cubical Arrangement and Wave Sequence',
    year: '2007 // COPYRIGHT CREDIT PRINTED ON IMAGE',
    subtitle: 'Animated octave and cube arrangement reference',
    model: 'ten-octaves',
    view: 'diagonal',
    src: './plates/periodic-cubical-arrangement.gif',
    desc: 'The uploaded animated chart includes a ©Dale Pond 2007 credit. The scan is retained unchanged; its attribution and reuse terms are not independently verified here.',
  },
  {
    id: 'periodic-radial-element-chart',
    num: 'SOURCE-08',
    title: 'Radial Element and Octave Chart',
    year: 'DATE NOT SUPPLIED',
    subtitle: 'Dense radial reference scan',
    model: 'ten-octaves',
    view: 'polar',
    src: './plates/periodic-radial-element-chart.png',
    desc: 'A user-supplied radial chart connecting octave, tone, and element labels. Its original publication and date are not supplied.',
  },
  {
    id: 'periodic-fourth-sixth-octaves',
    num: 'SOURCE-09',
    title: 'Fourth, Fifth, and Sixth Octaves',
    year: 'DATE NOT SUPPLIED',
    subtitle: 'Radial octave-cycle chart',
    model: 'ten-octaves',
    view: 'equatorial',
    src: './plates/periodic-fourth-fifth-sixth-octaves.jpeg',
    desc: 'The scan labels the fourth, fifth, and sixth octaves and describes a constant cycle within Russell’s model. The app keeps that attribution distinct from modern scientific consensus.',
  },
  {
    id: 'periodic-radial-color-chart',
    num: 'SOURCE-10',
    title: 'Color Radial Periodicity Chart',
    year: 'DATE NOT SUPPLIED',
    subtitle: 'Color rendition of a radial chart',
    model: 'ten-octaves',
    view: 'polar',
    src: './plates/periodic-radial-color-chart.jpeg',
    desc: 'A color rendition supplied alongside the monochrome radial chart. It is shown as a separate reference; its creator, publication, and reuse terms are not supplied.',
  },
];

type PeriodicElement = (typeof elementRecords)[number];
type ElementRole = PeriodicElement['role'];
type FilterKey = 'all' | ElementRole | 'russell';
type LayoutKey = 'wave' | 'matrix' | 'sections' | 'plates';
type SectionView = 'iso' | 'polar' | 'equatorial' | 'axial' | 'diagonal' | 'slice' | 'core' | 'vortex';
type SectionAxis = 'x' | 'y' | 'z';

const ELEMENTS = elementRecords as PeriodicElement[];
const PLAYBACK_DEFAULTS = { phase: 28, amplitude: 1, speed: 0.9 } as const;
const ROLE_COLORS: Record<ElementRole, string> = {
  inert: '#22ff88',
  genero: '#ff8c1a',
  lock: '#ffd166',
  isotope: '#d896ff',
  radio: '#00e5ff',
};
const ROLE_LABELS: Record<ElementRole, string> = {
  inert: 'Inert model record',
  genero: 'Genero-active model record',
  lock: 'Lock-potential model record',
  isotope: 'Isotope-series model record',
  radio: 'Radio-active model record',
};
const TONE_ORDER = ['0', '+1', '+2', '+3', '+iso', '4++', '-iso', '-3', '-2', '-1'];
const TONE_PHASE: Record<string, number> = {
  '0': 0,
  '+1': 0.125,
  '+2': 0.25,
  '+3': 0.375,
  '+iso': 0.44,
  '4++': 0.5,
  '-iso': 0.56,
  '-3': 0.625,
  '-2': 0.75,
  '-1': 0.875,
};
const OCTAVE_META: Record<number, { master: string; lock: string; note: string }> = {
  1: { master: '*ALPHANON', lock: '*TOMION / *ALPHANON', note: 'A proposed primordial octave described in Russell’s historical model.' },
  2: { master: '*BETANON', lock: '*ATHENON', note: 'A proposed pre-hydrogen octave in Russell’s historical model.' },
  3: { master: '*GAMMANON', lock: '*QUENTIN', note: 'A proposed pre-hydrogen octave preceding the hydrogen octave.' },
  4: { master: 'HELIUM (He)', lock: 'HYDROGEN (H)', note: 'Russell placed hydrogen at this model’s fourth-octave lock position.' },
  5: { master: 'NEON (Ne)', lock: 'CARBON (C)', note: 'Russell associated carbon with the fifth-octave lock position.' },
  6: { master: 'ARGON (Ar)', lock: 'SILICON (Si)', note: 'Russell associated silicon with the sixth-octave lock position.' },
  7: { master: 'KRYPTON (Kr)', lock: 'COBALT (Co)', note: 'The supplied chart groups transition-metal entries in this octave.' },
  8: { master: 'XENON (Xe)', lock: 'RHODIUM (Rh)', note: 'The supplied chart groups additional transition-metal entries in this octave.' },
  9: { master: 'NITON (Rn) → Ω', lock: 'LUTECIUM (Lu) / ACTINIDES', note: 'The supplied chart groups rare-earth and actinide entries in its final octave.' },
};
const SECTION_VIEWS: { id: SectionView; label: string }[] = [
  { id: 'iso', label: 'Isometric' },
  { id: 'polar', label: 'Polar axis' },
  { id: 'equatorial', label: 'Equatorial' },
  { id: 'axial', label: 'Lens / inertia' },
  { id: 'diagonal', label: 'Diagonal 45°' },
  { id: 'slice', label: 'Slice section' },
  { id: 'core', label: 'Core view' },
  { id: 'vortex', label: 'Vortex profile' },
];
const SECTION_AXES: SectionAxis[] = ['x', 'y', 'z'];

const escapeHTML = (value: unknown) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] ?? character);

interface PeriodicTableOptions {
  selectModel: (modelId: string) => void;
  selectOctave: (octave: number) => void;
  setSplitScene: (enabled: boolean, layout?: { fullTable: boolean; reversed: boolean; panelWidth: number }) => void;
  setCrossSection: (section: { view: SectionView; axis: SectionAxis; depth: number; octave: number; enabled: boolean }) => void;
  showToast: (message: string) => void;
  initAudio: () => boolean;
  getAudioContext: () => AudioContext | null;
  refreshIcons: () => void;
  openPlate: (plateId: string) => void;
}

export function initPeriodicTable(options: PeriodicTableOptions) {
  const mountNode = document.getElementById('periodic-root');
  const launcherNode = document.getElementById('btn-toggle-periodic');
  if (!mountNode || !launcherNode) {
    throw new Error('Periodic table mount point or launcher is missing.');
  }
  const mount = mountNode as HTMLDivElement;
  const launcher = launcherNode as HTMLButtonElement;

  const initialCounts = {
    records: ELEMENTS.length,
    inert: ELEMENTS.filter((element) => element.role === 'inert').length,
    isotopes: ELEMENTS.filter((element) => element.role === 'isotope').length,
    other: ELEMENTS.filter((element) => element.role !== 'inert' && element.role !== 'isotope').length,
  };
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const state: {
    open: boolean;
    layout: LayoutKey;
    sectionView: SectionView;
    sectionAxis: SectionAxis;
    sectionDepth: number;
    sectionEnabled: boolean;
    filter: FilterKey;
    octave: number;
    search: string;
    selectedId: string;
    wavePlaying: boolean;
    wavePhase: number;
    waveAmp: number;
    waveSpeed: number;
    chimeEnabled: boolean;
    lastHitId: string;
    fullTableMode: boolean;
    splitReversed: boolean;
    splitPanelWidth: number;
    referencePlateId: string;
  } = {
    open: false,
    layout: 'wave',
    sectionView: 'iso',
    sectionAxis: 'y',
    sectionDepth: 0,
    sectionEnabled: false,
    filter: 'all',
    octave: 0,
    search: '',
    selectedId: ELEMENTS.find((element) => element.id === 'carbon')?.id ?? ELEMENTS[0].id,
    wavePlaying: !prefersReducedMotion,
    wavePhase: PLAYBACK_DEFAULTS.phase,
    waveAmp: PLAYBACK_DEFAULTS.amplitude,
    waveSpeed: PLAYBACK_DEFAULTS.speed,
    chimeEnabled: false,
    lastHitId: '',
    fullTableMode: false,
    splitReversed: false,
    splitPanelWidth: 0,
    referencePlateId: 'periodic-ten-octave-plate',
  };

  mount.innerHTML = `
    <section id="periodic-section" class="periodic-overlay" aria-labelledby="pt-title" aria-hidden="true" tabindex="-1" inert>
      <div class="periodic-scene-shield" aria-hidden="true"></div>
      <div id="periodic-panel" class="periodic-panel">
      <header class="periodic-layer flex flex-wrap items-center justify-between gap-2 border-b border-[#ff8c1a]/35 bg-black/85 px-3 py-2.5 sm:px-4">
        <div class="flex min-w-0 items-center gap-3">
          <button id="pt-close" type="button" class="tac-btn chamfer-sm flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 mono text-[10px] uppercase text-[#ff8c1a] hover:text-white" aria-label="Return to the 3D spiral">
            <i data-lucide="arrow-left" class="h-3.5 w-3.5"></i><span>3D SPIRAL</span>
          </button>
          <div class="min-w-0 leading-tight">
            <div class="mono text-[9px] tracking-[0.12em] text-[#22ff88]">MAGI-09 // HISTORICAL TABLE</div>
            <h2 id="pt-title" class="condensed truncate text-[17px] font-bold uppercase tracking-wide text-[#ffe7c2] sm:text-[21px]">RUSSELLIAN PERIODIC TABLE <span class="text-[#ff8c1a]">// NINE OCTAVES</span></h2>
          </div>
        </div>
        <div class="hidden items-center gap-1.5 mono text-[9px] xl:flex">
          <span class="periodic-surface px-2 py-1 text-[#22ff88]">INERT RECORDS: ${initialCounts.inert}</span>
          <span class="periodic-surface px-2 py-1 text-[#d896ff]">ISOTOPE RECORDS: ${initialCounts.isotopes}</span>
          <span class="periodic-surface px-2 py-1 text-[#ff8c1a]">OTHER RECORDS: ${initialCounts.other}</span>
          <span class="periodic-surface px-2 py-1 text-[#ffe7c2]">TOTAL: ${initialCounts.records}</span>
        </div>
        <div class="flex items-center gap-1 rounded border border-[#ff8c1a]/25 bg-black/50 p-1" role="group" aria-label="Table layout">
          <button type="button" data-layout="wave" class="layout-chip periodic-chip rounded-sm px-2 py-1 mono text-[9px] uppercase sm:text-[10px]" aria-pressed="true">01: Stepped wave</button>
          <button type="button" data-layout="matrix" class="layout-chip periodic-chip rounded-sm px-2 py-1 mono text-[9px] uppercase sm:text-[10px]" aria-pressed="false">02: Tone matrix</button>
          <button type="button" data-layout="sections" class="layout-chip periodic-chip rounded-sm px-2 py-1 mono text-[9px] uppercase sm:text-[10px]" aria-pressed="false">03: Cross-section studio</button>
          <button type="button" data-layout="plates" class="layout-chip periodic-chip rounded-sm px-2 py-1 mono text-[9px] uppercase sm:text-[10px]" aria-pressed="false">04: Reference gallery</button>
        </div>
        <div class="pt-display-controls hidden items-center gap-1.5 lg:flex" role="group" aria-label="Scene and table layout">
          <button id="pt-full-table" type="button" class="tac-btn chamfer-sm px-2.5 py-1.5 mono text-[9px] uppercase" aria-pressed="false" title="Use the full screen for the periodic table">FULL TABLE</button>
          <button id="pt-swap-sides" type="button" class="tac-btn chamfer-sm px-2.5 py-1.5 mono text-[9px] uppercase" aria-pressed="false" title="Move the periodic table to the other side of the 3D scene">SWAP SIDES</button>
        </div>
      </header>

      <div class="periodic-layer border-b border-[#ff8c1a]/25 bg-[#0a0807]/95 px-3 py-2 sm:px-4" role="note">
        <p class="mono text-[9px] leading-relaxed text-[#c9a77c] sm:text-[10px]">
          HISTORICAL MODEL, NOT MODERN SCIENTIFIC CONSENSUS.
          The supplied chart claims 121 units; its accompanying dataset contains ${initialCounts.records} distinct records. All supplied records are retained and counted here.
        </p>
      </div>

      <div class="periodic-layer flex flex-wrap items-center justify-between gap-2 border-b border-[#ff8c1a]/20 bg-[#0a0807]/90 px-3 py-2 sm:px-4">
        <div class="flex flex-wrap items-center gap-1.5">
          <button id="pt-wave-play" type="button" class="tac-btn chamfer-sm flex items-center gap-1.5 px-2.5 py-1 mono text-[9px] uppercase sm:text-[10px]" aria-pressed="${state.wavePlaying}" title="Play the source-order sweep; with SOUND ON, hear each record's illustrative model tone">
            <i id="pt-play-icon" data-lucide="${state.wavePlaying ? 'pause' : 'play'}" class="h-3 w-3"></i>
            <span id="pt-play-label">${state.wavePlaying ? 'WAVE ACTIVE' : 'WAVE PAUSED'}</span>
          </button>
          <label class="flex items-center gap-1.5 border border-[#ff8c1a]/25 bg-black/60 px-2 py-1">
            <span class="mono text-[9px] text-[#a68256]">PHASE</span>
            <input id="pt-wave-phase" type="range" min="0" max="100" step="0.2" value="${state.wavePhase}" aria-label="Wave phase" title="Double-click or double-tap to reset to 28%" class="w-20 accent-[#ff8c1a] sm:w-28" />
            <output id="pt-phase-readout" for="pt-wave-phase" class="w-10 text-right mono text-[9px] text-[#ff8c1a]">${state.wavePhase.toFixed(1)}%</output>
          </label>
          <label class="flex items-center gap-1.5 border border-[#ff8c1a]/25 bg-black/60 px-2 py-1">
            <span class="mono text-[9px] text-[#a68256]">AMP</span>
            <input id="pt-wave-amp" type="range" min="0.45" max="1.55" step="0.05" value="${state.waveAmp}" aria-label="Wave amplitude" title="Double-click or double-tap to reset to 1.0x" class="w-14 accent-[#00e5ff]" />
            <output id="pt-amp-readout" for="pt-wave-amp" class="w-8 text-right mono text-[9px] text-[#00e5ff]">${state.waveAmp.toFixed(1)}x</output>
          </label>
          <label class="hidden items-center gap-1.5 border border-[#ff8c1a]/25 bg-black/60 px-2 py-1 sm:flex">
            <span class="mono text-[9px] text-[#a68256]">SPD</span>
            <input id="pt-wave-speed" type="range" min="0.2" max="3" step="0.1" value="${state.waveSpeed}" aria-label="Wave speed" title="Double-click or double-tap to reset to 0.9x" class="w-14 accent-[#22ff88]" />
            <output id="pt-speed-readout" for="pt-wave-speed" class="w-8 text-right mono text-[9px] text-[#22ff88]">${state.waveSpeed.toFixed(1)}x</output>
          </label>
          <button id="pt-chime-toggle" type="button" class="tac-btn chamfer-sm flex items-center gap-1 px-2 py-1 mono text-[9px] font-bold uppercase" aria-pressed="false" aria-label="Sound off" title="Play illustrative model tones as the source-order sweep advances">
            <i data-lucide="volume-x" class="h-3 w-3"></i><span>SOUND OFF</span>
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          <div class="flex flex-wrap items-center gap-1" role="group" aria-label="Filter model records">
            ${[
              ['all', 'ALL'], ['inert', '0 INERT'], ['genero', '+ GENERO'], ['lock', '4++ LOCK'],
              ['isotope', 'ISOTOPES'], ['radio', '- RADIO'], ['russell', '* RUSSELL'],
            ].map(([key, label]) => `<button type="button" data-filter="${key}" class="filter-chip periodic-chip rounded-sm px-1.5 py-0.5 mono text-[8px] uppercase sm:px-2 sm:text-[9px]" aria-pressed="${key === 'all'}">${label}</button>`).join('')}
          </div>
          <label class="sr-only" for="pt-octave-filter">Filter records by octave</label>
          <select id="pt-octave-filter" class="rounded-sm border border-[#ff8c1a]/35 bg-black/80 px-2 py-1 mono text-[9px] text-[#ffe7c2] outline-none sm:text-[10px]">
            <option value="0">ALL OCTAVES</option>
            ${Array.from({ length: 9 }, (_, index) => `<option value="${index + 1}">OCTAVE 0${index + 1}</option>`).join('')}
          </select>
          <label class="sr-only" for="pt-search">Search periodic-table records</label>
          <input id="pt-search" type="search" maxlength="80" autocomplete="off" placeholder="SEARCH…" class="w-28 rounded-sm border border-[#ff8c1a]/35 bg-black/80 px-2 py-1 mono text-[9px] text-[#ffe7c2] outline-none focus:border-[#ff8c1a] sm:w-36 sm:text-[10px]" />
        </div>
      </div>

      <div id="pt-disclaimer-count" class="periodic-layer flex shrink-0 items-center justify-between gap-2 px-3 py-1.5 mono text-[9px] text-[#a68256] sm:px-4">
        <span>${initialCounts.records} SOURCE ENTRIES // DISPLAYED: <strong id="pt-result-count" class="text-[#22ff88]">${initialCounts.records}</strong></span>
        <span id="pt-sweep-name" class="truncate text-[#22ff88]" aria-live="polite"></span>
      </div>

      <div class="periodic-layer grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_385px]">
        <div id="pt-viewport" class="periodic-scroll min-h-0 overflow-auto p-3 sm:p-4" aria-label="Periodic table visualizations"></div>
        <aside id="pt-inspector" class="periodic-inspector periodic-scroll flex flex-col gap-3 overflow-y-auto border-t border-[#ff8c1a]/30 bg-black/75 p-3.5 lg:border-l lg:border-t-0" aria-label="Selected record details"></aside>
      </div>
      <button id="pt-splitter" type="button" class="pt-splitter" role="separator" aria-orientation="vertical" aria-valuemin="35" aria-valuemax="70" aria-valuenow="52" aria-label="Resize the 3D scene and periodic table panes" tabindex="0" title="Drag to resize; use arrow keys for precise adjustment"></button>
      </div>
    </section>
  `;

  const dialog = mount.querySelector<HTMLElement>('#periodic-section')!;
  const viewport = mount.querySelector<HTMLElement>('#pt-viewport')!;
  const inspector = mount.querySelector<HTMLElement>('#pt-inspector')!;
  const searchInput = mount.querySelector<HTMLInputElement>('#pt-search')!;
  const phaseInput = mount.querySelector<HTMLInputElement>('#pt-wave-phase')!;
  const phaseReadout = mount.querySelector<HTMLOutputElement>('#pt-phase-readout')!;
  let animationFrame = 0;
  let lastFrameTime = 0;
  let waveNodeCoords: Record<string, { x: number; y: number }> = {};
  const waveCenterX = 520;

  const getSelectedElement = () =>
    ELEMENTS.find((element) => element.id === state.selectedId) ?? ELEMENTS[0];

  const getMate = (element: PeriodicElement) => {
    const oppositeTone: Record<string, string> = {
      '+1': '-1', '-1': '+1', '+2': '-2', '-2': '+2', '+3': '-3', '-3': '+3',
    };
    const targetTone = oppositeTone[element.tone];
    return targetTone
      ? ELEMENTS.find((candidate) => candidate.oct === element.oct && candidate.tone === targetTone) ?? null
      : null;
  };

  const matchesFilter = (element: PeriodicElement) => {
    if (state.octave > 0 && element.oct !== state.octave) return false;
    if (state.filter === 'russell' && !element.russell) return false;
    if (state.filter !== 'all' && state.filter !== 'russell' && element.role !== state.filter) return false;
    const query = state.search.trim().toLocaleLowerCase();
    if (!query) return true;
    const searchable = `${element.name} ${element.modern} ${element.sym} octave ${element.oct} ${element.tone}`.toLocaleLowerCase();
    return searchable.includes(query);
  };

  const tonePhase = (tone: string) => TONE_PHASE[tone] ?? 0.5;
  function getSweepToneDuration() {
    const speed = Math.min(3, Math.max(0.2, state.waveSpeed));
    const secondsPerRecord = 100 / (ELEMENTS.length * 4.2 * speed);
    return Math.max(0.05, Math.min(0.42, secondsPerRecord * 0.82));
  }
  const getWaveElement = () =>
    ELEMENTS[Math.min(ELEMENTS.length - 1, Math.floor((state.wavePhase / 100) * ELEMENTS.length))] ?? ELEMENTS[0];

  function selectElement(id: string, playChime = true, syncScene = true) {
    const element = ELEMENTS.find((entry) => entry.id === id);
    if (!element) return;
    const restoreFocus = viewport.contains(document.activeElement);
    state.selectedId = element.id;
    if (syncScene) {
      options.selectModel('ten-octaves');
      options.selectOctave(element.oct);
    }
    if (playChime && state.chimeEnabled) playElementChime(element);
    render();
    if (restoreFocus) {
      requestAnimationFrame(() => {
        const selectedNode = [...viewport.querySelectorAll<HTMLElement>('[data-element-id]')]
          .find((node) => node.dataset.elementId === element.id);
        selectedNode?.focus();
      });
    }
  }

  function setDialogSemantics() {
    const modal = window.matchMedia('(max-width: 1023px)').matches;
    dialog.setAttribute('role', modal ? 'dialog' : 'region');
    if (modal) dialog.setAttribute('aria-modal', 'true');
    else dialog.removeAttribute('aria-modal');
  }

  function open(show: boolean) {
    if (state.open === show) return;
    state.open = show;
    options.setSplitScene(show, {
      fullTable: state.fullTableMode,
      reversed: state.splitReversed,
      panelWidth: state.splitPanelWidth,
    });
    setDialogSemantics();
    dialog.classList.toggle('is-open', show);
    dialog.setAttribute('aria-hidden', String(!show));
    dialog.inert = !show;
    launcher.setAttribute('aria-expanded', String(show));
    launcher.classList.toggle('active', show);

    if (show) {
      options.selectModel('ten-octaves');
      render();
      options.refreshIcons();
      requestAnimationFrame(() => mount.querySelector<HTMLButtonElement>('#pt-close')?.focus());
      lastFrameTime = performance.now();
      animationFrame = requestAnimationFrame(tick);
      return;
    }

    cancelAnimationFrame(animationFrame);
    launcher.focus();
  }

  function render() {
    if (state.layout === 'wave') renderWave();
    else if (state.layout === 'matrix') renderMatrix();
    else if (state.layout === 'sections') renderCrossSections();
    else renderPlates();
    renderInspector();
    updateSummary();
    updateSceneDisplayControls();
    options.refreshIcons();
  }

  function updateSummary() {
    const count = mount.querySelector<HTMLElement>('#pt-result-count');
    const sweep = mount.querySelector<HTMLElement>('#pt-sweep-name');
    const playButton = mount.querySelector<HTMLButtonElement>('#pt-wave-play');
    const playLabel = mount.querySelector<HTMLElement>('#pt-play-label');
    if (count) count.textContent = String(ELEMENTS.filter(matchesFilter).length);
    if (sweep) sweep.textContent = `SOURCE-ORDER SWEEP: ${getWaveElement().name}`;
    if (playButton) playButton.setAttribute('aria-pressed', String(state.wavePlaying));
    if (playLabel) playLabel.textContent = state.wavePlaying ? 'WAVE ACTIVE' : 'WAVE PAUSED';
  }

  function renderWave() {
    const width = 1040;
    const center = width / 2;
    const rowHeight = 114;
    const topPad = 48;
    const totalHeight = topPad + 9 * rowHeight + 64;
    const selected = getSelectedElement();
    const mate = getMate(selected);
    const waveElement = getWaveElement();
    let terraces = '';
    let wavePath = '';
    let nodeMarkup = '';
    const nodeCoords: Record<string, { x: number; y: number }> = {};

    for (let octave = 1; octave <= 9; octave++) {
      const top = topPad + (octave - 1) * rowHeight;
      const mid = top + rowHeight / 2;
      const halfWidth = 135 + (octave - 1) * 44;
      const amplitude = Math.min(halfWidth - 26, (72 + (octave - 1) * 34) * state.waveAmp);
      const direction = octave % 2 === 1 ? -1 : 1;
      const opacity = state.octave > 0 && state.octave !== octave ? 0.22 : 1;
      const octaveElements = ELEMENTS.filter((element) => element.oct === octave);

      terraces += `
        <g opacity="${opacity}">
          <rect x="${center - halfWidth}" y="${top}" width="${halfWidth * 2}" height="${rowHeight}"
            fill="${octave % 2 === 0 ? 'rgba(255,140,26,0.035)' : 'rgba(0,229,255,0.028)'}"
            stroke="rgba(255,140,26,0.28)" stroke-width="1"/>
          <text x="${center - halfWidth + 10}" y="${top + 16}" fill="#ff8c1a"
            font-family="Share Tech Mono, monospace" font-size="10.5" letter-spacing="1.5">
            OCTAVE 0${octave} // ${escapeHTML(OCTAVE_META[octave].master)}
          </text>
          <text x="${center + halfWidth - 10}" y="${top + 16}" text-anchor="end" fill="#a68256"
            font-family="Share Tech Mono, monospace" font-size="9.5">
            LOCK: ${escapeHTML(OCTAVE_META[octave].lock)}
          </text>
          <line x1="${center - halfWidth}" y1="${mid}" x2="${center + halfWidth}" y2="${mid}"
            stroke="rgba(255,140,26,0.12)" stroke-dasharray="3 4"/>
        </g>`;

      const curvePoints = Array.from({ length: 29 }, (_, step) => {
        const fraction = step / 28;
        return {
          x: center + direction * Math.sin(fraction * Math.PI) * amplitude,
          y: top + fraction * rowHeight,
        };
      });
      wavePath += octave === 1
        ? `M ${curvePoints[0].x.toFixed(1)} ${curvePoints[0].y.toFixed(1)}`
        : ` L ${curvePoints[0].x.toFixed(1)} ${curvePoints[0].y.toFixed(1)}`;
      wavePath += curvePoints.slice(1)
        .map((point) => ` L ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
        .join('');

      octaveElements.forEach((element, index) => {
        const fraction = octaveElements.length <= 1 ? 0.5 : index / (octaveElements.length - 1);
        const xCurve = center + direction * Math.sin(fraction * Math.PI) * amplitude;
        const y = top + 14 + fraction * (rowHeight - 28);
        const isotopeSpread = octave >= 7 && element.role === 'isotope' ? ((index % 3) - 1) * 16 : 0;
        const x = xCurve + isotopeSpread;
        nodeCoords[element.id] = { x, y };

        const isSelected = selected.id === element.id;
        const isMate = mate?.id === element.id;
        const isWaveHit = waveElement.id === element.id;
        const matched = matchesFilter(element);
        const color = ROLE_COLORS[element.role] ?? '#ffe7c2';
        const radius = element.role === 'inert' ? 9.5 : element.role === 'lock' ? 9 : element.role === 'isotope' ? 5.6 : 7;
        const showLabel = isSelected || isMate || isWaveHit || element.role === 'inert'
          || element.role === 'lock' || octave <= 6 || (octave >= 7 && element.role !== 'isotope');
        const labelAnchor = x >= center ? 'start' : 'end';
        const labelOffset = x >= center ? radius + 5 : -(radius + 5);
        const accessibleName = `${element.name}, ${element.modern}, octave ${element.oct}, tone ${element.tone}, ${ROLE_LABELS[element.role]}`;

        nodeMarkup += `
          <g class="periodic-node ${isSelected ? 'is-selected' : ''} ${isMate ? 'is-mate' : ''} ${isWaveHit ? 'is-wave-hit' : ''} ${matched ? '' : 'is-dimmed'}"
            data-element-id="${escapeHTML(element.id)}" role="button" tabindex="0"
            aria-pressed="${isSelected}" aria-label="${escapeHTML(accessibleName)}">
            <title>${escapeHTML(accessibleName)}</title>
            ${(isSelected || isWaveHit) ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius + 6}" fill="none" stroke="${isSelected ? '#ffffff' : '#22ff88'}" stroke-width="1.4" stroke-dasharray="3 2"/>` : ''}
            ${isMate ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius + 5}" fill="none" stroke="#00e5ff" stroke-width="1.4"/>` : ''}
            <circle class="periodic-node-hit-area" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(13, radius + 5)}" fill="transparent"/>
            <circle class="periodic-node-ring" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius}"
              fill="${isSelected ? color : 'rgba(9,7,6,0.92)'}" stroke="${color}" stroke-width="${isSelected ? 2.4 : 1.7}"/>
            <text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" text-anchor="middle" fill="${isSelected ? '#090706' : color}"
              font-family="Share Tech Mono, monospace" font-size="${element.role === 'isotope' ? '6.5' : '7.5'}" font-weight="700">
              ${escapeHTML(element.sym.slice(0, 2))}
            </text>
            ${showLabel ? `<text x="${(x + labelOffset).toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="${labelAnchor}"
              fill="${isSelected ? '#ffffff' : isWaveHit ? '#22ff88' : '#ffe7c2'}" font-family="Share Tech Mono, monospace"
              font-size="${element.role === 'inert' || element.role === 'lock' ? '9.5' : '8.2'}"
              font-weight="${isSelected || element.role === 'lock' ? '700' : '400'}">${escapeHTML(element.name)}</text>` : ''}
          </g>`;
      });
    }

    const selectedPoint = nodeCoords[selected.id];
    const matePoint = mate ? nodeCoords[mate.id] : undefined;
    const mateConnector = selectedPoint && matePoint
      ? `<line x1="${selectedPoint.x.toFixed(1)}" y1="${selectedPoint.y.toFixed(1)}" x2="${matePoint.x.toFixed(1)}" y2="${matePoint.y.toFixed(1)}" stroke="#00e5ff" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.85"/>`
      : '';
    const wavePoint = nodeCoords[waveElement.id];
    waveNodeCoords = nodeCoords;
    const pulse = wavePoint
      ? `<g id="pt-live-pulse-group" pointer-events="none">
          <circle id="pt-live-pulse-ring" cx="${wavePoint.x.toFixed(1)}" cy="${wavePoint.y.toFixed(1)}" r="16" fill="rgba(34,255,136,0.16)" stroke="#22ff88" stroke-width="1.4"/>
          <line id="pt-live-pulse-line" x1="${center}" y1="${wavePoint.y.toFixed(1)}" x2="${wavePoint.x.toFixed(1)}" y2="${wavePoint.y.toFixed(1)}" stroke="#22ff88" stroke-width="1.1" stroke-dasharray="2 2" opacity="0.75"/>
        </g>`
      : '';

    viewport.innerHTML = `
      <div class="mx-auto max-w-[1080px]">
        <div class="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1 mono text-[9px]">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span class="text-[#22ff88]">0 INERT MASTER-TONE</span>
            <span class="text-[#ff8c1a]">+ GENERO-ACTIVE / CHARGING</span>
            <span class="text-[#ffd166]">4++ LOCK POTENTIAL</span>
            <span class="text-[#d896ff]">ISOTOPE SERIES</span>
            <span class="text-[#00e5ff]">- RADIO-ACTIVE / DISCHARGING</span>
          </div>
          <span class="text-[#a68256]">SOURCE-ORDER SWEEP: <strong id="pt-sweep-name" class="text-[#22ff88]">${escapeHTML(waveElement.name)}</strong></span>
        </div>
        <div class="nerv-panel chamfer p-2 overflow-x-auto periodic-scroll">
          <svg id="pt-wave-svg" viewBox="0 0 ${width} ${totalHeight}" class="block h-auto w-full min-w-[720px] select-none" role="group" aria-label="Source-derived nine-octave stepped-wave model with interactive records">
            <defs>
              <linearGradient id="ptWaveGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#22ff88"/><stop offset="45%" stop-color="#ff8c1a"/>
                <stop offset="75%" stop-color="#ffd166"/><stop offset="100%" stop-color="#00e5ff"/>
              </linearGradient>
              <filter id="ptGlow"><feGaussianBlur stdDeviation="2.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <text x="${center - 180}" y="24" text-anchor="middle" fill="#ff8c1a" font-family="Share Tech Mono, monospace" font-size="11" letter-spacing="2">◀ GENERO-ACTIVE // CHARGING (+)</text>
            <text x="${center}" y="24" text-anchor="middle" fill="#22ff88" font-family="Share Tech Mono, monospace" font-size="11" font-weight="700" letter-spacing="2">INERTIA LINE (0)</text>
            <text x="${center + 180}" y="24" text-anchor="middle" fill="#00e5ff" font-family="Share Tech Mono, monospace" font-size="11" letter-spacing="2">RADIO-ACTIVE // DISCHARGING (-) ▶</text>
            ${terraces}
            <line x1="${center}" y1="34" x2="${center}" y2="${totalHeight - 22}" stroke="#22ff88" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.65"/>
            <path d="${wavePath}" fill="none" stroke="url(#ptWaveGrad)" stroke-width="4.5" opacity="0.22" filter="url(#ptGlow)"/>
            <path d="${wavePath}" fill="none" stroke="url(#ptWaveGrad)" stroke-width="2" opacity="0.9"/>
            ${mateConnector}
            ${pulse}
            ${nodeMarkup}
            <text x="${center}" y="${totalHeight - 6}" text-anchor="middle" fill="#a68256" font-family="Share Tech Mono, monospace" font-size="10" letter-spacing="1.4">
              THE END AND THE BEGINNING · 9 INERT GASES · 63 ELEMENTS · 49 ISOTOPES = 121 TOTAL (PRINTED SOURCE SUMMARY)
            </text>
          </svg>
        </div>
      </div>`;
  }

  function renderMatrix() {
    const selected = getSelectedElement();
    const mate = getMate(selected);
    const waveElement = getWaveElement();
    const columns = TONE_ORDER.map((tone) => `
      <div class="periodic-surface min-w-[76px] px-2 py-1.5 text-center mono text-[9px] text-[#ff8c1a]">${escapeHTML(tone)}</div>`).join('');
    const rows = Array.from({ length: 9 }, (_, index) => {
      const octave = index + 1;
      if (state.octave > 0 && state.octave !== octave) return '';
      const cells = TONE_ORDER.map((tone) => {
        const records = ELEMENTS.filter((element) => element.oct === octave && element.tone === tone);
        const recordButtons = records.map((element) => {
          const matched = matchesFilter(element);
          const isSelected = selected.id === element.id;
          const accessibleName = `${element.name}, ${element.modern}, octave ${element.oct}, ${ROLE_LABELS[element.role]}`;
          return `<button type="button" data-element-id="${escapeHTML(element.id)}" aria-label="${escapeHTML(accessibleName)}" aria-pressed="${isSelected}" class="periodic-cell w-full rounded-sm px-1.5 py-1 text-left ${isSelected ? 'is-selected' : ''} ${mate?.id === element.id ? 'is-mate' : ''} ${waveElement.id === element.id ? 'is-wave-hit' : ''} ${matched ? '' : 'is-dimmed'}">
            <span class="flex items-center justify-between gap-1 mono text-[9px]" style="color:${ROLE_COLORS[element.role]}">${escapeHTML(element.sym)}${element.russell ? '<span aria-label="Russell-charted">*</span>' : ''}</span>
            <span class="block truncate mono text-[8px] text-[#ffe7c2]">${escapeHTML(element.name)}</span>
          </button>`;
        }).join('');
        return `<div class="flex min-h-16 min-w-[76px] flex-col gap-1 overflow-y-auto border border-[#ff8c1a]/15 bg-black/40 p-1 periodic-scroll">${recordButtons || '<span class="self-center text-white/20">—</span>'}</div>`;
      }).join('');
      return `<div class="mb-2 grid gap-1" style="grid-template-columns:92px repeat(10,minmax(76px,1fr))">
        <div class="periodic-surface flex min-w-[92px] flex-col justify-center px-2 py-1"><strong class="mono text-[10px] text-[#ff8c1a]">OCT 0${octave}</strong><span class="truncate mono text-[8px] text-[#a68256]">${escapeHTML(OCTAVE_META[octave].master)}</span></div>${cells}</div>`;
    }).join('');

    viewport.innerHTML = `
      <div class="min-w-[930px]">
        <div class="mb-1 grid gap-1" style="grid-template-columns:92px repeat(10,minmax(76px,1fr))">
          <div class="periodic-surface px-2 py-1.5 mono text-[9px] text-[#ff8c1a]">OCTAVE</div>${columns}
        </div>
        ${rows || '<p class="py-8 text-center mono text-sm text-[#a68256]">No records match these filters.</p>'}
      </div>`;
  }

  function applyCrossSection() {
    options.setCrossSection({
      view: state.sectionView,
      axis: state.sectionAxis,
      depth: state.sectionDepth,
      octave: getSelectedElement().oct,
      enabled: state.sectionEnabled,
    });
  }

  function renderCrossSections() {
    const selected = getSelectedElement();
    const referencePlate = PERIODIC_ARCHIVAL_PLATES.find((plate) => plate.id === state.referencePlateId)
      ?? PERIODIC_ARCHIVAL_PLATES[0];
    viewport.innerHTML = `
      <div class="mx-auto max-w-[900px] space-y-3">
        <header class="periodic-surface flex flex-wrap items-start justify-between gap-2 p-3">
          <div>
            <div class="mono text-[9px] tracking-[0.14em] text-[#ff9b42]">TEN-OCTAVE MODEL // LIVE CROSS-SECTIONS</div>
            <h3 class="condensed mt-1 text-[20px] font-bold uppercase text-[#f2dfc5]">Cross-section and source studio</h3>
            <p class="mt-1 max-w-[58ch] text-[11px] leading-relaxed text-[#b99570]">
              Projection, axis, and depth controls drive the same live ten-octave model shown beside this panel in split mode.
              Choose a supplied chart below to compare its unchanged geometry with the active model record and octave.
            </p>
          </div>
          <span class="mono text-[9px] text-[#00e5ff]">SELECTED OCTAVE: 0${selected.oct}</span>
        </header>

        <section class="periodic-surface space-y-2 p-3" aria-label="3D camera projections">
          <h4 class="mono text-[9px] tracking-widest text-[#ff9b42]">PROJECTION / CAMERA</h4>
          <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            ${SECTION_VIEWS.map(({ id, label }) => `
              <button type="button" data-section-view="${id}" aria-pressed="${state.sectionView === id}"
                class="periodic-chip min-h-9 rounded-sm px-2 py-1 text-left mono text-[9px] uppercase">
                ${escapeHTML(label)}
              </button>`).join('')}
          </div>
        </section>

        <section class="periodic-surface space-y-2 p-3" aria-label="Cross-section clipping plane">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="mono text-[9px] tracking-widest text-[#ff9b42]">CLIPPING PLANE // NORMAL AXIS</h4>
            <div class="flex flex-wrap gap-1" role="group" aria-label="Select cross-section plane axis">
              ${SECTION_AXES.map((axis) => `
                <button type="button" data-section-axis="${axis}" aria-pressed="${state.sectionAxis === axis}"
                  class="periodic-chip h-9 min-w-12 rounded-sm px-3 mono text-[10px] uppercase">
                  ${axis}-AXIS
                </button>`).join('')}
              <button id="pt-section-plane-toggle" type="button" aria-pressed="${state.sectionEnabled}"
                class="periodic-chip h-9 rounded-sm px-3 mono text-[9px] uppercase">
                PLANE ${state.sectionEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
          <label for="pt-section-depth" class="grid grid-cols-[auto_minmax(0,1fr)_4.5rem] items-center gap-3">
            <span class="mono text-[9px] text-[#b99570]">PLANE DEPTH</span>
            <input id="pt-section-depth" type="range" min="-100" max="100" step="1" value="${state.sectionDepth}"
              class="w-full accent-[#00e5ff]" aria-describedby="pt-section-depth-help" />
            <output id="pt-section-depth-value" for="pt-section-depth" class="text-right mono text-[10px] text-[#00e5ff]">${state.sectionDepth}%</output>
          </label>
          <p id="pt-section-depth-help" class="mono text-[8px] leading-relaxed text-[#8e765c]">
            Depth matches the main scene clipping control: −100% through +100%.
          </p>
        </section>

        <div class="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div class="periodic-surface p-3">
            <div class="mono text-[9px] text-[#ff9b42]">LIVE LINK // ${escapeHTML(selected.name)}</div>
            <p class="mt-1 text-[11px] leading-relaxed text-[#c9a77c]">
              Choosing a record in the stepped-wave chart or tone matrix selects its octave in the 3D scene.
              This view applies the chosen camera projection and cross-section plane to the same ten-octave model.
            </p>
          </div>
          <button id="pt-section-open-full" type="button" class="pt-btn-prominent min-h-11 rounded-sm px-3 mono text-[9px] font-bold uppercase">
            Close table & inspect 3D
          </button>
        </div>

        ${referencePlate ? `
          <figure class="periodic-surface overflow-hidden p-2">
            <figcaption class="mb-2 flex flex-wrap items-center justify-between gap-2 mono text-[8px] text-[#b99570]">
              <label class="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                <span class="text-[#ff9b42]">SOURCE COMPARISON</span>
                <select id="pt-section-reference" aria-label="Choose a historical reference chart"
                  class="min-h-9 min-w-[220px] flex-1 rounded-sm border border-[#d58546]/35 bg-black/90 px-2 mono text-[9px] text-[#f2dfc5]">
                  ${PERIODIC_ARCHIVAL_PLATES.map((plate) => `
                    <option value="${escapeHTML(plate.id)}" ${plate.id === referencePlate.id ? 'selected' : ''}>
                      ${escapeHTML(plate.num)} // ${escapeHTML(plate.title)}
                    </option>`).join('')}
                </select>
              </label>
              <button type="button" data-open-plate="${escapeHTML(referencePlate.id)}" class="periodic-chip min-h-9 rounded-sm px-2.5 py-1 uppercase">Open full scan</button>
            </figcaption>
            <div class="grid gap-3 xl:grid-cols-[minmax(0,1.35fr)_minmax(220px,0.65fr)]">
              <img src="${escapeHTML(referencePlate.src)}" alt="${escapeHTML(referencePlate.title)} — original supplied reference, shown without geometry edits"
                loading="eager" decoding="async" class="block max-h-[560px] w-full rounded-sm bg-black/70 object-contain object-center" />
              <div class="flex flex-col gap-2 rounded-sm border border-[#d58546]/20 bg-black/60 p-3">
                <div class="mono text-[9px] tracking-widest text-[#ff9b42]">${escapeHTML(referencePlate.num)} // ${escapeHTML(referencePlate.year)}</div>
                <h4 class="condensed text-[17px] font-bold uppercase text-[#f2dfc5]">${escapeHTML(referencePlate.title)}</h4>
                <p class="mono text-[9px] text-[#00e5ff]">${escapeHTML(referencePlate.subtitle)}</p>
                <p class="text-[11px] leading-relaxed text-[#c9a77c]">${escapeHTML(referencePlate.desc)}</p>
                <div class="mt-auto border-t border-[#d58546]/20 pt-2 mono text-[8px] leading-relaxed text-[#8e765c]">
                  SOURCE SCAN IS PRESERVED AS SUPPLIED. INTERACTIVE RECORDS AND PLANES USE THE DOCUMENTED APP DATA; THEY DO NOT REDRAW OR ALTER THIS PLATE.
                </div>
              </div>
            </div>
          </figure>` : ''}
      </div>`;

    viewport.querySelectorAll<HTMLButtonElement>('[data-section-view]').forEach((button) => {
      button.addEventListener('click', () => {
        const view = button.dataset.sectionView as SectionView;
        if (!SECTION_VIEWS.some((entry) => entry.id === view)) return;
        state.sectionView = view;
        if (view === 'slice') state.sectionEnabled = true;
        applyCrossSection();
        viewport.querySelectorAll<HTMLButtonElement>('[data-section-view]').forEach((entry) => {
          entry.setAttribute('aria-pressed', String(entry === button));
        });
        const planeToggle = viewport.querySelector<HTMLButtonElement>('#pt-section-plane-toggle');
        if (planeToggle) {
          planeToggle.setAttribute('aria-pressed', String(state.sectionEnabled));
          planeToggle.textContent = `PLANE ${state.sectionEnabled ? 'ON' : 'OFF'}`;
        }
      });
    });
    viewport.querySelectorAll<HTMLButtonElement>('[data-section-axis]').forEach((button) => {
      button.addEventListener('click', () => {
        const axis = button.dataset.sectionAxis as SectionAxis;
        if (!SECTION_AXES.includes(axis)) return;
        state.sectionAxis = axis;
        applyCrossSection();
        viewport.querySelectorAll<HTMLButtonElement>('[data-section-axis]').forEach((entry) => {
          entry.setAttribute('aria-pressed', String(entry === button));
        });
      });
    });
    viewport.querySelector<HTMLInputElement>('#pt-section-depth')?.addEventListener('input', (event) => {
      state.sectionDepth = Number((event.currentTarget as HTMLInputElement).value);
      applyCrossSection();
      const output = viewport.querySelector<HTMLOutputElement>('#pt-section-depth-value');
      if (output) output.value = `${state.sectionDepth}%`;
    });
    viewport.querySelector<HTMLSelectElement>('#pt-section-reference')?.addEventListener('change', (event) => {
      const plate = PERIODIC_ARCHIVAL_PLATES.find((entry) => entry.id === (event.currentTarget as HTMLSelectElement).value);
      if (!plate) return;
      state.referencePlateId = plate.id;
      if (SECTION_VIEWS.some((view) => view.id === plate.view)) state.sectionView = plate.view as SectionView;
      state.sectionEnabled = true;
      applyCrossSection();
      render();
    });
    viewport.querySelector<HTMLButtonElement>('#pt-section-plane-toggle')?.addEventListener('click', (event) => {
      state.sectionEnabled = !state.sectionEnabled;
      applyCrossSection();
      const button = event.currentTarget as HTMLButtonElement;
      button.setAttribute('aria-pressed', String(state.sectionEnabled));
      button.textContent = `PLANE ${state.sectionEnabled ? 'ON' : 'OFF'}`;
    });
    viewport.querySelector<HTMLButtonElement>('#pt-section-open-full')?.addEventListener('click', () => open(false));
  }

  function renderPlates() {
    viewport.innerHTML = `
      <div class="mx-auto mb-3 max-w-[1400px] rounded-sm border border-[#d58546]/25 bg-black/70 p-3 mono text-[9px] leading-relaxed text-[#b99570]">
        SOURCE SCANS ARE DISPLAYED UNCHANGED. SELECT <strong class="text-[#22ff88]">COMPARE LIVE</strong> TO OPEN THE CROSS-SECTION STUDIO WITH THAT CHART, ITS CAMERA PRESET, AND THE CURRENT ELEMENT OCTAVE.
        Historical labels are presented as source material, not modern scientific consensus.
      </div>
      <div class="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 xl:grid-cols-2">
        ${PERIODIC_ARCHIVAL_PLATES.map((plate) => `
          <article class="periodic-surface flex flex-col gap-2.5 p-3">
            <div class="flex items-start justify-between gap-2">
              <div><span class="mono text-[9px] tracking-widest text-[#ff8c1a]">${escapeHTML(plate.num)} // ${escapeHTML(plate.year)}</span>
                <h3 class="condensed text-[18px] font-bold uppercase text-[#ffe7c2]">${escapeHTML(plate.title)}</h3>
                <p class="mono text-[9px] text-[#a68256]">${escapeHTML(plate.subtitle)}</p>
              </div>
              <div class="flex shrink-0 flex-col gap-1.5">
                <button type="button" data-explore-plate="${escapeHTML(plate.id)}" class="pt-btn-prominent min-h-9 rounded-sm px-2.5 py-1 mono text-[8px] font-bold uppercase">COMPARE LIVE</button>
                <button type="button" data-open-plate="${escapeHTML(plate.id)}" class="tac-btn chamfer-sm min-h-9 px-2.5 py-1 mono text-[8px] uppercase">FULL SCAN</button>
              </div>
            </div>
            <button type="button" data-open-plate="${escapeHTML(plate.id)}" aria-label="Open ${escapeHTML(plate.title)} in the archival lightbox" class="block cursor-zoom-in overflow-hidden border border-[#ff8c1a]/30 bg-black/80 p-1.5">
              <img src="${escapeHTML(plate.src)}" alt="${escapeHTML(plate.title)}" loading="lazy" decoding="async" class="mx-auto h-auto max-h-[540px] w-full object-contain" />
            </button>
            <p class="text-[12px] leading-relaxed text-[#c9a77c]">${escapeHTML(plate.desc)}</p>
          </article>`).join('')}
      </div>`;

    viewport.querySelectorAll<HTMLButtonElement>('[data-explore-plate]').forEach((button) => {
      button.addEventListener('click', () => {
        const plate = PERIODIC_ARCHIVAL_PLATES.find((entry) => entry.id === button.dataset.explorePlate);
        if (!plate) return;
        state.referencePlateId = plate.id;
        if (SECTION_VIEWS.some((view) => view.id === plate.view)) state.sectionView = plate.view as SectionView;
        state.sectionEnabled = true;
        state.fullTableMode = false;
        state.layout = 'sections';
        options.selectModel('ten-octaves');
        options.selectOctave(getSelectedElement().oct);
        options.setSplitScene(state.open, {
          fullTable: state.fullTableMode,
          reversed: state.splitReversed,
          panelWidth: state.splitPanelWidth,
        });
        updateLayoutButtons();
        applyCrossSection();
        render();
      });
    });
  }

  function renderInspector() {
    const element = getSelectedElement();
    const mate = getMate(element);
    const meta = OCTAVE_META[element.oct];
    const color = ROLE_COLORS[element.role];
    inspector.innerHTML = `
      <div class="flex items-start justify-between gap-2 border-b border-[#ff8c1a]/30 pb-2.5">
        <div class="min-w-0">
          <div class="mono text-[9px] tracking-widest" style="color:${color}">OCTAVE 0${element.oct} // TONE ${escapeHTML(element.tone)}</div>
          <h3 class="condensed mt-0.5 text-[25px] font-bold uppercase leading-tight text-[#ffe7c2]">${escapeHTML(element.name)}</h3>
          <p class="mono text-[10px] text-[#a68256]">${escapeHTML(element.modern)}</p>
        </div>
        <div class="flex h-14 w-14 shrink-0 flex-col items-center justify-center border-2" style="border-color:${color};background:${color}18">
          <span class="condensed text-[22px] font-bold leading-none" style="color:${color}">${escapeHTML(element.sym)}</span>
          <span class="mono text-[8px] text-[#ffe7c2]">${escapeHTML(element.tone)}</span>
        </div>
      </div>

      <div class="periodic-surface rounded-sm p-2.5">
        <div class="mb-1.5 flex justify-between mono text-[9px] text-[#a68256]"><span>OCTAVE 0${element.oct} WAVE LOCK</span><span style="color:${color}">${escapeHTML(ROLE_LABELS[element.role])}</span></div>
          <canvas id="pt-element-wave" width="320" height="86" class="block h-[86px] w-full border border-[#ff8c1a]/25 bg-black/75" aria-label="Illustrative synthesized waveform for ${escapeHTML(element.name)}"></canvas>
          <p class="mt-1 mono text-[8px] leading-relaxed text-[#8e765c]">VISUAL / AUDIO ILLUSTRATION ONLY · NOT A MEASURED PHYSICAL RESONANCE</p>
      </div>

      <div class="periodic-surface rounded-sm p-2 mono text-[9px] leading-relaxed text-[#a68256]">
        TONE LABEL AND ROLE ARE TRANSCRIBED FROM THE SUPPLIED RUSSELL MODEL. NO POLARITY PERCENTAGES OR MODERN CHEMISTRY VALUES ARE INFERRED.
      </div>

      <div class="grid grid-cols-2 gap-2 mono text-[9px]">
        <div class="periodic-surface rounded-sm p-2"><div class="text-[8px] text-[#a68256]">MODEL MASTER-TONE</div><div class="mt-0.5 truncate font-bold text-[#22ff88]">${escapeHTML(meta.master)}</div></div>
        <div class="periodic-surface rounded-sm p-2"><div class="text-[8px] text-[#a68256]">MODEL LOCK TONE</div><div class="mt-0.5 truncate font-bold text-[#ffd166]">${escapeHTML(meta.lock)}</div></div>
      </div>

      <div class="periodic-surface space-y-1.5 rounded-sm p-2.5">
        <div class="mono text-[9px] uppercase tracking-wider text-[#ff8c1a]">HISTORICAL NOTE</div>
        <p class="text-[11px] leading-relaxed text-[#ffe7c2]/90">${escapeHTML(element.note)}</p>
        <p class="border-t border-[#ff8c1a]/15 pt-1.5 text-[10px] leading-relaxed text-[#a68256]">${escapeHTML(meta.note)}</p>
      </div>

      <div class="mt-auto flex flex-col gap-2 pt-1">
        ${mate ? `<button type="button" data-element-id="${escapeHTML(mate.id)}" class="tac-btn chamfer-sm py-2 text-center mono text-[9px] uppercase text-[#00e5ff] hover:text-white">CONJUGATE RECORD: ${escapeHTML(mate.name)} (${escapeHTML(mate.tone)})</button>` : ''}
        <button id="pt-play-tone" type="button" class="tac-btn chamfer-sm flex items-center justify-center gap-2 py-2 mono text-[9px] uppercase text-[#22ff88]" title="Illustrative synthesized tone; not a measured element sound"><i data-lucide="music" class="h-3.5 w-3.5"></i><span>PLAY MODEL TONE</span></button>
        <button id="pt-lock-octave" type="button" class="pt-btn-prominent chamfer-sm flex items-center justify-center gap-2 px-3 py-2 mono text-[9px] font-bold uppercase"><i data-lucide="crosshair" class="h-3.5 w-3.5"></i><span>OPEN OCTAVE 0${element.oct} IN THE 3D SPIRAL</span></button>
      </div>`;
    drawOscilloscope(0);
  }

  function drawOscilloscope(time: number) {
    const canvas = inspector.querySelector<HTMLCanvasElement>('#pt-element-wave');
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const element = getSelectedElement();
    const mate = getMate(element);
    const color = ROLE_COLORS[element.role];
    const { width, height } = canvas;
    const amplitude = height * 0.34 * Math.min(1.2, state.waveAmp);
    const frequency = 1 + (element.oct - 1) * 0.14;

    context.clearRect(0, 0, width, height);
    context.strokeStyle = 'rgba(255,140,26,0.14)';
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(0, height / 2);
    context.lineTo(width, height / 2);
    for (let index = 1; index < 8; index++) {
      context.moveTo((width / 8) * index, 0);
      context.lineTo((width / 8) * index, height);
    }
    context.stroke();

    for (const [stroke, lineWidth, phase] of [[color, 2, 0], ['rgba(255,140,26,0.5)', 1, time * 3 * frequency]] as const) {
      context.strokeStyle = stroke;
      context.lineWidth = lineWidth;
      context.beginPath();
      for (let x = 0; x <= width; x += 2) {
        const position = x / width;
        const wobble = lineWidth === 1 ? 0.85 + 0.15 * Math.sin(phase + position * 6) : 1;
        const y = height / 2 - Math.sin(position * Math.PI * 2) * amplitude * wobble;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    }

    const selectedX = tonePhase(element.tone) * width;
    const selectedY = height / 2 - Math.sin(tonePhase(element.tone) * Math.PI * 2) * amplitude;
    context.fillStyle = color;
    context.beginPath();
    context.arc(selectedX, selectedY, 4, 0, Math.PI * 2);
    context.fill();
    if (mate) {
      const mateX = tonePhase(mate.tone) * width;
      const mateY = height / 2 - Math.sin(tonePhase(mate.tone) * Math.PI * 2) * amplitude;
      context.strokeStyle = '#00e5ff';
      context.setLineDash([3, 3]);
      context.beginPath();
      context.moveTo(selectedX, selectedY);
      context.lineTo(mateX, mateY);
      context.stroke();
      context.setLineDash([]);
    }
  }

  function syncChimeButton() {
    const button = mount.querySelector<HTMLButtonElement>('#pt-chime-toggle');
    if (!button) return;
    button.setAttribute('aria-pressed', String(state.chimeEnabled));
    button.setAttribute('aria-label', state.chimeEnabled
      ? 'Sound on, source-order sweep tones enabled'
      : 'Sound off, source-order sweep tones muted');
    button.classList.toggle('active', state.chimeEnabled);
    const icon = button.querySelector<HTMLElement>('[data-lucide]');
    const label = button.querySelector<HTMLElement>('span');
    if (icon) icon.dataset.lucide = state.chimeEnabled ? 'volume-2' : 'volume-x';
    if (label) label.textContent = state.chimeEnabled ? 'SOUND ON' : 'SOUND OFF';
    options.refreshIcons();
  }

  function setChimeEnabled(enabled: boolean) {
    state.chimeEnabled = enabled;
    syncChimeButton();
  }

  function prepareChimeAudio(): AudioContext | null {
    try {
      if (!options.initAudio()) {
        options.showToast('AUDIO IS NOT AVAILABLE IN THIS BROWSER');
        return null;
      }
      const context = options.getAudioContext();
      if (!context) {
        options.showToast('HARMONIC AUDIO COULD NOT START');
        return null;
      }
      if (context.state !== 'running') {
        void context.resume().catch(() => {
          setChimeEnabled(false);
          options.showToast('BROWSER BLOCKED HARMONIC AUDIO');
        });
      }
      return context;
    } catch {
      options.showToast('HARMONIC AUDIO COULD NOT START');
      return null;
    }
  }

  function playElementChime(element: PeriodicElement, duration = 0.42, preparedContext?: AudioContext) {
    try {
      const context = preparedContext ?? prepareChimeAudio();
      if (!context) {
        setChimeEnabled(false);
        return;
      }
      const ratios: Record<string, number> = {
        '0': 1, '+1': 1.125, '+2': 1.25, '+3': 1.333, '+iso': 1.414,
        '4++': 1.5, '-iso': 1.587, '-3': 1.667, '-2': 1.778, '-1': 1.875,
      };
      const baseFrequency = Math.min(6000, 65.41 * Math.pow(1.22, element.oct - 1) * (ratios[element.tone] ?? 1.25));
      const now = context.currentTime;
      const noteDuration = Math.max(0.05, duration);
      const attackDuration = Math.min(0.025, noteDuration * 0.18);
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + attackDuration);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + noteDuration);
      gain.connect(context.destination);
      for (const [frequency, wave] of [[baseFrequency, 'sine'], [baseFrequency * 1.5, 'triangle']] as const) {
        const oscillator = context.createOscillator();
        oscillator.type = wave;
        oscillator.frequency.setValueAtTime(frequency, now);
        oscillator.connect(gain);
        oscillator.start(now);
        oscillator.stop(now + noteDuration + 0.02);
      }
      window.setTimeout(() => gain.disconnect(), (noteDuration + 0.15) * 1000);
    } catch {
      options.showToast('HARMONIC AUDIO COULD NOT START');
    }
  }

  function updateWaveHighlights(playSweepTone = true) {
    const current = getWaveElement();
    const point = waveNodeCoords[current.id];
    const ring = viewport.querySelector<SVGCircleElement>('#pt-live-pulse-ring');
    const pulseLine = viewport.querySelector<SVGLineElement>('#pt-live-pulse-line');
    if (point && ring && pulseLine) {
      ring.setAttribute('cx', point.x.toFixed(1));
      ring.setAttribute('cy', point.y.toFixed(1));
      pulseLine.setAttribute('x1', String(waveCenterX));
      pulseLine.setAttribute('y1', point.y.toFixed(1));
      pulseLine.setAttribute('x2', point.x.toFixed(1));
      pulseLine.setAttribute('y2', point.y.toFixed(1));
    }
    const previous = state.lastHitId;
    if (previous === current.id) return;
    if (previous) {
      viewport.querySelectorAll<HTMLElement | SVGGElement>('[data-element-id]').forEach((node) => {
        if (node.dataset.elementId === previous) node.classList.remove('is-wave-hit');
      });
    }
    viewport.querySelectorAll<HTMLElement | SVGGElement>('[data-element-id]').forEach((node) => {
      if (node.dataset.elementId === current.id) node.classList.add('is-wave-hit');
    });
    state.lastHitId = current.id;
    const name = mount.querySelector<HTMLElement>('#pt-sweep-name');
    if (name) name.textContent = `SOURCE-ORDER SWEEP: ${current.name}`;
    if (playSweepTone && state.chimeEnabled) {
      playElementChime(current, getSweepToneDuration());
    }
  }

  function tick(now: number) {
    if (!state.open) return;
    const delta = Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
    lastFrameTime = now;
    if (state.wavePlaying) {
      state.wavePhase = (state.wavePhase + delta * 4.2 * state.waveSpeed) % 100;
      phaseInput.value = state.wavePhase.toFixed(1);
      phaseReadout.value = `${state.wavePhase.toFixed(1)}%`;
      updateWaveHighlights();
    }
    drawOscilloscope(now / 1000);
    animationFrame = requestAnimationFrame(tick);
  }

  function updateLayoutButtons() {
    mount.querySelectorAll<HTMLButtonElement>('[data-layout]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.layout === state.layout));
    });
  }

  function updateSceneDisplayControls() {
    const fullTableButton = mount.querySelector<HTMLButtonElement>('#pt-full-table');
    if (fullTableButton) {
      fullTableButton.setAttribute('aria-pressed', String(state.fullTableMode));
      fullTableButton.classList.toggle('active', state.fullTableMode);
      fullTableButton.textContent = state.fullTableMode ? 'SPLIT WITH 3D' : 'FULL TABLE';
      fullTableButton.title = state.fullTableMode
        ? 'Restore the adjustable 3D and periodic-table split'
        : 'Use the full screen for the periodic table';
    }
    const swapButton = mount.querySelector<HTMLButtonElement>('#pt-swap-sides');
    if (swapButton) {
      swapButton.setAttribute('aria-pressed', String(state.splitReversed));
      swapButton.classList.toggle('active', state.splitReversed);
      swapButton.textContent = state.splitReversed ? 'TABLE LEFT' : 'SWAP SIDES';
      swapButton.title = state.splitReversed
        ? 'Move the periodic table back to the right side'
        : 'Move the periodic table to the left side';
    }
    const splitter = mount.querySelector<HTMLButtonElement>('#pt-splitter');
    if (splitter) {
      const minimum = 360;
      const maximum = Math.max(minimum, window.innerWidth - 320);
      const width = state.splitPanelWidth || window.innerWidth * 0.52;
      const percent = Math.round((width / window.innerWidth) * 100);
      splitter.setAttribute('aria-valuemin', String(Math.round((minimum / window.innerWidth) * 100)));
      splitter.setAttribute('aria-valuemax', String(Math.round((maximum / window.innerWidth) * 100)));
      splitter.setAttribute('aria-valuenow', String(percent));
      splitter.setAttribute('aria-valuetext', `${percent}% periodic table, ${100 - percent}% 3D scene`);
      splitter.tabIndex = state.fullTableMode ? -1 : 0;
    }
  }

  function applySceneDisplayLayout() {
    options.setSplitScene(state.open, {
      fullTable: state.fullTableMode,
      reversed: state.splitReversed,
      panelWidth: state.splitPanelWidth,
    });
    updateSceneDisplayControls();
  }

  function setSplitPanelWidth(width: number) {
    const minimum = 360;
    const maximum = Math.max(minimum, window.innerWidth - 320);
    state.splitPanelWidth = Math.round(Math.min(maximum, Math.max(minimum, width)));
    applySceneDisplayLayout();
  }

  function panelWidthAt(clientX: number) {
    return state.splitReversed ? clientX : window.innerWidth - clientX;
  }

  let splitterPointerId: number | null = null;
  let resizeFrame = 0;
  let pendingPanelWidth = 0;
  const splitter = mount.querySelector<HTMLButtonElement>('#pt-splitter');
  splitter?.addEventListener('pointerdown', (event) => {
    if (state.fullTableMode || window.innerWidth < 1024) return;
    event.preventDefault();
    splitterPointerId = event.pointerId;
    splitter.setPointerCapture(event.pointerId);
    document.body.classList.add('pt-is-resizing');
    setSplitPanelWidth(panelWidthAt(event.clientX));
  });
  splitter?.addEventListener('pointermove', (event) => {
    if (event.pointerId !== splitterPointerId) return;
    const rawWidth = panelWidthAt(event.clientX);
    const maximum = Math.max(360, window.innerWidth - 320);
    pendingPanelWidth = Math.min(maximum, Math.max(360, rawWidth));
    if (resizeFrame) return;
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      setSplitPanelWidth(pendingPanelWidth);
    });
  });
  const finishSplitterDrag = (event: PointerEvent) => {
    if (event.pointerId !== splitterPointerId) return;
    splitterPointerId = null;
    document.body.classList.remove('pt-is-resizing');
    if (splitter?.hasPointerCapture(event.pointerId)) splitter.releasePointerCapture(event.pointerId);
  };
  splitter?.addEventListener('pointerup', finishSplitterDrag);
  splitter?.addEventListener('pointercancel', finishSplitterDrag);
  splitter?.addEventListener('lostpointercapture', finishSplitterDrag);
  splitter?.addEventListener('keydown', (event) => {
    const minimum = 360;
    const maximum = Math.max(minimum, window.innerWidth - 320);
    const current = state.splitPanelWidth || window.innerWidth * 0.52;
    const step = event.shiftKey ? 80 : 24;
    let next: number | null = null;
    if (event.key === 'Home') next = minimum;
    else if (event.key === 'End') next = maximum;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      next = current + direction * step * (state.splitReversed ? 1 : -1);
    }
    if (next === null) return;
    event.preventDefault();
    setSplitPanelWidth(next);
  });

  mount.querySelector<HTMLButtonElement>('#pt-full-table')?.addEventListener('click', () => {
    state.fullTableMode = !state.fullTableMode;
    applySceneDisplayLayout();
  });
  mount.querySelector<HTMLButtonElement>('#pt-swap-sides')?.addEventListener('click', () => {
    state.splitReversed = !state.splitReversed;
    applySceneDisplayLayout();
  });

  launcher.addEventListener('click', () => open(!state.open));
  mount.querySelector<HTMLButtonElement>('#pt-close')?.addEventListener('click', () => open(false));
  mount.querySelectorAll<HTMLButtonElement>('[data-layout]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.layout !== 'wave' && button.dataset.layout !== 'matrix'
        && button.dataset.layout !== 'sections' && button.dataset.layout !== 'plates') return;
      state.layout = button.dataset.layout;
      updateLayoutButtons();
      if (state.layout === 'sections') {
        state.sectionEnabled = true;
        applyCrossSection();
      }
      render();
    });
  });
  mount.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter as FilterKey;
      if (!['all', 'inert', 'genero', 'lock', 'isotope', 'radio', 'russell'].includes(filter)) return;
      state.filter = filter;
      mount.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((chip) => chip.setAttribute('aria-pressed', String(chip === button)));
      render();
    });
  });

  mount.querySelector<HTMLSelectElement>('#pt-octave-filter')?.addEventListener('change', (event) => {
    const value = Number((event.currentTarget as HTMLSelectElement).value);
    state.octave = Number.isInteger(value) && value >= 0 && value <= 9 ? value : 0;
    render();
  });
  searchInput.addEventListener('input', () => {
    state.search = searchInput.value.slice(0, 80);
    render();
  });
  mount.querySelector<HTMLButtonElement>('#pt-wave-play')?.addEventListener('click', (event) => {
    const nextPlaying = !state.wavePlaying;
    const audioContext = nextPlaying && state.chimeEnabled ? prepareChimeAudio() : null;
    if (nextPlaying && state.chimeEnabled && !audioContext) setChimeEnabled(false);
    state.wavePlaying = nextPlaying;
    (event.currentTarget as HTMLButtonElement).setAttribute('aria-pressed', String(state.wavePlaying));
    const icon = mount.querySelector<HTMLElement>('#pt-play-icon');
    const label = mount.querySelector<HTMLElement>('#pt-play-label');
    if (icon) icon.dataset.lucide = state.wavePlaying ? 'pause' : 'play';
    if (label) label.textContent = state.wavePlaying ? 'WAVE ACTIVE' : 'WAVE PAUSED';
    if (state.wavePlaying && state.chimeEnabled && audioContext) {
      updateWaveHighlights(false);
      playElementChime(getWaveElement(), getSweepToneDuration(), audioContext);
    }
    options.refreshIcons();
  });
  phaseInput.addEventListener('input', () => {
    state.wavePhase = Number(phaseInput.value);
    state.wavePlaying = false;
    const button = mount.querySelector<HTMLButtonElement>('#pt-wave-play');
    if (button) button.setAttribute('aria-pressed', 'false');
    const icon = mount.querySelector<HTMLElement>('#pt-play-icon');
    const label = mount.querySelector<HTMLElement>('#pt-play-label');
    if (icon) icon.dataset.lucide = 'play';
    if (label) label.textContent = 'WAVE PAUSED';
    phaseReadout.value = `${state.wavePhase.toFixed(1)}%`;
    const current = getWaveElement();
    selectElement(current.id, false, false);
  });
  mount.querySelector<HTMLInputElement>('#pt-wave-amp')?.addEventListener('input', (event) => {
    state.waveAmp = Number((event.currentTarget as HTMLInputElement).value);
    const output = mount.querySelector<HTMLOutputElement>('#pt-amp-readout');
    if (output) output.value = `${state.waveAmp.toFixed(2)}x`;
    render();
  });
  mount.querySelector<HTMLInputElement>('#pt-wave-speed')?.addEventListener('input', (event) => {
    state.waveSpeed = Number((event.currentTarget as HTMLInputElement).value);
    const output = mount.querySelector<HTMLOutputElement>('#pt-speed-readout');
    if (output) output.value = `${state.waveSpeed.toFixed(1)}x`;
  });
  function addDoubleActivationReset(input: HTMLInputElement, defaultValue: number, label: string) {
    let lastTouchTap = 0;
    const reset = () => {
      input.value = String(defaultValue);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      options.showToast(`${label} RESET TO DEFAULT`);
    };
    input.addEventListener('dblclick', (event) => {
      event.preventDefault();
      reset();
    });
    input.addEventListener('pointerup', (event) => {
      if (event.pointerType !== 'touch') return;
      const now = performance.now();
      if (now - lastTouchTap < 350) {
        lastTouchTap = 0;
        reset();
      } else {
        lastTouchTap = now;
      }
    });
  }
  addDoubleActivationReset(phaseInput, PLAYBACK_DEFAULTS.phase, 'PHASE');
  addDoubleActivationReset(mount.querySelector<HTMLInputElement>('#pt-wave-amp')!, PLAYBACK_DEFAULTS.amplitude, 'AMPLITUDE');
  addDoubleActivationReset(mount.querySelector<HTMLInputElement>('#pt-wave-speed')!, PLAYBACK_DEFAULTS.speed, 'SPEED');
  mount.querySelector<HTMLButtonElement>('#pt-chime-toggle')?.addEventListener('click', () => {
    const enabled = !state.chimeEnabled;
    const audioContext = enabled ? prepareChimeAudio() : null;
    if (enabled && !audioContext) return;
    setChimeEnabled(enabled);
    if (enabled && state.wavePlaying && audioContext) {
      updateWaveHighlights(false);
      playElementChime(getWaveElement(), getSweepToneDuration(), audioContext);
    }
    options.showToast(enabled ? 'ILLUSTRATIVE MODEL TONES ENABLED' : 'MODEL TONES MUTED');
  });

  viewport.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const elementButton = target?.closest<HTMLElement>('[data-element-id]');
    if (elementButton?.dataset.elementId) {
      selectElement(elementButton.dataset.elementId);
      return;
    }
    const plateButton = target?.closest<HTMLElement>('[data-open-plate]');
    if (plateButton?.dataset.openPlate) options.openPlate(plateButton.dataset.openPlate);
  });
  inspector.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const elementButton = target?.closest<HTMLElement>('[data-element-id]');
    if (elementButton?.dataset.elementId) {
      selectElement(elementButton.dataset.elementId);
      return;
    }
    const action = target?.closest<HTMLButtonElement>('#pt-play-tone, #pt-lock-octave');
    if (action?.id === 'pt-play-tone') {
      playElementChime(getSelectedElement());
    } else if (action?.id === 'pt-lock-octave') {
      const element = getSelectedElement();
      open(false);
      options.selectModel('ten-octaves');
      options.selectOctave(element.oct);
      options.showToast(`3D SPIRAL LOCKED // OCTAVE 0${element.oct}`);
    }
  });

  dialog.addEventListener('keydown', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const node = target?.closest<SVGGElement>('.periodic-node');
    if (node && ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
      const nodes = [...dialog.querySelectorAll<SVGGElement>('.periodic-node')];
      const currentIndex = nodes.indexOf(node);
      if (currentIndex >= 0 && nodes.length > 0) {
        const step = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1;
        const nextIndex = event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? nodes.length - 1
            : (currentIndex + step + nodes.length) % nodes.length;
        event.preventDefault();
        nodes[nextIndex].focus();
      }
      return;
    }
    if (node && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      event.stopPropagation();
      if (node.dataset.elementId) selectElement(node.dataset.elementId);
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      open(false);
      return;
    }
    if (event.key !== 'Tab' || dialog.getAttribute('role') !== 'dialog') return;
    const focusable = [...dialog.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex="0"]',
    )].filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (state.open) setDialogSemantics();
  });

  render();
  options.refreshIcons();
  return { close: () => open(false) };
}
