(() => {
'use strict';
const APP_VERSION = '2.3.3';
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
en:{languageLabel:'Language / Bahasa',saveOwner:'Save name',spend:'Spend',explore:'Explore',exploreTitle:'A little more for their care.',exploreSub:'Food, nearby veterinary clinics and the moments worth keeping.',backExplore:'← Explore',tagline:'Every cat deserves to be cared for.',welcome:'Care for every cat, in one place.',welcomeSub:'A simple home for your cats’ everyday care.',cats:'Cats',careDue:'Care due',monthSpend:'This month',yourCats:'Your cat family',yourCatsSub:'Profiles for every member of the household.',addCat:'Add cat',upcomingCare:'Upcoming Health & Care',upcomingSub:'Based on dates you have entered.',viewAll:'View all',manageCats:'Manage profiles and photos.',careTitle:'Health & care',careSub:'Vaccination, deworming, medication and vet visits.',addReminder:'Add reminder',careNote:'Reminder status is based only on dates and schedules entered by you. MyKucing does not create veterinary schedules.',expenses:'Expenses',expensesSub:'Track cat-specific or shared household spending.',addExpense:'Add expense',more:'More',moreSub:'Products, memories, AI tools and nearby vets.',foodLitter:'Food & litter',memories:'Memories',edit:'Edit',aiTools:'AI tools',nearbyVets:'Nearby vets',moreNote:'AI tools require a secure service connection. Your records remain usable without AI.',productsSub:'Keep the products used in your household.',addProduct:'Add product',foodDisclaimer:'Food and litter information is educational only. It does not replace your veterinarian’s dietary or medical advice.',memoriesSub:'Save little milestones and moments.',addMemory:'Add memory',aiSub:'Optional tools to reduce manual entry.',receiptAI:'Receipt & Shopee order scanning',receiptDesc:'Extract merchant, date and item amounts, then review before saving.',backendNeeded:'Secure AI service not connected',foodAI:'Food label explanation',foodAIDesc:'Read visible label information and explain it in everyday language.',litterAI:'Litter label explanation',litterAIDesc:'Explain material and product claims from the label.',aiHonest:'AI is not active in this starter build. A secure server-side AI gateway must be configured before these tools can process images. Never place an API key in this app.',vetsSub:'Open a live map search for clinics near your chosen location.',vetsText:'MyKucing does not invent clinic names, phone numbers or opening hours. Verify details directly with the clinic.',searchVets:'Search vet clinics',searchEmergency:'Emergency vet search',home:'Home',care:'Care',settings:'Settings',ownerName:'Your name',exportData:'Export backup',importData:'Import backup',localNotice:'Your cat records are stored in this browser on this device. Export a backup regularly. Clearing browser data can remove local records.',addItem:'Add item',name:'Name',breed:'Breed',gender:'Gender',birthday:'Birthday (optional)',photo:'Photo (optional)',save:'Save',cancel:'Cancel',female:'Female',male:'Male',unknown:'Not specified',selectCat:'Cat',shared:'All cats / shared',type:'Type',title:'Title',dueDate:'Due date',notes:'Notes (optional)',description:'Description',category:'Category',amount:'Amount (RM)',date:'Date',merchant:'Merchant (optional)',productType:'Product type',brand:'Brand (optional)',note:'Note (optional)',delete:'Delete',done:'Done',reopen:'Reopen',overdue:'Overdue',dueToday:'Due today',upcoming:'Upcoming',emptyCats:'No cat profiles yet. Add your first cat.',emptyCare:'No care reminders yet.',emptyExpenses:'No expenses recorded yet.',emptyProducts:'No products saved yet.',emptyMemories:'No memories saved yet.',confirmDelete:'Delete this record?',saved:'Saved.',backupDone:'Backup exported.',importDone:'Backup imported.',invalidBackup:'This backup file is not valid.',catProfile:'Cat profile',careRecord:'Care reminder',expenseRecord:'Expense',productRecord:'Product',memoryRecord:'Memory',owner:'Owner name'},
bm:{languageLabel:'Bahasa',saveOwner:'Simpan nama',spend:'Belanja',explore:'Lain-lain',exploreTitle:'Lebih banyak untuk penjagaan mereka.',exploreSub:'Makanan, klinik veterinar berhampiran dan kenangan bersama.',backExplore:'← Lain-lain',tagline:'Setiap kucing berhak dijaga dengan baik.',welcome:'Urus keperluan kucing anda di satu tempat.',welcomeSub:'Rekod harian kesihatan, perbelanjaan dan penjagaan kucing anda.',cats:'Kucing',careDue:'Perlu dijaga',monthSpend:'Bulan ini',yourCats:'Kucing kesayangan anda',yourCatsSub:'Profil untuk setiap kucing di rumah.',addCat:'Tambah kucing',upcomingCare:'Jadual Kesihatan SiComel',upcomingSub:'Ikut tarikh yang anda masukkan sendiri.',viewAll:'Lihat semua',manageCats:'Urus profil dan gambar kucing.',careTitle:'Kesihatan & penjagaan',careSub:'Rekod vaksin, ubat cacing, ubat-ubatan dan lawatan ke klinik.',addReminder:'Tambah jadual',careNote:'Peringatan ini berdasarkan tarikh yang anda masukkan. MyKucing tidak menetapkan jadual rawatan atau vaksin.',expenses:'Perbelanjaan',expensesSub:'Rekod belanja untuk kucing atau kegunaan bersama.',addExpense:'Tambah belanja',more:'Lagi',moreSub:'Produk, kenangan, alat AI dan klinik veterinar.',foodLitter:'Makanan & pasir',memories:'Kenangan',edit:'Edit',aiTools:'Alat AI',nearbyVets:'Klinik veterinar',moreNote:'Alat AI perlukan sambungan perkhidmatan yang selamat. Anda masih boleh guna rekod tanpa AI.',productsSub:'Simpan senarai makanan dan pasir yang digunakan di rumah.',addProduct:'Tambah produk',foodDisclaimer:'Maklumat makanan dan pasir ini untuk rujukan sahaja. Ia bukan pengganti nasihat doktor veterinar.',memoriesSub:'Simpan gambar, detik manis dan kenangan bersama kucing anda.',addMemory:'Tambah kenangan',aiSub:'Alat pilihan untuk kurangkan kerja memasukkan maklumat secara manual.',receiptAI:'Imbas resit dan pesanan Shopee',receiptDesc:'Baca nama kedai, tarikh dan jumlah belanja. Semak dahulu sebelum simpan.',backendNeeded:'Sambungan AI belum tersedia',foodAI:'Semak label makanan',foodAIDesc:'Baca maklumat pada label dan terangkan dengan bahasa yang mudah.',litterAI:'Semak label pasir kucing',litterAIDesc:'Terangkan bahan dan maklumat produk berdasarkan label.',aiHonest:'AI belum diaktifkan dalam versi ini. Sambungan AI yang selamat perlu disediakan di bahagian pelayan sebelum imej boleh dianalisis. Jangan masukkan kunci API dalam aplikasi.',vetsSub:'Cari klinik veterinar berhampiran lokasi pilihan anda melalui peta.',vetsText:'MyKucing tidak mereka nama klinik, nombor telefon atau waktu operasi. Sila sahkan terus dengan klinik.',searchVets:'Cari klinik veterinar',searchEmergency:'Cari klinik veterinar kecemasan',home:'Utama',care:'Penjagaan',settings:'Tetapan',ownerName:'Nama anda',exportData:'Eksport sandaran',importData:'Import sandaran',localNotice:'Rekod kucing disimpan dalam pelayar pada peranti ini. Eksport sandaran dari semasa ke semasa. Rekod boleh hilang jika data pelayar dipadam.',addItem:'Tambah rekod',name:'Nama',breed:'Baka',gender:'Jantina',birthday:'Tarikh lahir (pilihan)',photo:'Gambar (pilihan)',save:'Simpan',cancel:'Batal',female:'Betina',male:'Jantan',unknown:'Tidak dinyatakan',selectCat:'Kucing',shared:'Semua kucing',type:'Jenis',title:'Tajuk',dueDate:'Tarikh',notes:'Catatan (pilihan)',description:'Penerangan',category:'Kategori',amount:'Jumlah (RM)',date:'Tarikh',merchant:'Nama kedai (pilihan)',productType:'Jenis produk',brand:'Jenama (pilihan)',note:'Catatan (pilihan)',delete:'Padam',done:'Selesai',reopen:'Buka semula',overdue:'Dah terlepas',dueToday:'Hari ini',upcoming:'Akan datang',emptyCats:'Belum ada profil kucing lagi. Tambah kucing pertama anda.',emptyCare:'Tiada peringatan penjagaan buat masa ini.',emptyExpenses:'Belum ada belanja direkodkan.',emptyProducts:'Belum ada produk disimpan.',emptyMemories:'Belum ada kenangan disimpan.',confirmDelete:'Padam rekod ini?',saved:'Berjaya disimpan.',backupDone:'Sandaran berjaya dieksport.',importDone:'Sandaran berjaya diimport.',invalidBackup:'Fail sandaran ini tidak sah.',catProfile:'Profil kucing',careRecord:'Jadual penjagaan',expenseRecord:'Perbelanjaan',productRecord:'Produk',memoryRecord:'Kenangan',owner:'Nama pemilik'}
};


Object.assign(i18n.en,{
 welcome:'Everything about your little one, in one place.',
 welcomeSub:'A simple overview of your cats’ everyday care.',
 upcomingCare:'Upcoming Care',upcomingSub:'Your next care dates, based on records you entered.',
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
 welcome:'Semua tentang si comel di sini.',
 welcomeSub:'Semua yang penting tentang kucing anda di sini.',
 upcomingCare:'Jadual Kesihatan SiComel',upcomingSub:'Tarikh penjagaan seterusnya berdasarkan rekod anda.',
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
 purchaseDateLabel:'Purchase date',quantityLabel:'Weight / quantity',unitLabel:'Unit',dailyUseLabel:'Daily use per cat'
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
 purchaseDateLabel:'Tarikh beli',quantityLabel:'Berat / kuantiti',unitLabel:'Unit',dailyUseLabel:'Penggunaan harian setiap kucing'
});
i18n.en.edit='Edit'; i18n.en.foodLitter='Food & Litter'; i18n.en.nearbyVets='Nearby Vets'; i18n.en.memories='Memories';
i18n.bm.edit='Edit'; i18n.bm.foodLitter='Makanan & Pasir'; i18n.bm.nearbyVets='Klinik Vet'; i18n.bm.memories='Kenangan';

let selectedSpendMonth=today().slice(0,7),db=null,lang=storageGet(PREF.lang)||'en',theme=storageGet(PREF.theme)||'light',activeTab='home';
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
 updateOwnerGreeting();if($('#licenseStatus'))refreshLicense();if(db||storageMode==='localstorage')render().catch(console.error);
}
function updateOwnerGreeting(){
 const el=$('#ownerGreeting');if(!el)return;
 const name=storageGet(PREF.owner)||'';
 el.textContent=name?(lang==='bm'?'Hai, ':'Hello, ')+name:(lang==='bm'?'Hai':'Hello');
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
function modal(open){$('#formModal').classList.toggle('open',open);$('#formModal').setAttribute('aria-hidden',String(!open));}
function catsFrom(rows){return rows.filter(x=>x.kind==='cat');}
function catLabel(id,rows){return id==='all'?t('shared'):(catsFrom(rows).find(c=>c.id===id)?.name||t('shared'));}
function dateStatus(date){return date<today()?'overdue':date===today()?'dueToday':'upcoming';}
function localDateAtMidnight(value){const [y,m,d]=String(value||'').split('-').map(Number);return y&&m&&d?new Date(y,m-1,d):null;}
function daysFromToday(value){const target=localDateAtMidnight(value),base=localDateAtMidnight(today());return target&&base?Math.round((target-base)/86400000):null;}
function countdownLabel(value){const days=daysFromToday(value);if(days===null)return '';if(days<0)return t('daysLate').replace('{n}',Math.abs(days));if(days===0)return t('todayLabel');return t('inDays').replace('{n}',days);}
const dailyTips={
 en:[
  'Malaysia’s warm weather can make cats lose water quietly. Keep several clean water bowls in easy-to-reach places and refresh the water daily.',
  'Scoop litter trays every day and wash the tray regularly. A clean, familiar toilet area helps you notice changes in your cat’s habits.',
  'Use flea and tick products only according to their label and your veterinarian’s advice. Different products have different intervals and age limits.',
  'Make time for calm, regular play. Short sessions with a wand toy can provide movement and enrichment without overwhelming your cat.',
  'Keep your cat carrier accessible at home and let your cat explore it calmly. This can make future clinic visits less stressful.',
  'Watch for changes in appetite, drinking, litter habits or behaviour. Record what you notice and contact your vet if a change concerns you.'
 ],
 bm:[
  'Cuaca panas di Malaysia boleh menyebabkan kucing kurang air tanpa kita sedari. Sediakan beberapa bekas air bersih di tempat mudah dicapai dan tukar air setiap hari.',
  'Cedok najis dan gumpalan pasir setiap hari, kemudian cuci bekas pasir secara berkala. Bekas yang bersih memudahkan anda mengesan perubahan tabiat kucing.',
  'Gunakan produk kutu dan hama mengikut arahan label serta nasihat doktor veterinar. Setiap produk mempunyai tempoh penggunaan dan had umur yang berbeza.',
  'Luangkan masa untuk bermain secara tenang dan konsisten. Sesi pendek menggunakan mainan bertali boleh membantu kucing kekal aktif.',
  'Letakkan carrier di tempat yang mudah dilihat di rumah dan biarkan kucing membiasakan diri dengannya. Ini boleh membantu mengurangkan tekanan ketika ke klinik.',
  'Perhatikan perubahan selera makan, minum, tabiat menggunakan pasir atau tingkah laku. Catat perubahan dan hubungi doktor veterinar jika anda bimbang.'
 ]
};
function empty(msg){return `<div class="empty">${esc(msg)}</div>`;}
function catCard(c){return `<article class="cat-card card"><div class="cat-photo">${c.photo?`<img src="${c.photo}" alt="${esc(c.name)}">`:'<span>MK</span>'}</div><div class="cat-meta"><strong>${esc(c.name)}</strong><small>${esc([c.breed,c.gender,c.birthday].filter(Boolean).join(' · ')||t('catProfile'))}</small><div class="row-actions" style="margin-top:6px"><button class="btn tiny" data-edit="${c.id}">${t('edit')||'Edit'}</button><button class="btn tiny danger" data-delete="${c.id}">${t('delete')}</button></div></div></article>`;}
async function render(){
 let rows=await all(),cats=catsFrom(rows),care=rows.filter(x=>x.kind==='care'),expenses=rows.filter(x=>x.kind==='expense'),products=rows.filter(x=>x.kind==='product'),memories=rows.filter(x=>x.kind==='memory');
 await Promise.all(products.map(syncRestockReminder));
 rows=await all();cats=catsFrom(rows);care=rows.filter(x=>x.kind==='care');expenses=rows.filter(x=>x.kind==='expense');products=rows.filter(x=>x.kind==='product');memories=rows.filter(x=>x.kind==='memory');
 const putText=(id,value)=>{const el=$('#'+id);if(el)el.textContent=value;};
 const putHTML=(id,value)=>{const el=$('#'+id);if(el)el.innerHTML=value;};
 const month=selectedSpendMonth;
 const monthExpenses=expenses.filter(x=>String(x.date||'').startsWith(month));
 const spent=monthExpenses.reduce((sum,x)=>sum+Number(x.amount||0),0);
 putText('statCats',cats.length);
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
  const unit=p.unit||kind.defaultUnit,quantity=Number(p.quantity||0),rate=Number(p.dailyUsePerCat||kind.defaultRate||0);
  const perDay=rate*cats.length*averageMultiplier;
  const days=perDay>0&&quantity>0?Math.ceil(quantity/perDay):null;
  const finish=days!==null?new Date(Date.now()+days*86400000):null;
  const finishText=finish?finish.toLocaleDateString(lang==='bm'?'ms-MY':'en-MY',{day:'numeric',month:'short',year:'numeric'}):'—';
  const bought=p.purchaseDate?new Date(p.purchaseDate+'T12:00:00').toLocaleDateString(lang==='bm'?'ms-MY':'en-MY',{day:'numeric',month:'short',year:'numeric'}):'—';
  const usageNote=kind.key==='Wet food'&&!p.dailyUsePerCat?(lang==='bm'?'Masukkan penggunaan harian setiap kucing untuk anggaran.':'Enter daily use per cat to estimate.'):(days!==null?`${days} ${lang==='bm'?'hari lagi':'days left'} · ${finishText}`:'—');
  return `<div class="stock-row"><div><strong>${t(kind.label)}</strong><small>${esc(p.brand||p.name)} · ${lang==='bm'?'Beli':'Bought'} ${bought} · ${quantity||'—'} ${esc(unit)}</small><span class="stock-result">${t('anggaranHabis')}: ${esc(usageNote)}</span></div><button class="btn tiny" data-edit-product="${esc(p.id)}">${t('updateStock')}</button></div>`;
 }).join('');
 window.__mykucingStockHTML=stockHTML+`<small class="notice">${t('stockEstimateNote')}</small>`;
 const careRows=care.slice().sort((a,b)=>String(a.dueDate||'9999-12-31').localeCompare(String(b.dueDate||'9999-12-31')));
 const careHTML=careRows.map(x=>`<div class="list-row"><div class="list-main"><strong>${esc(x.title||x.type||t('careRecord'))}</strong><small>${esc(catLabel(x.catId,rows))} · ${esc(x.type||'')} · ${esc(x.dueDate||'')}</small></div><span class="pill">${x.dueDate?t(dateStatus(x.dueDate)):t('upcoming')}</span><div class="row-actions"><button class="btn tiny" data-done="${esc(x.id)}">${x.done?t('reopen'):t('done')}</button><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div></div>`).join('');
 putHTML('careList',careHTML||empty(t('emptyCare')));
 const upcoming=careRows.filter(x=>!x.done&&x.dueDate).slice(0,5);
 putHTML('homeCare',upcoming.map(x=>{
  const days=daysFromToday(x.dueDate),status=days<0?'overdue':'';
  return `<div class="list-row home-care-row"><div class="list-main"><strong>${esc(x.title||x.type||t('careRecord'))}</strong><small>${esc(catLabel(x.catId,rows))} · ${esc(x.type||'')} · ${esc(x.dueDate)}</small></div><span class="countdown ${status}">${esc(countdownLabel(x.dueDate))}</span><button class="btn tiny" data-done="${esc(x.id)}">${t('done')}</button></div>`;
 }).join('')||empty(t('noUpcoming')));
 const categoryDefs=[
  {key:'Food',label:'monthCatsFood',match:c=>c==='food'},
  {key:'Litter',label:'monthCatsLitter',match:c=>c==='litter'},
  {key:'Vet & Meds',label:'monthCatsVet',match:c=>['vet','medical','medication','medicine','vet & medical'].some(v=>c.includes(v))},
  {key:'Grooming',label:'monthCatsGroom',match:c=>c.includes('groom')},
  {key:'Other',label:'monthCatsOther',match:c=>!['food','litter'].includes(c)&&!['vet','medical','medication','medicine','vet & medical'].some(v=>c.includes(v))&&!c.includes('groom')}
 ];
 const breakdown=categoryDefs.map(def=>({label:t(def.label),total:monthExpenses.filter(x=>def.match(String(x.category||'').toLowerCase())).reduce((sum,x)=>sum+Number(x.amount||0),0)}));
 putHTML('homeSpendBreakdown',breakdown.map(x=>`<div class="spend-category"><span>${esc(x.label)}</span><strong>${money(x.total)}</strong></div>`).join(''));
 const spendPanel=$('#homeSpendBreakdown'),spendButton=$('#spendToggle');if(spendPanel&&spendButton){const isOpen=spendPanel.classList.contains('open');spendButton.textContent=isOpen?t('hideBreakdown'):t('showBreakdown');spendButton.setAttribute('aria-expanded',String(isOpen));}
 const stockWrap=$('#homeStockWrap');putHTML('homeStock',window.__mykucingStockHTML||'');if(stockWrap)stockWrap.hidden=!stockWrap.classList.contains('open');const stockButton=$('#stockToggle');if(stockButton){const stockOpen=!!stockWrap&&!stockWrap.hidden;stockButton.textContent=stockOpen?t('hideStock'):t('showStock');stockButton.setAttribute('aria-expanded',String(stockOpen));}
 const tipList=dailyTips[lang]||dailyTips.en;
 const now=new Date(),dayIndex=Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate())-new Date(now.getFullYear(),0,0))/86400000);
 
 putHTML('expenseList',expenses.slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).map(x=>`<div class="list-row"><div class="list-main"><strong>${esc(x.description||x.category||t('expenseRecord'))}</strong><small>${esc(x.category||'')} · ${esc(catLabel(x.catId,rows))} · ${esc(x.date||'')}${x.merchant?' · '+esc(x.merchant):''}</small></div><strong>${money(x.amount)}</strong><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div>`).join('')||empty(t('emptyExpenses')));
 putHTML('productList',products.map(x=>`<div class="list-row"><div class="list-main"><strong>${esc(x.name)}</strong><small>${esc(x.type)}${x.brand?' · '+esc(x.brand):''}</small></div><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div>`).join('')||empty(t('emptyProducts')));
 putHTML('memoryList',memories.slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).map(x=>`<div class="list-row"><div class="list-main"><strong>${esc(x.title)}</strong><small>${esc(catLabel(x.catId,rows))} · ${esc(x.date||'')}${x.note?' · '+esc(x.note):''}</small></div><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div>`).join('')||empty(t('emptyMemories')));
}
const fields={
cat:[['name','text','name',true],['breed','text','breed',false],['gender','select','gender',false,['unknown','female','male']],['birthday','date','birthday',false],['photo','file','photo',false]],
care:[['title','text','title',true],['catId','select','selectCat',false],['type','select','type',true,['Vaccination','Deworming','Medication','Vet visit','Other']],['dueDate','date','dueDate',true],['notes','textarea','notes',false]],
expense:[['description','text','description',true],['category','select','category',true,['Food','Litter','Vet','Medication','Grooming','Accessories','Other']],['catId','select','selectCat',false],['amount','number','amount',true],['date','date','date',true],['merchant','text','merchant',false]],
product:[['brandName','text','brandProductName',true],['type','select','productType',true,['Dry food','Wet food','Cat litter']],['purchaseDate','date','purchaseDateLabel',true],['quantity','number','quantityLabel',true],['restockReminder','checkbox','restockReminder',false],['dailyUsePerCat','number','dailyUseLabel',false],['notes','textarea','notes',false]],
memory:[['title','text','title',true],['catId','select','selectCat',false],['date','date','date',true],['note','textarea','note',false]]
};
async function openForm(kind,id){const rows=await all(),existing=id?rows.find(x=>x.id===id):null;const title={cat:t('addCat'),care:t('addReminder'),expense:t('addExpense'),product:t('addProduct'),memory:t('addMemory')}[kind];$('#modalTitle').textContent=existing?(t(kind==='cat'?'catProfile':kind+'Record')):title;let html='';
for(const [name,type,label,required,opts] of fields[kind]){let value=existing?.[name]??(name==='date'||name==='dueDate'||name==='purchaseDate'?today():'');if(kind==='product'&&name==='brandName')value=existing?([existing.brand,existing.name].filter(Boolean).join(' ').trim()):'';if(kind==='product'&&name==='restockReminder')value=existing?existing.restockReminder!==false:true;html+=`<div class="field">${type==='checkbox'?'':`<label>${t(label)}${required?' *':''}</label>`}`;
if(type==='checkbox')html+=`<label class="check-field"><input name="${name}" type="checkbox" ${value?'checked':''}> ${t(label)}</label>`;
else if(type==='select'){let options=name==='catId'?[['all',t('shared')],...catsFrom(rows).map(c=>[c.id,c.name])]:opts.map(o=>[o,o==='unknown'?t('unknown'):o==='female'?t('female'):o==='male'?t('male'):kind==='product'&&o==='Cat litter'?(lang==='bm'?'Pasir kucing':'Cat litter'):o]);html+=`<select name="${name}">${options.map(([v,l])=>`<option value="${esc(v)}" ${value===v?'selected':''}>${esc(l)}</option>`).join('')}</select>`;}
else if(type==='textarea')html+=`<textarea name="${name}">${esc(value)}</textarea>`;
else if(type==='file')html+=`<input name="${name}" type="file" accept="image/*">`;
else if(kind==='product'&&name==='quantity')html+=`<div class="quantity-unit"><input name="quantity" type="number" value="${esc(value)}" min="0.1" step="0.1" required><span id="productUnitLabel">${existing?.unit||'kg'}</span></div>`;
else if(kind==='product'&&name==='dailyUsePerCat')html+=`<input name="${name}" type="number" min="0.1" step="0.1" value="${esc(value)}" placeholder="${lang==='bm'?'Untuk wet food sahaja':'Required for wet food'}">`;
else if(kind==='product'&&name==='brandName')html+=`<input name="${name}" type="text" value="${esc(value)}" placeholder="${lang==='bm'?'cth. Taste of the Wild, Royal Canin':'e.g. Taste of the Wild, Royal Canin'}" required>`;
else html+=`<input name="${name}" type="${type}" value="${esc(value)}" ${required?'required':''} ${type==='number'?'min="0" step="0.1"':''}>`;
html+='</div>';}
html+=`<div class="toolbar"><button class="btn primary" type="submit">${t('save')}</button><button class="btn" type="button" data-close>${t('cancel')}</button></div>`;
$('#itemForm').dataset.kind=kind;$('#itemForm').dataset.editId=id||'';$('#itemForm').innerHTML=html;if(kind==='product'){const typeSelect=$('#itemForm select[name=type]');const unit=$('#productUnitLabel');const syncUnit=()=>{if(unit)unit.textContent=typeSelect?.value==='Wet food'?(lang==='bm'?'tin / pek':'cans / pouches'):'kg';};typeSelect?.addEventListener('change',syncUnit);syncUnit();}modal(true);}
async function compressPhoto(file){if(!file)return null;if(!file.type.startsWith('image/'))throw Error('Choose an image file.');if(file.size>12*1024*1024)throw Error('Image must be smaller than 12 MB.');let source,w,h;if('createImageBitmap'in window){source=await createImageBitmap(file);w=source.width;h=source.height;}else{source=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=reader.result;};reader.onerror=reject;reader.readAsDataURL(file);});w=source.naturalWidth;h=source.naturalHeight;}const scale=Math.min(1,700/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));const ctx=c.getContext('2d');if(!ctx)throw Error('Image processing is unavailable.');ctx.drawImage(source,0,0,c.width,c.height);source.close?.();return c.toDataURL('image/jpeg',.76);}
async function syncRestockReminder(product){
 const allRows=await all(),cats=catsFrom(allRows),careRows=allRows.filter(x=>x.kind==='care'&&x.autoRestockProductId===product.id);
 const sameType=allRows.filter(x=>x.kind==='product'&&String(x.type||'').toLowerCase()===String(product.type||'').toLowerCase()).sort((a,b)=>String(b.purchaseDate||'').localeCompare(String(a.purchaseDate||'')));
 if(sameType[0]&&sameType[0].id!==product.id){for(const old of careRows)await remove(old.id);return;}
 const kind=String(product.type||'').toLowerCase(),isDry=kind==='dry food',isLitter=kind==='cat litter'||kind==='pasir kucing',isWet=kind==='wet food';
 let rate=isDry?.065:isLitter?.25:isWet?Number(product.dailyUsePerCat||0):0;
 const multiplier=cat=>/(maine coon|british shorthair|ragdoll|norwegian forest|siberian)/i.test(String(cat.breed||''))?1.2:1;
 const avg=cats.length?cats.reduce((sum,c)=>sum+multiplier(c),0)/cats.length:1;
 const perDay=rate*cats.length*avg,qty=Number(product.quantity||0);
 if(!product.restockReminder||!perDay||!qty){for(const old of careRows)await remove(old.id);return;}
 const days=Math.ceil(qty/perDay),finish=new Date();finish.setHours(12,0,0,0);finish.setDate(finish.getDate()+days);
 const due=new Date(finish);due.setDate(due.getDate()-3);const pad=n=>String(n).padStart(2,'0');const dueDate=`${due.getFullYear()}-${pad(due.getMonth()+1)}-${pad(due.getDate())}`;
 const finishDate=`${finish.getFullYear()}-${pad(finish.getMonth()+1)}-${pad(finish.getDate())}`;
 const reminder={...(careRows[0]||{}),id:careRows[0]?.id||uid(),kind:'care',title:`Restock: ${product.name}`,type:'Restock',catId:'all',dueDate,done:careRows[0]?.dueDate===dueDate?!!careRows[0]?.done:false,autoRestockProductId:product.id,estimatedFinishDate:finishDate,createdAt:careRows[0]?.createdAt||new Date().toISOString()};
 await put(reminder);for(const extra of careRows.slice(1))await remove(extra.id);
}
async function submitForm(e){e.preventDefault();const form=e.currentTarget,kind=form.dataset.kind,id=form.dataset.editId||uid(),fd=new FormData(form),old=id? (await all()).find(x=>x.id===id):null;const data={};for(const [k,v] of fd.entries())if(k!=='photo')data[k]=String(v).trim();if(kind==='cat'){data.photo=old?.photo||null;const file=fd.get('photo');if(file&&file.size)data.photo=await compressPhoto(file);if(!data.name)throw Error('Name is required.');}
if(kind==='expense')data.amount=Number(data.amount||0);
if(kind==='product'){data.name=String(data.brandName||'').trim();delete data.brandName;data.brand='';data.quantity=Number(data.quantity||0);data.dailyUsePerCat=Number(data.dailyUsePerCat||0);data.restockReminder=fd.get('restockReminder')==='on';data.unit=data.type==='Wet food'?(lang==='bm'?'tin / pek':'cans / pouches'):'kg';if(!data.name)throw Error('Brand & Product Name is required.');if(!data.purchaseDate)throw Error('Purchase date is required.');if(data.quantity<0.1)throw Error('Enter a quantity of at least 0.1.');if(data.type==='Wet food'&&data.dailyUsePerCat<=0)throw Error('Enter daily use per cat for wet food to calculate its finish date.');if(data.dailyUsePerCat<0)throw Error('Daily use cannot be negative.');}
const item={...(old||{}),...data,id,kind,createdAt:old?.createdAt||new Date().toISOString()};if(kind==='care')item.done=old?.done||false;await put(item);if(kind==='product')await syncRestockReminder(item);modal(false);toast(t('saved'));await render();}
async function exportBackup(){const rows=await all();const blob=new Blob([JSON.stringify({app:'MyKucing',version:2,exportedAt:new Date().toISOString(),records:rows},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='mykucing-backup-'+today()+'.json';a.click();URL.revokeObjectURL(url);toast(t('backupDone'));}
async function importBackup(file){const data=JSON.parse(await file.text());if(data.app!=='MyKucing'||!Array.isArray(data.records))throw Error(t('invalidBackup'));const existing=await all();const map=new Map(existing.map(x=>[x.id,x]));for(const item of data.records){if(item&&typeof item.id==='string'&&['cat','care','expense','product','memory'].includes(item.kind))map.set(item.id,item);}for(const item of map.values())await put(item);await render();toast(t('importDone'));}
function setOwner(){const name=$('#ownerInput').value.trim();storageSet(PREF.owner,name);updateOwnerGreeting();}
document.addEventListener('click',async e=>{const tab=e.target.closest('[data-tab]');if(tab){switchTab(tab.dataset.tab);return;}const explore=e.target.closest('[data-explore]');if(explore){showExploreContent(explore.dataset.explore);return;}if(e.target.closest('[data-explore-back]')){switchTab('explore');return;}const target=e.target.closest('[data-tab-target]');if(target){switchTab(target.dataset.tabTarget);return;}const action=e.target.closest('[data-action]');if(action){const kind=action.dataset.action.replace('add-','');await openForm(kind);return;}const close=e.target.closest('[data-close]');if(close){modal(false);return;}const editProduct=e.target.closest('[data-edit-product]');if(editProduct){await openForm('product',editProduct.dataset.editProduct);return;}const edit=e.target.closest('[data-edit]');if(edit){await openForm('cat',edit.dataset.edit);return;}const del=e.target.closest('[data-delete]');if(del){if(confirm(t('confirmDelete'))){const target=(await all()).find(r=>r.id===del.dataset.delete);if(target?.kind==='product'){const linked=(await all()).filter(r=>r.kind==='care'&&r.autoRestockProductId===target.id);for(const reminder of linked)await remove(reminder.id);}await remove(del.dataset.delete);await render();}return;}const done=e.target.closest('[data-done]');if(done){const x=(await all()).find(r=>r.id===done.dataset.done);if(x){x.done=!x.done;await put(x);await render();}}});
on('#itemForm','submit',e=>submitForm(e).catch(err=>{console.error(err);toast(err.message||'Could not save record.');}));
on('#spendToggle','click',()=>{const panel=$('#homeSpendBreakdown'),btn=$('#spendToggle');if(!panel||!btn)return;const open=panel.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));btn.textContent=open?t('hideBreakdown'):t('showBreakdown');});
on('#stockToggle','click',()=>{const panel=$('#homeStockWrap'),btn=$('#stockToggle');if(!panel||!btn)return;panel.hidden=!panel.hidden;panel.classList.toggle('open',!panel.hidden);btn.setAttribute('aria-expanded',String(!panel.hidden));btn.textContent=!panel.hidden?t('hideStock'):t('showStock');});
document.addEventListener('click',e=>{const step=e.target.closest('[data-month-step]');if(step){const [y,m]=selectedSpendMonth.split('-').map(Number),d=new Date(y,m-1+Number(step.dataset.monthStep),1),current=new Date();if(d<=new Date(current.getFullYear(),current.getMonth(),1)){selectedSpendMonth=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;render().catch(console.error);}return;}const dot=e.target.closest('[data-tip-dot]');if(dot){const slider=$('#tipSlider'),index=Number(dot.dataset.tipDot),slide=slider?.children[index];slide?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'});$$('[data-tip-dot]').forEach((b,i)=>b.classList.toggle('active',i===index));}});
const tipSlider=$('#tipSlider');if(tipSlider){let tipScrollFrame=false;tipSlider.addEventListener('scroll',()=>{if(tipScrollFrame)return;tipScrollFrame=true;requestAnimationFrame(()=>{const index=Math.round(tipSlider.scrollLeft/Math.max(1,tipSlider.clientWidth));$$('[data-tip-dot]').forEach((b,i)=>b.classList.toggle('active',i===index));tipScrollFrame=false;});},{passive:true});}

on('#formModal','click',e=>{if(e.target.id==='formModal')modal(false);});
on('#themeBtn','click',()=>setTheme(theme==='dark'?'light':'dark'));

on('#activateLicense','click',()=>{const input=$('#licenseInput');const r=validateLocalLicense(input?input.value:'');if(!r.valid){toast('Use TKC-XXXX-XXXX-XXXX format.');return;}storageSet('mykucing_license_v1',JSON.stringify({status:'local-format-accepted',key:r.key,activatedAt:today(),verification:'local-only'}));refreshLicense();toast('Key format accepted on this device only.');});
on('#settingsBtn','click',()=>{const owner=$('#ownerInput'),settings=$('#settingsModal');if(owner)owner.value=storageGet(PREF.owner)||'';updateOwnerGreeting();if(settings){settings.classList.add('open');settings.setAttribute('aria-hidden','false');}refreshLicense();});
on('#settingsModal','click',e=>{if(e.target.id==='settingsModal'||e.target.closest('[data-close]')){const settings=$('#settingsModal');if(settings){settings.classList.remove('open');settings.setAttribute('aria-hidden','true');}}});
on('#ownerInput','input',setOwner);on('#ownerInput','change',setOwner);on('#saveOwnerBtn','click',()=>{setOwner();toast(lang==='bm'?'Nama berjaya disimpan.':'Name saved.');});
on('#langEN','click',()=>setLang('en'));on('#langBM','click',()=>setLang('bm'));on('#langTopEN','click',()=>setLang('en'));on('#langTopBM','click',()=>setLang('bm'));
on('#scanExpenseBtn','click',async()=>{const r=await scanExpenseImagePlaceholder(null);toast(r.message);});
on('#scanProductBtn','click',async()=>{const r=await analyzeProductLabelPlaceholder(null);toast(r.message);});
on('#exportBtn','click',()=>exportBackup().catch(e=>toast(e.message)));
on('#importFile','change',e=>{const f=e.target.files&&e.target.files[0];if(f)importBackup(f).catch(err=>toast(err.message));e.target.value='';});
async function start(){
 setTheme(theme);setLang(lang);updateOwnerGreeting();
 try{db=await openDB();storageMode='indexeddb';}
 catch(idbError){
  console.warn('IndexedDB unavailable; checking local browser storage.',idbError);
  try{const testKey='mykucing_storage_test_v1';window.localStorage.setItem(testKey,'1');window.localStorage.removeItem(testKey);storageMode='localstorage';db=null;}
  catch(storageError){console.error('Persistent browser storage is unavailable.',storageError);toast('Storage is unavailable in this browser.');return;}
 }
 refreshLicense();
 try{await render();}
 catch(renderError){console.error('MyKucing could not render stored records.',renderError);toast('Your records are stored, but the screen could not be refreshed. Reload the app.');}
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