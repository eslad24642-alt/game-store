const S=window.STORE,sb=supabase.createClient(S.supabaseUrl,S.supabaseKey),$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>Number(n).toLocaleString("en-US")+" جنيه";
let fav=JSON.parse(localStorage.getItem("fav")||"[]"),cart=JSON.parse(localStorage.getItem("cart")||"[]"),all=[];
document.querySelectorAll(".sn").forEach(e=>e.textContent=S.name);
const cc=()=>$("cartCount").textContent=cart.reduce((a,i)=>a+i.qty,0);
function render(){const L=all.filter(p=>fav.includes(p.id));
$("grid").innerHTML=L.length?L.map(p=>`<div class="card prod"><a class="ph" href="product.html?id=${p.id}">${p.image_url?`<img src="${esc(p.image_url)}" alt="">`:esc(p.name.slice(0,2).toUpperCase())}</a><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><p class="price">${money(p.price)}</p>${p.in_stock?`<button class="btn sm" data-add="${p.id}">أضف للسلة</button> `:""}<button class="btn sm ghost" data-un="${p.id}">إزالة من المفضلة</button></div>`).join(""):'<p class="muted">مفيش ألعاب في المفضلة لسه. افتح أي لعبة واضغط على القلب ♥</p>';
$("grid").querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const it=cart.find(i=>i.id===b.dataset.add);it?it.qty++:cart.push({id:b.dataset.add,qty:1});localStorage.setItem("cart",JSON.stringify(cart));cc()});
$("grid").querySelectorAll("[data-un]").forEach(b=>b.onclick=()=>{fav=fav.filter(x=>x!==b.dataset.un);localStorage.setItem("fav",JSON.stringify(fav));render()})}
cc();sb.from("products").select("*").then(r=>{all=r.data||[];render()});
