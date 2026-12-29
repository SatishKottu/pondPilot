(() => {
  const { FIELDS, ISSUE_IDS, CATEGORIES, FEED_STAGES, FEED_FORMS, emptyReadings, numberValue } = globalThis.PondDomain;
  const storageKey = 'pond-workspace-v1';

  function createWorkspace(initialData = null, save = () => {}, options = {}) {
    const now = () => new Date().toISOString();
    const id = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    const db = initialData || seed();
    function persist() { save(db); }

    function fail(message, status = 400) {
      const error = new Error(message);
      error.status = status;
      throw error;
    }
    function str(value, max = 200) {
      return String(value ?? '').trim().slice(0, max);
    }
    function labelList(value) {
      const items = Array.isArray(value) ? value : String(value || '').split(/[,\n]+/);
      return [...new Set(items.map(item => str(item, 100)).filter(Boolean))].slice(0, 30);
    }
    function seed() {
      const readings = emptyReadings();
      Object.assign(readings, {
        ph: { value: '7.2', unit: '' },
        oxygen: { value: '3.6', unit: 'mg/L' },
        ammonia: { value: '0.8', unit: 'ppm' },
        alkalinity: { value: '75', unit: 'ppm' },
        temperature: { value: '29', unit: '°C' },
        salinity: { value: '18', unit: 'ppt' }
      });
      return {
        settings: { farmName: 'My farm', servicePins: ['534201', '534202', '534225'] },
        reports: [{ id: 'sample-report', name: 'Pond A', species: 'vannamei', date: now().slice(0, 10), readings, source: 'sample', createdAt: now() }],
        products: [
          { id: 'sample-buffer', nameEn: 'Pond Buffer Mix', nameTe: 'పాండ్ బఫర్ మిక్స్', maker: 'Demo Aqua Labs', category: 'Water conditioner', ingredientsEn: 'Calcium carbonate', ingredientsTe: 'కాల్షియం కార్బోనేట్', issues: ['ph_low', 'alkalinity_low'], price: 680, pack: '1 kg', stock: 24, active: true, sample: true, labelEn: 'Check the manufacturer label and consult a qualified aquaculture specialist before use.', labelTe: 'వాడే ముందు తయారీదారు లేబుల్ చూడండి, నిపుణుడిని సంప్రదించండి.' },
          { id: 'sample-mineral', nameEn: 'Mineral Balance', nameTe: 'మినరల్ బ్యాలెన్స్', maker: 'Demo Farm Nutrition', category: 'Mineral supplement', ingredientsEn: 'Calcium carbonate, magnesium salts', ingredientsTe: 'కాల్షియం కార్బోనేట్, మెగ్నీషియం లవణాలు', issues: ['alkalinity_low'], price: 920, pack: '2 kg', stock: 18, active: true, sample: true, labelEn: 'Verify suitability and label directions with an aquaculture specialist.', labelTe: 'అనుకూలత మరియు లేబుల్ సూచనలను నిపుణుడితో నిర్ధారించండి.' },
          { id: 'sample-care', nameEn: 'Pond Care Minerals', nameTe: 'పాండ్ కేర్ మినరల్స్', maker: 'Demo Blue Farms', category: 'Pond care', ingredientsEn: 'Mineral salts', ingredientsTe: 'ఖనిజ లవణాలు', issues: ['salinity_low'], price: 540, pack: '1 kg', stock: 12, active: true, sample: true, labelEn: 'Check the product label before use.', labelTe: 'వాడే ముందు ఉత్పత్తి లేబుల్ చూడండి.' }
        ],
        orders: []
      };
    }
    function addSampleCatalog() {
      if (db.catalogSamplesVersion >= 1) return false;
      const samples = [
        ['ph-meter', 'Handheld pH Meter', 'హ్యాండ్‌హెల్డ్ pH మీటర్', ['ph'], 'pH probe and display', 850],
        ['oxygen-meter', 'Dissolved Oxygen Meter', 'కరిగిన ఆక్సిజన్ మీటర్', ['oxygen', 'temperature'], 'Oxygen probe and display', 4200],
        ['salinity-meter', 'Pond Salinity Meter', 'చెరువు లవణీయత మీటర్', ['salinity', 'conductivity'], 'Digital conductivity probe', 1450],
        ['nutrient-kit', 'Nitrogen Reading Kit', 'నైట్రోజన్ పరీక్ష కిట్', ['ammonia', 'freeAmmonia', 'nitrite', 'nitrate'], 'Packaged water test reagents', 1250],
        ['mineral-kit', 'Mineral Reading Kit', 'ఖనిజాల పరీక్ష కిట్', ['hardness', 'calcium', 'magnesium', 'potassium'], 'Packaged mineral test materials', 1650],
        ['alkalinity-kit', 'Alkalinity Reading Kit', 'క్షారత్వ పరీక్ష కిట్', ['alkalinity', 'hardness'], 'Packaged water test reagents', 740],
        ['clarity-disk', 'Pond Transparency Disk', 'చెరువు పారదర్శకత డిస్క్', ['transparency', 'color'], 'Marked disk and measuring line', 590],
        ['tds-meter', 'TDS and Conductivity Meter', 'TDS మరియు వాహకత మీటర్', ['tds', 'conductivity'], 'Digital probe and display', 980],
        ['turbidity-meter', 'Turbidity Meter', 'మసకదనం మీటర్', ['turbidity'], 'Optical meter and sample cells', 3100]
      ];
      for (const [key, nameEn, nameTe, monitoringFields, materials, price] of samples) {
        const sampleId = 'sample-' + key;
        if (db.products.some(p => p.id === sampleId)) continue;
        db.products.push({ id: sampleId, nameEn, nameTe, maker: 'Demo Pond Instruments', category: 'Water testing',
          ingredientsEn: materials, ingredientsTe: '', monitoringFields, issues: [], price, pack: '1 kit', stock: 10,
          active: true, sample: true, labelEn: 'Illustrative listing. Verify instrument specifications with the supplier.', labelTe: '' });
      }
      if (!db.products.some(p => p.id === 'sample-aerator')) db.products.push({ id: 'sample-aerator',
        nameEn: 'Pond Paddlewheel Aerator', nameTe: 'చెరువు ప్యాడిల్‌వీల్ ఏరేటర్', maker: 'Demo Pond Instruments',
        category: 'Aeration equipment', ingredientsEn: 'Motor and paddle assembly', ingredientsTe: '', issues: ['oxygen_low'],
        monitoringFields: [], price: 18500, pack: '1 unit', stock: 5, active: true, sample: true,
        labelEn: 'Illustrative listing. Confirm sizing and suitability with a qualified supplier.', labelTe: '' });
      db.catalogSamplesVersion = 1;
      return true;
    }
    function addSampleFeeds() {
      if (db.feedCatalogVersion >= 1) return false;
      const feeds = [
        ['shrimp-grower-feed', 'Example Shrimp Grower Feed', 'ఉదాహరణ రొయ్యల గ్రోవర్ ఫీడ్', ['Vannamei shrimp'], 'Grower', 'Pellets', 35, 1.5, 1600],
        ['fish-starter-feed', 'Example Fish Starter Feed', 'ఉదాహరణ చేపల స్టార్టర్ ఫీడ్', ['Tilapia'], 'Starter', 'Crumbles', 32, null, 1250],
        ['prawn-grower-feed', 'Example Prawn Grower Feed', 'ఉదాహరణ రొయ్యల గ్రోవర్ ఫీడ్', ['Freshwater prawn'], 'Grower', 'Pellets', 30, 2, 1450]
      ];
      for (const [key, nameEn, nameTe, species, stage, form, proteinPercent, pelletMm, price] of feeds) {
        const feedId = 'sample-' + key;
        if (!db.products.some(p => p.id === feedId)) db.products.push({
          id: feedId, nameEn, nameTe, maker: 'Demo Feed Supplier', category: 'Aquaculture feed',
          ingredientsEn: 'Illustrative feed ingredients', ingredientsTe: '', pack: '25 kg', price, stock: 10,
          feed: { species, stage, form, proteinPercent, pelletMm }, issues: [], active: true, sample: true,
          labelEn: 'Illustrative listing. Follow the actual manufacturer label and qualified feed advice.', labelTe: ''
        });
      }
      db.feedCatalogVersion = 1;
      return true;
    }
    function feedData(value = {}) {
      value ||= {};
      const species = labelList(value.species);
      const stage = str(value.stage, 30), form = str(value.form, 30);
      const optionalNumber = (raw, max, label) => {
        if (raw === '' || raw === null || raw === undefined) return null;
        const n = Number(raw);
        if (!Number.isFinite(n) || n <= 0 || n > max) fail('Enter a valid ' + label + '.');
        return n;
      };
      if (!species.length || !FEED_STAGES.includes(stage) || !FEED_FORMS.includes(form))
        fail('Enter feed species, life stage and form.');
      return { species, stage, form, proteinPercent: optionalNumber(value.proteinPercent, 100, 'protein percentage'),
        pelletMm: optionalNumber(value.pelletMm, 100, 'pellet size') };
    }
    function createConsultation(body) {
      const name = str(body.name, 100), phone = str(body.phone, 30), pond = str(body.pond, 100);
      const species = str(body.species, 100), concern = str(body.concern, 1500);
      const preferredDate = str(body.preferredDate, 10), timePreference = str(body.timePreference, 30);
      const report = body.reportId ? db.reports.find(r => r.id === body.reportId) : null;
      if (!name || !pond || !species || !concern || !/^\+?[\d\s()-]{8,30}$/.test(phone) || phone.replace(/\D/g, '').length < 8 || phone.replace(/\D/g, '').length > 15)
        fail('Enter your name, contact number, pond, species and reason for consultation.');
      if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) fail('Choose a valid preferred date.');
      if (timePreference && !['Any time', 'Morning', 'Afternoon', 'Evening'].includes(timePreference)) fail('Choose a time preference.');
      if (body.reportId && !report) fail('The selected report was not found.', 404);
      const request = { id: 'VC-' + id().toUpperCase(), name, phone, pond, species, concern,
        preferredDate, timePreference, reportId: report?.id || '', reportName: report?.name || '',
        status: 'New', clinician: '', appointment: '', deskNote: '', createdAt: now() };
      db.consultations.unshift(request); persist(); return request;
    }
    function updateConsultation(request, body) {
      const next = { New: ['Scheduled', 'Cancelled'], Scheduled: ['Completed', 'Cancelled'] };
      if (!next[request.status]?.includes(body.status)) fail('This consultation status cannot be changed that way.');
      const clinician = str(body.clinician, 100), appointment = str(body.appointment, 16), deskNote = str(body.deskNote, 1000);
      if (body.status === 'Scheduled' && (!clinician || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(appointment)))
        fail('Enter the clinician name and appointment time to schedule the consultation.');
      if (body.status === 'Scheduled') { request.clinician = clinician; request.appointment = appointment; }
      if (deskNote) request.deskNote = deskNote;
      request.status = body.status; request.updatedAt = now(); persist(); return request;
    }
    function productData(body) {
      const nameEn = str(body.nameEn), nameTe = str(body.nameTe), maker = str(body.maker);
      const ingredientsEn = str(body.ingredientsEn, 1000), ingredientsTe = str(body.ingredientsTe, 1000);
      const pack = str(body.pack, 50), category = str(body.category);
      const price = Number(body.price), stock = Number(body.stock);
      if ((!nameEn && !nameTe) || !maker || (!ingredientsEn && !ingredientsTe) || !pack)
        fail('Enter a product name, manufacturer, ingredients and pack size.');
      if (!CATEGORIES.includes(category)) fail('Choose a product type.');
      if (!Number.isFinite(price) || price <= 0 || price > 1000000) fail('Enter a valid price.');
      if (!Number.isInteger(stock) || stock < 0 || stock > 1000000) fail('Enter a valid stock quantity.');
      const issues = category !== 'Aquaculture feed' && Array.isArray(body.issues) ? [...new Set(body.issues.filter(i => ISSUE_IDS.includes(i)))] : [];
      return { nameEn, nameTe, maker, ingredientsEn, ingredientsTe, pack, price, stock, category, issues,
        feed: category === 'Aquaculture feed' ? feedData(body.feed) : null,
        monitoringFields: category === 'Water testing' && Array.isArray(body.monitoringFields)
          ? [...new Set(body.monitoringFields.filter(id => FIELDS.some(f => f.id === id)))] : [],
        labelIndications: category === 'Veterinary medicine' ? labelList(body.labelIndications) : [],
        labelSpecies: category === 'Veterinary medicine' ? labelList(body.labelSpecies) : [],
        active: body.active !== false, labelEn: str(body.labelEn, 1500), labelTe: str(body.labelTe, 1500), sample: Boolean(body.sample) };
    }
    function reportData(body) {
      const name = str(body.name, 100);
      const species = ['vannamei', 'prawn', 'fish', 'other'].includes(body.species) ? body.species : 'other';
      const date = str(body.date, 10);
      if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(date)) fail('Enter a pond name and report date.');
      const readings = emptyReadings();
      let count = 0;
      for (const f of FIELDS) {
        const r = body.readings?.[f.id] || {};
        const value = str(r.value, 80), unit = str(r.unit, 30);
        const qualified = /^[<>≤≥]=?\s*(?:\d+(?:\.\d+)?|\.\d+)$/.test(value);
    const qualitative = /^(nil+|nd|absent|present|not detected|bdl|below detection limit)$/i.test(value) || globalThis.PondDomain.isMissingResult(value);
        if (value && numberValue(value) === null && !qualified && !qualitative && !['text', 'mixed'].includes(f.kind)) fail('Use a numeric result for ' + f.en + '.');
        if (numberValue(value) < 0 && f.id !== 'temperature') fail('Check the result for ' + f.en + '.');
        if (numberValue(value) > 100000) fail('Check the result for ' + f.en + '.');
        if (value && !f.units.includes(unit)) fail('Choose the reported unit for ' + f.en + '.');
        if (f.id === 'ph' && value && numberValue(value) > 14) fail('Check the pH value.');
        if (value) count++;
        const min = str(r.min, 30), max = str(r.max, 30);
        if ((min && numberValue(min) === null) || (max && numberValue(max) === null) ||
          (min && numberValue(min) < 0 && f.id !== 'temperature') || (max && numberValue(max) < 0 && f.id !== 'temperature') ||
          (min && max && numberValue(min) > numberValue(max))) fail('Check target bounds for ' + f.en + '.');
        readings[f.id] = { value, unit: f.units.includes(unit) ? unit : f.unit, min, max,
          reportedUnit: str(r.reportedUnit, 30), reference: str(r.reference, 100), alternate: str(r.alternate, 100), method: str(r.method, 100) };
      }
      const customTests = Array.isArray(body.customTests) ? body.customTests.slice(0, 40).map(r => ({
        name: str(r.name, 100), value: str(r.value, 80), unit: str(r.unit, 30), reference: str(r.reference, 100),
        alternate: str(r.alternate, 100), method: str(r.method, 100)
      })).filter(r => r.name && r.value) : [];
      const targetsConfirmed = body.targetsConfirmed === true;
      const targetSource = str(body.targetSource, 200);
      if (targetsConfirmed && (!targetSource || (species !== 'vannamei' && !str(body.speciesDetail, 100))))
        fail('Enter the exact species and source for confirmed pond targets.');
      if (!count && !customTests.length) fail('Enter at least one reading.');
      return { name, species, speciesDetail: str(body.speciesDetail, 100), date, readings, customTests, targetsConfirmed, targetSource,
        source: ['ai', 'text', 'manual'].includes(body.source) ? body.source : 'manual' };
    }
    function createOrder(body) {
      const customer = { name: str(body.customer?.name, 100), phone: str(body.customer?.phone, 20),
        address: str(body.customer?.address, 500), pin: str(body.customer?.pin, 6) };
      if (!customer.name || !customer.address || !/^\d{10}$/.test(customer.phone) || !/^\d{6}$/.test(customer.pin))
        fail('Enter a name, address, 10-digit phone number and 6-digit PIN code.');
      if (!db.settings.servicePins.includes(customer.pin)) fail('This PIN code is outside the current delivery area.');
      if (!Array.isArray(body.items) || !body.items.length) fail('Your cart is empty.');
      const quantities = new Map();
      for (const item of body.items) {
        const q = Number(item.quantity);
        if (!Number.isInteger(q) || q < 1 || q > 100) fail('Enter a valid quantity.');
        quantities.set(item.id, (quantities.get(item.id) || 0) + q);
      }
      const items = [];
      for (const [productId, quantity] of quantities) {
        const p = db.products.find(x => x.id === productId && x.active);
        if (!p || quantity > p.stock || quantity > 100) fail('A product is unavailable in the requested quantity.');
        if (p.category === 'Veterinary medicine' && body.veterinaryConfirmed !== true)
          fail('Confirm veterinary review before ordering a medicine.');
        items.push({ id: p.id, nameEn: p.nameEn, nameTe: p.nameTe, maker: p.maker, pack: p.pack, price: p.price, quantity, sample: p.sample });
      }
      const createdAt = now();
      const order = { id: 'PP-' + id().slice(0, 8).toUpperCase(), customer, items,
        total: Math.round(items.reduce((sum, x) => sum + x.price * x.quantity, 0) * 100) / 100,
        status: 'New', createdAt, deliverBy: new Date(Date.now() + 48 * 3600000).toISOString(), payment: 'Cash on delivery' };
      for (const item of items) db.products.find(p => p.id === item.id).stock -= item.quantity;
      db.orders.unshift(order); persist();
      return order;
    }
    function handle(route, method = 'GET', body = {}) {
      const url = new URL(route, 'http://pond.local');
      const pathname = url.pathname;
      if (pathname === '/api/bootstrap' && method === 'GET')
        return { products: db.products, reports: db.reports, settings: db.settings, aiEnabled: Boolean(options.aiEnabled) };
      if (pathname === '/api/reports' && method === 'POST') {
        const report = { ...reportData(body), id: id(), createdAt: now() };
        db.reports.unshift(report); persist(); return report;
      }
      const reportMatch = pathname.match(/^\/api\/reports\/([^/]+)$/);
      if (reportMatch && ['PUT', 'DELETE'].includes(method)) {
        const index = db.reports.findIndex(r => r.id === decodeURIComponent(reportMatch[1]));
        if (index < 0) fail('Report not found.', 404);
        if (method === 'DELETE') { db.reports.splice(index, 1); persist(); return { ok: true }; }
        db.reports[index] = { ...db.reports[index], ...reportData(body) };
        delete db.reports[index].aiSolutions;
        persist(); return db.reports[index];
      }
      if (pathname === '/api/products' && method === 'POST') {
        const product = { ...productData(body), id: id() };
        db.products.push(product); persist(); return product;
      }
      const productMatch = pathname.match(/^\/api\/products\/([^/]+)$/);
      if (productMatch && ['PUT', 'DELETE'].includes(method)) {
        const index = db.products.findIndex(p => p.id === decodeURIComponent(productMatch[1]));
        if (index < 0) fail('Product not found.', 404);
        if (method === 'DELETE') db.products[index].active = false;
        else db.products[index] = { ...productData(body), id: db.products[index].id };
        persist(); return db.products[index];
      }
      if (pathname === '/api/settings' && method === 'PUT') {
        const farmName = str(body.farmName, 80);
        const pins = Array.isArray(body.servicePins) ? [...new Set(body.servicePins.map(p => str(p, 6)))] : [];
        if (!farmName || !pins.length || pins.some(p => !/^\d{6}$/.test(p))) fail('Enter a farm name and valid 6-digit service PIN codes.');
        db.settings = { farmName, servicePins: pins }; persist(); return db.settings;
      }
      if (pathname === '/api/consultations' && method === 'GET') {
        const ids = url.searchParams.get('ids');
        return ids === null ? db.consultations : db.consultations.filter(r => ids.split(',').includes(r.id));
      }
      if (pathname === '/api/consultations' && method === 'POST') return createConsultation(body);
      const consultationMatch = pathname.match(/^\/api\/consultations\/([^/]+)$/);
      if (consultationMatch && method === 'PATCH') {
        const request = db.consultations.find(r => r.id === decodeURIComponent(consultationMatch[1]));
        if (!request) fail('Consultation request not found.', 404);
        return updateConsultation(request, body);
      }
      if (pathname === '/api/orders' && method === 'GET') {
        const ids = url.searchParams.get('ids');
        return ids === null ? db.orders : db.orders.filter(o => ids.split(',').includes(o.id));
      }
      if (pathname === '/api/orders' && method === 'POST') return createOrder(body);
      const orderMatch = pathname.match(/^\/api\/orders\/([^/]+)$/);
      if (orderMatch && method === 'PATCH') {
        const order = db.orders.find(o => o.id === decodeURIComponent(orderMatch[1]));
        if (!order) fail('Order not found.', 404);
        const { status } = body;
        const next = { New: ['Confirmed', 'Cancelled'], Confirmed: ['Shipped', 'Cancelled'], Shipped: ['Delivered'] };
        if (!next[order.status]?.includes(status)) fail('This order status cannot be changed that way.');
        if (status === 'Cancelled') for (const item of order.items) {
          const p = db.products.find(x => x.id === item.id);
          if (p) p.stock += item.quantity;
        }
        order.status = status; persist(); return order;
      }
      fail('Page not found.', 404);
    }
    const consultationsChanged = !Array.isArray(db.consultations);
    if (consultationsChanged) db.consultations = [];
    const catalogChanged = addSampleCatalog();
    const feedsChanged = addSampleFeeds();
    if (!initialData || catalogChanged || feedsChanged || consultationsChanged) persist();
    function saveSolution(reportId, language, solution) {
      const report = db.reports.find(r => r.id === reportId);
      if (!report || !['en', 'te'].includes(language)) fail('Report not found.', 404);
      report.aiSolutions = { ...(report.aiSolutions || {}), [language]: solution };
      persist();
    }
    return { request: handle, saveSolution };
  }

  function localRequest(route, method = 'GET', body) {
    const saved = localStorage.getItem(storageKey);
    const workspace = createWorkspace(saved ? JSON.parse(saved) : null, data => {
      localStorage.setItem(storageKey, JSON.stringify(data));
    });
    return workspace.request(route, method, body);
  }

  globalThis.PondWorkspace = { createWorkspace, localRequest };
})();
