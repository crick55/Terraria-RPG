// =========================================================
// NIVEAU 4 : ENVOL VERS LA TOUR NUAGE (VUE ARRIÈRE AÉRIENNE)
// =========================================================
registerLevel({
  id: 'level4',
  order: 4,
  customMovement: true,
  useDefinitiveHeroes: true,
  heroTargetHeight: 96,
  menuLabel: 'Niveau 4 : Envol vers la Tour Nuage',
  hudTitle: 'VOL — Niv.4',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: 'Choisis ton duo aérien et prends ton envol.',
  maxLives: 3,
  worldWidth: 854,
  worldHeight: 480,
  floorY: 468,
  noDefaultBg: true,
  noCameraFollow: true,
  cameraZoom: 1,
  spawn: { x: 427, y: 350 },
  victoryBgKey: 'l4_raw_fondnuage',

  intro: {
    header: 'NIVEAU 4 : LES CIEUX DU BOIS BRISÉ',
    text: "Le Grand Maître vous confie trois compagnons ailés : Artax, Condor et Azzuria.\nFendez les nuages et mettez le cap vers l'horizon.",
    enterLabel: '▶ PRENDRE SON ENVOL'
  },

  cutscenes: [
    {
      title: 'LE BUREAU DU GRAND MAÎTRE',
      imageKey: 'bureau_grand_maitre',
      imagePath: './images/jeu/level4/bureau_grand_maitre.jpeg',
      lines: [
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Voici deux cartes : la première mène à la Tour Nuage au-delà du Bois Brisé, la seconde en dévoile les étages. Les pages du Codex sont dorées et ornées d'or."
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Pour franchir les cieux, je vous présente vos compagnons de voyage. Approchez, ils choisiront celui ou celle avec qui ils partagent un lien."
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Ce grand rapace vert penche la tête en même temps que moi... Artax, je sens qu'on va faire une sacrée équipe tous les deux !"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Hé ! Mais Condor vient de me hisser sur son dos sans prévenir ! En plus... j'ai l'impression d'entendre sa voix dans ma tête grâce à la Pierre de l'Esprit !"
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Et toi ma belle Azzuria, tu as déjà repéré mes friandises ! Avec mon collier, je comprends tout ce que tu me dis. En route pour la Tour Nuage !"
        }
      ]
    }
  ],

  preload(scene) {
    loadLevel4Assets(scene);
  },

  buildLevel(scene) {
    hideLevel4BasePlayer(scene);
    patchVictorySceneForLevel4(scene);

    buildLevel4FallbackTextures(scene);
    sliceLevel4SpriteSheets(scene);
    buildNyxaraFacePortrait(scene);
    patchLevel4DialogueBox(scene);

    const st = scene.levelState;
    const w = scene.worldWidth;
    const h = scene.worldHeight;

    if (typeof scene.lives !== 'number' || scene.lives <= 0) {
      scene.lives = scene.maxLives || 3;
    }

    st.skyGfx = scene.add.graphics().setDepth(-20);
    st.skyBgSprite = null;

    if (scene.textures.exists('l4_raw_fondnuage') && scene.textures.get('l4_raw_fondnuage').key !== '__MISSING') {
      st.skyBgSprite = scene.add
        .image(w / 2, h / 2, 'l4_raw_fondnuage')
        .setDisplaySize(w + 8, h + 8)
        .setDepth(-19);
    }

    st.towerContainer = scene.add.container(w / 2, 165).setDepth(-12).setVisible(false);
    buildDistantCloudTower(scene, st.towerContainer);

    st.selectedRider = null;
    st.riderChosen = false;
    st.phase = 'select';
    st.flightTimeSec = 0;
    st.heart30Spawned = false;
    st.heart60Spawned = false;
    st.finalApproachElapsed = 0;
    st.finalApproachDuration = 10;

    st.boostUntil = 0;
    st.lastHurtAt = -99999;
    st.dialogueEndedAt = -99999;
    st.prevFirePad = false;
    st.wingTimer = 0;
    st.wingFrame = 0;

    st.riderX = w / 2;
    st.riderY = 340;

    st.shadowEllipse = scene.add.ellipse(st.riderX, 438, 84, 18, 0x09131c, 0.35).setDepth(6);
    const initialMountKey = scene.textures.exists('duo_timio_sheet') ? 'duo_timio_sheet' : 'sky_player_bolt';
    st.mountSprite = scene.add.sprite(st.riderX, st.riderY, initialMountKey, 0).setDepth(12);

    st.hitAuraGfx = scene.add.graphics().setDepth(14).setVisible(false);
    st.hitAuraUntil = 0;

    st.fadeOverlay = scene.add.rectangle(w / 2, h / 2, w + 16, h + 16, 0x000000, 1)
      .setScrollFactor(0)
      .setDepth(140)
      .setAlpha(0);

    st.obstacles = [];
    st.rings = [];
    st.hearts = [];
    st.bolts = [];
    st.harpieShots = [];

    st.spawnCooldown = 3200;
    st.ringCooldown = 3400;
    st.lastShotTime = 0;

    st.harpie = null;
    st.harpieHp = 10;
    st.harpieMaxHp = 10;
    st.harpieZ = 0.44;
    st.harpieX = 0;
    st.harpieY = -0.14;
    st.harpieStateTimer = 0;
    st.harpieBackExposed = false;
    st.harpieHitFlashUntil = 0;
    st.harpieAttackCount = 0;

    buildFlightProgressHUD(scene);

    scene.events.once('shutdown', () => stopLevel4SkyMusic());
    scene.events.once('destroy', () => stopLevel4SkyMusic());
  },

  onStart(scene) {
    hideLevel4BasePlayer(scene);
    startLevel4SkyMusic('cruise');
    openFlightDuoSelectionModal(scene);
  },

  onAction(scene) {
    const st = scene.levelState;
    if (!st.riderChosen || scene.dialogueActive) return;
    if (scene.time.now - (st.dialogueEndedAt || -99999) < 220) return;
    if (st.phase !== 'cruise' && st.phase !== 'harpie_fight') return;
    fireAerialAttack(scene);
  },

  onUltimate(scene) {
    const st = scene.levelState;
    if (!st.riderChosen || scene.dialogueActive) return;
    sfx.locked();
  },

  onUpdate(scene, time, delta, isDialogue) {
    const st = scene.levelState;
    const dt = Math.min(0.05, (delta || 16) / 1000);
    const now = time || scene.time.now;

    hideLevel4BasePlayer(scene);

    if (scene.heroNameText && st.selectedRider && scene.heroNameText.text !== st.selectedRider.shortName) {
      scene.heroNameText.setText(st.selectedRider.shortName);
    }

    const isBoosted = now < st.boostUntil;
    const speedFactor =
      st.phase === 'select'
        ? 0.35
        : st.phase === 'final_approach'
          ? 1.35
          : isBoosted
            ? 1.3
            : 1.0;

    renderFixedSkyAndTower(scene, now);
    updateHitAuraEffect(scene, now);

    if (isDialogue || !st.riderChosen || st.phase === 'victory') return;

    updateRiderControls(scene, now, dt, isBoosted);

    if (st.phase === 'cruise') {
      st.flightTimeSec += dt * (isBoosted ? 1.15 : 1.0);

      if (!st.heart30Spawned && st.flightTimeSec >= 30) {
        st.heart30Spawned = true;
        spawnFloatingHeart(scene, 0.0);
      }

      if (!st.heart60Spawned && st.flightTimeSec >= 60) {
        st.heart60Spawned = true;
        spawnFloatingHeart(scene, -0.25);
      }

      updateFlightProgressHUD(scene);

      st.spawnCooldown -= delta * speedFactor;
      if (st.spawnCooldown <= 0) {
        spawnSkyObstacleWave(scene);
        st.spawnCooldown = Phaser.Math.Between(4800, 6500);
      }

      st.ringCooldown -= delta * speedFactor;
      if (st.ringCooldown <= 0) {
        spawnWindRing(scene);
        st.ringCooldown = Phaser.Math.Between(3400, 4800);
      }

      if (st.flightTimeSec >= 90) {
        triggerHarpieAmbush(scene);
      }
    } else if (st.phase === 'harpie_fight') {
      updateHarpieEncounter(scene, now, dt);
      updateFlightProgressHUD(scene);
    } else if (st.phase === 'final_approach') {
      st.finalApproachElapsed += dt;
      updateFlightProgressHUD(scene);
      if (st.finalApproachElapsed >= st.finalApproachDuration) {
        beginFadeToBlackAndVictory(scene);
      }
    }

    updateRingsPerspective(scene, now, dt, speedFactor);
    updateHeartsPerspective(scene, dt, speedFactor);
    updateObstaclesPerspective(scene, now, dt, speedFactor);
    updatePlayerBolts(scene, now, dt);
    updateHarpieProjectiles(scene, now, dt);
  },

  victory: {
    title: 'LA TOUR NUAGE ATTEINTE !',
    text: "Tu as traversé les cieux jusqu'aux hauteurs de la Tour Nuage.",
    replayLabel: '↺ REJOUER LE VOL'
  }
});

function hideLevel4BasePlayer(scene) {
  if (!scene || !scene.player) return;
  scene.player.setVisible(false);
  scene.player.setAlpha(0);
  scene.player.setActive(false);
  scene.player.setPosition(-999, -999);
  if (scene.player.body) {
    scene.player.body.setAllowGravity(false);
    scene.player.body.setVelocity(0, 0);
    scene.player.body.enable = false;
  }
}

// =========================================================
// ADAPTATION CIBLÉE DE VICTORYSCENE UNIQUEMENT POUR LEVEL4
// =========================================================
function patchVictorySceneForLevel4(scene) {
  const winScene = scene && scene.scene ? scene.scene.get('VictoryScene') : null;
  if (!winScene || winScene.__l4BgPatched) return;
  winScene.__l4BgPatched = true;

  const origCreate = winScene.create;
  winScene.create = function (data) {
    if (this.levelId !== 'level4') {
      if (origCreate) origCreate.call(this, data);
      return;
    }

    const skyKey = 'l4_raw_fondnuage';
    const skyPath = './images/jeu/level4/fondnuage.jpeg';

    if (this.textures.exists(skyKey) && this.textures.get(skyKey).key !== '__MISSING') {
      if (origCreate) origCreate.call(this, data);
    } else {
      this.load.image(skyKey, skyPath);
      this.load.once('complete', () => {
        if (origCreate) origCreate.call(this, data);
      });
      this.load.start();
    }
  };
}

// =========================================================
// PORTRAIT DE NYXARA & CADRES DE DIALOGUE COMPACTS
// =========================================================
function buildNyxaraFacePortrait(scene) {
  if (scene.textures.exists('l4_nyxara_portrait')) return;
  if (!scene.textures.exists('l4_raw_nyxaraface')) return;
  const srcTex = scene.textures.get('l4_raw_nyxaraface');
  if (!srcTex || srcTex.key === '__MISSING') return;
  const img = srcTex.getSourceImage();
  if (!img || !img.width || !img.height) return;

  const w = img.width;
  const h = img.height;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);

  let data = null;
  try {
    data = ctx.getImageData(0, 0, w, h).data;
  } catch (e) {
    data = null;
  }

  let minX = 0;
  let maxX = w;
  if (data) {
    const colHasPixel = new Array(w).fill(false);
    for (let x = 0; x < w; x++) {
      for (let y = 0; y < h; y++) {
        if (data[(y * w + x) * 4 + 3] > 12) {
          colHasPixel[x] = true;
          break;
        }
      }
    }
    let inIsland = false;
    let startX = 0;
    for (let x = 0; x < w; x++) {
      if (colHasPixel[x] && !inIsland) {
        inIsland = true;
        startX = x;
      } else if (!colHasPixel[x] && inIsland) {
        inIsland = false;
        if (x - startX >= 4) {
          minX = startX;
          maxX = x - 1;
          break;
        }
      }
    }
    if (inIsland && w - startX >= 4) {
      minX = startX;
      maxX = w - 1;
    }
  }

  const sliceW = Math.max(1, maxX - minX + 1);
  const headCropSize = Math.min(sliceW, Math.round(h * 0.34));
  const cropX = minX + Math.round((sliceW - headCropSize) * 0.5);
  const cropY = Math.round(h * 0.03);

  const outC = document.createElement('canvas');
  outC.width = 96;
  outC.height = 96;
  const outCtx = outC.getContext('2d');
  outCtx.imageSmoothingEnabled = true;
  outCtx.drawImage(img, cropX, cropY, headCropSize, headCropSize, 0, 0, 96, 96);

  scene.textures.addCanvas('l4_nyxara_portrait', outC);
}

function patchLevel4DialogueBox(scene) {
  if (!scene || scene.__l4DialoguePatched || typeof scene.startDialogue !== 'function') return;
  scene.__l4DialoguePatched = true;

  const origStartDialogue = scene.startDialogue.bind(scene);
  scene.startDialogue = function (lines, onComplete) {
    const st = this.levelState;
    if (!st || !Array.isArray(lines) || lines.length === 0) {
      return origStartDialogue(lines, onComplete);
    }

    const prepared = lines.map((ln) => {
      const copy = Object.assign({}, ln);
      const isNyxara = typeof copy.speaker === 'string' && copy.speaker.toUpperCase().includes('NYXARA');
      if (isNyxara && this.textures.exists('l4_nyxara_portrait')) {
        copy.portraitKey = 'l4_nyxara_portrait';
        delete copy.portraitFrame;
      }
      return copy;
    });

    const beforeIds = new Set(this.children.list.map((ch) => ch.name || ch));

    const wrappedOnComplete = () => {
      if (st) {
        st.dialogueEndedAt = this.time ? this.time.now : performance.now();
        st.prevFirePad = true;
      }
      if (typeof onComplete === 'function') onComplete();
    };

    const res = origStartDialogue(prepared, wrappedOnComplete);

    this.time.delayedCall(0, () => {
      const added = this.children.list.filter((ch) => !beforeIds.has(ch.name || ch));
      if (!added.length) return;

      const textObjs = added.filter((o) => o && typeof o.setText === 'function' && typeof o.getBounds === 'function');
      if (!textObjs.length) return;

      const bodyText = textObjs.find((t) => {
        const txt = String(t.text || '');
        return !txt.startsWith('[') && t.y > 140 && txt.length > 14;
      }) || textObjs[0];

      const speakerText = textObjs.find((t) => t !== bodyText && t.y >= bodyText.y - 45 && t.y <= bodyText.y + 10);
      const hintText = textObjs.find((t) => String(t.text || '').includes('['));
      const portraitObj = added.find(
        (o) =>
          o &&
          o.texture &&
          o !== bodyText &&
          o !== speakerText &&
          o !== hintText &&
          Math.abs((o.y || 0) - bodyText.y) < 90
      );

      const boxW = 680;
      const boxCenterX = this.worldWidth / 2;
      const lineCount = Math.max(1, String(bodyText.text || '').split('\n').length);
      const estCharsPerLine = 68;
      const wrappedLines = String(bodyText.text || '')
        .split('\n')
        .reduce((acc, s) => acc + Math.max(1, Math.ceil(s.length / estCharsPerLine)), 0);
      const finalLines = Math.max(lineCount, wrappedLines);
      const boxH = Phaser.Math.Clamp(64 + finalLines * 19, 86, 146);
      const boxCenterY = 235;
      const topY = boxCenterY - boxH / 2;

      added.forEach((o) => {
        if (!o || o === bodyText || o === speakerText || o === hintText || o === portraitObj) return;
        if (typeof o.setSize === 'function' && (o.width > 300 || (o.geom && o.geom.width > 300))) {
          o.setPosition(boxCenterX, boxCenterY);
          if (o.geom) {
            o.geom.x = boxCenterX - boxW / 2;
            o.geom.y = topY;
            o.geom.width = boxW;
            o.geom.height = boxH;
          }
          if (typeof o.width === 'number' && typeof o.height === 'number') {
            o.setSize(boxW, boxH);
            if (typeof o.setDisplaySize === 'function') o.setDisplaySize(boxW, boxH);
          }
        }
      });

      const contentLeft = boxCenterX - boxW / 2 + 16;

      if (portraitObj && typeof portraitObj.setPosition === 'function') {
        const pSize = Math.min(54, boxH - 22);
        if (typeof portraitObj.setDisplaySize === 'function') {
          portraitObj.setDisplaySize(pSize, pSize);
        }
        portraitObj.setPosition(contentLeft + pSize / 2, boxCenterY);
      }

      const textLeft = portraitObj ? contentLeft + 64 : contentLeft;
      const textMaxW = boxCenterX + boxW / 2 - textLeft - 18;

      if (speakerText) {
        speakerText.setPosition(textLeft, topY + 12);
        if (typeof speakerText.setFontSize === 'function') speakerText.setFontSize('13px');
      }

      bodyText.setPosition(textLeft, topY + 30);
      if (typeof bodyText.setFontSize === 'function') bodyText.setFontSize('13px');
      if (typeof bodyText.setWordWrapWidth === 'function') {
        bodyText.setWordWrapWidth(textMaxW, true);
      }

      if (hintText) {
        hintText.setPosition(boxCenterX + boxW / 2 - 14, topY + boxH - 12);
        if (typeof hintText.setOrigin === 'function') hintText.setOrigin(1, 0.5);
        if (typeof hintText.setFontSize === 'function') hintText.setFontSize('10px');
      }
    });

    return res;
  };
}

// =========================================================
// CHARGEMENT & DÉCOUPAGE PAR TRANSPARENCE (ZERO BAVURE)
// =========================================================
function loadLevel4Assets(scene) {
  const base = './images/jeu/level4/';
  const files = [
    ['bureau_grand_maitre', 'bureau_grand_maitre.jpeg'],
    ['l4_raw_artaxceles', 'artaxceles.png'],
    ['l4_raw_azzuriagalathea', 'azzuriagalathea.png'],
    ['l4_raw_condortimio', 'condortimio.png'],
    ['l4_raw_nyxaraface', 'nyxaraface.png'],
    ['l4_raw_nyxarados', 'nyxarados.png'],
    ['l4_raw_fondnuage', 'fondnuage.jpeg'],
    ['l4_raw_tournuage', 'tournuage.png'],
    ['l4_raw_nuagemenacant', 'nuagemenacant.png'],
    ['l4_raw_cerclevitesse', 'cerclevitesse.png'],
    ['l4_raw_attaquegriffon', 'attaquegriffon.png'],
    ['l4_raw_attaquenyxara', 'attaquenyxara.png']
  ];

  files.forEach(([key, file]) => {
    if (!scene.textures.exists(key)) {
      scene.load.image(key, base + file);
    }
  });
}

function addSmartFramesToTexture(scene, rawKey, targetKey, expectedFrames = 4) {
  if (scene.textures.exists(targetKey) || !scene.textures.exists(rawKey)) return;
  const srcTex = scene.textures.get(rawKey);
  if (!srcTex || srcTex.key === '__MISSING') return;
  const img = srcTex.getSourceImage();
  if (!img || !img.width || !img.height) return;

  const w = img.width;
  const h = img.height;

  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0);

  let data = null;
  try {
    data = ctx.getImageData(0, 0, w, h).data;
  } catch (e) {
    data = null;
  }

  const tex = scene.textures.addCanvas(targetKey, c);

  if (!data) {
    const slotW = w / expectedFrames;
    for (let i = 0; i < expectedFrames; i++) {
      tex.add(i, 0, Math.round(i * slotW + 2), 0, Math.max(1, Math.round(slotW - 4)), h);
    }
    return;
  }

  const colHasPixel = new Array(w).fill(false);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      if (data[(y * w + x) * 4 + 3] > 12) {
        colHasPixel[x] = true;
        break;
      }
    }
  }

  const islands = [];
  let inIsland = false;
  let startX = 0;
  for (let x = 0; x < w; x++) {
    if (colHasPixel[x] && !inIsland) {
      inIsland = true;
      startX = x;
    } else if (!colHasPixel[x] && inIsland) {
      inIsland = false;
      if (x - startX >= 4) islands.push([startX, x - 1]);
    }
  }
  if (inIsland && w - startX >= 4) {
    islands.push([startX, w - 1]);
  }

  if (islands.length >= expectedFrames) {
    for (let i = 0; i < expectedFrames; i++) {
      const [sx, ex] = islands[i];
      tex.add(i, 0, sx, 0, Math.max(1, ex - sx + 1), h);
    }
  } else {
    const slotW = w / expectedFrames;
    for (let i = 0; i < expectedFrames; i++) {
      const fx = Math.max(0, Math.ceil(i * slotW + 3));
      const fw = Math.max(1, Math.floor(slotW - 6));
      tex.add(i, 0, fx, 0, fw, h);
    }
  }
}

function sliceLevel4SpriteSheets(scene) {
  addSmartFramesToTexture(scene, 'l4_raw_condortimio', 'duo_timio_sheet', 4);
  addSmartFramesToTexture(scene, 'l4_raw_artaxceles', 'duo_celes_sheet', 4);
  addSmartFramesToTexture(scene, 'l4_raw_azzuriagalathea', 'duo_galathea_sheet', 4);
  addSmartFramesToTexture(scene, 'l4_raw_nyxaraface', 'nyxara_face_sheet', 4);
  addSmartFramesToTexture(scene, 'l4_raw_nyxarados', 'nyxara_dos_sheet', 4);
  addSmartFramesToTexture(scene, 'l4_raw_attaquegriffon', 'attaque_griffon_sheet', 4);
  addSmartFramesToTexture(scene, 'l4_raw_attaquenyxara', 'attaque_nyxara_sheet', 4);
}

// =========================================================
// TEXTURES DE SECOURS & CŒUR STYLE NIVEAUX PRÉCÉDENTS
// =========================================================
function buildLevel4FallbackTextures(scene) {
  const makeCanvasTex = (key, w, h, drawFn) => {
    if (scene.textures.exists(key)) return;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    drawFn(ctx, w, h);
    scene.textures.addCanvas(key, c);
  };

  makeCanvasTex('sky_bird_enemy', 44, 28, (ctx) => {
    ctx.fillStyle = '#140c24';
    ctx.fillRect(2, 8, 14, 6);
    ctx.fillRect(28, 8, 14, 6);
    ctx.fillRect(15, 6, 14, 14);
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(20, 13, 4, 4);
  });

  makeCanvasTex('sky_player_bolt', 22, 22, (ctx) => {
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(6, 2, 10, 18);
    ctx.fillRect(2, 6, 18, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(8, 6, 6, 10);
  });

  makeCanvasTex('harpie_wave', 24, 24, (ctx) => {
    ctx.fillStyle = '#ff0055';
    ctx.fillRect(4, 4, 16, 16);
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(8, 8, 8, 8);
  });

  makeCanvasTex('l4_heart_classic', 18, 16, (ctx) => {
    const px = (x, y, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(x, y, 2, 2);
    };
    [2, 4, 12, 14].forEach((x) => px(x, 0, '#2b0614'));
    [0, 6, 8, 10, 16].forEach((x) => px(x, 2, '#2b0614'));
    [0, 16].forEach((x) => {
      px(x, 4, '#2b0614');
      px(x, 6, '#2b0614');
    });
    px(2, 8, '#2b0614');
    px(14, 8, '#2b0614');
    px(4, 10, '#2b0614');
    px(12, 10, '#2b0614');
    px(6, 12, '#2b0614');
    px(10, 12, '#2b0614');
    px(8, 14, '#2b0614');

    for (let y = 2; y <= 12; y += 2) {
      for (let x = 2; x <= 14; x += 2) {
        if (y === 2 && (x === 6 || x === 8 || x === 10)) continue;
        if (y === 10 && (x === 2 || x === 14)) continue;
        if (y === 12 && (x <= 4 || x >= 12)) continue;
        px(x, y, '#ff2a55');
      }
    }

    px(4, 2, '#ff8fa3');
    px(4, 4, '#ff8fa3');
  });

  makeCanvasTex('l4_griffon_marker', 18, 14, (ctx) => {
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(2, 4, 5, 6);
    ctx.fillRect(11, 4, 5, 6);
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(6, 2, 6, 10);
  });
}

// =========================================================
// FOND FIXE & TOUR NUAGE
// =========================================================
function buildDistantCloudTower(scene, container) {
  if (scene.textures.exists('l4_raw_tournuage') && scene.textures.get('l4_raw_tournuage').key !== '__MISSING') {
    const spr = scene.add.sprite(0, 0, 'l4_raw_tournuage').setOrigin(0.5, 0.5);
    container.add(spr);
    container.setScale(0.08);
    return;
  }

  const g = scene.add.graphics();
  g.fillStyle(0xffffff, 0.85);
  g.fillEllipse(0, 24, 130, 26);
  g.fillStyle(0xd8e2dc, 0.95);
  g.fillRect(-16, -34, 32, 54);
  g.fillStyle(0xffbe0b, 0.95);
  g.fillTriangle(-18, -34, 0, -56, 18, -34);
  container.add(g);
  container.setScale(0.12);
}

function renderFixedSkyAndTower(scene, time) {
  const st = scene.levelState;
  const w = scene.worldWidth;
  const h = scene.worldHeight;
  const horizonY = 175;
  const isFight = st.phase === 'harpie_fight';

  if (st.skyBgSprite && st.skyBgSprite.active) {
    st.skyBgSprite.setPosition(w / 2, h / 2);
    st.skyBgSprite.setDisplaySize(w + 8, h + 8);
    st.skyBgSprite.setTint(isFight ? 0x9b87f5 : 0xffffff);
  } else {
    const sky = st.skyGfx;
    sky.clear();
    sky.fillStyle(isFight ? 0x1e1b4b : 0x1d4ed8, 1);
    sky.fillRect(0, 0, w, 75);
    sky.fillStyle(isFight ? 0x312e81 : 0x3b82f6, 1);
    sky.fillRect(0, 75, w, 55);
    sky.fillStyle(isFight ? 0x6d28d9 : 0x93c5fd, 1);
    sky.fillRect(0, 130, w, horizonY - 130);
    sky.fillStyle(0xfef08a, isFight ? 0.16 : 0.32);
    sky.fillCircle(w / 2, horizonY - 12, 86);
  }

  if (st.towerContainer) {
    if (st.phase === 'cruise' && st.flightTimeSec >= 60) {
      const growRatio = Phaser.Math.Clamp((st.flightTimeSec - 60) / 30, 0, 1);
      st.towerContainer.setVisible(true);
      st.towerContainer.setScale(0.08 + growRatio * 0.42);
      st.towerContainer.setPosition(w / 2, 150 + growRatio * 26);
    } else if (st.phase === 'harpie_intro' || st.phase === 'harpie_fight') {
      st.towerContainer.setVisible(true);
      st.towerContainer.setScale(0.50);
      st.towerContainer.setPosition(w / 2, 176);
    } else if (st.phase === 'final_approach') {
      const finalRatio = Phaser.Math.Clamp(st.finalApproachElapsed / st.finalApproachDuration, 0, 1);
      st.towerContainer.setVisible(true);
      st.towerContainer.setScale(0.50 + finalRatio * 0.85);
      st.towerContainer.setPosition(w / 2, 176 + finalRatio * 55);
    } else if (st.phase !== 'victory') {
      st.towerContainer.setVisible(false);
    }
  }
}

// =========================================================
// CADRE DE PROGRESSION (POSITIONNÉ SOUS LE HUD GAUCHE)
// =========================================================
function buildFlightProgressHUD(scene) {
  const st = scene.levelState;
  const barX = 96;
  const barY = 66;
  const barW = 152;
  const barH = 24;

  const panel = makeHDPanel(scene, barX, barY, barW, barH, {
    topColor: '#1a113b',
    bottomColor: '#0c0720',
    borderColor: '#ffbe0b',
    borderWidth: 2,
    radius: 8,
    alpha: 0.95
  }).setScrollFactor(0).setDepth(90);

  const trackLeft = barX - 54;
  const trackRight = barX + 42;
  const trackY = barY + 4;
  const trackWidth = trackRight - trackLeft;

  st.progTrackLeft = trackLeft;
  st.progTrackWidth = trackWidth;
  st.progTrackY = trackY;

  const barBg = scene.add.rectangle(barX - 6, trackY, trackWidth, 5, 0x070412, 0.95)
    .setStrokeStyle(1, 0x5c4d9a, 0.8)
    .setScrollFactor(0)
    .setDepth(91);

  const barFill = scene.add.rectangle(trackLeft, trackY, 2, 3.5, 0x72efdd, 1)
    .setOrigin(0, 0.5)
    .setScrollFactor(0)
    .setDepth(92);

  let towerIcon;
  if (scene.textures.exists('l4_raw_tournuage') && scene.textures.get('l4_raw_tournuage').key !== '__MISSING') {
    towerIcon = scene.add.sprite(trackRight + 10, trackY - 1, 'l4_raw_tournuage')
      .setDisplaySize(12, 16)
      .setScrollFactor(0)
      .setDepth(93);
  } else {
    towerIcon = scene.add.triangle(trackRight + 10, trackY - 1, 0, -6, -5, 5, 5, 5, 0xffbe0b)
      .setScrollFactor(0)
      .setDepth(93);
  }

  const griffonIcon = scene.add.sprite(trackLeft, trackY - 1, 'l4_griffon_marker')
    .setDisplaySize(14, 11)
    .setScrollFactor(0)
    .setDepth(94);

  const barLabel = makeSharpText(scene, barX - 6, barY - 6, 'CAP : 0%', {
    fontSize: '8.5px',
    fontStyle: 'bold',
    color: '#ffe66d'
  }).setOrigin(0.5).setScrollFactor(0).setDepth(95);

  st.progressHudGroup = scene.add.container(0, 0, [panel, barBg, barFill, towerIcon, griffonIcon, barLabel])
    .setScrollFactor(0)
    .setDepth(90);

  st.hudBarFill = barFill;
  st.progGriffonIcon = griffonIcon;
  st.hudBarLabel = barLabel;
}

function updateFlightProgressHUD(scene) {
  const st = scene.levelState;
  if (!st.progressHudGroup || !st.hudBarFill || !st.hudBarLabel || !st.progGriffonIcon) return;

  const showBar = st.phase === 'cruise';
  st.progressHudGroup.setVisible(showBar);
  if (!showBar) return;

  const ratio = Phaser.Math.Clamp(st.flightTimeSec / 90, 0, 1);
  const pct = Math.floor(ratio * 100);
  st.hudBarFill.setFillStyle(0x72efdd, 1);
  st.hudBarFill.width = Math.max(2, st.progTrackWidth * ratio);
  st.progGriffonIcon.setPosition(st.progTrackLeft + st.progTrackWidth * ratio, st.progTrackY - 1);
  st.hudBarLabel.setText(`CAP : ${pct}%`);
}

// =========================================================
// SÉLECTION DU DUO
// =========================================================
function openFlightDuoSelectionModal(scene) {
  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  const group = scene.add.container(0, 0).setScrollFactor(0).setDepth(125);

  const backdrop = scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05030d, 0.86)
    .setInteractive();

  const panel = makeHDPanel(scene, cx, cy, 760, 326, {
    topColor: '#191038',
    bottomColor: '#0b061c',
    borderColor: '#ffbe0b',
    borderWidth: 2.5,
    radius: 16,
    alpha: 0.98
  });

  const title = makeSharpText(scene, cx, cy - 130, 'CHOISIS TON DUO POUR LE VOL', {
    isTitle: true,
    fontSize: '20px',
    color: '#72efdd'
  }).setOrigin(0.5);

  const navHint = makeSharpText(
    scene,
    cx,
    cy + 140,
    '◀ ▶ / Stick : Choisir   •   × / Entrée / Clic : Décoller',
    { fontSize: '12px', fontStyle: 'bold', color: '#ffd166' }
  ).setOrigin(0.5);

  const choices = [
    {
      key: 'timio',
      shortName: 'TIMIO',
      sheetKey: 'duo_timio_sheet',
      frame: 0,
      x: cx - 235,
      name: 'TIMIO & CONDOR',
      stat1: 'Vitesse : équilibrée',
      stat2: 'Souffle : éclair céleste',
      speed: 315,
      cooldown: 260,
      color: '#72efdd'
    },
    {
      key: 'celes',
      shortName: 'CÉLÈS',
      sheetKey: 'duo_celes_sheet',
      frame: 1,
      x: cx,
      name: 'CÉLÈS & ARTAX',
      stat1: 'Stabilité : élevée',
      stat2: 'Souffle : cadence vive',
      speed: 325,
      cooldown: 230,
      color: '#e0aaff'
    },
    {
      key: 'galathea',
      shortName: 'GALATHÉA',
      sheetKey: 'duo_galathea_sheet',
      frame: 2,
      x: cx + 235,
      name: 'GALATHÉA & AZZURIA',
      stat1: 'Agilité : maximale',
      stat2: 'Souffle : foudre rapide',
      speed: 355,
      cooldown: 270,
      color: '#ff9ebb'
    }
  ];

  group.add([backdrop, panel, title, navHint]);

  let selectedIndex = 0;
  let closed = false;
  const openedAt = performance.now();
  const cardContainers = [];
  const cardButtons = [];
  let pollEvent = null;
  let pollIntervalId = null;

  const cleanupModalListeners = () => {
    window.removeEventListener('keydown', onKeyDown);
    if (pollEvent && typeof pollEvent.remove === 'function') {
      pollEvent.remove(false);
      pollEvent = null;
    }
    if (pollIntervalId !== null) {
      clearInterval(pollIntervalId);
      pollIntervalId = null;
    }
    cardButtons.forEach((b) => {
      if (b && b.input) b.disableInteractive();
    });
    if (backdrop && backdrop.input) backdrop.disableInteractive();
  };

  const updateHighlight = () => {
    cardContainers.forEach((item, idx) => {
      const sel = idx === selectedIndex;
      item.container.setScale(sel ? 1.05 : 0.97);
      item.glowRing.setVisible(sel);
    });
  };

  const confirmChoice = (idx) => {
    if (closed || !scene || !scene.sys || !scene.sys.isActive()) return;
    closed = true;
    cleanupModalListeners();

    const chosen = choices[idx] || choices[0];
    sfx.init();
    sfx.switchOn();

    group.setVisible(false);
    const launchFlight = () => {
      if (group && group.scene) group.destroy(true);
      if (scene && scene.sys && scene.sys.isActive()) {
        startAerialFlightWithDuo(scene, chosen);
      }
    };

    if (scene.time && typeof scene.time.delayedCall === 'function') {
      scene.time.delayedCall(10, launchFlight);
    } else {
      setTimeout(launchFlight, 10);
    }
  };

  choices.forEach((ch, idx) => {
    const cardContainer = scene.add.container(ch.x, cy + 12);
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

    cardButtons.push(card);

    const portrait = fitSpriteHeight(scene.add.sprite(0, -64, 'portraits', ch.frame), 54);
    const nameTxt = makeSharpText(scene, 0, -20, ch.name, {
      fontSize: '14px',
      fontStyle: 'bold',
      color: ch.color
    }).setOrigin(0.5);

    const detailsTxt = makeSharpText(
      scene,
      0,
      36,
      `${ch.stat1}\n${ch.stat2}`,
      {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#ffffff',
        align: 'center',
        lineSpacing: 5
      }
    ).setOrigin(0.5);

    card.on('pointerover', () => {
      if (closed) return;
      if (selectedIndex !== idx) {
        selectedIndex = idx;
        sfx.blip();
        updateHighlight();
      }
    });

    card.on('pointerdown', (pointer, localX, localY, event) => {
      if (closed) return;
      if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
      selectedIndex = idx;
      updateHighlight();
      confirmChoice(idx);
    });

    cardContainer.add([glowRing, card, portrait, nameTxt, detailsTxt]);
    group.add(cardContainer);
    cardContainers.push({ container: cardContainer, glowRing });
  });

  updateHighlight();

  const onKeyDown = (e) => {
    if (closed) return;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'KeyQ') {
      e.preventDefault();
      selectedIndex = (selectedIndex + choices.length - 1) % choices.length;
      sfx.blip();
      updateHighlight();
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % choices.length;
      sfx.blip();
      updateHighlight();
    } else if (e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyE') {
      if (performance.now() - openedAt < 200) return;
      e.preventDefault();
      confirmChoice(selectedIndex);
    }
  };
  window.addEventListener('keydown', onKeyDown);

  scene.events.once('shutdown', cleanupModalListeners);

  let prevLeft = false;
  let prevRight = false;
  let prevConfirm = false;

  const pollGamepad = () => {
    if (closed || !scene.sys || !scene.sys.isActive()) {
      cleanupModalListeners();
      return;
    }
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let pad = null;
    for (let i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i].connected) {
        pad = pads[i];
        break;
      }
    }
    if (!pad) return;

    const axisX = pad.axes && pad.axes.length > 0 ? pad.axes[0] : 0;
    const dpadLeft = !!(pad.buttons[14] && pad.buttons[14].pressed);
    const dpadRight = !!(pad.buttons[15] && pad.buttons[15].pressed);
    const leftNow = dpadLeft || axisX < -0.55;
    const rightNow = dpadRight || axisX > 0.55;
    const confirmNow = !!(
      (pad.buttons[0] && pad.buttons[0].pressed) ||
      (pad.buttons[2] && pad.buttons[2].pressed) ||
      (pad.buttons[9] && pad.buttons[9].pressed)
    );

    if (leftNow && !prevLeft) {
      selectedIndex = (selectedIndex + choices.length - 1) % choices.length;
      sfx.blip();
      updateHighlight();
    } else if (rightNow && !prevRight) {
      selectedIndex = (selectedIndex + 1) % choices.length;
      sfx.blip();
      updateHighlight();
    }
    if (confirmNow && !prevConfirm && performance.now() - openedAt > 200) {
      confirmChoice(selectedIndex);
    }
    prevLeft = leftNow;
    prevRight = rightNow;
    prevConfirm = confirmNow;
  };

  if (scene.time && typeof scene.time.addEvent === 'function') {
    pollEvent = scene.time.addEvent({
      delay: 30,
      loop: true,
      callback: pollGamepad
    });
  } else {
    pollIntervalId = setInterval(pollGamepad, 30);
  }
}

function startAerialFlightWithDuo(scene, choice) {
  const st = scene.levelState;
  if (!st || !st.mountSprite) return;

  hideLevel4BasePlayer(scene);

  st.selectedRider = choice;
  st.riderChosen = true;
  st.phase = 'cruise';
  st.flightTimeSec = 0;
  st.heart30Spawned = false;
  st.heart60Spawned = false;
  st.wingFrame = 0;
  st.mountSprite.setVisible(true);

  if (scene.textures.exists(choice.sheetKey) && scene.textures.get(choice.sheetKey).key !== '__MISSING') {
    st.mountSprite.setTexture(choice.sheetKey, 0);
    st.mountSprite.setScale(0.28);
  } else {
    st.mountSprite.setTexture('sky_player_bolt');
    st.mountSprite.setScale(1.8);
  }

  if (scene.heroNameText) scene.heroNameText.setText(choice.shortName);
  if (scene.heroPortrait && scene.textures.exists('portraits')) {
    scene.heroPortrait.setTexture('portraits', choice.frame);
    fitSpriteHeight(scene.heroPortrait, HUD_PORTRAIT_TARGET_H);
  }
  if (scene.setActionButtonVisible) {
    scene.setActionButtonVisible(true);
  }

  if (scene.objectiveText) {
    scene.objectiveText.setText(`${choice.name} prend son envol dans les nuages.`);
  }
}

// =========================================================
// PILOTAGE EN VUE ARRIÈRE & ATTAQUES AÉRIENNES
// =========================================================
function updateRiderControls(scene, now, dt, isBoosted) {
  const st = scene.levelState;
  const moveSpeed = (st.selectedRider ? st.selectedRider.speed : 320) * (isBoosted ? 1.25 : 1.0);

  let moveX = 0;
  let moveY = 0;
  let fireTriggered = false;

  if (scene.cursors) {
    if (scene.cursors.left.isDown) moveX -= 1;
    if (scene.cursors.right.isDown) moveX += 1;
    if (scene.cursors.up.isDown) moveY -= 1;
    if (scene.cursors.down.isDown) moveY += 1;
  }
  if (scene.keys) {
    if (scene.keys.left.isDown) moveX -= 1;
    if (scene.keys.right.isDown) moveX += 1;
    if (scene.keys.up.isDown) moveY -= 1;
    if (scene.keys.down.isDown) moveY += 1;
  }

  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  let firePadNow = false;
  for (let i = 0; i < pads.length; i++) {
    const pad = pads[i];
    if (pad && pad.connected) {
      const ax = pad.axes && pad.axes.length > 0 ? pad.axes[0] : 0;
      const ay = pad.axes && pad.axes.length > 1 ? pad.axes[1] : 0;
      if (Math.abs(ax) > 0.25) moveX += ax;
      if (Math.abs(ay) > 0.25) moveY += ay;
      if (pad.buttons[14] && pad.buttons[14].pressed) moveX -= 1;
      if (pad.buttons[15] && pad.buttons[15].pressed) moveX += 1;
      if (pad.buttons[12] && pad.buttons[12].pressed) moveY -= 1;
      if (pad.buttons[13] && pad.buttons[13].pressed) moveY += 1;

      firePadNow = !!(
        (pad.buttons[0] && pad.buttons[0].pressed) ||
        (pad.buttons[2] && pad.buttons[2].pressed) ||
        (pad.buttons[7] && pad.buttons[7].pressed)
      );
      break;
    }
  }

  if (firePadNow && !st.prevFirePad) {
    fireTriggered = true;
  }
  st.prevFirePad = firePadNow;

  if (fireTriggered && !scene.dialogueActive && now - (st.dialogueEndedAt || -99999) > 220) {
    if (st.phase === 'cruise' || st.phase === 'harpie_fight') {
      fireAerialAttack(scene);
    }
  }

  moveX = Phaser.Math.Clamp(moveX, -1, 1);
  moveY = Phaser.Math.Clamp(moveY, -1, 1);

  st.riderX = Phaser.Math.Clamp(st.riderX + moveX * moveSpeed * dt, 95, scene.worldWidth - 95);
  st.riderY = Phaser.Math.Clamp(st.riderY + moveY * (moveSpeed * 0.85) * dt, 185, 405);

  st.wingTimer += dt * (isBoosted ? 15 : moveY < 0 ? 11.5 : 8.5);
  const frame = Math.floor(st.wingTimer) % 4;
  if (frame !== st.wingFrame) {
    st.wingFrame = frame;
    if (st.mountSprite && st.mountSprite.active && st.selectedRider && scene.textures.exists(st.selectedRider.sheetKey)) {
      st.mountSprite.setFrame(frame);
    }
  }

  const bobY = Math.sin(st.wingTimer * Math.PI * 0.5) * 4;
  const bankAngle = moveX * 13;

  st.mountSprite.setPosition(st.riderX, st.riderY + bobY);
  st.mountSprite.setAngle(bankAngle);

  const heightRatio = (st.riderY - 185) / (405 - 185);
  st.shadowEllipse.setPosition(st.riderX, 434);
  st.shadowEllipse.setScale(0.55 + heightRatio * 0.65);
  st.shadowEllipse.setAlpha(0.18 + heightRatio * 0.28);
}

function fireAerialAttack(scene) {
  const st = scene.levelState;
  const now = scene.time.now;
  const cd = st.selectedRider ? st.selectedRider.cooldown : 270;
  if (now - st.lastShotTime < cd) return;
  st.lastShotTime = now;

  sfx.throwShoe();
  const startX = st.riderX;
  const startY = st.riderY - 22;
  const bolt = scene.add.sprite(startX, startY, 'sky_player_bolt').setDepth(14).setScale(1.15);

  st.bolts.push({
    sprite: bolt,
    x: startX,
    startY,
    y: startY,
    z: 0.96
  });
}

// =========================================================
// PROJECTION EN PERSPECTIVE & ÉLÉMENTS DE VOL
// =========================================================
function projectToScreen(scene, normX, normY, z) {
  const w = scene.worldWidth;
  const horizonY = 178;
  const persp = Math.pow(Math.max(0.04, z), 1.35);
  const screenX = w / 2 + normX * (w * 0.44) * persp;
  const screenY = horizonY + (normY + 0.45) * 235 * persp;
  const scale = 0.16 + persp * 1.25;
  return { x: screenX, y: screenY, scale };
}

function spawnWindRing(scene) {
  const st = scene.levelState;
  const hasRingPng = scene.textures.exists('l4_raw_cerclevitesse') && scene.textures.get('l4_raw_cerclevitesse').key !== '__MISSING';
  const obj = hasRingPng ? scene.add.sprite(0, 0, 'l4_raw_cerclevitesse').setDepth(9) : scene.add.graphics().setDepth(9);

  if (!hasRingPng) {
    obj.lineStyle(4, 0xffbe0b, 0.95);
    obj.strokeCircle(0, 0, 28);
  }

  st.rings.push({
    obj,
    hasRingPng,
    normX: Phaser.Math.FloatBetween(-0.85, 0.85),
    normY: Phaser.Math.FloatBetween(-0.30, 0.38),
    driftX: Phaser.Math.FloatBetween(-0.08, 0.08),
    driftY: Phaser.Math.FloatBetween(-0.05, 0.05),
    z: 0.08
  });
}

function updateRingsPerspective(scene, time, dt, speedFactor) {
  const st = scene.levelState;
  for (let i = st.rings.length - 1; i >= 0; i--) {
    const r = st.rings[i];
    r.z += dt * 0.34 * speedFactor;
    r.normX = Phaser.Math.Clamp(r.normX + (r.driftX || 0) * dt, -0.88, 0.88);
    r.normY = Phaser.Math.Clamp(r.normY + (r.driftY || 0) * dt, -0.32, 0.40);

    const p = projectToScreen(scene, r.normX, r.normY, r.z);
    r.obj.setPosition(p.x, p.y);
    r.obj.setScale(r.hasRingPng ? p.scale * 0.14 : p.scale);

    if (r.z >= 0.88 && r.z <= 1.02) {
      const dist = Math.hypot(p.x - st.riderX, p.y - st.riderY);
      if (dist <= 54) {
        sfx.switchOn();
        st.boostUntil = time + 1700;
        r.obj.destroy();
        st.rings.splice(i, 1);
        continue;
      }
    }

    if (r.z > 1.08) {
      r.obj.destroy();
      st.rings.splice(i, 1);
    }
  }
}

function spawnFloatingHeart(scene, fixedNormX = null) {
  const st = scene.levelState;
  const sprite = scene.add.sprite(0, 0, 'l4_heart_classic').setDepth(10);
  st.hearts.push({
    sprite,
    normX: fixedNormX !== null ? fixedNormX : Phaser.Math.FloatBetween(-0.65, 0.65),
    normY: Phaser.Math.FloatBetween(-0.14, 0.24),
    z: 0.08,
    bob: Phaser.Math.FloatBetween(0, Math.PI * 2)
  });
}

function updateHeartsPerspective(scene, dt, speedFactor) {
  const st = scene.levelState;
  for (let i = st.hearts.length - 1; i >= 0; i--) {
    const hrt = st.hearts[i];
    hrt.z += dt * 0.26 * speedFactor;
    hrt.bob += dt * 5;
    const p = projectToScreen(scene, hrt.normX, hrt.normY + Math.sin(hrt.bob) * 0.03, hrt.z);
    hrt.sprite.setPosition(p.x, p.y);
    hrt.sprite.setScale(Math.max(0.35, p.scale * 1.45));

    if (hrt.z >= 0.88 && hrt.z <= 1.04) {
      const dist = Math.hypot(p.x - st.riderX, p.y - st.riderY);
      if (dist <= 48) {
        sfx.switchOn();
        if (scene.lives < (scene.maxLives || 3)) {
          scene.lives += 1;
          if (scene.updateHeartsUI) scene.updateHeartsUI();
        }
        hrt.sprite.destroy();
        st.hearts.splice(i, 1);
        continue;
      }
    }

    if (hrt.z > 1.08) {
      hrt.sprite.destroy();
      st.hearts.splice(i, 1);
    }
  }
}

function spawnSkyObstacleWave(scene) {
  const st = scene.levelState;
  const hasStormCloud = scene.textures.exists('l4_raw_nuagemenacant') && scene.textures.get('l4_raw_nuagemenacant').key !== '__MISSING';
  const texKey = hasStormCloud ? 'l4_raw_nuagemenacant' : 'sky_bird_enemy';

  const sprite = scene.add.sprite(0, 0, texKey).setDepth(10);
  st.obstacles.push({
    sprite,
    hasStormCloud,
    destroyed: false,
    normX: Phaser.Math.FloatBetween(-0.82, 0.82),
    normY: Phaser.Math.FloatBetween(-0.26, 0.36),
    z: 0.07,
    wobble: Phaser.Math.FloatBetween(0, Math.PI * 2)
  });
}

function updateObstaclesPerspective(scene, time, dt, speedFactor) {
  const st = scene.levelState;
  const now = time || scene.time.now;

  for (let i = st.obstacles.length - 1; i >= 0; i--) {
    const ob = st.obstacles[i];
    if (!ob || ob.destroyed || !ob.sprite || !ob.sprite.active) {
      st.obstacles.splice(i, 1);
      continue;
    }

    ob.z += dt * 0.34 * speedFactor;
    ob.wobble += dt * 5;
    const p = projectToScreen(scene, ob.normX + Math.sin(ob.wobble) * 0.04, ob.normY, ob.z);
    ob.sprite.setPosition(p.x, p.y);
    ob.sprite.setScale(ob.hasStormCloud ? p.scale * 0.085 : p.scale * 0.95);

    const canTakeHit = now - (st.lastHurtAt || -99999) > 1500;
    if (ob.z >= 0.91 && ob.z <= 1.04 && canTakeHit && (st.phase === 'cruise' || st.phase === 'harpie_fight')) {
      const dist = Math.hypot(p.x - st.riderX, p.y - st.riderY);
      if (dist <= 34) {
        ob.destroyed = true;
        ob.sprite.destroy();
        st.obstacles.splice(i, 1);
        damageAerialRider(scene, now);
        continue;
      }
    }

    if (ob.z > 1.08) {
      ob.destroyed = true;
      ob.sprite.destroy();
      st.obstacles.splice(i, 1);
    }
  }
}

function updateHitAuraEffect(scene, time) {
  const st = scene.levelState;
  if (!st.hitAuraGfx) return;

  if (time < st.hitAuraUntil) {
    const remain = (st.hitAuraUntil - time) / 450;
    st.hitAuraGfx.setVisible(true);
    st.hitAuraGfx.clear();
    st.hitAuraGfx.lineStyle(3, 0xff2a55, Math.min(1, remain * 1.4));
    st.hitAuraGfx.strokeEllipse(st.riderX, st.riderY, 92 + (1 - remain) * 24, 64 + (1 - remain) * 18);
    st.hitAuraGfx.lineStyle(2, 0xffe66d, Math.min(0.9, remain));
    st.hitAuraGfx.strokeEllipse(st.riderX, st.riderY, 74, 50);
  } else {
    st.hitAuraGfx.setVisible(false);
  }
}

function damageAerialRider(scene, time) {
  const st = scene.levelState;
  const now = time || scene.time.now;

  if (now - (st.lastHurtAt || -99999) <= 1500) return;
  st.lastHurtAt = now;

  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.shake(190, 0.012);
  }
  st.hitAuraUntil = now + 450;
  st.mountSprite.setTint(0xff2a55);
  scene.time.delayedCall(240, () => {
    if (st.mountSprite && st.mountSprite.active) st.mountSprite.clearTint();
  });

  sfx.hurt();

  const nativeHurtFn =
    typeof scene.takeDamage === 'function'
      ? scene.takeDamage.bind(scene)
      : typeof scene.hurtPlayer === 'function'
        ? scene.hurtPlayer.bind(scene)
        : typeof scene.applyDamage === 'function'
          ? scene.applyDamage.bind(scene)
          : null;

  if (nativeHurtFn) {
    const prevLives = typeof scene.lives === 'number' ? scene.lives : 3;
    nativeHurtFn(1);
    if (typeof scene.lives === 'number' && scene.lives === prevLives) {
      scene.lives = Math.max(0, prevLives - 1);
      if (typeof scene.updateHeartsUI === 'function') {
        scene.updateHeartsUI(scene.lives);
      }
    }
  } else {
    const currentLives = typeof scene.lives === 'number' ? scene.lives : 3;
    const nextLives = Math.max(0, currentLives - 1);
    scene.lives = nextLives;

    if (typeof scene.updateHeartsUI === 'function') {
      scene.updateHeartsUI(nextLives);
    }
  }

  if (typeof scene.lives === 'number' && scene.lives <= 0) {
    stopLevel4SkyMusic();
    if (typeof scene.triggerLevelGameOver === 'function') {
      scene.triggerLevelGameOver();
    } else if (typeof scene.triggerGameOver === 'function') {
      scene.triggerGameOver();
    } else if (scene.scene && typeof scene.scene.start === 'function') {
      scene.scene.start('GameOverScene', { levelId: 'level4' });
    }
  }
}

// =========================================================
// PHASE 2 : RENCONTRE AVEC NYXARA
// =========================================================
function triggerHarpieAmbush(scene) {
  const st = scene.levelState;
  if (st.phase !== 'cruise') return;
  st.phase = 'harpie_intro';
  updateFlightProgressHUD(scene);

  st.obstacles.forEach((o) => {
    if (o && o.sprite && o.sprite.active) o.sprite.destroy();
  });
  st.obstacles = [];

  startLevel4SkyMusic('harpie');

  scene.startDialogue(
    [
      {
        speaker: 'NYXARA',
        portraitKey: scene.textures.exists('l4_nyxara_portrait') ? 'l4_nyxara_portrait' : undefined,
        portraitFrame: 2,
        color: '#ff9ebb',
        text: "Halte là ! Personne ne passe aux abords de la Tour Nuage sans m'affronter !"
      },
      {
        speaker: 'TIMIO',
        portraitFrame: 0,
        color: '#72efdd',
        text: "Elle nous barre le chemin ! Reste vigilant dans les airs !"
      }
    ],
    () => {
      st.phase = 'harpie_fight';
      st.harpieHp = 10;
      st.harpieMaxHp = 10;
      st.harpieX = 0;
      st.harpieY = -0.14;
      st.harpieZ = 0.44;
      st.harpieStateTimer = 0;
      st.harpieBackExposed = false;
      st.harpieAttackCount = 0;

      const hasFace = scene.textures.exists('nyxara_face_sheet');
      st.harpie = scene.add
        .sprite(scene.worldWidth / 2, 220, hasFace ? 'nyxara_face_sheet' : 'harpie_wave', hasFace ? 0 : undefined)
        .setDepth(11);

      if (scene.objectiveText) {
        scene.objectiveText.setText("Nyxara te barre la route vers la Tour Nuage !");
      }
    }
  );
}

function updateHarpieEncounter(scene, time, dt) {
  const st = scene.levelState;
  if (!st.harpie || !st.harpie.active) return;

  st.harpieStateTimer += dt;

  const cycle = st.harpieStateTimer % 4.8;
  const wasExposed = st.harpieBackExposed;
  st.harpieBackExposed = cycle >= 2.6;

  if (st.harpieBackExposed !== wasExposed) {
    const sheetKey = st.harpieBackExposed ? 'nyxara_dos_sheet' : 'nyxara_face_sheet';
    if (scene.textures.exists(sheetKey)) {
      st.harpie.setTexture(sheetKey, 0);
    }
    if (!st.harpieBackExposed) {
      spawnHarpieAttack(scene);
    }
  }

  const hFrame = Math.floor(st.harpieStateTimer * 8) % 4;
  const activeSheet = st.harpieBackExposed ? 'nyxara_dos_sheet' : 'nyxara_face_sheet';
  if (scene.textures.exists(activeSheet)) {
    st.harpie.setFrame(hFrame);
  }

  st.harpieX = Math.sin(st.harpieStateTimer * 1.45) * 0.62;
  st.harpieY = -0.14 + Math.cos(st.harpieStateTimer * 2.1) * 0.14;
  st.harpieZ = st.harpieBackExposed ? 0.52 : 0.44;

  const p = projectToScreen(scene, st.harpieX, st.harpieY, st.harpieZ);
  st.harpie.setPosition(p.x, p.y);
  st.harpie.setScale(scene.textures.exists(activeSheet) ? p.scale * 0.34 : p.scale * 1.45);

  if (time < st.harpieHitFlashUntil) {
    st.harpie.setTint(0xffe66d);
  } else {
    st.harpie.clearTint();
  }
}

function spawnHarpieAttack(scene) {
  const st = scene.levelState;
  sfx.playTone(210, 120, 0.16, 'sawtooth', 0.05);

  const hasNyxaraAtk = scene.textures.exists('attaque_nyxara_sheet');
  const patternIndex = (st.harpieAttackCount || 0) % 4;
  st.harpieAttackCount = (st.harpieAttackCount || 0) + 1;

  if (!hasNyxaraAtk) {
    const spr = scene.add.sprite(0, 0, 'harpie_wave').setDepth(11);
    st.harpieShots.push({
      sprite: spr,
      hasNyxaraAtk: false,
      patternIndex,
      normX: st.harpieX,
      normY: st.harpieY + 0.05,
      z: st.harpieZ
    });
    return;
  }

  if (patternIndex === 1) {
    [-0.14, 0, 0.14].forEach((offsetX, idx) => {
      const spr = scene.add.sprite(0, 0, 'attaque_nyxara_sheet', 1).setDepth(11);
      st.harpieShots.push({
        sprite: spr,
        hasNyxaraAtk: true,
        patternIndex: 1,
        fanOffset: (idx - 1) * 0.22,
        normX: st.harpieX + offsetX,
        normY: st.harpieY + 0.05,
        z: st.harpieZ
      });
    });
    return;
  }

  const spr = scene.add.sprite(0, 0, 'attaque_nyxara_sheet', patternIndex).setDepth(11);
  st.harpieShots.push({
    sprite: spr,
    hasNyxaraAtk: true,
    patternIndex,
    fanOffset: 0,
    normX: st.harpieX,
    normY: st.harpieY + 0.05,
    z: st.harpieZ
  });
}

function updateHarpieProjectiles(scene, time, dt) {
  const st = scene.levelState;
  const now = time || scene.time.now;

  for (let i = st.harpieShots.length - 1; i >= 0; i--) {
    const shot = st.harpieShots[i];
    if (!shot || !shot.sprite || !shot.sprite.active) {
      st.harpieShots.splice(i, 1);
      continue;
    }

    shot.z += dt * 0.52;
    if (shot.fanOffset) {
      shot.normX = Phaser.Math.Clamp(shot.normX + shot.fanOffset * dt, -0.92, 0.92);
    }

    const p = projectToScreen(scene, shot.normX, shot.normY, shot.z);
    shot.sprite.setPosition(p.x, p.y);

    if (shot.hasNyxaraAtk) {
      if (shot.patternIndex === 0) {
        shot.sprite.setScale(p.scale * (0.18 + shot.z * 0.14));
      } else if (shot.patternIndex === 1) {
        shot.sprite.setScale(p.scale * 0.22);
        shot.sprite.setAngle((shot.fanOffset || 0) * 45);
      } else if (shot.patternIndex === 2) {
        shot.sprite.setScale(p.scale * 0.23);
        shot.sprite.angle += dt * 260;
      } else {
        const pulse = 1 + Math.sin(now * 0.03) * 0.14;
        shot.sprite.setScale(p.scale * 0.23 * pulse);
      }
    } else {
      shot.sprite.setScale(p.scale * 1.25);
    }

    const canTakeHit = now - (st.lastHurtAt || -99999) > 1500;
    if (shot.z >= 0.91 && shot.z <= 1.04 && canTakeHit && st.phase === 'harpie_fight') {
      const dist = Math.hypot(p.x - st.riderX, p.y - st.riderY);
      if (dist <= 36) {
        shot.sprite.destroy();
        st.harpieShots.splice(i, 1);
        damageAerialRider(scene, now);
        continue;
      }
    }

    if (shot.z > 1.08) {
      shot.sprite.destroy();
      st.harpieShots.splice(i, 1);
    }
  }
}

function updatePlayerBolts(scene, time, dt) {
  const st = scene.levelState;
  for (let i = st.bolts.length - 1; i >= 0; i--) {
    const b = st.bolts[i];
    if (!b || !b.sprite || !b.sprite.active) {
      st.bolts.splice(i, 1);
      continue;
    }

    b.z -= dt * 1.45;
    const travelFactor = Phaser.Math.Clamp((0.96 - b.z) / 0.82, 0, 1);
    const targetX = b.x;
    const targetY = Phaser.Math.Linear(b.startY, b.startY - 125, travelFactor);

    b.sprite.setPosition(targetX, targetY);
    b.sprite.setScale(Phaser.Math.Linear(1.15, 0.55, travelFactor));

    let consumed = false;

    for (let j = st.obstacles.length - 1; j >= 0; j--) {
      const ob = st.obstacles[j];
      if (!ob || ob.destroyed || !ob.sprite || !ob.sprite.active) continue;
      if (Math.abs(ob.z - b.z) < 0.14) {
        const dist = Math.hypot(ob.sprite.x - targetX, ob.sprite.y - targetY);
        if (dist <= 40) {
          ob.destroyed = true;
          sfx.blip();
          ob.sprite.destroy();
          st.obstacles.splice(j, 1);
          consumed = true;
          break;
        }
      }
    }

    if (!consumed && st.phase === 'harpie_fight' && st.harpie && st.harpie.active) {
      if (Math.abs(st.harpieZ - b.z) < 0.16) {
        const dist = Math.hypot(st.harpie.x - targetX, st.harpie.y - targetY);
        if (dist <= 54) {
          consumed = true;
          if (st.harpieBackExposed) {
            st.harpieHp = Math.max(0, st.harpieHp - 1);
            st.harpieHitFlashUntil = time + 180;
            sfx.switchOn();

            if (st.harpieHp <= 0) {
              beginFinalTowerApproach(scene);
            }
          } else {
            sfx.locked();
          }
        }
      }
    }

    if (consumed || travelFactor >= 1 || b.z <= 0.14) {
      b.sprite.destroy();
      st.bolts.splice(i, 1);
    }
  }
}

function beginFinalTowerApproach(scene) {
  const st = scene.levelState;
  if (st.phase !== 'harpie_fight') return;
  st.phase = 'final_approach';
  st.finalApproachElapsed = 0;
  updateFlightProgressHUD(scene);

  st.harpieShots.forEach((s) => s.sprite.destroy());
  st.harpieShots = [];

  if (st.harpie) {
    const targetHarpie = st.harpie;
    st.harpie = null;
    scene.tweens.add({
      targets: targetHarpie,
      alpha: 0,
      scale: 0.05,
      duration: 450,
      onComplete: () => {
        if (targetHarpie && targetHarpie.active) targetHarpie.destroy();
      }
    });
  }

  if (scene.objectiveText) {
    scene.objectiveText.setText("Cap sur la Tour Nuage !");
  }
}

function beginFadeToBlackAndVictory(scene) {
  const st = scene.levelState;
  if (st.phase === 'victory') return;
  st.phase = 'victory';
  updateFlightProgressHUD(scene);

  stopLevel4SkyMusic();
  sfx.victory();

  const victoryData = { levelId: 'level4' };

  if (st.fadeOverlay && st.fadeOverlay.active) {
    st.fadeOverlay.setAlpha(0);
    scene.tweens.add({
      targets: st.fadeOverlay,
      alpha: 1,
      duration: 1200,
      ease: 'Linear',
      onComplete: () => {
        if (scene.sys && scene.sys.isActive()) {
          scene.scene.start('VictoryScene', victoryData);
        }
      }
    });
  } else if (scene.sys && scene.sys.isActive()) {
    scene.scene.start('VictoryScene', victoryData);
  }
}

// =========================================================
// MUSIQUE ORCHESTRALE AÉRIENNE DÉDIÉE AU NIVEAU 4
// =========================================================
const level4BgmState = {
  timerId: null,
  step: 0,
  playing: false,
  mode: 'cruise'
};

function stopLevel4SkyMusic() {
  level4BgmState.playing = false;
  if (level4BgmState.timerId) {
    clearInterval(level4BgmState.timerId);
    level4BgmState.timerId = null;
  }
  level4BgmState.step = 0;
}

function startLevel4SkyMusic(mode = 'cruise') {
  if (level4BgmState.playing && level4BgmState.timerId && level4BgmState.mode === mode) return;
  stopLevel4SkyMusic();

  if (typeof sfx === 'undefined') return;
  sfx.init();
  if (sfx.bgmTimer) {
    clearInterval(sfx.bgmTimer);
    sfx.bgmTimer = null;
  }
  sfx.currentTrack = 'level4_sky';
  sfx.bgmPaused = false;
  level4BgmState.mode = mode;

  const N = {
    E2: 82.41, F2: 87.31, Fs2: 92.50, G2: 98.00, Gs2: 103.83, A2: 110.00, B2: 123.47,
    Cs3: 138.59, D3: 146.83, E3: 164.81, Fs3: 185.00, Gs3: 207.65, A3: 220.00, B3: 246.94,
    Cs4: 277.18, D4: 293.66, E4: 329.63, Fs4: 369.99, Gs4: 415.30, A4: 440.00, B4: 493.88,
    Cs5: 554.37, D5: 587.33, E5: 659.25, Fs5: 739.99, Gs5: 830.61
  };

  const cruiseTrack = {
    stepMs: 155,
    padVol: 0.030,
    harpVol: 0.040,
    leadVol: 0.046,
    bassVol: 0.052,
    chords: {
      0:  [N.E3, N.Gs3, N.B3, N.E4],
      8:  [N.B2, N.Fs3, N.B3, N.Ds4 || 311.13],
      16: [N.Cs3, N.Gs3, N.Cs4, N.E4],
      24: [N.A2, N.E3, N.A3, N.Cs4],
      32: [N.E3, N.Gs3, N.B3, N.E4],
      40: [N.Fs3, N.A3, N.Cs4, N.Fs4],
      48: [N.A2, N.E3, N.A3, N.Cs4],
      56: [N.B2, N.Fs3, N.A3, N.B3]
    },
    harp: [
      N.E4, N.B4, N.Gs4, N.B4, N.E5, N.B4, N.Gs4, N.E4,
      N.B3, N.Fs4, N.B4, N.Fs4, N.E5, N.B4, N.Fs4, N.B3,
      N.Cs4, N.Gs4, N.E4, N.Gs4, N.Cs5, N.Gs4, N.E4, N.Cs4,
      N.A3, N.E4, N.Cs4, N.E4, N.A4, N.Cs5, N.A4, N.E4,
      N.E4, N.Gs4, N.B4, N.E5, N.Gs5, N.E5, N.B4, N.Gs4,
      N.Fs4, N.A4, N.Cs5, N.Fs5, N.A4, N.Cs5, N.Fs4, N.A4,
      N.A3, N.E4, N.A4, N.Cs5, N.E5, N.Cs5, N.A4, N.E4,
      N.B3, N.Fs4, N.A4, N.B4, N.E5, N.B4, N.Gs4, 0
    ],
    lead: [
      N.B4, 0, N.Cs5, N.E5, N.Gs5, 0, N.Fs5, N.E5,
      N.Fs5, 0, 0, 0, N.E5, 0, N.Cs5, N.B4,
      N.Cs5, 0, N.E5, 0, N.Gs5, 0, N.Fs5, N.E5,
      N.Cs5, 0, 0, 0, N.B4, 0, N.A4, 0,
      N.Gs4, 0, N.B4, N.E5, N.Fs5, 0, N.Gs5, N.E5,
      N.A4, 0, N.Cs5, 0, N.Fs5, 0, N.E5, N.Cs5,
      N.E5, 0, N.Cs5, N.B4, N.A4, 0, N.B4, N.Cs5,
      N.B4, 0, 0, 0, N.E5, 0, 0, 0
    ],
    bass: [
      N.E2, 0, 0, N.B2, N.E2, 0, 0, 0,
      N.B2, 0, 0, N.Fs2, N.B2, 0, 0, 0,
      N.Cs3, 0, 0, N.Gs2, N.Cs3, 0, 0, 0,
      N.A2, 0, 0, N.E2, N.A2, 0, N.B2, 0,
      N.E2, 0, 0, N.B2, N.E2, 0, 0, 0,
      N.Fs2, 0, 0, N.Cs3, N.Fs2, 0, 0, 0,
      N.A2, 0, 0, N.E2, N.A2, 0, 0, 0,
      N.B2, 0, 0, N.Fs2, N.B2, 0, 0, 0
    ],
    timpani: { 0: 82, 16: 69, 32: 82, 48: 110, 56: 123 }
  };

  const harpieTrack = {
    stepMs: 128,
    padVol: 0.026,
    harpVol: 0.036,
    leadVol: 0.050,
    bassVol: 0.064,
    chords: {
      0:  [N.Cs3, N.E3, N.Gs3, N.Cs4],
      8:  [N.A2, N.E3, N.A3, N.Cs4],
      16: [N.Fs2, N.Cs3, N.Fs3, N.A3],
      24: [N.Gs2, N.B2, N.E3, N.Gs3]
    },
    harp: [
      N.Cs4, N.Gs4, N.E4, N.Gs4, N.Cs5, N.Gs4, N.E4, N.Cs4,
      N.A3, N.E4, N.Cs4, N.E4, N.A4, N.E4, N.Cs4, N.A3,
      N.Fs3, N.Cs4, N.A4, N.Cs5, N.Fs5, N.Cs5, N.A4, N.Fs4,
      N.Gs3, N.B3, N.E4, N.Gs4, N.B4, N.Gs4, N.E4, N.B3
    ],
    lead: [
      N.Cs5, 0, N.E5, N.Fs5, N.Gs5, 0, N.Fs5, N.E5,
      N.Cs5, 0, N.B4, 0, N.A4, 0, N.B4, N.Cs5,
      N.A4, 0, N.Cs5, N.Fs5, N.E5, 0, N.Cs5, N.B4,
      N.Gs4, 0, N.B4, 0, N.Cs5, 0, 0, 0
    ],
    bass: [
      N.Cs3, 0, N.Cs3, N.Gs2, N.Cs3, 0, N.E3, N.Gs3,
      N.A2, 0, N.A2, N.E2, N.A2, 0, N.Cs3, N.E3,
      N.Fs2, 0, N.Fs2, N.Cs3, N.Fs2, 0, N.A2, N.Cs3,
      N.Gs2, 0, N.B2, 0, N.Gs2, 0, N.B2, 0
    ],
    timpani: { 0: 69, 4: 104, 8: 110, 12: 82, 16: 92, 20: 110, 24: 104, 28: 104 }
  };

  const track = mode === 'harpie' ? harpieTrack : cruiseTrack;
  level4BgmState.playing = true;
  level4BgmState.step = 0;

  const tick = () => {
    if (!level4BgmState.playing) return;
    if (sfx.ctx && sfx.ctx.state === 'suspended' && !sfx.bgmPaused) {
      sfx.ctx.resume().catch(() => {});
    }
    if (!sfx.bgmPaused && !sfx.bgmMuted) {
      const len = track.lead.length;
      const idx = level4BgmState.step % len;
      const stepSec = track.stepMs / 1000;

      if (track.chords[idx]) {
        sfx.playStringPad(track.chords[idx], stepSec * 8.2, track.padVol);
      }
      if (track.harp[idx]) {
        sfx.playHarpPluck(track.harp[idx], stepSec * 3.2, track.harpVol);
      }
      if (track.lead[idx]) {
        let holdSteps = 1;
        while (idx + holdSteps < len && track.lead[idx + holdSteps] === 0 && holdSteps < 4) {
          holdSteps++;
        }
        const timbre = mode === 'harpie' ? 'brass' : 'flute';
        sfx.playSoloLead(track.lead[idx], stepSec * holdSteps * 1.05, track.leadVol, timbre);
      }
      if (track.bass[idx]) {
        sfx.playOrchestralBass(track.bass[idx], stepSec * 2.5, track.bassVol);
      }
      if (track.timpani[idx]) {
        sfx.playTimpani(track.timpani[idx], 0.045);
      }

      level4BgmState.step++;
    }
  };

  tick();
  level4BgmState.timerId = setInterval(tick, track.stepMs);
}

if (typeof sfx !== 'undefined' && !sfx.__level4Patched) {
  sfx.__level4Patched = true;
  const _origStartBGM = sfx.startBGM.bind(sfx);
  const _origStopBGM = sfx.stopBGM.bind(sfx);

  sfx.startBGM = function (trackId) {
    if (trackId === 'level4' || trackId === 'level4_sky') {
      _origStopBGM();
      startLevel4SkyMusic('cruise');
      return;
    }
    stopLevel4SkyMusic();
    _origStartBGM(trackId);
  };

  sfx.stopBGM = function () {
    stopLevel4SkyMusic();
    _origStopBGM();
  };
}
