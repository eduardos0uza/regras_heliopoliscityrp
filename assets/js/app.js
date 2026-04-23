const userProgress = {
  readRules: new Set(), // Removido localStorage para não "lembrar" o progresso
  totalRules: 0,
  totalSections: 0,
};

const ruleTimers = new Map();

// Utilitários
const qs = (s, r = document) => r.querySelector(s);
const qsa = (s, r = document) => Array.from(r.querySelectorAll(s));

// Inicialização
const initApp = () => {
  renderSidebarNav();
  renderSections();
  initSearch();
  initNavigation();
  updateProgressUI(true); // Inicialize silenciosamente para não abrir o modal de cara
  
  // Reiniciar Progresso
  const resetBtn = qs("#resetProgress");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (confirm("Deseja reiniciar seu progresso de leitura?")) {
        localStorage.removeItem("hc_read_rules");
        window.location.reload();
      }
    });
  }
};

const renderSidebarNav = () => {
  const container = qs("#dynamicNav");
  if (!container) return;
  
  container.innerHTML = RULES.map(section => `
    <a href="#${section.id}" class="nav-item">${section.title}</a>
  `).join("");
};

const createRuleElement = (rule, globalIndex, sectionId, localIndex) => {
  const el = document.createElement("div");
  const id = `${sectionId}-${localIndex}`;
  const isRead = userProgress.readRules.has(id);
  
  el.className = `rule-item ${isRead ? "is-read" : ""}`;
  el.dataset.id = id;

  el.innerHTML = `
    <div class="rule-header">
      <div class="rule-title-box">
        <i class="fas fa-chevron-right rule-chevron"></i>
        <h3 class="rule-title">${rule.title}</h3>
        ${rule.important ? '<span class="badge-critical">CRÍTICA</span>' : ''}
        <span class="status-badge"></span>
      </div>
      <div class="rule-index">#${globalIndex + 1}</div>
    </div>
    <div class="rule-content">
      <div class="rule-body">
        <div class="rule-text">${rule.text}</div>
        <div class="reading-timer-container">
          <div class="reading-timer-fill"></div>
        </div>
      </div>
    </div>
  `;

  el.querySelector(".rule-header").addEventListener("click", () => {
    const isOpen = el.classList.contains("open");
    qsa(".rule-item").forEach(r => {
      r.classList.remove("open");
      // Resetar timers de outras regras se existirem
      const fill = r.querySelector(".reading-timer-fill");
      if (fill) fill.style.width = "0%";
    });

    if (!isOpen) {
      el.classList.add("open");
      if (!userProgress.readRules.has(id)) {
        const fill = el.querySelector(".reading-timer-fill");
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
    sectionEl.className = "rules-section";
    
    sectionEl.innerHTML = `
      <div class="heading">
        <span class="accent-bar">|</span>
        <span style="font-size: 20px;">${section.icon}</span>
        <h2 style="text-transform: uppercase;">${section.title}</h2>
      </div>
      <div class="rules-list"></div>
    `;
    
    const list = sectionEl.querySelector(".rules-list");
    section.items.forEach((rule, localIdx) => {
      list.appendChild(createRuleElement(rule, globalIndex, section.id, localIdx));
      globalIndex++;
    });
    
    container.appendChild(sectionEl);
  });
  
  userProgress.totalRules = globalIndex;

  // Renderizar Termos Essenciais (Glossários)
  if (typeof TERMS !== 'undefined') {
    const termSection = document.createElement("section");
    termSection.id = "termos";
    termSection.className = "rules-section";
    termSection.innerHTML = `
      <div class="heading">
        <span class="accent-bar">|</span>
        <span style="font-size: 20px;">📖</span>
        <h2 style="text-transform: uppercase;">Termos Essenciais</h2>
      </div>
      <div class="terms-grid">
        ${TERMS.map(t => `
          <div class="term-card">
            <span class="term-key">${t.key}</span>
            <div class="term-body">
              <h4>${t.title}</h4>
              <p>${t.text}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    container.appendChild(termSection);
  }
};

const updateProgressUI = (isSilent = false) => {
  const readCount = userProgress.readRules.size;
  const percentage = Math.round((readCount / userProgress.totalRules) * 100) || 0;
  
  const fill = qs("#progressFill");
  const text = qs("#overallProgress");
  const countLabel = qs("#sectionsCount");
  const acceptBtn = qs("#acceptBtn");
  
  if (fill) fill.style.width = `${percentage}%`;
  if (text) text.textContent = `${percentage}%`;
  
  // No layout da imagem, ele conta seções ou total? Pela imagem parece total
  if (countLabel) countLabel.textContent = `${readCount}/${userProgress.totalRules} regras concluídas`;
  
  if (percentage === 100) {
    acceptBtn.disabled = false;
    if (!isSilent) showSuccessModal();
  } else {
    acceptBtn.disabled = true;
  }
};

const showSuccessModal = () => {
  if (qs("#successModal")) return;
  
  const modal = document.createElement("div");
  modal.id = "successModal";
  modal.className = "modal-overlay";
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-icon">
        <i class="fas fa-check-circle"></i>
      </div>
      <h2>LEITURA CONCLUÍDA!</h2>
      <p>Você compreendeu todas as diretrizes da cidade. Agora você está pronto para iniciar sua jornada em Heliópolis City.</p>
      <div class="modal-actions">
        <button id="modalAccept" class="btn-modal-primary">ACEITAR E ENTRAR NA CIDADE</button>
        <button onclick="this.closest('.modal-overlay').remove()" class="btn-modal-secondary">Revisar Regras</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  
  setTimeout(() => modal.classList.add("active"), 10);
  
  qs("#modalAccept", modal).addEventListener("click", () => {
    const btn = qs("#modalAccept");
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> CONECTANDO...';
    showToast("Conexão autorizada! Entrando...", "success");
    setTimeout(() => { window.location.href = "fivem://connect/heliopolis"; }, 2000);
  });
};

const markRuleAsRead = (ruleId) => {
  if (userProgress.readRules.has(ruleId)) return;
  
  userProgress.readRules.add(ruleId);
  // Removida gravação em localStorage
  
  const el = qs(`.rule-item[data-id="${ruleId}"]`);
  if (el) el.classList.add("is-read");
  
  updateProgressUI();
};

const initNavigation = () => {
  document.addEventListener("click", (e) => {
    const link = e.target.closest(".nav-item");
    if (link) {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const target = qs(`#${targetId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        qsa(".nav-item").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
      }
    }
  });
};

const initSearch = () => {
  const input = qs("#searchInput");
  const clearBtn = qs(".search-clear");
  
  if (input) {
    input.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase();
      qsa(".rule-item").forEach(el => {
        const text = el.textContent.toLowerCase();
        el.style.display = text.includes(term) ? "block" : "none";
      });
      if (clearBtn) clearBtn.style.display = term ? "block" : "none";
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      input.dispatchEvent(new Event('input'));
    });
  }
  
  const modeEssential = qs("#modeEssential");
  if (modeEssential) {
    let modeFast = false;
    modeEssential.addEventListener("click", () => {
      modeFast = !modeFast;
      modeEssential.classList.toggle("active", modeFast);
      modeEssential.innerHTML = modeFast 
        ? '<i class="fas fa-eye"></i> Mostrar Todas as Regras'
        : '<i class="fas fa-fire"></i> Regras Essenciais (Rápido)';
      
      qsa(".rule-item").forEach(el => {
        const isCritical = el.querySelector(".badge-critical");
        el.style.display = (!modeFast || isCritical) ? "block" : "none";
      });

      if (modeFast) {
        showToast("Filtrando apenas regras essenciais...", "info");
        qs("#intro").scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  const acceptBtn = qs("#acceptBtn");
  if (acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      if (userProgress.readRules.size < userProgress.totalRules) {
        showToast("Você precisa concluir 100% da leitura!", "error");
        return;
      }
      acceptBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> CONECTANDO...';
      showToast("Conexão autorizada! Entrando...", "success");
      setTimeout(() => { window.location.href = "fivem://connect/heliopolis"; }, 2000);
    });
  }
};

const showToast = (msg, type) => {
  const container = qs("#toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
};

// CSS adicional para o Toast (que não estava no style anterior)
const style = document.createElement('style');
style.textContent = `
  .toast {
    background: #111;
    border: 1px solid #333;
    padding: 12px 24px;
    border-radius: 6px;
    color: #fff;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.5);
    animation: slideIn 0.3s ease-out;
  }
  .toast.success { border-color: #10b981; }
  @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  .search-clear {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    color: #444;
    cursor: pointer;
    display: none;
  }
`;
document.head.appendChild(style);

document.addEventListener("DOMContentLoaded", initApp);