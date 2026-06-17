document.addEventListener('DOMContentLoaded', () => {
  // --- Elementos do DOM ---
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
  const sidebarDialog = document.getElementById('sidebarDialog');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const appShell = document.getElementById('appShell');
  const searchInput = document.getElementById('globalSearchInput');
  const filterButtons = document.querySelectorAll('.filter-btn');

  // --- Estado Canônico Único ---
  let isSidebarOpen = false;

  // --- Função para Obter Elementos Focáveis no Diálogo (Focus Trap) ---
  const getFocusableElements = () => {
    if (!sidebarDialog) return [];
    return Array.from(
      sidebarDialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(el => {
      return !el.hasAttribute('disabled') && el.getAttribute('tabindex') !== '-1';
    });
  };

  // --- Controle Centralizado da Sidebar (Mobile Modal) ---
  const openSidebar = () => {
    if (!sidebarDialog || !sidebarOverlay || !appShell) return;

    isSidebarOpen = true;

    // 1. Torna o diálogo e o overlay visíveis semanticamente (remove hidden)
    sidebarDialog.removeAttribute('hidden');
    sidebarOverlay.removeAttribute('hidden');
    
    // Força reflow para permitir a transição de opacidade/transformação do CSS
    void sidebarDialog.offsetWidth;
    void sidebarOverlay.offsetWidth;

    // 2. Adiciona as classes de ativação e trava de scroll no body
    sidebarDialog.classList.add('open');
    sidebarOverlay.classList.add('active');
    document.body.classList.add('menu-open');
    
    // 3. Inertiza o conteúdo de fundo para leitores de tela e teclado (A11Y)
    appShell.setAttribute('inert', '');

    // 4. Atualiza os estados ARIA para comportamento de Diálogo Modal em Mobile
    if (menuToggleBtn) {
      menuToggleBtn.setAttribute('aria-expanded', 'true');
    }
    sidebarDialog.setAttribute('aria-hidden', 'false');
    sidebarDialog.setAttribute('role', 'dialog');
    sidebarDialog.setAttribute('aria-modal', 'true');
    
    // 5. Move o foco para o primeiro elemento interativo da sidebar (Focus Trap inicial)
    const focusable = getFocusableElements();
    if (focusable.length > 0) {
      setTimeout(() => focusable[0].focus(), 50);
    }
  };

  const closeSidebar = (forceClean = false) => {
    if (!sidebarDialog || !sidebarOverlay || !appShell) return;

    isSidebarOpen = false;

    // 1. Remove as classes de ativação e libera o scroll de fundo
    sidebarDialog.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    document.body.classList.remove('menu-open');
    
    // 2. Remove o estado inert do conteúdo de fundo (restaura foco e acessibilidade)
    appShell.removeAttribute('inert');

    // 3. Atualiza os estados ARIA e remove propriedades modais
    if (menuToggleBtn) {
      menuToggleBtn.setAttribute('aria-expanded', 'false');
    }
    sidebarDialog.setAttribute('aria-hidden', 'true');
    sidebarDialog.removeAttribute('role');
    sidebarDialog.removeAttribute('aria-modal');
    
    // 4. Oculta fisicamente o diálogo e o overlay (com ou sem transição)
    if (forceClean) {
      sidebarDialog.setAttribute('hidden', '');
      sidebarOverlay.setAttribute('hidden', '');
    } else {
      const handleTransitionEnd = (e) => {
        if (e.propertyName === 'opacity' || e.propertyName === 'transform') {
          if (!sidebarOverlay.classList.contains('active')) {
            sidebarDialog.setAttribute('hidden', '');
            sidebarOverlay.setAttribute('hidden', '');
          }
        }
      };
      sidebarOverlay.addEventListener('transitionend', handleTransitionEnd, { once: true });
      sidebarDialog.addEventListener('transitionend', handleTransitionEnd, { once: true });
    }

    // 5. Devolve o foco ao botão que abriu o menu (apenas se não for limpeza forçada)
    if (!forceClean && menuToggleBtn) {
      menuToggleBtn.focus();
    }
  };

  // --- Rotina de Sincronização entre Breakpoints ---
  const syncLayoutState = () => {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    
    if (isDesktop) {
      // Força a limpeza de todo o estado modal móvel
      closeSidebar(true);
      
      // No Desktop, garante que a sidebar esteja totalmente visível e limpa de atributos modais
      if (sidebarDialog) {
        sidebarDialog.removeAttribute('hidden');
        sidebarDialog.removeAttribute('aria-hidden');
      }
    } else {
      // Em Mobile, se o modal não estiver ativamente aberto, garante que ele inicie oculto (hidden)
      if (!isSidebarOpen) {
        if (sidebarDialog) {
          sidebarDialog.setAttribute('hidden', '');
          sidebarDialog.setAttribute('aria-hidden', 'true');
        }
        if (sidebarOverlay) {
          sidebarOverlay.setAttribute('hidden', '');
        }
      }
    }
  };

  // --- Centralização de Atalhos de Teclado (A11Y & Atalhos) ---
  const handleKeyboardShortcuts = (e) => {
    // 1. Fechar sidebar com tecla Escape
    if (e.key === 'Escape' || e.key === 'Esc') {
      if (isSidebarOpen) {
        closeSidebar(false);
      }
    }

    // 2. Atalho de Busca Global (Ctrl+K / Cmd+K)
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
      }
    }

    // 3. Focus Trap na Sidebar Mobile
    if (e.key === 'Tab') {
      const isMobileMenuOpen = sidebarDialog && sidebarDialog.classList.contains('open');
      const isMobile = window.innerWidth < 1024;
      if (isMobileMenuOpen && isMobile) {
        const focusable = getFocusableElements();
        if (focusable.length === 0) return;

        const firstFocusable = focusable[0];
        const lastFocusable = focusable[focusable.length - 1];
        const activeElement = document.activeElement;

        if (e.shiftKey) {
          if (activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable.focus();
          }
        } else {
          if (activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable.focus();
          }
        }
      }
    }
  };

  window.addEventListener('keydown', handleKeyboardShortcuts);

  // Eventos de clique para abrir/fechar o menu e overlay
  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', openSidebar);
  }

  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', closeSidebar);
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => closeSidebar(false));
  }

  // Listeners de Redimensionamento com Debounce de 100ms
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      syncLayoutState();
    }, 100);
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', syncLayoutState);

  // Execução na Inicialização (Sincroniza o estado inicial baseado na largura de carregamento)
  syncLayoutState();

  // --- Filtros do Gráfico de Volumetria ---
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const chartContainer = document.getElementById('barChartContainer');
      if (chartContainer) {
        chartContainer.style.opacity = '0.4';
        chartContainer.style.transition = 'opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
          chartContainer.style.opacity = '1';
          const bars = chartContainer.querySelectorAll('.chart-bar');
          bars.forEach(bar => {
            bar.style.animation = 'none';
            void bar.offsetWidth; // Trigger reflow
            bar.style.animation = '';
          });
        }, 200);
      }
    });
  });
});
