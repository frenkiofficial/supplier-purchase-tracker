// Built by @frenkiofficial — https://github.com/frenkiofficial
const S_state = { orders: JSON.parse(JSON.stringify(SUPPLIER_DATA.orders)), filter: "All", query: "", selectedId: "PO-3101", sampleAdded: false, note: "" };
const S_money = n => "$" + n.toFixed(2);
const S_total = o => o.qty * o.unit;
const S_next = { "Draft": "Ordered", "Ordered": "In transit", "In transit": "Received" };
const S_overdue = o => !o.paid && o.status === "Received" && o.dueInDays < 0;
function S_visible() {
  return S_state.orders.filter(o => {
    const f = S_state.filter;
    const ok = f === "All" || (f === "Unpaid" ? !o.paid && o.status !== "Draft" : f === "Overdue" ? S_overdue(o) : o.status === f);
    return ok && (o.id + " " + o.supplier + " " + o.item).toLowerCase().includes(S_state.query.toLowerCase());
  });
}
function S_render() {
  const all = S_state.orders;
  const open = all.filter(o => o.status === "Ordered" || o.status === "In transit");
  document.getElementById("statOpen").textContent = open.length;
  document.getElementById("statTransit").textContent = S_money(all.filter(o => o.status === "In transit").reduce((s, o) => s + S_total(o), 0));
  document.getElementById("statDue").textContent = S_money(all.filter(o => !o.paid && o.status !== "Draft").reduce((s, o) => s + S_total(o), 0));
  document.getElementById("statOverdue").textContent = all.filter(S_overdue).length;
  const cats = ["All", "Draft", "Ordered", "In transit", "Received", "Unpaid", "Overdue"];
  document.getElementById("filters").innerHTML = cats.map(f =>
    `<button class="${f === S_state.filter ? "active" : ""}" onclick="S_setFilter('${f}')">${f}</button>`).join("");
  const vis = S_visible();
  document.getElementById("listMeta").textContent = `Showing ${vis.length} of ${all.length} purchase orders · today is ${SUPPLIER_DATA.todayLabel}`;
  document.getElementById("list").innerHTML = vis.length ? vis.map(o => `
    <div class="row ${o.id === S_state.selectedId ? "active" : ""}" onclick="S_select('${o.id}')">
      <div><b><span class="ticket">${o.id}</span>${o.item}</b><small>${o.supplier} · ETA ${o.eta}</small></div>
      <div class="right"><span class="badge ${S_overdue(o) ? "urgent" : o.status === "Received" ? "done" : ""}">${S_overdue(o) ? "Payment overdue" : o.status}</span>
      <span class="badge">${o.paid ? "Paid" : "Unpaid"}</span><b>${S_money(S_total(o))}</b></div>
    </div>`).join("") : `<p class="meta">No purchase orders match that search.</p>`;
  const o = all.find(x => x.id === S_state.selectedId) || vis[0] || all[0];
  if (o) {
    const steps = ["Draft", "Ordered", "In transit", "Received"];
    const idx = steps.indexOf(o.status);
    document.getElementById("detailTitle").textContent = o.id + " — " + o.supplier;
    document.getElementById("detail").innerHTML = `
      <div class="steps">${steps.map((s, i) => `<span class="step ${i <= idx ? "on" : ""}">${s}</span>`).join("")}</div>
      <dl><dt>Item</dt><dd>${o.item}</dd><dt>Quantity</dt><dd>${o.qty} × ${S_money(o.unit)}</dd>
      <dt>Order total</dt><dd>${S_money(S_total(o))}</dd><dt>Ordered</dt><dd>${o.ordered}</dd><dt>ETA</dt><dd>${o.eta}</dd>
      <dt>Payment</dt><dd>${o.paid ? "Paid in full" : o.status === "Draft" ? "Not invoiced yet" : o.dueInDays < 0 ? `Overdue by ${-o.dueInDays} day(s)` : o.dueInDays === 0 ? "Due today" : `Due in ${o.dueInDays} day(s)`}</dd></dl>
      <div class="actions">
        ${S_next[o.status] ? `<button class="primary" onclick="S_advance()">Move to ${S_next[o.status]}</button>` : ""}
        ${!o.paid && o.status !== "Draft" ? `<button onclick="S_pay()">Mark invoice paid (${S_money(S_total(o))})</button>` : ""}
      </div>`;
  }
  document.getElementById("note").textContent = S_state.note;
}
function S_setFilter(f) { S_state.filter = f; S_render(); }
function S_select(id) { S_state.selectedId = id; S_state.note = ""; S_render(); }
function S_selected() { return S_state.orders.find(o => o.id === S_state.selectedId); }
function S_advance() {
  const o = S_selected(); if (!o || !S_next[o.status]) return;
  o.status = S_next[o.status];
  if (o.status === "Ordered" && o.ordered === "—") { o.ordered = SUPPLIER_DATA.todayLabel; o.eta = "Dec 30, 2026"; }
  S_state.note = `${o.id} is now ${o.status}.`; S_render();
}
function S_pay() {
  const o = S_selected(); if (!o || o.paid) return;
  o.paid = true; S_state.note = `${o.id} invoice marked paid — ${S_money(S_total(o))} to ${o.supplier}.`; S_render();
}
document.getElementById("search").addEventListener("input", e => { S_state.query = e.target.value; S_render(); });
document.getElementById("sampleBtn").addEventListener("click", () => {
  if (S_state.sampleAdded) { S_state.note = "The sample order is already on the list — reset the demo to add it again."; S_render(); return; }
  S_state.orders.push(JSON.parse(JSON.stringify(SUPPLIER_DATA.sampleOrder)));
  S_state.sampleAdded = true; S_state.selectedId = SUPPLIER_DATA.sampleOrder.id;
  S_state.note = `${SUPPLIER_DATA.sampleOrder.id} added — ${SUPPLIER_DATA.sampleOrder.item}, ${S_money(S_total(SUPPLIER_DATA.sampleOrder))}.`; S_render();
});
document.getElementById("resetBtn").addEventListener("click", () => {
  S_state.orders = JSON.parse(JSON.stringify(SUPPLIER_DATA.orders));
  S_state.filter = "All"; S_state.query = ""; document.getElementById("search").value = "";
  S_state.selectedId = "PO-3101"; S_state.sampleAdded = false; S_state.note = "Demo reset to the original purchase orders."; S_render();
});
S_render();
