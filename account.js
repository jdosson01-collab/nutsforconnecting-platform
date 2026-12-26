(()=> {
 const DB="nfc-local-demo",STORE="orders",DEMO_ID="anthony-demo",DEMO_EMAIL="anthony-demo@hover.local";
 const state=document.querySelector("#account-state"),workspace=document.querySelector("#account-workspace"),workspaceContent=document.querySelector("#account-workspace-content");
 const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const openDB=()=>new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE,{keyPath:"id"});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
 const get=id=>openDB().then(db=>new Promise((res,rej)=>{const r=db.transaction(STORE).objectStore(STORE).get(id);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const all=()=>openDB().then(db=>new Promise((res,rej)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error)}));
 const save=o=>openDB().then(db=>new Promise((res,rej)=>{const t=db.transaction(STORE,"readwrite");t.objectStore(STORE).put(o);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)}));
 const themes={letter:"Love letter",gallery:"Photo memories",minimal:"Quiet & minimal"};
 const packageNames={note:"A note from you",photos:"Photos & a note",voice:"Voice & memories",full:"The full memory"};
 const showPanel=name=>{document.querySelectorAll(".account-panel").forEach(p=>p.hidden=p.id!=="panel-"+name);document.querySelectorAll("[data-panel]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.panel===name)));if(state)state.textContent="Preview only: account services are not connected. Do not enter a real password or personal account details here."};
 document.querySelectorAll("[data-panel]").forEach(b=>b.addEventListener("click",()=>showPanel(b.dataset.panel)));
 document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPanel(b.dataset.go)));
 document.querySelectorAll("[data-demo-form]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();if(state)state.textContent="This is a screen preview. No account was created, no sign-in was attempted and no password was sent or changed."}));
 document.querySelectorAll("[data-demo-notice]").forEach(b=>b.addEventListener("click",()=>{if(state)state.textContent="Session management will be connected when the authentication service is implemented."}));
 async function createDemo(){
  let o=await get(DEMO_ID);
  if(!o)o={id:DEMO_ID,createdAt:new Date().toISOString(),status:"DEMONSTRATION — NOT A PAID ORDER",customer:{name:"HOVER demonstration",email:DEMO_EMAIL,phone:""},recipientName:"Anthony",productName:"If You Miss Me, Tap This — NFC sticker (demonstration)",sticker:"little-love",customWord:"",pack:"photos",template:"letter",message:"",media:{photo:[],audio:[],video:[]},totalBytes:0,isDemo:true};
  await save(o);showWorkspace("products",o.id);
 }
 function showWorkspace(view="overview",itemId=DEMO_ID){
  workspace.hidden=false;
  document.querySelector(".account-layout > .account-menu").hidden=true;
  document.querySelector(".account-layout > .account-content").hidden=true;
  workspace.dataset.itemId=itemId||"";
  document.querySelectorAll("[data-account-view]").forEach(b=>{b.setAttribute("aria-selected",String(b.dataset.accountView===view));b.onclick=()=>showWorkspace(b.dataset.accountView,itemId)});
  renderView(view,itemId).catch(e=>{console.error(e);workspaceContent.innerHTML='<p class="account-copy">This account demonstration could not be opened in this browser.</p>'});
 }
 async function renderView(view,itemId){
  if(view==="overview"){
   const orders=await all();
   workspaceContent.innerHTML='<h2>Your account.</h2><p class="account-copy">Manage your purchases, products and connected experiences from here.</p><div class="account-product-card"><div><h3>Your products</h3><p>'+orders.length+' local demonstration item(s) available in this browser.</p></div><button class="button button-dark" type="button" data-open-products>View products →</button></div>';
   workspaceContent.querySelector("[data-open-products]").onclick=()=>showWorkspace("products",itemId);return;
  }
  if(view==="products"){await renderProducts(itemId);return}
  const copy={orders:"Your order history will appear here once customer accounts and order services are connected.",profile:"Your contact details and delivery addresses will be managed here.",sharing:"Manage people who can contribute to or manage your connected products here." ,security:"Account security and password management will be connected to the authentication service."};
  workspaceContent.innerHTML='<h2>'+({orders:"Your orders.",profile:"Your profile.",sharing:"Sharing & permissions.",security:"Security."}[view])+'</h2><p class="account-copy">'+copy[view]+'</p><p class="account-demo-note">Account services are a prototype only. No live sign-in or customer records are connected.</p>';
 }
 async function renderProducts(itemId){
  const orders=(await all()).sort((a,b)=>(b.createdAt||"").localeCompare(a.createdAt||""));
  const selected=orders.find(o=>o.id===itemId)||orders.find(o=>o.id===DEMO_ID);
  workspaceContent.innerHTML='<h2>Your products.</h2><p class="account-copy">Products connected to your account will appear here. Select a product to manage its experience.</p>'+(orders.length?orders.map(o=>'<article class="account-product-card"><div><h3>'+safe(o.recipientName||"Your product")+'</h3><p>'+safe(o.productName||"HOVER product")+'</p><p>'+safe(packageNames[o.pack]||o.pack||"")+' · '+safe(themes[o.template]||"")+'</p><p>'+(o.isDemo?"Demonstration item · no payment or production":"Order "+safe((o.id||"").slice(0,8).toUpperCase()))+'</p></div><button class="button button-dark" type="button" data-edit-item="'+safe(o.id)+'">Manage product →</button></article>').join(""):'<p class="account-copy">No products are linked to this local demonstration account yet.</p>')+'<p class="account-demo-note">This is browser-local demonstration data, not a live customer account.</p>';
  workspaceContent.querySelectorAll("[data-edit-item]").forEach(b=>b.onclick=()=>showWorkspace("products",b.dataset.editItem));
  if(selected)await renderEditor(selected);
 }
 async function renderEditor(o){
  o.media=o.media||{photo:[],audio:[],video:[]};o.media.photo=o.media.photo||[];
  const photoCount=o.media.photo.length;
  const editor=document.createElement("section");editor.className="account-content";editor.innerHTML='<h2>Manage '+safe(o.recipientName||"your product")+'.</h2><p class="account-copy">Edit the message and photographs shown when the recipient opens the product. The recipient address remains unchanged when content is updated.</p><form class="account-editor" id="account-product-editor"><div><label for="experience-message">Your message</label><textarea id="experience-message">'+safe(o.message||"")+'</textarea></div><div><label for="experience-theme">Recipient page design</label><select id="experience-theme">'+Object.entries(themes).map(([k,v])=>'<option value="'+k+'" '+(o.template===k?"selected":"")+'>'+v+'</option>').join("")+'</select></div><div><label for="experience-photos">Photographs</label><input id="experience-photos" type="file" accept="image/*" multiple '+(photoCount>=5?"disabled":"")+'><p class="account-photo-list">'+photoCount+' of 5 photographs added. '+(photoCount<5?"You can add "+(5-photoCount)+" more.":"The photo allowance is full.")+'</p><p class="account-photo-list">'+(photoCount?o.media.photo.map(f=>safe(f.name)).join(" · "):"No photographs added yet.")+'</p></div><div class="account-actions"><button class="button button-dark" type="submit">Save changes</button><a class="button" href="recipient.html?gift='+encodeURIComponent(o.id)+'" target="_blank" rel="noopener">Preview recipient page ↗</a><button class="button" type="button" id="copy-recipient-link">Copy recipient link</button></div><p class="account-demo-note" id="editor-status" aria-live="polite">Demonstration only: changes are saved in this browser. This link is not yet hosted for other devices.</p></form>';
  workspaceContent.appendChild(editor);
  editor.querySelector("#copy-recipient-link").onclick=async()=>{const url=new URL("recipient.html?gift="+encodeURIComponent(o.id),location.href).href;const status=editor.querySelector("#editor-status");try{await navigator.clipboard.writeText(url);status.textContent="Recipient link copied: "+url}catch(e){status.textContent="Recipient link: "+url}};
  editor.querySelector("form").onsubmit=async e=>{e.preventDefault();const btn=e.currentTarget.querySelector('button[type="submit"]'),status=editor.querySelector("#editor-status"),files=[...editor.querySelector("#experience-photos").files];if(files.some(f=>!f.type.startsWith("image/"))){status.textContent="Please select image files only.";return}if(o.media.photo.length+files.length>5){status.textContent="This package includes up to five photographs.";return}btn.disabled=true;status.textContent="Saving changes on this device…";try{o.message=editor.querySelector("#experience-message").value;o.template=editor.querySelector("#experience-theme").value;files.forEach(f=>o.media.photo.push({name:f.name,type:f.type,size:f.size,blob:f}));o.totalBytes=Object.values(o.media).flat().reduce((n,f)=>n+(f.size||0),0);await save(o);status.textContent="Saved. The recipient preview now uses your updated content.";btn.disabled=false;await renderProducts(o.id)}catch(err){console.error(err);status.textContent="Couldn't save the changes in this browser.";btn.disabled=false}};
 }
 document.querySelector("#open-anthony-demo")?.addEventListener("click",()=>createDemo().catch(e=>{console.error(e);if(state)state.textContent="The demonstration item could not be created in this browser."}));
 const params=new URLSearchParams(location.search);if(params.get("item")){get(params.get("item")).then(o=>{if(o)showWorkspace("products",o.id)}).catch(console.error)}
})();