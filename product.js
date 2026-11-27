const S = window.STORE;
const sb = supabase.createClient(S.supabaseUrl, S.supabaseKey);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => Number(n).toLocaleString("en-US") + " جنيه";
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
document.querySelectorAll(".sn").forEach(e => e.textContent = S.name);
function saveCart() { localStorage.setItem("cart", JSON.stringify(cart)); $("cartCount").textContent = cart.reduce((a, i) => a + i.qty, 0); }
function toast(t) { const e = $("toast"); e.textContent = t; e.hidden = false; setTimeout(() => e.hidden = true, 2200); }
async function load() {
  const id = new URLSearchParams(location.search).get("id");
  if (!id) { $("pbox").innerHTML = '<p class="muted">المنتج مش موجود.</p>'; return; }
  const { data: p, error } = await sb.from("products").select("*").eq("id", id).maybeSingle();
  if (error || !p) { $("pbox").innerHTML = '<p class="muted">المنتج مش موجود.</p>'; return; }
  document.title = p.name + " | " + S.name;
  $("pbox").innerHTML = `<div class="pg"><div class="pimg">${p.image_url ? `<img src="${esc(p.image_url)}" alt="">` : esc(p.name.slice(0, 2).toUpperCase())}</div>
  <div><div class="ptop"><h1>${esc(p.name)}</h1><button class="heart" id="heart" aria-label="مفضلة">♡</button></div>${p.category ? `<span class="pcat">${esc(p.category)}</span>` : ""}<p class="pprice">${money(p.price)}</p>
  ${p.description ? `<p class="pdesc">${esc(p.description)}</p>` : ""}
  ${p.in_stock ? `<button class="btn" id="add">أضف للسلة</button> <a class="btn ghost" href="cart.html">اتمم الطلب من السلة</a>` : `<p class="muted">غير متاح حاليا</p>`}</div></div>`;
  if ($("add")) $("add").onclick = () => { const it = cart.find(i => i.id === p.id); it ? it.qty++ : cart.push({ id: p.id, qty: 1 }); saveCart(); toast("اتضاف للسلة"); };
}
let fav = JSON.parse(localStorage.getItem("fav") || "[]");
function favUI(id) { $("favCount").textContent = fav.length; const h = $("heart"); if (h) { const on = fav.includes(id); h.classList.toggle("on", on); h.textContent = on ? "♥" : "♡"; } }
saveCart(); load().then(() => { const id = new URLSearchParams(location.search).get("id"); favUI(id); if ($("heart")) $("heart").onclick = () => { fav = fav.includes(id) ? fav.filter(x => x !== id) : [...fav, id]; localStorage.setItem("fav", JSON.stringify(fav)); favUI(id); toast(fav.includes(id) ? "اتضاف للمفضلة" : "اتشال من المفضلة"); }; });
