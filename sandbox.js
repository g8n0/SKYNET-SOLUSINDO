/**
 * SkyNet OS — 1:1 macOS Liquid Glass Asset Sandbox Engine
 * Zero impact on main landing page files. All deletions/recoveries run in virtual sandbox state.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ─────────────────────────────────────────────────────────────────
  // 1. REAL PROJECT ASSET INVENTORY (REORGANIZED & RENAMED)
  // ─────────────────────────────────────────────────────────────────
  const INITIAL_ASSETS = [
    // Folder: Documentation Photo! (Renamed sequentially 1 to 9)
    { id: 'doc-1', name: '1.jpeg', folder: 'Documentation Photo!', path: 'foto/servis-hardware.jpeg', sizeKB: 132.9, type: 'JPEG Documentation' },
    { id: 'doc-2', name: '2.jpeg', folder: 'Documentation Photo!', path: 'foto/servis-software.jpeg', sizeKB: 144.1, type: 'JPEG Documentation' },
    { id: 'doc-3', name: '3.jpeg', folder: 'Documentation Photo!', path: 'foto/workshop-teknisi.jpeg', sizeKB: 49.9, type: 'JPEG Documentation' },
    { id: 'doc-4', name: '4.jpeg', folder: 'Documentation Photo!', path: 'foto/images.jpg', sizeKB: 38.3, type: 'JPEG Documentation' },
    { id: 'doc-5', name: '5.jpeg', folder: 'Documentation Photo!', path: 'foto/images (1).jpg', sizeKB: 34.4, type: 'JPEG Documentation' },
    { id: 'doc-6', name: '6.jpeg', folder: 'Documentation Photo!', path: 'foto/images (2).jpg', sizeKB: 43.6, type: 'JPEG Documentation' },
    { id: 'doc-7', name: '7.jpeg', folder: 'Documentation Photo!', path: 'foto/WhatsApp Image 2026-10-28 at 2.34.36 PM.jpeg', sizeKB: 132.9, type: 'JPEG Documentation' },
    { id: 'doc-8', name: '8.jpeg', folder: 'Documentation Photo!', path: 'foto/WhatsApp Image 2026-10-28 at 2.34.37 PM.jpeg', sizeKB: 144.1, type: 'JPEG Documentation' },
    { id: 'doc-9', name: '9.jpeg', folder: 'Documentation Photo!', path: 'foto/WhatsApp Image 2026-10-28 at 2.36.49 PM.jpeg', sizeKB: 49.9, type: 'JPEG Documentation' },

    // Folder: My Assets! (Merged certification + interested in our work, holo.jpg removed)
    { id: 'asset-cert-1', name: '1.png', folder: 'My Assets!', path: 'certification/1.png', sizeKB: 19.1, type: 'PNG Certificate' },
    { id: 'asset-cert-2', name: '2.png', folder: 'My Assets!', path: 'certification/2.png', sizeKB: 18.7, type: 'PNG Certificate' },
    { id: 'asset-cert-3', name: '3.png', folder: 'My Assets!', path: 'certification/3.png', sizeKB: 16.2, type: 'PNG Certificate' },
    { id: 'asset-cert-4', name: '4.png', folder: 'My Assets!', path: 'certification/4.png', sizeKB: 17.6, type: 'PNG Certificate' },
    { id: 'asset-work-1', name: 'Card Work.png', folder: 'My Assets!', path: 'interested in our work/1.png', sizeKB: 824.8, type: 'PNG Card Front' },
    { id: 'asset-work-2', name: 'by Virillos.png', folder: 'My Assets!', path: 'interested in our work/2.png', sizeKB: 105.5, type: 'PNG Card Back' },
  ];

  // Virtual Sandbox State
  const STORAGE_KEY = 'skynet-sandbox-state-v2';
  let trashedIds = new Set();
  let purgedIds = new Set();

  const loadSandboxState = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      trashedIds = new Set(saved.trashed || []);
      purgedIds = new Set(saved.purged || []);
    } catch {
      trashedIds = new Set();
      purgedIds = new Set();
    }
  };

  const saveSandboxState = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        trashed: Array.from(trashedIds),
        purged: Array.from(purgedIds),
      })
    );
  };

  loadSandboxState();

  const getActiveAssets = () => INITIAL_ASSETS.filter((a) => !trashedIds.has(a.id) && !purgedIds.has(a.id));
  const getTrashedAssets = () => INITIAL_ASSETS.filter((a) => trashedIds.has(a.id) && !purgedIds.has(a.id));

  // ─────────────────────────────────────────────────────────────────
  // 2. THEME, LIVE MENU BAR CLOCK & SUBTLE WALLPAPER PARALLAX
  // ─────────────────────────────────────────────────────────────────
  const themeBtn = document.getElementById('menubar-theme-btn');
  const sbMoon = document.getElementById('sb-icon-moon');
  const sbSun = document.getElementById('sb-icon-sun');

  const syncThemeIcons = () => {
    const isNight = document.documentElement.classList.contains('night-mode');
    if (sbMoon && sbSun) {
      sbMoon.classList.toggle('hidden', isNight);
      sbSun.classList.toggle('hidden', !isNight);
    }
  };
  syncThemeIcons();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = !document.documentElement.classList.contains('night-mode');
      document.documentElement.classList.toggle('night-mode', next);
      localStorage.setItem('skynet-night-mode', String(next));
      syncThemeIcons();
    });
  }

  const clockEl = document.getElementById('menubar-clock');
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${days[now.getDay()]} ${hh}:${mm}`;
  };
  updateClock();
  setInterval(updateClock, 15000);

  // Subtle macOS Sonoma/Sequoia Wallpaper Depth Parallax
  const wallpaperImg = document.getElementById('wallpaper-img');
  if (wallpaperImg) {
    window.addEventListener('mousemove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -10;
      const ny = (e.clientY / window.innerHeight - 0.5) * -10;
      wallpaperImg.style.setProperty('--wp-x', `${nx.toFixed(1)}px`);
      wallpaperImg.style.setProperty('--wp-y', `${ny.toFixed(1)}px`);
    }, { passive: true });
  }

  // ─────────────────────────────────────────────────────────────────
  // 3. WINDOW MANAGER (DRAG, FOCUS, TRAFFIC LIGHTS, DOCK SYNC)
  // ─────────────────────────────────────────────────────────────────
  let topZ = 30;
  const activeAppLabel = document.getElementById('menubar-active-app');

  const focusWindow = (win) => {
    if (!win) return;
    document.querySelectorAll('.mac-window').forEach((w) => w.classList.remove('is-focused'));
    topZ += 1;
    win.style.zIndex = String(topZ);
    win.classList.add('is-focused');
    if (activeAppLabel) {
      activeAppLabel.textContent = win.getAttribute('data-app') || 'Finder';
    }
  };

  const updateDockIndicators = () => {
    document.querySelectorAll('.dock-item[data-app]').forEach((item) => {
      const winId = item.getAttribute('data-app');
      const win = document.getElementById(winId);
      const isOpen = win && !win.classList.contains('hidden');
      item.classList.toggle('is-open', Boolean(isOpen));
    });
  };

  const triggerDockBounce = (winId) => {
    const dockBtn = document.querySelector(`.dock-item[data-app="${winId}"]`);
    if (!dockBtn) return;
    dockBtn.classList.remove('is-bouncing');
    void dockBtn.offsetWidth;
    dockBtn.classList.add('is-bouncing');
    setTimeout(() => dockBtn.classList.remove('is-bouncing'), 700);
  };

  const openWindow = (winId, withBounce = false) => {
    const win = document.getElementById(winId);
    if (!win) return;
    const wasHidden = win.classList.contains('hidden');
    win.classList.remove('hidden', 'is-minimized');
    if (wasHidden) {
      win.style.animation = 'none';
      void win.offsetWidth;
      win.style.animation = '';
    }
    if (withBounce && wasHidden) triggerDockBounce(winId);
    focusWindow(win);
    updateDockIndicators();
  };

  document.querySelectorAll('.mac-window').forEach((win) => {
    win.addEventListener('mousedown', () => focusWindow(win));

    const bar = win.querySelector('.mac-titlebar');
    if (bar) {
      let dragging = false;
      let offsetX = 0;
      let offsetY = 0;

      bar.addEventListener('dblclick', (e) => {
        if (e.target.closest('button, input')) return;
        win.classList.toggle('is-maximized');
      });

      bar.addEventListener('mousedown', (e) => {
        if (e.target.closest('button, input')) return;
        if (win.classList.contains('is-maximized')) return;
        dragging = true;
        win.classList.add('is-dragging');
        focusWindow(win);
        const rect = win.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
      });

      document.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        const x = Math.max(8, Math.min(window.innerWidth - 140, e.clientX - offsetX));
        const y = Math.max(4, Math.min(window.innerHeight - 135, e.clientY - offsetY));
        win.style.left = `${x}px`;
        win.style.top = `${y}px`;
      });

      document.addEventListener('mouseup', () => {
        if (dragging) {
          dragging = false;
          win.classList.remove('is-dragging');
        }
      });
    }
  });

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const win = document.getElementById(btn.getAttribute('data-close'));
      if (win) {
        win.classList.add('hidden');
        win.classList.remove('is-focused');
        updateDockIndicators();
      }
    });
  });

  document.querySelectorAll('[data-min]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const win = document.getElementById(btn.getAttribute('data-min'));
      if (win) win.classList.add('is-minimized');
    });
  });

  document.querySelectorAll('[data-max]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const win = document.getElementById(btn.getAttribute('data-max'));
      if (win) win.classList.toggle('is-maximized');
    });
  });

  // ─────────────────────────────────────────────────────────────────
  // 4. 1:1 macOS LIQUID GLASS DOCK MAGNIFICATION PHYSICS (rAF SMOOTH)
  // ─────────────────────────────────────────────────────────────────
  const dockEl = document.getElementById('macos-dock');
  const dockItems = dockEl ? Array.from(dockEl.querySelectorAll('.dock-item')) : [];

  if (dockEl && dockItems.length > 0) {
    let rafId = null;
    let mouseX = null;

    const renderDockFrame = () => {
      rafId = null;
      if (mouseX === null) return;

      const maxRange = 148;
      const dockRect = dockEl.getBoundingClientRect();
      dockEl.style.setProperty('--dock-mouse-x', `${(mouseX - dockRect.left).toFixed(1)}px`);
      dockEl.style.setProperty('--dock-sheen-op', '1');

      dockItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const dist = Math.abs(mouseX - centerX);

        if (dist < maxRange) {
          const norm = dist / maxRange;
          const wave = Math.cos(norm * (Math.PI / 2));
          const smoothCurve = Math.pow(wave, 1.35);
          const scale = 1 + smoothCurve * 0.56;
          const lift = -smoothCurve * 11;
          item.style.setProperty('--dock-scale', scale.toFixed(3));
          item.style.setProperty('--dock-lift', `${lift.toFixed(1)}px`);
        } else {
          item.style.setProperty('--dock-scale', '1');
          item.style.setProperty('--dock-lift', '0px');
        }
      });
    };

    dockEl.addEventListener('mousemove', (e) => {
      dockEl.classList.remove('is-resetting');
      mouseX = e.clientX;
      if (!rafId) {
        rafId = requestAnimationFrame(renderDockFrame);
      }
    });

    dockEl.addEventListener('mouseleave', () => {
      mouseX = null;
      dockEl.classList.add('is-resetting');
      dockEl.style.setProperty('--dock-sheen-op', '0');
      dockItems.forEach((item) => {
        item.style.setProperty('--dock-scale', '1');
        item.style.setProperty('--dock-lift', '0px');
      });
    });

    dockItems.forEach((item) => {
      const appId = item.getAttribute('data-app');
      const folderShortcut = item.getAttribute('data-folder-shortcut');

      if (appId) {
        item.addEventListener('click', () => {
          const win = document.getElementById(appId);
          if (win && !win.classList.contains('hidden') && !win.classList.contains('is-minimized') && parseInt(win.style.zIndex || '0', 10) === topZ) {
            win.classList.add('is-minimized');
          } else {
            openWindow(appId, true);
          }
        });
      }

      if (folderShortcut) {
        item.addEventListener('click', () => {
          currentFolder = folderShortcut;
          openWindow('win-finder', true);
          renderFinder();
        });
      }
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 5. FINDER FILE DIRECTORY, TRASH BIN & RECOVERY
  // ─────────────────────────────────────────────────────────────────
  let currentFolder = 'all';
  let viewMode = 'grid';
  let searchQuery = '';
  let selectedAssetId = null;

  const finderContent = document.getElementById('finder-content');
  const finderPathTitle = document.getElementById('finder-path-title');
  const finderStatusText = document.getElementById('finder-status-text');
  const finderBreadcrumb = document.getElementById('finder-breadcrumb');
  const finderStorageInfo = document.getElementById('finder-storage-info');
  const dockTrashBadge = document.getElementById('dock-trash-badge');
  const btnRecoverAll = document.getElementById('btn-recover-all');
  const btnEmptyTrash = document.getElementById('btn-empty-trash');

  const moveToTrash = (assetId) => {
    trashedIds.add(assetId);
    saveSandboxState();
    renderAll();
  };

  const recoverAsset = (assetId) => {
    trashedIds.delete(assetId);
    saveSandboxState();
    renderAll();
  };

  const recoverAllTrash = () => {
    trashedIds.clear();
    saveSandboxState();
    renderAll();
  };

  const emptyTrash = () => {
    trashedIds.forEach((id) => purgedIds.add(id));
    trashedIds.clear();
    saveSandboxState();
    renderAll();
  };

  const resetSandbox = () => {
    trashedIds.clear();
    purgedIds.clear();
    saveSandboxState();
    renderAll();
  };

  const updateSidebarCounts = () => {
    const active = getActiveAssets();
    const trashed = getTrashedAssets();

    const setCount = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };

    setCount('count-all', active.length);
    setCount('count-doc-photo', active.filter((a) => a.folder === 'Documentation Photo!').length);
    setCount('count-my-assets', active.filter((a) => a.folder === 'My Assets!').length);
    setCount('count-trash', trashed.length);

    if (dockTrashBadge) {
      dockTrashBadge.textContent = String(trashed.length);
      dockTrashBadge.classList.toggle('hidden', trashed.length === 0);
    }
  };

  const getVisibleAssets = () => {
    let list = currentFolder === 'trash'
      ? getTrashedAssets()
      : getActiveAssets().filter((a) => currentFolder === 'all' || a.folder === currentFolder);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((a) => a.name.toLowerCase().includes(q) || a.folder.toLowerCase().includes(q) || a.type.toLowerCase().includes(q));
    }
    return list;
  };

  const renderFinder = () => {
    if (!finderContent) return;
    updateSidebarCounts();

    document.querySelectorAll('.sidebar-item[data-folder]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-folder') === currentFolder);
    });

    const isTrash = currentFolder === 'trash';
    if (btnRecoverAll) btnRecoverAll.classList.toggle('hidden', !isTrash || getTrashedAssets().length === 0);
    if (btnEmptyTrash) btnEmptyTrash.classList.toggle('hidden', !isTrash || getTrashedAssets().length === 0);

    const folderTitles = {
      all: 'SkyNet HD — All Project Assets',
      'Documentation Photo!': 'SkyNet HD — Documentation Photo!',
      'My Assets!': 'SkyNet HD — My Assets!',
      trash: 'Trash Bin (Virtual Sandbox)',
    };
    if (finderPathTitle) finderPathTitle.textContent = folderTitles[currentFolder] || 'Finder';
    if (finderBreadcrumb) finderBreadcrumb.textContent = isTrash ? '/.Trash/' : `/SkyNet-Solusindo/${currentFolder === 'all' ? '' : currentFolder + '/'}`;

    const items = getVisibleAssets();
    const totalKB = items.reduce((sum, a) => sum + a.sizeKB, 0);
    if (finderStatusText) {
      finderStatusText.textContent = isTrash
        ? `${items.length} file di Trash (aman — tidak memengaruhi website utama)`
        : `Menampilkan ${items.length} file`;
    }
    if (finderStorageInfo) {
      finderStorageInfo.textContent = `${items.length} assets • ${(totalKB / 1024).toFixed(2)} MB`;
    }

    finderContent.innerHTML = '';

    if (items.length === 0) {
      finderContent.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center opacity-65 gap-2 py-12">
          <svg class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          <p class="text-sm font-bold">${isTrash ? 'Trash Bin kosong' : 'Tidak ada aset ditemukan'}</p>
          <p class="text-xs">${isTrash ? 'Hapus aset dari Finder untuk mencoba fitur Trash & Recover.' : 'Gunakan tombol "Restore Default Assets" untuk mengembalikan semua file.'}</p>
        </div>
      `;
      return;
    }

    const container = document.createElement('div');
    container.className = viewMode === 'grid' ? 'asset-grid' : 'flex flex-col';

    items.forEach((asset) => {
      const el = document.createElement('div');
      el.className = viewMode === 'grid' ? 'asset-card' : 'asset-list-row';
      if (selectedAssetId === asset.id) el.classList.add('is-selected');
      el.draggable = !isTrash;

      const actionHtml = isTrash
        ? `<button type="button" class="asset-action-pill recover" data-act="recover">Recover</button>`
        : `<button type="button" class="asset-action-pill" data-act="preview">View</button>
           <button type="button" class="asset-action-pill danger" data-act="trash">Trash</button>`;

      if (viewMode === 'grid') {
        el.innerHTML = `
          <div class="asset-thumb">
            <img src="${asset.path}" alt="${asset.name}" loading="lazy" />
            <div class="asset-quick-actions">${actionHtml}</div>
          </div>
          <div class="min-w-0">
            <p class="text-xs font-semibold truncate">${asset.name}</p>
            <p class="text-[10px] opacity-65 truncate">${asset.folder} • ${asset.sizeKB} KB</p>
          </div>
        `;
      } else {
        el.innerHTML = `
          <div class="flex items-center gap-3 min-w-0">
            <img src="${asset.path}" alt="${asset.name}" class="w-10 h-10 rounded-lg object-cover flex-shrink-0" loading="lazy" />
            <div class="min-w-0">
              <p class="text-xs font-semibold truncate">${asset.name}</p>
              <p class="text-[10px] opacity-65">${asset.folder}</p>
            </div>
          </div>
          <div class="flex items-center gap-3 flex-shrink-0">
            <span class="hidden sm:inline text-[11px] opacity-65">${asset.type}</span>
            <span class="text-[11px] opacity-65 tabular-nums w-16 text-right">${asset.sizeKB} KB</span>
            <div class="flex gap-1.5">${actionHtml}</div>
          </div>
        `;
      }

      el.addEventListener('click', (e) => {
        const actBtn = e.target.closest('[data-act]');
        if (actBtn) {
          e.stopPropagation();
          const act = actBtn.getAttribute('data-act');
          if (act === 'preview') openPreviewAsset(asset.id);
          if (act === 'trash') moveToTrash(asset.id);
          if (act === 'recover') recoverAsset(asset.id);
          return;
        }
        selectedAssetId = asset.id;
        renderFinder();
      });

      el.addEventListener('dblclick', () => openPreviewAsset(asset.id));

      el.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        openContextMenu(e.clientX, e.clientY, asset);
      });

      el.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', asset.id);
      });

      container.appendChild(el);
    });

    finderContent.appendChild(container);
  };

  // Drag-and-Drop onto Trash Dock Icon
  const dockTrashBtn = document.getElementById('dock-trash-btn');
  if (dockTrashBtn) {
    dockTrashBtn.addEventListener('dragover', (e) => {
      e.preventDefault();
      dockTrashBtn.classList.add('drop-ready');
    });
    dockTrashBtn.addEventListener('dragleave', () => {
      dockTrashBtn.classList.remove('drop-ready');
    });
    dockTrashBtn.addEventListener('drop', (e) => {
      e.preventDefault();
      dockTrashBtn.classList.remove('drop-ready');
      const assetId = e.dataTransfer.getData('text/plain');
      if (assetId) moveToTrash(assetId);
    });
  }

  // Sidebar & Desktop Shortcut Controls
  document.querySelectorAll('.sidebar-item[data-folder]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFolder = btn.getAttribute('data-folder');
      renderFinder();
    });
  });

  document.querySelectorAll('.desktop-shortcut[data-open-folder]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFolder = btn.getAttribute('data-open-folder');
      openWindow('win-finder', true);
      renderFinder();
    });
  });

  document.querySelectorAll('.desktop-shortcut[data-open-window]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-open-window');
      if (target === 'holo-lab') openWindow('win-holo-lab', true);
    });
  });

  const finderSearchInput = document.getElementById('finder-search');
  if (finderSearchInput) {
    finderSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderFinder();
    });
  }

  const gridBtn = document.getElementById('view-grid-btn');
  const listBtn = document.getElementById('view-list-btn');
  if (gridBtn && listBtn) {
    gridBtn.addEventListener('click', () => {
      viewMode = 'grid';
      gridBtn.classList.add('bg-white/20');
      gridBtn.classList.remove('opacity-70');
      listBtn.classList.remove('bg-white/20');
      listBtn.classList.add('opacity-70');
      renderFinder();
    });
    listBtn.addEventListener('click', () => {
      viewMode = 'list';
      listBtn.classList.add('bg-white/20');
      listBtn.classList.remove('opacity-70');
      gridBtn.classList.remove('bg-white/20');
      gridBtn.classList.add('opacity-70');
      renderFinder();
    });
  }

  if (btnRecoverAll) btnRecoverAll.addEventListener('click', recoverAllTrash);
  if (btnEmptyTrash) btnEmptyTrash.addEventListener('click', emptyTrash);
  const btnResetSandbox = document.getElementById('btn-reset-sandbox');
  if (btnResetSandbox) btnResetSandbox.addEventListener('click', resetSandbox);

  // ─────────────────────────────────────────────────────────────────
  // 6. PREVIEW.APP (ZOOM, ROTATE, METADATA, NEXT/PREV)
  // ─────────────────────────────────────────────────────────────────
  let currentPreviewId = INITIAL_ASSETS[0].id;
  let previewZoom = 1;
  let previewRotation = 0;

  const previewImg = document.getElementById('preview-img');
  const previewWinTitle = document.getElementById('preview-win-title');
  const previewMetaPath = document.getElementById('preview-meta-path');
  const previewMetaSize = document.getElementById('preview-meta-size');
  const previewMetaDim = document.getElementById('preview-meta-dim');
  const previewZoomLabel = document.getElementById('preview-zoom-label');

  const updatePreviewTransform = () => {
    if (previewImg) {
      previewImg.style.transform = `scale(${previewZoom.toFixed(2)}) rotate(${previewRotation}deg)`;
    }
    if (previewZoomLabel) {
      previewZoomLabel.textContent = `${Math.round(previewZoom * 100)}%`;
    }
  };

  const openPreviewAsset = (assetId) => {
    const asset = INITIAL_ASSETS.find((a) => a.id === assetId);
    if (!asset) return;
    currentPreviewId = asset.id;
    previewZoom = 1;
    previewRotation = 0;
    updatePreviewTransform();

    if (previewWinTitle) previewWinTitle.textContent = `Preview — ${asset.name}`;
    if (previewMetaPath) previewMetaPath.textContent = `${asset.folder}/${asset.name}`;
    if (previewMetaSize) previewMetaSize.textContent = `${asset.sizeKB} KB`;
    if (previewMetaDim) previewMetaDim.textContent = 'Memuat...';

    if (previewImg) {
      previewImg.onload = () => {
        if (previewMetaDim) previewMetaDim.textContent = `${previewImg.naturalWidth} × ${previewImg.naturalHeight} px`;
      };
      previewImg.src = asset.path;
    }

    openWindow('win-preview', true);
  };

  document.getElementById('preview-zoom-in')?.addEventListener('click', () => {
    previewZoom = Math.min(2.4, previewZoom + 0.2);
    updatePreviewTransform();
  });
  document.getElementById('preview-zoom-out')?.addEventListener('click', () => {
    previewZoom = Math.max(0.4, previewZoom - 0.2);
    updatePreviewTransform();
  });
  document.getElementById('preview-rotate-btn')?.addEventListener('click', () => {
    previewRotation = (previewRotation + 90) % 360;
    updatePreviewTransform();
  });
  document.getElementById('preview-trash-btn')?.addEventListener('click', () => {
    moveToTrash(currentPreviewId);
    const active = getActiveAssets();
    if (active.length > 0) openPreviewAsset(active[0].id);
    else document.getElementById('win-preview')?.classList.add('hidden');
  });

  const cyclePreview = (dir) => {
    const pool = getActiveAssets();
    if (pool.length === 0) return;
    const idx = pool.findIndex((a) => a.id === currentPreviewId);
    const nextIdx = idx === -1 ? 0 : (idx + dir + pool.length) % pool.length;
    openPreviewAsset(pool[nextIdx].id);
  };
  document.getElementById('preview-prev-btn')?.addEventListener('click', () => cyclePreview(-1));
  document.getElementById('preview-next-btn')?.addEventListener('click', () => cyclePreview(1));

  // ─────────────────────────────────────────────────────────────────
  // 7. PHOTOS CONTACT SHEET WINDOW
  // ─────────────────────────────────────────────────────────────────
  const photosGrid = document.getElementById('photos-grid');
  const photosCount = document.getElementById('photos-count');

  const renderPhotos = () => {
    if (!photosGrid) return;
    const active = getActiveAssets();
    if (photosCount) photosCount.textContent = `${active.length} assets`;
    photosGrid.innerHTML = '';

    active.forEach((asset) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'group relative aspect-square rounded-xl overflow-hidden bg-black/20 border border-white/15 text-left';
      card.innerHTML = `
        <img src="${asset.path}" alt="${asset.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
        <div class="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <p class="text-[10px] font-bold text-white truncate">${asset.name}</p>
          <p class="text-[9px] text-slate-300 truncate">${asset.folder}</p>
        </div>
      `;
      card.addEventListener('click', () => openPreviewAsset(asset.id));
      photosGrid.appendChild(card);
    });
  };

  // ─────────────────────────────────────────────────────────────────
  // 8. CONTEXT MENU
  // ─────────────────────────────────────────────────────────────────
  const ctxMenu = document.getElementById('mac-context-menu');
  let ctxTargetAsset = null;

  const openContextMenu = (x, y, asset) => {
    if (!ctxMenu) return;
    ctxTargetAsset = asset;
    const isTrashed = trashedIds.has(asset.id);
    document.getElementById('ctx-trash')?.classList.toggle('hidden', isTrashed);
    document.getElementById('ctx-restore')?.classList.toggle('hidden', !isTrashed);

    ctxMenu.style.left = `${Math.min(x, window.innerWidth - 190)}px`;
    ctxMenu.style.top = `${Math.min(y, window.innerHeight - 150)}px`;
    ctxMenu.classList.remove('hidden');
  };

  document.addEventListener('click', () => {
    ctxMenu?.classList.add('hidden');
  });

  document.getElementById('ctx-preview')?.addEventListener('click', () => {
    if (ctxTargetAsset) openPreviewAsset(ctxTargetAsset.id);
  });
  document.getElementById('ctx-holo')?.addEventListener('click', () => {
    openWindow('win-holo-lab', true);
  });
  document.getElementById('ctx-trash')?.addEventListener('click', () => {
    if (ctxTargetAsset) moveToTrash(ctxTargetAsset.id);
  });
  document.getElementById('ctx-restore')?.addEventListener('click', () => {
    if (ctxTargetAsset) recoverAsset(ctxTargetAsset.id);
  });

  // ─────────────────────────────────────────────────────────────────
  // 9. HOLO STUDIO 3D CARD PLAYGROUND (Card Work.png & by Virillos.png)
  // ─────────────────────────────────────────────────────────────────
  const sbHoloCard = document.getElementById('sb-holo-card');
  const sbHoloIntensity = document.getElementById('sb-holo-intensity');
  if (sbHoloCard) {
    let flipped = false;
    let dragging = false;
    let moved = false;
    let sx = 0, sy = 0;
    let rx = 0, ry = 0;

    const updateHolo = () => {
      sbHoloCard.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${((flipped ? 180 : 0) + ry).toFixed(1)}deg)`;
    };

    sbHoloCard.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      sx = e.clientX;
      sy = e.clientY;
      sbHoloCard.classList.add('is-dragging');
      sbHoloCard.setPointerCapture(e.pointerId);
    });

    sbHoloCard.addEventListener('pointermove', (e) => {
      const rect = sbHoloCard.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      sbHoloCard.querySelectorAll('.sb-holo-overlay').forEach((ov) => {
        ov.style.setProperty('--sb-holo-x', `${px.toFixed(1)}%`);
        ov.style.setProperty('--sb-holo-y', `${py.toFixed(1)}%`);
      });

      if (dragging) {
        const dx = e.clientX - sx;
        const dy = e.clientY - sy;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
        ry += dx * 0.5;
        rx -= dy * 0.5;
        sx = e.clientX;
        sy = e.clientY;
        updateHolo();
      }
    });

    sbHoloCard.addEventListener('pointerup', () => {
      dragging = false;
      sbHoloCard.classList.remove('is-dragging');
      if (!moved) {
        flipped = !flipped;
        rx = 0;
        ry = 0;
        updateHolo();
      }
    });

    document.getElementById('sb-holo-flip-btn')?.addEventListener('click', () => {
      flipped = !flipped;
      rx = 0;
      ry = 0;
      updateHolo();
    });
    document.getElementById('sb-holo-reset-btn')?.addEventListener('click', () => {
      flipped = false;
      rx = 0;
      ry = 0;
      updateHolo();
    });
    sbHoloIntensity?.addEventListener('input', (e) => {
      const op = (parseInt(e.target.value, 10) / 100).toFixed(2);
      sbHoloCard.querySelectorAll('.sb-holo-overlay').forEach((ov) => {
        ov.style.setProperty('--sb-holo-op', op);
      });
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 10. INTERACTIVE VIRTUAL TERMINAL SHELL
  // ─────────────────────────────────────────────────────────────────
  const termOut = document.getElementById('terminal-output');
  const termForm = document.getElementById('terminal-form');
  const termInput = document.getElementById('terminal-input');

  const logTerm = (html) => {
    if (!termOut) return;
    const div = document.createElement('div');
    div.innerHTML = html;
    termOut.appendChild(div);
    const body = document.getElementById('terminal-body');
    if (body) body.scrollTop = body.scrollHeight;
  };

  logTerm('<span class="text-slate-400">SkyNet OS Virtual Shell v2.1 — Ketik <strong class="text-white">help</strong> untuk daftar perintah.</span>');

  if (termForm && termInput) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = termInput.value.trim();
      if (!raw) return;
      logTerm(`<span class="text-sky-400">virillos@skynet ~ %</span> <span class="text-white">${raw}</span>`);
      termInput.value = '';

      const [cmd, ...rest] = raw.split(/\s+/);
      const arg = rest.join(' ');

      switch (cmd.toLowerCase()) {
        case 'help':
          logTerm('<div class="text-slate-300">Perintah: <span class="text-emerald-300">ls</span>, <span class="text-emerald-300">tree</span>, <span class="text-emerald-300">open &lt;nama&gt;</span>, <span class="text-emerald-300">rm &lt;nama&gt;</span>, <span class="text-emerald-300">restore &lt;nama|all&gt;</span>, <span class="text-emerald-300">trash</span>, <span class="text-emerald-300">reset</span>, <span class="text-emerald-300">neofetch</span>, <span class="text-emerald-300">clear</span>, <span class="text-emerald-300">exit</span></div>');
          break;
        case 'ls': {
          const active = getActiveAssets();
          const filtered = arg ? active.filter((a) => a.folder.toLowerCase().includes(arg.toLowerCase())) : active;
          if (filtered.length === 0) logTerm('<span class="text-amber-300">(kosong)</span>');
          else logTerm(filtered.map((a) => `<span class="inline-block mr-4 text-slate-200">${a.folder}/${a.name}</span>`).join(''));
          break;
        }
        case 'tree':
          ['Documentation Photo!', 'My Assets!'].forEach((dir) => {
            const list = getActiveAssets().filter((a) => a.folder === dir);
            logTerm(`<span class="text-sky-300 font-bold">📁 ${dir}/</span> (${list.length})`);
            list.forEach((f) => logTerm(`  ├─ ${f.name} <span class="text-slate-500">(${f.sizeKB} KB)</span>`));
          });
          break;
        case 'open': {
          const found = getActiveAssets().find((a) => a.name.toLowerCase().includes(arg.toLowerCase()));
          if (!found) logTerm(`<span class="text-rose-400">File "${arg}" tidak ditemukan di direktori aktif.</span>`);
          else {
            openPreviewAsset(found.id);
            logTerm(`<span class="text-emerald-400">Membuka Preview: ${found.folder}/${found.name}</span>`);
          }
          break;
        }
        case 'rm': {
          const found = getActiveAssets().find((a) => a.name.toLowerCase().includes(arg.toLowerCase()));
          if (!found) logTerm(`<span class="text-rose-400">File "${arg}" tidak ditemukan.</span>`);
          else {
            moveToTrash(found.id);
            logTerm(`<span class="text-amber-300">Dipindahkan ke Trash (virtual): ${found.folder}/${found.name}</span>`);
          }
          break;
        }
        case 'restore': {
          if (arg.toLowerCase() === 'all') {
            recoverAllTrash();
            logTerm('<span class="text-emerald-400">Semua file di Trash dipulihkan.</span>');
          } else {
            const found = getTrashedAssets().find((a) => a.name.toLowerCase().includes(arg.toLowerCase()));
            if (!found) logTerm(`<span class="text-rose-400">"${arg}" tidak ada di Trash.</span>`);
            else {
              recoverAsset(found.id);
              logTerm(`<span class="text-emerald-400">Dipulihkan: ${found.folder}/${found.name}</span>`);
            }
          }
          break;
        }
        case 'trash':
          currentFolder = 'trash';
          openWindow('win-finder', true);
          renderFinder();
          logTerm(`<span class="text-slate-300">Isi Trash: ${getTrashedAssets().length} file.</span>`);
          break;
        case 'reset':
          resetSandbox();
          logTerm('<span class="text-emerald-400">Sandbox dikembalikan ke kondisi awal (15 aset aktif).</span>');
          break;
        case 'neofetch':
          logTerm('<div class="text-sky-300">SkyNet OS Liquid Glass • Host: Surakarta • Assets: 15 Files • Mode: Virtual Safe</div>');
          break;
        case 'clear':
          if (termOut) termOut.innerHTML = '';
          break;
        case 'exit':
          window.location.href = 'index.html';
          break;
        default:
          logTerm(`<span class="text-rose-400">zsh: command not found: ${cmd}</span>`);
      }
    });
  }

  // ─────────────────────────────────────────────────────────────────
  // 11. SPOTLIGHT SEARCH (CTRL+K / CMD+K) & MENU ACTIONS
  // ─────────────────────────────────────────────────────────────────
  const spotlightModal = document.getElementById('spotlight-modal');
  const spotlightInput = document.getElementById('spotlight-input');
  const spotlightResults = document.getElementById('spotlight-results');

  const renderSpotlight = (q = '') => {
    if (!spotlightResults) return;
    const query = q.trim().toLowerCase();
    const matches = getActiveAssets().filter(
      (a) => !query || a.name.toLowerCase().includes(query) || a.folder.toLowerCase().includes(query)
    ).slice(0, 8);

    spotlightResults.innerHTML = '';
    matches.forEach((asset) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-sky-500/25 text-left transition-colors';
      row.innerHTML = `
        <div class="flex items-center gap-3 min-w-0">
          <img src="${asset.path}" alt="${asset.name}" class="w-8 h-8 rounded-lg object-cover" />
          <div class="min-w-0">
            <p class="text-xs font-bold truncate">${asset.name}</p>
            <p class="text-[10px] opacity-65">${asset.folder}</p>
          </div>
        </div>
        <span class="text-[10px] font-semibold opacity-60">${asset.sizeKB} KB</span>
      `;
      row.addEventListener('click', () => {
        spotlightModal.classList.add('hidden');
        spotlightModal.classList.remove('flex');
        openPreviewAsset(asset.id);
      });
      spotlightResults.appendChild(row);
    });
  };

  const openSpotlight = () => {
    if (!spotlightModal) return;
    spotlightModal.classList.remove('hidden');
    spotlightModal.classList.add('flex');
    if (spotlightInput) {
      spotlightInput.value = '';
      spotlightInput.focus();
    }
    renderSpotlight('');
  };

  document.getElementById('menubar-spotlight-btn')?.addEventListener('click', openSpotlight);
  spotlightInput?.addEventListener('input', (e) => renderSpotlight(e.target.value));
  spotlightModal?.addEventListener('click', (e) => {
    if (e.target === spotlightModal) {
      spotlightModal.classList.add('hidden');
      spotlightModal.classList.remove('flex');
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSpotlight();
    }
    if (e.key === 'Escape' && spotlightModal && !spotlightModal.classList.contains('hidden')) {
      spotlightModal.classList.add('hidden');
      spotlightModal.classList.remove('flex');
    }
  });

  document.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.getAttribute('data-action');
      if (act === 'new-finder') openWindow('win-finder', true);
      if (act === 'spotlight') openSpotlight();
      if (act === 'reset-sandbox') resetSandbox();
      if (act === 'open-notes') openWindow('win-notes', true);
    });
  });

  // Initial Render
  const renderAll = () => {
    renderFinder();
    renderPhotos();
  };

  renderAll();
  updateDockIndicators();
});