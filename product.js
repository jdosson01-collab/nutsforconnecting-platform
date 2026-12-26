/* Theme choice on the product page, carried into the configurator. */
(() => {
 const chips=[...document.querySelectorAll(".chip")],demo=document.querySelector("#demo");
 let line=chips[0]?.dataset.line;
 chips.forEach(chip=>chip.addEventListener("click",()=>{
  chips.forEach(c=>c.setAttribute("aria-pressed",String(c===chip)));
  line=chip.dataset.line;
  document.querySelector("#go").href="sticker-config.html?theme="+chip.dataset.theme;
 }));
 document.querySelector("#see")?.addEventListener("click",()=>{document.querySelector("#demo-line").textContent=line;demo.showModal();});
 document.querySelector("#close")?.addEventListener("click",()=>demo.close());
 const theme=new URLSearchParams(location.search).get("theme"),message=document.querySelector("#gift-message");
 const lines={miss:"Wish I was there.",birthday:"Happy birthday, you.",love:"Still my favourite person.",thinking:"Just so you know, I’m here."};
 if(message&&Object.hasOwn(lines,theme)){message.placeholder=lines[theme];["#preview-message","#rail-message"].forEach(s=>{const el=document.querySelector(s);if(el)el.textContent=lines[theme];});}
})();
