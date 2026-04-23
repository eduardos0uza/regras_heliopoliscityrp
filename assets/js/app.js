const { qs, qsa } = {
  qs: s => document.querySelector(s),
  qsa: s => document.querySelectorAll(s)
};

const userProgress = {
  readRules: new Set(),
  totalRules: 0
};

let currentMode = 'full'; 

const calculatePathLength = () => {
  const circle = qs('.p-ring-fill');
  if(circle) {
    const r = circle.getAttribute('r');
    const c = Math.PI * (r * 2);
    circle.style.strokeDasharray = c;
    return c;
  }
  return 226;
};

const updateProgressUI = () => {
  const readCount = userProgress.readRules.size;
  const pct = userProgress.totalRules === 0 ? 0 : Math.round((readCount / userProgress.totalRules) * 100);
  
  const pctEl = qs('#overallProgress');
  const countEl = qs('#sectionsCount');
  if (pctEl) pctEl.innerText = `${pct}%`;
  if (countEl) countEl.innerText = `${readCount}/${userProgress.totalRules} protocolos verificados`;

  const circle = qs('.p-ring-fill');
  if(circle) {
    const c = calculatePathLength();
    const offset = c - (pct / 100) * c;
    circle.style.strokeDashoffset = offset;
  }

  const btn = qs('#acceptBtn');
  if (btn) {
    if (pct === 100) {
      btn.removeAttribute('disabled');
      btn.classList.add('ready');
    } else {
      btn.setAttribute('disabled', 'true');
      btn.classList.remove('ready');
    }
  }
};

const renderDynamicNav = () => {
  const container = qs("#dynamicNav");
  if (!container) return;
  
  container.innerHTML = RULES.map(section => `
    <a href="#${section.id}" class="nav-item">
      <i class="fas fa-chevron-right nav-pointer"></i>
      <i class="${section.icon} nav-icon"></i>
      <span class="nav-text">${section.title}</span>
    </a>
  `).join("");
};

const createRuleElement = (rule, globalIndex, sectionId, localIndex) => {
  const el = document.createElement("div");
  const id = `${sectionId}-${localIndex}`;
  const isRead = userProgress.readRules.has(id);
  
  el.className = `sys-rule-item ${isRead ? "is-read" : ""}`;
  el.dataset.id = id;

  el.innerHTML = `
    <div class="rule-header">
      <div class="r-head-left">
        <i class="fas fa-angle-right r-chevron"></i>
        <h3 class="r-title">${rule.title}</h3>
        ${rule.important ? '<span class="r-badge danger"><i class="fas fa-radiation"></i> CRÍTICA</span>' : ''}
      </div>
      <div class="r-head-right">
        <span class="r-status"></span>
        <div class="r-id">[ PRT-${String(globalIndex + 1).padStart(3, '0')} ]</div>
      </div>
    </div>
    <div class="rule-body">
      <div class="r-content">
        <div class="r-text">${rule.text}</div>
        <div class="r-timer-bar"><div class="r-timer-fill"></div></div>
      </div>
    </div>
  `;

  el.querySelector(".rule-header").addEventListener("click", () => {
    const isOpen = el.classList.contains("open");
    qsa(".sys-rule-item").forEach(r => {
      r.classList.remove("open");
      const fill = r.querySelector(".r-timer-fill");
      if (fill) fill.style.width = "0%";
    });

    if (!isOpen) {
      el.classList.add("open");
      if (!userProgress.readRules.has(id)) {
        const fill = el.querySelector(".r-timer-fill");
        if (fill) {
          fill.style.width = "100%";
          setTimeout(() => markRuleAsRead(id), 2500); 
        }
      }
    }
  });

  return el;
};

const renderSections = () => {
  const container = qs("#rulesSections");
  if (!container) return;
  
  container.innerHTML = "";
  let globalIndex = 0;
  
  RULES.forEach((section) => {
    const sectionEl = document.createElement("section");
    sectionEl.id = section.id;
    sectionEl.className = "sys-section";
    
    // Convert emoji icons to font-awesome if needed, but data.js currently holds raw strings/emojis.
    // For AAA feel, we hope the icon variable has text or a class. Assume it might be an emoji, we just use it.
    sectionEl.innerHTML = `
      <div class="sec-heading">
        <span class="sec-accent"></span>
        <h2 class="sec-title">${section.title}</h2>
      </div>
      <div class="sec-list"></div>
    `;
    
    const list = sectionEl.querySelector(".sec-list");
    section.items.forEach((rule, localIdx) => {
      list.appendChild(createRuleElement(rule, globalIndex, section.id, localIdx));
      globalIndex++;
    });
    container.appendChild(sectionEl);
  });
  
  userProgress.totalRules = globalIndex;

  if (typeof TERMS !== 'undefined') {
    const termSection = document.createElement("section");
    termSection.id = "termos";
    termSection.className = "sys-section";

    const renderTerm = (t) => {
      let severity = "info";
      let icon = "fa-info-circle";
      let impactText = "";
      
      const k = String(t.key).toUpperCase();
      if (['RDM', 'VDM'].includes(k)) {
        severity = "critical";
        icon = k === 'RDM' ? "fa-crosshairs" : "fa-car-crash";
        impactText = k === 'RDM' ? "Ação sem contexto. Punição severa." : "O veículo não é uma arma.";
      } else if (['PG', 'META', 'CL', 'CB', 'CS', 'FAIL'].includes(k)) {
        severity = "medium";
        if(k==='PG') { icon = "fa-bolt"; impactText = "Quebra brutal de leis da física ou realidade."; }
        if(k==='META') { icon = "fa-brain"; impactText = "Informação externa nunca deve conceder vantagem interna."; }
        if(k==='CL') { icon = "fa-door-open"; impactText = "Fuga da realidade desconectando. Grave."; }
        if(k==='CB') { icon = "fa-shield-alt"; impactText = "Provocação policial por diversão é estritamente proibido."; }
        if(k==='CS') { icon = "fa-box-open"; impactText = "Esconder a prova do crime magicamente."; }
        if(k==='FAIL') { icon = "fa-theater-masks"; impactText = "Falta de amor à vida e descaso com o RP."; }
      } else {
        if(k==='OOC') { icon = "fa-comment-slash"; impactText = "O que é do cara, fica com o cara."; }
        if(k==='IC') { icon = "fa-user-tie"; impactText = "Sua vida dentro da cidade Heliópolis."; }
      }

      return `
        <div class="t-card severity-${severity}">
          <div class="t-card-glow"></div>
          <div class="t-header">
            <div class="t-badge"><i class="fas ${icon}"></i> <span>${t.key}</span></div>
          </div>
          <div class="t-desc">
            <h4>${t.title}</h4>
            <p>${t.text}</p>
            ${impactText ? `<div class="t-impact">${impactText}</div>` : ''}
          </div>
        </div>
      `;
    };

    termSection.innerHTML = `
      <div class="sec-heading">
        <span class="sec-accent"></span>
        <h2 class="sec-title">PROTOCOLOS VITAIS DE CONDUTA</h2>
      </div>
      <div class="terms-grid">
        ${TERMS.map(t => renderTerm(t)).join("")}
      </div>
    `;
    container.appendChild(termSection);
  }
};

const markRuleAsRead = (id) => {
  if (!userProgress.readRules.has(id)) {
    userProgress.readRules.add(id);
    const item = qs(`.sys-rule-item[data-id="${id}"]`);
    if(item) {
      item.classList.add("is-read");
    }
    updateProgressUI();
    saveProgress();
  }
};

const initSearch = () => {
  const searchInput = qs("#searchInput");
  const clearBtn = qs(".search-clear");
  if (!searchInput || !clearBtn) return;

  const performSearch = (q) => {
    const term = q.toLowerCase().trim();
    if(term === '') {
      qsa('.sys-section').forEach(s => s.style.display = 'block');
      qsa('.sys-rule-item').forEach(r => r.style.display = 'block');
      return;
    }

    qsa('.sys-section').forEach(section => {
      let hasVisibleChild = false;
      section.querySelectorAll('.sys-rule-item').forEach(rule => {
        const title = rule.querySelector('.r-title').innerText.toLowerCase();
        const textStr = rule.querySelector('.r-text').innerText.toLowerCase();
        if(title.includes(term) || textStr.includes(term)) {
          rule.style.display = 'block';
          hasVisibleChild = true;
        } else {
          rule.style.display = 'none';
        }
      });
      section.style.display = hasVisibleChild ? 'block' : 'none';
    });
  };

  searchInput.addEventListener("input", (e) => {
    const val = e.target.value;
    clearBtn.style.display = val.length > 0 ? 'inline-flex' : 'none';
    performSearch(val);
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = '';
    clearBtn.style.display = 'none';
    performSearch('');
    searchInput.focus();
  });
};

const showToast = (msg, type='success') => {
  const c = qs("#toastContainer");
  if(!c) return;
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${msg}</span>
  `;
  c.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 400);
  }, 3000);
};

const saveProgress = () => {
  localStorage.setItem('hc_rules_progress', JSON.stringify([...userProgress.readRules]));
};

const loadProgress = () => {
  try {
    const p = JSON.parse(localStorage.getItem('hc_rules_progress') || '[]');
    if(Array.isArray(p)) {
      p.forEach(id => userProgress.readRules.add(id));
    }
  } catch(e) {}
};

const resetProgress = () => {
  userProgress.readRules.clear();
  qsa('.sys-rule-item').forEach(r => r.classList.remove('is-read', 'open'));
  qsa('.r-timer-fill').forEach(f => f.style.width='0%');
  saveProgress();
  updateProgressUI();
  showToast("Registros de protocolo apagados.", "success");
};

const observeActiveSections = () => {
  const sections = document.querySelectorAll('section[id], #intro');
  const navItems = document.querySelectorAll('.nav-item');

  const observer = new IntersectionObserver((entries) => {
    let activeId = null;
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeId = entry.target.id;
      }
    });

    if (activeId) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${activeId}`) {
          item.classList.add('active');
        }
      });
    }
  }, { rootMargin: '-10% 0px -80% 0px' });

  sections.forEach(s => observer.observe(s));
};

const applyMode = (mode) => {
  currentMode = mode;
  const btn = qs('#modeEssential');
  if(!btn) return;

  if (mode === 'essential') {
    qsa('.sys-rule-item').forEach(r => {
      const isCritical = r.querySelector('.r-badge.danger');
      if(!isCritical) r.style.display = 'none';
      else r.style.display = 'block';
    });
    btn.innerHTML = `<i class="fas fa-list"></i> PROTOCOLO COMPLETO`;
    btn.classList.add('active');
    showToast("Filtro: Apenas diretrizes críticas aplicadas.");
  } else {
    qsa('.sys-rule-item').forEach(r => r.style.display = 'block');
    btn.innerHTML = `<i class="fas fa-exclamation-triangle"></i> MODO EMERGÊNCIA`;
    btn.classList.remove('active');
    showToast("Filtro: Exibindo todos os protocolos.");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  renderDynamicNav();
  renderSections();
  loadProgress();
  
  setTimeout(() => calculatePathLength(), 100);
  setTimeout(() => updateProgressUI(), 150);

  initSearch();
  observeActiveSections();

  const resetBtn = qs("#resetProgress");
  if(resetBtn) resetBtn.addEventListener("click", resetProgress);

  const acceptBtn = qs("#acceptBtn");
  if(acceptBtn) acceptBtn.addEventListener("click", () => {
    if(acceptBtn.hasAttribute('disabled')) return;
    showToast("AUTORIZAÇÃO CONFIRMADA. Redirecionando...", "success");
    acceptBtn.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i> SINCRONIZANDO`;
    setTimeout(() => {
      window.location.href = "fivem://connect/cidade.heliopolis.com"; 
    }, 2000);
  });

  const modeBtn = qs("#modeEssential");
  if(modeBtn) modeBtn.addEventListener("click", () => {
    applyMode(currentMode === 'full' ? 'essential' : 'full');
  });

  const generateData = () => {
    const el = qs('#acceptToday');
    if(el) {
      let base = 1253;
      setInterval(() => {
        if(Math.random() > 0.7) {
          base += Math.floor(Math.random() * 3);
          el.innerText = base.toLocaleString('pt-BR');
          el.classList.add('data-flash');
          setTimeout(() => el.classList.remove('data-flash'), 500);
        }
      }, 3000);
    }
  };
  generateData();
});