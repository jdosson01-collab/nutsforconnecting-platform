const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();


// Touch It catalogue: local search, category filters and concept previews.
const productCards = [...document.querySelectorAll(".product-card")];
const filterButtons = [...document.querySelectorAll(".catalog-filter")];
const productSearch = document.querySelector("#product-search");
const emptyMessage = document.querySelector("#catalog-empty");
let activeProductFilter = "all";
function filterTouchProducts() {
  const term = (productSearch?.value || "").trim().toLowerCase();
  let visible = 0;
  productCards.forEach((card) => {
    const categoryMatch = activeProductFilter === "all" || card.dataset.category === activeProductFilter;
    const searchMatch = !term || (card.dataset.name + " " + card.innerText).toLowerCase().includes(term);
    const show = categoryMatch && searchMatch;
    card.hidden = !show;
    if (show) visible += 1;
  });
  if (emptyMessage) emptyMessage.hidden = visible !== 0;
}
filterButtons.forEach((button) => button.addEventListener("click", () => {
  activeProductFilter = button.dataset.filter;
  filterButtons.forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  filterTouchProducts();
}));
if (productSearch) productSearch.addEventListener("input", filterTouchProducts);
const conceptModal = document.querySelector("#concept-modal");
const conceptTitle = document.querySelector("#concept-modal-title");
function closeConceptModal() { if (conceptModal) conceptModal.hidden = true; }
document.querySelectorAll(".concept-link").forEach((button) => button.addEventListener("click", () => {
  if (conceptTitle) conceptTitle.textContent = button.dataset.concept || "Product idea";
  if (conceptModal) conceptModal.hidden = false;
}));
document.querySelector(".concept-modal-close")?.addEventListener("click", closeConceptModal);
conceptModal?.addEventListener("click", (event) => { if (event.target === conceptModal) closeConceptModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeConceptModal(); });


/* Sticker configurator: browser-only prototype interactions; no file upload or persistence. */
(() => {
 const root=document.querySelector(".sticker-builder-page"); if(!root)return;
 const stickerNames={"little-love":"A little love","you-and-me":"You + me","tap-here":"Tap here","soft-note":"A little piece","minimal":"Minimal","personal":"Personalised"};
 const packageNames={note:"A note from you",photos:"Photos & a note",voice:"Voice & memories",full:"The full memory"};
 const templateNames={letter:"Love letter",gallery:"Photo memories",minimal:"Quiet & minimal"};
 let sticker="little-love",pack="note",template="letter",files={photo:[],audio:[],video:[]},urls=[];
 const q=s=>document.querySelector(s);
 function setSelected(selector,attr,value){document.querySelectorAll(selector).forEach(el=>{const yes=el.getAttribute(attr)===value;el.classList.toggle("selected",yes);el.setAttribute("aria-pressed",String(yes));});}
 function stickerMarkup(){const custom=q("#sticker-custom-word")?.value.trim();let b=q("#final-sticker");let r=q("#rail-sticker");[b,r].forEach(el=>{if(!el)return;el.className="sticker-art sticker-"+(sticker==="little-love"?"love":sticker==="you-and-me"?"us":sticker==="tap-here"?"tap":sticker==="soft-note"?"note":sticker==="minimal"?"minimal":"personal");let label=sticker==="little-love"?'<small>IF YOU</small><b>MISS<br>ME</b><i>♡</i>':sticker==="you-and-me"?'<i>♡</i><b>YOU<br>+ ME</b><small>ALWAYS</small>':sticker==="tap-here"?'<b>YOUR<br>PERSON</b><i>↗</i><small>TAP HERE</small>':sticker==="soft-note"?'<i>♡</i><b>a little<br>piece of me</b><small>FOR YOU</small>':sticker==="minimal"?'<b>♡</b><small>JUST TAP</small>':'<small>MADE FOR</small><b>'+((custom||"YOUR PERSON").replace(/[<>]/g,""))+'</b><i>♡</i>';el.innerHTML=label;});q("#final-sticker-name").textContent=stickerNames[sticker];q("#summary-sticker").textContent="Sticker: "+stickerNames[sticker];}
 document.querySelectorAll("[data-sticker]").forEach(btn=>btn.addEventListener("click",()=>{sticker=btn.dataset.sticker;setSelected("[data-sticker]","data-sticker",sticker);q("#custom-word-wrap").hidden=sticker!=="personal";stickerMarkup();}));
 q("#sticker-custom-word")?.addEventListener("input",stickerMarkup);
 function applyPackage(){const allowed={note:[],photos:["photo"],voice:["photo","audio"],full:["photo","audio","video"]}[pack];document.querySelectorAll("[data-media]").forEach(field=>{const active=allowed.includes(field.dataset.media);field.classList.toggle("is-locked",!active);const input=field.querySelector("input");input.disabled=!active;if(!active){input.value="";files[field.dataset.media]=[];}});refreshFiles();q("#summary-package").textContent="Content: "+packageNames[pack];q("#rail-content-label").textContent=packageNames[pack];}
 document.querySelectorAll("[data-package]").forEach(btn=>btn.addEventListener("click",()=>{pack=btn.dataset.package;setSelected("[data-package]","data-package",pack);applyPackage();}));
 document.querySelectorAll("[data-template]").forEach(btn=>btn.addEventListener("click",()=>{template=btn.dataset.template;setSelected("[data-template]","data-template",template);q("#summary-template").textContent="Page style: "+templateNames[template];q("#rail-template-label").textContent=templateNames[template].toUpperCase();q("#final-phone-screen").className="final-phone-screen template-"+template;}));
 q("#gift-message")?.addEventListener("input",e=>{q("#message-count").textContent=e.target.value.length;const val=e.target.value.trim();q("#preview-message").textContent=val||"Wish I was there. ♡";q("#rail-message").textContent=val||"Wish I was there. ♡";});
 function fmt(n){return n<1024*1024?(n/1024).toFixed(0)+" KB":(n/1024/1024).toFixed(2)+" MB";}
 function refreshFiles(){let total=0;Object.values(files).flat().forEach(f=>total+=f.size);q("#total-size").textContent=fmt(total);q("#storage-fill").style.width=Math.min(100,total/(100*1024*1024)*100)+"%";q("#photo-result").textContent=files.photo.length?files.photo.length+" photo(s) · "+fmt(files.photo.reduce((a,f)=>a+f.size,0)):"No photos selected";q("#audio-result").textContent=files.audio[0]?files.audio[0].name+" · "+fmt(files.audio[0].size):"No audio selected";q("#video-result").textContent=files.video[0]?files.video[0].name+" · "+fmt(files.video[0].size):"No video selected";let labels=[];if(files.photo.length)labels.push(files.photo.length+" photo(s)");if(files.audio.length)labels.push("voice note");if(files.video.length)labels.push("video");q("#preview-media").textContent=labels.length?labels.join(" · "):"Your memories will appear here";const photo=files.photo[0];const target=q("#preview-photo");urls.forEach(URL.revokeObjectURL);urls=[];target.innerHTML=photo?'<img alt="Selected photo preview" src="'+(urls.push(URL.createObjectURL(photo)),urls[urls.length-1])+'">':'<span>♡</span>';}
 [["photo-upload","photo"],["audio-upload","audio"],["video-upload","video"]].forEach(([id,type])=>q("#"+id)?.addEventListener("change",e=>{files[type]=[...e.target.files];refreshFiles();}));
 stickerMarkup();applyPackage();q("#summary-template").textContent="Page style: "+templateNames[template];
})();
