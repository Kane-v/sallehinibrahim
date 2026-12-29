// Public contact email. Leave empty to keep the email links hidden.
const EMAIL = "";

if (EMAIL) {
  document.querySelectorAll("[data-mail]").forEach((a) => {
    a.href = "mailto:" + EMAIL;
    a.hidden = false;
  });
}

// System map: pick the tools a business uses and see them wired into one system.
(() => {
  const TOOLS = [
    { name: "Point of sale", flow: "Sales and stock levels, as they happen", on: true },
    { name: "Online store", flow: "Web orders, without copying them out" },
    { name: "Marketplace shop", flow: "Marketplace orders and stock, in step" },
    { name: "Accounting", flow: "Invoices and payments, typed once", on: true },
    { name: "e-Invoicing", flow: "e-Invoices sent and filed for you" },
    { name: "Bank statements", flow: "Payments matched to invoices" },
    { name: "Chat orders", flow: "Orders from chat, saved as records", on: true },
    { name: "Spreadsheets", flow: "Sheets replaced, or kept and fed" },
  ];

  const map = document.getElementById("map");
  if (!map) return;
  const list = document.getElementById("tools");
  const svg = document.getElementById("wires");
  const hub = document.getElementById("hub");
  const flows = document.getElementById("flows");
  const count = document.getElementById("count");

  TOOLS.forEach((tool) => {
    const li = document.createElement("li");
    tool.button = document.createElement("button");
    tool.button.type = "button";
    tool.button.textContent = tool.name;
    tool.button.addEventListener("click", () => {
      tool.on = !tool.on;
      render();
    });
    li.append(tool.button);
    list.append(li);
    tool.wire = document.createElementNS("http://www.w3.org/2000/svg", "path");
    svg.append(tool.wire);
  });

  const render = () => {
    const chosen = TOOLS.filter((t) => t.on);
    TOOLS.forEach((t) => {
      t.button.setAttribute("aria-pressed", String(!!t.on));
      t.wire.classList.toggle("on", !!t.on);
    });
    flows.replaceChildren(...chosen.map((t) => {
      const li = document.createElement("li");
      li.textContent = t.flow;
      return li;
    }));
    count.textContent = chosen.length === 0
      ? "Choose the tools you use today to see what one system would hold."
      : chosen.length === 1
        ? "1 tool connected. Add another to see them share."
        : chosen.length + " tools connected, one place to look.";
    draw();
  };

  // Wires run from each tool's row to the left edge of the hub.
  const draw = () => {
    const m = map.getBoundingClientRect();
    const h = hub.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${m.width} ${m.height}`);
    const x2 = h.left - m.left;
    const mid = h.top - m.top + h.height / 2;
    const spread = Math.min(9, (h.height - 40) / TOOLS.length);
    TOOLS.forEach((t, i) => {
      const r = t.button.getBoundingClientRect();
      const x1 = r.right - m.left + 6;
      const y1 = r.top - m.top + r.height / 2;
      const y2 = mid + (i - (TOOLS.length - 1) / 2) * spread;
      const c = (x1 + x2) / 2;
      t.wire.setAttribute("d", `M${x1} ${y1}C${c} ${y1} ${c} ${y2} ${x2} ${y2}`);
    });
  };

  render();
  new ResizeObserver(draw).observe(map);
  if (document.fonts) document.fonts.ready.then(draw);
})();
