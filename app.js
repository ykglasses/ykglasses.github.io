// ===== 中英文语言包 =====
const I18N = {
  zh: {
    brandName: "影珂智能",
    navAbout: "关于", navProducts: "产品", navData: "销售数据", navContact: "联系",
    heroBadge: "深圳 · AI 智能眼镜制造商",
    heroTitle1: "让世界", heroTitle2: "听见智能",
    heroSub: "影珂智能（YK Intelligent）专注 AI 蓝牙眼镜研发与制造，运动、太阳镜、光学商务全系列覆盖，支持 OEM/ODM 与外贸出口。",
    heroCtaProducts: "浏览产品", heroCtaContact: "联系我们",
    statModels: "产品型号", statSeries: "产品系列", statOem: "定制服务",
    aboutTitle: "关于我们", aboutDesc: "影珂智能 · AI 蓝牙眼镜的源头厂商",
    aboutRole: "AI 蓝牙眼镜 OEM / ODM · 外贸出口",
    aboutText: "我们是深圳影珂智能有限公司（YK Intelligent）。我们专注于智能音频眼镜的研发与生产，覆盖运动骑行、时尚太阳镜与商务光学三大系列。",
    infoCompany: "公司名称", infoCompanyValue: "影珂智能（YK Intelligent）",
    infoAddress: "工厂地址",
    infoService: "服务范围", infoServiceValue: "OEM / ODM · 外贸出口",
    infoProducts: "核心产品", infoProductsValue: "AI 智能音频眼镜",
    factoryTitle: "工厂实景", factoryDesc: "走进我们的生产线",
    productsTitle: "产品系列", productsDesc: "全系列智能音频眼镜",
    filterAll: "全部", filterSport: "运动款", filterSunglass: "太阳镜款", filterOptical: "光学商务款",
    dataTitle: "销售数据", dataDesc: "业务数据概览",
    dataBanner: "以下为公司经营数据概览（持续更新）。",
    kpiRevenue: "总销售额", kpiOrders: "总订单量", kpiCountries: "覆盖国家", kpiModels: "热销型号",
    kpiPending: "待录入",
    kpiYuan: "元", kpiPairs: "副", kpiCountriesUnit: "个", kpiHot: "热销",
    chartPlaceholder: "销售趋势图表区域（接入真实数据后自动生成）",
    contactTitle: "联系我们", contactDesc: "期待与您合作",
    qrText: "扫码添加微信",
    contactEmail: "邮箱", contactWechat: "微信", contactAddr: "地址",
    contactWechatValue: "商务洽谈、报价：卢总 / Leo Huang",
    footerText: "© 2026 影珂智能（YK Intelligent）",
    footerSub: "深圳 · AI 智能眼镜制造商",
  },
  en: {
    brandName: "YK Intelligent",
    navAbout: "About", navProducts: "Products", navData: "Sales Data", navContact: "Contact",
    heroBadge: "Shenzhen · AI Smart Glasses Manufacturer",
    heroTitle1: "Hear the", heroTitle2: "Intelligence",
    heroSub: "YK Intelligent specializes in AI Bluetooth glasses R&D and manufacturing, covering sports, sunglasses and optical business series. OEM/ODM and export supported.",
    heroCtaProducts: "View Products", heroCtaContact: "Contact Us",
    statModels: "Models", statSeries: "Series", statOem: "Customization",
    aboutTitle: "About Us", aboutDesc: "YK Intelligent · Your source manufacturer of AI Bluetooth glasses",
    aboutRole: "AI Bluetooth Glasses OEM / ODM · Export",
    aboutText: "We are Shenzhen YK Intelligent Co., Ltd. (YK Intelligent). We focus on the R&D and production of smart audio glasses, covering sports, fashion sunglasses and business optical series.",
    infoCompany: "Company", infoCompanyValue: "YK Intelligent (影珂智能)",
    infoAddress: "Factory Address",
    infoService: "Services", infoServiceValue: "OEM / ODM · Export",
    infoProducts: "Core Product", infoProductsValue: "AI Smart Audio Glasses",
    factoryTitle: "Our Factory", factoryDesc: "Inside our production line",
    productsTitle: "Products", productsDesc: "Full Smart Audio Collection",
    filterAll: "All", filterSport: "Sport", filterSunglass: "Sunglasses", filterOptical: "Optical Business",
    dataTitle: "Sales Data", dataDesc: "Business Overview",
    dataBanner: "The following is our company's business data overview (continuously updated).",
    kpiRevenue: "Total Revenue", kpiOrders: "Total Orders", kpiCountries: "Countries", kpiModels: "Top Model",
    kpiPending: "Pending",
    kpiYuan: "RMB", kpiPairs: "pairs", kpiCountriesUnit: "countries", kpiHot: "Top",
    chartPlaceholder: "Sales trend chart area (generated automatically after real data input)",
    contactTitle: "Contact Us", contactDesc: "Looking forward to working with you",
    qrText: "Scan to add on WeChat",
    contactEmail: "Email", contactWechat: "WeChat", contactAddr: "Address",
    contactWechatValue: "Business & Quotation: Mr. Lu / Leo Huang",
    footerText: "© 2026 YK Intelligent",
    footerSub: "Shenzhen · AI Smart Glasses Manufacturer",
  },
};

let currentLang = "zh";

function t(key) {
  return I18N[currentLang][key] || key;
}

// ===== 应用语言 =====
function applyLang() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.getElementById("langToggle").textContent = currentLang === "zh" ? "EN" : "中";
  renderProducts();
}

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "zh" ? "en" : "zh";
  applyLang();
});

// ===== 产品渲染 =====
const productGrid = document.getElementById("productGrid");
let activeFilter = "all";

function renderProducts() {
  const list = PRODUCTS.filter((p) => activeFilter === "all" || p.cat === activeFilter);
  productGrid.innerHTML = list
    .map((p) => {
      const name = currentLang === "zh" ? p.nameZh : p.nameEn;
      const desc = currentLang === "zh" ? p.descZh : p.descEn;
      const catLabel = {
        sport: currentLang === "zh" ? "运动款" : "Sport",
        sunglass: currentLang === "zh" ? "太阳镜款" : "Sunglasses",
        optical: currentLang === "zh" ? "光学商务款" : "Optical",
      }[p.cat];
      return `
        <div class="product-card" data-id="${p.id}" role="button" tabindex="0" aria-label="${p.model}">
          <img class="product-img" src="${p.img}" alt="${p.model}" loading="lazy">
          <div class="product-body">
            <span class="product-cat">${catLabel}</span>
            <div class="product-name">${p.model}</div>
            <div class="product-desc">${name}${desc ? " · " + desc : ""}</div>
          </div>
        </div>`;
    })
    .join("");
}

// ===== 产品详情弹窗 =====
function openProductDetail(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const name = currentLang === "zh" ? p.nameZh : p.nameEn;
  const desc = currentLang === "zh" ? p.descZh : p.descEn;
  const detail = currentLang === "zh" ? (p.detailZh || "") : (p.detailEn || "");
  const catLabel = {
    sport: currentLang === "zh" ? "运动款" : "Sport",
    sunglass: currentLang === "zh" ? "太阳镜款" : "Sunglasses",
    optical: currentLang === "zh" ? "光学商务款" : "Optical",
  }[p.cat];

  // 图片列表：优先用 gallery，否则用单张主图
  const imgs = (p.gallery && p.gallery.length) ? p.gallery : [p.img];

  // 规格参数（如产品有 spec 字段则显示）
  let specHtml = "";
  if (p.spec && p.spec.length) {
    const specTitle = currentLang === "zh" ? "规格参数" : "Specifications";
    const specItems = p.spec
      .map((s) => `<li>${currentLang === "zh" ? s.zh : s.en}</li>`)
      .join("");
    specHtml = `<div class="detail-spec"><h4>${specTitle}</h4><ul>${specItems}</ul></div>`;
  }

  // 详细描述
  const detailHtml = detail ? `<div class="detail-full">${detail}</div>` : "";

  const detailLabel = currentLang === "zh" ? "产品详情" : "Product Details";
  const backLabel = currentLang === "zh" ? "关闭" : "Close";

  // 多图时生成缩略图
  const thumbsHtml = imgs.length > 1
    ? `<div class="detail-thumbs">${imgs.map((src, i) =>
        `<button class="detail-thumb ${i === 0 ? "active" : ""}" data-index="${i}" aria-label="图片${i + 1}">
          <img src="${src}" alt="">
        </button>`).join("")}</div>`
    : "";

  const overlay = document.createElement("div");
  overlay.className = "detail-overlay";
  overlay.innerHTML = `
    <div class="detail-modal">
      <button class="detail-close" aria-label="${backLabel}">&times;</button>
      <div class="detail-img-col">
        <div class="detail-img-wrap"><img class="detail-img" src="${imgs[0]}" alt="${p.model}"></div>
        ${thumbsHtml}
      </div>
      <div class="detail-info">
        <span class="product-cat">${catLabel}</span>
        <h3 class="detail-model">${p.model}</h3>
        <p class="detail-name">${name}</p>
        <p class="detail-desc">${desc || ""}</p>
        ${detailHtml}
        ${specHtml}
        <p class="detail-label">${detailLabel}</p>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  // 多图切换
  if (imgs.length > 1) {
    const mainImg = overlay.querySelector(".detail-img");
    const thumbs = overlay.querySelectorAll(".detail-thumb");
    thumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-index"), 10);
        mainImg.src = imgs[idx];
        thumbs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  // 关闭：点击遮罩、关闭按钮或 ESC
  const close = () => overlay.remove();
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.classList.contains("detail-close")) close();
  });
  document.addEventListener("keydown", function esc(e) {
    if (e.key === "Escape") { close(); document.removeEventListener("keydown", esc); }
  });
}

// 产品卡片点击事件（事件委托）
productGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if (card) openProductDetail(parseInt(card.getAttribute("data-id"), 10));
});
productGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".product-card");
    if (card) { e.preventDefault(); openProductDetail(parseInt(card.getAttribute("data-id"), 10)); }
  }
});

// ===== 筛选 =====
document.getElementById("filterBar").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  activeFilter = btn.getAttribute("data-filter");
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts();
});

// ===== 移动端导航 =====
document.getElementById("navToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// ===== 数字动画（Hero 型号数）=====
function animateCount(el) {
  const target = parseInt(el.getAttribute("data-count"), 10);
  if (isNaN(target)) return;
  const duration = 1200;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ===== 初始化 =====
applyLang();
document.querySelectorAll("[data-count]").forEach(animateCount);
