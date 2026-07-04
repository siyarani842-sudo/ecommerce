/* Shared sidebar + topbar injection for the LUMEN admin.
   Include with <script src="partials.js" data-page="dashboard"></script>  */
(function(){
  const page = document.currentScript.dataset.page || "";
  const NAV = [
    { section:"Overview", items:[
      { id:"dashboard",  href:"index.html",     label:"Dashboard",  icon:'<path d="M3 12l9-9 9 9"/><path d="M5 10v10h14V10"/>' },
      { id:"analytics",  href:"analytics.html", label:"Analytics",  icon:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>' },
    ]},
    { section:"Catalog", items:[
      { id:"products",   href:"products.html",   label:"Products",   badge:"240", icon:'<path d="M20 7 12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4"/><path d="M12 21V11"/>' },
      { id:"categories", href:"categories.html", label:"Categories", icon:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>' },
      { id:"inventory",  href:"inventory.html",  label:"Inventory",  icon:'<path d="M3 7h18M3 12h18M3 17h18"/>' },
      { id:"media",      href:"media.html",      label:"Media",      icon:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 8"/>' },
    ]},
    { section:"Sales", items:[
      { id:"orders",    href:"orders.html",    label:"Orders",    badge:"12", icon:'<path d="M6 7h12l-1.5 12a2 2 0 0 1-2 1.8H9.5A2 2 0 0 1 7.5 19L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>' },
      { id:"customers", href:"customers.html", label:"Customers", icon:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>' },
      { id:"discounts", href:"discounts.html", label:"Discounts", icon:'<path d="M20 12 12 4H4v8l8 8 8-8Z"/><circle cx="8.5" cy="8.5" r="1.2"/>' },
    ]},
    { section:"Storefront", items:[
      { id:"pages",     href:"pages.html",     label:"Pages",       icon:'<path d="M6 3h9l5 5v13H6z"/><path d="M14 3v6h6"/>' },
      { id:"appearance",href:"appearance.html",label:"Appearance",  icon:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/>' },
      { id:"navigation",href:"navigation.html",label:"Navigation",  icon:'<path d="M3 6h18M3 12h12M3 18h18"/>' },
    ]},
    { section:"System", items:[
      { id:"settings", href:"settings.html", label:"Settings", icon:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>' },
    ]},
  ];

  const ico = (d)=>`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

  const sidebar = `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-brand">
        <div>
          <div class="logo">LUMEN</div>
          <div class="tag">Admin Console</div>
        </div>
      </div>
      ${NAV.map(sec=>`
        <div class="sidebar-section">${sec.section}</div>
        ${sec.items.map(it=>`
          <a class="side-link ${it.id===page?"active":""}" href="${it.href}">
            ${ico(it.icon)} <span>${it.label}</span>
            ${it.badge?`<span class="badge">${it.badge}</span>`:""}
          </a>`).join("")}
      `).join("")}
      <div class="sidebar-foot">
        <div class="avatar">AL</div>
        <div class="who">Ava Lin<small>Store owner</small></div>
      </div>
    </aside>`;

  const topbar = `
    <header class="topbar">
      <button class="icon-btn" onclick="document.getElementById('sidebar').classList.toggle('open')" aria-label="Menu">
        ${ico('<path d="M3 6h18M3 12h18M3 18h18"/>')}
      </button>
      <div class="search">
        ${ico('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>')}
        <input placeholder="Search products, orders, customers…" />
        <span class="chip muted" style="font-size:10px">⌘K</span>
      </div>
      <div class="actions">
        <a href="/shop/index.html" target="_blank" class="btn btn-outline btn-sm">View store ↗</a>
        <button class="icon-btn" aria-label="Notifications">
          ${ico('<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 21a2 2 0 0 0 4 0"/>')}
          <span class="dot"></span>
        </button>
        <button class="icon-btn" aria-label="Help">
          ${ico('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.9.4-1 1-1 1.7"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>')}
        </button>
      </div>
    </header>`;

  document.getElementById("sidebar-mount").outerHTML = sidebar;
  document.getElementById("topbar-mount").outerHTML = topbar;
})();
