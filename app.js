(() => {
'use strict';
const APP_VERSION = '2.5.0';
const TERMS_KEY='mykucing_terms_accepted_v1';
let termsLanguage='bm';
const DB_NAME='mykucing_local_v2', DB_VERSION=1, STORE_NAME='records';
const PREF={theme:'mykucing_theme_v1',lang:'mykucing_lang_v1',owner:'mykucing_owner_v1'};
const FALLBACK_RECORDS_KEY='mykucing_records_fallback_v1';
let storageMode='indexeddb';
function storageGet(key){try{return window.localStorage.getItem(key);}catch{return null;}}
function storageSet(key,value){try{window.localStorage.setItem(key,value);return true;}catch{return false;}}
function storageRemove(key){try{window.localStorage.removeItem(key);return true;}catch{return false;}}
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const on=(selector,event,handler)=>{const el=$(selector);if(el)el.addEventListener(event,handler);};
const today=()=>{const d=new Date(),pad=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;};
const uid=()=>`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'RM'+Number(n||0).toFixed(2);
const i18n={
en:{languageLabel:'Language / Bahasa',saveOwner:'Save name',spend:'Spend',explore:'Explore',exploreTitle:'A little more for their care.',exploreSub:'Food, nearby veterinary clinics and the moments worth keeping.',backExplore:'← Explore',tagline:'Every cat deserves to be cared for.',welcome:'Everything About Your Cat Here',welcomeSub:'A simple home for your cats’ everyday care.',maxCatsReached:'You can save up to 20 cat profiles. Remove a profile before adding another.',catCountLabel:'cats',cats:'Cats',careDue:'Care due',monthSpend:'This month',yourCats:'Your Cat Profiles',yourCatsSub:'Profiles for every member of the household.',addCat:'Add cat',upcomingCare:'Things You Need to Know',upcomingSub:'Based on dates you have entered.',viewAll:'View all',manageCats:'Manage profiles and photos.',careTitle:'Health & care',careSub:'Vaccination, deworming, medication and vet visits.',addReminder:'Add reminder',careNote:'Reminder status is based only on dates and schedules entered by you. MyKucing does not create veterinary schedules.',expenses:'Expenses',expensesSub:'Track cat-specific or shared household spending.',addExpense:'Add expense',more:'More',moreSub:'Products, memories, AI tools and nearby vets.',foodLitter:'Food & litter',memories:'Memories',edit:'Edit',aiTools:'AI tools',nearbyVets:'Nearby vets',moreNote:'AI tools require a secure service connection. Your records remain usable without AI.',productsSub:'Keep the products used in your household.',addProduct:'Add product',foodDisclaimer:'Food and litter information is educational only. It does not replace your veterinarian’s dietary or medical advice.',memoriesSub:'Save little milestones and moments.',addMemory:'Add memory',aiSub:'Optional tools to reduce manual entry.',receiptAI:'Receipt & Shopee order scanning',receiptDesc:'Extract merchant, date and item amounts, then review before saving.',backendNeeded:'Secure AI service not connected',foodAI:'Food label explanation',foodAIDesc:'Read visible label information and explain it in everyday language.',litterAI:'Litter label explanation',litterAIDesc:'Explain material and product claims from the label.',aiHonest:'AI is not active in this starter build. A secure server-side AI gateway must be configured before these tools can process images. Never place an API key in this app.',vetsSub:'Open a live map search for clinics near your chosen location.',vetsText:'MyKucing does not invent clinic names, phone numbers or opening hours. Verify details directly with the clinic.',searchVets:'Search vet clinics',searchEmergency:'Emergency vet search',totalCatsLabel:'Total Cats',home:'Home',care:'Care',settings:'Settings',ownerName:'Your name',exportData:'Export backup',importData:'Import backup',localNotice:'Your cat records are stored in this browser on this device. Export a backup regularly. Clearing browser data can remove local records.',addItem:'Add item',name:'Name',breed:'Breed',gender:'Gender',birthday:'Birthday (optional)',photo:'Photo (optional)',aiBreedComing:'Estimate Age & Breed with AI — Coming Soon',save:'Save',cancel:'Cancel',female:'Female',male:'Male',unknown:'Not specified',selectCat:'Cat',shared:'All cats',type:'Type',title:'Title',dueDate:'Due date',notes:'Notes (optional)',description:'Description',category:'Category',amount:'Amount (RM)',date:'Date',merchant:'Merchant (optional)',productType:'Product type',brand:'Brand (optional)',note:'Note (optional)',delete:'Delete',done:'Done',reopen:'Reopen',overdue:'Overdue',dueToday:'Due today',upcoming:'Upcoming',emptyCats:'No cat profiles yet. Add your first cat.',emptyCare:'No care reminders yet.',emptyExpenses:'No expenses recorded yet.',emptyProducts:'No products saved yet.',emptyMemories:'No memories saved yet.',confirmDelete:'Delete this record?',saved:'Saved.',backupDone:'Backup exported.',importDone:'Backup imported.',invalidBackup:'This backup file is not valid.',catProfile:'Cat profile',careRecord:'Care reminder',expenseRecord:'Expense',productRecord:'Product',memoryRecord:'Memory',owner:'Owner name'},
bm:{languageLabel:'Bahasa',saveOwner:'Simpan nama',spend:'Belanja',explore:'Lain-lain',exploreTitle:'Lebih banyak untuk penjagaan mereka.',exploreSub:'Makanan, klinik veterinar berhampiran dan kenangan bersama.',backExplore:'← Lain-lain',tagline:'Setiap kucing berhak dijaga dengan baik.',welcome:'Semua Tentang Si Comel Di Sini',welcomeSub:'Rekod harian kesihatan, perbelanjaan dan penjagaan kucing anda.',maxCatsReached:'Anda boleh simpan maksimum 20 profil kucing. Padam satu profil sebelum menambah yang baharu.',catCountLabel:'kucing',cats:'Kucing',careDue:'Perlu dijaga',monthSpend:'Bulan ini',yourCats:'Profil Kucing Anda',yourCatsSub:'Profil untuk setiap kucing di rumah.',addCat:'Tambah kucing',upcomingCare:'Perkara Yang Anda Perlu Tahu',upcomingSub:'Ikut tarikh yang anda masukkan sendiri.',viewAll:'Lihat semua',manageCats:'Urus profil dan gambar kucing.',careTitle:'Kesihatan & penjagaan',careSub:'Rekod vaksin, ubat cacing, ubat-ubatan dan lawatan ke klinik.',addReminder:'Tambah jadual',careNote:'Peringatan ini berdasarkan tarikh yang anda masukkan. MyKucing tidak menetapkan jadual rawatan atau vaksin.',expenses:'Perbelanjaan',expensesSub:'Rekod belanja untuk kucing atau kegunaan bersama.',addExpense:'Tambah belanja',more:'Lagi',moreSub:'Produk, kenangan, alat AI dan klinik veterinar.',foodLitter:'Makanan & pasir',memories:'Kenangan',edit:'Edit',aiTools:'Alat AI',nearbyVets:'Klinik veterinar',moreNote:'Alat AI perlukan sambungan perkhidmatan yang selamat. Anda masih boleh guna rekod tanpa AI.',productsSub:'Simpan senarai makanan dan pasir yang digunakan di rumah.',addProduct:'Tambah produk',foodDisclaimer:'Maklumat makanan dan pasir ini untuk rujukan sahaja. Ia bukan pengganti nasihat doktor veterinar.',memoriesSub:'Simpan gambar, detik manis dan kenangan bersama kucing anda.',addMemory:'Tambah kenangan',aiSub:'Alat pilihan untuk kurangkan kerja memasukkan maklumat secara manual.',receiptAI:'Imbas resit dan pesanan Shopee',receiptDesc:'Baca nama kedai, tarikh dan jumlah belanja. Semak dahulu sebelum simpan.',backendNeeded:'Sambungan AI belum tersedia',foodAI:'Semak label makanan',foodAIDesc:'Baca maklumat pada label dan terangkan dengan bahasa yang mudah.',litterAI:'Semak label pasir kucing',litterAIDesc:'Terangkan bahan dan maklumat produk berdasarkan label.',aiHonest:'AI belum diaktifkan dalam versi ini. Sambungan AI yang selamat perlu disediakan di bahagian pelayan sebelum imej boleh dianalisis. Jangan masukkan kunci API dalam aplikasi.',vetsSub:'Cari klinik veterinar berhampiran lokasi pilihan anda melalui peta.',vetsText:'MyKucing tidak mereka nama klinik, nombor telefon atau waktu operasi. Sila sahkan terus dengan klinik.',searchVets:'Cari klinik veterinar',searchEmergency:'Cari klinik veterinar kecemasan',totalCatsLabel:'Total Si Comel',home:'Utama',care:'Penjagaan',settings:'Tetapan',ownerName:'Nama anda',exportData:'Eksport sandaran',importData:'Import sandaran',localNotice:'Rekod kucing disimpan dalam pelayar pada peranti ini. Eksport sandaran dari semasa ke semasa. Rekod boleh hilang jika data pelayar dipadam.',addItem:'Tambah rekod',name:'Nama',breed:'Baka',gender:'Jantina',birthday:'Tarikh lahir (pilihan)',photo:'Gambar (pilihan)',aiBreedComing:'Anggar Umur & Baka dengan AI (Akan Datang)',save:'Simpan',cancel:'Batal',female:'Betina',male:'Jantan',unknown:'Tidak dinyatakan',selectCat:'Kucing',shared:'Semua kucing',type:'Jenis',title:'Tajuk',dueDate:'Tarikh',notes:'Catatan (pilihan)',description:'Penerangan',category:'Kategori',amount:'Jumlah (RM)',date:'Tarikh',merchant:'Nama kedai (pilihan)',productType:'Jenis produk',brand:'Jenama (pilihan)',note:'Catatan (pilihan)',delete:'Padam',done:'Selesai',reopen:'Buka semula',overdue:'Dah terlepas',dueToday:'Hari ini',upcoming:'Akan datang',emptyCats:'Belum ada profil kucing lagi. Tambah kucing pertama anda.',emptyCare:'Tiada peringatan penjagaan buat masa ini.',emptyExpenses:'Belum ada belanja direkodkan.',emptyProducts:'Belum ada produk disimpan.',emptyMemories:'Belum ada kenangan disimpan.',confirmDelete:'Padam rekod ini?',saved:'Berjaya disimpan.',backupDone:'Sandaran berjaya dieksport.',importDone:'Sandaran berjaya diimport.',invalidBackup:'Fail sandaran ini tidak sah.',catProfile:'Profil kucing',careRecord:'Jadual penjagaan',expenseRecord:'Perbelanjaan',productRecord:'Produk',memoryRecord:'Kenangan',owner:'Nama pemilik'}
};


Object.assign(i18n.en,{
 welcome:'Everything About Your Cat Here',
 welcomeSub:'A simple overview of your cats’ everyday care.',
 upcomingCare:'Things You Need to Know',upcomingSub:'Your next care dates, based on records you entered.',
 spendBreakdown:'This Month’s Spending',spendBreakdownSub:'A quick look at your cat-care expenses.',
 viewSpend:'View spend',monthTotal:'Month total',dailyTipTitle:'Daily Cat Care Tip',
 dailyTipSub:'Small habits that support everyday wellbeing.',tipOfDay:'TIP OF THE DAY',
 tipDisclaimer:'General educational information only. Ask your veterinarian about your cat’s individual needs.',
 todayLabel:'Today',inDays:'In {n} days',daysLate:'Overdue by {n} days',
 noUpcoming:'No upcoming care reminders. Your cats’ schedule is up to date.',
 tkcKeyLabel:'TKC Commercial Access Key',activateKey:'Activate key',trial:'Trial',licenseAccepted:'Format accepted',licenseNotActive:'Not activated · Key format check only; server verification is not connected.',licenseAcceptedDetails:'Key: TKC-••••-••••-{last} · Accepted {date} · Expiry not verified',
 browserLock:'Browser lock: use your main Safari or Chrome browser. Avoid Private / Incognito mode so your records remain available.',
 afterSales:'After-sales support: temankasihcare@gmail.com',
 monthCatsFood:'Food',monthCatsLitter:'Litter',monthCatsVet:'Vet & Meds',monthCatsGroom:'Grooming',monthCatsOther:'Other'
});
Object.assign(i18n.bm,{
 tagline:'Setiap kucing adalah anugerah dan amanah.',
 welcome:'Semua Tentang Si Comel Di Sini',
 welcomeSub:'Semua yang penting tentang kucing anda di sini.',
 upcomingCare:'Perkara Yang Anda Perlu Tahu',upcomingSub:'Tarikh penjagaan seterusnya berdasarkan rekod anda.',
 spendBreakdown:'Ringkasan Belanja Bulan Ini',spendBreakdownSub:'Lihat ke mana perbelanjaan penjagaan kucing anda.',
 viewSpend:'Lihat belanja',monthTotal:'Jumlah bulan ini',dailyTipTitle:'Tip Penjagaan Hari Ini',
 dailyTipSub:'Amalan kecil untuk penjagaan harian kucing anda.',tipOfDay:'TIP HARI INI',
 tipDisclaimer:'Maklumat umum untuk pendidikan sahaja. Dapatkan nasihat doktor veterinar mengikut keperluan kucing anda.',
 todayLabel:'Hari ini',inDays:'Dalam {n} hari',daysLate:'Lewat {n} hari',
 noUpcoming:'Tiada peringatan penjagaan terdekat. Jadual kucing anda terkini.',
 tkcKeyLabel:'Kunci Akses Komersial TKC',activateKey:'Aktifkan kunci',trial:'Percubaan',licenseAccepted:'Format diterima',licenseNotActive:'Belum diaktifkan · Semakan format kunci sahaja; pengesahan pelayan belum disambungkan.',licenseAcceptedDetails:'Kunci: TKC-••••-••••-{last} · Diterima pada {date} · Tarikh luput belum disahkan',
 exportData:'Simpan salinan data',importData:'Muat naik data',
 localNotice:'Data kucing disimpan dalam browser telefon ini. Simpan salinan data dari semasa ke semasa supaya tidak hilang jika cache browser dipadam.',
 browserLock:'Guna browser utama Safari atau Chrome anda. Elakkan mod Private atau Incognito supaya data tidak hilang.',
 afterSales:'Bantuan selepas jualan: temankasihcare@gmail.com',
 monthCatsFood:'Makanan',monthCatsLitter:'Pasir kucing',monthCatsVet:'Vet & Ubat',monthCatsGroom:'Dandanan',monthCatsOther:'Lain-lain'
});


Object.assign(i18n.en,{
 totalCats:'Total cats :',stockTitle:'Food & Litter Stock',stockSub:'Stock details and estimated finish dates.',
 dryFood:'Dry food',wetFood:'Wet food',catLitter:'Cat litter',brandLabel:'Brand',purchaseDate:'Purchase date',
 quantity:'Pack quantity',unit:'Unit',dailyUsePerCat:'Daily use per cat',anggaranHabis:'Estimated finish',
 updateStock:'Update',noStock:'No stock details yet. Add or update a product in Food & Litter.',
 stockEstimateNote:'Estimates use your cat count and planning rates: dry food 65 g per cat daily, litter 250 g per cat daily. Wet food needs a daily-use value. Actual use varies.',showStock:'Show stock ▾',hideStock:'Hide stock ▴',brandProductName:'Brand & Product Name',purchaseDateLabel:'Purchase date',quantityLabel:'Weight / quantity',restockReminder:'Remind me 3 days before it runs out',dailyUseLabel:'Daily use per cat',
 spendBreakdownSub:'A quick look at your cat-care expenses.',showBreakdown:'Show breakdown ▾',hideBreakdown:'Hide breakdown ▴',
 tipHydration:'Hydration',tipHydrationText:'In Malaysia’s warm weather, keep several clean water points around the home. Refresh the water daily and monitor whether your cat’s drinking habits change.',
 tipParasite:'Flea & Deworming Rhythm',tipParasiteText:'Use flea prevention and deworming products only at the interval on the product label or advised by your veterinarian. The right schedule depends on the product, age and lifestyle.',
 tipLitter:'Litter Box Hygiene',tipLitterText:'Scoop litter daily and clean the tray regularly. For multi-cat homes, provide enough trays in separate, accessible locations and watch for changes in toileting habits.',
 purchaseDateLabel:'Purchase date',quantityLabel:'Weight / quantity',unitLabel:'Unit',dailyUseLabel:'Daily use per cat',priceRM:'Price (RM) — optional',unitKg:'kg',unitLiter:'Liter (L)',unitCan:'cans / pouches',runsOutToday:'Runs out today',overdueBy:'Overdue by {n} days',stockLow:'Stock running low',daysLeftLabel:'{n} days left'
});
Object.assign(i18n.bm,{
 totalCats:'Jumlah kucing :',stockTitle:'Stok Makanan & Pasir',stockSub:'Maklumat stok dan anggaran tarikh habis.',
 dryFood:'Dry food',wetFood:'Wet food',catLitter:'Pasir kucing',brandLabel:'Jenama',purchaseDate:'Tarikh beli',
 quantity:'Berat / kuantiti',unit:'Unit',dailyUsePerCat:'Penggunaan harian setiap kucing',anggaranHabis:'Anggaran habis',
 updateStock:'Kemaskini',noStock:'Belum ada maklumat stok. Tambah atau kemas kini produk di bahagian Makanan & Pasir.',
 stockEstimateNote:'Anggaran menggunakan bilangan kucing dan kadar perancangan: dry food 65 g seekor sehari, pasir 250 g seekor sehari. Wet food memerlukan kadar penggunaan harian. Penggunaan sebenar mungkin berbeza.',showStock:'Lihat stok ▾',hideStock:'Tutup stok ▴',brandProductName:'Jenama & Nama Produk',purchaseDateLabel:'Tarikh beli',quantityLabel:'Berat / Kuantiti',restockReminder:'Ingatkan saya 3 hari sebelum habis',dailyUseLabel:'Penggunaan harian setiap kucing',
 spendBreakdownSub:'Pecahan perbelanjaan kucing anda.',showBreakdown:'Lihat pecahan ▾',hideBreakdown:'Tutup pecahan ▴',
 tipHydration:'Pengambilan air',tipHydrationText:'Dalam cuaca panas di Malaysia, sediakan beberapa tempat air bersih di rumah. Tukar air setiap hari dan perhatikan jika tabiat minum kucing berubah.',
 tipParasite:'Jadual kawalan kutu & ubat cacing',tipParasiteText:'Gunakan produk pencegahan kutu dan ubat cacing mengikut sela masa pada label atau nasihat doktor veterinar. Jadual yang sesuai bergantung pada produk, umur dan gaya hidup kucing.',
 tipLitter:'Kebersihan bekas pasir',tipLitterText:'Cedok pasir setiap hari dan cuci bekas secara berkala. Untuk rumah yang mempunyai beberapa ekor kucing, sediakan bekas yang mencukupi di lokasi berasingan dan mudah dicapai.',
 purchaseDateLabel:'Tarikh beli',quantityLabel:'Berat / kuantiti',unitLabel:'Unit',dailyUseLabel:'Penggunaan harian setiap kucing',priceRM:'Harga (RM) — pilihan',unitKg:'kg',unitLiter:'Liter (L)',unitCan:'tin / pek',runsOutToday:'Habis hari ini',overdueBy:'Lewat {n} hari',stockLow:'Stok hampir habis',daysLeftLabel:'{n} hari lagi'
});
i18n.en.edit='Edit'; i18n.en.foodLitter='Food & Litter'; i18n.en.nearbyVets='Nearby Vets'; i18n.en.memories='Memories';
i18n.bm.edit='Edit'; i18n.bm.foodLitter='Makanan & Pasir'; i18n.bm.nearbyVets='Klinik Vet'; i18n.bm.memories='Kenangan';

let selectedSpendMonth=today().slice(0,7),db=null,lang=storageGet(PREF.lang)||'en',theme=storageGet(PREF.theme)||'light',activeTab='home',editingProductId=null,selectedMemoryCatId='all',passportCatId=null;
const t=k=>(i18n[lang]&&i18n[lang][k])||i18n.en[k]||k;
function openDB(){return new Promise((resolve,reject)=>{
 if(!('indexedDB' in window)||!window.indexedDB){reject(new Error('IndexedDB is not supported.'));return;}
 let req;try{req=indexedDB.open(DB_NAME,DB_VERSION);}catch(err){reject(err);return;}
 req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains(STORE_NAME))d.createObjectStore(STORE_NAME,{keyPath:'id'});};
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||new Error('IndexedDB could not be opened.'));
 req.onblocked=()=>reject(new Error('IndexedDB is blocked by another tab.'));
 });}
function tx(mode='readonly'){
 if(!db)throw new Error('IndexedDB is not open.');
 return db.transaction(STORE_NAME,mode).objectStore(STORE_NAME);
}
function fallbackRead(){const raw=window.localStorage.getItem(FALLBACK_RECORDS_KEY);if(!raw)return [];const parsed=JSON.parse(raw);return Array.isArray(parsed)?parsed:[];}
function fallbackWrite(rows){window.localStorage.setItem(FALLBACK_RECORDS_KEY,JSON.stringify(rows));}
function all(){
 if(storageMode==='localstorage')return Promise.resolve(fallbackRead());
 return new Promise((resolve,reject)=>{try{const r=tx().getAll();r.onsuccess=()=>resolve(r.result||[]);r.onerror=()=>reject(r.error);}catch(err){reject(err);}});
}
function put(item){
 if(storageMode==='localstorage'){const rows=fallbackRead(),i=rows.findIndex(x=>x.id===item.id);if(i<0)rows.push(item);else rows[i]=item;fallbackWrite(rows);return Promise.resolve();}
 return new Promise((resolve,reject)=>{try{const r=tx('readwrite').put(item);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error);}catch(err){reject(err);}});
}
function remove(id){
 if(storageMode==='localstorage'){fallbackWrite(fallbackRead().filter(x=>x.id!==id));return Promise.resolve();}
 return new Promise((resolve,reject)=>{try{const r=tx('readwrite').delete(id);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error);}catch(err){reject(err);}});
}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2100);}
function setTheme(v){
 theme=v==='dark'?'dark':'light';
 document.documentElement.dataset.theme=theme;
 storageSet(PREF.theme,theme);
 const svg=$('#themeSvg'); if(svg)svg.innerHTML=theme==='dark'
  ?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'
  :'<path d="M20.5 14.2A8.4 8.4 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>';
 const meta=$('meta[name="theme-color"]');if(meta)meta.content=theme==='dark'?'#191716':'#FAF7F2';
}
function setLang(v){
 lang=v==='bm'?'bm':'en';storageSet(PREF.lang,lang);
 document.documentElement.lang=lang==='bm'?'ms':'en';
 $$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(t(key))el.textContent=t(key);});
 [['langEN','langTopEN','en'],['langBM','langTopBM','bm']].forEach(([settingsId,topId,value])=>{const selected=lang===value;[settingsId,topId].forEach(id=>{const el=$('#'+id);if(el){el.classList.toggle('primary',selected);el.classList.toggle('active',selected);el.setAttribute('aria-pressed',String(selected));}});});
 updateOwnerGreeting();updateTermsSettings();if($('#licenseStatus'))refreshLicense();if(db||storageMode==='localstorage')render().catch(console.error);
}
function updateOwnerGreeting(){
 const el=$('#ownerPill');if(!el)return;
 const hour=new Date().getHours();let greeting;
 if(hour>=5&&hour<12)greeting=lang==='bm'?'Selamat pagi,':'Good morning,';
 else if(hour>=12&&hour<15)greeting=lang==='bm'?'Selamat tengah hari,':'Good afternoon,';
 else if(hour>=15&&hour<19)greeting=lang==='bm'?'Selamat petang,':'Good evening,';
 else greeting=lang==='bm'?'Selamat malam,':'Good evening,';
 const name=(storageGet(PREF.owner)||'').trim()||(lang==='bm'?'Pemilik Kucing':'Cat Lover');
 el.innerHTML=`<span class="greeting-time">${esc(greeting)}</span><strong class="greeting-name">${esc(name.slice(0,18))}</strong>`;
}

function validateLocalLicense(raw){const key=String(raw||'').trim().toUpperCase();return {key,valid:/^TKC-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(key)};}
function refreshLicense(){let record=null;try{record=JSON.parse(storageGet('mykucing_license_v1')||'null')}catch{}const active=!!(record&&record.status==='local-format-accepted');const status=$('#licenseStatus'),details=$('#licenseDetails');if(status)status.textContent=active?t('licenseAccepted'):t('trial');if(details)details.textContent=active?t('licenseAcceptedDetails').replace('{last}',String(record.key||'').split('-')[3]||'••••').replace('{date}',record.activatedAt||'—'):t('licenseNotActive');}
async function scanExpenseImagePlaceholder(file){return {enabled:false,status:'not_configured',fileName:file?.name||null,message:'Receipt and Shopee scanning requires a secure AI service.'};}
async function analyzeProductLabelPlaceholder(file){return {enabled:false,status:'not_configured',fileName:file?.name||null,message:'Food and litter label analysis requires a secure AI service.'};}
window.MyKucingAIHooks={scanExpenseImagePlaceholder,analyzeProductLabelPlaceholder};
function switchTab(tab){
 activeTab=tab;
 $$('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
 $$('.panel').forEach(panel=>panel.classList.toggle('active',panel.id==='panel-'+tab));
 $$('.explore-content').forEach(panel=>panel.classList.remove('active'));
 window.scrollTo({top:0,behavior:'auto'});
}
function showExploreContent(name){
 activeTab='explore';
 $$('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab==='explore'));
 const home=$('#panel-explore');if(home)home.classList.remove('active');
 $$('.panel').forEach(panel=>{if(panel.id!=='panel-explore')panel.classList.remove('active');});
 $$('.explore-content').forEach(panel=>panel.classList.toggle('active',panel.id==='panel-'+name));
 window.scrollTo({top:0,behavior:'auto'});
}
function modal(open){const el=$('#formModal');if(!el)return;el.classList.toggle('open',open);el.setAttribute('aria-hidden',String(!open));if(!open){editingProductId=null;const form=$('#itemForm');if(form){form.dataset.editId='';form.dataset.kind='';form.dataset.saving='false';}}}
function catsFrom(rows){return rows.filter(x=>x.kind==='cat');}
function catLabel(id,rows){return id==='all'?t('shared'):(catsFrom(rows).find(c=>c.id===id)?.name||t('shared'));}
function dateStatus(date){return date<today()?'overdue':date===today()?'dueToday':'upcoming';}
function localDateAtMidnight(value){const [y,m,d]=String(value||'').split('-').map(Number);return y&&m&&d?new Date(y,m-1,d):null;}
function daysFromToday(value){const target=localDateAtMidnight(value),base=localDateAtMidnight(today());return target&&base?Math.round((target-base)/86400000):null;}
function countdownLabel(value){const days=daysFromToday(value);if(days===null)return '';if(days<0)return t('daysLate').replace('{n}',Math.abs(days));if(days===0)return t('todayLabel');return t('inDays').replace('{n}',days);}
const dailyTips={
 en:[
  {title:'Water & Food Bowl Placement',text:'Many cats prefer water away from food and toileting areas. Place clean water stations in separate, quiet locations around the home; there is no required universal distance.'},
  {title:'Transition Food Gradually',text:'A sudden food change can upset digestion. Start with about 25% new food and 75% familiar food, then increase the new food gradually over roughly seven days. Slow down if your cat develops digestive upset.'},
  {title:'Early Urinary Warning Signs',text:'Repeated trips to the litter tray, straining, crying, or passing only drops can signal a urinary problem. If your cat cannot pass urine, seek emergency veterinary care immediately; a blockage can be life-threatening.'},
  {title:'Wide, Shallow Food Dishes',text:'Some cats dislike deep, narrow bowls that press against their whiskers. A wide, shallow dish can make mealtimes more comfortable. “Whisker fatigue” itself is not a firmly established medical diagnosis.'},
  {title:'Litter Depth & Scent',text:'A litter layer around 5–7 cm works for many clumping litters, but follow the product guidance and your cat’s preference. Strong fragrances may deter scent-sensitive cats; choose unscented litter if needed.'},
  {title:'The Flea Life Cycle at Home',text:'Adult fleas are only one part of the problem. Eggs and immature stages can remain in bedding, carpets and sofa gaps. Use vet-approved prevention consistently and clean resting areas; treat every household pet as advised.'},
  {title:'Brush to Manage Loose Coat',text:'Set a calm brushing rhythm suited to coat length: several times a week for many medium- or long-haired cats, and as needed for short coats. Increase gently during shedding and stop if the skin looks sore.'},
  {title:'Make Play Feel Like Hunting',text:'Use short interactive play sessions that let your cat stalk, chase and catch a toy. A session before the evening meal or bedtime can provide enrichment; let the cat catch the toy and avoid using hands as prey.'},
  {title:'Keep the Carrier Familiar',text:'Leave the carrier open in a familiar room with soft bedding and occasional treats. Let your cat explore at its own pace. Familiarity can reduce travel stress, but never force the cat inside as a training shortcut.'},
  {title:'Check Plants & Essential Oils',text:'Some common plants and concentrated essential oils can be toxic to cats. Lilies are especially dangerous. Keep unknown plants and oils out of reach and contact a veterinarian or animal poison service promptly after suspected exposure.'},
  {title:'Look at Teeth Regularly',text:'Lift the lip gently when your cat is relaxed and look for yellow-brown tartar, red gums, drooling or difficulty eating. Dental disease can be painful; arrange a veterinary dental check rather than trying to scrape deposits at home.'},
  {title:'Review Portions as Needs Change',text:'Neutering, ageing and lower activity can change calorie needs. Measure meals, monitor body shape and weight trends, and adjust portions with veterinary guidance instead of relying only on the feeding chart.'}
 ],
 bm:[
  {title:'Kedudukan Bekas Air & Makanan',text:'Banyak kucing lebih selesa minum apabila bekas air tidak diletakkan terlalu dekat dengan makanan atau tempat pasir. Sediakan air bersih di beberapa lokasi yang berasingan dan tenang; tiada jarak wajib yang sesuai untuk semua rumah.'},
  {title:'Tukar Makanan Secara Berperingkat',text:'Pertukaran makanan secara mengejut boleh mengganggu penghadaman. Mulakan dengan kira-kira 25% makanan baharu dan 75% makanan lama, kemudian tambah bahagian makanan baharu secara beransur-ansur selama lebih kurang tujuh hari. Perlahankan proses jika kucing mengalami masalah penghadaman.'},
  {title:'Tanda Awal Masalah Saluran Kencing',text:'Kerap keluar masuk bekas pasir, meneran, mengiau atau hanya mengeluarkan beberapa titis air kencing boleh menandakan masalah kencing. Jika kucing langsung tidak boleh kencing, dapatkan rawatan veterinar kecemasan segera kerana saluran tersumbat boleh mengancam nyawa.'},
  {title:'Pinggan Makanan Lebar & Cetek',text:'Sesetengah kucing kurang selesa dengan mangkuk yang dalam dan sempit kerana misai bergesel pada tepinya. Pinggan yang lebar dan cetek boleh menjadikan waktu makan lebih selesa. Istilah “whisker fatigue” belum diiktiraf sebagai diagnosis perubatan yang kukuh.'},
  {title:'Ketebalan Pasir & Bau',text:'Lapisan pasir sekitar 5–7 cm sesuai untuk banyak jenis pasir bergumpal, tetapi ikut arahan produk dan keselesaan kucing. Bau pewangi yang kuat mungkin tidak disukai kucing yang sensitif; cuba pasir tanpa pewangi jika perlu.'},
  {title:'Kitaran Hidup Kutu di Rumah',text:'Kutu dewasa hanyalah sebahagian daripada masalah. Telur dan peringkat awal kutu boleh berada di alas tidur, karpet dan celah sofa. Gunakan pencegahan yang disyorkan doktor veterinar secara konsisten dan bersihkan kawasan rehat; rawat semua haiwan di rumah mengikut nasihat.'},
  {title:'Rutin Menyikat Bulu',text:'Tetapkan rutin menyikat yang sesuai dengan panjang bulu: beberapa kali seminggu bagi banyak kucing berbulu sederhana atau panjang, manakala bulu pendek mengikut keperluan. Tingkatkan secara lembut ketika musim gugur bulu dan berhenti jika kulit kelihatan sakit.'},
  {title:'Waktu Bermain Seperti Memburu',text:'Lakukan sesi permainan interaktif yang membolehkan kucing menghendap, mengejar dan menangkap mainan. Sesi ringkas sebelum makan malam atau tidur boleh memberi rangsangan mental dan fizikal. Biarkan kucing menangkap mainan dan jangan jadikan tangan sebagai sasaran.'},
  {title:'Biasakan Kucing Dengan Carrier',text:'Biarkan carrier terbuka di ruang yang biasa dengan alas lembut dan snek sekali-sekala. Beri peluang kucing menerokainya sendiri. Kebiasaan ini boleh mengurangkan stres perjalanan, tetapi jangan paksa kucing masuk.'},
  {title:'Semak Tumbuhan & Minyak Pati',text:'Sesetengah tumbuhan rumah dan minyak pati pekat boleh menjadi toksik kepada kucing. Bunga lili sangat berbahaya. Jauhkan tumbuhan atau minyak yang tidak dikenal pasti dan hubungi doktor veterinar segera jika disyaki terdedah.'},
  {title:'Periksa Gigi Secara Berkala',text:'Angkat bibir kucing dengan lembut ketika ia tenang dan perhatikan karang gigi kekuningan, gusi merah, air liur berlebihan atau kesukaran makan. Penyakit gigi boleh menyakitkan; dapatkan pemeriksaan veterinar dan jangan kikis karang gigi sendiri.'},
  {title:'Semak Sukatan Makanan',text:'Pemandulan, peningkatan usia dan aktiviti yang berkurang boleh mengubah keperluan kalori. Sukat makanan, pantau bentuk badan serta perubahan berat, dan laraskan hidangan dengan panduan doktor veterinar — bukan berdasarkan carta pada pek semata-mata.'}
 ]
};

function empty(msg){return `<div class="empty">${esc(msg)}</div>`;}
function catAge(birthday){if(!birthday)return '';const born=localDateAtMidnight(birthday),now=localDateAtMidnight(today());if(!born||born>now)return '';let years=now.getFullYear()-born.getFullYear(),months=now.getMonth()-born.getMonth();if(now.getDate()<born.getDate())months--;if(months<0){years--;months+=12;}if(years>0)return lang==='bm'?`${years} thn${months?` ${months} bln`:''}`:`${years} yr${years===1?'':'s'}${months?` ${months} mo`:''}`;return lang==='bm'?`${Math.max(0,months)} bln`:`${Math.max(0,months)} mo`;}
function genderLabel(value){return value==='male'?t('male'):value==='female'?t('female'):t('unknown');}
function catCard(c){const meta=[c.breed,genderLabel(c.gender),catAge(c.birthday)].filter(Boolean).join(' · ');return `<article class="cat-card card"><div class="cat-photo">${c.photo?`<img src="${c.photo}" alt="${esc(c.name)}">`:'<span>MK</span>'}</div><div class="cat-meta"><strong>${esc(c.name)}</strong><small>${esc(meta||t('catProfile'))}</small><div class="cat-card-actions"><button class="btn tiny" data-view-cat="${esc(c.id)}">${lang==='bm'?'Lihat Profil':'View Profile'}</button><button class="btn tiny" data-edit="${esc(c.id)}">${t('edit')}</button><button class="btn tiny" data-cat-memories="${esc(c.id)}">${t('memories')}</button></div></div></article>`;}
async function openCatPassport(id){const rows=await all(),c=rows.find(x=>x.kind==='cat'&&x.id===id);if(!c)return;passportCatId=id;const set=(q,v)=>{const el=$(q);if(el)el.textContent=v;};const photo=$('#passportPhoto');if(photo){photo.innerHTML=c.photo?`<img src="${esc(c.photo)}" alt="${esc(c.name)}">`:'<span>MK</span>';}
 set('#passportCloseText',lang==='bm'?'Tutup':'Close');set('#passportEditTop',lang==='bm'?'Edit':'Edit');set('#passportName',c.name||'—');set('#passportBreed',c.breed||'—');set('#passportAge',catAge(c.birthday)|| (lang==='bm'?'Umur tidak dinyatakan':'Age not recorded'));set('#passportLabelGender',lang==='bm'?'Jantina':'Gender');set('#passportLabelBirthday',lang==='bm'?'Tarikh Lahir':'Birthday');set('#passportLabelNeutered',lang==='bm'?'Status Mandul':'Neutered / Spayed');set('#passportLabelWeight',lang==='bm'?'Berat Semasa':'Current Weight');set('#passportHeadingConditions',lang==='bm'?'Keadaan Kesihatan':'Medical Conditions');set('#passportHeadingAllergies',lang==='bm'?'Alahan Makanan / Ubat':'Food & Medication Allergies');set('#passportHeadingCertificate',lang==='bm'?'Sijil Baka / Rekod Rasmi':'Breed / Registration Certificate');set('#passportGender',genderLabel(c.gender));set('#passportBirthday',c.birthday||'—');set('#passportNeutered',c.neutered==='yes'?(lang==='bm'?'Sudah mandul':'Neutered / spayed'):c.neutered==='no'?(lang==='bm'?'Belum mandul':'Not neutered'):(lang==='bm'?'Tidak dinyatakan':'Not specified'));set('#passportWeight',c.weight?`${c.weight} kg`:'—');set('#passportBottomMemories',lang==='bm'?'Kenangan Kucing Ini':'This Cat’s Memories');set('#passportBottomEdit',lang==='bm'?'Kemaskini Profil':'Update Profile');set('#passportConditions',c.conditions|| (lang==='bm'?'Tiada rekod':'None recorded'));set('#passportAllergies',c.allergies|| (lang==='bm'?'Tiada rekod alahan':'No allergies recorded'));const allergy=$('#passportAllergyCard');if(allergy)allergy.classList.toggle('has-allergy',!!c.allergies);const cert=$('#passportCertificate');if(cert){cert.innerHTML=c.certificate?.data?`${c.certificate.type==='application/pdf'?`<div class="passport-cert-file">PDF · ${esc(c.certificate.name||'Certificate')}</div>`:`<img class="passport-cert-preview" src="${esc(c.certificate.data)}" alt="Certificate preview">`}<a class="btn" href="${esc(c.certificate.data)}" download="${esc(c.certificate.name||'cat-certificate')}">${lang==='bm'?'Lihat / Muat Turun Sijil':'View / Download Certificate'}</a>`:`<p class="notice">${lang==='bm'?'Tiada sijil dimuat naik.':'No certificate uploaded.'}</p>`;}
 const modalEl=$('#passportModal');modalEl?.classList.add('open');modalEl?.setAttribute('aria-hidden','false');}
function closeCatPassport(){const el=$('#passportModal');el?.classList.remove('open');el?.setAttribute('aria-hidden','true');passportCatId=null;}
async function renderUnsafe(){
 let rows=await all(),cats=catsFrom(rows),care=rows.filter(x=>x.kind==='care'),expenses=rows.filter(x=>x.kind==='expense'),products=rows.filter(x=>x.kind==='product'),memories=rows.filter(x=>x.kind==='memory');
 for(const product of products){try{await syncRestockReminder(product);}catch(sectionError){console.error('MyKucing stock reminder section skipped:',product?.id,sectionError);}}
 rows=await all();cats=catsFrom(rows);care=rows.filter(x=>x.kind==='care');expenses=rows.filter(x=>x.kind==='expense');products=rows.filter(x=>x.kind==='product');memories=rows.filter(x=>x.kind==='memory');
 const putText=(id,value)=>{const el=$('#'+id);if(el)el.textContent=value;};
 const putHTML=(id,value)=>{const el=$('#'+id);if(el)el.innerHTML=value;};
 const month=selectedSpendMonth;
 const monthExpenses=expenses.filter(x=>String(x.date||'').startsWith(month));
 const spent=monthExpenses.reduce((sum,x)=>sum+Number(x.amount||0),0);
 putText('statCats',cats.length);
 const catStrip=$('#catFamilyStrip');if(catStrip){catStrip.innerHTML=`<div class="cat-count-summary">${esc(t('totalCatsLabel'))} : ${cats.length}</div><div class="cat-avatar-scroll">${cats.map(c=>`<div class="cat-avatar-item" title="${esc(c.name)}"><span class="cat-avatar">${c.photo?`<img src="${esc(c.photo)}" alt="">`:`${esc(String(c.name||'?').trim().charAt(0).toUpperCase())}`}</span><small>${esc(c.name)}</small></div>`).join('')||`<span class="cat-strip-empty">${esc(t('emptyCats'))}</span>`}</div>`;}
 putText('expenseTotal',money(expenses.filter(x=>String(x.date||'').startsWith(today().slice(0,7))).reduce((sum,x)=>sum+Number(x.amount||0),0)));
 putText('homeSpendTotal',money(spent));
 const [monthYear,monthNumber]=month.split('-').map(Number);
 const monthDate=new Date(monthYear,monthNumber-1,1);
 putText('spendMonthLabel',monthDate.toLocaleDateString(lang==='bm'?'ms-MY':'en-MY',{month:'long',year:'numeric'}));
 putHTML('allCats',cats.map(catCard).join('')||empty(t('emptyCats')));
 const stockKinds=[
  {key:'Dry food',label:'dryFood',defaultRate:.065,defaultUnit:'kg'},
  {key:'Wet food',label:'wetFood',defaultRate:null,defaultUnit:'cans'},
  {key:'Cat litter',label:'catLitter',defaultRate:.25,defaultUnit:'kg'}
 ];
 const breedMultiplier=cat=>{
  const breed=String(cat.breed||'').toLowerCase();
  return /(maine coon|british shorthair|ragdoll|norwegian forest|siberian)/.test(breed)?1.2:1;
 };
 const averageMultiplier=cats.length?cats.reduce((s,c)=>s+breedMultiplier(c),0)/cats.length:1;
 const stockHTML=stockKinds.map(kind=>{
  const candidates=products.filter(p=>{
   const type=String(p.type||'').toLowerCase();
   if(kind.key==='Dry food')return type==='dry food'||(type==='food'&&/dry/i.test(p.name||''));
   if(kind.key==='Wet food')return type==='wet food'||(type==='food'&&/wet/i.test(p.name||''));
   return type==='cat litter'||type==='litter';
  }).sort((a,b)=>String(b.purchaseDate||'').localeCompare(String(a.purchaseDate||'')));
  const p=candidates[0];
  if(!p)return `<div class="stock-row"><div><strong>${t(kind.label)}</strong><small>${t('noStock')}</small></div><button class="btn tiny" data-action="add-product">${t('updateStock')}</button></div>`;
  const unit=p.unit||kind.defaultUnit,quantity=Number(p.quantity||0);
  const estimate=estimateProductStock(p,cats),finishDate=estimate.finishDate,daysLeft=estimate.daysLeft;
  const finish=finishDate?localDateAtMidnight(finishDate):null;
  const finishText=finish?finish.toLocaleDateString(lang==='bm'?'ms-MY':'en-MY',{day:'numeric',month:'short',year:'numeric'}):'—';
  const bought=p.purchaseDate?new Date(p.purchaseDate+'T12:00:00').toLocaleDateString(lang==='bm'?'ms-MY':'en-MY',{day:'numeric',month:'short',year:'numeric'}):'—';
  const usageNote=kind.key==='Wet food'&&!p.dailyUsePerCat?(lang==='bm'?'Masukkan penggunaan harian setiap kucing untuk anggaran.':'Enter daily use per cat to estimate.'):(daysLeft!==null?(daysLeft<=0?(daysLeft===0?t('runsOutToday'):t('overdueBy').replace('{n}',Math.abs(daysLeft))):(daysLeft<=3?t('stockLow'):t('daysLeftLabel').replace('{n}',daysLeft)))+` · ${finishText}`:'—');
  const stockTone=daysLeft===null?'':daysLeft<=0?'stock-urgent':daysLeft<=3?'stock-warning':'stock-healthy';
  return `<div class="stock-row"><div><strong>${t(kind.label)}</strong><small>${esc(p.brand||p.name)} · ${lang==='bm'?'Beli':'Bought'} ${bought} · ${quantity||'—'} ${esc(unit)}</small><span class="stock-result ${stockTone}">${t('anggaranHabis')}: ${esc(usageNote)}</span></div><button class="btn tiny" data-edit-product="${esc(p.id)}">${t('updateStock')}</button></div>`;
 }).join('');
 window.__mykucingStockHTML=stockHTML+`<small class="notice">${t('stockEstimateNote')}</small>`;
 const careRows=care.slice().sort((a,b)=>String(a.dueDate||'9999-12-31').localeCompare(String(b.dueDate||'9999-12-31')));
 const careHTML=careRows.map(x=>{const isRestock=!!x.autoRestockProductId,stockDays=isRestock&&x.estimatedFinishDate?daysFromToday(x.estimatedFinishDate):null;const urgentRestock=isRestock&&stockDays!==null&&stockDays<=0;const displayDate=isRestock?(x.estimatedFinishDate||x.dueDate):x.dueDate;const careStatus=urgentRestock?(lang==='bm'?'Segera':'Urgent'):(x.dueDate?t(dateStatus(x.dueDate)):t('upcoming'));return `<div class="list-row"><div class="list-main"><strong>${esc(x.title||x.type||t('careRecord'))}</strong><small>${esc(catLabel(x.catId,rows))} · ${esc(x.type||'')} · ${esc(displayDate||'')}</small></div><span class="pill ${urgentRestock?'status-urgent':''}">${careStatus}</span><div class="row-actions"><button class="btn tiny" data-done="${esc(x.id)}">${x.done?t('reopen'):t('done')}</button><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div></div>`;}).join('');
 putHTML('careList',careHTML||empty(t('emptyCare')));
 const activeCare=careRows.filter(x=>!x.done&&x.dueDate);
 const homeEntries=[];const groupedCare=new Map();
 for(const item of activeCare){
  if(item.autoRestockProductId||!item.catId||item.catId==='all') {homeEntries.push({items:[item],grouped:false});continue;}
  const key=`${String(item.type||item.title||'').trim().toLocaleLowerCase()}|${String(item.dueDate||'')}`;
  if(!groupedCare.has(key))groupedCare.set(key,[]);
  groupedCare.get(key).push(item);
 }
 for(const items of groupedCare.values())homeEntries.push({items,grouped:items.length>1});
 const urgency=entry=>{
  const x=entry.items[0],days=daysFromToday(x.dueDate),stockDays=x.autoRestockProductId?daysFromToday(x.estimatedFinishDate):null;
  if(x.autoRestockProductId&&stockDays!==null&&stockDays<=3)return 0;
  if(days<0)return 0;
  if(days===0)return 1;
  return 2;
 };
 homeEntries.sort((a,b)=>urgency(a)-urgency(b)||String(a.items[0].dueDate||'').localeCompare(String(b.items[0].dueDate||'')));
 // Home alert banner: only active overdue/due-today care and 1–3 day / depleted restock items.
 const alertItems=homeEntries.flatMap(entry=>entry.items.map(item=>({items:[item],grouped:false}))).map(entry=>{
  const item=entry.items[0],isRestock=!!item.autoRestockProductId;
  const stockDays=isRestock&&item.estimatedFinishDate?daysFromToday(item.estimatedFinishDate):null;
  const dueDays=daysFromToday(item.dueDate);
  let tone='',message='',priority=9;
  if(isRestock&&stockDays!==null&&stockDays<=0){tone='urgent';priority=0;message=lang==='bm'?(stockDays===0?'habis hari ini':'stok habis'):(stockDays===0?'runs out today':'out of stock');}
  else if(isRestock&&stockDays!==null&&stockDays>=1&&stockDays<=3){tone='warning';priority=3;message=lang==='bm'?'stok hampir habis':'stock running low';}
  else if(!isRestock&&dueDays!==null&&dueDays<0){tone='urgent';priority=1;message=lang==='bm'?'dah terlepas':'overdue';}
  else if(!isRestock&&dueDays===0){tone='warning';priority=2;message=lang==='bm'?'perlu hari ini':'due today';}
  if(!tone)return null;
  let label=item.title||item.type||t('careRecord');
  if(isRestock){const product=products.find(p=>p.id===item.autoRestockProductId);if(product){const rawType=String(product.type||'').toLowerCase();label=rawType.includes('dry')?t('dryFood'):rawType.includes('wet')?t('wetFood'):rawType.includes('litter')?t('catLitter'):(product.type||(lang==='bm'?'Stok':'Stock'));}else label=String(label).replace(/^Restock:\s*/i,'');}
  return {item,tone,message,label,priority};
 }).filter(Boolean).sort((a,b)=>a.priority-b.priority);
 const alertBanner=$('#homeAlertBanner');
 const dismissedToday=storageGet('mykucing_home_alert_dismissed_v1')===today();
 if(alertBanner){
  if(alertItems.length&&!dismissedToday){
   const top=alertItems[0],remaining=alertItems.length-1;
   const summary=`${top.label} ${top.message}${remaining>0?(lang==='bm'?` · +${remaining} lagi`:` · +${remaining} more`):''}`;
   const text=$('#homeAlertText');if(text)text.textContent=summary;
   alertBanner.className=`home-alert-banner ${top.tone}`;alertBanner.hidden=false;
   const check=$('#homeAlertCheck'),dismiss=$('#homeAlertDismiss');if(check)check.textContent=lang==='bm'?'Semak':'Check';
   if(dismiss)dismiss.setAttribute('aria-label',lang==='bm'?'Tutup peringatan':'Dismiss alert');
  }else alertBanner.hidden=true;
 }
 const homeRowHTML=entry=>{
  const x=entry.items[0],days=daysFromToday(x.dueDate),stockDays=x.autoRestockProductId?daysFromToday(x.estimatedFinishDate):null;
  const isUrgentStock=!!x.autoRestockProductId&&stockDays!==null&&stockDays<=0;
  const isLowStock=!!x.autoRestockProductId&&stockDays!==null&&stockDays>=1&&stockDays<=3;
  const pill=x.autoRestockProductId?(isUrgentStock?(stockDays===0?(lang==='bm'?'Habis hari ini':'Runs out today'):(lang==='bm'?'Stok habis':'Out of stock')):(isLowStock?(lang==='bm'?'Stok hampir habis':'Stock running low'):(stockDays!==null?(lang==='bm'?`Habis ${stockDays} hari lagi`:`Runs out in ${stockDays}d`):countdownLabel(x.dueDate)))):countdownLabel(x.dueDate);
  const status=isUrgentStock?'urgent':isLowStock?'warning':(days<0?'overdue':'');
  const displayDate=x.autoRestockProductId?(x.estimatedFinishDate||x.dueDate):x.dueDate;
  if(entry.grouped){
   const countLabel=`${entry.items.length} ${lang==='bm'?'kucing':'cats'}`;
   const individuals=entry.items.map(item=>`<div class="home-care-individual"><span>${esc(catLabel(item.catId,rows))}</span><button class="btn tiny" data-done="${esc(item.id)}">${t('done')}</button></div>`).join('');
   return `<details class="home-care-group"><summary class="list-row home-care-row"><div class="list-main"><strong>${esc(x.title||x.type||t('careRecord'))}</strong><small>${esc(x.type||'')} · ${esc(x.dueDate)}</small></div><span class="pill">${esc(countLabel)}</span><span class="countdown ${status}">${esc(pill)}</span></summary><div class="home-care-group-actions"><button class="btn tiny primary" data-done-all="${entry.items.map(item=>esc(item.id)).join(',')}">${lang==='bm'?'Selesai semua':'Done all'}</button><div class="home-care-individuals">${individuals}</div></div></details>`;
  }
  return `<div class="list-row home-care-row"><div class="list-main"><strong>${esc(x.title||x.type||t('careRecord'))}</strong><small>${esc(catLabel(x.catId,rows))} · ${esc(x.type||'')} · ${esc(displayDate||'')}</small></div><span class="countdown ${status}">${esc(pill)}</span><button class="btn tiny" data-done="${esc(x.id)}">${t('done')}</button></div>`;
 };
 putHTML('homeCare',homeEntries.slice(0,3).map(homeRowHTML).join('')||empty(t('noUpcoming')));
 const viewAllButton=$('#homeCareViewAll');if(viewAllButton){const label=lang==='bm'?'Lihat semua':'View all';viewAllButton.textContent=`${label} (${homeEntries.length})`;viewAllButton.setAttribute('aria-label',`${label}, ${homeEntries.length}`);}
 const categoryDefs=[
  {key:'Food',label:'monthCatsFood',match:c=>c==='food'||c==='cat food'},
  {key:'Litter',label:'monthCatsLitter',match:c=>c==='litter'||c==='cat litter'},
  {key:'Vet & Meds',label:'monthCatsVet',match:c=>['vet','medical','medication','medicine','vet & medical'].some(v=>c.includes(v))},
  {key:'Grooming',label:'monthCatsGroom',match:c=>c.includes('groom')},
  {key:'Other',label:'monthCatsOther',match:c=>!['food','cat food','litter','cat litter'].includes(c)&&!['vet','medical','medication','medicine','vet & medical'].some(v=>c.includes(v))&&!c.includes('groom')}
 ];
 const breakdown=categoryDefs.map(def=>({label:t(def.label),total:monthExpenses.filter(x=>def.match(String(x.category||'').toLowerCase())).reduce((sum,x)=>sum+Number(x.amount||0),0)}));
 putHTML('homeSpendBreakdown',breakdown.map(x=>`<div class="spend-category"><span>${esc(x.label)}</span><strong>${money(x.total)}</strong></div>`).join(''));
 const spendPanel=$('#homeSpendBreakdown'),spendButton=$('#spendToggle');if(spendPanel&&spendButton){const isOpen=spendPanel.classList.contains('open');spendButton.textContent=isOpen?t('hideBreakdown'):t('showBreakdown');spendButton.setAttribute('aria-expanded',String(isOpen));}
 const stockWrap=$('#homeStockWrap');putHTML('homeStock',window.__mykucingStockHTML||'');if(stockWrap)stockWrap.hidden=!stockWrap.classList.contains('open');const stockButton=$('#stockToggle');if(stockButton){const stockOpen=!!stockWrap&&!stockWrap.hidden;stockButton.textContent=stockOpen?t('hideStock'):t('showStock');stockButton.setAttribute('aria-expanded',String(stockOpen));}
 const tipList=dailyTips[lang]||dailyTips.en;
 const dayIndex=Math.floor(Date.now()/86400000),tipStart=dayIndex%tipList.length;
 const todaysTips=[0,1,2].map(offset=>tipList[(tipStart+offset)%tipList.length]);
 putHTML('tipSlider',todaysTips.map((tip,i)=>`<section class="tip-slide"><strong>${esc(tip.title)}</strong><p>${esc(tip.text)}</p></section>`).join(''));
 const tipDots=$('#tipDots');if(tipDots)tipDots.innerHTML=todaysTips.map((tip,i)=>`<button type="button" class="tip-dot${i===0?' active':''}" data-tip-dot="${i}" aria-label="${lang==='bm'?'Petua':'Tip'} ${i+1}"></button>`).join('');
 
 putHTML('expenseList',expenses.slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).map(x=>`<div class="list-row"><div class="list-main"><strong>${esc(x.description||x.category||t('expenseRecord'))}</strong><small>${esc(x.category||'')} · ${esc(catLabel(x.catId,rows))} · ${esc(x.date||'')}${x.merchant?' · '+esc(x.merchant):''}</small></div><strong>${money(x.amount)}</strong><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div>`).join('')||empty(t('emptyExpenses')));
 putHTML('productList',products.map(x=>`<div class="list-row">${x.photo?`<img class="product-list-thumb" src="${esc(x.photo)}" alt="">`:''}<div class="list-main"><strong>${esc(x.name)}</strong><small>${esc(x.type)}${x.brand?' · '+esc(x.brand):''}</small></div><button class="btn tiny" data-edit-product="${esc(x.id)}">${t('edit')}</button><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div>`).join('')||empty(t('emptyProducts')));
 const photoMemories=memories.filter(x=>!!x.photo).length;putText('memoryPhotoCount',`${photoMemories} / 60 ${lang==='bm'?'gambar':'photos'}`);putText('memoryPhotoLimitNotice',photoMemories>=60?(lang==='bm'?'Had 60 gambar telah dicapai. Eksport sandaran dahulu sebelum menambah gambar baharu.':'The 60-photo limit has been reached. Export a backup before adding more photos.'):'');const filteredMemories=memories.filter(x=>selectedMemoryCatId==='all'||x.catId===selectedMemoryCatId);putHTML('memoryCatFilters',`<button type="button" class="memory-filter ${selectedMemoryCatId==='all'?'active':''}" data-memory-filter="all">${lang==='bm'?'Semua Kucing':'All Cats'}</button>${cats.map(c=>`<button type="button" class="memory-filter ${selectedMemoryCatId===c.id?'active':''}" data-memory-filter="${esc(c.id)}">${esc(c.name)}</button>`).join('')}`);putHTML('memoryList',filteredMemories.slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).map(x=>`<article class="memory-card"><div class="memory-card-image">${x.photo?`<img src="${esc(x.photo)}" alt="${esc(x.title)}">`:''}</div><div class="memory-card-copy"><strong>${esc(x.title)}</strong><small>${esc(catLabel(x.catId,rows))} · ${esc(x.date||'')}${x.note?' · '+esc(x.note):''}</small></div><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></article>`).join('')||empty(t('emptyMemories')));
}
async function render(){try{await renderUnsafe();return true;}catch(error){console.error('MyKucing render section failed; stored records were not changed:',error);return false;}}
const fields={
cat:[['name','text','name',true],['breed','text','breed',false],['gender','select','gender',false,['unknown','female','male']],['birthday','date','birthday',false]],
care:[['title','text','title',true],['catId','select','selectCat',false],['type','select','type',true,['Vaccination','Deworming','Medication','Vet visit','Other']],['dueDate','date','dueDate',true],['notes','textarea','notes',false]],
expense:[['description','text','description',true],['category','select','category',true,['Food','Litter','Cat Food','Cat Litter','Vet','Medication','Grooming','Accessories','Other']],['catId','select','selectCat',false],['amount','number','amount',true],['date','date','date',true],['merchant','text','merchant',false]],
product:[['brandName','text','brandProductName',true],['type','select','productType',true,['Dry food','Wet food','Cat litter']],['purchaseDate','date','purchaseDateLabel',true],['quantity','number','quantityLabel',true],['priceRM','number','priceRM',false],['restockReminder','checkbox','restockReminder',false],['dailyUsePerCat','number','dailyUseLabel',false],['notes','textarea','notes',false]],
memory:[['title','text','title',true],['catId','select','selectCat',false],['date','date','date',true],['note','textarea','note',false]]
};
async function openForm(kind,id){const rows=await all(),existing=id?rows.find(x=>x.id===id):null;editingProductId=kind==='product'&&existing?.kind==='product'?existing.id:null;if(kind==='cat'&&!existing&&catsFrom(rows).length>=20){toast(t('maxCatsReached'));return;}const title={cat:t('addCat'),care:t('addReminder'),expense:t('addExpense'),product:t('addProduct'),memory:t('addMemory')}[kind];$('#modalTitle').textContent=existing?(t(kind==='cat'?'catProfile':kind+'Record')):title;let html='';if(kind==='cat'){html+=`<div class="field"><label>${lang==='bm'?'Gambar kucing (pilihan)':'Cat photo (optional)'}</label><div class="cat-photo-actions"><button class="btn" type="button" id="catCameraBtn">${lang==='bm'?'Ambil Gambar':'Take Photo'}</button><button class="btn" type="button" id="catGalleryBtn">${lang==='bm'?'Pilih Galeri':'Choose Gallery'}</button></div><input id="catCameraInput" type="file" accept="image/*" capture="environment" hidden><input id="catGalleryInput" type="file" accept="image/*" hidden><div class="cat-photo-editor"><div id="catPhotoPreview" class="cat-photo-preview" tabindex="0" aria-label="${lang==='bm'?'Seret gambar untuk laras posisi':'Drag photo to adjust position'}">${existing?.photo?`<img src="${esc(existing.photo)}" alt="Cat photo preview">`:'<span>Preview</span>'}</div><div class="cat-photo-controls"><label for="catPhotoZoom">Zoom <output id="catPhotoZoomValue">1.0x</output></label><input id="catPhotoZoom" type="range" min="1" max="2.5" step="0.1" value="1"><small>${lang==='bm'?'Seret gambar untuk laras posisi':'Drag photo to adjust position'}</small></div></div><button type="button" class="btn cat-ai-coming" disabled aria-disabled="true">${t('aiBreedComing')}</button></div>`;}if(kind==='cat'){html+=`<div class="field"><label>${lang==='bm'?'Status Mandul':'Neutered / Spayed'}</label><select name="neutered"><option value="">${lang==='bm'?'Tidak dinyatakan':'Not specified'}</option><option value="yes" ${existing?.neutered==='yes'?'selected':''}>${lang==='bm'?'Sudah mandul':'Neutered / spayed'}</option><option value="no" ${existing?.neutered==='no'?'selected':''}>${lang==='bm'?'Belum mandul':'Not neutered'}</option></select></div><div class="field"><label>${lang==='bm'?'Berat Semasa (kg)':'Current Weight (kg)'}</label><input name="weight" type="number" min="0" max="50" step="0.1" value="${esc(existing?.weight||'')}" placeholder="4.5"></div><div class="field"><label>${lang==='bm'?'Keadaan Kesihatan':'Medical Conditions'}</label><input name="conditions" type="text" maxlength="300" value="${esc(existing?.conditions||'')}" placeholder="${lang==='bm'?'cth. Asma, Perut sensitif':'e.g. Asthma, Sensitive stomach'}"></div><div class="field"><label>${lang==='bm'?'Alahan Makanan / Ubat':'Food or Medication Allergies'}</label><input name="allergies" type="text" maxlength="300" value="${esc(existing?.allergies||'')}" placeholder="${lang==='bm'?'cth. Alah ayam, Alah ubat kutu X':'e.g. Chicken, flea medication X'}"></div><div class="field passport-certificate-field"><label class="check-field"><input type="checkbox" id="hasCertificate" ${existing?.certificate?.data?'checked':''}> ${lang==='bm'?'Ada sijil baka / pendaftaran':'Has pedigree / registration certificate'}</label><div id="certificateUploadArea" ${existing?.certificate?.data?'':'hidden'}><div class="cat-photo-actions"><button class="btn" type="button" id="certificateCameraBtn">${lang==='bm'?'Ambil Gambar':'Take Photo'}</button><button class="btn" type="button" id="certificateFileBtn">${lang==='bm'?'Muat Naik Sijil':'Upload Certificate'}</button></div><input id="certificateCameraInput" type="file" accept="image/*" capture="environment" hidden><input id="certificateFileInput" type="file" accept="image/*,application/pdf,.pdf" hidden><div id="certificatePreview" class="certificate-preview">${existing?.certificate?.data?(existing.certificate.type==='application/pdf'?`PDF · ${esc(existing.certificate.name||'Certificate')}`:`<img src="${esc(existing.certificate.data)}" alt="Certificate preview">`):''}</div><small>${lang==='bm'?'Imej dimampatkan maksimum 1.5 MB · PDF maksimum 2 MB':'Images compressed to max 1.5 MB · PDF up to 2 MB'}</small></div></div>`;}if(kind==='product'){html+=`<div class="product-photo-capture"><label class="photo-capture-btn" for="productPhotoCapture">${lang==='bm'?'Ambil Gambar Pek / Resit':'Snap Pack or Receipt'}<input id="productPhotoCapture" type="file" accept="image/*" capture="environment" hidden></label><div id="productPhotoPreview" class="product-photo-preview">${existing?.photo?`<img src="${esc(existing.photo)}" alt="Product pack or receipt preview">`:`<span>${lang==='bm'?'Pratonton gambar akan dipaparkan di sini':'Photo preview will appear here'}</span>`}</div></div>`;}
if(kind==='memory'){const count=(await all()).filter(x=>x.kind==='memory'&&x.photo).length;html+=`<div class="field"><label>${lang==='bm'?'Gambar kenangan (pilihan)':'Memory photo (optional)'}</label><div class="cat-photo-actions"><button class="btn" type="button" id="memoryCameraBtn">${lang==='bm'?'Ambil Gambar':'Take Photo'}</button><button class="btn" type="button" id="memoryGalleryBtn">${lang==='bm'?'Pilih Galeri':'Choose Gallery'}</button></div><input id="memoryCameraInput" type="file" accept="image/*" capture="environment" hidden><input id="memoryGalleryInput" type="file" accept="image/*" hidden><div id="memoryPhotoPreview" class="memory-photo-preview">${lang==='bm'?'Pratonton gambar':'Photo preview'}</div><div class="memory-photo-count" id="memoryModalPhotoCount">${count} / 60 ${lang==='bm'?'gambar':'photos'}</div><small>${lang==='bm'?'Gambar dikecilkan kepada maksimum 800px, JPEG 0.75. Had 60 gambar untuk satu rumah.':'Photos are resized to max 800px, JPEG 0.75. Household limit: 60 photos.'}</small></div>`;}
for(const [name,type,label,required,opts] of fields[kind]){if(kind==='cat'&&name==='photo')continue;let value=existing?.[name]??(kind==='memory'&&name==='catId'&&selectedMemoryCatId!=='all'?selectedMemoryCatId:(name==='date'||name==='dueDate'||name==='purchaseDate'?today():''));if(kind==='product'&&name==='brandName')value=existing?([existing.brand,existing.name].filter(Boolean).join(' ').trim()):'';if(kind==='product'&&name==='restockReminder')value=existing?existing.restockReminder!==false:true;html+=`<div class="field${kind==='product'&&name==='dailyUsePerCat'?' daily-use-field':''}"${kind==='product'&&name==='dailyUsePerCat'?' data-daily-use-field':''}>${type==='checkbox'?'':`<label>${t(label)}${required?' *':''}</label>`}`;
if(type==='checkbox')html+=`<label class="check-field"><input name="${name}" type="checkbox" ${value?'checked':''}> ${t(label)}</label>`;
else if(type==='select'){let options=name==='catId'?[['all',t('shared')],...catsFrom(rows).map(c=>[c.id,c.name])]:opts.map(o=>[o,o==='unknown'?t('unknown'):o==='female'?t('female'):o==='male'?t('male'):kind==='product'&&o==='Cat litter'?(lang==='bm'?'Pasir kucing':'Cat litter'):o]);html+=`<select name="${name}">${options.map(([v,l])=>`<option value="${esc(v)}" ${value===v?'selected':''}>${esc(l)}</option>`).join('')}</select>`;}
else if(type==='textarea')html+=`<textarea name="${name}">${esc(value)}</textarea>`;
else if(type==='file'&&kind!=='cat')html+=`<input name="${name}" type="file" accept="image/*">`;
else if(kind==='product'&&name==='quantity')html+=`<div class="quantity-unit"><input name="quantity" type="number" value="${esc(value)}" min="0.1" step="0.1" required><select name="unit" id="productUnitSelect" aria-label="${t('unitLabel')}"><option value="kg" ${(existing?.unit||'kg')==='kg'?'selected':''}>kg</option><option value="Liter (L)" ${existing?.unit==='Liter (L)'?'selected':''}>Liter (L)</option><option value="${lang==='bm'?'tin / pek':'cans / pouches'}" ${String(existing?.unit||'').includes('tin')||String(existing?.unit||'').includes('cans')?'selected':''}>${lang==='bm'?'tin / pek':'cans / pouches'}</option></select></div>`;
else if(kind==='product'&&name==='priceRM')html+=`<input name="priceRM" type="number" min="0" step="0.01" value="${esc(value)}" placeholder="0.00">`;
else if(kind==='product'&&name==='dailyUsePerCat')html+=`<input name="${name}" type="number" min="0.1" step="0.1" value="${esc(value)}" placeholder="${lang==='bm'?'Contoh: 1 pek atau 0.5 tin sehari':'e.g. 1 pouch or 0.5 can per day'}">`;
else if(kind==='product'&&name==='brandName')html+=`<input name="${name}" type="text" value="${esc(value)}" placeholder="${lang==='bm'?'cth. Taste of the Wild, Royal Canin':'e.g. Taste of the Wild, Royal Canin'}" required>`;
else if(kind==='cat'&&name==='breed')html+=`<div class="breed-picker"><input name="breed" type="text" value="${esc(value)}" autocomplete="off" aria-autocomplete="list" aria-expanded="false" aria-controls="breedOptions" placeholder="${lang==='bm'?'Cari atau taip baka kucing':'Search or type a cat breed'}"><div class="breed-options" id="breedOptions" role="listbox" hidden></div></div>`;
else html+=`<input name="${name}" type="${type}" value="${esc(value)}" ${required?'required':''} ${type==='number'?'min="0" step="0.1"':''}>`;
html+='</div>';}
html+=`<div class="form-footer-actions">${kind==='cat'&&existing?`<button type="button" class="delete-profile-link" data-delete-cat-profile="${esc(existing.id)}">${lang==='bm'?'Padam profil kucing':'Delete cat profile'}</button>`:''}<div class="toolbar"><button class="btn primary" type="submit">${t('save')}</button><button class="btn" type="button" data-close>${t('cancel')}</button></div></div>`;
const itemForm=$('#itemForm');itemForm.dataset.kind=kind;itemForm.dataset.editId=id||'';itemForm.dataset.saving='false';itemForm.noValidate=kind==='product';itemForm.innerHTML=html;if(kind==='cat'){const form=$('#itemForm'),breedInput=form.querySelector('input[name=breed]'),breedOptions=form.querySelector('#breedOptions');if(breedInput&&breedOptions){const breeds=['Domestic Short Hair (DSH)','Domestic Long Hair (DLH)','British Shorthair (BSH)','British Longhair','Persian','Maine Coon','Ragdoll','Siamese','Scottish Fold','Munchkin','Bengal','American Shorthair','Exotic Shorthair','Russian Blue','Himalayan','Burmese','Abyssinian','Norwegian Forest','Sphynx','Mix / Kacukan','Lain-lain (Tulis sendiri)'];const drawBreeds=()=>{const q=breedInput.value.trim().toLocaleLowerCase();const matches=breeds.filter(b=>b.toLocaleLowerCase().includes(q));breedOptions.innerHTML=matches.map(b=>`<button type="button" class="breed-option" role="option" data-breed-choice="${esc(b)}">${esc(b)}</button>`).join('')+(matches.length?'':`<div class="breed-empty">${lang==='bm'?'Tiada padanan. Teks sendiri boleh digunakan.':'No match. Your custom text can be used.'}</div>`);breedOptions.hidden=false;breedInput.setAttribute('aria-expanded','true');};breedInput.addEventListener('focus',drawBreeds);breedInput.addEventListener('input',drawBreeds);breedInput.addEventListener('blur',()=>{breedOptions.hidden=true;breedInput.setAttribute('aria-expanded','false');});breedOptions.addEventListener('mousedown',e=>e.preventDefault());breedOptions.addEventListener('click',e=>{const choice=e.target.closest('[data-breed-choice]');if(!choice)return;const selected=choice.dataset.breedChoice;breedInput.value=selected==='Lain-lain (Tulis sendiri)'?'':selected;if(!breedInput.value)breedInput.placeholder=lang==='bm'?'Taip baka sendiri':'Type a custom breed';breedOptions.hidden=true;breedInput.setAttribute('aria-expanded','false');breedInput.focus();});}const camera=$('#catCameraInput'),gallery=$('#catGalleryInput'),preview=$('#catPhotoPreview'),zoom=$('#catPhotoZoom'),zoomValue=$('#catPhotoZoomValue');form.dataset.catPhoto=existing?.photo||'';form.dataset.catZoom='1';form.dataset.catOffsetX='0';form.dataset.catOffsetY='0';$('#catCameraBtn')?.addEventListener('click',()=>camera?.click());$('#catGalleryBtn')?.addEventListener('click',()=>gallery?.click());let image=null,drag=null;const applyPreview=()=>{if(!preview||!image)return;const z=Number(zoom?.value||1),base=Math.max(112/image.naturalWidth,112/image.naturalHeight),w=image.naturalWidth*base*z,h=image.naturalHeight*base*z;const maxX=Math.max(0,(w-112)/2),maxY=Math.max(0,(h-112)/2);let ox=Math.max(-maxX,Math.min(maxX,Number(form.dataset.catOffsetX||0))),oy=Math.max(-maxY,Math.min(maxY,Number(form.dataset.catOffsetY||0)));form.dataset.catOffsetX=String(ox);form.dataset.catOffsetY=String(oy);form.dataset.catZoom=String(z);image.style.width=w+'px';image.style.height=h+'px';image.style.left=`calc(50% + ${ox}px)`;image.style.top=`calc(50% + ${oy}px)`;if(zoomValue)zoomValue.textContent=z.toFixed(1)+'x';};const setPreview=async photo=>{if(!preview)return;preview.innerHTML='';image=document.createElement('img');image.alt='Cat photo preview';image.draggable=false;image.src=photo;image.onload=applyPreview;preview.append(image);};const handleCatPhoto=async input=>{const file=input?.files?.[0];if(!file)return;try{const photo=await compressPhoto(file);form.dataset.catPhoto=photo||'';form.dataset.catOffsetX='0';form.dataset.catOffsetY='0';if(zoom)zoom.value='1';await setPreview(photo);}catch(err){toast(err.message||'Could not process image.');}};camera?.addEventListener('change',()=>handleCatPhoto(camera));gallery?.addEventListener('change',()=>handleCatPhoto(gallery));zoom?.addEventListener('input',()=>applyPreview());preview?.addEventListener('pointerdown',e=>{if(!image)return;drag={x:e.clientX,y:e.clientY,ox:Number(form.dataset.catOffsetX||0),oy:Number(form.dataset.catOffsetY||0)};preview.setPointerCapture?.(e.pointerId);preview.style.cursor='grabbing';});preview?.addEventListener('pointermove',e=>{if(!drag)return;form.dataset.catOffsetX=String(drag.ox+e.clientX-drag.x);form.dataset.catOffsetY=String(drag.oy+e.clientY-drag.y);applyPreview();});const endDrag=()=>{drag=null;if(preview)preview.style.cursor='grab';};preview?.addEventListener('pointerup',endDrag);preview?.addEventListener('pointercancel',endDrag);if(existing?.photo){await setPreview(existing.photo);}}if(kind==='product'){const form=$('#itemForm');form.dataset.productPhoto=existing?.photo||'';const photoInput=$('#productPhotoCapture');photoInput?.addEventListener('change',async()=>{const file=photoInput.files?.[0];if(!file)return;try{const photo=await compressPhoto(file);form.dataset.productPhoto=photo||'';const preview=$('#productPhotoPreview');if(preview)preview.innerHTML=photo?`<img src="${photo}" alt="Product pack or receipt preview">`:'';}catch(err){toast(err.message||'Could not process image.');}});const typeSelect=$('#itemForm select[name=type]');const unitSelect=$('#productUnitSelect');const dailyField=$('[data-daily-use-field]');const dailyInput=$('#itemForm [name=dailyUsePerCat]');const syncUnit=()=>{const wet=typeSelect?.value==='Wet food',litter=typeSelect?.value==='Cat litter';if(unitSelect){const current=unitSelect.value;const canLabel=lang==='bm'?'tin / pek':'cans / pouches';if(litter){unitSelect.innerHTML='<option value="kg">kg</option><option value="Liter (L)">Liter (L)</option>';unitSelect.value=(current==='Liter (L)'||(!current&&existing?.unit==='Liter (L)'))?'Liter (L)':'kg';}else{const value=wet?canLabel:'kg';unitSelect.innerHTML=`<option value="${value}">${value}</option>`;unitSelect.value=value;}}if(dailyField)dailyField.hidden=!wet;if(dailyInput){if(wet){dailyInput.disabled=false;dailyInput.required=true;}else{dailyInput.required=false;dailyInput.removeAttribute('required');dailyInput.disabled=true;dailyInput.value='';}}};typeSelect?.addEventListener('change',syncUnit);syncUnit();}if(kind==='cat'){const form=$('#itemForm'),toggle=$('#hasCertificate'),area=$('#certificateUploadArea'),cam=$('#certificateCameraInput'),fileInput=$('#certificateFileInput'),preview=$('#certificatePreview');form.dataset.certificate=existing?.certificate?JSON.stringify(existing.certificate):'';toggle?.addEventListener('change',()=>{if(area)area.hidden=!toggle.checked;if(!toggle.checked){form.dataset.certificate='';if(preview)preview.innerHTML='';}});$('#certificateCameraBtn')?.addEventListener('click',()=>cam?.click());$('#certificateFileBtn')?.addEventListener('click',()=>fileInput?.click());const handleCertificate=async input=>{const f=input?.files?.[0];if(!f)return;try{let cert;if(f.type==='application/pdf'||f.name.toLowerCase().endsWith('.pdf')){if(f.size>2*1024*1024)throw Error(lang==='bm'?'PDF mesti 2 MB atau kurang.':'PDF must be 2 MB or smaller.');cert={name:f.name,type:'application/pdf',data:await fileToDataURL(f)};}else if(f.type.startsWith('image/')){const data=await compressImageLimit(f,1.5*1024*1024,1600,.86);cert={name:f.name,type:'image/jpeg',data};}else throw Error(lang==='bm'?'Pilih imej atau PDF sahaja.':'Choose an image or PDF.');form.dataset.certificate=JSON.stringify(cert);if(preview)preview.innerHTML=cert.type==='application/pdf'?`PDF · ${esc(cert.name)}`:`<img src="${esc(cert.data)}" alt="Certificate preview">`;if(toggle)toggle.checked=true;if(area)area.hidden=false;}catch(err){toast(err.message||'Certificate could not be processed.');}};cam?.addEventListener('change',()=>handleCertificate(cam));fileInput?.addEventListener('change',()=>handleCertificate(fileInput));}if(kind==='memory'){const form=$('#itemForm'),cam=$('#memoryCameraInput'),gallery=$('#memoryGalleryInput'),preview=$('#memoryPhotoPreview'),countEl=$('#memoryModalPhotoCount');const photoCount=(await all()).filter(x=>x.kind==='memory'&&x.photo).length;form.dataset.memoryPhoto='';const updateCount=()=>{if(countEl)countEl.textContent=`${photoCount+(form.dataset.memoryPhoto?1:0)} / 60 ${lang==='bm'?'gambar':'photos'}`;};const pick=input=>{if(photoCount>=60&&!form.dataset.memoryPhoto){toast(lang==='bm'?'Had 60 gambar telah dicapai. Eksport sandaran dahulu sebelum memadam atau mengurus gambar.':'The 60-photo limit is reached. Export a backup before managing stored photos.');return;}input?.click();};$('#memoryCameraBtn')?.addEventListener('click',()=>pick(cam));$('#memoryGalleryBtn')?.addEventListener('click',()=>pick(gallery));const handleMemory=async input=>{const f=input?.files?.[0];if(!f)return;if(photoCount>=60){toast(lang==='bm'?'Had 60 gambar telah dicapai. Eksport sandaran dahulu.':'The 60-photo limit is reached. Export a backup first.');return;}try{const photo=await compressMemoryPhoto(f);form.dataset.memoryPhoto=photo;if(preview)preview.innerHTML=`<img src="${esc(photo)}" alt="Memory preview">`;updateCount();}catch(err){toast(err.message||'Could not process memory photo.');}};cam?.addEventListener('change',()=>handleMemory(cam));gallery?.addEventListener('change',()=>handleMemory(gallery));updateCount();}modal(true);}
async function renderCatCrop(photo,zoom,offsetX,offsetY){const img=await new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=photo;});const size=420,base=Math.max(size/img.naturalWidth,size/img.naturalHeight),scale=base*Math.max(1,Math.min(2.5,Number(zoom)||1)),w=img.naturalWidth*scale,h=img.naturalHeight*scale;const factor=size/112,ox=Number(offsetX||0)*factor,oy=Number(offsetY||0)*factor,maxX=Math.max(0,(w-size)/2),maxY=Math.max(0,(h-size)/2),x=Math.max(-maxX,Math.min(maxX,ox)),y=Math.max(-maxY,Math.min(maxY,oy));const canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Image processing is unavailable.');ctx.save();ctx.beginPath();ctx.arc(size/2,size/2,size/2,0,Math.PI*2);ctx.clip();ctx.drawImage(img,(size-w)/2+x,(size-h)/2+y,w,h);ctx.restore();return canvas.toDataURL('image/jpeg',.84);}
async function compressPhoto(file){if(!file)return null;if(!file.type.startsWith('image/'))throw Error('Choose an image file.');if(file.size>12*1024*1024)throw Error('Image must be smaller than 12 MB.');let source,w,h;if('createImageBitmap'in window){source=await createImageBitmap(file);w=source.width;h=source.height;}else{source=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=reader.result;};reader.onerror=reject;reader.readAsDataURL(file);});w=source.naturalWidth;h=source.naturalHeight;}const scale=Math.min(1,700/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));const ctx=c.getContext('2d');if(!ctx)throw Error('Image processing is unavailable.');ctx.drawImage(source,0,0,c.width,c.height);source.close?.();return c.toDataURL('image/jpeg',.76);}
function fileToDataURL(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=()=>reject(Error('Could not read file.'));r.readAsDataURL(file);});}
async function compressMemoryPhoto(file){if(!file.type.startsWith('image/'))throw Error(lang==='bm'?'Pilih fail imej.':'Choose an image file.');if(file.size>20*1024*1024)throw Error(lang==='bm'?'Imej asal melebihi 20 MB.':'Original image exceeds 20 MB.');let source;if('createImageBitmap'in window)source=await createImageBitmap(file);else source=await new Promise((resolve,reject)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);resolve(im)};im.onerror=reject;im.src=u;});const w=source.width||source.naturalWidth,h=source.height||source.naturalHeight,scale=Math.min(1,800/Math.max(w,h)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));const ctx=canvas.getContext('2d');if(!ctx)throw Error('Image processing is unavailable.');ctx.drawImage(source,0,0,canvas.width,canvas.height);source.close?.();return canvas.toDataURL('image/jpeg',.75);}
async function compressImageLimit(file,maxBytes,maxEdge,quality){if(!file.type.startsWith('image/'))throw Error('Choose an image file.');let source;if('createImageBitmap'in window)source=await createImageBitmap(file);else source=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=r.result;};r.onerror=reject;r.readAsDataURL(file);});const w=source.width||source.naturalWidth,h=source.height||source.naturalHeight,scale=Math.min(1,maxEdge/Math.max(w,h)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));const ctx=canvas.getContext('2d');if(!ctx)throw Error('Image processing is unavailable.');ctx.drawImage(source,0,0,canvas.width,canvas.height);source.close?.();let q=quality,data=canvas.toDataURL('image/jpeg',q);while(data.length*0.75>maxBytes&&q>.5){q-=.08;data=canvas.toDataURL('image/jpeg',q);}if(data.length*.75>maxBytes)throw Error('Compressed certificate image still exceeds 1.5 MB.');return data;}
function formatLocalDate(date){const pad=n=>String(n).padStart(2,'0');return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;}
function addDays(dateValue,days){const d=localDateAtMidnight(dateValue);if(!d)return null;d.setDate(d.getDate()+Number(days||0));return d;}
function estimateProductStock(product,cats){
 const type=String(product.type||'').toLowerCase(),isWet=type==='wet food',isLitter=type==='cat litter'||type==='pasir kucing',isDry=type==='dry food';
 const multiplier=cat=>/(maine coon|british shorthair|ragdoll|norwegian forest|siberian)/i.test(String(cat.breed||''))?1.2:1;
 const avg=cats.length?cats.reduce((sum,cat)=>sum+multiplier(cat),0)/cats.length:1,catCount=Math.max(1,cats.length);
 const quantity=Number(product.quantity||0),unit=String(product.unit||'kg');
 const effectiveGrams=isWet?quantity:(isLitter&&unit.toLowerCase().startsWith('liter')?quantity*700:quantity*1000);
 const dailyRateGrams=isDry?65:(isLitter?250:0);
 const dailyGrams=isWet?Number(product.dailyUsePerCat||0)*catCount*avg:dailyRateGrams*catCount*avg;
 if(!effectiveGrams||!dailyGrams||!product.purchaseDate)return {daysTotal:null,finishDate:null,daysLeft:null,effectiveGrams,dailyGrams};
 const daysTotal=Math.max(1,Math.round(effectiveGrams/dailyGrams));
 const finish=addDays(product.purchaseDate,daysTotal),finishDate=finish?formatLocalDate(finish):null;
 const daysLeft=finishDate?daysFromToday(finishDate):null;
 return {daysTotal,finishDate,daysLeft,effectiveGrams,dailyGrams};
}
async function syncRestockReminder(product){
 const allRows=await all(),cats=catsFrom(allRows),careRows=allRows.filter(x=>x.kind==='care'&&x.autoRestockProductId===product.id);
 const estimate=estimateProductStock(product,cats);
 if(!product.restockReminder||estimate.daysTotal===null||!estimate.finishDate){for(const old of careRows)await remove(old.id);return;}
 const finishDate=estimate.finishDate,dueDate=formatLocalDate(addDays(finishDate,-3));
 const reminder={...(careRows[0]||{}),id:careRows[0]?.id||uid(),kind:'care',title:`Restock: ${product.name}`,type:'Restock',catId:'all',dueDate,done:careRows[0]?.dueDate===dueDate?!!careRows[0]?.done:false,autoRestockProductId:product.id,estimatedFinishDate:finishDate,createdAt:careRows[0]?.createdAt||new Date().toISOString()};
 await put(reminder);for(const extra of careRows.slice(1))await remove(extra.id);
}
async function syncProductExpense(product,old){
 const rows=await all();
 const expense=rows.find(r=>r.kind==='expense'&&(r.autoProductExpenseId===product.id||r.id===product.purchaseExpenseId||r.id===old?.purchaseExpenseId));
 const price=Number(product.priceRM||0);
 if(!(price>0)){
  if(expense)await remove(expense.id);
  delete product.purchaseExpenseId;
  await put(product);
  return;
 }
 const expenseId=expense?.id||product.purchaseExpenseId||uid();
 const category=String(product.type||'').toLowerCase()==='cat litter'?'Cat Litter':'Cat Food';
 const record={...(expense||{}),id:expenseId,kind:'expense',description:product.name,category,amount:price,date:product.purchaseDate,catId:'all',autoProductExpenseId:product.id,createdAt:expense?.createdAt||new Date().toISOString()};
 await put(record);product.purchaseExpenseId=expenseId;await put(product);
}

async function submitForm(e){
 e.preventDefault();
 const form=e.currentTarget,kind=form.dataset.kind;
 const requestedId=kind==='product'?(form.dataset.editId||editingProductId||''):(form.dataset.editId||'');
 const id=requestedId||uid(),fd=new FormData(form),records=await all();
 const found=requestedId?records.find(x=>x.id===requestedId):null;
 const old=found&&found.kind===kind?found:null;
 if(kind==='product'&&requestedId&&!old)throw Error(lang==='bm'?'Produk asal tidak ditemui. Sila tutup dan buka semula rekod stok.':'The original stock item could not be found. Close and reopen the stock editor.');
 const data={};for(const [k,v] of fd.entries())if(k!=='photo')data[k]=String(v).trim();
 if(kind==='cat'){
  data.weight=String(data.weight||'').trim();if(data.weight&&(!Number.isFinite(Number(data.weight))||Number(data.weight)<=0||Number(data.weight)>50))throw Error(lang==='bm'?'Berat mesti antara 0.1 hingga 50 kg.':'Weight must be between 0.1 and 50 kg.');
  const certRaw=form.dataset.certificate||'';data.certificate=certRaw?JSON.parse(certRaw):null;
  const source=form.dataset.catPhoto||old?.photo||null;
  data.photo=source?await renderCatCrop(source,form.dataset.catZoom||$('#catPhotoZoom')?.value||1,form.dataset.catOffsetX||0,form.dataset.catOffsetY||0):null;
  if(!data.name)throw Error('Name is required.');
 }
 if(kind==='memory'){const currentPhotoCount=records.filter(x=>x.kind==='memory'&&x.photo&&x.id!==requestedId).length;const chosen=form.dataset.memoryPhoto||old?.photo||null;if(chosen&&!old?.photo&&currentPhotoCount>=60)throw Error(lang==='bm'?'Had 60 gambar telah dicapai. Eksport sandaran dahulu.':'The 60-photo limit has been reached. Export a backup first.');data.photo=chosen;}
 if(kind==='expense')data.amount=Number(data.amount||0);
 if(kind==='product'){
  data.name=String(data.brandName||'').trim();delete data.brandName;data.brand='';
  data.photo=form.dataset.productPhoto||old?.photo||null;
  data.quantity=Number(data.quantity||0);data.dailyUsePerCat=Number(data.dailyUsePerCat||0);
  const priceText=String(fd.get('priceRM')??'').trim();data.priceRM=priceText===''?0:Number(priceText);
  data.restockReminder=fd.get('restockReminder')==='on';
  const wet=data.type==='Wet food',litter=data.type==='Cat litter';
  data.unit=wet?(lang==='bm'?'tin / pek':'cans / pouches'):(litter?(data.unit==='Liter (L)'?'Liter (L)':'kg'):'kg');
  if(!data.name)throw Error(lang==='bm'?'Masukkan jenama dan nama produk.':'Enter the brand and product name.');
  if(!data.purchaseDate||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(data.purchaseDate)){throw Error(lang==='bm'?'Masukkan tarikh pembelian yang sah.':'Enter a valid purchase date.');}
  const parsedDate=localDateAtMidnight(data.purchaseDate);if(!parsedDate||formatLocalDate(parsedDate)!==data.purchaseDate)throw Error(lang==='bm'?'Tarikh pembelian tidak sah.':'The purchase date is invalid.');
  if(!Number.isFinite(data.quantity)||data.quantity<0.1)throw Error(lang==='bm'?'Masukkan kuantiti sekurang-kurangnya 0.1.':'Enter a quantity of at least 0.1.');
  if(wet&&(!Number.isFinite(data.dailyUsePerCat)||data.dailyUsePerCat<=0))throw Error(lang==='bm'?'Masukkan penggunaan harian setiap kucing untuk anggaran stok basah.':'Enter daily use per cat to estimate wet food stock.');
  if(data.dailyUsePerCat<0)throw Error(lang==='bm'?'Penggunaan harian tidak boleh negatif.':'Daily use cannot be negative.');
  if(!Number.isFinite(data.priceRM)||data.priceRM<0)throw Error(lang==='bm'?'Harga tidak boleh negatif.':'Price cannot be negative.');
 }
 const item={...(old||{}),...data,id,kind,createdAt:old?.createdAt||new Date().toISOString()};
 if(kind==='care')item.done=old?.done||false;
 await put(item);
 if(kind==='product'){
  await syncProductExpense(item,old);
  await syncRestockReminder(item);
 }
 modal(false);toast(t('saved'));await render();
}
async function exportBackup(){const rows=await all();const blob=new Blob([JSON.stringify({app:'MyKucing',version:2,exportedAt:new Date().toISOString(),termsAcceptance:getTermsAcceptance(),records:rows},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='mykucing-backup-'+today()+'.json';a.click();URL.revokeObjectURL(url);toast(t('backupDone'));}
async function importBackup(file){const data=JSON.parse(await file.text());if(data.app!=='MyKucing'||!Array.isArray(data.records))throw Error(t('invalidBackup'));const existing=await all();const map=new Map(existing.map(x=>[x.id,x]));for(const item of data.records){if(item&&typeof item.id==='string'&&['cat','care','expense','product','memory'].includes(item.kind))map.set(item.id,item);}for(const item of map.values())await put(item);await render();toast(t('importDone'));}
function getTermsAcceptance(){try{return JSON.parse(storageGet(TERMS_KEY)||'null')}catch{return null;}}
function licenseMask(){let rec=null;try{rec=JSON.parse(storageGet('mykucing_license_v1')||'null')}catch{}const key=String(rec?.key||'');const parts=key.split('-');return parts.length===4?`${parts[0]}-••••-••••-${parts[3]}`:'Not activated';}
function termsMarkup(language){const bm=language==='bm';return bm?`<div class="terms-clause"><strong>1. Bukan Nasihat Veterinar</strong><p>MyKucing ialah aplikasi pengurusan penjagaan kucing dan bukan pengganti nasihat, diagnosis, atau rawatan doktor veterinar berdaftar.</p></div><div class="terms-clause"><strong>2. Penafian AI & Anggaran Stok</strong><p>Sebarang analisis gambar label makanan/pasir, imbasan resit AI, dan anggaran tarikh stok habis adalah panduan umum sahaja dan mungkin tidak 100% tepat. Pemilik bertanggungjawab menyemak label fizikal produk dan arahan doktor veterinar.</p></div><div class="terms-clause"><strong>3. Tanggungjawab Data Peranti</strong><p>Semua rekod disimpan dalam browser utama telefon anda (Safari/Chrome). Teman Kasih Care Services tidak bertanggungjawab atas kehilangan data akibat pembersihan cache browser, mod Private/Incognito, atau pertukaran peranti tanpa salinan data.</p></div><div class="terms-clause"><strong>4. Lesen Penggunaan Peribadi</strong><p>Disediakan oleh <b>Teman Kasih Care Services (SSM AS0517732-W)</b> untuk kegunaan peribadi pembeli yang sah.</p></div>`:`<div class="terms-clause"><strong>1. Not Veterinary Advice</strong><p>MyKucing is a cat-care management application and is not a substitute for advice, diagnosis, or treatment from a registered veterinarian.</p></div><div class="terms-clause"><strong>2. AI & Stock Estimation Disclaimer</strong><p>Any food/litter label image analysis, AI receipt scanning, and estimated stock run-out dates are general guidance only and may not be 100% accurate. Owners are responsible for checking physical product labels and following veterinary instructions.</p></div><div class="terms-clause"><strong>3. Local Data & Backup Responsibility</strong><p>All records are stored in your phone’s primary browser (Safari/Chrome). Teman Kasih Care Services is not responsible for data loss caused by browser cache clearing, Private/Incognito mode, or changing devices without a data backup.</p></div><div class="terms-clause"><strong>4. Personal Commercial License</strong><p>Provided by <b>Teman Kasih Care Services (SSM AS0517732-W)</b> for the personal use of the legitimate purchaser.</p></div>`;}
function renderTerms(language=termsLanguage){termsLanguage=language;const body=$('#termsBody');if(body)body.innerHTML=termsMarkup(language);const bm=language==='bm';const title=$('#termsTitle'),consent=$('#termsConsentText'),accept=$('#acceptTermsBtn');if(title)title.textContent=bm?'Terma Penggunaan & Penafian':'Terms of Use & Disclaimer';if(consent)consent.textContent=bm?'Saya faham dan bersetuju dengan Terma Penggunaan & Penafian ini.':'I understand and agree to these Terms of Use & Disclaimer.';if(accept)accept.textContent=bm?'Mula Guna MyKucing':'Start Using MyKucing';$('#termsLangEN')?.classList.toggle('primary',!bm);$('#termsLangBM')?.classList.toggle('primary',bm);}
function showTerms(readOnly=false){const modal=$('#termsModal');if(!modal)return;modal.dataset.readOnly=String(readOnly);const checkbox=$('#termsConsent'),accept=$('#acceptTermsBtn'),consentLabel=checkbox?.closest('label'),close=$('#termsCloseBtn');if(checkbox)checkbox.checked=false;if(accept){accept.disabled=true;accept.setAttribute('aria-disabled','true');accept.hidden=readOnly;}if(consentLabel)consentLabel.hidden=readOnly;if(close)close.hidden=!readOnly;renderTerms(termsLanguage);modal.classList.add('open');modal.setAttribute('aria-hidden','false');}
function closeTerms(){const modal=$('#termsModal');if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');modal.dataset.readOnly='false';}
function acceptTerms(){const modal=$('#termsModal'),checkbox=$('#termsConsent');if(!modal||modal.dataset.readOnly==='true'||!checkbox?.checked)return;const now=new Date(),record={accepted:true,version:APP_VERSION,acceptedAtISO:now.toISOString(),acceptedAtLocal:now.toLocaleString(termsLanguage==='bm'?'ms-MY':'en-MY',{dateStyle:'medium',timeStyle:'short'}),language:termsLanguage,licenseMask:licenseMask(),userAgent:navigator.userAgent};if(!storageSet(TERMS_KEY,JSON.stringify(record))){toast(termsLanguage==='bm'?'Tidak dapat menyimpan persetujuan. Sila benarkan storan browser dan cuba lagi.':'Could not save your agreement. Please allow browser storage and try again.');return;}closeTerms();updateTermsSettings();}
function updateTermsSettings(){const rec=getTermsAcceptance(),el=$('#termsAcceptanceStatus');if(el)el.textContent=rec?.accepted?(lang==='bm'?`Dipersetujui · ${rec.acceptedAtLocal}`:`Accepted · ${rec.acceptedAtLocal}`):(lang==='bm'?'Belum dipersetujui':'Not yet accepted');const h=$('#termsSettingsHeading');if(h)h.textContent=lang==='bm'?'Terma & Penafian':'Terms & Legal Proof';const view=$('#viewTermsBtn'),download=$('#downloadConsentBtn');if(view)view.textContent=lang==='bm'?'Lihat Terma':'View Terms';if(download)download.textContent=lang==='bm'?'Muat Turun Bukti Persetujuan':'Download Consent Proof';}
function downloadConsentProof(){const r=getTermsAcceptance();if(!r?.accepted){toast(lang==='bm'?'Tiada rekod persetujuan.':'No consent record found.');return;}const bm=r.language==='bm';const clauses=bm?[
'1. Bukan Nasihat Veterinar: MyKucing ialah aplikasi pengurusan penjagaan kucing dan bukan pengganti nasihat, diagnosis, atau rawatan doktor veterinar berdaftar.',
'2. Penafian AI & Anggaran Stok: Sebarang analisis gambar label makanan/pasir, imbasan resit AI, dan anggaran tarikh stok habis adalah panduan umum sahaja dan mungkin tidak 100% tepat. Pemilik bertanggungjawab menyemak label fizikal produk dan arahan doktor veterinar.',
'3. Tanggungjawab Data Peranti: Semua rekod disimpan dalam browser utama telefon anda (Safari/Chrome). Teman Kasih Care Services tidak bertanggungjawab atas kehilangan data akibat pembersihan cache browser, mod Private/Incognito, atau pertukaran peranti tanpa salinan data.',
'4. Lesen Penggunaan Peribadi: Disediakan oleh Teman Kasih Care Services (SSM AS0517732-W) untuk kegunaan peribadi pembeli yang sah.'
]:[
'1. Not Veterinary Advice: MyKucing is a cat-care management application and is not a substitute for advice, diagnosis, or treatment from a registered veterinarian.',
'2. AI & Stock Estimation Disclaimer: Any food/litter label image analysis, AI receipt scanning, and estimated stock run-out dates are general guidance only and may not be 100% accurate. Owners are responsible for checking physical product labels and following veterinary instructions.',
'3. Local Data & Backup Responsibility: All records are stored in your phone’s primary browser (Safari/Chrome). Teman Kasih Care Services is not responsible for data loss caused by browser cache clearing, Private/Incognito mode, or changing devices without a data backup.',
'4. Personal Commercial License: Provided by Teman Kasih Care Services (SSM AS0517732-W) for the personal use of the legitimate purchaser.'
];const content=[`MYKUCING — ${bm?'BUKTI PERSETUJUAN':'CONSENT RECEIPT'}`,`Teman Kasih Care Services (SSM AS0517732-W)`,`Version: ${r.version}`,`Accepted: ${r.accepted}`,`Accepted at (ISO): ${r.acceptedAtISO}`,`Accepted at (local): ${r.acceptedAtLocal}`,`Agreement language: ${r.language}`,`License: ${r.licenseMask}`,`User agent: ${r.userAgent}`,``,`TERMS ACCEPTED`,...clauses].join('\n');const blob=new Blob([content],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`MyKucing-Consent-Proof-${today()}.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function setOwner(){const name=$('#ownerInput').value.trim().slice(0,18);$('#ownerInput').value=name;storageSet(PREF.owner,name);updateOwnerGreeting();}
document.addEventListener('click',async e=>{const viewCat=e.target.closest('[data-view-cat]');if(viewCat){await openCatPassport(viewCat.dataset.viewCat);return;}const catMem=e.target.closest('[data-cat-memories]');if(catMem){selectedMemoryCatId=catMem.dataset.catMemories;showExploreContent('memories');await render();return;}const memFilter=e.target.closest('[data-memory-filter]');if(memFilter){selectedMemoryCatId=memFilter.dataset.memoryFilter;await render();return;}const delCat=e.target.closest('[data-delete-cat-profile]');if(delCat){if(confirm(lang==='bm'?'Padam profil kucing ini? Rekod penjagaan dan kenangan berkaitan akan dikekalkan.':'Delete this cat profile? Related care and memories will be retained.')){await remove(delCat.dataset.deleteCatProfile);modal(false);await render();}return;}const tab=e.target.closest('[data-tab]');if(tab){switchTab(tab.dataset.tab);return;}const explore=e.target.closest('[data-explore]');if(explore){showExploreContent(explore.dataset.explore);return;}if(e.target.closest('[data-explore-back]')){switchTab('explore');return;}const passportClose=e.target.closest('[data-passport-close]');if(passportClose){closeCatPassport();return;}const passportEdit=e.target.closest('[data-passport-edit]');if(passportEdit){const id=passportCatId;closeCatPassport();if(id)await openForm('cat',id);return;}const passportMem=e.target.closest('[data-passport-memories]');if(passportMem){const id=passportCatId;closeCatPassport();if(id){selectedMemoryCatId=id;showExploreContent('memories');await render();}return;}const target=e.target.closest('[data-tab-target]');if(target){switchTab(target.dataset.tabTarget);return;}const action=e.target.closest('[data-action]');if(action){const kind=action.dataset.action.replace('add-','');await openForm(kind);return;}const close=e.target.closest('[data-close]');if(close){modal(false);return;}const editProduct=e.target.closest('[data-edit-product]');if(editProduct){await openForm('product',editProduct.dataset.editProduct);return;}const edit=e.target.closest('[data-edit]');if(edit){await openForm('cat',edit.dataset.edit);return;}const del=e.target.closest('[data-delete]');if(del){if(confirm(t('confirmDelete'))){const target=(await all()).find(r=>r.id===del.dataset.delete);if(target?.kind==='product'){const linked=(await all()).filter(r=>r.kind==='care'&&r.autoRestockProductId===target.id);for(const reminder of linked)await remove(reminder.id);}await remove(del.dataset.delete);await render();}return;}const doneAll=e.target.closest('[data-done-all]');if(doneAll){const ids=doneAll.dataset.doneAll.split(',').filter(Boolean),records=await all();for(const id of ids){const record=records.find(r=>r.id===id&&r.kind==='care');if(record&&!record.done){record.done=true;await put(record);}}await render();return;}const done=e.target.closest('[data-done]');if(done){const x=(await all()).find(r=>r.id===done.dataset.done);if(x){x.done=!x.done;await put(x);await render();}}});
on('#itemForm','submit',async e=>{e.preventDefault();const form=e.currentTarget;if(form.dataset.saving==='true')return;form.dataset.saving='true';const saveButton=form.querySelector('button[type=submit]');if(saveButton){saveButton.disabled=true;saveButton.setAttribute('aria-busy','true');}try{await submitForm(e);}catch(err){console.error('MyKucing save failed:',err);toast(err.message||'Could not save record.');}finally{form.dataset.saving='false';if(saveButton){saveButton.disabled=false;saveButton.removeAttribute('aria-busy');}}});
on('#spendToggle','click',()=>{const panel=$('#homeSpendBreakdown'),btn=$('#spendToggle');if(!panel||!btn)return;const open=panel.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));btn.textContent=open?t('hideBreakdown'):t('showBreakdown');});
on('#stockToggle','click',()=>{const panel=$('#homeStockWrap'),btn=$('#stockToggle');if(!panel||!btn)return;panel.hidden=!panel.hidden;panel.classList.toggle('open',!panel.hidden);btn.setAttribute('aria-expanded',String(!panel.hidden));btn.textContent=!panel.hidden?t('hideStock'):t('showStock');});
on('#homeAlertCheck','click',()=>$('#homeCareHeading')?.scrollIntoView({behavior:'smooth',block:'start'}));
on('#homeAlertDismiss','click',()=>{storageSet('mykucing_home_alert_dismissed_v1',today());const banner=$('#homeAlertBanner');if(banner)banner.hidden=true;});
document.addEventListener('click',e=>{const step=e.target.closest('[data-month-step]');if(step){const [y,m]=selectedSpendMonth.split('-').map(Number),d=new Date(y,m-1+Number(step.dataset.monthStep),1),current=new Date();if(d<=new Date(current.getFullYear(),current.getMonth(),1)){selectedSpendMonth=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;render().catch(console.error);}return;}const dot=e.target.closest('[data-tip-dot]');if(dot){const slider=$('#tipSlider'),index=Number(dot.dataset.tipDot),slide=slider?.children[index];slide?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'});$$('[data-tip-dot]').forEach((b,i)=>b.classList.toggle('active',i===index));}});
const tipSlider=$('#tipSlider');if(tipSlider){let tipScrollFrame=false;tipSlider.addEventListener('scroll',()=>{if(tipScrollFrame)return;tipScrollFrame=true;requestAnimationFrame(()=>{const index=Math.round(tipSlider.scrollLeft/Math.max(1,tipSlider.clientWidth));$$('[data-tip-dot]').forEach((b,i)=>b.classList.toggle('active',i===index));tipScrollFrame=false;});},{passive:true});}

on('#formModal','click',e=>{if(e.target.id==='formModal')modal(false);});
on('#themeBtn','click',()=>setTheme(theme==='dark'?'light':'dark'));

on('#activateLicense','click',()=>{const input=$('#licenseInput');const r=validateLocalLicense(input?input.value:'');if(!r.valid){toast('Use TKC-XXXX-XXXX-XXXX format.');return;}storageSet('mykucing_license_v1',JSON.stringify({status:'local-format-accepted',key:r.key,activatedAt:today(),verification:'local-only'}));refreshLicense();toast('Key format accepted on this device only.');});
on('#settingsBtn','click',()=>{const owner=$('#ownerInput'),settings=$('#settingsModal');if(owner)owner.value=(storageGet(PREF.owner)||'').slice(0,18);updateOwnerGreeting();updateTermsSettings();if(settings){settings.classList.add('open');settings.setAttribute('aria-hidden','false');}refreshLicense();});
on('#settingsModal','click',e=>{if(e.target.id==='settingsModal'||e.target.closest('[data-close]')){const settings=$('#settingsModal');if(settings){settings.classList.remove('open');settings.setAttribute('aria-hidden','true');}}});
on('#termsModal','click',e=>{if(e.target.id==='termsModal')e.preventDefault();});on('#termsConsent','change',e=>{const accept=$('#acceptTermsBtn');if(accept){accept.disabled=!e.target.checked;accept.setAttribute('aria-disabled',String(!e.target.checked));}});on('#acceptTermsBtn','click',e=>{e.preventDefault();acceptTerms();});on('#termsLangEN','click',()=>renderTerms('en'));on('#termsLangBM','click',()=>renderTerms('bm'));on('#viewTermsBtn','click',()=>showTerms(true));on('#termsCloseBtn','click',closeTerms);on('#downloadConsentBtn','click',downloadConsentProof);on('#ownerInput','input',setOwner);on('#ownerInput','change',setOwner);
let lastTipDay=Math.floor(Date.now()/86400000);setInterval(()=>{updateOwnerGreeting();const day=Math.floor(Date.now()/86400000);if(day!==lastTipDay){lastTipDay=day;render().catch(console.error);}},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){updateOwnerGreeting();const day=Math.floor(Date.now()/86400000);if(day!==lastTipDay){lastTipDay=day;render().catch(console.error);}}});on('#saveOwnerBtn','click',()=>{setOwner();toast(lang==='bm'?'Nama berjaya disimpan.':'Name saved.');});
on('#langEN','click',()=>setLang('en'));on('#langBM','click',()=>setLang('bm'));on('#langTopEN','click',()=>setLang('en'));on('#langTopBM','click',()=>setLang('bm'));
on('#scanExpenseBtn','click',async()=>{const r=await scanExpenseImagePlaceholder(null);toast(r.message);});
on('#scanProductBtn','click',async()=>{const r=await analyzeProductLabelPlaceholder(null);toast(r.message);});
on('#exportBtn','click',()=>exportBackup().catch(e=>toast(e.message)));
on('#importFile','change',e=>{const f=e.target.files&&e.target.files[0];if(f)importBackup(f).catch(err=>toast(err.message));e.target.value='';});
async function start(){
 setTheme(theme);setLang(lang);updateOwnerGreeting();
 const priorAcceptance=getTermsAcceptance();if(!priorAcceptance||priorAcceptance.accepted!==true)showTerms();
 try{db=await openDB();storageMode='indexeddb';}
 catch(idbError){
  console.warn('IndexedDB unavailable; checking local browser storage.',idbError);
  try{const testKey='mykucing_storage_test_v1';window.localStorage.setItem(testKey,'1');window.localStorage.removeItem(testKey);storageMode='localstorage';db=null;}
  catch(storageError){console.error('Persistent browser storage is unavailable.',storageError);toast('Storage is unavailable in this browser.');return;}
 }
 refreshLicense();
 try{await render();updateTermsSettings();}
 catch(renderError){console.error('MyKucing initial data load failed; stored records remain unchanged.',renderError);}
 if('serviceWorker'in navigator&&location.protocol.startsWith('http')){
  let refreshingForWorker=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
   if(refreshingForWorker)return;
   refreshingForWorker=true;
   window.location.reload();
  });
  navigator.serviceWorker.register(`./sw.js?v=${APP_VERSION}`,{updateViaCache:'none'}).then(reg=>reg.update()).catch(err=>console.warn('Service worker update check failed:',err));
 }
}
start().catch(err=>{console.error('MyKucing startup failed:',err);toast('MyKucing could not start. Please reload the app.');});
})();