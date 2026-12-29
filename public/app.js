const { FIELDS, FIELD_GROUPS, ISSUE_IDS, ISSUE_LABELS, CATEGORIES, FEED_STAGES, FEED_FORMS, evaluate, recommendProducts, screeningContext, screeningSteps, emptyReadings, parseReportTable } = globalThis.PondDomain;

const icons = {
  overview: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  scan: '<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3M7 10h10M7 14h7"/>',
  box: '<path d="m12 3 9 5-9 5-9-5 9-5zm-9 5v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"/>',
  cart: '<path d="M3 4h2l2.1 11h12.4l2-8H6M9 20h.01M18 20h.01"/><circle cx="9" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/>',
  orders: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6"/>',
  shop: '<path d="M3 9l2-6h14l2 6M4 10v10h16V10M9 20v-7h6v7M3 9c0 2 3 3 4.5 1 1.5 2 3.5 2 4.5 0 1.5 2 3.5 2 4.5 0C18 12 21 11 21 9"/>',
  settings: '<path d="m9 3-.6 2.4-2 .9-2.1-.8-2 3.5 1.7 1.7v2.6L2.3 15l2 3.5 2.2-.7 2 .9L9 21h4l.6-2.3 2-.9 2.2.7 2-3.5-1.7-1.7v-2.6L19.8 9l-2-3.5-2.1.8-2-.9L13 3H9z"/><circle cx="11" cy="12" r="3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 4.3 2c-1.3 1-1.8 1.5-1.8 3M12 17h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18z"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  spark: '<path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
  ph: '<path d="M12 3c-2.5 4-7 8.1-7 12a7 7 0 0 0 14 0c0-3.9-4.5-8-7-12z"/><path d="M8.5 15.5a3.5 3.5 0 0 0 3.5 3.5"/>',
  oxygen: '<circle cx="8" cy="15" r="5"/><circle cx="17" cy="8" r="4"/><circle cx="5" cy="5" r="2"/>',
  flask: '<path d="M9 3h6m-5 0v7L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2l-6-9V3M7 16h10"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5m-18 5 9 5 9-5"/>',
  temp: '<path d="M10 14.5V5a3 3 0 0 1 6 0v9.5a5 5 0 1 1-6 0zM13 8v9"/><circle cx="13" cy="18" r="1.5"/>',
  waves: '<path d="M2 8c3-3 5 3 8 0s5 3 8 0 4 0 4 0M2 13c3-3 5 3 8 0s5 3 8 0 4 0 4 0M2 18c3-3 5 3 8 0s5 3 8 0 4 0 4 0"/>',
  alert: '<path d="m10.4 4.6-8 14A1.6 1.6 0 0 0 3.8 21h16.4a1.6 1.6 0 0 0 1.4-2.4l-8-14a1.8 1.8 0 0 0-3.2 0zM12 9v5m0 3h.01"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  edit: '<path d="m4 20 4-.8L20 7l-3-3L5 16l-1 4zm11-14 3 3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6"/>',
  file: '<path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
  truck: '<path d="M2 5h13v12H2zM15 9h4l3 4v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  farm: '<path d="m3 11 9-7 9 7M5 10v10h14V10M9 20v-7h6v7M2 21h20"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>'
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || '') + '</svg>';
}
const logo = '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 2.5c-3.6 5.6-10 11.7-10 17a10 10 0 0 0 20 0c0-5.3-6.4-11.4-10-17z" fill="currentColor"/><path d="M8 18c3.5-2.8 5.4 2.7 9 .2s5.4 2 8 .2M10 23c3-2 5 2 8 .1 2.3-1.5 3.7.8 5.7.6" stroke="#a9e5cf" stroke-width="2" stroke-linecap="round"/></svg>';

const words = {
  workspace: ['Farm workspace', 'వ్యవసాయ కార్యస్థలం'], farmWorkspace: ['Farm workspace', 'వ్యవసాయ కార్యస్థలం'],
  navMain: ['WORKSPACE', 'కార్యస్థలం'], navTools: ['MANAGE', 'నిర్వహణ'],
  overview: ['Pond overview', 'చెరువు అవలోకనం'], analyzer: ['Report analyzer', 'రిపోర్ట్ విశ్లేషణ'],
  catalog: ['Marketplace', 'మార్కెట్‌ప్లేస్'], orders: ['My orders', 'నా ఆర్డర్లు'],
  seller: ['Seller desk', 'విక్రేత విభాగం'], settings: ['Workspace settings', 'సెట్టింగ్‌లు'],
  guide: ['Help & guide', 'సహాయం'], local: ['Local workspace', 'స్థానిక కార్యస్థలం'],
  overviewSub: ['Monitor water quality and find the next step for your pond.', 'నీటి నాణ్యతను పరిశీలించి చెరువుకు తగిన తదుపరి చర్యను కనుగొనండి.'],
  aiReports: ['AI WATER REPORTS', 'AI నీటి రిపోర్టులు'], heroTitle: ['Understand your pond water', 'మీ చెరువు నీటిని అర్థం చేసుకోండి'],
  heroSub: ['Upload a water test report to review readings and find matching products.', 'నీటి పరీక్ష రిపోర్ట్‌ను అప్‌లోడ్ చేసి విలువలు, సరిపోలే ఉత్పత్తులను చూడండి.'],
  uploadReport: ['Upload water report', 'నీటి రిపోర్ట్ అప్‌లోడ్'], latest: ['Latest pond report', 'తాజా చెరువు రిపోర్ట్'],
  sample: ['Sample', 'నమూనా'], sampleData: ['Sample data', 'నమూనా సమాచారం'], viewReport: ['View report', 'రిపోర్ట్ చూడండి'],
  shrimp: ['Vannamei shrimp', 'వనామీ రొయ్యలు'], fish: ['Fish', 'చేపలు'], other: ['Other species', 'ఇతర జాతులు'],
  urgent: ['Urgent', 'అత్యవసరం'], low: ['Low', 'తక్కువ'], high: ['High', 'ఎక్కువ'],
  good: ['In range', 'పరిధిలో'], review: ['Review', 'పరిశీలించండి'], unassessed: ['No reading', 'విలువ లేదు'],
  urgentTitle: ['Low oxygen needs immediate attention', 'తక్కువ ఆక్సిజన్‌పై వెంటనే శ్రద్ధ వహించండి'],
  urgentBody: ['Check and increase mechanical aeration. Recheck oxygen and contact a qualified aquaculture specialist. Do not wait for a delivery.', 'యాంత్రిక ఏరేషన్‌ను పరిశీలించి పెంచండి. ఆక్సిజన్‌ను మళ్లీ పరీక్షించి అర్హత కలిగిన నిపుణుడిని సంప్రదించండి. డెలివరీ కోసం వేచి ఉండవద్దు.'],
  flaggedTitle: ['Some readings need review', 'కొన్ని విలువలను పరిశీలించాలి'],
  flaggedBody: ['Confirm the readings and pond conditions with an aquaculture specialist before choosing a product.', 'ఉత్పత్తిని ఎంచుకునే ముందు రిపోర్ట్ మరియు చెరువు పరిస్థితులను నిపుణుడితో నిర్ధారించండి.'],
  matches: ['Matching products', 'సరిపోలే ఉత్పత్తులు'],
  matchesSub: ['Catalog suggestions for flagged readings. Verify suitability before use.', 'గుర్తించిన విలువలకు సూచించిన ఉత్పత్తులు. వాడే ముందు అనుకూలతను నిర్ధారించండి.'],
  browse: ['Browse marketplace', 'మార్కెట్ చూడండి'], noMatches: ['No available catalog products match these readings.', 'ఈ విలువలకు సరిపోలే ఉత్పత్తులు ప్రస్తుతం లేవు.'],
  ingredients: ['Ingredients', 'పదార్థాలు'], maker: ['Manufacturer', 'తయారీదారు'], delivery: ['2-day delivery*', '2 రోజుల డెలివరీ*'],
  addCart: ['Add to cart', 'కార్ట్‌కు జోడించండి'], cart: ['Cart', 'కార్ట్'], added: ['Added to cart', 'కార్ట్‌కు జోడించబడింది'],
  details: ['Product details', 'ఉత్పత్తి వివరాలు'], productType: ['Product type', 'ఉత్పత్తి రకం'], pack: ['Pack size', 'ప్యాక్ పరిమాణం'],
  stock: ['Stock', 'నిల్వ'], inStock: ['in stock', 'నిల్వలో'], outStock: ['Out of stock', 'నిల్వ లేదు'],
  issueTags: ['Matching tags', 'సరిపోలే అంశాలు'], label: ['Manufacturer instructions', 'తయారీదారు సూచనలు'],
  vet: ['Veterinary review required', 'పశువైద్యుని పరిశీలన అవసరం'], verify: ['Verify product suitability and label directions with a qualified specialist. A water report cannot diagnose disease.', 'అర్హత కలిగిన నిపుణుడితో ఉత్పత్తి అనుకూలత, లేబుల్ సూచనలను నిర్ధారించండి. నీటి రిపోర్ట్‌తో వ్యాధిని నిర్ధారించలేరు.'],
  analyzerSub: ['Upload a report, paste its text, or enter readings yourself.', 'రిపోర్ట్ అప్‌లోడ్ చేయండి, పాఠ్యాన్ని అతికించండి లేదా విలువలను నమోదు చేయండి.'],
  upload: ['Upload file', 'ఫైల్ అప్‌లోడ్'], paste: ['Paste text', 'పాఠ్యం అతికించండి'], manual: ['Enter manually', 'స్వయంగా నమోదు'],
  dropTitle: ['Drop your water report here', 'నీటి రిపోర్ట్‌ను ఇక్కడ వదలండి'], dropSub: ['PDF, images, Word, Excel, text and more · up to 8 MB', 'PDF, చిత్రాలు, Word, Excel, పాఠ్యం · గరిష్ఠంగా 8 MB'],
  choose: ['Choose file', 'ఫైల్ ఎంచుకోండి'], analyze: ['Analyze report', 'రిపోర్ట్ విశ్లేషించండి'],
  aiNotice: ['Use OpenAI for extraction (sends the report or extracted text to OpenAI).', 'పఠనం కోసం OpenAI వాడండి (రిపోర్ట్ లేదా పాఠ్యం OpenAIకి పంపబడుతుంది).'],
  aiOff: ['Local file reading is available with the Node.js server. AI summaries are optional and require an OpenAI API key.', 'Node.js సర్వర్‌తో స్థానిక ఫైల్ పఠనం అందుబాటులో ఉంది. AI సారాంశాలకు OpenAI API కీ అవసరం.'],
  localImport: ['Files are read locally by default. Scanned pages use English and Telugu OCR and may take a few minutes. Review all values.', 'ఫైళ్లు స్థానికంగా చదవబడతాయి. స్కాన్ చేసిన పేజీలకు ఇంగ్లీష్, తెలుగు OCR వాడబడుతుంది. అన్ని విలువలను పరిశీలించండి.'],
  extractedText: ['Extracted text', 'గుర్తించిన పాఠ్యం'], editExtracted: ['Edit extracted text', 'గుర్తించిన పాఠ్యాన్ని సవరించండి'],
  pasteHint: ['Paste lines such as “pH: 7.2” and “Dissolved oxygen: 3.6 mg/L”. Telugu labels are supported.', '“pH: 7.2”, “ఆక్సిజన్: 3.6 mg/L” వంటి పంక్తులను అతికించండి. తెలుగు పేర్లకు మద్దతు ఉంది.'],
  readText: ['Read text', 'పాఠ్యం చదవండి'], sampleReport: ['Use sample report', 'నమూనా రిపోర్ట్ వాడండి'],
  reviewTitle: ['Review pond readings', 'చెరువు విలువలను పరిశీలించండి'],
  reviewSub: ['Check values and units against the original report. Leave missing readings blank.', 'అసలు రిపోర్ట్‌తో విలువలు, యూనిట్లు సరిపోల్చండి. లేని విలువలను ఖాళీగా వదలండి.'],
  pondName: ['Pond name', 'చెరువు పేరు'], species: ['Species', 'జాతి'], date: ['Report date', 'రిపోర్ట్ తేదీ'],
  readings: ['Water readings', 'నీటి విలువలు'], saveReport: ['Save report', 'రిపోర్ట్ సేవ్ చేయండి'],
  confirmReadings: ['I checked these values and units against the report.', 'ఈ విలువలు, యూనిట్లను రిపోర్ట్‌తో సరిపోల్చాను.'],
  history: ['Report history', 'రిపోర్ట్ చరిత్ర'], edit: ['Edit', 'సవరించండి'], remove: ['Remove', 'తీసివేయండి'],
  noReports: ['No reports yet. Upload or enter your first report.', 'ఇంకా రిపోర్టులు లేవు. మొదటి రిపోర్ట్ నమోదు చేయండి.'],
  catalogSub: ['Compare products from different manufacturers.', 'వేర్వేరు తయారీదారుల ఉత్పత్తులను పోల్చండి.'],
  search: ['Search products or ingredients', 'ఉత్పత్తులు లేదా పదార్థాలను వెతకండి'], allTypes: ['All product types', 'అన్ని రకాలు'],
  noProducts: ['No products found.', 'ఉత్పత్తులు కనబడలేదు.'], deliveryNote: ['*For serviceable PIN codes and available stock. Confirm at checkout.', '*సేవా PIN కోడ్ మరియు నిల్వ ఆధారంగా. చెక్అవుట్‌లో నిర్ధారించండి.'],
  cartEmpty: ['Your cart is empty.', 'మీ కార్ట్ ఖాళీగా ఉంది.'], checkout: ['Delivery checkout', 'డెలివరీ చెక్అవుట్'],
  total: ['Total', 'మొత్తం'], customer: ['Customer name', 'కొనుగోలుదారు పేరు'], phone: ['Phone number', 'ఫోన్ నంబర్'],
  address: ['Delivery address', 'డెలివరీ చిరునామా'], pin: ['PIN code', 'పిన్ కోడ్'],
  cod: ['Cash on delivery', 'డెలివరీ సమయంలో చెల్లింపు'], placeOrder: ['Place order', 'ఆర్డర్ ఇవ్వండి'],
  orderPlaced: ['Order placed in this workspace.', 'ఈ కార్యస్థలంలో ఆర్డర్ నమోదైంది.'], orderId: ['Order', 'ఆర్డర్'],
  deliverBy: ['Estimated delivery by', 'అంచనా డెలివరీ తేదీ'], ordersSub: ['Track orders placed from this browser.', 'ఈ బ్రౌజర్‌లో ఇచ్చిన ఆర్డర్లను చూడండి.'],
  noOrders: ['No orders yet.', 'ఇంకా ఆర్డర్లు లేవు.'],
  sellerSub: ['Manage manufacturer listings, stock and delivery orders.', 'తయారీదారుల ఉత్పత్తులు, నిల్వ మరియు డెలివరీ ఆర్డర్లను నిర్వహించండి.'],
  inventory: ['Product inventory', 'ఉత్పత్తుల నిల్వ'], orderQueue: ['Order queue', 'ఆర్డర్ జాబితా'],
  addProduct: ['Add product', 'ఉత్పత్తి జోడించండి'], productNameEn: ['Product name in English', 'ఆంగ్లంలో ఉత్పత్తి పేరు'],
  productNameTe: ['Product name in Telugu', 'తెలుగులో ఉత్పత్తి పేరు'], ingredientsEn: ['Ingredients in English', 'ఆంగ్లంలో పదార్థాలు'],
  ingredientsTe: ['Ingredients in Telugu', 'తెలుగులో పదార్థాలు'], price: ['Price (₹)', 'ధర (₹)'],
  matchIssues: ['Select matching water issues', 'సరిపోలే నీటి సమస్యలను ఎంచుకోండి'],
  matchHint: ['Choose only tags supported by the manufacturer’s label. Matches require expert review.', 'తయారీదారు లేబుల్‌కు అనుగుణమైన అంశాలనే ఎంచుకోండి. నిపుణుల పరిశీలన అవసరం.'],
  labelEn: ['Label instructions in English', 'ఆంగ్ల లేబుల్ సూచనలు'], labelTe: ['Label instructions in Telugu', 'తెలుగు లేబుల్ సూచనలు'],
  active: ['Visible in marketplace', 'మార్కెట్‌లో చూపించండి'], save: ['Save', 'సేవ్'], cancel: ['Cancel', 'రద్దు'],
  confirm: ['Confirm', 'నిర్ధారించండి'], archive: ['Hide listing', 'లిస్టింగ్ దాచండి'],
  show: ['Show listing', 'లిస్టింగ్ చూపించండి'], hidden: ['Hidden', 'దాచబడింది'],
  settingsSub: ['Configure your farm workspace and delivery area.', 'వ్యవసాయ కార్యస్థలం, డెలివరీ ప్రాంతాన్ని సెట్ చేయండి.'],
  farmName: ['Farm name', 'వ్యవసాయ క్షేత్రం పేరు'], pins: ['Serviceable PIN codes', 'సేవా పిన్ కోడ్‌లు'],
  pinsHint: ['Separate 6-digit PIN codes with commas. Two-day estimates apply only to these areas.', '6 అంకెల పిన్ కోడ్‌లను కామాలతో వేరు చేయండి. ఈ ప్రాంతాలకే రెండు రోజుల అంచనా వర్తిస్తుంది.'],
  aiStatus: ['AI report reading', 'AI రిపోర్ట్ పఠనం'], configured: ['Configured', 'సిద్ధంగా ఉంది'], notConfigured: ['Not configured', 'సిద్ధం కాలేదు'],
  guideSub: ['How to use PondPilot and understand the screening results.', 'PondPilot వినియోగం, పరీక్ష ఫలితాల వివరణ.'],
  guide1: ['Upload a clear report or paste its text. Check every value and unit before saving.', 'స్పష్టమైన రిపోర్ట్ అప్‌లోడ్ చేయండి లేదా పాఠ్యం అతికించండి. సేవ్ చేసే ముందు విలువలు, యూనిట్లు పరిశీలించండి.'],
  guide2: ['Default screening bands apply to selected Vannamei readings. For fish and freshwater prawns, enter verified species targets or request specialist review.', 'డిఫాల్ట్ పరిధులు కొన్ని వనామీ విలువలకు వర్తిస్తాయి. చేపలు, మంచినీటి రొయ్యలకు నిర్ధారించిన జాతి లక్ష్యాలను నమోదు చేయండి లేదా నిపుణుడిని సంప్రదించండి.'],
  guide3: ['Catalog options use seller-entered label information, stock, price and your budget. Medicine matches require a veterinarian-confirmed indication and species.', 'కేటలాగ్ ఎంపికలు విక్రేత లేబుల్ సమాచారం, నిల్వ, ధర, మీ బడ్జెట్ ఆధారంగా ఉంటాయి. మందులకు పశువైద్యుడు నిర్ధారించిన కారణం, జాతి అవసరం.'],
  guide4: ['Check manufacturer directions and consult a qualified specialist before using medicines. Follow local rules for approved products.', 'మందులు వాడే ముందు తయారీదారు సూచనలు చూసి అర్హత కలిగిన నిపుణుడిని సంప్రదించండి. స్థానిక నియమాలు పాటించండి.'],
  guide5: ['Delivery is an estimate within 48 hours for configured PIN codes. Seller desk updates order status. This local prototype does not arrange shipping.', 'సేవా పిన్ కోడ్‌లకు 48 గంటల్లో డెలివరీ అంచనా. విక్రేత విభాగంలో ఆర్డర్ స్థితిని మార్చవచ్చు. ఈ స్థానిక నమూనా షిప్పింగ్ ఏర్పాటు చేయదు.'],
  guideSource: ['Screening reference', 'పరిధుల ఆధారం'], close: ['Close', 'మూసివేయండి'],
  status: ['Status', 'స్థితి'], noData: ['No data', 'సమాచారం లేదు'], dateLabel: ['Date', 'తేదీ'],
  orderStatus: ['Order status', 'ఆర్డర్ స్థితి'], saved: ['Saved successfully', 'విజయవంతంగా సేవ్ అయింది'],
  fileRequired: ['Choose a report file first.', 'ముందుగా రిపోర్ట్ ఫైల్ ఎంచుకోండి.'],
  textRequired: ['Paste report text first.', 'ముందుగా రిపోర్ట్ పాఠ్యం అతికించండి.'],
  confirmRemove: ['Remove this report?', 'ఈ రిపోర్ట్‌ను తీసివేయాలా?'],
  confirmArchive: ['Hide this product from the marketplace?', 'ఈ ఉత్పత్తిని మార్కెట్ నుంచి దాచాలా?'],
  processing: ['Reading report…', 'రిపోర్ట్ చదువుతోంది…'], source: ['Source', 'మూలం'],
  sampleProduct: ['Sample product', 'నమూనా ఉత్పత్తి'], unavailable: ['Unavailable', 'అందుబాటులో లేదు'],
  prawn: ['Prawns (other species)', 'ఇతర రొయ్యల జాతులు'], unit: ['Unit', 'యూనిట్'], result: ['Result', 'ఫలితం'],
  reference: ['Lab reference', 'ల్యాబ్ పరిమితి'], alternate: ['Other lab limit', 'ఇతర ల్యాబ్ పరిమితి'], method: ['Test method', 'పరీక్ష పద్ధతి'],
  reportedUnit: ['Other reported unit', 'ఇతర నివేదించిన యూనిట్'], labDetails: ['Lab details and targets', 'ల్యాబ్ వివరాలు, లక్ష్యాలు'],
  targetMin: ['Species target minimum', 'జాతికి కనిష్ఠ లక్ష్యం'], targetMax: ['Species target maximum', 'జాతికి గరిష్ఠ లక్ష్యం'],
  speciesTarget: ['Verified species target', 'నిర్ధారించిన జాతి లక్ష్యం'],
  targetSource: ['Species target source', 'జాతి లక్ష్యాల ఆధారం'],
  targetsConfirmed: ['I verified the entered targets apply to this species and these units.', 'నమోదు చేసిన లక్ష్యాలు ఈ జాతి, యూనిట్లకు వర్తిస్తాయని నిర్ధారించాను.'],
  targetHint: ['Lab limits are recorded as reported. Drinking-water limits do not establish pond targets. Enter verified species targets separately.', 'ల్యాబ్ పరిమితులు నివేదించినట్లే నమోదు అవుతాయి. తాగునీటి పరిమితులు చెరువు లక్ష్యాలు కావు. నిర్ధారించిన జాతి లక్ష్యాలను విడిగా నమోదు చేయండి.'],
  customTests: ['Additional tests', 'అదనపు పరీక్షలు'], addTest: ['Add another test', 'మరో పరీక్ష జోడించండి'],
  sampleLab: ['Load supplied test example', 'అందించిన పరీక్ష ఉదాహరణను లోడ్ చేయండి'],
  sampleFish: ['Example fish report', 'చేపల నమూనా నివేదిక'], samplePrawn: ['Example prawn report', 'రొయ్యల నమూనా నివేదిక'],
  testName: ['Test name', 'పరీక్ష పేరు'], removeTest: ['Remove test', 'పరీక్ష తొలగించండి'],
  monitoring: ['Tests this product measures', 'ఈ ఉత్పత్తి కొలిచే పరీక్షలు'], monitoringTag: ['Monitoring equipment', 'పర్యవేక్షణ పరికరం'],
  materials: ['Ingredients / materials', 'పదార్థాలు / సామగ్రి'],
  solution: ['Solution report', 'పరిష్కార నివేదిక'], solutionSub: ['Review water findings and compare catalog options within your budget.', 'నీటి ఫలితాలను పరిశీలించి మీ బడ్జెట్‌లో ఉత్పత్తులను పోల్చండి.'],
  openSolution: ['View solution report', 'పరిష్కార నివేదిక చూడండి'], selectReport: ['Select report', 'నివేదిక ఎంచుకోండి'],
  screening: ['Screening summary', 'పరీక్ష సారాంశం'], aiSummary: ['AI summary', 'AI సారాంశం'],
  aiGenerating: ['Generating AI summary…', 'AI సారాంశం తయారవుతోంది…'], retryAi: ['Generate AI summary', 'AI సారాంశం తయారు చేయండి'],
  aiUnavailable: ['AI summaries require the optional server and API key. The screening summary is available here.', 'AI సారాంశాలకు ఐచ్ఛిక సర్వర్, API కీ అవసరం. పరీక్ష సారాంశం ఇక్కడ అందుబాటులో ఉంది.'],
  urgentSummary: ['Low oxygen needs prompt attention.', 'తక్కువ ఆక్సిజన్‌పై వెంటనే శ్రద్ధ వహించండి.'],
  flaggedSummary: ['Some readings fall outside the screening bands.', 'కొన్ని విలువలు పరీక్ష పరిధుల బయట ఉన్నాయి.'],
  reviewSummary: ['Some readings need specialist review.', 'కొన్ని విలువలకు నిపుణుల పరిశీలన అవసరం.'],
  goodSummary: ['The assessed readings are within the screening bands.', 'పరిశీలించిన విలువలు పరీక్ష పరిధుల్లో ఉన్నాయి.'],
  noAssessment: ['There are no assessed readings for this report.', 'ఈ నివేదికలో పరిశీలించిన విలువలు లేవు.'],
  nextSteps: ['Suggested next steps', 'సూచించిన తదుపరి చర్యలు'], observations: ['Observations', 'పరిశీలనలు'],
  oxygenStep: ['Check and increase mechanical aeration promptly. Recheck oxygen and contact a qualified specialist.', 'యాంత్రిక ఏరేషన్‌ను వెంటనే పరిశీలించి పెంచండి. ఆక్సిజన్‌ను మళ్లీ పరీక్షించి నిపుణుడిని సంప్రదించండి.'],
  waterStep: ['Confirm flagged readings and units with the lab. Review pond conditions with an aquaculture specialist before adjusting them.', 'గుర్తించిన విలువలు, యూనిట్లను ల్యాబ్‌తో నిర్ధారించండి. మార్పులకు ముందు నిపుణుడితో చెరువు పరిస్థితులను పరిశీలించండి.'],
  reviewStep: ['Ask a specialist to interpret unsupported units or species without established screening bands.', 'ఇతర యూనిట్లు లేదా జాతుల విలువలను నిపుణుడితో పరిశీలించండి.'],
  monitorStep: ['Continue routine monitoring and compare future readings with this report.', 'క్రమంగా పర్యవేక్షించి తదుపరి విలువలను ఈ నివేదికతో పోల్చండి.'],
  budget: ['Maximum budget per pack (₹)', 'ప్యాక్‌కు గరిష్ఠ బడ్జెట్ (₹)'],
  ingredientFilter: ['Preferred ingredient (optional)', 'కావలసిన పదార్థం (ఐచ్ఛికం)'],
  catalogOptions: ['Catalog options', 'కేటలాగ్ ఎంపికలు'],
  optionsNote: ['Options use seller-entered tags, ingredients, stock and price for one pack. Monitoring equipment measures listed tests. Verify suitability with a specialist.', 'ఎంపికలు విక్రేత అంశాలు, పదార్థాలు, నిల్వ, ఒక ప్యాక్ ధర ఆధారంగా ఉంటాయి. పర్యవేక్షణ పరికరాలు జాబితాలోని పరీక్షలను కొలుస్తాయి. నిపుణుడితో అనుకూలతను నిర్ధారించండి.'],
  noOptions: ['No matching products within this budget and filter.', 'ఈ బడ్జెట్, ఎంపికలకు సరిపోలే ఉత్పత్తులు లేవు.'],
  diagnosis: ['Veterinarian-confirmed indication (optional)', 'పశువైద్యుడు నిర్ధారించిన కారణం (ఐచ్ఛికం)'],
  vetConfirm: ['A veterinarian confirmed this indication for this species.', 'ఈ జాతికి ఈ కారణాన్ని పశువైద్యుడు నిర్ధారించారు.'],
  vetNote: ['Enter the exact label indication and species. If the report species name is blank, Vannamei shrimp is used for Vannamei. Verify local approval and withdrawal requirements with the veterinarian.', 'లేబుల్‌లోని ఖచ్చితమైన కారణం, జాతిని నమోదు చేయండి. వనామీ జాతి పేరు ఖాళీగా ఉంటే Vannamei shrimp వాడబడుతుంది. స్థానిక అనుమతులు, విరామ కాలాన్ని పశువైద్యుడితో నిర్ధారించండి.'],
  labelIndications: ['Label indications, separated by commas', 'లేబుల్ సూచనలు, కామాలతో వేరు చేయండి'],
  labelSpecies: ['Label species, separated by commas', 'లేబుల్ జాతులు, కామాలతో వేరు చేయండి'],
  speciesDetail: ['Exact species name', 'ఖచ్చితమైన జాతి పేరు'],
  vetOrder: ['A veterinarian has reviewed and approved the medicines in this order.', 'ఈ ఆర్డర్‌లోని మందులను పశువైద్యుడు పరిశీలించి ఆమోదించారు.'],
  aiSaveNotice: ['After saving, species, verified readings and confirmed targets are sent to OpenAI for a summary.', 'సేవ్ చేసిన తర్వాత జాతి, నిర్ధారించిన విలువలు, లక్ష్యాలు AI సారాంశం కోసం OpenAIకి పంపబడతాయి.'],
  aiCaution: ['AI summaries can contain errors. Verify readings and recommendations with a qualified specialist.', 'AI సారాంశాల్లో తప్పులు ఉండవచ్చు. విలువలు, సూచనలను అర్హత కలిగిన నిపుణుడితో నిర్ధారించండి.']
};
const categoryTe = ['నీటి కండిషనర్', 'ఖనిజ సప్లిమెంట్', 'చెరువు సంరక్షణ', 'పశువైద్య మందు', 'ఇతర', 'నీటి పరీక్ష', 'ఏరేషన్ పరికరాలు'];
const statusTe = { New: 'కొత్తది', Confirmed: 'నిర్ధారించబడింది', Shipped: 'పంపబడింది', Delivered: 'డెలివరీ అయింది', Cancelled: 'రద్దయింది' };
Object.assign(words, {
  feeds: ['Feeds', 'ఫీడ్‌లు'], feedsSub: ['Browse feed specifications and prices for fish and prawns.', 'చేపలు, రొయ్యల ఫీడ్ వివరాలు మరియు ధరలు చూడండి.'],
  consultations: ['Doctor consultation', 'పశువైద్య సంప్రదింపు'], consultationSub: ['Request an aquatic veterinarian consultation and track its status.', 'జల పశువైద్య సంప్రదింపును కోరండి, స్థితిని చూడండి.'],
  requestConsultation: ['Request consultation', 'సంప్రదింపు కోరండి'], myConsultations: ['My requests', 'నా అభ్యర్థనలు'],
  consultationDesk: ['Consultation desk', 'సంప్రదింపు డెస్క్'], contactName: ['Contact name', 'సంప్రదింపు పేరు'],
  preferredDate: ['Preferred date (optional)', 'కావలసిన తేదీ (ఐచ్ఛికం)'], timePreference: ['Time preference', 'సమయ ప్రాధాన్యం'],
  consultationReason: ['Reason / symptoms observed', 'కారణం / గమనించిన లక్షణాలు'], linkedReport: ['Link a report (optional)', 'రిపోర్ట్ జోడించండి (ఐచ్ఛికం)'],
  pond: ['Pond / farm', 'చెరువు / ఫారం'], feedSpecies: ['Suitable species, comma separated', 'అనువైన జాతులు, కామాలతో వేరు చేయండి'],
  feedStage: ['Life stage', 'జీవిత దశ'], feedForm: ['Feed form', 'ఫీడ్ రూపం'], proteinPercent: ['Protein (%)', 'ప్రోటీన్ (%)'],
  pelletMm: ['Pellet size (mm)', 'పెల్లెట్ పరిమాణం (mm)'], feedFilter: ['Filter by species', 'జాతి ప్రకారం వెతకండి'],
  consultationHint: ['The desk must confirm an appointment. For urgent animal health concerns, contact a local aquatic veterinarian directly.', 'అపాయింట్‌మెంట్‌ను డెస్క్ నిర్ధారించాలి. అత్యవసర సమస్యలకు స్థానిక జల పశువైద్యుడిని సంప్రదించండి.'],
  clinician: ['Clinician name', 'వైద్యుని పేరు'], appointment: ['Appointment time', 'అపాయింట్‌మెంట్ సమయం'],
  deskNote: ['Desk note', 'డెస్క్ గమనిక'], updateRequest: ['Update request', 'అభ్యర్థన నవీకరించండి'],
  noRequests: ['No consultation requests yet.', 'ఇంకా సంప్రదింపు అభ్యర్థనలు లేవు.'],
  noFeeds: ['No feeds match these filters.', 'ఈ ఫిల్టర్‌లకు సరిపోయే ఫీడ్‌లు లేవు.'],
  Scheduled: ['Scheduled', 'షెడ్యూల్ అయింది'], Completed: ['Completed', 'పూర్తయింది']
});
const navKeys = ['overview', 'analyzer', 'solution', 'catalog', 'feeds', 'consultations', 'orders', 'seller', 'settings', 'guide'];
const navIcons = { overview: 'overview', analyzer: 'scan', solution: 'file', catalog: 'shop', feeds: 'layers', consultations: 'help', orders: 'orders', seller: 'box', settings: 'settings', guide: 'help' };
const state = {
  lang: localStorage.getItem('pond-lang') === 'te' ? 'te' : 'en',
  view: 'overview', data: null, cart: readLocal('pond-cart', {}), orderIds: readLocal('pond-order-ids', []),
  menu: false, analyzerTab: 'upload', draft: null, selectedFile: null, pasted: '',
  importedText: '', importWarnings: [], useAi: false,
  importSamples: [], importSampleIndex: 0,
  sellerTab: 'inventory', search: '', category: '', modal: null, busy: false,
  solutionReportId: '', solutionBudget: readLocal('pond-solution-budget', 1000), solutionIngredient: '',
  solutionDiagnosis: '', vetConfirmed: false, solutionLoading: new Set(), solutionErrors: {},
  feedSpecies: '', feedStage: '', feedBudget: '', consultationReportId: '',
  consultationIds: readLocal('pond-consultation-ids', []), myConsultations: [], consultationQueue: []
};
function readLocal(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function t(key) { return words[key]?.[state.lang === 'te' ? 1 : 0] || key; }
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
function localized(obj, base) {
  return state.lang === 'te' ? (obj[base + 'Te'] || obj[base + 'En'] || '') : (obj[base + 'En'] || obj[base + 'Te'] || '');
}
function categoryName(category) { return state.lang === 'te' ? (category === 'Aquaculture feed' ? 'ఆక్వా ఫీడ్' : categoryTe[CATEGORIES.indexOf(category)] || category) : category; }
function issueName(issue) { return ISSUE_LABELS[issue]?.[state.lang === 'te' ? 1 : 0] || issue; }
function speciesName(species) { return t(species === 'vannamei' ? 'shrimp' : species === 'fish' ? 'fish' : species === 'prawn' ? 'prawn' : 'other'); }
function statusName(status) { return state.lang === 'te' ? (statusTe[status] || words[status]?.[1] || status) : status; }
function dateText(value, time = false) {
  if (!value) return '';
  const date = new Date(value.length === 10 ? value + 'T12:00:00' : value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(state.lang === 'te' ? 'te-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric', ...(time ? { hour: 'numeric', minute: '2-digit' } : {}) });
}
function money(value) { return '₹' + Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 }); }
function button(label, action, symbol = '', style = 'btn-outline', extra = '') {
  return '<button type="button" class="btn ' + style + '" data-action="' + action + '" ' + extra + '>' + (symbol ? icon(symbol) : '') + esc(label) + '</button>';
}
function navButton(view) {
  return '<button class="nav-item ' + (state.view === view ? 'active' : '') + '" data-nav="' + view + '" ' + (state.view === view ? 'aria-current="page"' : '') + '>' + icon(navIcons[view]) + esc(t(view)) + '</button>';
}
function badge(level, label = t(level)) {
  return '<span class="badge badge-' + level + '"><span class="status-dot"></span>' + esc(label) + '</span>';
}
function heading(title, subtitle) {
  return '<div class="page-heading"><div><h1>' + esc(title) + '</h1><p>' + esc(subtitle) + '</p></div></div>';
}
function shell(content) {
  const count = Object.values(state.cart).reduce((a, b) => a + Number(b || 0), 0);
  return '<div class="shell"><div class="mobile-scrim ' + (state.menu ? 'show' : '') + '" data-action="menu"></div>' +
    '<aside class="sidebar ' + (state.menu ? 'open' : '') + '"><div class="brand"><div class="brand-mark">' + logo + '</div><div><div class="brand-name">PondPilot</div><div class="brand-sub">' + esc(t('farmWorkspace')) + '</div></div></div>' +
    '<div class="nav-caption">' + esc(t('navMain')) + '</div><nav class="nav-group">' + ['overview', 'analyzer', 'solution', 'catalog', 'feeds', 'consultations', 'orders'].map(navButton).join('') + '</nav>' +
    '<div class="nav-divider"></div><div class="nav-caption">' + esc(t('navTools')) + '</div><nav class="nav-group">' + ['seller', 'settings', 'guide'].map(navButton).join('') + '</nav>' +
    '<div class="sidebar-bottom"><button class="farm-tile" data-nav="settings"><span class="farm-avatar">' + icon('farm') + '</span><span><strong>' + esc(state.data.settings.farmName) + '</strong><small>' + esc(t('local')) + '</small></span>' + icon('chevron') + '</button></div></aside>' +
    '<div class="workspace"><header class="topbar"><div class="row"><button class="icon-button mobile-menu" data-action="menu" aria-label="Menu">' + icon('menu') + '</button>' +
    '<div class="crumb"><span>' + esc(t('workspace')) + '</span>' + icon('chevron') + '<strong>' + esc(t(state.view)) + '</strong></div></div>' +
    '<div class="top-actions"><div class="language-switch" aria-label="Language">' + icon('globe') +
    '<button data-lang="en" class="' + (state.lang === 'en' ? 'selected' : '') + '">English</button><button data-lang="te" class="' + (state.lang === 'te' ? 'selected' : '') + '">తెలుగు</button></div>' +
    '<button class="icon-button" data-action="cart" aria-label="' + esc(t('cart')) + '">' + icon('cart') + (count ? '<span class="cart-count">' + count + '</span>' : '') + '</button></div></header>' +
      '<main class="content">' + (globalThis.PondHostedMode ? '<div class="hosted-notice" role="note">' +
        esc(state.lang === 'te' ? 'ఆన్‌లైన్ డెమో. ఈ కార్యస్థలం సందర్శకులందరికీ ఉమ్మడిగా ఉంటుంది. వ్యక్తిగత సమాచారం నమోదు చేయవద్దు.' :
          'Online demo · This workspace is shared with all visitors. Avoid entering private information.') + '</div>' : '') +
      content + '</main></div></div>';
}

function productArt(product) {
  const index = Math.max(0, CATEGORIES.indexOf(product.category)) % 3;
  const colors = [
    ['#6bbca0', '#21816e', '#d9f2de', '#155a4e'],
    ['#82b4d0', '#397eac', '#d8eaf8', '#22577e'],
    ['#d8b46f', '#ad7936', '#f7e7bf', '#80551d']
  ][index];
  return '<div class="product-art art-' + index + '"><svg viewBox="0 0 80 88" aria-hidden="true">' +
    '<ellipse cx="40" cy="80" rx="27" ry="4" fill="#193a3930"/>' +
    '<path d="M21 9h36l4 8 3 56-5 6H19l-4-5 4-57z" fill="' + colors[0] + '" stroke="' + colors[3] + '" stroke-width="1"/>' +
    '<path d="m57 9 4 8 3 56-5 6-2-9 1-50-4-6z" fill="' + colors[1] + '"/>' +
    '<path d="M21 9h36l-3 7H19z" fill="' + colors[2] + '"/><path d="M20 12h34m-35 5h36" stroke="' + colors[1] + '" stroke-width="1"/>' +
    '<path d="M17 30h40l1 30H16z" fill="' + colors[2] + '"/>' +
    '<path d="M18 55c8-5 13 4 22 0s12 2 18-1v7H16z" fill="' + colors[0] + '"/>' +
    '<path d="M17 61c9-6 15 3 24-1s12 2 17-1l1 13H16z" fill="' + colors[1] + '"/>' +
    '<path d="M36 34c-1.8 3-5 6-5 8.5a5 5 0 0 0 10 0c0-2.5-3.2-5.5-5-8.5z" fill="' + colors[1] + '"/>' +
    '<path d="M24 49h24m-20 3h16" stroke="' + colors[3] + '" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>' +
    '<path d="M20 75h36" stroke="' + colors[3] + '" stroke-width="1" opacity=".6"/></svg></div>';
}
function productCard(p, matched = false) {
  const name = localized(p, 'name');
  return '<article class="product-card"><div class="product-main">' + productArt(p) +
    '<div class="product-info"><button class="text-title" data-action="product" data-id="' + esc(p.id) + '"><h3>' + esc(name) + '</h3></button>' +
    '<div class="product-maker">' + esc(p.maker) + ' · ' + esc(p.pack) + '</div>' +
    '<p class="ingredients">' + esc(t('materials')) + ' · ' + esc(localized(p, 'ingredients')) + '</p>' +
    (p.feed ? '<p class="subtext">' + esc(p.feed.species.join(', ') + ' · ' + p.feed.stage + ' · ' + p.feed.form) + '</p>' : '') +
    (p.measured?.length ? '<p class="subtext">' + esc(p.measured.map(id => FIELDS.find(f => f.id === id)).filter(Boolean)
      .map(f => state.lang === 'te' ? f.te : f.en).join(', ')) + '</p>' : '') +
    '<div class="product-tags">' + (p.category === 'Veterinary medicine' ? badge('review', t('vet')) : p.measured?.length ? badge('neutral', t('monitoringTag')) : matched ? (p.matched || []).slice(0, 2).map(i => badge('neutral', issueName(i))).join('') : badge('neutral', categoryName(p.category))) +
    (p.sample ? badge('neutral', t('sample')) : '') + '</div></div></div>' +
    '<div class="product-footer"><div><div class="price">' + money(p.price) + ' <small>/ ' + esc(p.pack) + '</small></div>' +
    '<div class="delivery">' + icon('truck') + esc(t('delivery')) + '</div></div>' +
    button(t('addCart'), 'add-cart', 'plus', 'btn-primary', 'data-id="' + esc(p.id) + '" ' + (p.stock < 1 ? 'disabled' : '')) + '</div></article>';
}
function metricCard(field, report, index) {
  const reading = report.readings?.[field.id] || {};
  const result = evaluate(field, reading, report.species, report.targetsConfirmed);
  const tone = ['blue', 'teal', 'purple', 'sand'][index % 4];
  const customBand = report.targetsConfirmed && (reading.min || reading.max);
  const canShowBand = report.species === 'vannamei' && result.level !== 'review' && result.level !== 'unassessed' && field.band;
  const band = customBand ? (reading.min || '—') + '–' + (reading.max || '—') : canShowBand ? field.band[0] + '–' + field.band[1] : '';
  return '<article class="metric-card"><div class="metric-top"><div class="metric-icon tone-' + tone + '">' + icon(field.icon) + '</div>' +
    '<span class="metric-label">' + esc(state.lang === 'te' ? field.te : field.en) + '</span></div>' +
    '<div class="metric-value"><strong>' + esc(reading.value || '—') + '</strong><span>' + esc(reading.value ? reading.unit : '') + '</span></div>' +
    '<div class="metric-foot">' + badge(result.level) + (band ? '<small>' + esc(band) + '</small>' : '') + '</div></article>';
}
function resultsTable(report) {
  const rows = FIELDS.filter(f => report.readings?.[f.id]?.value).map(f => ({
    name: state.lang === 'te' ? f.te : f.en, ...report.readings[f.id],
    level: evaluate(f, report.readings[f.id], report.species, report.targetsConfirmed).level
  })).concat((report.customTests || []).map(r => ({ ...r, level: 'review' })));
  if (!rows.length) return '';
  return (report.targetsConfirmed ? '<p class="subtext">' + esc(t('targetSource') + ' · ' + report.targetSource) + '</p>' : '') +
    '<div class="table-wrap section"><table class="results-table"><thead><tr>' +
    ['testName', 'result', 'unit', 'status', 'reference', 'alternate', 'method', 'speciesTarget'].map(k => '<th>' + esc(t(k)) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(r => '<tr><td><strong>' + esc(r.name) + '</strong></td><td>' + esc(r.value) +
      '</td><td>' + esc(r.unit === 'Unknown' ? (r.reportedUnit || 'Unknown') : r.unit || '—') + '</td><td>' + badge(r.level) +
      '</td><td>' + esc(r.reference || '—') + '</td><td>' + esc(r.alternate || '—') + '</td><td>' + esc(r.method || '—') +
      '</td><td>' + esc(report.targetsConfirmed && (r.min || r.max) ? (r.min || '—') + '–' + (r.max || '—') : '—') + '</td></tr>').join('') +
    '</tbody></table></div>';
}
function reportNotice(report) {
  const results = FIELDS.map(f => evaluate(f, report.readings?.[f.id], report.species, report.targetsConfirmed));
  if (results.some(r => r.level === 'urgent')) {
    return '<div class="notice">' + icon('alert') + '<div><strong>' + esc(t('urgentTitle')) + '</strong><p>' + esc(t('urgentBody')) + '</p></div></div>';
  }
  if (results.some(r => ['low', 'high', 'review'].includes(r.level))) {
    return '<div class="notice">' + icon('alert') + '<div><strong>' + esc(t('flaggedTitle')) + '</strong><p>' + esc(t('flaggedBody')) + '</p></div></div>';
  }
  return '';
}
function selectedSolutionReport() {
  const selected = state.data?.reports.find(r => r.id === state.solutionReportId);
  if (selected) return selected;
  if (state.solutionReportId) {
    state.solutionReportId = ''; state.solutionDiagnosis = ''; state.vetConfirmed = false;
  }
  const latest = state.data?.reports[0];
  if (latest) state.solutionReportId = latest.id;
  return latest;
}
function solutionProducts(report) {
  const products = recommendProducts(report, state.data.products, {
    budget: state.solutionBudget, ingredient: state.solutionIngredient,
    diagnosis: state.solutionDiagnosis, vetConfirmed: state.vetConfirmed
  });
  return products.length ? '<div class="product-grid">' + products.map(p => productCard(p, true)).join('') + '</div>' :
    '<div class="empty">' + esc(t('noOptions')) + '</div>';
}
function screeningSummary(report) {
  const levels = screeningContext(report).readings.map(r => r.level);
  const urgent = levels.includes('urgent');
  const flagged = levels.some(l => l === 'low' || l === 'high');
  const review = levels.includes('review');
  const assessed = levels.some(l => ['urgent', 'low', 'high', 'good'].includes(l));
  const summary = urgent ? 'urgentSummary' : flagged ? 'flaggedSummary' : review ? 'reviewSummary' : assessed ? 'goodSummary' : 'noAssessment';
  return { summary: t(summary), nextSteps: screeningSteps(report).map(t) };
}
function solutionView() {
  const report = selectedSolutionReport();
  const title = heading(t('solution'), t('solutionSub'));
  if (!report) return title + '<div class="empty">' + esc(t('noReports')) + '<div class="form-actions">' +
    button(t('uploadReport'), 'new-report', 'upload', 'btn-primary') + '</div></div>';
  const key = report.id + ':' + state.lang;
  const ai = report.aiSolutions?.[state.lang];
  const fallback = screeningSummary(report);
  const lines = values => '<ul class="solution-list">' + values.map(v => '<li>' + esc(v) + '</li>').join('') + '</ul>';
  return title + '<section class="panel"><label class="field"><span>' + esc(t('selectReport')) + '</span>' +
    '<select id="solution-report">' + state.data.reports.map(r => '<option value="' + esc(r.id) + '" ' + (r.id === report.id ? 'selected' : '') + '>' +
      esc(r.name + ' · ' + (r.speciesDetail || speciesName(r.species)) + ' · ' + dateText(r.date)) + '</option>').join('') + '</select></label></section>' +
    '<section class="panel section"><div class="section-head"><h2>' + esc(t(ai ? 'aiSummary' : 'screening')) + '</h2>' +
    (state.data.aiEnabled && !ai ? button(t(state.solutionLoading.has(key) ? 'aiGenerating' : 'retryAi'), 'generate-solution', 'spark', 'btn-outline', state.solutionLoading.has(key) ? 'disabled' : '') : '') + '</div>' +
    '<p>' + esc(ai?.summary || fallback.summary) + '</p>' +
    (ai?.observations?.length ? '<h3>' + esc(t('observations')) + '</h3>' + lines(ai.observations) : '') +
    '<h3>' + esc(t('nextSteps')) + '</h3>' + lines(ai?.nextSteps?.length ? ai.nextSteps.filter(s => screeningSteps(report).includes(s)).map(t) : fallback.nextSteps) +
    (ai ? '<p class="subtext">' + esc(t('aiCaution')) + '</p>' : '') +
    (state.solutionErrors[key] ? '<p class="notice">' + esc(state.solutionErrors[key]) + '</p>' : '') +
    (!state.data.aiEnabled && !ai ? '<p class="subtext">' + esc(t('aiUnavailable')) + '</p>' : '') +
    reportNotice(report) + resultsTable(report) + '<div class="form-actions">' +
    button(t('requestConsultation'), 'request-consultation', 'help', 'btn-outline', 'data-id="' + esc(report.id) + '"') + '</div></section>' +
    '<section class="panel section"><h2>' + esc(t('catalogOptions')) + '</h2><p class="subtext">' + esc(t('optionsNote')) + '</p>' +
    '<div class="form-grid section">' + field(t('budget'), 'solutionBudget', state.solutionBudget, 'number', 'id="solution-budget" min="0.01" step="0.01"') +
    field(t('ingredientFilter'), 'solutionIngredient', state.solutionIngredient, 'text', 'id="solution-ingredient" maxlength="100"') +
    field(t('diagnosis'), 'solutionDiagnosis', state.solutionDiagnosis, 'text', 'id="solution-diagnosis" maxlength="100"') +
    '<label class="check-label"><input type="checkbox" id="vet-confirmed" ' + (state.vetConfirmed ? 'checked' : '') + '>' + esc(t('vetConfirm')) + '</label></div>' +
    '<p class="subtext">' + esc(t('vetNote')) + '</p></section>' +
    '<div id="solution-products" class="section">' + solutionProducts(report) + '</div>';
}
async function ensureSolution(force = false) {
  const report = selectedSolutionReport();
  if (!report || !state.data.aiEnabled || report.aiSolutions?.[state.lang]) return;
  const language = state.lang, key = report.id + ':' + language;
  if (state.solutionLoading.has(key) || (!force && state.solutionErrors[key])) return;
  const snapshot = JSON.stringify(screeningContext(report));
  state.solutionLoading.add(key); delete state.solutionErrors[key];
  if (state.view === 'solution') render();
  try {
    const result = await api('/api/solution', 'POST', { reportId: report.id, language });
    const current = state.data.reports.find(r => r.id === report.id);
    if (current && JSON.stringify(screeningContext(current)) === snapshot)
      current.aiSolutions = { ...(current.aiSolutions || {}), [language]: result };
  } catch (error) { state.solutionErrors[key] = error.message || 'AI summary could not be generated.'; }
  finally {
    state.solutionLoading.delete(key);
    if (state.view === 'solution') render();
  }
}
async function openSolution(id, generate = false) {
  if (state.solutionReportId !== id) {
    state.solutionDiagnosis = ''; state.vetConfirmed = false;
  }
  state.solutionReportId = id; state.modal = null;
  await navigate('solution');
  if (generate) await ensureSolution();
}
function updateSolutionProducts() {
  const root = document.getElementById('solution-products');
  const report = selectedSolutionReport();
  if (root && report) root.innerHTML = solutionProducts(report);
}
function overview() {
  const report = state.data.reports[0];
  const hero = '<section class="hero"><div class="hero-art" aria-hidden="true"></div><div class="hero-copy">' +
    '<div class="eyebrow">' + icon('spark') + esc(t('aiReports')) + '</div><h2>' + esc(t('heroTitle')) + '</h2><p>' + esc(t('heroSub')) + '</p>' +
    button(t('uploadReport'), 'new-report', 'upload', 'btn-light') + '</div></section>';
  let latest;
  if (!report) latest = '<section class="section"><h2>' + esc(t('latest')) + '</h2><div class="empty">' + esc(t('noReports')) + '</div></section>';
  else {
    const matches = recommendProducts(report, state.data.products, { budget: state.solutionBudget });
    latest = '<section class="section"><div class="section-head"><div><div class="section-title"><h2>' + esc(t('latest')) + '</h2>' +
      (report.source === 'sample' ? badge('neutral', t('sampleData')) : '') + '</div>' +
      '<p>' + esc(report.name) + ' · ' + esc(speciesName(report.species)) + ' · ' + esc(dateText(report.date)) + '</p></div>' +
      '<div class="row">' + button(t('viewReport'), 'view-report', 'file', 'btn-outline', 'data-id="' + esc(report.id) + '"') +
      button(t('openSolution'), 'open-solution', 'spark', 'btn-primary', 'data-id="' + esc(report.id) + '"') + '</div></div>' +
      '<div class="metric-grid">' + FIELDS.slice(0, 4).map((f, i) => metricCard(f, report, i)).join('') + '</div>' + reportNotice(report) + '</section>' +
      '<section class="section"><div class="section-head"><div><div class="section-title"><h2>' + esc(t('matches')) + '</h2>' +
      '<span class="badge badge-neutral">' + matches.length + '</span></div><p>' + esc(t('matchesSub')) + '</p></div>' +
      button(t('browse'), 'browse', 'arrow', 'btn-quiet') + '</div>' +
      (matches.length ? '<div class="product-grid">' + matches.map(p => productCard(p, true)).join('') + '</div>' : '<div class="empty">' + esc(t('noMatches')) + '</div>') +
      '<p class="subtext" style="margin-top:10px">' + esc(t('deliveryNote')) + '</p></section>';
  }
  return heading(t('overview'), t('overviewSub')) + hero + latest;
}
function newDraft() {
  return { name: '', species: 'vannamei', speciesDetail: '', date: new Date().toISOString().slice(0, 10), readings: emptyReadings(),
    customTests: [], targetsConfirmed: false, targetSource: '', source: 'manual' };
}
function sampleLabDraft() {
  const draft = newDraft();
  draft.name = 'Water test example'; draft.species = 'other'; draft.source = 'text';
  const rows = [
    ['color', '1', '5 max.', '15 max.', 'IS: 3025 (P-4)'], ['odour', 'Agreeable', 'Agreeable', 'Agreeable', 'IS: 3025 (P-5)'],
    ['turbidity', '0.2', '1 max.', '5 max.', 'IS: 3025 (P-10)'], ['ph', '7.86', '6.5–8.5', 'No Relaxation', 'IS: 3025 (P-11)'],
    ['hardness', '865', '200 max.', '600 max.', 'IS: 3025 (P-21)'], ['calcium', '188.4', '75 max.', '200 max.', 'IS: 3025 (P-40)'],
    ['iron', '0.032', '1 max.', '-', 'IS: 3025 (P-53)'], ['magnesium', '96.0', '30 max.', '100 max.', 'IS: 3025 (P-46)'],
    ['chloride', '1159.6', '250 max.', '1000 max.', 'IS: 3025 (P-32)'], ['chlorine', 'Nil', '0.2 max.', '1 Max', 'IS: 3025 (P-26)'],
    ['sulfate', '518.8', '200 max.', '400 max.', 'IS: 3025 (P-24)'], ['alkalinity', '184', '200 max.', '600 max.', 'IS: 3025 (P-23)'],
    ['fluoride', '0.038', '1 max.', '1.5 max.', 'IS: 3025 (P-60)'], ['tds', '2968', '500 max.', '2000 max.', 'IS: 3025 (P-16)'],
    ['coliform', 'Absent', 'Not detectable in 100 mL', 'Not detectable in 100 mL', 'IS: 1622'],
    ['ecoli', 'Absent', 'Not detectable in 100 mL', 'Not detectable in 100 mL', '']
  ];
  for (const [id, value, reference, alternate, method] of rows) draft.readings[id] = {
    ...draft.readings[id], value, reference, alternate, method
  };
  draft.readings.alkalinity.unit = 'mg/L as CaCO3';
  return draft;
}
function sampleDraft() {
  const draft = newDraft();
  draft.name = 'Pond A';
  draft.readings.ph.value = '7.2';
  draft.readings.oxygen.value = '3.6';
  draft.readings.ammonia.value = '0.8';
  draft.readings.alkalinity.value = '75';
  draft.readings.temperature.value = '29';
  draft.readings.salinity.value = '18';
  return draft;
}
function sampleSpeciesDraft(species) {
  const draft = newDraft();
  draft.name = species === 'fish' ? 'Fish pond example' : 'Prawn pond example';
  draft.species = species;
  draft.speciesDetail = species === 'fish' ? 'Nile tilapia' : 'Giant freshwater prawn';
  draft.readings.ph.value = '7.6'; draft.readings.oxygen.value = '5.2';
  draft.readings.temperature.value = '29'; draft.readings.alkalinity.value = '110';
  draft.readings.ammonia.value = '0.3'; draft.readings.nitrite.value = '0.1';
  draft.readings.hardness.value = '120';
  return draft;
}
function field(label, name, value = '', type = 'text', extra = '') {
  return '<label class="field"><span>' + esc(label) + '</span><input type="' + type + '" name="' + name + '" value="' + esc(value) + '" ' + extra + '></label>';
}
function textField(label, name, value = '', extra = '') {
  return '<label class="field"><span>' + esc(label) + '</span><textarea name="' + name + '" ' + extra + '>' + esc(value) + '</textarea></label>';
}
function selectField(label, name, value, options) {
  return '<label class="field"><span>' + esc(label) + '</span><select name="' + name + '">' +
    options.map(([v, text]) => '<option value="' + esc(v) + '" ' + (v === value ? 'selected' : '') + '>' + esc(text) + '</option>').join('') + '</select></label>';
}
function readingInput(f, d) {
  const r = d.readings?.[f.id] || { value: '', unit: f.unit };
  const details = ['reference', 'alternate', 'method', 'min', 'max', 'reportedUnit'].some(k => r[k]);
  return '<div class="reading-input"><label class="field"><span>' + esc(state.lang === 'te' ? f.te : f.en) + '</span>' +
    '<span class="row"><input class="unit-select" name="' + f.id + '" value="' + esc(r.value) + '" placeholder="—">' +
    (f.units.length > 1 ? '<select class="unit-select" name="' + f.id + '_unit" aria-label="' + esc(f.en) + ' unit">' +
      f.units.map(u => '<option ' + (u === r.unit ? 'selected' : '') + '>' + esc(u) + '</option>').join('') + '</select>' : '') + '</span></label>' +
    '<details class="reading-details" ' + (details ? 'open' : '') + '><summary>' + esc(t('labDetails')) + '</summary><div class="form-grid">' +
    [['reference', 'reference'], ['alternate', 'alternate'], ['method', 'method'], ['reportedUnit', 'reportedUnit'], ['min', 'targetMin'], ['max', 'targetMax']]
      .map(([key, label]) => field(t(label), f.id + '_' + key, r[key] || '')).join('') + '</div></details></div>';
}
function customTestInputs(d) {
  return (d.customTests || []).map((r, i) => '<div class="reading-input"><div class="form-grid">' +
    [['name', 'testName'], ['value', 'result'], ['unit', 'unit'], ['reference', 'reference'], ['alternate', 'alternate'], ['method', 'method']]
      .map(([key, label]) => field(t(label), 'custom_' + i + '_' + key, r[key] || '')).join('') + '</div>' +
    button(t('removeTest'), 'remove-custom-test', 'trash', 'btn-quiet', 'data-id="' + i + '"') + '</div>').join('');
}
function draftForm() {
  const d = state.draft;
  if (!d) return '';
  return '<section class="panel section" id="review-panel"><h2>' + esc(t('reviewTitle')) + '</h2><p class="subtext" style="margin:5px 0 16px">' + esc(t('reviewSub')) + '</p>' +
    (state.importSamples.length > 1 ? '<label class="field"><span>' + esc(state.lang === 'te' ? 'నమూనా ఎంచుకోండి' : 'Report sample') + '</span>' +
      '<select id="import-sample">' + state.importSamples.map((s, i) => '<option value="' + i + '" ' +
        (i === state.importSampleIndex ? 'selected ' : '') + (s.saved ? 'disabled' : '') + '>' +
        esc(s.label + (s.saved ? ' · ' + t('saved') : '')) + '</option>').join('') + '</select></label>' : '') +
    '<form id="report-form"><div class="form-grid">' +
    field(t('pondName'), 'name', d.name, 'text', 'required maxlength="100"') +
    selectField(t('species'), 'species', d.species, [['vannamei', t('shrimp')], ['prawn', t('prawn')], ['fish', t('fish')], ['other', t('other')]]) +
    field(t('speciesDetail'), 'speciesDetail', d.speciesDetail || '', 'text', 'maxlength="100"') +
    field(t('date'), 'date', d.date, 'date', 'required') + '</div>' +
    '<h3 style="margin:20px 0 10px">' + esc(t('readings')) + '</h3><p class="subtext">' + esc(t('targetHint')) + '</p>' +
    Object.entries(FIELD_GROUPS).map(([group, labels]) => {
      const fields = FIELDS.filter(f => f.group === group);
      const open = group === 'core' || fields.some(f => d.readings?.[f.id]?.value);
      return '<details class="test-group" ' + (open ? 'open' : '') + '><summary>' + esc(labels[state.lang === 'te' ? 1 : 0]) +
        '</summary><div class="reading-grid">' + fields.map(f => readingInput(f, d)).join('') + '</div></details>';
    }).join('') +
    '<details class="test-group" ' + ((d.customTests || []).length ? 'open' : '') + '><summary>' + esc(t('customTests')) + '</summary>' +
    customTestInputs(d) + button(t('addTest'), 'add-custom-test', 'plus', 'btn-outline') + '</details>' +
    '<div class="form-grid section">' + field(t('targetSource'), 'targetSource', d.targetSource || '') +
    '<label class="check-label"><input type="checkbox" name="targetsConfirmed" ' + (d.targetsConfirmed ? 'checked' : '') + '>' + esc(t('targetsConfirmed')) + '</label></div>' +
    '<label class="check-label" style="margin-top:17px"><input type="checkbox" required name="confirmed">' + esc(t('confirmReadings')) + '</label>' +
    (state.data.aiEnabled ? '<p class="subtext">' + esc(t('aiSaveNotice')) + '</p>' : '') +
    '<div class="form-actions"><button class="btn btn-primary" type="submit">' + icon('check') + esc(t('saveReport')) + '</button></div></form></section>';
}
function analyzer() {
  let uploadContent;
  if (state.analyzerTab === 'upload') {
    uploadContent = '<div class="dropzone" id="dropzone"><div class="drop-icon">' + icon('upload') + '</div><h3>' + esc(t('dropTitle')) + '</h3>' +
      '<p class="subtext">' + esc(t('dropSub')) + '</p><input id="report-file" type="file" hidden>' +
        '<input id="report-camera" type="file" accept="image/*" capture="environment" hidden>' +
      button(t('choose'), 'choose-file', 'file', 'btn-outline') +
        button(state.lang === 'te' ? 'ఫోటో తీయండి' : 'Take a photo', 'take-photo', 'upload', 'btn-outline camera-button') +
      (state.selectedFile ? '<p class="subtext">' + esc(state.selectedFile.name) + '</p>' : '') + '</div>' +
      '<p class="subtext" style="margin-top:12px">' + esc(t('localImport')) + '</p>' +
      (state.data.aiEnabled ? '<label class="check-label"><input type="checkbox" id="use-ai" ' + (state.useAi ? 'checked' : '') + '> ' + esc(t('aiNotice')) + '</label>' : '') +
      (state.importWarnings || []).map(w => '<p class="notice">' + esc(w) + '</p>').join('') +
      (state.importedText ? '<details class="section"><summary>' + esc(t('extractedText')) + '</summary><textarea rows="6" readonly>' + esc(state.importedText) + '</textarea>' +
        button(t('editExtracted'), 'edit-extracted', 'edit', 'btn-outline') + '</details>' : '') +
      '<div class="form-actions">' + button(state.busy ? t('processing') : t('analyze'), 'analyze-file', 'spark', 'btn-primary', state.busy ? 'disabled' : '') + '</div>';
  } else if (state.analyzerTab === 'paste') {
    uploadContent = '<p class="subtext" style="margin-bottom:10px">' + esc(t('pasteHint')) + '</p>' +
      '<label class="field"><span>' + esc(t('paste')) + '</span><textarea id="pasted-report" rows="7">' + esc(state.pasted) + '</textarea></label>' +
      '<div class="form-actions">' + button(t('readText'), 'read-text', 'scan', 'btn-primary') + '</div>';
  } else {
    uploadContent = '<div class="row">' + button(t('manual'), 'manual-draft', 'edit', 'btn-primary') +
      button(t('sampleReport'), 'sample-draft', 'file', 'btn-outline') +
      button(t('sampleFish'), 'sample-fish', 'file', 'btn-outline') + button(t('samplePrawn'), 'sample-prawn', 'file', 'btn-outline') +
      button(t('sampleLab'), 'sample-lab', 'file', 'btn-outline') + '</div>';
  }
  return heading(t('analyzer'), t('analyzerSub')) +
    '<section class="panel"><div class="tabs">' + ['upload', 'paste', 'manual'].map(tab =>
      '<button data-action="analyzer-tab" data-id="' + tab + '" class="' + (state.analyzerTab === tab ? 'selected' : '') + '">' + esc(t(tab)) + '</button>').join('') +
    '</div>' + uploadContent + '</section>' + draftForm() +
    '<section class="panel section"><div class="section-head"><h2>' + esc(t('history')) + '</h2></div>' +
    (state.data.reports.length ? state.data.reports.map(r => '<div class="list-item"><div><strong>' + esc(r.name) + '</strong><p class="subtext">' +
      esc(speciesName(r.species)) + ' · ' + esc(dateText(r.date)) + '</p></div><div class="row">' +
      button(t('viewReport'), 'view-report', '', 'btn-outline', 'data-id="' + esc(r.id) + '"') +
      button(t('openSolution'), 'open-solution', 'spark', 'btn-quiet', 'data-id="' + esc(r.id) + '"') +
      button(t('edit'), 'edit-report', 'edit', 'btn-quiet', 'data-id="' + esc(r.id) + '"') +
      button(t('remove'), 'remove-report', 'trash', 'btn-quiet', 'data-id="' + esc(r.id) + '"') + '</div></div>').join('') :
      '<p class="subtext">' + esc(t('noReports')) + '</p>') + '</section>';
}

function catalogCards() {
  const query = state.search.toLowerCase().trim();
  const products = state.data.products.filter(p => p.active && (!state.category || p.category === state.category) &&
    (!query || [p.nameEn, p.nameTe, p.maker, p.ingredientsEn, p.ingredientsTe, categoryName(p.category)].join(' ').toLowerCase().includes(query)));
  return products.length ? '<div class="product-grid">' + products.map(p => productCard(p)).join('') + '</div>' :
    '<div class="empty">' + esc(t('noProducts')) + '</div>';
}
function catalog() {
  return heading(t('catalog'), t('catalogSub')) +
    '<div class="search-bar"><input class="search-input" id="catalog-search" placeholder="' + esc(t('search')) + '" value="' + esc(state.search) + '">' +
    '<select class="unit-select" id="catalog-category" aria-label="' + esc(t('productType')) + '"><option value="">' + esc(t('allTypes')) + '</option>' +
    CATEGORIES.map(c => '<option value="' + esc(c) + '" ' + (state.category === c ? 'selected' : '') + '>' + esc(categoryName(c)) + '</option>').join('') +
    '</select></div><div id="catalog-results">' + catalogCards() + '</div><p class="subtext" style="margin-top:12px">' + esc(t('deliveryNote')) + '</p>';
}
function feedCards() {
  const query = state.feedSpecies.trim().toLowerCase();
  const products = state.data.products.filter(p => p.active && p.category === 'Aquaculture feed' &&
    (!query || (p.feed?.species || []).join(' ').toLowerCase().includes(query)) &&
    (!state.feedStage || p.feed?.stage === state.feedStage) &&
    (!state.feedBudget || p.price <= Number(state.feedBudget)));
  return products.length ? '<div class="product-grid">' + products.map(p => productCard(p)).join('') + '</div>' :
    '<div class="empty">' + esc(t('noFeeds')) + '</div>';
}
function feedsView() {
  return heading(t('feeds'), t('feedsSub')) + '<section class="panel"><div class="form-grid">' +
    field(t('feedFilter'), 'feedSpeciesFilter', state.feedSpecies, 'text', 'id="feed-species-filter"') +
    selectField(t('feedStage'), 'feedStageFilter', state.feedStage, [['', t('allTypes')], ...FEED_STAGES.map(s => [s, s])]) +
    field(t('budget'), 'feedBudget', state.feedBudget, 'number', 'id="feed-budget" min="0.01" step="0.01"') +
    '</div></section><div class="section" id="feed-results">' + feedCards() + '</div>';
}
function consultationCard(r, desk = false) {
  return '<article class="panel"><div class="row between"><strong>' + esc(r.id) + '</strong>' +
    badge('neutral', statusName(r.status)) + '</div><h3>' + esc(r.pond) + ' · ' + esc(r.species) + '</h3>' +
    '<p>' + esc(r.concern) + '</p><p class="subtext">' + esc(dateText(r.createdAt)) + '</p>' +
    (desk ? '<p class="subtext">' + esc(r.name) + ' · ' + esc(r.phone) + '</p>' : '') +
    (r.preferredDate || r.timePreference ? '<p class="subtext">' + esc(t('preferredDate')) + ' · ' + esc(r.preferredDate) + ' ' + esc(r.timePreference) + '</p>' : '') +
    (r.reportName ? '<p class="subtext">' + esc(t('linkedReport')) + ' · ' + esc(r.reportName) + '</p>' : '') +
    (r.clinician ? '<p class="subtext">' + esc(t('clinician')) + ' · ' + esc(r.clinician) + ' · ' + esc(r.appointment) + '</p>' : '') +
    (r.deskNote ? '<p class="subtext">' + esc(t('deskNote')) + ' · ' + esc(r.deskNote) + '</p>' : '') +
    '<div class="form-actions">' +
    (desk && r.reportId && state.data.reports.some(x => x.id === r.reportId) ? button(t('viewReport'), 'view-report', 'file', 'btn-outline', 'data-id="' + esc(r.reportId) + '"') : '') +
    (desk && ['New', 'Scheduled'].includes(r.status) ? button(t('updateRequest'), 'manage-consultation', 'edit', 'btn-outline', 'data-id="' + esc(r.id) + '"') : '') +
    (!desk && ['New', 'Scheduled'].includes(r.status) ? button(t('cancel'), 'cancel-consultation', 'x', 'btn-outline', 'data-id="' + esc(r.id) + '"') : '') +
    '</div></article>';
}
function consultationsView() {
  const report = state.data.reports.find(r => r.id === state.consultationReportId);
  return heading(t('consultations'), t('consultationSub')) + '<section class="panel"><h2>' + esc(t('requestConsultation')) + '</h2>' +
    '<p class="subtext">' + esc(t('consultationHint')) + '</p>' +
    (globalThis.PondUseServer ? '<p class="notice">' + esc(state.lang === 'te' ? 'పంచుకున్న కార్యస్థలంలో సంప్రదింపు వివరాలు అందరికీ కనిపిస్తాయి. సున్నితమైన వివరాలు నమోదు చేయవద్దు.' : 'Contact details are visible in the shared consultation desk. Use sample details on public demos.') + '</p>' : '') +
    '<form id="consultation-form"><div class="form-grid section">' +
    field(t('contactName'), 'name', '', 'text', 'required maxlength="100"') +
    field(t('phone'), 'phone', '', 'tel', 'required maxlength="30"') +
    field(t('pond'), 'pond', report?.name || '', 'text', 'required maxlength="100"') +
    field(t('species'), 'species', report ? (report.speciesDetail || speciesName(report.species)) : '', 'text', 'required maxlength="100"') +
    field(t('preferredDate'), 'preferredDate', '', 'date') +
    selectField(t('timePreference'), 'timePreference', 'Any time', ['Any time', 'Morning', 'Afternoon', 'Evening'].map(v => [v, v])) +
    selectField(t('linkedReport'), 'reportId', report?.id || '', [['', '—'], ...state.data.reports.map(r => [r.id, r.name])]) +
    '<div class="full">' + textField(t('consultationReason'), 'concern', '', 'required maxlength="1500"') + '</div></div>' +
    '<div class="form-actions"><button type="submit" class="btn btn-primary">' + esc(t('requestConsultation')) + '</button></div></form></section>' +
    '<section class="section"><h2>' + esc(t('myConsultations')) + '</h2>' +
    (state.myConsultations.length ? '<div class="stack">' + state.myConsultations.map(r => consultationCard(r)).join('') + '</div>' :
      '<div class="empty">' + esc(t('noRequests')) + '</div>') + '</section>';
}
function consultationForm(r) {
  const next = r.status === 'New' ? ['Scheduled', 'Cancelled'] : ['Completed', 'Cancelled'];
  return '<form id="consultation-manage-form"><div class="form-grid">' +
    selectField(t('status'), 'status', next[0], next.map(s => [s, statusName(s)])) +
    field(t('clinician'), 'clinician', r.clinician, 'text', 'maxlength="100"') +
    field(t('appointment'), 'appointment', r.appointment, 'datetime-local') +
    '<div class="full">' + textField(t('deskNote'), 'deskNote', r.deskNote, 'maxlength="1000"') + '</div></div>' +
    '<div class="form-actions"><button type="submit" class="btn btn-primary">' + esc(t('save')) + '</button></div></form>';
}
function inventory() {
  return '<div class="section-head"><h2>' + esc(t('inventory')) + '</h2>' + button(t('addProduct'), 'new-product', 'plus', 'btn-primary') + '</div>' +
    '<div class="panel"><div class="table-wrap"><table><thead><tr><th>' + esc(t('details')) + '</th><th>' + esc(t('maker')) + '</th><th>' +
    esc(t('price')) + '</th><th>' + esc(t('stock')) + '</th><th></th></tr></thead><tbody>' +
    state.data.products.map(p => '<tr><td><strong>' + esc(localized(p, 'name')) + '</strong><div class="subtext">' + esc(categoryName(p.category)) +
      (p.active ? '' : ' · ' + esc(t('hidden'))) + (p.sample ? ' · ' + esc(t('sample')) : '') + '</div></td><td>' + esc(p.maker) +
      '</td><td>' + money(p.price) + '</td><td>' + p.stock + '</td><td><div class="row">' +
      button(t('edit'), 'edit-product', 'edit', 'btn-quiet', 'data-id="' + esc(p.id) + '"') +
      button(t(p.active ? 'archive' : 'show'), 'toggle-product', '', 'btn-quiet', 'data-id="' + esc(p.id) + '"') + '</div></td></tr>').join('') +
    '</tbody></table></div></div>';
}
function orderCard(order, seller = false) {
  const actions = { New: ['Confirmed', 'Cancelled'], Confirmed: ['Shipped', 'Cancelled'], Shipped: ['Delivered'] };
  return '<article class="order-card"><div class="row between"><h3>' + esc(order.id) + '</h3>' +
    badge(order.status === 'Delivered' ? 'good' : order.status === 'Cancelled' ? 'neutral' : 'review', statusName(order.status)) + '</div>' +
    '<p class="subtext">' + esc(dateText(order.createdAt, true)) + ' · ' + esc(t('cod')) + '</p>' +
    order.items.map(i => '<div class="list-item"><div><strong>' + esc(localized(i, 'name')) + '</strong><p class="subtext">' + esc(i.maker) +
      ' · ' + esc(i.pack) + ' × ' + i.quantity + '</p></div><strong>' + money(i.price * i.quantity) + '</strong></div>').join('') +
    '<div class="row between" style="margin-top:12px"><strong>' + esc(t('total')) + '</strong><strong class="price">' + money(order.total) + '</strong></div>' +
    '<p class="delivery" style="margin-top:9px">' + icon('truck') + esc(t('deliverBy')) + ' ' + esc(dateText(order.deliverBy, true)) + '</p>' +
    (seller ? '<p class="subtext" style="margin-top:8px">' + esc(order.customer.name) + ' · ' + esc(order.customer.phone) + '<br>' +
      esc(order.customer.address) + ' · ' + esc(order.customer.pin) + '</p>' +
      '<div class="form-actions">' + (actions[order.status] || []).map(s => button(statusName(s), 'order-status', s === 'Cancelled' ? 'x' : 'check',
        s === 'Cancelled' ? 'btn-danger' : 'btn-outline', 'data-id="' + esc(order.id) + '" data-status="' + s + '"')).join('') + '</div>' : '') + '</article>';
}
function ordersView() {
  const orders = state.myOrders || [];
  return heading(t('orders'), t('ordersSub')) + (orders.length ? '<div class="stack">' + orders.map(o => orderCard(o)).join('') + '</div>' :
    '<div class="empty">' + esc(t('noOrders')) + '<div class="form-actions" style="justify-content:center">' + button(t('browse'), 'browse', 'shop', 'btn-primary') + '</div></div>');
}
function sellerView() {
  return heading(t('seller'), t('sellerSub')) + '<div class="tabs">' +
    [['inventory', 'inventory'], ['queue', 'orderQueue'], ['consultations', 'consultationDesk']].map(([id, key]) => '<button data-action="seller-tab" data-id="' + id + '" class="' +
      (state.sellerTab === id ? 'selected' : '') + '">' + esc(t(key)) + '</button>').join('') + '</div>' +
    (state.sellerTab === 'inventory' ? inventory() : state.sellerTab === 'consultations' ?
      (state.consultationQueue.length ? '<div class="stack">' + state.consultationQueue.map(r => consultationCard(r, true)).join('') + '</div>' :
        '<div class="empty">' + esc(t('noRequests')) + '</div>') : ((state.queue || []).length ?
      '<div class="stack">' + state.queue.map(o => orderCard(o, true)).join('') + '</div>' : '<div class="empty">' + esc(t('noOrders')) + '</div>'));
}
function settingsView() {
  const s = state.data.settings;
  return heading(t('settings'), t('settingsSub')) + '<section class="panel"><form id="settings-form"><div class="form-grid">' +
    field(t('farmName'), 'farmName', s.farmName, 'text', 'required maxlength="80"') +
    field(t('pins'), 'servicePins', s.servicePins.join(', '), 'text', 'required') +
    '<p class="subtext full">' + esc(t('pinsHint')) + '</p></div><div class="form-actions"><button class="btn btn-primary" type="submit">' +
    icon('check') + esc(t('save')) + '</button></div></form></section>' +
    '<section class="panel"><div class="row between"><strong>' + esc(t('aiStatus')) + '</strong>' +
    badge(state.data.aiEnabled ? 'good' : 'review', t(state.data.aiEnabled ? 'configured' : 'notConfigured')) + '</div>' +
    (!state.data.aiEnabled ? '<p class="subtext" style="margin-top:8px">' + esc(t('aiOff')) + '</p>' : '') + '</section>';
}
function guideView() {
  return heading(t('guide'), t('guideSub')) + '<section class="panel"><ol class="guide-list">' +
    ['guide1', 'guide2', 'guide3', 'guide4', 'guide5'].map(k => '<li>' + esc(t(k)) + '</li>').join('') + '</ol>' +
    '<p class="subtext">' + esc(t('guideSource')) + ' · <a href="https://mpeda.gov.in/?page_id=728" target="_blank" rel="noreferrer">MPEDA Better Management Practices</a></p>' +
    '<p class="subtext"><a href="https://www.fao.org/fileadmin/user_upload/faoweb/FI/news/VirtualCourseTiLV2021/Day5Checklist6.pdf" target="_blank" rel="noreferrer">FAO Nile tilapia water-quality reference</a> · ' +
    '<a href="https://www.fao.org/4/y4100e/y4100e07.htm" target="_blank" rel="noreferrer">FAO freshwater prawn manual</a></p>' +
    '<p class="subtext"><a href="https://www.woah.org/app/uploads/2023/03/2024-standards-amr-amu-agents-en.pdf#page=40" target="_blank" rel="noreferrer">WOAH guidance on aquatic animal antimicrobial use</a></p></section>';
}
function productDetails(p) {
  return '<div class="product-main">' + productArt(p) + '<div><h2>' + esc(localized(p, 'name')) + '</h2><p class="subtext">' +
    esc(p.maker) + ' · ' + esc(p.pack) + '</p><div class="price" style="margin-top:8px">' + money(p.price) + '</div></div></div>' +
    '<div class="stack" style="margin-top:17px"><div><strong>' + esc(t('productType')) + '</strong><p class="subtext">' + esc(categoryName(p.category)) + '</p></div>' +
    '<div><strong>' + esc(t('materials')) + '</strong><p class="subtext">' + esc(localized(p, 'ingredients')) + '</p></div>' +
    (p.feed ? '<div><strong>' + esc(t('feedSpecies')) + '</strong><p class="subtext">' + esc(p.feed.species.join(', ')) + '</p>' +
      '<p class="subtext">' + esc(t('feedStage') + ' · ' + p.feed.stage + ' | ' + t('feedForm') + ' · ' + p.feed.form) + '</p>' +
      (p.feed.proteinPercent ? '<p class="subtext">' + esc(t('proteinPercent') + ' · ' + p.feed.proteinPercent) + '</p>' : '') +
      (p.feed.pelletMm ? '<p class="subtext">' + esc(t('pelletMm') + ' · ' + p.feed.pelletMm) + '</p>' : '') + '</div>' : '') +
    (p.category === 'Water testing' ? '<div><strong>' + esc(t('monitoring')) + '</strong><p class="subtext">' +
      esc((p.monitoringFields || []).map(id => FIELDS.find(f => f.id === id)).filter(Boolean).map(f => state.lang === 'te' ? f.te : f.en).join(', ') || t('noData')) + '</p></div>' : '') +
    (p.category === 'Aquaculture feed' ? '' : p.category === 'Veterinary medicine' ?
      '<div><strong>' + esc(t('labelIndications')) + '</strong><p class="subtext">' + esc((p.labelIndications || []).join(', ') || t('noData')) + '</p></div>' +
      '<div><strong>' + esc(t('labelSpecies')) + '</strong><p class="subtext">' + esc((p.labelSpecies || []).join(', ') || t('noData')) + '</p></div>' :
      '<div><strong>' + esc(t('issueTags')) + '</strong><div class="product-tags">' + (p.issues || []).map(i => badge('neutral', issueName(i))).join('') + '</div></div>') +
    '<div><strong>' + esc(t('label')) + '</strong><p class="subtext">' + esc(localized(p, 'label') || t('verify')) + '</p></div>' +
    (p.category === 'Veterinary medicine' ? '<p class="notice">' + icon('alert') + esc(t('vet')) + '</p>' : '') +
    '<p class="subtext">' + esc(t('verify')) + '</p><p class="delivery">' + icon('truck') + esc(t('delivery')) + '</p>' +
    '<p class="subtext">' + esc(t('deliveryNote')) + '</p></div><div class="form-actions">' +
    button(t('addCart'), 'add-cart', 'plus', 'btn-primary', 'data-id="' + esc(p.id) + '" ' + (p.stock < 1 || !p.active ? 'disabled' : '')) + '</div>';
}
function reportDetails(r) {
  return '<h2>' + esc(r.name) + '</h2><p class="subtext">' + esc(speciesName(r.species)) + ' · ' + esc(dateText(r.date)) + '</p>' +
    resultsTable(r) +
    reportNotice(r) + '<div class="form-actions">' + button(t('edit'), 'edit-report', 'edit', 'btn-outline', 'data-id="' + esc(r.id) + '"') +
    button(t('requestConsultation'), 'request-consultation', 'help', 'btn-outline', 'data-id="' + esc(r.id) + '"') +
    button(t('openSolution'), 'open-solution', 'spark', 'btn-primary', 'data-id="' + esc(r.id) + '"') + '</div>';
}
function productForm(p) {
  const x = p || { nameEn: '', nameTe: '', maker: '', category: CATEGORIES[0], ingredientsEn: '', ingredientsTe: '', pack: '', price: '', stock: '', issues: [], active: true, sample: false, labelEn: '', labelTe: '' };
  return '<form id="product-form"><div class="form-grid">' +
    field(t('productNameEn'), 'nameEn', x.nameEn) + field(t('productNameTe'), 'nameTe', x.nameTe) +
    field(t('maker'), 'maker', x.maker, 'text', 'required') +
    selectField(t('productType'), 'category', x.category, CATEGORIES.map(c => [c, categoryName(c)])) +
    field(t('ingredientsEn'), 'ingredientsEn', x.ingredientsEn) + field(t('ingredientsTe'), 'ingredientsTe', x.ingredientsTe) +
    field(t('pack'), 'pack', x.pack, 'text', 'required') + field(t('price'), 'price', x.price, 'number', 'required min="0.01" step="0.01"') +
    field(t('stock'), 'stock', x.stock, 'number', 'required min="0" step="1"') +
    '<div class="field"><span>' + esc(t('status')) + '</span><label class="check-label"><input type="checkbox" name="active" ' + (x.active ? 'checked' : '') + '>' +
    esc(t('active')) + '</label><label class="check-label"><input type="checkbox" name="sample" ' + (x.sample ? 'checked' : '') + '>' +
    esc(t('sampleProduct')) + '</label></div>' +
    '<div class="field full" id="water-match-fields" ' + (['Veterinary medicine', 'Water testing', 'Aquaculture feed'].includes(x.category) ? 'hidden' : '') + '><span>' + esc(t('matchIssues')) + '</span><p class="subtext">' + esc(t('matchHint')) + '</p>' +
    '<div class="check-list">' + ISSUE_IDS.map(i => '<label class="check-label"><input type="checkbox" name="issues" value="' + i + '" ' +
      (x.issues.includes(i) ? 'checked' : '') + '>' + esc(issueName(i)) + '</label>').join('') + '</div></div>' +
    '<details class="test-group full" id="monitoring-fields" ' + (x.category === 'Water testing' ? 'open' : 'hidden') + '><summary>' + esc(t('monitoring')) + '</summary>' +
    '<div class="check-list">' + FIELDS.map(f => '<label class="check-label"><input type="checkbox" name="monitoringFields" value="' + f.id + '" ' +
      ((x.monitoringFields || []).includes(f.id) ? 'checked' : '') + '>' + esc(state.lang === 'te' ? f.te : f.en) + '</label>').join('') + '</div></details>' +
    '<div class="form-grid full" id="medicine-fields" ' + (x.category === 'Veterinary medicine' ? '' : 'hidden') + '>' +
    field(t('labelIndications'), 'labelIndications', (x.labelIndications || []).join(', '), 'text', x.category === 'Veterinary medicine' ? 'required' : '') +
    field(t('labelSpecies'), 'labelSpecies', (x.labelSpecies || []).join(', '), 'text', x.category === 'Veterinary medicine' ? 'required' : '') +
    '<p class="subtext full">' + esc(t('vetNote')) + '</p></div>' +
    '<div class="form-grid full" id="feed-fields" ' + (x.category === 'Aquaculture feed' ? '' : 'hidden') + '>' +
    field(t('feedSpecies'), 'feedSpecies', (x.feed?.species || []).join(', '), 'text', x.category === 'Aquaculture feed' ? 'required' : '') +
    selectField(t('feedStage'), 'feedStage', x.feed?.stage || 'Starter', FEED_STAGES.map(s => [s, s])) +
    selectField(t('feedForm'), 'feedForm', x.feed?.form || 'Pellets', FEED_FORMS.map(s => [s, s])) +
    field(t('proteinPercent'), 'proteinPercent', x.feed?.proteinPercent ?? '', 'number', 'min="0.01" max="100" step="0.01"') +
    field(t('pelletMm'), 'pelletMm', x.feed?.pelletMm ?? '', 'number', 'min="0.01" max="100" step="0.01"') + '</div>' +
    '<div class="full">' + textField(t('labelEn'), 'labelEn', x.labelEn) + '</div><div class="full">' + textField(t('labelTe'), 'labelTe', x.labelTe) + '</div>' +
    '</div><div class="form-actions"><button class="btn btn-primary" type="submit">' + icon('check') + esc(t('save')) + '</button></div></form>';
}
function cartContent(checkout = false) {
  const entries = Object.entries(state.cart).map(([id, quantity]) => ({ p: state.data.products.find(p => p.id === id), quantity: Number(quantity) }))
    .filter(x => x.p && x.quantity > 0);
  if (!entries.length) return '<div class="empty">' + esc(t('cartEmpty')) + '</div>';
  const total = entries.reduce((sum, x) => sum + x.p.price * x.quantity, 0);
  const list = entries.map(({ p, quantity }) => '<div class="list-item"><div><strong>' + esc(localized(p, 'name')) + '</strong>' +
    '<p class="subtext">' + esc(p.maker) + ' · ' + money(p.price) + '</p></div><div class="cart-qty">' +
    '<button class="icon-button" data-action="qty-minus" data-id="' + esc(p.id) + '" aria-label="Decrease">' + icon('minus') + '</button>' +
    '<strong>' + quantity + '</strong><button class="icon-button" data-action="qty-plus" data-id="' + esc(p.id) + '" aria-label="Increase">' + icon('plus') + '</button>' +
    '</div></div>').join('') +
    '<div class="row between" style="margin:14px 0"><strong>' + esc(t('total')) + '</strong><span class="price">' + money(total) + '</span></div>';
  if (!checkout) return list + '<div class="form-actions">' + button(t('checkout'), 'checkout', 'arrow', 'btn-primary') + '</div>';
  return list + '<form id="checkout-form"><div class="form-grid">' +
    field(t('customer'), 'name', '', 'text', 'required maxlength="100"') +
    field(t('phone'), 'phone', '', 'tel', 'required pattern="[0-9]{10}" maxlength="10"') +
    '<div class="full">' + textField(t('address'), 'address', '', 'required maxlength="500"') + '</div>' +
    field(t('pin'), 'pin', '', 'text', 'required pattern="[0-9]{6}" maxlength="6" inputmode="numeric"') +
    '<div class="field"><span>' + esc(t('cod')) + '</span><p class="subtext">' + esc(t('deliveryNote')) + '</p></div></div>' +
    (entries.some(x => x.p.category === 'Veterinary medicine') ? '<label class="check-label"><input type="checkbox" name="veterinaryConfirmed" required>' + esc(t('vetOrder')) + '</label>' : '') +
    '<div class="form-actions"><button type="submit" class="btn btn-primary">' + icon('truck') + esc(t('placeOrder')) + '</button></div></form>';
}
function renderModal() {
  const root = document.getElementById('modal-root');
  if (!state.modal) { root.innerHTML = ''; return; }
  const { type, id } = state.modal;
  let title = '', body = '', wide = false;
  if (type === 'product') {
    const p = state.data.products.find(x => x.id === id);
    if (!p) { closeModal(); return; }
    title = t('details'); body = productDetails(p);
  } else if (type === 'report') {
    const r = state.data.reports.find(x => x.id === id);
    if (!r) { closeModal(); return; }
    title = t('viewReport'); body = reportDetails(r); wide = true;
  } else if (type === 'product-form') {
    title = id ? t('edit') : t('addProduct'); body = productForm(state.data.products.find(x => x.id === id)); wide = true;
  } else if (type === 'consultation-manage') {
    const r = state.consultationQueue.find(x => x.id === id);
    if (!r) { closeModal(); return; }
    title = t('updateRequest'); body = consultationForm(r);
  } else if (type === 'cart' || type === 'checkout') {
    title = t(type === 'cart' ? 'cart' : 'checkout'); body = cartContent(type === 'checkout');
  } else if (type === 'remove-report' || type === 'hide-product') {
    title = t('confirm'); body = '<p>' + esc(t(type === 'remove-report' ? 'confirmRemove' : 'confirmArchive')) + '</p>' +
      '<div class="form-actions">' + button(t('cancel'), 'close-modal') + button(t('confirm'), type === 'remove-report' ? 'confirm-remove' : 'confirm-hide', 'check', 'btn-danger', 'data-id="' + esc(id) + '"') + '</div>';
  } else if (type === 'placed') {
    title = t('orderPlaced'); body = '<div class="notice">' + icon('check') + '<div><strong>' + esc(id) + '</strong><p>' + esc(t('cod')) +
      '</p></div></div><div class="form-actions">' + button(t('orders'), 'go-orders', 'arrow', 'btn-primary') + '</div>';
  }
  root.innerHTML = '<div class="modal-backdrop" data-action="backdrop"><section class="modal ' + (wide ? 'wide' : '') + '" role="dialog" aria-modal="true" aria-label="' +
    esc(title) + '"><div class="modal-head"><h2>' + esc(title) + '</h2><button class="icon-button" data-action="close-modal" aria-label="' + esc(t('close')) + '">' +
    icon('x') + '</button></div><div class="modal-body">' + body + '</div></section></div>';
}
function openModal(type, id = '') {
  state.modal = { type, id }; renderModal();
  document.querySelector('.modal-head button')?.focus();
}
function closeModal() { state.modal = null; renderModal(); }
function render() {
  if (!state.data) return;
  document.documentElement.lang = state.lang;
  const pages = { overview, analyzer, solution: solutionView, catalog, feeds: feedsView, consultations: consultationsView, orders: ordersView, seller: sellerView, settings: settingsView, guide: guideView };
  document.getElementById('app').innerHTML = shell(pages[state.view]());
  renderModal();
}

async function api(url, method = 'GET', body) {
  if (!globalThis.PondUseServer) return globalThis.PondWorkspace.localRequest(url, method, body);
  const response = await fetch(url, {
    method, ...(body !== undefined ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {})
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Request failed.');
  return result;
}
async function refresh() {
  state.data = await api('/api/bootstrap');
  const cart = {};
  for (const [id, quantity] of Object.entries(state.cart)) {
    const p = state.data.products.find(x => x.id === id && x.active && x.stock > 0);
    if (p && quantity > 0) cart[id] = Math.min(Number(quantity), p.stock, 100);
  }
  state.cart = cart; saveCart();
}
function saveCart() { localStorage.setItem('pond-cart', JSON.stringify(state.cart)); }
function toast(message, error = false) {
  const root = document.getElementById('toast-root');
  root.innerHTML = '<div class="toast ' + (error ? 'error' : '') + '">' + esc(message) + '</div>';
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { root.innerHTML = ''; }, 4500);
}
function captureDraft() {
  const form = document.getElementById('report-form');
  if (!form || !state.draft) return;
  const data = new FormData(form);
  state.draft.name = String(data.get('name') || '');
  state.draft.species = String(data.get('species') || 'other');
  state.draft.speciesDetail = String(data.get('speciesDetail') || '');
  state.draft.date = String(data.get('date') || '');
  state.draft.targetSource = String(data.get('targetSource') || '');
  state.draft.targetsConfirmed = data.has('targetsConfirmed');
  for (const f of FIELDS) {
    const details = Object.fromEntries(['reference', 'alternate', 'method', 'reportedUnit', 'min', 'max'].map(k => [k, String(data.get(f.id + '_' + k) || '')]));
    state.draft.readings[f.id] = { value: String(data.get(f.id) || ''), unit: f.units.length > 1 ? String(data.get(f.id + '_unit') || 'Unknown') : '', ...details };
  }
  state.draft.customTests = (state.draft.customTests || []).map((_, i) => Object.fromEntries(
    ['name', 'value', 'unit', 'reference', 'alternate', 'method'].map(k => [k, String(data.get('custom_' + i + '_' + k) || '')])));
}
async function loadOrders() {
  if (state.view === 'orders') {
    const ids = state.orderIds.join(',');
    state.myOrders = ids ? await api('/api/orders?ids=' + encodeURIComponent(ids)) : [];
  }
  if (state.view === 'seller' && state.sellerTab === 'queue') state.queue = await api('/api/orders');
  if (state.view === 'consultations') {
    const ids = state.consultationIds.join(',');
    state.myConsultations = ids ? await api('/api/consultations?ids=' + encodeURIComponent(ids)) : [];
  }
  if (state.view === 'seller' && state.sellerTab === 'consultations') state.consultationQueue = await api('/api/consultations');
}
function currentView() {
  const name = location.hash.slice(1);
  return navKeys.includes(name) ? name : 'overview';
}
async function navigate(view) {
  if (!navKeys.includes(view)) return;
  captureDraft();
  state.view = view; state.menu = false; state.modal = null;
  if (location.hash !== '#' + view) history.pushState(null, '', '#' + view);
  render(); window.scrollTo(0, 0);
  try { await loadOrders(); if (['orders', 'seller', 'consultations'].includes(state.view)) render(); }
  catch (error) { toast(error.message, true); }
}
function showDraft(draft, tab = 'manual') {
  state.draft = draft; state.analyzerTab = tab;
  if (state.view !== 'analyzer') navigate('analyzer');
  else render();
  requestAnimationFrame(() => document.getElementById('review-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}
function pickFile(file) {
  if (!file) return;
  if (file.size > 8 * 1024 * 1024 || !file.size) {
    toast(state.lang === 'te' ? '8 MB లోపు ఫైల్ ఎంచుకోండి.' : 'Choose a non-empty file up to 8 MB.', true); return;
  }
  captureDraft(); state.selectedFile = file; state.importedText = ''; state.importWarnings = [];
  state.importSamples = []; state.importSampleIndex = 0; render();
}
function fileBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
async function analyzeSelected() {
  if (!state.selectedFile) return toast(t('fileRequired'), true);
  const file = state.selectedFile;
  captureDraft(); state.busy = true; render();
  try {
    let result;
    if (globalThis.PondUseServer) {
      result = await api('/api/analyze', 'POST', { filename: file.name, data: await fileBase64(file), useAi: state.useAi });
    } else {
      if (!/\.(txt|tsv|md|log)$/i.test(file.name)) {
        throw new Error(state.lang === 'te' ? 'ఈ ఫైల్ కోసం Node.js సర్వర్ ప్రారంభించండి.' : 'Start the Node.js server with npm start to read this file type.');
      }
      const text = await file.text();
      result = { ...parseReportTable(text), extractedText: text, source: 'text', warnings: [] };
    }
    state.busy = false;
    state.importedText = result.extractedText || '';
    state.importWarnings = result.warnings || [];
    state.importSamples = result.samples?.length > 1 ? result.samples.map(s => ({ ...s, saved: false, draft: null })) : [];
    state.importSampleIndex = 0;
    if (!FIELDS.some(f => result.readings[f.id]?.value) && !result.customTests?.length) {
      if (state.importedText) {
        state.pasted = state.importedText; state.analyzerTab = 'paste';
        toast(state.lang === 'te' ? 'పాఠ్యాన్ని పరిశీలించి విలువలను సవరించండి.' : 'No matching readings found. Review the extracted text or enter readings manually.', true);
      } else toast(state.importWarnings[0] || 'No readable text was found.', true);
      return;
    }
    showDraft({ ...newDraft(), readings: result.readings, customTests: result.customTests || [],
      targetsConfirmed: false, targetSource: '', source: result.source || 'text' }, 'upload');
  } finally {
    state.busy = false;
    if (state.view === 'analyzer') { captureDraft(); render(); }
  }
}
function loadImportedSample(index, capture = true) {
  const samples = state.importSamples;
  if (!samples[index] || samples[index].saved) return;
  const current = samples[state.importSampleIndex];
  if (capture && current && state.draft) {
    captureDraft();
    current.draft = structuredClone(state.draft);
  }
  const next = samples[index];
  state.importSampleIndex = index;
  const previous = state.draft;
  const draft = next.draft || { ...newDraft(), species: previous?.species || 'vannamei',
    speciesDetail: previous?.speciesDetail || '', date: previous?.date || newDraft().date,
    readings: structuredClone(next.readings), customTests: structuredClone(next.customTests || []), source: 'text' };
  showDraft(draft, 'upload');
}
function changeQuantity(id, delta) {
  const p = state.data.products.find(x => x.id === id && x.active);
  if (!p) return;
  const quantity = (Number(state.cart[id]) || 0) + delta;
  if (quantity > Math.min(p.stock, 100)) return toast(t('outStock'), true);
  if (quantity <= 0) delete state.cart[id]; else state.cart[id] = quantity;
  saveCart(); render();
}
document.addEventListener('click', async event => {
  const nav = event.target.closest('[data-nav]');
  if (nav) { await navigate(nav.dataset.nav); return; }
  const lang = event.target.closest('[data-lang]');
  if (lang) {
    captureDraft(); state.lang = lang.dataset.lang;
    localStorage.setItem('pond-lang', state.lang); render(); return;
  }
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action, id = el.dataset.id;
  if (action === 'backdrop' && event.target !== el) return;
  try {
    switch (action) {
      case 'menu': state.menu = !state.menu; render(); break;
      case 'new-report':
          state.draft = null; state.selectedFile = null; state.pasted = ''; state.analyzerTab = 'upload';
          state.importedText = ''; state.importWarnings = []; state.useAi = false;
          state.importSamples = []; state.importSampleIndex = 0;
        await navigate('analyzer'); break;
      case 'browse': await navigate('catalog'); break;
      case 'go-orders': await navigate('orders'); break;
      case 'view-report': openModal('report', id); break;
      case 'request-consultation':
        state.consultationReportId = id; await navigate('consultations'); break;
      case 'manage-consultation': openModal('consultation-manage', id); break;
      case 'cancel-consultation':
        await api('/api/consultations/' + encodeURIComponent(id), 'PATCH', { status: 'Cancelled' });
        await loadOrders(); render(); toast(t('saved')); break;
      case 'open-solution': await openSolution(id); break;
      case 'generate-solution': await ensureSolution(true); break;
      case 'product': openModal('product', id); break;
      case 'cart': captureDraft(); openModal('cart'); break;
      case 'checkout': openModal('checkout'); break;
      case 'close-modal':
      case 'backdrop': closeModal(); break;
      case 'add-cart': {
        const p = state.data.products.find(x => x.id === id && x.active);
        if (!p || (Number(state.cart[id]) || 0) >= Math.min(p.stock, 100)) { toast(t('outStock'), true); break; }
        state.cart[id] = (Number(state.cart[id]) || 0) + 1;
        saveCart(); captureDraft(); closeModal(); render(); toast(t('added')); break;
      }
      case 'qty-plus': changeQuantity(id, 1); break;
      case 'qty-minus': changeQuantity(id, -1); break;
      case 'analyzer-tab':
        captureDraft(); state.analyzerTab = id; render(); break;
      case 'choose-file': document.getElementById('report-file')?.click(); break;
      case 'take-photo': document.getElementById('report-camera')?.click(); break;
      case 'analyze-file': await analyzeSelected(); break;
        case 'edit-extracted':
          captureDraft(); state.pasted = state.importedText; state.analyzerTab = 'paste'; render(); break;
      case 'manual-draft': showDraft(state.draft || newDraft()); break;
      case 'sample-draft': showDraft(sampleDraft()); break;
      case 'sample-fish': showDraft(sampleSpeciesDraft('fish')); break;
      case 'sample-prawn': showDraft(sampleSpeciesDraft('prawn')); break;
      case 'sample-lab': showDraft(sampleLabDraft()); break;
      case 'add-custom-test':
        captureDraft(); if (!state.draft.customTests) state.draft.customTests = [];
        if (state.draft.customTests.length < 40) state.draft.customTests.push({});
        render(); break;
      case 'remove-custom-test':
        captureDraft(); state.draft.customTests.splice(Number(id), 1); render(); break;
      case 'read-text': {
        if (!state.pasted.trim()) { toast(t('textRequired'), true); break; }
        const { readings, customTests } = parseReportTable(state.pasted);
        if (!FIELDS.some(f => readings[f.id].value) && !customTests.length) {
          toast(state.lang === 'te' ? 'విలువలు కనబడలేదు. స్వయంగా నమోదు చేయండి.' : 'No readings found. Enter them manually.', true); break;
        }
          state.importSamples = []; state.importSampleIndex = 0;
          captureDraft(); showDraft({ ...newDraft(), ...(state.draft || {}), readings, customTests,
          targetsConfirmed: false, targetSource: '', source: 'text' }, 'paste'); break;
      }
      case 'edit-report': {
        const r = state.data.reports.find(x => x.id === id);
          if (r) { state.importSamples = []; state.importSampleIndex = 0; closeModal(); showDraft(structuredClone(r)); }
        break;
      }
      case 'remove-report': openModal('remove-report', id); break;
      case 'confirm-remove':
        await api('/api/reports/' + encodeURIComponent(id), 'DELETE');
        if (state.draft?.id === id) state.draft = null;
        closeModal(); await refresh(); render(); toast(t('saved')); break;
      case 'seller-tab':
        state.sellerTab = id; render(); await loadOrders(); render(); break;
      case 'new-product': openModal('product-form'); break;
      case 'edit-product': openModal('product-form', id); break;
      case 'toggle-product': {
        const p = state.data.products.find(x => x.id === id);
        if (p?.active) openModal('hide-product', id);
        else if (p) { await api('/api/products/' + encodeURIComponent(id), 'PUT', { ...p, active: true }); await refresh(); render(); toast(t('saved')); }
        break;
      }
      case 'confirm-hide':
        await api('/api/products/' + encodeURIComponent(id), 'DELETE');
        closeModal(); await refresh(); render(); toast(t('saved')); break;
      case 'order-status':
        await api('/api/orders/' + encodeURIComponent(id), 'PATCH', { status: el.dataset.status });
        await refresh(); await loadOrders(); render(); toast(t('saved')); break;
    }
  } catch (error) { toast(error.message || 'Something went wrong.', true); }
});
document.addEventListener('input', event => {
  invalidateTargets(event.target);
  if (event.target.id === 'pasted-report') state.pasted = event.target.value;
  if (event.target.id === 'catalog-search') {
    state.search = event.target.value;
    document.getElementById('catalog-results').innerHTML = catalogCards();
  }
  if (event.target.id === 'feed-species-filter' || event.target.id === 'feed-budget') {
    if (event.target.id === 'feed-species-filter') state.feedSpecies = event.target.value;
    else state.feedBudget = event.target.value;
    document.getElementById('feed-results').innerHTML = feedCards();
  }
  if (event.target.id === 'solution-budget') {
    state.solutionBudget = event.target.value;
    localStorage.setItem('pond-solution-budget', JSON.stringify(state.solutionBudget)); updateSolutionProducts();
  }
  if (event.target.id === 'solution-ingredient') { state.solutionIngredient = event.target.value; updateSolutionProducts(); }
  if (event.target.id === 'solution-diagnosis') {
    state.solutionDiagnosis = event.target.value; state.vetConfirmed = false;
    const checkbox = document.getElementById('vet-confirmed');
    if (checkbox) checkbox.checked = false;
    updateSolutionProducts();
  }
});
document.addEventListener('change', event => {
  invalidateTargets(event.target);
  if (['report-file', 'report-camera'].includes(event.target.id)) pickFile(event.target.files[0]);
  if (event.target.id === 'use-ai') state.useAi = event.target.checked;
  if (event.target.id === 'import-sample') loadImportedSample(Number(event.target.value));
  if (event.target.id === 'catalog-category') {
    state.category = event.target.value;
    document.getElementById('catalog-results').innerHTML = catalogCards();
  }
  if (event.target.id === 'solution-report') openSolution(event.target.value);
  if (event.target.name === 'feedStageFilter') {
    state.feedStage = event.target.value;
    document.getElementById('feed-results').innerHTML = feedCards();
  }
  if (event.target.id === 'vet-confirmed') { state.vetConfirmed = event.target.checked; updateSolutionProducts(); }
  if (event.target.name === 'category' && event.target.closest('#product-form')) {
    const medicine = event.target.value === 'Veterinary medicine';
    const testing = event.target.value === 'Water testing';
    const feed = event.target.value === 'Aquaculture feed';
    const fields = document.getElementById('medicine-fields');
    fields.hidden = !medicine;
    fields.querySelectorAll('input').forEach(input => { input.required = medicine; });
    const feedFields = document.getElementById('feed-fields');
    feedFields.hidden = !feed;
    feedFields.querySelector('[name="feedSpecies"]').required = feed;
    document.getElementById('water-match-fields').hidden = medicine || testing || feed;
    document.getElementById('monitoring-fields').hidden = !testing;
    if (testing) document.getElementById('monitoring-fields').open = true;
  }
});
function invalidateTargets(input) {
  if (!input.closest?.('#report-form') || !input.name ||
    !(/^(species|speciesDetail|targetSource)$/.test(input.name) || /_(unit|reportedUnit|min|max)$/.test(input.name))) return;
  const confirmation = document.querySelector('#report-form [name="targetsConfirmed"]');
  if (confirmation) confirmation.checked = false;
}
document.addEventListener('dragover', event => {
  const zone = event.target.closest('#dropzone');
  if (zone) { event.preventDefault(); zone.classList.add('drag'); }
});
document.addEventListener('dragleave', event => {
  const zone = event.target.closest('#dropzone');
  if (zone && !zone.contains(event.relatedTarget)) zone.classList.remove('drag');
});
document.addEventListener('drop', event => {
  const zone = event.target.closest('#dropzone');
  if (zone) { event.preventDefault(); zone.classList.remove('drag'); pickFile(event.dataTransfer.files[0]); }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && state.modal) closeModal();
  if (event.key === 'Escape' && state.menu) { state.menu = false; render(); }
});
document.addEventListener('submit', async event => {
  const form = event.target;
  if (!['report-form', 'product-form', 'settings-form', 'checkout-form', 'consultation-form', 'consultation-manage-form'].includes(form.id)) return;
  event.preventDefault();
  const data = new FormData(form);
  const submit = form.querySelector('[type="submit"]');
  if (submit) submit.disabled = true;
  try {
    if (form.id === 'report-form') {
      captureDraft();
      const draft = state.draft;
      const saved = await api('/api/reports' + (draft.id ? '/' + encodeURIComponent(draft.id) : ''), draft.id ? 'PUT' : 'POST', draft);
      if (state.importSamples.length > 1) {
        state.importSamples[state.importSampleIndex].saved = true;
        const next = state.importSamples.findIndex(s => !s.saved);
        if (next >= 0) {
          await refresh(); loadImportedSample(next, false); toast(t('saved')); return;
        }
      }
      state.draft = null; state.selectedFile = null; state.pasted = '';
      state.importedText = ''; state.importWarnings = []; state.useAi = false;
      state.importSamples = []; state.importSampleIndex = 0;
      state.solutionDiagnosis = ''; state.vetConfirmed = false;
      delete state.solutionErrors[saved.id + ':en']; delete state.solutionErrors[saved.id + ':te'];
      await refresh(); toast(t('saved')); await openSolution(saved.id, true);
    } else if (form.id === 'product-form') {
      const product = Object.fromEntries(data.entries());
      product.issues = data.getAll('issues'); product.active = data.has('active'); product.sample = data.has('sample');
      product.monitoringFields = data.getAll('monitoringFields');
      product.feed = { species: data.get('feedSpecies') || '', stage: data.get('feedStage'), form: data.get('feedForm'),
        proteinPercent: data.get('proteinPercent'), pelletMm: data.get('pelletMm') };
      const id = state.modal?.id;
      await api('/api/products' + (id ? '/' + encodeURIComponent(id) : ''), id ? 'PUT' : 'POST', product);
      closeModal(); await refresh(); render(); toast(t('saved'));
    } else if (form.id === 'settings-form') {
      await api('/api/settings', 'PUT', { farmName: data.get('farmName'), servicePins: String(data.get('servicePins')).split(/[\s,]+/).filter(Boolean) });
      await refresh(); render(); toast(t('saved'));
    } else if (form.id === 'consultation-form') {
      const request = await api('/api/consultations', 'POST', Object.fromEntries(data.entries()));
      state.consultationIds.unshift(request.id);
      localStorage.setItem('pond-consultation-ids', JSON.stringify(state.consultationIds));
      state.consultationReportId = ''; await loadOrders(); render(); toast(t('saved'));
    } else if (form.id === 'consultation-manage-form') {
      await api('/api/consultations/' + encodeURIComponent(state.modal.id), 'PATCH', Object.fromEntries(data.entries()));
      closeModal(); await loadOrders(); render(); toast(t('saved'));
    } else if (form.id === 'checkout-form') {
      const items = Object.entries(state.cart).map(([id, quantity]) => ({ id, quantity }));
      const customer = Object.fromEntries(data.entries());
      const order = await api('/api/orders', 'POST', { items, customer, veterinaryConfirmed: data.has('veterinaryConfirmed') });
      state.orderIds.unshift(order.id); localStorage.setItem('pond-order-ids', JSON.stringify(state.orderIds));
      state.cart = {}; saveCart(); await refresh(); render(); openModal('placed', order.id);
    }
  } catch (error) { toast(error.message || 'Something went wrong.', true); }
  finally { if (submit?.isConnected) submit.disabled = false; }
});
window.addEventListener('popstate', async () => {
  captureDraft(); state.view = currentView(); state.modal = null; state.menu = false; render(); window.scrollTo(0, 0);
  try { await loadOrders(); render(); } catch (error) { toast(error.message, true); }
});
async function start() {
  state.view = currentView();
  try { await refresh(); await loadOrders(); render(); }
  catch (error) {
    document.getElementById('app').innerHTML = '<div class="empty" style="margin:30px"><h2>Could not open workspace</h2><p>' +
      esc(error.message) + '</p><button class="btn btn-primary" onclick="location.reload()">Retry</button></div>';
  }
}
start();
