/* HOVER local basket prototype. Separate database from legacy test orders. No payment or server sync. */
(()=> {
 const DB="hover-basket-demo", STORE="lines";
 const open=()=>new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE,{keyPath:"id"});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
 const all=async()=>{const d=await open();return new Promise((res,rej)=>{const r=d.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error)})};
 const put=async x=>{const d=await open();return new Promise((res,rej)=>{const t=d.transaction(STORE,"readwrite");t.objectStore(STORE).put(x);t.oncomplete=res;t.onerror=()=>rej(t.error)})};
 const del=async id=>{const d=await open();return new Promise((res,rej)=>{const t=d.transaction(STORE,"readwrite");t.objectStore(STORE).delete(id);t.oncomplete=res;t.onerror=()=>rej(t.error)})};
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const navPreview=async()=>{
  const lines=await all();
  document.querySelectorAll(".nav-basket").forEach(link=>{
   let wrap=link.parentElement;
   if(!wrap.classList.contains("basket-nav-wrap")){wrap=document.createElement("span");wrap.className="basket-nav-wrap";link.parentNode.insertBefore(wrap,link);wrap.appendChild(link);}
   let panel=wrap.querySelector(".basket-nav-preview");
   if(!panel){panel=document.createElement("div");panel.className="basket-nav-preview";panel.setAttribute("aria-label","Basket preview");wrap.appendChild(panel);}
   if(!lines.length){panel.innerHTML='<p class="basket-preview-empty">Your basket is empty.</p><a href="index.html#shop-products">Explore the shop</a>';}
   else {const qty=lines.reduce((n,x)=>n+(x.quantity||1),0);panel.innerHTML='<p class="basket-preview-heading">'+qty+' '+(qty===1?'item':'items')+' in your basket</p>'+lines.slice(0,4).map(x=>'<div class="basket-preview-line"><span>'+esc(x.name)+'</span><small>'+((x.quantity||1)>1?'× '+(x.quantity||1)+' · ':'')+'Price pending</small></div>').join('')+(lines.length>4?'<small class="basket-preview-more">+ '+(lines.length-4)+' more</small>':'')+'<div class="basket-preview-total"><span>Basket total</span><b>Price pending</b></div><a class="basket-preview-link" href="basket.html">View basket →</a>';}
  });
 };
 const count=async()=>{const lines=await all(),n=lines.reduce((a,x)=>a+(x.quantity||1),0);document.querySelectorAll(".basket-count").forEach(e=>e.textContent=n);await navPreview();};
 const render=async()=>{const root=document.querySelector("#basket-lines");if(!root){count();return}const lines=await all();count();const total=lines.reduce((a,x)=>a+(x.quantity||1),0);document.querySelector("#basket-item-count").textContent=total+" "+(total===1?"item":"items");
 if(!lines.length){root.innerHTML='<section class="basket-empty"><div class="basket-mark"><span></span><span></span></div><h2>Your basket is empty.</h2><p>Browse the shop to add products to your basket.</p><a class="shop-primary" href="index.html#shop-products">Explore the shop ↗</a></section>';document.querySelector("#basket-summary").innerHTML='<p>Your basket is empty.</p>';return}
 root.innerHTML=lines.map(x=>'<article class="basket-line"><div class="basket-line-art"><span class="brand-mark"><i></i><i></i></span></div><div class="basket-line-info"><p class="eyebrow">'+esc(x.kind||"PRODUCT")+'</p><h2>'+esc(x.name)+'</h2><p>'+esc((x.details||[]).join(" · "))+'</p><small>Price to be confirmed</small><div class="basket-line-actions"><label>Qty <input type="number" min="1" max="99" value="'+(x.quantity||1)+'" data-qty="'+esc(x.id)+'"></label><button type="button" data-remove="'+esc(x.id)+'">Remove</button>'+'</div></div><strong class="basket-line-price">Price pending</strong></article>').join("");
 document.querySelector("#basket-summary").innerHTML='<h2>Order summary</h2><p>'+total+' '+(total===1?"item":"items")+'</p><a class="shop-primary" href="delivery-details.html">Checkout</a>';
 root.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",async()=>{await del(b.dataset.remove);render()}));
 root.querySelectorAll("[data-qty]").forEach(i=>{const saveQty=async()=>{const x=(await all()).find(x=>x.id===i.dataset.qty);if(x){x.quantity=Math.max(1,Math.min(99,Number(i.value)||1));await put(x);render()}};i.addEventListener("change",saveQty)});
 };
 document.addEventListener("click",async e=>{const b=e.target.closest("#buy-standard-sticker");if(!b)return;
 const chip=document.querySelector(".chip[aria-pressed='true']");
 const line={id:"standard-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),kind:"STANDARD PRODUCT",name:"Sticker",quantity:1,createdAt:new Date().toISOString(),details:[chip?.textContent.trim()||"Standard design"],configuration:{purchaseType:"standard",theme:chip?.dataset.theme||"miss",themeLine:chip?.dataset.line||""}};
 b.disabled=true;b.textContent="Adding…";try{await put(line);location.href="basket.html"}catch(err){console.error(err);b.disabled=false;b.textContent="Buy";alert("Could not add this product to the prototype basket in this browser.")}});
 document.addEventListener("click",async e=>{const b=e.target.closest("#add-config-to-basket");if(!b)return;
 const selected=(s,a)=>document.querySelector(s+".selected")?.getAttribute(a)||"";
 const label=(s)=>document.querySelector(s+".selected")?.innerText.trim().replace(/\s+/g," ")||"";
 const files=[...document.querySelectorAll("[data-media] input[type=file]")].flatMap(i=>[...i.files].map(f=>({name:f.name,type:f.type,size:f.size,blob:f})));
 const id="cfg-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);
 const line={id,kind:"CUSTOMISED PRODUCT",name:"Custom sticker",quantity:1,createdAt:new Date().toISOString(),details:[label("[data-sticker]"),label("[data-package]"),label("[data-template]")].filter(Boolean),configuration:{sticker:selected("[data-sticker]","data-sticker"),package:selected("[data-package]","data-package"),template:selected("[data-template]","data-template"),message:document.querySelector("#gift-message")?.value||"",customWord:document.querySelector("#sticker-custom-word")?.value||"",files}};
 b.disabled=true;b.textContent="Adding…";try{await put(line);location.href="basket.html"}catch(err){console.error(err);b.disabled=false;b.textContent="Add to basket";alert("Could not save this configuration in this browser.")}});
 document.addEventListener("DOMContentLoaded",render);if(document.readyState!=="loading")render();
 window.HoverBasket={add:async line=>{line.id=line.id||"item-"+Date.now();line.quantity=line.quantity||1;await put(line);await render()},getItems:all,refresh:render};
})();