const S=window.STORE,sb=supabase.createClient(S.supabaseUrl,S.supabaseKey),$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>Number(n).toLocaleString("en-US")+" جنيه";
let cart=JSON.parse(localStorage.getItem("cart")||"[]");
document.querySelectorAll(".sn").forEach(e=>e.textContent=S.name);
const cc=()=>$("cartCount").textContent=cart.reduce((a,i)=>a+i.qty,0);cc();
(async()=>{
const i=+new URLSearchParams(location.search).get("i")||0;
const TEMP=["القسم الأول","القسم الثاني","القسم الثالث","القسم الرابع"];
let secs=[];const r=await sb.from("sections").select("*").eq("active",true).order("position").limit(4);
if(!r.error&&r.data&&r.data.length)secs=r.data;else secs=TEMP.map((t,k)=>({id:"t"+k,title:t}));
const pr=await sb.from("products").select("*").order("created_at");if(pr.error){$("grid").innerHTML='<p class="muted">تعذر التحميل.</p>';return}
const all=pr.data,real=all.some(p=>p.section_id),s=secs[i]||secs[0],per=Math.ceil(all.length/secs.length)||1;
const L=real?all.filter(p=>p.section_id===s.id):all.slice(i*per,(i+1)*per);
$("st").textContent=s.title;document.title=s.title;
$("grid").innerHTML=L.length?L.map(p=>`<div class="card prod ${p.in_stock?"":"oos"}"><a class="ph" href="product.html?id=${p.id}">${p.image_url?`<img src="${esc(p.image_url)}" alt="">`:esc(p.name.slice(0,2).toUpperCase())}</a><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><p class="price">${money(p.price)}</p>${p.in_stock?`<button class="btn sm" data-add="${p.id}">أضف للسلة</button>`:'<p class="muted">غير متاح</p>'}</div>`).join(""):'<p class="muted">مفيش ألعاب في القسم ده لسه.</p>';
$("grid").querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const it=cart.find(x=>x.id===b.dataset.add);it?it.qty++:cart.push({id:b.dataset.add,qty:1});localStorage.setItem("cart",JSON.stringify(cart));cc()});
})();
