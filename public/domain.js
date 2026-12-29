(() => {
const FIELDS = [
  { id: 'ph', en: 'pH level', te: 'pH స్థాయి', unit: '', units: [''], icon: 'ph', band: [7.5, 8.3] },
  { id: 'oxygen', en: 'Dissolved oxygen', te: 'కరిగిన ఆక్సిజన్', unit: 'mg/L', units: ['mg/L', 'ppm', 'Unknown'], icon: 'oxygen', band: [4, 6] },
  { id: 'ammonia', en: 'Total ammonia', te: 'మొత్తం అమోనియా', unit: 'ppm', units: ['ppm', 'mg/L', 'mg/L as N', 'mg/L as NH3', 'Unknown'], icon: 'flask', band: [0, 0.5] },
  { id: 'alkalinity', en: 'Alkalinity', te: 'క్షారత్వం', unit: 'ppm', units: ['ppm', 'mg/L', 'mg/L as CaCO3', 'Unknown'], icon: 'layers', band: [100, 200] },
  { id: 'temperature', en: 'Temperature', te: 'ఉష్ణోగ్రత', unit: '°C', units: ['°C', '°F', 'Unknown'], icon: 'temp', band: [28, 32] },
  { id: 'salinity', en: 'Salinity', te: 'లవణీయత', unit: 'ppt', units: ['ppt', 'PSU', 'Unknown'], icon: 'waves', band: [10, 25] },
  { id: 'nitrite', en: 'Nitrite', te: 'నైట్రైట్', unit: 'mg/L', units: ['mg/L', 'ppm', 'mg/L as N', 'mg/L as NO2', 'Unknown'], icon: 'flask', band: null }
];

const extraFields = [
  ['hardness', 'Total hardness as CaCO3', 'మొత్తం కాఠిన్యం', 'minerals', 'mg/L as CaCO3'],
  ['calcium', 'Calcium as Ca', 'కాల్షియం', 'minerals', 'mg/L'],
  ['magnesium', 'Magnesium as Mg', 'మెగ్నీషియం', 'minerals', 'mg/L'],
  ['potassium', 'Potassium as K', 'పొటాషియం', 'minerals', 'mg/L'],
  ['chloride', 'Chloride as Cl', 'క్లోరైడ్', 'minerals', 'mg/L'],
  ['iron', 'Iron as Fe', 'ఇనుము', 'minerals', 'mg/L'],
  ['sulfate', 'Sulphate as SO4', 'సల్ఫేట్', 'minerals', 'mg/L'],
  ['fluoride', 'Fluoride as F', 'ఫ్లోరైడ్', 'minerals', 'mg/L'],
  ['nitrate', 'Nitrate', 'నైట్రేట్', 'chemistry', 'mg/L as N', ['mg/L as N', 'mg/L as NO3', 'mg/L', 'ppm', 'Unknown']],
  ['freeAmmonia', 'Unionized ammonia (NH3)', 'అయనీకరించని అమోనియా', 'chemistry', 'mg/L as NH3', ['mg/L as NH3', 'mg/L as N', 'mg/L', 'ppm', 'Unknown']],
  ['phosphate', 'Phosphate', 'ఫాస్ఫేట్', 'chemistry', 'mg/L as P', ['mg/L as P', 'mg/L as PO4', 'mg/L', 'Unknown']],
  ['carbonDioxide', 'Carbon dioxide', 'కార్బన్ డయాక్సైడ్', 'chemistry', 'mg/L'],
  ['sulfide', 'Hydrogen sulfide', 'హైడ్రోజన్ సల్ఫైడ్', 'chemistry', 'mg/L as H2S'],
  ['bod', 'Biochemical oxygen demand (BOD)', 'జీవరసాయన ఆక్సిజన్ అవసరం', 'chemistry', 'mg/L'],
  ['cod', 'Chemical oxygen demand (COD)', 'రసాయన ఆక్సిజన్ అవసరం', 'chemistry', 'mg/L'],
  ['bicarbonate', 'Bicarbonate', 'బైకార్బోనేట్', 'chemistry', 'mg/L'],
  ['carbonate', 'Carbonate (CO3)', 'కార్బోనేట్', 'chemistry', 'mg/L'],
  ['chlorine', 'Free residual chlorine', 'స్వేచ్ఛా అవశేష క్లోరిన్', 'chemistry', 'mg/L', ['mg/L', 'ppm', 'Unknown'], 'mixed'],
  ['reportedChlorine', 'Chlorine (type unspecified)', 'క్లోరిన్ (రకం పేర్కొనలేదు)', 'chemistry', 'mg/L', ['mg/L', 'ppm', 'Unknown'], 'mixed'],
  ['sodium', 'Sodium as Na', 'సోడియం', 'minerals', 'mg/L'],
  ['manganese', 'Manganese as Mn', 'మాంగనీస్', 'minerals', 'mg/L', ['mg/L', 'µg/L', 'Unknown']],
  ['copper', 'Copper as Cu', 'రాగి', 'minerals', 'mg/L', ['mg/L', 'µg/L', 'Unknown']],
  ['zinc', 'Zinc as Zn', 'జింక్', 'minerals', 'mg/L', ['mg/L', 'µg/L', 'Unknown']],
  ['lead', 'Lead as Pb', 'సీసం', 'minerals', 'mg/L', ['mg/L', 'µg/L', 'Unknown']],
  ['arsenic', 'Arsenic as As', 'ఆర్సెనిక్', 'minerals', 'mg/L', ['mg/L', 'µg/L', 'Unknown']],
  ['cadmium', 'Cadmium as Cd', 'కాడ్మియం', 'minerals', 'mg/L', ['mg/L', 'µg/L', 'Unknown']],
  ['mercury', 'Mercury as Hg', 'పాదరసం', 'minerals', 'mg/L', ['mg/L', 'µg/L', 'Unknown']],
  ['tds', 'Total dissolved solids (TDS)', 'మొత్తం కరిగిన ఘన పదార్థాలు', 'physical', 'mg/L'],
  ['tss', 'Total suspended solids (TSS)', 'మొత్తం తేలియాడే ఘన పదార్థాలు', 'physical', 'mg/L'],
  ['chlorophyll', 'Chlorophyll a', 'క్లోరోఫిల్ a', 'physical', 'µg/L', ['µg/L', 'mg/L', 'Unknown']],
  ['conductivity', 'Electrical conductivity', 'విద్యుత్ వాహకత', 'physical', 'µS/cm', ['µS/cm', 'mS/cm', 'Unknown']],
  ['turbidity', 'Turbidity', 'మసకదనం', 'physical', 'NTU', ['NTU', 'Unknown']],
  ['transparency', 'Secchi transparency', 'నీటి పారదర్శకత', 'physical', 'cm', ['cm', 'm', 'Unknown']],
  ['color', 'Colour', 'రంగు', 'physical', 'Hazen', ['Hazen', 'Unknown'], 'mixed'],
  ['odour', 'Odour', 'వాసన', 'physical', '', [''], 'text'],
  ['coliform', 'Total coliforms', 'మొత్తం కోలిఫార్మ్‌లు', 'microbiology', 'MPN/100 mL', ['MPN/100 mL', 'CFU/100 mL', 'Unknown'], 'mixed'],
  ['ecoli', 'E. coli', 'ఈ. కోలై', 'microbiology', 'MPN/100 mL', ['MPN/100 mL', 'CFU/100 mL', 'Unknown'], 'mixed']
];
for (const [id, en, te, group, unit, units, kind] of extraFields) {
  FIELDS.push({ id, en, te, group, unit, units: units || [unit, ...(unit.startsWith('mg/L as ') ? ['mg/L'] : []), 'ppm', 'Unknown'], kind: kind || 'number', icon: 'flask', band: null });
}
const FIELD_GROUPS = {
  core: ['Core pond readings', 'ప్రధాన చెరువు విలువలు'], chemistry: ['Water chemistry', 'నీటి రసాయన విలువలు'],
  minerals: ['Minerals and hardness', 'ఖనిజాలు మరియు కాఠిన్యం'], physical: ['Physical properties', 'భౌతిక లక్షణాలు'],
  microbiology: ['Microbiology results', 'సూక్ష్మజీవ పరీక్ష ఫలితాలు']
};
for (const f of FIELDS) if (!f.group) f.group = 'core';

const ISSUE_IDS = [
  'ph_low', 'ph_high', 'oxygen_low', 'ammonia_high', 'alkalinity_low',
  'alkalinity_high', 'temperature_low', 'temperature_high', 'salinity_low',
  'salinity_high', 'nitrite_review', 'hardness_low', 'hardness_high', 'calcium_low', 'calcium_high',
  'magnesium_low', 'magnesium_high', 'potassium_low', 'potassium_high', 'nitrate_high', 'phosphate_high',
  'carbonDioxide_high', 'sulfide_high', 'chlorine_high', 'tds_high', 'turbidity_high', 'chloride_high',
  'iron_high', 'sulfate_high', 'fluoride_high', 'conductivity_high', 'transparency_low', 'transparency_high'
];

const ISSUE_LABELS = {
  ph_low: ['Low pH', 'తక్కువ pH'], ph_high: ['High pH', 'ఎక్కువ pH'],
  oxygen_low: ['Low oxygen', 'తక్కువ ఆక్సిజన్'], ammonia_high: ['High total ammonia', 'ఎక్కువ మొత్తం అమోనియా'],
  alkalinity_low: ['Low alkalinity', 'తక్కువ క్షారత్వం'], alkalinity_high: ['High alkalinity', 'ఎక్కువ క్షారత్వం'],
  temperature_low: ['Low temperature', 'తక్కువ ఉష్ణోగ్రత'], temperature_high: ['High temperature', 'ఎక్కువ ఉష్ణోగ్రత'],
  salinity_low: ['Low salinity', 'తక్కువ లవణీయత'], salinity_high: ['High salinity', 'ఎక్కువ లవణీయత'],
  nitrite_review: ['Nitrite review', 'నైట్రైట్ పరిశీలన']
};
for (const issue of ISSUE_IDS) {
  if (ISSUE_LABELS[issue]) continue;
  const [fieldId, direction] = issue.split('_');
  const f = FIELDS.find(field => field.id === fieldId);
  ISSUE_LABELS[issue] = [direction + ' ' + (f?.en || fieldId), (direction === 'low' ? 'తక్కువ ' : 'ఎక్కువ ') + (f?.te || fieldId)];
}

const CATEGORIES = ['Water conditioner', 'Mineral supplement', 'Pond care', 'Veterinary medicine', 'Other', 'Water testing', 'Aeration equipment', 'Aquaculture feed'];
const FEED_STAGES = ['Starter', 'Grower', 'Finisher', 'Broodstock', 'Other'];
const FEED_FORMS = ['Powder', 'Crumbles', 'Pellets', 'Other'];

function numberValue(value) {
  const s = String(value ?? '').trim();
  return /^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s) ? Number(s) : null;
}

function isMissingResult(value) {
  return /^(?:[-–—]|n\/a|not reported)$/i.test(String(value ?? '').trim());
}

function evaluate(field, reading, species, targetsConfirmed = false) {
  const value = numberValue(reading?.value);
  if (value === null) return { level: reading?.value && !isMissingResult(reading.value) ? 'review' : 'unassessed', issue: null };
  if (targetsConfirmed && reading.unit !== 'Unknown' && field.units.includes(reading.unit)) {
    const low = numberValue(reading.min), high = numberValue(reading.max);
    if (low !== null || high !== null) {
      const direction = low !== null && value < low ? 'low' : high !== null && value > high ? 'high' : '';
      if (!direction) return { level: 'good', issue: null };
      const candidate = field.id + '_' + direction;
      const issue = ISSUE_IDS.includes(candidate) ? candidate : field.id === 'nitrite' ? 'nitrite_review' : null;
      return { level: field.id === 'oxygen' && direction === 'low' ? 'urgent' : direction, issue };
    }
  }
  if (species !== 'vannamei') return { level: 'review', issue: null };
  const unit = reading.unit || '';
  const supported = field.id === 'ph' ? unit === '' :
    field.id === 'temperature' ? unit === '°C' :
    field.id === 'salinity' ? unit === 'ppt' :
    field.id === 'ammonia' ? ['ppm', 'mg/L'].includes(unit) :
    field.id === 'alkalinity' ? ['ppm', 'mg/L', 'mg/L as CaCO3'].includes(unit) :
    field.id === 'oxygen' ? ['ppm', 'mg/L'].includes(unit) : false;
  if (field.id === 'nitrite') return { level: 'review', issue: value > 0 ? 'nitrite_review' : null };
  if (!supported || !field.band) return { level: 'review', issue: null };
  const [low, high] = field.band;
  if (value < low) return { level: field.id === 'oxygen' ? 'urgent' : 'low', issue: `${field.id}_low` };
  if (value > high) return { level: 'high', issue: field.id === 'oxygen' ? null : `${field.id}_high` };
  return { level: 'good', issue: null };
}

function reportIssues(report) {
  return FIELDS.map(field => evaluate(field, report?.readings?.[field.id], report?.species, report?.targetsConfirmed).issue).filter(Boolean);
}

function matchingProducts(report, products) {
  const issues = reportIssues(report);
  return products.filter(p => !['Veterinary medicine', 'Aquaculture feed'].includes(p.category) && p.active && p.stock > 0 && (p.issues || []).some(i => issues.includes(i)))
    .map(p => ({ ...p, matched: p.issues.filter(i => issues.includes(i)) }));
}

function normalizeLabel(value) {
  return String(value ?? '').trim().toLocaleLowerCase().replace(/\s+/g, ' ');
}

function recommendProducts(report, products, options = {}) {
  const budget = Number(options.budget);
  if (!report || !Number.isFinite(budget) || budget <= 0) return [];
  const issues = reportIssues(report);
  const ingredient = normalizeLabel(options.ingredient);
  const diagnosis = normalizeLabel(options.diagnosis);
  const species = normalizeLabel(report.speciesDetail || (report.species === 'vannamei' ? 'Vannamei shrimp' : ''));
  return products.filter(p => p.active && p.stock > 0 && Number.isFinite(Number(p.price)) && Number(p.price) > 0 && Number(p.price) <= budget)
    .filter(p => !ingredient || normalizeLabel([p.ingredientsEn, p.ingredientsTe].join(' ')).includes(ingredient))
    .map(p => {
      const medicine = p.category === 'Veterinary medicine';
      const monitoring = p.category === 'Water testing';
      const measured = monitoring ? (p.monitoringFields || []).filter(id => report.readings?.[id]?.value && !isMissingResult(report.readings[id].value)) : [];
      const matched = medicine || monitoring || p.category === 'Aquaculture feed' ? [] : (p.issues || []).filter(i => issues.includes(i));
      const indicationMatch = medicine && options.vetConfirmed === true && Boolean(diagnosis && species) &&
        (p.labelIndications || []).some(i => normalizeLabel(i) === diagnosis) &&
        (p.labelSpecies || []).some(s => normalizeLabel(s) === species);
      return { ...p, matched, measured, indicationMatch };
    })
    .filter(p => p.matched.length || p.measured.length || p.indicationMatch)
    .sort((a, b) => (b.matched.length + b.measured.length) - (a.matched.length + a.measured.length) || Number(a.price) - Number(b.price) || String(a.id).localeCompare(String(b.id)));
}

function screeningContext(report) {
  return {
    species: report.species, ...(report.speciesDetail ? { speciesDetail: report.speciesDetail } : {}),
    readings: FIELDS.filter(f => report.readings?.[f.id]?.value !== '').map(f => {
      const reading = report.readings?.[f.id];
      if (!reading || !reading.value || isMissingResult(reading.value)) return null;
      const result = evaluate(f, reading, report.species, report.targetsConfirmed);
      return { field: f.id, value: reading.value, unit: reading.unit === 'Unknown' ? (reading.reportedUnit || 'Unknown') : reading.unit, level: result.level, issue: result.issue,
        ...(report.targetsConfirmed && (reading.min || reading.max) ? { min: reading.min, max: reading.max } : {}) };
    }).filter(Boolean).concat((report.customTests || []).filter(r => r.name && r.value && !isMissingResult(r.value)).map(r => ({
      field: r.name, value: r.value, unit: r.unit, level: 'review', issue: null
    })))
  };
}

function screeningSteps(report) {
  const levels = screeningContext(report).readings.map(r => r.level);
  const urgent = levels.includes('urgent');
  const flagged = levels.some(l => l === 'low' || l === 'high');
  const review = levels.includes('review');
  const assessed = levels.some(l => ['urgent', 'low', 'high', 'good'].includes(l));
  const steps = [];
  if (urgent) steps.push('oxygenStep');
  if (flagged) steps.push('waterStep');
  if (review || !assessed) steps.push('reviewStep');
  if (!urgent && !flagged && !review && assessed) steps.push('monitorStep');
  return steps;
}

function emptyReadings() {
  return Object.fromEntries(FIELDS.map(f => [f.id, { value: '', unit: f.unit }]));
}

const DIGITS = '౦౧౨౩౪౫౬౭౮౯';
const ALIASES = {
  ph: ['pH', 'పిహెచ్', 'పి హెచ్'], oxygen: ['dissolved oxygen', 'DO', 'కరిగిన ఆక్సిజన్', 'ఆక్సిజన్'],
  ammonia: ['total ammonia', 'TAN', 'మొత్తం అమోనియా'],
  alkalinity: ['total alkalinity', 'alkalinity', 'క్షారత్వం'],
  temperature: ['temperature', 'temp', 'ఉష్ణోగ్రత'], salinity: ['salinity', 'లవణీయత'],
  nitrite: ['nitrite', 'నైట్రైట్'], hardness: ['total hardness', 'hardness'], calcium: ['calcium as ca', 'calcium'],
  magnesium: ['magnesium as mg', 'magnesium'], potassium: ['potassium as k', 'potassium'],
  chloride: ['chloride as cl', 'chloride'], iron: ['iron as fe', 'iron'], sulfate: ['sulphate as so4', 'sulfate as so4', 'sulphates', 'sulphate', 'sulfates', 'sulfate'],
  fluoride: ['fluoride as f', 'fluoride'], nitrate: ['nitrate', 'నైట్రేట్'], freeAmmonia: ['unionized ammonia', 'unionised ammonia', 'un-ionized ammonia', 'un-ionised ammonia', 'free ammonia', 'nh3'],
  phosphate: ['phosphate', 'పాస్ఫేట్'], carbonDioxide: ['carbon dioxide', 'co2'], sulfide: ['hydrogen sulfide', 'hydrogen sulphide', 'h2s'],
  bod: ['biochemical oxygen demand', 'bod5', 'bod'], cod: ['chemical oxygen demand', 'cod'], bicarbonate: ['bicarbonate'],
  sodium: ['sodium as na', 'sodium'], manganese: ['manganese as mn', 'manganese'], copper: ['copper as cu', 'copper'],
  zinc: ['zinc as zn', 'zinc'], lead: ['lead as pb', 'lead'], arsenic: ['arsenic as as', 'arsenic'],
  cadmium: ['cadmium as cd', 'cadmium'], mercury: ['mercury as hg', 'mercury'],
  chlorine: ['free residual chlorine', 'residual chlorine'], tds: ['total dissolved solids', 'total dissolved solid', 'tds'],
  tss: ['total suspended solids', 'total suspended solid', 'tss'], chlorophyll: ['chlorophyll a', 'chlorophyll-a'],
  conductivity: ['electrical conductivity', 'conductivity'], turbidity: ['turbidity'], transparency: ['secchi transparency', 'transparency', 'secchi depth'],
  color: ['colour', 'color'], odour: ['odour', 'odor'], coliform: ['total coliforms', 'total coliform'], ecoli: ['e. coli', 'e coli', 'escherichia coli']
};

function normalizeUnit(value, field) {
  const raw = String(value || '').trim();
  if (!raw || raw === '-') return field.unit === '' ? '' : field.units.includes('Unknown') ? 'Unknown' : field.unit;
  const key = s => s.toLowerCase().replace(/\s+/g, '').replace(/μ/g, 'µ');
  return field.units.find(u => key(u) === key(raw)) || (field.units.includes('Unknown') ? 'Unknown' : field.unit);
}

function findField(label) {
  const text = String(label).toLowerCase().replace(/[()]/g, ' ').replace(/\s+/g, ' ');
    const exact = FIELDS.find(f => (f.id !== 'ammonia' && f.id.toLowerCase() === text.trim()) || f.en.toLowerCase() === text.trim());
    if (exact) return exact;
  const names = FIELDS.flatMap(f => (ALIASES[f.id] || [f.en]).map(alias => ({ field: f, alias: alias.toLowerCase() })))
    .sort((a, b) => b.alias.length - a.alias.length);
  return names.find(({ alias }) => {
    const i = text.indexOf(alias);
    return i >= 0 && !/[a-z]/i.test(text[i - 1] || '') && !/[a-z]/i.test(text[i + alias.length] || '');
  })?.field;
}

function parseReportTable(text) {
  const normalized = String(text).replace(/[౦-౯]/g, c => String(DIGITS.indexOf(c)));
  const readings = emptyReadings();
  const customTests = [];
    let tableColumns = null;
    const columnKey = value => {
      const key = value.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (/^(parameter|parametername|test|testname|testparameter|characteristic|name|analyte|analysis)$/.test(key)) return 'name';
      if (/^(unit|units|uom|unitofmeasurement)$/.test(key)) return 'unit';
      if (/^(result|results|value|reading|observed|observedvalue|testresult|measuredvalue|measured)$/.test(key)) return 'value';
      if (/^(reference|referencerange|referencelimit|acceptable|acceptablelimit|desirablelimit|standard|limit)$/.test(key)) return 'reference';
      if (/^(alternate|alternatelimit|permissible|permissiblelimit|maximumlimit|otherlimit)$/.test(key)) return 'alternate';
      if (/^(method|testmethod|analysismethod|referencemethod)$/.test(key)) return 'method';
      return '';
    };
  for (const raw of normalized.split(/[\r\n;]+/)) {
    const line = raw.trim().replace(/\\+$/, '').trim();
    if (!line) continue;
      const tableLine = line.replace(/^\|/, '').replace(/\|$/, '');
      let columns = tableLine.split(/\t|\s*\|\s*/).map(v => v.trim());
      if (columns.every(v => !v || /^[-:]+$/.test(v))) continue;
      const keys = columns.map(columnKey);
      if (keys.includes('name') && keys.includes('value')) {
        tableColumns = Object.fromEntries(keys.map((key, i) => [key, i]).filter(([key]) => key));
        continue;
      }
      if (tableColumns && columns.length > 1) {
        const get = key => tableColumns[key] === undefined ? '' : columns[tableColumns[key]] || '';
        if (get('name') && get('value')) columns = [get('name'), get('unit') || '-', get('value'), get('reference'), get('alternate'), get('method')];
      }
    if (columns.length && /^\d+\.?$/.test(columns[0])) columns = columns.slice(1);
    if (columns.length >= 3) {
      const [name, unit, value, reference = '', alternate = '', method = ''] = columns;
      const field = findField(name);
      if (field) {
        const normalizedUnit = normalizeUnit(unit, field);
        readings[field.id] = { value: value.slice(0, 80), unit: normalizedUnit,
          reportedUnit: normalizedUnit === 'Unknown' ? unit : '', reference, alternate, method };
      }
      else if (!/^(parameter|test|characteristic|name|s\.?\s*no)/i.test(name) && customTests.length < 40)
        customTests.push({ name, unit, value, reference, alternate, method });
      continue;
    }
    const inline = parseSampleLine(line);
    if (inline) {
      readings[inline.id] = inline.reading;
      continue;
    }
    const separator = line.match(/^(.+?)\s*[:=]\s*(.+)$/);
    const field = findField(separator ? separator[1] : line);
    if (!field) {
      if (separator && customTests.length < 40) {
        const result = separator[2].match(/^([<>≤≥]=?\s*)?(-?(?:\d+(?:\.\d+)?|\.\d+))\s*(.*)$/);
        if (result) customTests.push({ name: separator[1], value: (result[1] || '').trim() + result[2], unit: result[3], reference: '', alternate: '', method: '' });
      }
      continue;
    }
    let rest = separator?.[2];
    if (!rest) {
      const alias = (ALIASES[field.id] || [field.en]).slice().sort((a, b) => b.length - a.length)
        .find(a => line.toLowerCase().includes(a.toLowerCase()));
      if (!alias) continue;
      rest = line.slice(line.toLowerCase().indexOf(alias.toLowerCase()) + alias.length).trim().replace(/^[-–]\s*/, '');
    }
      rest = rest.replace(/^\s*(?:value\s*)?\(?\s*(?:at|@)\s*\d+(?:\.\d+)?\s*°?\s*[cf]\s*\)?\s*/i, '')
        .replace(/^\s*(?:value|result)\s+/i, '')
        .replace(/^\s*\(?\s*as\s+(?:CaCO3|SO4|NO2|NO3|NH3|Ca|Mg|Fe|Cl|Na|K|F)\s*\)?\s*/i, '');
      const unitPattern = /^(mg\s*\/\s*l(?:\s+as\s+(?:CaCO3|NH3|NO2|NO3|H2S|PO4|N|P))?|[µμu]g\s*\/\s*l|mpn\s*\/\s*100\s*m?l|cfu\s*\/\s*100\s*m?l|µs\s*\/\s*cm|ms\s*\/\s*cm|ppm|ppt|psu|ntu|hazen|°\s*[cf]|cm|m)(?=\s|$)\s*/i;
      const leadingUnit = rest.match(unitPattern);
      if (leadingUnit) rest = rest.slice(leadingUnit[0].length).trim();
    const numeric = rest.match(/^([<>≤≥]=?\s*)?(-?(?:\d+(?:\.\d+)?|\.\d+))\s*(.*)$/);
    const value = numeric ? (numeric[1] || '').trim() + numeric[2] : rest.slice(0, 80);
    if (!numeric && !['text', 'mixed'].includes(field.kind) && !/^(nil|nd|absent|present|not detected|bdl|below detection limit)$/i.test(value)) continue;
      const remainder = (numeric?.[3] || '').trim();
      const tail = leadingUnit?.[1] || remainder.match(unitPattern)?.[1] || remainder;
    const unit = normalizeUnit(tail, field);
    readings[field.id] = { value, unit, reportedUnit: unit === 'Unknown' ? tail : '' };
  }
  return { readings, customTests };
}
function parseReportText(text) { return parseReportTable(text).readings; }

function sampleLabelKey(label) {
  return String(label).toLowerCase().replace(/[₀-₉]/g, c => String(c.charCodeAt(0) - 0x2080)).replace(/[^a-z0-9]/g, '');
}

const SAMPLE_LABELS = {
  ph: 'ph', salinity: 'salinity', talkalinity: 'alkalinity', totalalkalinity: 'alkalinity', alkalinity: 'alkalinity',
  co3: 'carbonate', carbonate: 'carbonate', hco3: 'bicarbonate', bicarbonate: 'bicarbonate',
  thardness: 'hardness', totalhardness: 'hardness', hardness: 'hardness',
  mg2: 'magnesium', mg: 'magnesium', magnesium: 'magnesium', ca2: 'calcium', ca: 'calcium', calcium: 'calcium',
  potassium: 'potassium', k: 'potassium', sodium: 'sodium', na: 'sodium',
  tammonia: 'ammonia', totalammonia: 'ammonia', tan: 'ammonia',
  uammonia: 'freeAmmonia', unionizedammonia: 'freeAmmonia', unionisedammonia: 'freeAmmonia', nh3: 'freeAmmonia',
  no2: 'nitrite', nitrite: 'nitrite', no3: 'nitrate', nitrate: 'nitrate',
  iron: 'iron', fe: 'iron', h2s: 'sulfide', hydrogensulfide: 'sulfide', hydrogensulphide: 'sulfide',
  do: 'oxygen', dissolvedoxygen: 'oxygen', tds: 'tds', temperature: 'temperature',
  chlorine: 'reportedChlorine', freeresidualchlorine: 'chlorine', residualchlorine: 'chlorine'
};

const SAMPLE_UNIT = /(?:mg\s*\/\s*l(?:\s+as\s+[a-z0-9]+)?|[µμu]g\s*\/\s*l|mpn\s*\/\s*100\s*m?l|cfu\s*\/\s*100\s*m?l|(?<![a-z])(?:ppm|ppt|psu|ntu|hazen)\b|°\s*[cf])/i;

function sampleNameParts(name) {
  const match = name.match(/\(([^()]*)\)\s*$/);
  const unit = match && SAMPLE_UNIT.exec(match[1])?.[0];
  return { label: unit ? name.slice(0, match.index).trim() : name, unit: unit || '' };
}

function sampleField(label) {
  const id = SAMPLE_LABELS[sampleLabelKey(label)];
  return id ? FIELDS.find(f => f.id === id) : findField(label);
}

function sampleReference(value) {
  const text = String(value ?? '').trim();
  return /\d|^(?:according to|no relaxation|agreeable|absent|not detectable|nil)/i.test(text) ? text : '';
}

function parseSampleLine(line) {
  if (/[:=|\t]/.test(line)) return null;
  for (const match of line.matchAll(/\s+/g)) {
    const { label, unit: labelUnit } = sampleNameParts(line.slice(0, match.index).trim());
    const id = SAMPLE_LABELS[sampleLabelKey(label)];
    if (!id) continue;
    const field = FIELDS.find(f => f.id === id);
    const rest = line.slice(match.index).trim();
    const result = rest.match(/^((?:[<>≤≥]=?\s*)?-?(?:\d+(?:\.\d+)?|\.\d+)|nil+|nd|absent|present|not detected|bdl|[-–—]|n\/a)(?=\s|$)(.*)$/i);
    if (!result) continue;
    let tail = result[2].trim();
    const unitMatch = tail.match(SAMPLE_UNIT);
    const trailingUnit = unitMatch && unitMatch.index === 0 ? unitMatch[0] : '';
    if (trailingUnit) tail = tail.slice(trailingUnit.length).trim();
    const rawUnit = labelUnit || trailingUnit;
    const unit = rawUnit ? normalizeUnit(rawUnit, field) : field.unit === '' ? '' : 'Unknown';
    return { id, reading: { value: result[1], unit, reportedUnit: unit === 'Unknown' ? rawUnit : '', reference: sampleReference(tail) } };
  }
  return null;
}

function parseSampleTables(tables) {
  const samples = new Map();
  const valuePattern = /^(?:[<>≤≥]=?\s*)?-?(?:\d+(?:\.\d+)?|\.\d+)$|^(?:[-–—]|nil+|nd|absent|present|not detected|bdl|agreeable|n\/a)$/i;
  const sampleHeader = /^(?:sample|pond)\s*(?:\d+|[a-z])$/i;
  for (const table of tables || []) {
    if (!Array.isArray(table)) continue;
    const headerIndex = table.findIndex(row => Array.isArray(row) && row.some(cell => sampleHeader.test(String(cell).trim())));
    if (headerIndex < 0) continue;
    const header = table[headerIndex].map(v => String(v ?? '').trim());
    const columns = header.map((label, index) => ({ label, index })).filter(c => sampleHeader.test(c.label));
    const nameColumn = Math.max(0, header.findIndex(v => /^(?:particulars|parameter|test|analyte|name|characteristic)$/i.test(v)));
    const unitColumn = header.findIndex(v => /^(?:unit|units|uom)$/i.test(v));
    const methodColumn = header.findIndex(v => /^(?:method|test method|analysis method)$/i.test(v));
    const referenceColumn = header.findIndex(v => /^(?:reference|reference range|reference limit|acceptable limit)$/i.test(v));
    const prawnColumn = header.findIndex(v => /^prawn(?:s)?$/i.test(v));
    const fishColumn = header.findIndex(v => /^fish$/i.test(v));
    const planktonTable = table.some(row => row.some(cell => /(?:useful|harmful)\s+plankton/i.test(String(cell))));
    for (const column of columns) {
      const key = column.label.toLowerCase().replace(/\s+/g, ' ');
      if (!samples.has(key)) samples.set(key, { label: column.label, readings: emptyReadings(), customTests: [], inferredUnits: [] });
      const sample = samples.get(key);
      for (const row of table.slice(headerIndex + 1)) {
        if (!Array.isArray(row) || column.index === 0) continue;
        const name = String(row[nameColumn] ?? '').trim();
        const value = String(row[column.index] ?? '').trim();
        if (!name || !value || !valuePattern.test(value)) continue;
        const { label, unit: labelUnit } = sampleNameParts(name);
        const rawUnit = labelUnit || (unitColumn >= 0 ? String(row[unitColumn] ?? '').trim() : '');
        const field = sampleField(label);
        const prawn = prawnColumn >= 0 ? sampleReference(row[prawnColumn]) : '';
        const fish = fishColumn >= 0 ? sampleReference(row[fishColumn]) : '';
        const reference = prawn && fish ? 'Prawn: ' + prawn : prawn || fish || (referenceColumn >= 0 ? String(row[referenceColumn] ?? '').trim() : '');
        const alternate = prawn && fish ? 'Fish: ' + fish : '';
        const method = methodColumn >= 0 ? String(row[methodColumn] ?? '').trim() : '';
        if (field) {
          const suggested = !rawUnit && (prawn.match(SAMPLE_UNIT)?.[0] || fish.match(SAMPLE_UNIT)?.[0] || '');
          const reported = rawUnit || suggested || '';
          const unit = reported ? normalizeUnit(reported, field) : field.unit === '' ? '' : 'Unknown';
          if (suggested && unit !== 'Unknown') sample.inferredUnits.push(field.en);
          sample.readings[field.id] = { value, unit, reportedUnit: unit === 'Unknown' ? reported : '', reference, alternate, method };
        } else if (sample.customTests.length < 40 && !sample.customTests.some(r => r.name === label)) {
          sample.customTests.push({ name: label, value, unit: rawUnit, reference, alternate, method });
        }
      }
    }
    const populated = columns.map(c => samples.get(c.label.toLowerCase().replace(/\s+/g, ' ')))
      .filter(s => Object.values(s.readings).some(r => r.value && !isMissingResult(r.value)) || s.customTests.some(r => !isMissingResult(r.value)));
    if (planktonTable && populated.length === 1) {
      for (const row of table.slice(headerIndex + 1)) {
        for (let i = 1; i < row.length; i++) {
          if (String(row[i]).trim() !== '+') continue;
          const label = String(row[i - 1] ?? '').trim();
          if (!/^[a-z][a-z -]{2,40}$/i.test(label) || /^(green algae|blue green algae|diatom|zooplankton|protozoa|bg algae)$/i.test(label)) continue;
          const name = 'Plankton observation: ' + label;
          if (!populated[0].customTests.some(r => r.name === name) && populated[0].customTests.length < 40)
            populated[0].customTests.push({ name, value: '+', unit: '', reference: '', alternate: '', method: '' });
        }
      }
    }
  }
  return [...samples.values()].filter(s => Object.values(s.readings).some(r => r.value && !isMissingResult(r.value)) ||
    s.customTests.some(r => r.value && !isMissingResult(r.value)));
}

globalThis.PondDomain = { FIELDS, FIELD_GROUPS, ISSUE_IDS, ISSUE_LABELS, CATEGORIES, FEED_STAGES, FEED_FORMS, numberValue, isMissingResult, evaluate, reportIssues, matchingProducts, recommendProducts, screeningContext, screeningSteps, emptyReadings, parseReportText, parseReportTable, parseSampleTables, normalizeUnit };
})();
