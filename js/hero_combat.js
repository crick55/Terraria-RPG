// =========================================================
// MODULE DÉDIÉ : CHOIX DU HÉROS, HITBOX & ARMES DE COMBAT
// =========================================================
const HeroCombat = (() => {
    const SPECIAL_CONFIG = {
    timio: { cooldown: 650, animKey: 'special', texKey: 'timio_special' },
    celes: { cooldown: 260, animKey: 'action', texKey: 'celes_ice_bolt' },
    galathea: { cooldown: 700, animKey: 'special', texKey: 'galathea_special' }
  };

  const HERO_CHOICES = [
    {
      key: 'timio',
      frame: 0,
      name: 'TIMIO',
      weapon: 'Pointes à chaîne',
      range: 'Portée : courte',
      power: 'Puissant à proximité',
      color: '#72efdd'
    },
    {
      key: 'celes',
      frame: 2,
      name: 'CÉLÈS',
      weapon: 'Dague',
      range: 'Portée : moyenne',
      power: 'Attaque forte de près mais \nperd en puissance avec la distance',
      color: '#e0aaff'
    },
    {
      key: 'galathea',
      frame: 1,
      name: 'GALATHÉA',
      weapon: 'Arbalète',
      range: 'Portée : longue',
      power: 'Tir sûr à distance',
      color: '#ff9ebb'
    }
  ];

  function safeSfx(fnName) {
    try {
      if (typeof sfx !== 'undefined' && sfx && typeof sfx[fnName] === 'function') {
        sfx[fnName]();
      }
    } catch (e) {}
  }

  function ensureWeaponTextures(scene) {
    if (!scene || !scene.textures) return;

        // Maillon argenté de face (10x6) avec centre creux transparent
    if (!scene.textures.exists('chain_link_flat')) {
      const cFlat = document.createElement('canvas');
      cFlat.width = 10;
      cFlat.height = 6;
      const ctx = cFlat.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      ctx.fillStyle = '#141024';
      ctx.fillRect(2, 0, 6, 1);
      ctx.fillRect(1, 1, 1, 1);
      ctx.fillRect(8, 1, 1, 1);
      ctx.fillRect(0, 2, 1, 2);
      ctx.fillRect(9, 2, 1, 2);
      ctx.fillRect(1, 4, 1, 1);
      ctx.fillRect(8, 4, 1, 1);
      ctx.fillRect(2, 5, 6, 1);

      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(2, 1, 4, 1);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(6, 1, 2, 1);

      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(1, 2, 1, 1);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(1, 3, 1, 1);
      ctx.fillRect(8, 2, 1, 1);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(8, 3, 1, 1);

      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(2, 4, 3, 1);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(5, 4, 3, 1);

      scene.textures.addCanvas('chain_link_flat', cFlat);
      scene.textures.get('chain_link_flat').setFilter(Phaser.Textures.FilterMode.NEAREST);
    }

    // Maillon de profil (7x4) emboîté entre deux anneaux creux
    if (!scene.textures.exists('chain_link_edge')) {
      const cEdge = document.createElement('canvas');
      cEdge.width = 7;
      cEdge.height = 4;
      const ctx = cEdge.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      ctx.fillStyle = '#141024';
      ctx.fillRect(1, 0, 5, 1);
      ctx.fillRect(0, 1, 1, 2);
      ctx.fillRect(6, 1, 1, 2);
      ctx.fillRect(1, 3, 5, 1);

      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(1, 1, 4, 1);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(5, 1, 1, 1);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(1, 2, 3, 1);
      ctx.fillStyle = '#475569';
      ctx.fillRect(4, 2, 2, 1);

      scene.textures.addCanvas('chain_link_edge', cEdge);
      scene.textures.get('chain_link_edge').setFilter(Phaser.Textures.FilterMode.NEAREST);
    }

    // Petite virole dorée aux extrémités (gant et base de la pointe)
    if (!scene.textures.exists('chain_link_accent')) {
      const cAcc = document.createElement('canvas');
      cAcc.width = 6;
      cAcc.height = 4;
      const ctx = cAcc.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      ctx.fillStyle = '#1a0f1c';
      ctx.fillRect(1, 0, 4, 1);
      ctx.fillRect(0, 1, 1, 2);
      ctx.fillRect(5, 1, 1, 2);
      ctx.fillRect(1, 3, 4, 1);

      ctx.fillStyle = '#ffe66d';
      ctx.fillRect(1, 1, 2, 1);
      ctx.fillStyle = '#ffbe0b';
      ctx.fillRect(3, 1, 2, 1);
      ctx.fillStyle = '#d98a1c';
      ctx.fillRect(1, 2, 3, 1);
      ctx.fillStyle = '#9c5a0d';
      ctx.fillRect(4, 2, 1, 1);

      scene.textures.addCanvas('chain_link_accent', cAcc);
      scene.textures.get('chain_link_accent').setFilter(Phaser.Textures.FilterMode.NEAREST);
    }

    // Pointe effilée barbelée à rubis facetté (24x12)
    if (!scene.textures.exists('chain_tip_ruby')) {
      const cTip = document.createElement('canvas');
      cTip.width = 24;
      cTip.height = 12;
      const ctx = cTip.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      ctx.fillStyle = '#141024';
      ctx.fillRect(0, 4, 4, 4);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(1, 5, 2, 1);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(1, 6, 2, 1);

      ctx.fillStyle = '#141024';
      ctx.beginPath();
      ctx.moveTo(5, 2);
      ctx.lineTo(11, 3);
      ctx.lineTo(24, 6);
      ctx.lineTo(11, 9);
      ctx.lineTo(5, 10);
      ctx.lineTo(6, 6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(6, 3);
      ctx.lineTo(22, 6);
      ctx.lineTo(7, 6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.moveTo(7, 6);
      ctx.lineTo(22, 6);
      ctx.lineTo(6, 9);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(12, 5, 8, 1);

      ctx.fillStyle = '#1a0f1c';
      ctx.fillRect(3, 3, 3, 6);
      ctx.fillStyle = '#ffe66d';
      ctx.fillRect(4, 4, 1, 2);
      ctx.fillStyle = '#d98a1c';
      ctx.fillRect(4, 6, 1, 2);

      ctx.fillStyle = '#2b0512';
      ctx.fillRect(7, 4, 4, 4);
      ctx.fillStyle = '#ff1654';
      ctx.fillRect(8, 5, 2, 2);
      ctx.fillStyle = '#ff758f';
      ctx.fillRect(9, 5, 1, 1);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(8, 5, 1, 1);

      scene.textures.addCanvas('chain_tip_ruby', cTip);
      scene.textures.get('chain_tip_ruby').setFilter(Phaser.Textures.FilterMode.NEAREST);
    }


    if (!scene.textures.exists('crossbow_bolt')) {
      const cBolt = document.createElement('canvas');
      cBolt.width = 26;
      cBolt.height = 10;
      const ctx = cBolt.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      ctx.fillStyle = '#120e1c';
      ctx.fillRect(1, 3, 18, 4);

      ctx.fillStyle = '#ff758f';
      ctx.fillRect(0, 1, 5, 2);
      ctx.fillRect(0, 7, 5, 2);
      ctx.fillStyle = '#ffd6e0';
      ctx.fillRect(1, 1, 3, 1);
      ctx.fillRect(1, 7, 3, 1);

      ctx.fillStyle = '#b07d4f';
      ctx.fillRect(2, 4, 16, 2);
      ctx.fillStyle = '#deb080';
      ctx.fillRect(2, 4, 16, 1);

      ctx.fillStyle = '#120e1c';
      ctx.beginPath();
      ctx.moveTo(17, 1);
      ctx.lineTo(26, 5);
      ctx.lineTo(17, 9);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(18, 2);
      ctx.lineTo(24, 5);
      ctx.lineTo(18, 5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.moveTo(18, 5);
      ctx.lineTo(24, 5);
      ctx.lineTo(18, 8);
      ctx.closePath();
      ctx.fill();

      scene.textures.addCanvas('crossbow_bolt', cBolt);
      scene.textures.get('crossbow_bolt').setFilter(Phaser.Textures.FilterMode.NEAREST);
    }

    if (!scene.textures.exists('celes_dagger')) {
      const cDag = document.createElement('canvas');
      cDag.width = 24;
      cDag.height = 12;
      const ctx = cDag.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      ctx.fillStyle = '#140c24';
      ctx.fillRect(0, 4, 4, 4);
      ctx.fillStyle = '#e0aaff';
      ctx.fillRect(1, 5, 2, 2);

      ctx.fillStyle = '#4a1d6e';
      ctx.fillRect(3, 5, 4, 2);

      ctx.fillStyle = '#140c24';
      ctx.fillRect(6, 2, 4, 8);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(7, 3, 2, 6);

      ctx.fillStyle = '#140c24';
      ctx.beginPath();
      ctx.moveTo(9, 3);
      ctx.lineTo(24, 6);
      ctx.lineTo(9, 9);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(10, 4);
      ctx.lineTo(22, 6);
      ctx.lineTo(10, 6);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(10, 6);
      ctx.lineTo(22, 6);
      ctx.lineTo(10, 8);
      ctx.closePath();
      ctx.fill();

      scene.textures.addCanvas('celes_dagger', cDag);
      scene.textures.get('celes_dagger').setFilter(Phaser.Textures.FilterMode.NEAREST);
    }
  }

  function init(scene, options = {}) {
    ensureWeaponTextures(scene);
    const st = scene.levelState || (scene.levelState = {});
    st.selectedHero = null;
    st.heroChosen = false;
    st.lastAttackTime = 0;
    st.projectiles = st.projectiles || scene.physics.add.group();
    st.chainGraphics = null;
    st.chainLinks = [];
    st.chainTipSprite = null;
    st.activeChainAnimUntil = 0;

    st.combatOptions = {
      defaultTargetHeight: options.defaultTargetHeight || 74,
      timioTargetHeight: options.timioTargetHeight || 74,
      keepOriginBottom: !!options.keepOriginBottom
    };

    const cleanup = () => clearChainVisual(scene);
    scene.events.once('shutdown', cleanup);
    scene.events.once('destroy', cleanup);
    return st;
  }

  function getBodyMetrics(player) {
    const fallbackBottom = player.y;
    const fallbackH = Math.max(40, player.displayHeight || player.height || 114);
    const bodyW = player.body && player.body.width > 0 ? player.body.width : 36;
    const bodyH = player.body && player.body.height > 0 ? player.body.height : fallbackH * 0.85;
    const bodyBottom = player.body && typeof player.body.bottom === 'number' && player.body.bottom > 0
      ? player.body.bottom
      : fallbackBottom;
    const bodyTop = bodyBottom - bodyH;
    const weaponY = Math.round(bodyTop + bodyH * 0.42);

    return { bodyW, bodyH, bodyBottom, bodyTop, weaponY };
  }

  function applyHero(scene, choiceOrKey) {
    if (!scene || !scene.player) return null;
    const st = scene.levelState || (scene.levelState = {});
    const opts = st.combatOptions || {};
    const choice = typeof choiceOrKey === 'string'
      ? (HERO_CHOICES.find((c) => c.key === choiceOrKey) || HERO_CHOICES[0])
      : (choiceOrKey || HERO_CHOICES[0]);

    const prevBottom = scene.player.body && scene.player.body.bottom > 0
      ? scene.player.body.bottom
      : scene.player.y;

    st.selectedHero = choice.key;
    st.heroChosen = true;
    scene.selectedHeroId = choice.key;
    scene.activeHeroKey = choice.key;

    if (typeof scene.applyHeroScaleAndHitbox === 'function') {
      try {
        scene.applyHeroScaleAndHitbox(choice.key);
      } catch (e) {}
    }

    const targetHeight = choice.key === 'timio'
      ? (opts.timioTargetHeight || 74)
      : (opts.defaultTargetHeight || 74);


    if (typeof fitSpriteHeight === 'function') {
      try {
        fitSpriteHeight(scene.player, targetHeight);
      } catch (e) {}
    }

    if (opts.keepOriginBottom && typeof scene.player.setOrigin === 'function') {
      scene.player.setOrigin(0.5, 1);
    }

    const texKey = typeof scene.resolveSpriteKey === 'function'
      ? scene.resolveSpriteKey(choice.key)
      : choice.key;
        const pw = Math.max(24, scene.player.width || 48);
    const ph = Math.max(32, scene.player.height || 64);
    const m = (typeof SPRITE_BODY_METRICS !== 'undefined') ? SPRITE_BODY_METRICS[texKey] : null;

    if (scene.player.body) {
      if (m) {
        const hitW = Math.max(24, m.bodyW * 0.56);
        scene.player.body.setSize(hitW, Math.max(20, m.bodyH));
        scene.player.body.setOffset((pw - hitW) / 2, m.minY);
      } else {
        const footRatio = typeof getSpriteFootRatio === 'function'
          ? getSpriteFootRatio(scene, texKey, 0)
          : 0.92;
        const offsetY = ph * 0.08;
        const boxH = Math.max(20, ph * footRatio - offsetY);
        scene.player.body.setSize(pw * 0.34, boxH);
        scene.player.body.setOffset(pw * 0.33, offsetY);
      }
    }


    if (opts.keepOriginBottom && Number.isFinite(prevBottom)) {
      scene.player.y = prevBottom;
    }

    if (scene.heroNameText && typeof scene.heroNameText.setText === 'function') {
      try {
        scene.heroNameText.setText(choice.name);
      } catch (e) {}
    }
    if (
      scene.heroPortrait &&
      scene.heroPortrait.scene &&
      scene.heroPortrait.texture &&
      scene.textures &&
      scene.textures.exists('portraits')
    ) {
      try {
        scene.heroPortrait.setTexture('portraits', choice.frame);
        if (typeof HUD_PORTRAIT_TARGET_H !== 'undefined' && typeof fitSpriteHeight === 'function') {
          fitSpriteHeight(scene.heroPortrait, HUD_PORTRAIT_TARGET_H);
        }
      } catch (e) {}
    }
    if (typeof scene.setActionButtonVisible === 'function') {
      try {
        scene.setActionButtonVisible(true);
      } catch (e) {}
    }

    return choice;
  }

  function openSelectionModal(scene, onSelected, modalCfg = {}) {
    if (!scene) return;

    // Nettoie une éventuelle ancienne modale encore ouverte
    if (scene._heroModalCleanup) {
      try { scene._heroModalCleanup(); } catch (e) {}
      scene._heroModalCleanup = null;
    }

    const gw = typeof GAME_WIDTH !== 'undefined' ? GAME_WIDTH : scene.scale.width;
    const gh = typeof GAME_HEIGHT !== 'undefined' ? GAME_HEIGHT : scene.scale.height;
    const cx = gw / 2;
    const cy = gh / 2;
    const group = scene.add.container(0, 0).setScrollFactor(0).setDepth(modalCfg.depth || 115);

    const backdrop = scene.add.rectangle(cx, cy, gw, gh, 0x05030d, 0.86);
    const panel = makeHDPanel(scene, cx, cy, 760, 326, {
      topColor: '#191038',
      bottomColor: '#0b061c',
      borderColor: '#ffbe0b',
      borderWidth: 2.5,
      radius: 16,
      alpha: 0.98
    });

    const title = makeSharpText(
      scene,
      cx,
      cy - 130,
      modalCfg.title || "CHOISIS TON HÉROS POUR L'ENTRAÎNEMENT",
      {
        isTitle: true,
        fontSize: '20px',
        color: '#72efdd'
      }
    ).setOrigin(0.5);

    const navHint = makeSharpText(
      scene,
      cx,
      cy + 140,
      '◀ ▶ / Stick : Choisir   •   × / Entrée / Clic : Valider',
      { fontSize: '12px', fontStyle: 'bold', color: '#ffd166' }
    ).setOrigin(0.5);

    group.add([backdrop, panel, title, navHint]);

    let selectedIndex = 0;
    let closed = false;
    const openedAt = performance.now();
    let lastConfirmAt = openedAt;
    const cardContainers = [];

    const positions = [cx - 235, cx, cx + 235];

    const updateSelectionHighlight = () => {
      cardContainers.forEach((item, idx) => {
        const isSelected = idx === selectedIndex;
        item.container.setScale(isSelected ? 1.05 : 0.97);
        item.glowRing.setVisible(isSelected);
      });
    };

    const cleanupModalListeners = () => {
      window.removeEventListener('keydown', onKeyDown);
      if (pollTimer && typeof pollTimer.remove === 'function') {
        try {
          pollTimer.remove(false);
        } catch (e) {}
      }
    };

    const forceCloseModal = () => {
      if (closed) return;
      closed = true;
      cleanupModalListeners();
      try {
        if (group && group.scene) {
          group.destroy();
        }
      } catch (e) {}
      scene._heroModalCleanup = null;
    };

    scene._heroModalCleanup = forceCloseModal;
    scene.events.once('shutdown', forceCloseModal);

    const confirmChoice = (idx) => {
      if (closed) return;
      closed = true;
      cleanupModalListeners();
      scene.events.off('shutdown', forceCloseModal);
      scene._heroModalCleanup = null;
      safeSfx('init');
      safeSfx('switchOn');

      const chosen = HERO_CHOICES[idx] || HERO_CHOICES[0];

      try {
        if (group && group.scene) {
          group.destroy();
        }
      } catch (e) {}

      try {
        applyHero(scene, chosen);
      } catch (e) {
        if (scene.levelState) {
          scene.levelState.selectedHero = chosen.key;
          scene.levelState.heroChosen = true;
        }
      }

      if (typeof onSelected === 'function') {
        try {
          onSelected(chosen);
        } catch (e) {}
      }
    };

    HERO_CHOICES.forEach((ch, idx) => {
      const cardContainer = scene.add.container(positions[idx], cy + 12);

      const glowRing = makeHDPanel(scene, 0, 0, 224, 222, {
        topColor: '#3a2473',
        bottomColor: '#1f1242',
        borderColor: '#ffbe0b',
        borderWidth: 3.5,
        radius: 14,
        alpha: 1
      });

      const card = makeHDPanel(scene, 0, 0, 214, 212, {
        topColor: '#25194d',
        bottomColor: '#130c2b',
        borderColor: ch.color,
        borderWidth: 2,
        radius: 12,
        alpha: 0.96
      }).setInteractive({ useHandCursor: true });

      const portrait = fitSpriteHeight(scene.add.sprite(0, -64, 'portraits', ch.frame), 54);
      const nameTxt = makeSharpText(scene, 0, -20, ch.name, {
        fontSize: '15px', fontStyle: 'bold', color: ch.color
      }).setOrigin(0.5);

      const detailsTxt = makeSharpText(
        scene,
        0,
        36,
        `Arme : ${ch.weapon}\n${ch.range}\n${ch.power}`,
        {
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#ffffff',
          align: 'center',
          lineSpacing: 4,
          wordWrap: { width: 185, useAdvancedWrap: true }
        }
      ).setOrigin(0.5);

      card.on('pointerover', () => {
        if (selectedIndex !== idx) {
          selectedIndex = idx;
          safeSfx('blip');
          updateSelectionHighlight();
        }
      });

      card.on('pointerup', () => confirmChoice(idx));

      cardContainer.add([glowRing, card, portrait, nameTxt, detailsTxt]);
      group.add(cardContainer);
      cardContainers.push({ container: cardContainer, glowRing });
    });

    updateSelectionHighlight();

    const onKeyDown = (e) => {
      if (closed || scene.isPaused) return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'KeyQ') {
        e.preventDefault();
        selectedIndex = (selectedIndex + HERO_CHOICES.length - 1) % HERO_CHOICES.length;
        safeSfx('blip');
        updateSelectionHighlight();
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % HERO_CHOICES.length;
        safeSfx('blip');
        updateSelectionHighlight();
      } else if (e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyE') {
        if (performance.now() - openedAt < 250) return;
        e.preventDefault();
        confirmChoice(selectedIndex);
      }
    };
    window.addEventListener('keydown', onKeyDown);

        let prevLeft = false;
    let prevRight = false;
    let lastNavAt = 0;
    let confirmReleasedOnce = false;

    const pollTimer = scene.time.addEvent({
      delay: 30,
      loop: true,
      callback: () => {
        if (closed || !scene.sys || !scene.sys.isActive()) {
          cleanupModalListeners();
          return;
        }
        if (scene.isPaused) return;

        const pads = navigator.getGamepads ? navigator.getGamepads() : [];
        let pad = null;
        for (let i = 0; i < pads.length; i++) {
          if (pads[i] && pads[i].connected) {
            pad = pads[i];
            break;
          }
        }
        if (!pad) return;

        const nowPerf = performance.now();
        const axisX = pad.axes && pad.axes.length > 0 ? pad.axes[0] : 0;
        const dpadLeft = !!(pad.buttons[14] && pad.buttons[14].pressed);
        const dpadRight = !!(pad.buttons[15] && pad.buttons[15].pressed);
        const leftNow = dpadLeft || axisX < -0.55;
        const rightNow = dpadRight || axisX > 0.55;
        const confirmNow = !!(
          (pad.buttons[0] && pad.buttons[0].pressed) ||
          (pad.buttons[1] && pad.buttons[1].pressed) ||
          (pad.buttons[2] && pad.buttons[2].pressed) ||
          (pad.buttons[3] && pad.buttons[3].pressed)
        );

        if (leftNow && (!prevLeft || nowPerf - lastNavAt > 240)) {
          lastNavAt = nowPerf;
          selectedIndex = (selectedIndex + HERO_CHOICES.length - 1) % HERO_CHOICES.length;
          safeSfx('blip');
          updateSelectionHighlight();
        } else if (rightNow && (!prevRight || nowPerf - lastNavAt > 240)) {
          lastNavAt = nowPerf;
          selectedIndex = (selectedIndex + 1) % HERO_CHOICES.length;
          safeSfx('blip');
          updateSelectionHighlight();
        }

        if (!confirmNow) {
          confirmReleasedOnce = true;
        } else if (confirmReleasedOnce && nowPerf - openedAt > 350 && nowPerf - lastConfirmAt > 260) {
          lastConfirmAt = nowPerf;
          confirmChoice(selectedIndex);
          return;
        }

        prevLeft = leftNow;
        prevRight = rightNow;
      }
    });
  }

    function clearChainVisual(scene) {
    const st = scene && scene.levelState;
    if (!st) return;
    st.activeChainAnimUntil = 0;
    if (st.chainGraphics) {
      try { st.chainGraphics.destroy(); } catch (e) {}
      st.chainGraphics = null;
    }
    if (st.chainLinks && st.chainLinks.length) {
      st.chainLinks.forEach((lnk) => {
        try { if (lnk && lnk.destroy) lnk.destroy(); } catch (e) {}
      });
      st.chainLinks = [];
    }
    if (st.chainTipSprite) {
      try { st.chainTipSprite.destroy(); } catch (e) {}
      st.chainTipSprite = null;
    }
  }

  function drawFineChain(scene, gfx, x0, y0, x1, y1, whipAmp, dir = 1, progress = 0.5) {
    const st = scene && scene.levelState;
    if (!st) return;

    const dx = x1 - x0;
    const dy = y1 - y0;
    const totalLen = Math.hypot(dx, dy);

    if (gfx && gfx.active) {
      gfx.clear();
      if (totalLen >= 8) {
        const shimmerAlpha = Math.max(0.08, (1 - progress) * 0.28);
        gfx.lineStyle(1.4, 0xe2e8f0, shimmerAlpha);
        gfx.beginPath();
        const segs = 12;
        for (let s = 0; s <= segs; s++) {
          const t = s / segs;
          const sx = x0 + dx * t;
          const sy = y0 + dy * t + Math.sin(t * Math.PI) * whipAmp;
          if (s === 0) gfx.moveTo(sx, sy);
          else gfx.lineTo(sx, sy);
        }
        gfx.strokePath();
      }
    }

    if (!scene.textures.exists('chain_link_flat') || !scene.textures.exists('chain_link_edge')) {
      return;
    }

    if (!st.chainLinks) st.chainLinks = [];
    const step = 5.75;
    const count = totalLen < 4 ? 0 : Math.min(24, Math.max(2, Math.floor(totalLen / step)));

    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0 : i / (count - 1);
      const px = x0 + dx * t;
      const py = y0 + dy * t + Math.sin(t * Math.PI) * whipAmp;

      const tNext = Math.min(1, t + 0.04);
      const nx = x0 + dx * tNext;
      const ny = y0 + dy * tNext + Math.sin(tNext * Math.PI) * whipAmp;
      const angle = (nx === px && ny === py) ? (dir < 0 ? Math.PI : 0) : Math.atan2(ny - py, nx - px);

      const isEndClasp = (i === 0 || i === count - 1) && scene.textures.exists('chain_link_accent');
      const isFlat = !isEndClasp && (i % 2 === 1);
      const texKey = isEndClasp ? 'chain_link_accent' : (isFlat ? 'chain_link_flat' : 'chain_link_edge');

      let lnk = st.chainLinks[i];
      if (!lnk || !lnk.active) {
        lnk = scene.add.image(px, py, texKey);
        st.chainLinks[i] = lnk;
      } else if (lnk.texture.key !== texKey) {
        lnk.setTexture(texKey);
      }

      lnk.setPosition(px, py);
      lnk.setRotation(angle);
      lnk.setDepth(isEndClasp ? 18.8 : (isFlat ? 18 : 18.5));
      lnk.setVisible(true);
    }

    for (let i = count; i < st.chainLinks.length; i++) {
      if (st.chainLinks[i] && st.chainLinks[i].active) {
        st.chainLinks[i].setVisible(false);
      }
    }
  }

function performAttack(scene, targetsGroup, onDamageCallback, options = {}) {
    const st = scene && scene.levelState;
    if (!st || !scene.player) return;

    const heroId = st.selectedHero || scene.selectedHeroId || 'timio';

    const now = scene.time.now;
    const cooldown = heroId === 'galathea' ? 320 : 280;
    if (now - (st.lastAttackTime || 0) < cooldown) return;
    st.lastAttackTime = now;

    const dir = scene.player.flipX ? -1 : 1;
    if (typeof scene.triggerHeroAttackPose === 'function') {
      scene.triggerHeroAttackPose(220);
    } else {
      scene.actionAnimLock = true;
      if (typeof scene.playHeroAnim === 'function') {
        scene.playHeroAnim('action', true);
      }
      scene.time.delayedCall(220, () => {
        scene.actionAnimLock = false;
      });
    }

    const applyHit = (target, dmg) => {
      if (typeof onDamageCallback === 'function') {
        onDamageCallback(scene, target, dmg);
      }
    };

        const { bodyW, bodyH, bodyBottom } = getBodyMetrics(scene.player);
    const shotY = Math.round(bodyBottom - bodyH * 0.58);
   
    // Enregistre un unique overlap sur tout le groupe de projectiles
    if (targetsGroup && st.projectiles && (st._overlapGroup !== targetsGroup || !st._overlapCollider || !st._overlapCollider.active)) {
      if (st._overlapCollider && typeof st._overlapCollider.destroy === 'function') {
        try { st._overlapCollider.destroy(); } catch (e) {}
      }
      st._overlapGroup = targetsGroup;
      st._overlapCallback = onDamageCallback;
      st._overlapCollider = scene.physics.add.overlap(st.projectiles, targetsGroup, (proj, target) => {
        if (!proj.active || !target.active) return;
        let dmg = 1;
        if (proj.getData('isDagger')) {
          const sx = proj.getData('startX') ?? proj.x;
          const distFromThrow = Math.abs(target.x - sx);
          dmg = distFromThrow <= 115 ? 2 : 1;
        }
        proj.destroy();
        if (typeof st._overlapCallback === 'function') {
          st._overlapCallback(scene, target, dmg);
        }
      });
    } else if (onDamageCallback) {
      st._overlapCallback = onDamageCallback;
    }


    // 1. Arbalète de Galathéa
    if (heroId === 'galathea') {
      safeSfx('throwShoe');
      const boltTex = scene.textures.exists('crossbow_bolt') ? 'crossbow_bolt' : 'shoe';
      const bolt = st.projectiles.create(scene.player.x + dir * 24, shotY, boltTex);
      bolt.setScale(1.15);
      bolt.setVelocityX(dir * 560);
      bolt.setFlipX(dir < 0);
      bolt.body.setAllowGravity(false);
      return;
    }

    // 2. Pointes à chaîne de Timio
    if (heroId === 'timio') {
      safeSfx('throwShoe');
      clearChainVisual(scene);

      const reach = 126;
      const closeThreshold = 62;
      const chainHandY = Math.round(bodyBottom - bodyH * 0.58);
      const handX = scene.player.x + dir * (bodyW * 1.33);

      st.activeChainAnimUntil = now + 175;
      st.chainDir = dir;
      st.chainReach = reach;
      st.chainHandY = chainHandY;

      const initReach = Math.round(reach * 0.22);
      const initTipX = handX + dir * initReach;

      st.chainGraphics = scene.add.graphics().setDepth(17.5);
      const tipTex = scene.textures.exists('chain_tip_ruby') ? 'chain_tip_ruby' : 'chain_tip';
      st.chainTipSprite = scene.add.image(initTipX - dir * 11, chainHandY, tipTex)
        .setScale(1)
        .setFlipX(dir < 0)
        .setDepth(19);

      drawFineChain(scene, st.chainGraphics, handX, chainHandY, initTipX - dir * 20, chainHandY, 1.5, dir, 0);


      const hitCenterX = handX + dir * (reach * 0.56);
      if (targetsGroup && typeof targetsGroup.getChildren === 'function') {
        targetsGroup.getChildren().slice().forEach((target) => {
          if (!target.active) return;
          const distToTarget = Math.abs(target.x - scene.player.x);
          if (Math.abs(target.x - hitCenterX) <= reach * 0.68 && Math.abs(target.y - chainHandY) <= 68) {
            const dmg = distToTarget <= closeThreshold ? 3 : 2;
            applyHit(target, dmg);
          }
        });
      }

      return;
    }

      // 3. Dague de Célès
  if (options && options.skipProjectile) {
    return;
  }
  safeSfx('throwShoe');
    const startX = scene.player.x + dir * 22;
    const daggerTex = scene.textures.exists('celes_dagger') ? 'celes_dagger' : 'sparkle';
    const dagger = st.projectiles.create(startX, shotY, daggerTex);
    dagger.setScale(1.15);
    dagger.setFlipX(dir < 0);
    dagger.setVelocityX(dir * 490);
    dagger.body.setAllowGravity(false);
    dagger.setData('isDagger', true);
    dagger.setData('dir', dir);
    dagger.setData('startX', startX);
    dagger.setData('maxCarry', 210);

    }

  function performSpecial(scene, targetsGroup, onDamageCallback, options = {}) {
    const st = scene && scene.levelState;
    if (!st || !scene.player) return false;
    if (options.enabled === false) return false;

    const heroId = st.selectedHero || scene.selectedHeroId || 'timio';
    const cfg = SPECIAL_CONFIG[heroId] || SPECIAL_CONFIG.timio;
    const now = scene.time ? scene.time.now : performance.now();
    const lastMap = st.lastSpecialTime || (st.lastSpecialTime = {});

    if (now - (lastMap[heroId] || 0) < (options.cooldown || cfg.cooldown)) return false;
    lastMap[heroId] = now;

    performAttack(scene, targetsGroup, onDamageCallback, { skipProjectile: true });

    if (typeof options.onSpawn === 'function') {
      options.onSpawn({ heroId, cfg, scene });
    }
    return true;
  }
  
  function update(scene, time) {
    const st = scene && scene.levelState;
    if (!st || !scene.player) return;

        if (st.chainGraphics || st.chainTipSprite || (st.chainLinks && st.chainLinks.length)) {
      if (st.activeChainAnimUntil && time < st.activeChainAnimUntil) {
        const dir = st.chainDir || (scene.player.flipX ? -1 : 1);
        const reach = st.chainReach || 126;
        const { bodyW, bodyH, bodyBottom } = getBodyMetrics(scene.player);
        const handX = scene.player.x + dir * (bodyW * 1.33);
        const handY = st.chainHandY || Math.round(bodyBottom - bodyH * 0.58);

        const totalDuration = 175;
        const remaining = Math.max(0, st.activeChainAnimUntil - time);
        const progress = 1 - Math.min(1, remaining / totalDuration);
        const currentReach = Math.max(28, reach * Math.min(1, progress * 1.45));
        const whipAmp = Math.sin(progress * Math.PI) * 2;

        const tipX = handX + dir * currentReach;
        const tipY = handY - Math.sin(progress * Math.PI) * 2;
        const chainEndX = tipX - dir * 20;

        drawFineChain(scene, st.chainGraphics, handX, handY, chainEndX, tipY, whipAmp, dir, progress);

        if (st.chainTipSprite && st.chainTipSprite.active) {
          st.chainTipSprite.setPosition(tipX - dir * 11, tipY);
          st.chainTipSprite.setFlipX(dir < 0);
          st.chainTipSprite.setAngle(0);
        }
      } else {
        clearChainVisual(scene);
      }
    }

    if (st.projectiles) {
        st.projectiles.getChildren().slice().forEach((proj) => {
        if (!proj.active) return;


        if (proj.getData('isDagger')) {
          if (!proj.getData('falling')) {
            const startX = proj.getData('startX') || proj.x;
            const maxCarry = proj.getData('maxCarry') || 210;
            if (Math.abs(proj.x - startX) >= maxCarry) {
              proj.setData('falling', true);
              proj.body.setAllowGravity(true);
              proj.setVelocityX(proj.body.velocity.x * 0.35);
              proj.setVelocityY(-40);
            }
          } else {
            const spinDir = proj.getData('dir') || 1;
            proj.angle += spinDir * 14;
          }
        }

        if (proj.x < -30 || proj.x > scene.worldWidth + 30 || proj.y > scene.floorY + 20) {
          proj.destroy();
        }
      });
    }
  }

  return {
    HERO_CHOICES,
    ensureWeaponTextures,
    init,
    applyHero,
    openSelectionModal,
    clearChainVisual,
    performAttack,
    performSpecial,
    update
  };
})();
