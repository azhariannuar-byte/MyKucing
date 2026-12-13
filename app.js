(() => {
'use strict';
const DB_NAME='mykucing_local_v2', DB_VERSION=1, STORE_NAME='records';
const PREF={theme:'mykucing_theme_v1',lang:'mykucing_lang_v1',owner:'mykucing_owner_v1'};
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const on=(selector,event,handler)=>{const el=$(selector);if(el)el.addEventListener(event,handler);};
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
const uid=()=>`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'RM'+Number(n||0).toFixed(2);
const i18n={
en:{licenseLabel:'TKC Commercial Access Key',activateKey:'Activate key',trial:'Trial',licenseDetails:'Not activated · Key format check only; server verification is not connected.',browserLock:'Browser lock: use your main Safari or Chrome browser. Avoid Private / Incognito mode. Browser data can be lost when site data is cleared.',supportLabel:'After-sales support',exportData:'Save backup',importData:'Upload data',logCare:'+ Log care',nextCare:'Next care to do',careHistory:'Care records',vetGuide:'Vet care guide',generalGuide:'General reference',fleaGuideTitle:'Flea & tick',fleaGuide:'Most spot-on treatments last 30 days. Some extended formulas last 60–90 days. Apply to the back of the neck where your cat cannot lick. Check the product instructions or confirm with your vet.',wormGuideTitle:'Deworming',wormGuide:'Adult indoor cats commonly follow a 90-day (3-month) schedule. Kittens and outdoor cats may need closer intervals advised by your vet.',vaxGuideTitle:'Vaccination & grooming',vaxGuide:'Follow your clinic’s booster card for annual vaccines. Keep nail trims and ear checks gentle and stress-free.',vetGuideDisclaimer:'General care guidance only. Always confirm specific treatment intervals and dosages with your veterinarian.',prev:'Prev',next:'Next',selectedMonthTotal:'Selected month',scanReceiptTitle:'Scan Receipt or Shopee Screenshot',scanReceiptSub:'Coming Soon · AI-assisted expense extraction',comingSoon:'Coming Soon',careGiven:'Given',nextDue:'Next due',logNextDose:'Log next dose',noReminder:'No reminder set',todayLabel:'Today',days:'days',dueIn:'Due in',dueTodayLabel:'Due today',overdueLabel:'Overdue',allCats:'All Cats',careType:'Care type',brandUsed:'Brand / product used (optional)',brandPlaceholder:'e.g. Revolution Plus, Broadline, Drontal',dateGiven:'Date given',setNextReminder:'Set next reminder',interval:'Reminder interval',customDate:'Custom date',nextDuePreview:'Next reminder date',saveCare:'Save care log',careTypes:['Flea & Tick','Deworming','Vaccination','Bath & Grooming','Nail & Ear Care','Medication','Vet Visit'],intervals:['30 days','60 days','90 days (3 mos)','1 year','Custom date'],spendCategory:'Category',catFood:'Cat Food',catLitter:'Cat Litter',vetMedical:'Vet & Medical',grooming:'Grooming',toysGear:'Toys & Gear',other:'Other',languageLabel:'Language / Bahasa',saveOwner:'Save name',spend:'Spend',explore:'Explore',exploreTitle:'A little more for their care.',exploreSub:'Food, nearby veterinary clinics and the moments worth keeping.',backExplore:'← Explore',tagline:'Every cat deserves to be cared for.',welcome:'Care for every cat, in one place.',welcomeSub:'A simple home for your cats’ everyday care.',cats:'Cats',careDue:'Care due',monthSpend:'This month',yourCats:'Your cat family',yourCatsSub:'Profiles for every member of the household.',addCat:'Add cat',upcomingCare:'Care reminders',upcomingSub:'Based on dates you have entered.',viewAll:'View all',manageCats:'Manage profiles and photos.',careTitle:'Health & care',careSub:'Vaccination, deworming, medication and vet visits.',addReminder:'Add reminder',careNote:'Reminder status is based only on dates and schedules entered by you. MyKucing does not create veterinary schedules.',expenses:'Expenses',expensesSub:'Track cat-specific or shared household spending.',addExpense:'Add expense',more:'More',moreSub:'Products, memories, AI tools and nearby vets.',foodLitter:'Food & litter',memories:'Memories',edit:'Edit',aiTools:'AI tools',nearbyVets:'Nearby vets',moreNote:'AI tools require a secure service connection. Your records remain usable without AI.',productsSub:'Keep the products used in your household.',addProduct:'Add product',foodDisclaimer:'Food and litter information is educational only. It does not replace your veterinarian’s dietary or medical advice.',memoriesSub:'Save little milestones and moments.',addMemory:'Add memory',aiSub:'Optional tools to reduce manual entry.',receiptAI:'Receipt & Shopee order scanning',receiptDesc:'Extract merchant, date and item amounts, then review before saving.',backendNeeded:'Secure AI service not connected',foodAI:'Food label explanation',foodAIDesc:'Read visible label information and explain it in everyday language.',litterAI:'Litter label explanation',litterAIDesc:'Explain material and product claims from the label.',aiHonest:'AI is not active in this starter build. A secure server-side AI gateway must be configured before these tools can process images. Never place an API key in this app.',vetsSub:'Open a live map search for clinics near your chosen location.',vetsText:'MyKucing does not invent clinic names, phone numbers or opening hours. Verify details directly with the clinic.',searchVets:'Search vet clinics',searchEmergency:'Emergency vet search',home:'Home',care:'Care',settings:'Settings',ownerName:'Your name',exportData:'Save backup',importData:'Upload data',localNotice:'Your cat records are stored in this browser on this device. Export a backup regularly. Clearing browser data can remove local records.',addItem:'Add item',name:'Name',breed:'Breed',gender:'Gender',birthday:'Birthday (optional)',photo:'Photo (optional)',save:'Save',cancel:'Cancel',female:'Female',male:'Male',unknown:'Not specified',selectCat:'Cat',shared:'All cats / shared',type:'Type',title:'Title',dueDate:'Due date',notes:'Notes (optional)',description:'Description',category:'Category',amount:'Amount (RM)',date:'Date',merchant:'Merchant (optional)',productType:'Product type',brand:'Brand (optional)',note:'Note (optional)',delete:'Delete',done:'Done',reopen:'Reopen',overdue:'Overdue',dueToday:'Due today',upcoming:'Upcoming',emptyCats:'No cat profiles yet. Add your first cat.',emptyCare:'No care reminders yet.',emptyExpenses:'No expenses recorded yet.',emptyProducts:'No products saved yet.',emptyMemories:'No memories saved yet.',confirmDelete:'Delete this record?',saved:'Saved.',backupDone:'Backup exported.',importDone:'Backup imported.',invalidBackup:'This backup file is not valid.',catProfile:'Cat profile',careRecord:'Care reminder',expenseRecord:'Expense',productRecord:'Product',memoryRecord:'Memory',owner:'Owner name'},
bm:{licenseLabel:'Kunci Akses Komersial TKC',activateKey:'Aktifkan kunci',trial:'Percubaan',licenseDetails:'Belum diaktifkan · Semakan format kunci sahaja; pengesahan pelayan belum disambungkan.',browserLock:'Gunakan pelayar utama Safari atau Chrome. Elakkan mod Peribadi / Inkognito. Data boleh hilang jika data pelayar dipadam.',supportLabel:'Bantuan selepas jualan',exportData:'Simpan salinan data',importData:'Muat naik data',logCare:'+ Rekod penjagaan',nextCare:'Penjagaan seterusnya',careHistory:'Rekod penjagaan',vetGuide:'Panduan penjagaan vet',generalGuide:'Panduan umum',fleaGuideTitle:'Ubat kutu',fleaGuide:'Kebanyakan rawatan jenis titisan bertahan 30 hari. Sesetengah formula bertahan 60–90 hari. Titiskan di belakang leher, pada bahagian yang tidak dapat dijilat kucing. Semak arahan produk atau dapatkan pengesahan vet.',wormGuideTitle:'Ubat cacing',wormGuide:'Kucing dewasa yang tinggal di dalam rumah lazimnya mengikuti jadual 90 hari (3 bulan). Anak kucing dan kucing yang selalu keluar mungkin memerlukan sela masa lebih pendek mengikut nasihat vet.',vaxGuideTitle:'Vaksinasi & dandanan',vaxGuide:'Ikut kad peringatan klinik untuk vaksin tahunan. Potong kuku dan periksa telinga dengan lembut supaya kucing tidak tertekan.',vetGuideDisclaimer:'Panduan penjagaan umum sahaja. Sahkan sela rawatan dan dos yang sesuai dengan doktor veterinar anda.',prev:'Sebelum',next:'Seterusnya',selectedMonthTotal:'Jumlah bulan dipilih',scanReceiptTitle:'Imbas resit atau tangkap layar Shopee',scanReceiptSub:'Akan datang · Ekstrak perbelanjaan dengan bantuan AI',comingSoon:'Akan datang',careGiven:'Diberi',nextDue:'Peringatan seterusnya',logNextDose:'Rekod dos seterusnya',noReminder:'Tiada peringatan',todayLabel:'Hari ini',days:'hari',dueIn:'Dalam',dueTodayLabel:'Perlu dibuat hari ini',overdueLabel:'Lewat',allCats:'Semua Kucing',careType:'Jenis penjagaan',brandUsed:'Jenama / produk digunakan (pilihan)',brandPlaceholder:'Contoh: Revolution Plus, Broadline, Drontal',dateGiven:'Tarikh diberi',setNextReminder:'Ingatkan dos seterusnya',interval:'Jarak peringatan',customDate:'Pilih tarikh',nextDuePreview:'Tarikh peringatan seterusnya',saveCare:'Simpan rekod penjagaan',careTypes:['Ubat Kutu','Ubat Cacing','Vaksinasi','Mandi & Dandanan','Kuku & Telinga','Ubat-ubatan','Lawatan Vet'],intervals:['30 hari','60 hari','90 hari (3 bulan)','1 tahun','Pilih tarikh'],spendCategory:'Kategori',catFood:'Makanan Kucing',catLitter:'Pasir Kucing',vetMedical:'Vet & Perubatan',grooming:'Dandanan',toysGear:'Mainan & Keperluan',other:'Lain-lain',languageLabel:'Bahasa',saveOwner:'Simpan nama',spend:'Belanja',explore:'Lain-lain',exploreTitle:'Lebih banyak untuk penjagaan mereka.',exploreSub:'Makanan, klinik veterinar berhampiran dan kenangan bersama.',backExplore:'← Lain-lain',tagline:'Setiap kucing berhak dijaga dengan baik.',welcome:'Urus keperluan kucing anda di satu tempat.',welcomeSub:'Rekod harian kesihatan, perbelanjaan dan penjagaan kucing anda.',cats:'Kucing',careDue:'Perlu dijaga',monthSpend:'Bulan ini',yourCats:'Kucing kesayangan anda',yourCatsSub:'Profil untuk setiap kucing di rumah.',addCat:'Tambah kucing',upcomingCare:'Jadual penjagaan',upcomingSub:'Ikut tarikh yang anda masukkan sendiri.',viewAll:'Lihat semua',manageCats:'Urus profil dan gambar kucing.',careTitle:'Kesihatan & penjagaan',careSub:'Rekod vaksin, ubat cacing, ubat-ubatan dan lawatan ke klinik.',addReminder:'Tambah jadual',careNote:'Peringatan ini berdasarkan tarikh yang anda masukkan. MyKucing tidak menetapkan jadual rawatan atau vaksin.',expenses:'Perbelanjaan',expensesSub:'Rekod belanja untuk kucing atau kegunaan bersama.',addExpense:'Tambah belanja',more:'Lagi',moreSub:'Produk, kenangan, alat AI dan klinik veterinar.',foodLitter:'Makanan & pasir',memories:'Kenangan',edit:'Edit',aiTools:'Alat AI',nearbyVets:'Klinik veterinar',moreNote:'Alat AI perlukan sambungan perkhidmatan yang selamat. Anda masih boleh guna rekod tanpa AI.',productsSub:'Simpan senarai makanan dan pasir yang digunakan di rumah.',addProduct:'Tambah produk',foodDisclaimer:'Maklumat makanan dan pasir ini untuk rujukan sahaja. Ia bukan pengganti nasihat doktor veterinar.',memoriesSub:'Simpan gambar, detik manis dan kenangan bersama kucing anda.',addMemory:'Tambah kenangan',aiSub:'Alat pilihan untuk kurangkan kerja memasukkan maklumat secara manual.',receiptAI:'Imbas resit dan pesanan Shopee',receiptDesc:'Baca nama kedai, tarikh dan jumlah belanja. Semak dahulu sebelum simpan.',backendNeeded:'Sambungan AI belum tersedia',foodAI:'Semak label makanan',foodAIDesc:'Baca maklumat pada label dan terangkan dengan bahasa yang mudah.',litterAI:'Semak label pasir kucing',litterAIDesc:'Terangkan bahan dan maklumat produk berdasarkan label.',aiHonest:'AI belum diaktifkan dalam versi ini. Sambungan AI yang selamat perlu disediakan di bahagian pelayan sebelum imej boleh dianalisis. Jangan masukkan kunci API dalam aplikasi.',vetsSub:'Cari klinik veterinar berhampiran lokasi pilihan anda melalui peta.',vetsText:'MyKucing tidak mereka nama klinik, nombor telefon atau waktu operasi. Sila sahkan terus dengan klinik.',searchVets:'Cari klinik veterinar',searchEmergency:'Cari klinik veterinar kecemasan',home:'Utama',care:'Penjagaan',settings:'Tetapan',ownerName:'Nama anda',exportData:'Simpan salinan data',importData:'Muat naik data',localNotice:'Rekod kucing disimpan dalam pelayar pada peranti ini. Eksport sandaran dari semasa ke semasa. Rekod boleh hilang jika data pelayar dipadam.',addItem:'Tambah rekod',name:'Nama',breed:'Baka',gender:'Jantina',birthday:'Tarikh lahir (pilihan)',photo:'Gambar (pilihan)',save:'Simpan',cancel:'Batal',female:'Betina',male:'Jantan',unknown:'Tidak dinyatakan',selectCat:'Kucing',shared:'Semua kucing / dikongsi',type:'Jenis',title:'Tajuk',dueDate:'Tarikh',notes:'Catatan (pilihan)',description:'Penerangan',category:'Kategori',amount:'Jumlah (RM)',date:'Tarikh',merchant:'Nama kedai (pilihan)',productType:'Jenis produk',brand:'Jenama (pilihan)',note:'Catatan (pilihan)',delete:'Padam',done:'Selesai',reopen:'Buka semula',overdue:'Dah terlepas',dueToday:'Hari ini',upcoming:'Akan datang',emptyCats:'Belum ada profil kucing lagi. Tambah kucing pertama anda.',emptyCare:'Tiada peringatan penjagaan buat masa ini.',emptyExpenses:'Belum ada belanja direkodkan.',emptyProducts:'Belum ada produk disimpan.',emptyMemories:'Belum ada kenangan disimpan.',confirmDelete:'Padam rekod ini?',saved:'Berjaya disimpan.',backupDone:'Sandaran berjaya dieksport.',importDone:'Sandaran berjaya diimport.',invalidBackup:'Fail sandaran ini tidak sah.',catProfile:'Profil kucing',careRecord:'Jadual penjagaan',expenseRecord:'Perbelanjaan',productRecord:'Produk',memoryRecord:'Kenangan',owner:'Nama pemilik'}
};

i18n.en.edit='Edit'; i18n.en.foodLitter='Food & Litter'; i18n.en.nearbyVets='Nearby Vets'; i18n.en.memories='Memories';
i18n.bm.edit='Edit'; i18n.bm.foodLitter='Makanan & Pasir'; i18n.bm.nearbyVets='Klinik Vet'; i18n.bm.memories='Kenangan';

let db,lang=localStorage.getItem(PREF.lang)||'en',theme=localStorage.getItem(PREF.theme)||'light',activeTab='home';
const t=k=>(i18n[lang]&&i18n[lang][k])||i18n.en[k]||k;
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains(STORE_NAME))d.createObjectStore(STORE_NAME,{keyPath:'id'});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
function tx(mode='readonly'){return db.transaction(STORE_NAME,mode).objectStore(STORE_NAME);}
function all(){return new Promise((resolve,reject)=>{const r=tx().getAll();r.onsuccess=()=>resolve(r.result||[]);r.onerror=()=>reject(r.error);});}
function put(item){return new Promise((resolve,reject)=>{const r=tx('readwrite').put(item);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error);});}
function remove(id){return new Promise((resolve,reject)=>{const r=tx('readwrite').delete(id);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error);});}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2100);}
function setTheme(v){
 theme=v==='dark'?'dark':'light';
 document.documentElement.dataset.theme=theme;
 localStorage.setItem(PREF.theme,theme);
 const svg=$('#themeSvg'); if(svg)svg.innerHTML=theme==='dark'
  ?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'
  :'<path d="M20.5 14.2A8.4 8.4 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>';
 const meta=$('meta[name="theme-color"]');if(meta)meta.content=theme==='dark'?'#191716':'#FAF7F2';
}
function setLang(v){
 lang=v==='bm'?'bm':'en';localStorage.setItem(PREF.lang,lang);
 document.documentElement.lang=lang==='bm'?'ms':'en';
 $$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(t(key))el.textContent=t(key);});
 ['langEN','langBM'].forEach(id=>{const el=$('#'+id);if(el){const selected=(id==='langEN'&&lang==='en')||(id==='langBM'&&lang==='bm');el.classList.toggle('primary',selected);el.setAttribute('aria-pressed',String(selected));}});
 updateOwnerGreeting();refreshLicense();if(db)render().catch(console.error);
}
function updateOwnerGreeting(){
 const el=$('#ownerGreeting');if(!el)return;
 const name=localStorage.getItem(PREF.owner)||'';
 el.textContent=name?(lang==='bm'?'Hai, ':'Hello, ')+name:(lang==='bm'?'Hai':'Hello');
}
function validateLocalLicense(raw){const key=String(raw||'').trim().toUpperCase();return {key,valid:/^TKC-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(key)};}
function refreshLicense(){let record=null;try{record=JSON.parse(localStorage.getItem('mykucing_license_v1')||'null')}catch{}const active=!!(record&&record.status==='local-format-accepted'),status=$('#licenseStatus'),details=$('#licenseDetails');if(status)status.textContent=active?(lang==='bm'?'Format diterima':'Format accepted'):t('trial');if(details)details.textContent=active?`Key: TKC-••••-••••-${record.key.split('-')[3]} · ${lang==='bm'?'Diterima':'Accepted'} ${record.activatedAt} · ${lang==='bm'?'Tarikh luput belum disahkan':'Expiry not verified'}`:t('licenseDetails');}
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
function empty(msg){return `<div class="empty">${esc(msg)}</div>`;}
function catCard(c){return `<article class="cat-card card"><div class="cat-photo">${c.photo?`<img src="${c.photo}" alt="${esc(c.name)}">`:'<span>MK</span>'}</div><div class="cat-meta"><strong>${esc(c.name)}</strong><small>${esc([c.breed,c.gender,c.birthday].filter(Boolean).join(' · ')||t('catProfile'))}</small><div class="row-actions" style="margin-top:6px"><button class="btn tiny" data-edit="${c.id}">${t('edit')||'Edit'}</button><button class="btn tiny danger" data-delete="${c.id}">${t('delete')}</button></div></div></article>`;}
async function render(){
 const rows=await all(),cats=catsFrom(rows),care=rows.filter(x=>x.kind==='care'),expenses=rows.filter(x=>x.kind==='expense'),products=rows.filter(x=>x.kind==='product'),memories=rows.filter(x=>x.kind==='memory');
 const el=id=>$('#'+id);
 if(el('statCats'))el('statCats').textContent=cats.length;
 const activeCare=care.filter(x=>!x.done&&((x.nextDueDate||x.dueDate||'')>=today()));
 if(el('statCare'))el('statCare').textContent=activeCare.length;
 const thisMonth=today().slice(0,7),monthRows=expenses.filter(x=>(x.date||'').startsWith(selectedMonth));
 const monthSum=monthRows.reduce((s,x)=>s+Number(x.amount||0),0);
 const currentYear=Number(selectedMonth.slice(0,4));
 const yearSum=expenses.filter(x=>(x.date||'').startsWith(String(currentYear))).reduce((s,x)=>s+Number(x.amount||0),0);
 const currentMonthSum=expenses.filter(x=>(x.date||'').startsWith(thisMonth)).reduce((s,x)=>s+Number(x.amount||0),0);
 if(el('statSpend'))el('statSpend').textContent=money(currentMonthSum);
 if(el('expenseTotal'))el('expenseTotal').textContent=money(monthSum);
 if(el('yearExpenseTotal'))el('yearExpenseTotal').textContent=money(yearSum);
 if(el('selectedMonthLabel'))el('selectedMonthLabel').textContent=monthTitle(selectedMonth);
 if(el('yearTotalLabel'))el('yearTotalLabel').textContent=(lang==='bm'?'Jumlah tahun ini (':'This year (')+currentYear+')';
 if(el('homeCats'))el('homeCats').innerHTML=cats.slice(0,4).map(catCard).join('')||empty(t('emptyCats'));
 if(el('allCats'))el('allCats').innerHTML=cats.map(catCard).join('')||empty(t('emptyCats'));
 const careDue=care.filter(x=>!x.done&&(x.nextDueDate||x.dueDate)&&((x.nextDueDate||x.dueDate)<=addDays(today(),30))).length;
 if(el('careDueSummary'))el('careDueSummary').textContent=careDue;
 if(el('careHistorySummary'))el('careHistorySummary').textContent=care.length;
 const careSorted=care.slice().sort((a,b)=>(a.nextDueDate||a.dueDate||a.dateGiven||'').localeCompare(b.nextDueDate||b.dueDate||b.dateGiven||''));
 const careCards=careSorted.map(x=>{
   const due=x.nextDueDate||x.dueDate||'';
   const status=due?daysBetween(due):null;
   const statusText=x.done?t('done'):!due?t('noReminder'):status<0?`${t('overdueLabel')} · ${Math.abs(status)} ${t('days')}`:status===0?t('dueTodayLabel'):`${t('dueIn')} ${status} ${t('days')}`;
   const statusClass=due&&status<0?'danger':due&&status===0?'today':'';
   const given=x.dateGiven||x.createdAt?.slice(0,10)||x.dueDate||'';
   const type=x.careType||x.type||x.title||'Care';
   const title=`${x.catId==='all'?t('allCats'):catLabel(x.catId,rows)} · ${careLabel(type)}`;
   const brand=x.brandUsed||x.product||'';
   const duePhrase=due?(status<0?(lang==='bm'?`Lewat ${Math.abs(status)} hari`:`Overdue by ${Math.abs(status)} days`):status===0?(lang==='bm'?'Perlu dibuat hari ini':'Due today'):(lang==='bm'?`Dalam ${status} hari`:`in ${status} days`)):'';
   const summary=`${t('careGiven')} ${fmtDate(given)}${due?' · '+t('nextDue')+' '+duePhrase+' ('+fmtDate(due)+')':''}`;
   return `<article class="care-record"><div class="care-record-top"><div><div class="care-record-title">${esc(title)}</div>${brand?`<div class="care-record-meta">${esc(brand)}</div>`:''}</div><span class="pill ${statusClass}">${esc(statusText)}</span></div><div class="care-record-meta">${esc(summary)}</div><div class="care-record-actions">${due?`<button class="btn soft tiny" data-care-next="${esc(x.id)}">${t('logNextDose')}</button><button class="btn tiny" data-care-done="${esc(x.id)}">${t('done')}</button>`:''}<button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div></article>`;
 }).join('');
 if(el('careList'))el('careList').innerHTML=careCards||empty(t('emptyCare'));
 const homeCare=careSorted.filter(x=>!x.done&&(x.nextDueDate||x.dueDate)).slice(0,3);
 if(el('homeCare'))el('homeCare').innerHTML=homeCare.map(x=>`<div class="list-row"><div class="list-main"><strong>${esc(x.catId==='all'?t('allCats'):catLabel(x.catId,rows))} · ${esc(careLabel(x.careType||x.type||x.title))}</strong><small>${esc(fmtDate(x.nextDueDate||x.dueDate))}</small></div><span class="pill">${esc((daysBetween(x.nextDueDate||x.dueDate)===0)?t('dueTodayLabel'):daysBetween(x.nextDueDate||x.dueDate)<0?t('overdueLabel'):`${t('dueIn')} ${daysBetween(x.nextDueDate||x.dueDate)} ${t('days')}`)}</span></div>`).join('')||empty(t('emptyCare'));
 const expenseSorted=monthRows.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 if(el('expenseList'))el('expenseList').innerHTML=expenseSorted.map(x=>`<div class="list-row"><div class="list-main"><strong>${esc(x.description&&x.description!==x.category?x.description:categoryLabel(x.category))}</strong><small>${esc(categoryLabel(x.category))} · ${esc(catLabel(x.catId,rows))} · ${esc(fmtDate(x.date))}${x.merchant?' · '+esc(x.merchant):''}${x.note?' · '+esc(x.note):''}</small></div><strong>${money(x.amount)}</strong><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div>`).join('')||empty(t('emptyExpenses'));
 if(el('productList'))el('productList').innerHTML=products.map(x=>`<div class="list-row"><div class="list-main"><strong>${esc(x.name)}</strong><small>${esc(x.type)}${x.brand?' · '+esc(x.brand):''}</small></div><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div>`).join('')||empty(t('emptyProducts'));
 if(el('memoryList'))el('memoryList').innerHTML=memories.sort((a,b)=>b.date.localeCompare(a.date)).map(x=>`<div class="list-row"><div class="list-main"><strong>${esc(x.title)}</strong><small>${esc(catLabel(x.catId,rows))} · ${esc(x.date)}${x.note?' · '+esc(x.note):''}</small></div><button class="btn tiny danger" data-delete="${esc(x.id)}">${t('delete')}</button></div>`).join('')||empty(t('emptyMemories'));
}
const fields={
cat:[['name','text','name',true],['breed','text','breed',false],['gender','select','gender',false,['unknown','female','male']],['birthday','date','birthday',false],['photo','file','photo',false]],
care:[['title','text','title',true],['catId','select','selectCat',false],['type','select','type',true,['Vaccination','Deworming','Medication','Vet visit','Other']],['dueDate','date','dueDate',true],['notes','textarea','notes',false]],
expense:[['description','text','description',true],['category','select','category',true,['Food','Litter','Vet','Medication','Accessories','Other']],['catId','select','selectCat',false],['amount','number','amount',true],['date','date','date',true],['merchant','text','merchant',false]],
product:[['name','text','name',true],['type','select','productType',true,['Food','Litter']],['brand','text','brand',false],['notes','textarea','notes',false]],
memory:[['title','text','title',true],['catId','select','selectCat',false],['date','date','date',true],['note','textarea','note',false]]
};
async function openForm(kind,id){
 const rows=await all(),existing=id?rows.find(x=>x.id===id):null,cats=catsFrom(rows);
 const form=$('#itemForm'),modalTitle=$('#modalTitle');
 if(kind==='care'){
  modalTitle.textContent=existing?t('careRecord'):t('logCare');
  const selectedType=existing?.careType||existing?.type||carePrefill?.careType||carePrefill?.type||'Flea & Tick';
  const catOptions=[['all',t('allCats')],...cats.map(c=>[c.id,c.name])];
  const selectedCat=existing?.catId||carePrefill?.catId||'all';
  const given=existing?.dateGiven||existing?.dueDate||today();
  const reminder=existing?!!existing.reminderEnabled:(carePrefill?true:recurringCare.includes(selectedType));
  const defaultIntervals={'Flea & Tick':30,'Deworming':90,'Vaccination':365,'Bath & Grooming':30,'Nail & Ear Care':30,'Medication':30,'Vet Visit':30};const customReminderValue=existing?.customReminder||carePrefill?.customReminder||'';const interval=customReminderValue?'custom':Number(existing?.intervalDays||carePrefill?.intervalDays||defaultIntervals[selectedType]||30);
  const typeButtons=careTypeKeys.map((type,i)=>`<button type="button" class="choice-chip care-type-chip ${type===selectedType?'selected':''}" data-care-type="${esc(type)}">${esc((i18n[lang].careTypes||i18n.en.careTypes)[i])}</button>`).join('');
  const intervalOptions=[30,60,90,365,'custom'];
  const intervalNames=lang==='bm'?['30 hari','60 hari','90 hari (3 bulan)','1 tahun',t('customDate')]:['30 days','60 days','90 days (3 mos)','1 year','Custom date'];
  form.dataset.kind='care';form.dataset.editId=id||'';
  form.innerHTML=`
   <div class="field"><label>${t('selectCat')}</label><select name="catId">${catOptions.map(([v,l])=>`<option value="${esc(v)}" ${selectedCat===v?'selected':''}>${esc(l)}</option>`).join('')}</select></div>
   <div class="field"><label>${t('careType')}</label><div class="chip-row">${typeButtons}</div><input type="hidden" name="careType" id="careTypeValue" value="${esc(selectedType)}"></div>
   <div class="field"><label>${t('brandUsed')}</label><input name="brandUsed" value="${esc(existing?.brandUsed||carePrefill?.brandUsed||'')}" placeholder="${esc(t('brandPlaceholder'))}"></div>
   <div class="field"><label>${t('dateGiven')}</label><input type="date" name="dateGiven" id="careDateGiven" value="${esc(given)}" required></div>
   <div class="field"><label class="reminder-toggle"><input type="checkbox" id="reminderEnabled" name="reminderEnabled" value="yes" ${reminder?'checked':''}> <span>${t('setNextReminder')}</span></label></div>
   <div id="reminderOptions" ${reminder?'':'hidden'}>
    <div class="field"><label>${t('interval')}</label><div class="chip-row">${intervalOptions.map((v,i)=>`<button type="button" class="choice-chip interval-chip ${(v==='custom'?![30,60,90,365].includes(interval):interval===v)?'selected':''}" data-interval="${v}">${intervalNames[i]}</button>`).join('')}</div><input type="hidden" name="intervalDays" id="intervalDays" value="${interval}"><input type="hidden" name="customReminder" id="customReminder" value="${esc(customReminderValue)}"><div id="customDateWrap" class="field" ${customReminderValue?'':'hidden'}><label>${t('customDate')}</label><input type="date" id="customReminderDate" value="${esc(existing?.customReminder||'')}"></div></div>
    <div class="notice"><strong>${t('nextDuePreview')}:</strong> <span id="nextDuePreview"></span></div>
   </div>
   <div class="toolbar"><button class="btn primary" type="submit">${t('saveCare')}</button><button class="btn" type="button" data-close>${t('cancel')}</button></div>`;
  updateCarePreview();
 }else if(kind==='expense'){
  modalTitle.textContent=t('addExpense');
  const catOptions=[['all',t('allCats')],...cats.map(c=>[c.id,c.name])];
  const categories=['Cat Food','Cat Litter','Vet & Medical','Grooming','Toys & Gear','Other'];
  const catKeys=['catFood','catLitter','vetMedical','grooming','toysGear','other'];
  const merchants=['Shopee','Pet Shop','Vet Clinic','Other'];
  const selectedCategory=existing?.category||'Cat Food';
  const selectedMerchant=existing?.merchant||'';
  form.dataset.kind='expense';form.dataset.editId=id||'';
  form.innerHTML=`
   <div class="field"><label>${t('amount')}</label><input class="amount-input" name="amount" type="number" min="0" step="0.01" inputmode="decimal" placeholder="RM 0.00" value="${esc(existing?.amount||'')}" required></div>
   <div class="field"><label>${t('spendCategory')}</label><div class="chip-row">${categories.map((c,i)=>`<button type="button" class="choice-chip expense-category-chip ${selectedCategory===c?'selected':''}" data-expense-category="${esc(c)}">${t(catKeys[i])}</button>`).join('')}</div><input type="hidden" name="category" id="expenseCategory" value="${esc(selectedCategory)}"></div>
   <div class="field"><label>${t('selectCat')}</label><select name="catId">${catOptions.map(([v,l])=>`<option value="${esc(v)}" ${(existing?.catId||'all')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></div>
   <div class="field"><label>${t('merchant')}</label><div class="chip-row">${merchants.map(m=>`<button type="button" class="choice-chip merchant-chip ${selectedMerchant===m?'selected':''}" data-merchant="${esc(m)}">${esc(m)}</button>`).join('')}</div><input name="merchant" id="merchantValue" value="${esc(selectedMerchant)}" placeholder="${lang==='bm'?'Nama kedai atau penjual':'Shop or seller name'}"></div>
   <div class="field"><label>${t('date')}</label><input type="date" name="date" value="${esc(existing?.date||today())}" required></div>
   <div class="field"><label>${t('note')}</label><textarea name="note" placeholder="${lang==='bm'?'Catatan ringkas (pilihan)':'A short note (optional)'}">${esc(existing?.note||'')}</textarea></div>
   <div class="toolbar"><button class="btn primary" type="submit">${t('save')}</button><button class="btn" type="button" data-close>${t('cancel')}</button></div>`;
 }else{
  const title={cat:t('addCat'),product:t('addProduct'),memory:t('addMemory')}[kind];
  modalTitle.textContent=existing?t(kind==='cat'?'catProfile':kind+'Record'):title;
  const fieldSets={
   cat:[['name','text','name',true],['breed','text','breed',false],['gender','select','gender',false,['unknown','female','male']],['birthday','date','birthday',false],['photo','file','photo',false]],
   product:[['name','text','name',true],['type','select','productType',true,['Food','Litter']],['brand','text','brand',false],['notes','textarea','notes',false]],
   memory:[['title','text','title',true],['catId','select','selectCat',false],['date','date','date',true],['note','textarea','note',false]]
  };
  let html='';
  for(const [name,type,label,required,opts] of fieldSets[kind]){
   const value=existing?.[name]??(name==='date'?today():'');html+=`<div class="field"><label>${t(label)}${required?' *':''}</label>`;
   if(type==='select'){const options=name==='catId'?[['all',t('shared')],...cats.map(c=>[c.id,c.name])]:opts.map(o=>[o,o==='unknown'?t('unknown'):o==='female'?t('female'):o==='male'?t('male'):o]);html+=`<select name="${name}">${options.map(([v,l])=>`<option value="${esc(v)}" ${value===v?'selected':''}>${esc(l)}</option>`).join('')}</select>`;}
   else if(type==='textarea')html+=`<textarea name="${name}">${esc(value)}</textarea>`;
   else if(type==='file')html+=`<input name="${name}" type="file" accept="image/*">`;
   else html+=`<input name="${name}" type="${type}" value="${esc(value)}" ${required?'required':''}>`;
   html+='</div>';
  }
  form.dataset.kind=kind;form.dataset.editId=id||'';
  form.innerHTML=html+`<div class="toolbar"><button class="btn primary" type="submit">${t('save')}</button><button class="btn" type="button" data-close>${t('cancel')}</button></div>`;
 }
 modal(true);if(kind==='care')carePrefill=null;
}
function updateCarePreview(){
 const date=$('#careDateGiven'),preview=$('#nextDuePreview'),enabled=$('#reminderEnabled'),interval=$('#intervalDays'),custom=$('#customReminderDate');
 if(!date||!preview||!enabled)return;
 const options=$('#reminderOptions');if(options)options.hidden=!enabled.checked;
 const customWrap=$('#customDateWrap');const isCustom=interval&&interval.value==='custom';if(customWrap)customWrap.hidden=!isCustom;
 let due='';if(enabled.checked){due=isCustom?(custom?.value||''):addDays(date.value||today(),Number(interval?.value||30));}
 preview.textContent=due?fmtDate(due):(lang==='bm'?'Pilih tarikh peringatan.':'Choose a reminder date.');
}
async function compressPhoto(file){if(!file)return null;if(!file.type.startsWith('image/'))throw Error('Choose an image file.');if(file.size>12*1024*1024)throw Error('Image must be smaller than 12 MB.');let source,w,h;if('createImageBitmap'in window){source=await createImageBitmap(file);w=source.width;h=source.height;}else{source=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=reader.result;};reader.onerror=reject;reader.readAsDataURL(file);});w=source.naturalWidth;h=source.naturalHeight;}const scale=Math.min(1,700/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));const ctx=c.getContext('2d');if(!ctx)throw Error('Image processing is unavailable.');ctx.drawImage(source,0,0,c.width,c.height);source.close?.();return c.toDataURL('image/jpeg',.76);}
async function submitForm(e){
 e.preventDefault();const form=e.currentTarget,kind=form.dataset.kind,editId=form.dataset.editId||'',id=editId||uid(),fd=new FormData(form),old=editId?(await all()).find(x=>x.id===editId):null,data={};
 for(const [k,v] of fd.entries())if(k!=='photo')data[k]=String(v).trim();
 if(kind==='cat'){data.photo=old?.photo||null;const file=fd.get('photo');if(file&&file.size)data.photo=await compressPhoto(file);if(!data.name)throw Error('Name is required.');}
 if(kind==='expense'){data.amount=Number(data.amount||0);data.description=data.category;if(!data.amount||data.amount<0)throw Error('Enter an expense amount.');}
 if(kind==='care'){
  const dateGiven=data.dateGiven||today(),enabled=!!$('#reminderEnabled')?.checked,intervalValue=$('#intervalDays')?.value||'30',customDate=$('#customReminderDate')?.value||'';
  const nextDue=enabled?(intervalValue==='custom'?customDate:addDays(dateGiven,Number(intervalValue))):'';
  if(enabled&&!nextDue)throw Error(lang==='bm'?'Sila pilih tarikh peringatan.':'Choose the next reminder date.');
  data.title=data.careType;data.type=data.careType;data.dateGiven=dateGiven;data.reminderEnabled=enabled;data.intervalDays=intervalValue==='custom'?null:Number(intervalValue);data.customReminder=intervalValue==='custom'?customDate:'';data.nextDueDate=nextDue;data.dueDate=nextDue;
  carePrefill=null;
 }
 const item={...(old||{}),...data,id,kind,createdAt:old?.createdAt||new Date().toISOString()};
 if(kind==='care')item.done=false;
 await put(item);modal(false);toast(t('saved'));await render();
}
async function exportBackup(){const rows=await all();const blob=new Blob([JSON.stringify({app:'MyKucing',version:2,exportedAt:new Date().toISOString(),records:rows},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='mykucing-backup-'+today()+'.json';a.click();URL.revokeObjectURL(url);toast(t('backupDone'));}
async function importBackup(file){const data=JSON.parse(await file.text());if(data.app!=='MyKucing'||!Array.isArray(data.records))throw Error(t('invalidBackup'));const existing=await all();const map=new Map(existing.map(x=>[x.id,x]));for(const item of data.records){if(item&&typeof item.id==='string'&&['cat','care','expense','product','memory'].includes(item.kind))map.set(item.id,item);}for(const item of map.values())await put(item);await render();toast(t('importDone'));}
function setOwner(){const name=$('#ownerInput').value.trim();localStorage.setItem(PREF.owner,name);updateOwnerGreeting();}
document.addEventListener('click',async e=>{
 const careType=e.target.closest('[data-care-type]');if(careType){const value=careType.dataset.careType;const hidden=$('#careTypeValue');if(hidden)hidden.value=value;$$('[data-care-type]').forEach(b=>b.classList.toggle('selected',b===careType));const reminder=$('#reminderEnabled');if(reminder){reminder.checked=recurringCare.includes(value);const defaults={'Flea & Tick':30,'Deworming':90,'Vaccination':365,'Bath & Grooming':30,'Nail & Ear Care':30,'Medication':30,'Vet Visit':30};const interval=$('#intervalDays');if(interval)interval.value=String(defaults[value]||30);$$('[data-interval]').forEach(b=>b.classList.toggle('selected',b.dataset.interval===String(defaults[value]||30)));updateCarePreview();}return;}
 const intervalBtn=e.target.closest('[data-interval]');if(intervalBtn){const value=intervalBtn.dataset.interval,hidden=$('#intervalDays');if(hidden)hidden.value=value;$$('[data-interval]').forEach(b=>b.classList.toggle('selected',b===intervalBtn));if(value==='custom'){const wrap=$('#customDateWrap');if(wrap)wrap.hidden=false;}updateCarePreview();return;}
 const expenseCat=e.target.closest('[data-expense-category]');if(expenseCat){const value=expenseCat.dataset.expenseCategory,hidden=$('#expenseCategory');if(hidden)hidden.value=value;$$('[data-expense-category]').forEach(b=>b.classList.toggle('selected',b===expenseCat));return;}
 const merchant=e.target.closest('[data-merchant]');if(merchant){const value=merchant.dataset.merchant,input=$('#merchantValue');if(input)input.value=value;$$('[data-merchant]').forEach(b=>b.classList.toggle('selected',b===merchant));return;}
 const nextDose=e.target.closest('[data-care-next]');if(nextDose){const record=(await all()).find(x=>x.id===nextDose.dataset.careNext);if(record){carePrefill={...record};await openForm('care');}return;}
 const careDone=e.target.closest('[data-care-done]');if(careDone){const record=(await all()).find(x=>x.id===careDone.dataset.careDone);if(record){record.done=true;await put(record);await render();}return;}
 if(e.target.closest('#monthPrev')){const [y,m]=selectedMonth.split('-').map(Number),d=new Date(y,m-2,1);selectedMonth=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');await render();return;}
 if(e.target.closest('#monthNext')){const [y,m]=selectedMonth.split('-').map(Number),d=new Date(y,m,1);selectedMonth=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');await render();return;}
 const tab=e.target.closest('[data-tab]');if(tab){switchTab(tab.dataset.tab);return;}const explore=e.target.closest('[data-explore]');if(explore){showExploreContent(explore.dataset.explore);return;}if(e.target.closest('[data-explore-back]')){switchTab('explore');return;}const target=e.target.closest('[data-tab-target]');if(target){switchTab(target.dataset.tabTarget);return;}const action=e.target.closest('[data-action]');if(action){const kind=action.dataset.action.replace('add-','');await openForm(kind);return;}const close=e.target.closest('[data-close]');if(close){modal(false);return;}const edit=e.target.closest('[data-edit]');if(edit){await openForm('cat',edit.dataset.edit);return;}const del=e.target.closest('[data-delete]');if(del){if(confirm(t('confirmDelete'))){await remove(del.dataset.delete);await render();}return;}const done=e.target.closest('[data-done]');if(done){const x=(await all()).find(r=>r.id===done.dataset.done);if(x){x.done=!x.done;await put(x);await render();}}});
on('#itemForm','submit',e=>submitForm(e).catch(err=>{console.error(err);toast(err.message||'Could not save record.');}));
on('#itemForm','input',e=>{if(['careDateGiven','customReminderDate'].includes(e.target.id))updateCarePreview();});
on('#itemForm','change',e=>{if(e.target.id==='reminderEnabled'||e.target.id==='careDateGiven'||e.target.id==='customReminderDate')updateCarePreview();});
on('#formModal','click',e=>{if(e.target.id==='formModal')modal(false);});
on('#themeBtn','click',()=>setTheme(theme==='dark'?'light':'dark'));

on('#activateLicense','click',()=>{const input=$('#licenseInput');const r=validateLocalLicense(input?input.value:'');if(!r.valid){toast(lang==='bm'?'Gunakan format TKC-XXXX-XXXX-XXXX.':'Use TKC-XXXX-XXXX-XXXX format.');return;}localStorage.setItem('mykucing_license_v1',JSON.stringify({status:'local-format-accepted',key:r.key,activatedAt:today(),verification:'local-only'}));refreshLicense();toast(lang==='bm'?'Format kunci diterima pada peranti ini sahaja.':'Key format accepted on this device only.');});
on('#settingsBtn','click',()=>{const owner=$('#ownerInput'),settings=$('#settingsModal');if(owner)owner.value=localStorage.getItem(PREF.owner)||'';updateOwnerGreeting();if(settings){settings.classList.add('open');settings.setAttribute('aria-hidden','false');}refreshLicense();});
on('#settingsModal','click',e=>{if(e.target.id==='settingsModal'||e.target.closest('[data-close]')){const settings=$('#settingsModal');if(settings){settings.classList.remove('open');settings.setAttribute('aria-hidden','true');}}});
on('#ownerInput','input',setOwner);on('#ownerInput','change',setOwner);on('#saveOwnerBtn','click',()=>{setOwner();toast(lang==='bm'?'Nama berjaya disimpan.':'Name saved.');});
on('#langEN','click',()=>setLang('en'));on('#langBM','click',()=>setLang('bm'));
on('#scanExpenseBtn','click',async()=>{const r=await scanExpenseImagePlaceholder(null);toast(r.message);});
on('#scanProductBtn','click',async()=>{const r=await analyzeProductLabelPlaceholder(null);toast(r.message);});
on('#exportBtn','click',()=>exportBackup().catch(e=>toast(e.message)));
on('#importFile','change',e=>{const f=e.target.files&&e.target.files[0];if(f)importBackup(f).catch(err=>toast(err.message));e.target.value='';});
async function start(){setTheme(theme);setLang(lang);updateOwnerGreeting();db=await openDB();refreshLicense();await render();if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{});}
start().catch(err=>{console.error(err);toast('Storage is unavailable in this browser.');});
})();