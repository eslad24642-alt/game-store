const S = window.STORE;
const sb = supabase.createClient(S.supabaseUrl, S.supabaseKey);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => Number(n).toLocaleString("en-US") + " جنيه";
let cart = JSON.parse(localStorage.getItem("cart") || "[]"), products = [], user = null;
document.querySelectorAll(".sn").forEach(e => e.textContent = S.name);
function saveCart() { localStorage.setItem("cart", JSON.stringify(cart)); }
function lines() { return cart.map(i => { const p = products.find(x => x.id === i.id); return p ? { p, qty: i.qty } : null; }).filter(Boolean); }
function render() {
  const L = lines(), total = L.reduce((a, l) => a + l.p.price * l.qty, 0), n = L.reduce((a, l) => a + l.qty, 0);
  $("ccount").textContent = n ? n + " منتج" : "";
  if (!L.length) { $("clist").innerHTML = '<p class="muted">السلة فاضية.</p>'; $("cside").hidden = true; $("clear").hidden = true; $("toPay").hidden = true; return; }
  $("clist").innerHTML = L.map(l => `<div class="citem"><div class="cimg">${l.p.image_url ? `<img src="${esc(l.p.image_url)}" alt="">` : esc(l.p.name.slice(0, 2).toUpperCase())}</div><div class="cinfo"><b>${esc(l.p.name)}</b>${l.qty > 1 ? `<span class="muted">الكمية: ${l.qty}</span>` : ""}<div class="tools2"><a data-rm="${l.p.id}">إزالة</a></div></div><div class="cprice">${money(l.p.price * l.qty)}</div></div>`).join("");
  $("ctotal").textContent = money(total); $("cside").hidden = false; $("clear").hidden = false; $("toPay").hidden = false;
  $("clist").querySelectorAll("[data-rm]").forEach(a => a.onclick = () => { cart = cart.filter(i => i.id !== a.dataset.rm); saveCart(); render(); });
}
$("clear").onclick = () => { cart = []; saveCart(); render(); };
$("toPay").onclick = () => { $("cn").focus(); $("cside").scrollIntoView({ behavior: "smooth" }); };
$("send").onclick = async () => {
  const L = lines(), total = L.reduce((a, l) => a + l.p.price * l.qty, 0);
  const name = $("cn").value.trim(), phone = $("cp").value.trim();
  if (!L.length) return;
  if (!name || phone.length < 8) { $("cerr").textContent = "اكتب الاسم ورقم صحيح."; return; }
  $("send").disabled = true;
  const items = L.map(l => ({ id: l.p.id, name: l.p.name, price: l.p.price, qty: l.qty }));
  const { error } = await sb.from("orders").insert({ customer_name: name, phone, items, total, user_id: user?.id ?? null });
  if (error) { $("cerr").textContent = "حصلت مشكلة، حاول تاني."; $("send").disabled = false; return; }
  const msg = `طلب جديد\nالاسم: ${name}\nالموبايل: ${phone}\n` + items.map(i => `- ${i.name} × ${i.qty}`).join("\n") + `\nالإجمالي: ${total} جنيه`;
  cart = []; saveCart();
  if (S.whatsapp) location.href = "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg);
  else { $("cside").hidden = true; $("clist").innerHTML = "<h3>تم تسجيل طلبك ✅</h3><p>هنتواصل معاك قريبا.</p>"; $("clear").hidden = true; $("toPay").hidden = true; $("ccount").textContent = ""; }
};
async function load() {
  const { data: s } = await sb.auth.getSession(); user = s.session?.user ?? null;
  if (user?.user_metadata?.name) $("cn").value = user.user_metadata.name;
  const { data, error } = await sb.from("products").select("*");
  if (error) { $("clist").innerHTML = '<p class="muted">تعذر تحميل السلة.</p>'; return; }
  products = data; render();
}
load();
