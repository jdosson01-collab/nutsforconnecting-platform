/* Shared mobile navigation for every page using the HOVER site header. */
(()=>{const button=document.querySelector(".menu-toggle"),nav=document.querySelector(".site-nav");if(!button||!nav)return;const close=()=>{nav.classList.remove("open");button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Open navigation");};button.addEventListener("click",()=>{const open=button.getAttribute("aria-expanded")!=="true";nav.classList.toggle("open",open);button.setAttribute("aria-expanded",String(open));button.setAttribute("aria-label",open?"Close navigation":"Open navigation");});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",close));document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});})();
/* Sticker configurator: local-only prototype interactions. */
(() => {
 const root=document.querySelector(".sticker-builder-page"); if(!root)return;
 const stickerNames={"little-love":"A little love","you-and-me":"You + me","tap-here":"Tap here","soft-note":"A little piece","minimal":"Minimal","personal":"Personalised"};
 const packageNames={note:"A note from you",photos:"Photos & a note",voice:"Voice & memories",full:"The full memory"};
 const templateNames={letter:"Love letter",gallery:"Photo memories",minimal:"Quiet & minimal"};
 let sticker="little-love",pack="note",template="letter",files={photo:[],audio:[],video:[]},urls=[];
 const q=s=>document.querySelector(s);
 const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function setSelected(selector,attr,value){document.querySelectorAll(selector).forEach(el=>{const yes=el.getAttribute(attr)===value;el.classList.toggle("selected",yes);el.setAttribute("aria-pressed",String(yes));});}
 function stickerMarkup(){
  const custom=q("#sticker-custom-word")?.value.trim();
  [q("#final-sticker"),q("#rail-sticker")].forEach(el=>{if(!el)return;el.className="sticker-art sticker-"+(sticker==="little-love"?"love":sticker==="you-and-me"?"us":sticker==="tap-here"?"tap":sticker==="soft-note"?"note":sticker==="minimal"?"minimal":"personal");
   const label=sticker==="little-love"?"<small>IF YOU</small><b>MISS<br>ME</b><i>♡</i>":sticker==="you-and-me"?"<i>♡</i><b>YOU<br>+ ME</b><small>ALWAYS</small>":sticker==="tap-here"?"<b>YOUR<br>PERSON</b><i>↗</i><small>TAP HERE</small>":sticker==="soft-note"?"<i>♡</i><b>a little<br>piece of me</b><small>FOR YOU</small>":sticker==="minimal"?"<b>♡</b><small>JUST TAP</small>":"<small>MADE FOR</small><b>"+escapeHTML(custom||"YOUR PERSON")+"</b><i>♡</i>";
   el.innerHTML=label;
  });
  if(q("#final-sticker-name"))q("#final-sticker-name").textContent=stickerNames[sticker];q("#summary-sticker").textContent="Sticker: "+stickerNames[sticker];
 }
 document.querySelectorAll("[data-sticker]").forEach(btn=>btn.addEventListener("click",()=>{sticker=btn.dataset.sticker;setSelected("[data-sticker]","data-sticker",sticker);q("#custom-word-wrap").hidden=sticker!=="personal";stickerMarkup();}));
 q("#sticker-custom-word")?.addEventListener("input",stickerMarkup);
 function applyPackage(){
  const allowed={note:[],photos:["photo"],voice:["photo","audio"],full:["photo","audio","video"]}[pack];
  document.querySelectorAll("[data-media]").forEach(field=>{const active=allowed.includes(field.dataset.media);field.classList.toggle("is-locked",!active);const input=field.querySelector("input");input.disabled=!active;if(!active){input.value="";files[field.dataset.media]=[];}});
  refreshFiles();q("#summary-package").textContent="Content: "+packageNames[pack];q("#rail-content-label").textContent=packageNames[pack];renderRecipientExtras();
 }
 document.querySelectorAll("[data-package]").forEach(btn=>btn.addEventListener("click",()=>{pack=btn.dataset.package;setSelected("[data-package]","data-package",pack);applyPackage();}));
 function applyTemplate(){
  q("#final-phone-screen").className="recipient-page template-"+template;
  q("#summary-template").textContent="Page style: "+templateNames[template];q("#rail-template-label").textContent=templateNames[template].toUpperCase();q("#recipient-template-name").textContent=templateNames[template];
  const settings={letter:["A LITTLE SOMETHING FOR YOU","A little piece of me.","For the moments when you wish I was a little closer."],gallery:["SOME OF OUR FAVOURITE MOMENTS","Our little story.","A collection of moments I want you to keep."],minimal:["JUST FOR YOU","A little reminder.","Something small, just to bring me close."]}[template];
  q("#recipient-kicker").textContent=settings[0];q("#recipient-heading").textContent=settings[1];q("#recipient-intro").textContent=settings[2];
 }
 document.querySelectorAll("[data-template]").forEach(btn=>btn.addEventListener("click",()=>{template=btn.dataset.template;setSelected("[data-template]","data-template",template);applyTemplate();}));
 q("#gift-message")?.addEventListener("input",e=>{q("#message-count").textContent=e.target.value.length;q("#preview-message").textContent=e.target.value.trim()||"Wish I was there. ♡";q("#rail-message").textContent=e.target.value.trim()||"Wish I was there. ♡";});
 function fmt(n){return n<1024*1024?(n/1024).toFixed(0)+" KB":(n/1024/1024).toFixed(2)+" MB";}
 function clearUrls(){urls.forEach(URL.revokeObjectURL);urls=[];}
 function makeUrl(file){const u=URL.createObjectURL(file);urls.push(u);return u;}
 function renderPhotoPreviews(){
  const wrap=q("#photo-selection-preview");if(!wrap)return;
  wrap.innerHTML=files.photo.length?files.photo.map((f,i)=>'<div class="selected-photo-thumb"><img src="'+makeUrl(f)+'" alt="Selected photo '+(i+1)+'"><button type="button" data-remove-photo="'+i+'" aria-label="Remove photo '+(i+1)+'">×</button><small>'+escapeHTML(f.name)+'</small></div>').join(""):'<span class="photo-preview-empty">Your selected photos will appear here.</span>';
  wrap.querySelectorAll("[data-remove-photo]").forEach(btn=>btn.addEventListener("click",()=>{files.photo.splice(Number(btn.dataset.removePhoto),1);const dt=new DataTransfer();files.photo.forEach(f=>dt.items.add(f));q("#photo-upload").files=dt.files;refreshFiles();}));
 }
 function renderRecipientGallery(){
  const gallery=q("#recipient-gallery-grid"),hero=q("#preview-photo");if(!gallery||!hero)return;
  hero.innerHTML=files.photo[0]?'<img src="'+makeUrl(files.photo[0])+'" alt="Selected memory">':'<span>♡</span>';
  gallery.innerHTML=files.photo.length?files.photo.map((f,i)=>'<figure><img src="'+makeUrl(f)+'" alt="Memory '+(i+1)+'"><figcaption>Memory '+(i+1)+'</figcaption></figure>').join(""):'<span class="gallery-placeholder">Your selected photos will appear here.</span>';
  q("#gallery-link-caption").textContent=files.photo.length?files.photo.length+" photo memories · tap to open":"A place for your photos";
  q("#open-preview-gallery").querySelector("b").textContent=template==="gallery"?"View the full gallery":"Our little moments";
 }
 function renderRecipientExtras(){
  const el=q("#preview-extra-content");if(!el)return;const bits=[];
  if(["voice","full"].includes(pack))bits.push('<div class="recipient-audio-card"><span>♫</span><div><b>A voice note for you</b><small>Press play to hear a message</small></div><button type="button" disabled>▶</button></div>');
  if(pack==="full")bits.push('<div class="recipient-video-card"><span>▶</span><div><b>A little video</b><small>Your video memory will play here</small></div></div>');
  el.innerHTML=bits.join("");
 }
 function refreshFiles(){
  let total=0;Object.values(files).flat().forEach(f=>total+=f.size);
  q("#total-size").textContent=total?(total/1024/1024).toFixed(2)+" MB":"0 MB";q("#storage-fill").style.width=Math.min(100,total/(100*1024*1024)*100)+"%";
  q("#photo-result").textContent=files.photo.length?files.photo.length+" photo(s) · "+fmt(files.photo.reduce((a,f)=>a+f.size,0)):"No photos selected";
  q("#audio-result").textContent=files.audio[0]?files.audio[0].name+" · "+fmt(files.audio[0].size):"No audio selected";
  q("#video-result").textContent=files.video[0]?files.video[0].name+" · "+fmt(files.video[0].size):"No video selected";
  renderPhotoPreviews();renderRecipientGallery();renderRecipientExtras();
 }
 document.querySelectorAll("[data-media]").forEach(field=>field.querySelector("input")?.addEventListener("change",e=>{files[field.dataset.media]=[...e.target.files];refreshFiles();}));
 q("#open-preview-gallery")?.addEventListener("click",()=>{q("#recipient-gallery-overlay").hidden=false;});
 q("#close-preview-gallery")?.addEventListener("click",()=>{q("#recipient-gallery-overlay").hidden=true;});
 stickerMarkup();applyPackage();applyTemplate();
 window.addEventListener("beforeunload",clearUrls);
})();


/* HOVER shop catalogue interactions. */
(()=>{const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();const grid=document.querySelector("#shop-product-grid");if(!grid)return;let filter="all";const search=document.querySelector("#shop-search"),buttons=[...document.querySelectorAll(".shop-filter")],cards=[...grid.querySelectorAll(".shop-product-card")],empty=document.querySelector("#shop-no-results");const apply=()=>{const q=(search?.value||"").trim().toLowerCase();let shown=0;cards.forEach(card=>{const match=(filter==="all"||card.dataset.category===filter)&&(!q||(card.dataset.search+" "+card.textContent).toLowerCase().includes(q));card.hidden=!match;if(match)shown++;});if(empty)empty.hidden=shown!==0;};buttons.forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;buttons.forEach(x=>{const active=x===b;x.classList.toggle("is-active",active);x.setAttribute("aria-pressed",String(active));});apply();}));search?.addEventListener("input",apply);})();