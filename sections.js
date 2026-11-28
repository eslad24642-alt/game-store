(async function(){
const box=document.getElementById("sections");if(!box)return;
const fav=JSON.parse(localStorage.getItem("fav")||"[]");document.getElementById("favCount").textContent=fav.length;
// 4 sections. Names come from the "sections" table (dashboard). Temp names are used until it exists.
const TEMP=["القسم الأول","القسم الثاني","القسم الثالث","القسم الرابع"];
let secs=[];const r=await sb.from("sections").select("*").eq("active",true).order("position").limit(4);
if(!r.error&&r.data&&r.data.length)secs=r.data;else secs=TEMP.map((t,i)=>({id:"t"+i,title:t}));
const pr=await sb.from("products").select("*").order("created_at");if(pr.error)return;
const all=pr.data,real=all.some(p=>p.section_id);
const money=n=>Number(n).toLocaleString("en-US")+" جنيه";
const card=p=>`<div class="card prod ${p.in_stock?"":"oos"}"><a class="ph" href="product.html?id=${p.id}">${p.image_url?`<img src="${esc(p.image_url)}" alt="">`:esc(p.name.slice(0,2).toUpperCase())}</a><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><p class="price">${money(p.price)}</p>${p.in_stock?`<button class="btn sm" data-add="${p.id}">أضف للسلة</button>`:`<p class="muted">غير متاح</p>`}</div>`;
const per=Math.ceil(all.length/secs.length)||1;
box.innerHTML=secs.map((s,i)=>{const L=real?all.filter(p=>p.section_id===s.id):all.slice(i*per,(i+1)*per);
return L.length?`<section class="wrap sec"><h2>${esc(s.title)}</h2><div class="srow">${L.map(card).join("")}</div></section>`:""}).join("");
const T=document.createElement("div");T.className="tiles";const IC=["🔥","🎮","🏎️","⭐"];
T.innerHTML=secs.map((s,i)=>{const L=real?all.filter(p=>p.section_id===s.id):all.slice(i*per,(i+1)*per);const im=L[0]&&L[0].image_url;return `<a class="tile" href="section.html?i=${i}"${im?` style="--bg:url('${esc(im)}')"`:""}><i>${IC[i%4]}</i><b>${esc(s.title)}</b></a>`}).join("");
box.parentNode.insertBefore(T,box);
box.querySelectorAll(".sec").forEach((e,i)=>e.id="sec"+i);
box.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const id=b.dataset.add,it=cart.find(i=>i.id===id);it?it.qty++:cart.push({id,qty:1});saveCart();toast("اتضاف للسلة")});
})();
