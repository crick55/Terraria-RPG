// =========================================================
// NIVEAU 4 : ENVOL VERS LA TOUR NUAGE (VUE ARRIÈRE AÉRIENNE)
// =========================================================
const L4_FLIGHT_DURATION_SEC = 108;
const L4_NYXARA_MAX_HP = 25;

// Sauvegarde persistante du checkpoint (survit au redémarrage de la scène)
let level4CheckpointState = {
  reachedHarpie: false,
  selectedRiderKey: 'timio'
};

const L4_RIDER_CHOICES = [
  {
    key: 'timio',
    shortName: 'TIMIO',
    sheetKey: 'duo_timio_sheet',
    frame: 0,
    boltTint: 0x72efdd,
    name: 'TIMIO & CONDOR',
    speed: 315,
    cooldown: 260,
    color: '#72efdd'
  },
  {
    key: 'celes',
    shortName: 'CÉLÈS',
    sheetKey: 'duo_celes_sheet',
    frame: 2,
    boltTint: 0xe0aaff,
    name: 'CÉLÈS & ARTAX',
    speed: 325,
    cooldown: 230,
    color: '#e0aaff'
  },
  {
    key: 'galathea',
    shortName: 'GALATHÉA',
    sheetKey: 'duo_galathea_sheet',
    frame: 1,
    boltTint: 0xff9ebb,
    name: 'GALATHÉA & AZZURIA',
    speed: 355,
    cooldown: 270,
    color: '#ff9ebb'
  }
];

function resetLevel4Checkpoint() {
  level4CheckpointState.reachedHarpie = false;
  level4CheckpointState.selectedRiderKey = 'timio';
}

registerLevel({
  id: 'level4',
  order: 4,
  customMovement: true,
  showActionOnStart: true,
  useDefinitiveHeroes: true,
  heroTargetHeight: 96,
  menuLabel: 'Niveau 4 : Envol vers la Tour Nuage',
  hudTitle: 'TIMIO',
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
  progressLabel: 'CAP',
  progressIcons: { start: 'l4_prog_griffon', end: 'l4_prog_tower' },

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
          text: "Voici deux cartes : la première mène à la Tour Nuage au-delà du Bois Brisé, la seconde en dévoile les étages. Le codex est caché en cet endroit."
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Pour franchir les cieux, je vous présente vos compagnons de voyage. Approchez, vous devez créer un lien avec votre monture pour pouvoir la chevaucher."
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 2,
          color: '#e0aaff',
          text: "Ce grand rapace vert penche la tête en même temps que moi... Artax, je sens qu'on va faire une sacrée équipe tous les deux !"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Hé ! Mais Condor vient de me hisser sur son dos sans prévenir ! En plus... j'ai l'impression d'entendre sa voix dans ma tête grâce à la pierre de l'Esprit !"
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 1,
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
    installDialogueInputGuard(scene);

    buildLevel4FallbackTextures(scene);
    sliceLevel4SpriteSheets(scene);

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
        .setDisplaySize(w + 18, h + 18)
        .setDepth(-19);
    }

    st.speedLinesGfx = scene.add.graphics().setDepth(-14);
    st.speedLines = [];
    for (let i = 0; i < 36; i++) {
      st.speedLines.push(createSpeedLineParticle(true));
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
    st.finalApproachDuration = 8;

    st.boostUntil = 0;
    st.boostStrength = 0;
    st.lastHurtAt = -99999;
    st.dialogueEndedAt = -99999;
    st.dialogueOpenedAt = 0;
    st.dialogueInputLockUntil = 0;
    st.prevFirePad = false;
    st.wingTimer = 0;
    st.wingFrame = 0;

    st.riderX = w / 2;
    st.riderY = 340;

    st.shadowEllipse = scene.add.ellipse(st.riderX, 438, 84, 18, 0x09131c, 0).setDepth(6).setVisible(false);
    const initialMountKey = scene.textures.exists('duo_timio_sheet') ? 'duo_timio_sheet' : 'sky_player_bolt';
    st.mountSprite = scene.add.sprite(st.riderX, st.riderY, initialMountKey, 0).setDepth(12);
    st.thunderGfx = scene.add.graphics().setDepth(12.6).setVisible(false);
    st.thunderNextSpawnAt = 0;
    st.thunderBolts = [];
    st.thunderSparks = [];
    st.thunderLastTime = 0;


    st.boostAuraGfx = scene.add.graphics().setDepth(11).setVisible(false);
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

    st.spawnCooldown = 1400;
    st.ringCooldown = 2600;
    st.lastShotTime = 0;

    st.harpie = null;
    st.harpieHp = L4_NYXARA_MAX_HP;
    st.harpieMaxHp = L4_NYXARA_MAX_HP;
    st.harpieZ = 0.44;
    st.harpieX = 0;
    st.harpieY = -0.14;
    st.harpieStateTimer = 0;
    st.harpieBackExposed = false;
    st.harpieHitFlashUntil = 0;
    st.harpieAttackCount = 0;

    buildLevel4ProgressIcons(scene);

        scene.events.once('shutdown', () => {
      if (scene.cameras && scene.cameras.main) scene.cameras.main.setZoom(1);
      destroyL4BossBar(scene);
      if (st.thunderGfx) {
        st.thunderGfx.destroy();
        st.thunderGfx = null;
      }
      st.thunderBolts = [];
      st.thunderSparks = [];
      stopLevel4SkyMusic();
    });
    scene.events.once('destroy', () => stopLevel4SkyMusic());
  },

  onStart(scene) {
    hideLevel4BasePlayer(scene);

    if (level4CheckpointState.reachedHarpie) {
      resumeAtNyxaraCheckpoint(scene);
      return;
    }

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
    const now = scene.time.now;

    hideLevel4BasePlayer(scene);
    syncLevel4MusicState();

    if (scene.heroNameText && st.selectedRider && scene.heroNameText.text !== st.selectedRider.shortName) {
      scene.heroNameText.setText(st.selectedRider.shortName);
    }

        const isBoosted = now < st.boostUntil;
    const targetBoost = isBoosted ? 1 : 0;
    const boostLerp = targetBoost > (st.boostStrength || 0) ? 6.5 : 2.2;
    st.boostStrength = Phaser.Math.Clamp(
      (st.boostStrength || 0) + (targetBoost - (st.boostStrength || 0)) * Math.min(1, dt * boostLerp),
      0,
      1
    );
    if (st.boostStrength < 0.005 && targetBoost === 0) st.boostStrength = 0;

    const speedFactor =
      st.phase === 'select'
        ? 0.45
        : st.phase === 'final_approach'
          ? 1.75
          : 1.0 + 1.15 * st.boostStrength;

    if (scene.cameras && scene.cameras.main && scene.cameras.main.zoom !== 1) {
      scene.cameras.main.setZoom(1);
    }

    renderFixedSkyAndTower(scene, now);
    updateSpeedLinesEffect(scene, dt, speedFactor, isBoosted, st.boostStrength);
    updateBoostAuraEffect(scene, now, isBoosted, st.boostStrength);
    updateHitAuraEffect(scene, now);


        if (isDialogue || !st.riderChosen || st.phase === 'victory') {
      updateMountThunderEffect(scene, now, st.boostStrength || 0);
      return;
    }

    updateRiderControls(scene, now, dt, isBoosted);
    updateMountThunderEffect(scene, now, st.boostStrength || 0);

    if (st.phase === 'cruise') {
            // Gain progressif (~4 s au total par cercle) au lieu d'un saut brutal de 3,5 s
      st.flightTimeSec += dt * (1.0 + 1.45 * st.boostStrength);


      if (!st.heart30Spawned && st.flightTimeSec >= 36) {
        st.heart30Spawned = true;
        spawnFloatingHeart(scene, 0.0);
      }

      if (!st.heart60Spawned && st.flightTimeSec >= 72) {
        st.heart60Spawned = true;
        spawnFloatingHeart(scene, -0.25);
      }

      updateFlightProgressHUD(scene);

      st.spawnCooldown -= delta * speedFactor;
      if (st.spawnCooldown <= 0) {
        spawnSkyObstacleWave(scene);
        st.spawnCooldown = Phaser.Math.Between(1900, 2900);
      }

      st.ringCooldown -= delta * speedFactor;
      if (st.ringCooldown <= 0) {
        spawnWindRing(scene);
        st.ringCooldown = Phaser.Math.Between(3200, 4400);
      }

      if (st.flightTimeSec >= L4_FLIGHT_DURATION_SEC) {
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

// =========================================================
// GARDE ANTI-SKIP POUR LES DIALOGUES DU NIVEAU 4
// =========================================================
function installDialogueInputGuard(scene) {
  if (!scene || scene.__l4DialogueGuardInstalled) return;
  scene.__l4DialogueGuardInstalled = true;

  if (typeof scene.startDialogue === 'function') {
    const origStart = scene.startDialogue.bind(scene);
    scene.startDialogue = function (...args) {
      const st = this.levelState;
      const res = origStart(...args);
      if (this.levelId === 'level4' && st) {
        st.dialogueOpenedAt = performance.now();
      }
      return res;
    };
  }

  if (typeof scene.advanceDialogue === 'function') {
    const origAdvance = scene.advanceDialogue.bind(scene);
    scene.advanceDialogue = function (...args) {
      const st = this.levelState;
      const now = performance.now();
      if (this.levelId === 'level4' && st) {
        if (st.dialogueOpenedAt && now - st.dialogueOpenedAt < 1100) {
          return;
        }
        if (st.dialogueInputLockUntil && now < st.dialogueInputLockUntil) {
          return;
        }
        st.dialogueInputLockUntil = now + 280;
      }
      return origAdvance(...args);
    };
  }
}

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
// TRAITS DE VITESSE RADIAUX & HALO DE BOOST (PLEIN ÉCRAN)
// =========================================================
function createSpeedLineParticle(randomProgress = false) {
  let angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
  if (angle > Math.PI * 1.25 && angle < Math.PI * 1.75 && Math.random() < 0.55) {
    angle += Math.PI;
  }
  return {
    angle,
    progress: randomProgress ? Phaser.Math.FloatBetween(0.05, 0.98) : Phaser.Math.FloatBetween(0.02, 0.14),
    speedMult: Phaser.Math.FloatBetween(0.8, 1.35),
    alphaBase: Phaser.Math.FloatBetween(0.18, 0.42),
    widthBase: Phaser.Math.FloatBetween(1.1, 2.2)
  };
}

function updateSpeedLinesEffect(scene, dt, speedFactor, isBoosted, boostStrength = isBoosted ? 1 : 0) {
  const st = scene.levelState;
  if (!st.speedLinesGfx || !st.speedLines) return;

  const w = scene.worldWidth;
  const h = scene.worldHeight;
  const cx = w / 2;
  const cy = 186;
  const maxRadius = Math.hypot(w * 0.58, h * 0.68);
  const b = Phaser.Math.Clamp(boostStrength, 0, 1);

  const g = st.speedLinesGfx;
  g.clear();

  const advanceRate = Phaser.Math.Linear(0.78, 2.35, b) * Math.max(0.45, speedFactor * 0.78);

  for (let i = 0; i < st.speedLines.length; i++) {
    const line = st.speedLines[i];
    line.progress += dt * advanceRate * line.speedMult;

    if (line.progress >= 1.05) {
      Object.assign(line, createSpeedLineParticle(false));
    }

    const pHead = line.progress;
    const streakLen = Phaser.Math.Linear(0.11, 0.30, b) * (0.35 + pHead * 0.95);
    const pTail = Math.max(0.03, pHead - streakLen);

    const r1 = pTail * maxRadius;
    const r2 = pHead * maxRadius;

    const cosA = Math.cos(line.angle);
    const sinA = Math.sin(line.angle);

    const x1 = cx + cosA * r1;
    const y1 = cy + sinA * r1;
    const x2 = cx + cosA * r2;
    const y2 = cy + sinA * r2;

    const fadeIn = Math.min(1, pHead * 3.2);
    const alpha = Math.min(0.85, line.alphaBase * fadeIn * Phaser.Math.Linear(1.0, 2.0, b));
    const width = line.widthBase * (0.6 + pHead * 0.9) * Phaser.Math.Linear(1.0, 1.55, b);

    g.lineStyle(width, b > 0.35 ? 0xfff3b0 : 0xffffff, alpha);
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.strokePath();
  }
}

function updateBoostAuraEffect(scene, time, isBoosted, boostStrength = isBoosted ? 1 : 0) {
  const st = scene.levelState;
  if (!st.boostAuraGfx) return;

  const b = Phaser.Math.Clamp(boostStrength, 0, 1);
  if (b <= 0.02 || !st.riderChosen) {
    st.boostAuraGfx.setVisible(false);
    return;
  }

  const pulse = 0.5 + 0.5 * Math.sin(time * 0.025);
  const ay = st.mountSprite && st.mountSprite.active ? st.mountSprite.y : st.riderY;
  const g = st.boostAuraGfx;
  g.setVisible(true);
  g.clear();

  g.lineStyle(2.5, 0x72efdd, (0.35 + pulse * 0.30) * b);
  g.strokeEllipse(st.riderX, ay, 108 + pulse * 14, 72 + pulse * 10);

  g.lineStyle(2, 0xffbe0b, (0.45 + pulse * 0.35) * b);
  g.beginPath();
  g.arc(st.riderX, ay + 6, 62 + pulse * 8, Math.PI * 1.12, Math.PI * 1.88);
  g.strokePath();
}

// =========================================================
// EFFETS D'ÉCLAIRS SUR LES MONTURES (THUNDERBOLTS)
// =========================================================
function buildJaggedBoltPoints(x1, y1, x2, y2, depth = 3, displace = 9) {
  let pts = [{ x: x1, y: y1 }, { x: x2, y: y2 }];
  let disp = displace;

  for (let d = 0; d < depth; d++) {
    const next = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const offset = Phaser.Math.FloatBetween(-disp, disp);
      next.push({
        x: (a.x + b.x) * 0.5 + nx * offset,
        y: (a.y + b.y) * 0.5 + ny * offset
      });
      next.push(b);
    }
    pts = next;
    disp *= 0.55;
  }
  return pts;
}

function spawnMountThunderBolt(st, halfSpan, boostLevel) {
  // Repères calés sur l'envergure réelle des ailes, le bout des plumes et la queue (visage dégagé)
  const zones = [
    // Aile gauche
    { x1: -0.26, y1: -0.06, x2: -0.96, y2: 0.16, w: 1.0 },
    { x1: -0.34, y1: -0.16, x2: -0.88, y2: 0.04, w: 0.95 },
    { x1: -0.24, y1: 0.10,  x2: -0.80, y2: 0.32, w: 0.90 },
    { x1: -0.58, y1: -0.12, x2: -1.04, y2: 0.24, w: 0.88 },
    // Aile droite
    { x1: 0.26,  y1: -0.06, x2: 0.96,  y2: 0.16, w: 1.0 },
    { x1: 0.34,  y1: -0.16, x2: 0.88,  y2: 0.04, w: 0.95 },
    { x1: 0.24,  y1: 0.10,  x2: 0.80,  y2: 0.32, w: 0.90 },
    { x1: 0.58,  y1: -0.12, x2: 1.04,  y2: 0.24, w: 0.88 },
    // Flancs & queue
    { x1: -0.20, y1: 0.16,  x2: -0.14, y2: 0.58, w: 0.84 },
    { x1: 0.20,  y1: 0.16,  x2: 0.14,  y2: 0.58, w: 0.84 },
    { x1: -0.08, y1: 0.32,  x2: 0.08,  y2: 0.66, w: 0.80 }
  ];

  const z = zones[Phaser.Math.Between(0, zones.length - 1)];
  const jx = Phaser.Math.FloatBetween(-0.06, 0.06) * halfSpan;
  const jy = Phaser.Math.FloatBetween(-0.06, 0.06) * halfSpan;

  const x1 = z.x1 * halfSpan + jx * 0.5;
  const y1 = z.y1 * halfSpan + jy * 0.5;
  const x2 = z.x2 * halfSpan + jx;
  const y2 = z.y2 * halfSpan + jy;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const main = buildJaggedBoltPoints(x1, y1, x2, y2, 3, Math.min(11, len * 0.26));

  const branches = [];
  const forkCount = boostLevel > 0.35 ? 2 : (Math.random() < 0.85 ? 1 : 2);
  const mainAngle = Math.atan2(y2 - y1, x2 - x1);

  for (let f = 0; f < forkCount; f++) {
    const idx = Phaser.Math.Between(2, main.length - 3);
    const origin = main[idx];
    const forkAngle = mainAngle + (Math.random() < 0.5 ? -1 : 1) * Phaser.Math.FloatBetween(0.45, 0.95);
    const forkLen = len * Phaser.Math.FloatBetween(0.26, 0.46);
    const fx2 = origin.x + Math.cos(forkAngle) * forkLen;
    const fy2 = origin.y + Math.sin(forkAngle) * forkLen;
    branches.push(buildJaggedBoltPoints(origin.x, origin.y, fx2, fy2, 2, Math.min(6, forkLen * 0.28)));
  }

  const maxLife = boostLevel > 0.35
    ? Phaser.Math.FloatBetween(0.14, 0.22)
    : Phaser.Math.FloatBetween(0.16, 0.25);

  st.thunderBolts.push({ main, branches, weight: z.w, life: maxLife, maxLife });

  if (st.thunderSparks.length < 14) {
    const count = boostLevel > 0.35 ? 3 : 2;
    for (let s = 0; s < count; s++) {
      const anchor = main[Phaser.Math.Between(main.length - 3, main.length - 1)];
      const sLife = Phaser.Math.FloatBetween(0.16, 0.28);
      st.thunderSparks.push({
        x: anchor.x,
        y: anchor.y,
        vx: Phaser.Math.FloatBetween(-28, 28),
        vy: Phaser.Math.FloatBetween(6, 34),
        r: Phaser.Math.FloatBetween(1.4, 2.3),
        life: sLife,
        maxLife: sLife
      });
    }
  }
}

function updateMountThunderEffect(scene, time, boostStrength = 0) {
  const st = scene && scene.levelState;
  const fg = st && st.thunderGfx;
  if (!fg) return;

  const show =
    st.riderChosen &&
    st.mountSprite &&
    st.mountSprite.active &&
    st.mountSprite.visible &&
    st.phase !== 'select' &&
    st.phase !== 'victory';

  if (!show) {
    fg.setVisible(false);
    return;
  }

  const dt = st.thunderLastTime
    ? Math.min(0.05, Math.max(0.001, (time - st.thunderLastTime) / 1000))
    : 0.016;
  st.thunderLastTime = time;

  const b = Phaser.Math.Clamp(boostStrength, 0, 1);
  const spr = st.mountSprite;
  const dispW = Number.isFinite(spr.displayWidth) && spr.displayWidth > 0 ? spr.displayWidth : 185;
  const halfSpan = Phaser.Math.Clamp(dispW * 0.45, 56, 98);

  st.thunderBolts = st.thunderBolts || [];
  st.thunderSparks = st.thunderSparks || [];

  for (let i = st.thunderBolts.length - 1; i >= 0; i--) {
    st.thunderBolts[i].life -= dt;
    if (st.thunderBolts[i].life <= 0) st.thunderBolts.splice(i, 1);
  }

  for (let i = st.thunderSparks.length - 1; i >= 0; i--) {
    const s = st.thunderSparks[i];
    s.life -= dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    if (s.life <= 0) st.thunderSparks.splice(i, 1);
  }

  const minBolts = b > 0.3 ? 4 : 2;
  const maxBolts = b > 0.3 ? 6 : 4;

  // Garantit qu'il y a toujours des éclairs visibles sans trou
  while (st.thunderBolts.length < minBolts) {
    spawnMountThunderBolt(st, halfSpan, b);
  }

  if (time >= (st.thunderNextSpawnAt || 0) && st.thunderBolts.length < maxBolts) {
    spawnMountThunderBolt(st, halfSpan, b);
    st.thunderNextSpawnAt = time + (b > 0.3 ? Phaser.Math.Between(25, 50) : Phaser.Math.Between(45, 85));
  }

  fg.clear();
  fg.setVisible(true);
  fg.setPosition(spr.x, spr.y);
  fg.setAngle(spr.angle || 0);

  // Contour sombre contrasté (bleu cobalt / indigo) pour ressortir net sur les nuages blancs
  const rimColor = b > 0.35 ? 0x312e81 : 0x1e3a8a;
  const midColor = b > 0.35 ? 0xffe66d : 0x22d3ee;

  // Double passage continu : zéro cassure entre segments + effet effilé de la base vers la pointe
  const strokeBoltPass = (pts, baseWidth, color, alpha, tipRatio = 0.55) => {
    if (!pts || pts.length < 2 || alpha <= 0.02) return;
    const tipW = Math.max(0.8, baseWidth * tipRatio);
    const splitIdx = Math.max(1, Math.floor(pts.length * 0.62));

    fg.lineStyle(tipW, color, alpha);
    fg.beginPath();
    fg.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      fg.lineTo(pts[i].x, pts[i].y);
    }
    fg.strokePath();

    if (baseWidth > tipW + 0.15) {
      fg.lineStyle(baseWidth, color, alpha);
      fg.beginPath();
      fg.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i <= splitIdx; i++) {
        fg.lineTo(pts[i].x, pts[i].y);
      }
      fg.strokePath();
    }
  };

  for (let i = 0; i < st.thunderBolts.length; i++) {
    const bolt = st.thunderBolts[i];
    const ratio = Phaser.Math.Clamp(bolt.life / bolt.maxLife, 0, 1);
    const flicker = Math.random() < 0.14 ? 0.68 : 1.0;
    const alpha = Phaser.Math.Clamp(ratio * 1.45, 0, 1) * flicker;
    const w = bolt.weight;

    strokeBoltPass(bolt.main, (4.6 + b * 0.9) * w, rimColor, (0.62 + b * 0.12) * alpha, 0.55);
    strokeBoltPass(bolt.main, (2.6 + b * 0.5) * w, midColor, 0.95 * alpha, 0.52);
    strokeBoltPass(bolt.main, (1.15 + b * 0.25) * w, 0xffffff, 1.0 * alpha, 0.55);

    for (let j = 0; j < bolt.branches.length; j++) {
      const br = bolt.branches[j];
      strokeBoltPass(br, (3.0 + b * 0.5) * w, rimColor, 0.55 * alpha, 0.5);
      strokeBoltPass(br, (1.6 + b * 0.3) * w, midColor, 0.92 * alpha, 0.45);
      strokeBoltPass(br, 0.85 * w, 0xffffff, 0.95 * alpha, 0.5);
    }
  }

  for (let i = 0; i < st.thunderSparks.length; i++) {
    const s = st.thunderSparks[i];
    const a = Phaser.Math.Clamp(s.life / s.maxLife, 0, 1);
    fg.fillStyle(rimColor, 0.55 * a);
    fg.fillCircle(s.x, s.y, s.r * 1.75);
    fg.fillStyle(midColor, 0.90 * a);
    fg.fillCircle(s.x, s.y, s.r * 1.15);
    fg.fillStyle(0xffffff, 0.98 * a);
    fg.fillCircle(s.x, s.y, s.r * 0.65);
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
// CHARGEMENT DES IMAGES & DES MUSIQUES MP3 DU NIVEAU 4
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
    ['l4_nyxara_portrait', 'nyxara_portrait.jpeg'],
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

  if (!scene.cache.audio.exists('bgm_volgriffon')) {
    scene.load.audio('bgm_volgriffon', base + 'volgriffon.mp3');
  }
  if (!scene.cache.audio.exists('bgm_nyxaracombat')) {
    scene.load.audio('bgm_nyxaracombat', base + 'nyxaracombat.mp3');
  }
}

// =========================================================
// DÉCOUPE ALIGNÉE SUR LE MOTEUR (cleanHorizontalStripCanvas)
// =========================================================
function addAlignedSheetFromRaw(scene, rawKey, targetKey, expectedFrames = 4) {
  if (scene.textures.exists(targetKey) || !scene.textures.exists(rawKey)) return;
  const srcTex = scene.textures.get(rawKey);
  if (!srcTex || srcTex.key === '__MISSING') return;
  const img = srcTex.getSourceImage();
  if (!img || !img.width || !img.height) return;

  if (typeof cleanHorizontalStripCanvas === 'function') {
    const cleaned = cleanHorizontalStripCanvas(img, expectedFrames, true);
    if (cleaned) {
      scene.textures.addSpriteSheet(targetKey, cleaned.canvas, {
        frameWidth: cleaned.frameWidth,
        frameHeight: cleaned.frameHeight
      });
      return;
    }
  }

  const frameW = Math.max(1, Math.floor(img.width / expectedFrames));
  const frameH = Math.max(1, img.height);
  scene.textures.addSpriteSheet(targetKey, img, {
    frameWidth: frameW,
    frameHeight: frameH
  });
}

function sliceLevel4SpriteSheets(scene) {
  addAlignedSheetFromRaw(scene, 'l4_raw_condortimio', 'duo_timio_sheet', 4);
  addAlignedSheetFromRaw(scene, 'l4_raw_artaxceles', 'duo_celes_sheet', 4);
  addAlignedSheetFromRaw(scene, 'l4_raw_azzuriagalathea', 'duo_galathea_sheet', 4);
  addAlignedSheetFromRaw(scene, 'l4_raw_nyxaraface', 'nyxara_face_sheet', 4);
  addAlignedSheetFromRaw(scene, 'l4_raw_nyxarados', 'nyxara_dos_sheet', 4);
  addAlignedSheetFromRaw(scene, 'l4_raw_attaquenyxara', 'attaque_nyxara_sheet', 4);

  // Découpe brute en 4 colonnes égales pour attaquegriffon.png -> frame 2 = 3e image (boule + queue)
  if (!scene.textures.exists('attaque_griffon_sheet') && scene.textures.exists('l4_raw_attaquegriffon')) {
    const rawTex = scene.textures.get('l4_raw_attaquegriffon');
    const img = rawTex && rawTex.getSourceImage ? rawTex.getSourceImage() : null;
    if (img && img.width && img.height) {
      const cols = 4;
      const frameW = Math.floor(img.width / cols);
      const frameH = img.height;
      const sheet = scene.textures.addSpriteSheet('attaque_griffon_sheet', img, {
        frameWidth: frameW,
        frameHeight: frameH
      });
      if (sheet) {
        sheet.setFilter(Phaser.Textures.FilterMode.NEAREST);
      }
    }
  }
}


// =========================================================
// TEXTURES DE SECOURS & DARD D'ÉNERGIE EFFILÉ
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

  makeCanvasTex('sky_player_bolt', 26, 40, (ctx) => {
    ctx.fillStyle = 'rgba(114, 239, 221, 0.35)';
    ctx.beginPath();
    ctx.moveTo(13, 1);
    ctx.lineTo(24, 22);
    ctx.lineTo(13, 39);
    ctx.lineTo(2, 22);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffbe0b';
    ctx.beginPath();
    ctx.moveTo(13, 4);
    ctx.lineTo(20, 20);
    ctx.lineTo(13, 34);
    ctx.lineTo(6, 20);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(13, 8);
    ctx.lineTo(16, 19);
    ctx.lineTo(13, 28);
    ctx.lineTo(10, 19);
    ctx.closePath();
    ctx.fill();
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

    // Dague verticale de Célès (orientée vers l'avant / le haut)
  makeCanvasTex('l4_celes_dagger', 24, 48, (ctx) => {
    // Halo mauve
    ctx.fillStyle = 'rgba(224, 170, 255, 0.32)';
    ctx.beginPath();
    ctx.ellipse(12, 24, 9, 21, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lame
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(12, 3);
    ctx.lineTo(16, 26);
    ctx.lineTo(12, 28);
    ctx.lineTo(8, 26);
    ctx.closePath();
    ctx.fill();

    // Reflet central violet
    ctx.fillStyle = '#c77dff';
    ctx.beginPath();
    ctx.moveTo(12, 5);
    ctx.lineTo(13.5, 25);
    ctx.lineTo(10.5, 25);
    ctx.closePath();
    ctx.fill();

    // Garde dorée
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(5, 27, 14, 4);

    // Manche
    ctx.fillStyle = '#3c096c';
    ctx.fillRect(10, 31, 4, 11);

    // Pommeau
    ctx.fillStyle = '#ffbe0b';
    ctx.beginPath();
    ctx.arc(12, 43, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  // Carreau d'arbalète de Galathéa (orienté vers l'avant / le haut)
  makeCanvasTex('l4_galathea_bolt', 20, 48, (ctx) => {
    // Halo rose
    ctx.fillStyle = 'rgba(255, 158, 187, 0.30)';
    ctx.beginPath();
    ctx.ellipse(10, 24, 7, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fût
    ctx.fillStyle = '#8d5524';
    ctx.fillRect(8.5, 14, 3, 24);

    // Pointe métallique
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.moveTo(10, 3);
    ctx.lineTo(15, 15);
    ctx.lineTo(10, 13);
    ctx.lineTo(5, 15);
    ctx.closePath();
    ctx.fill();

    // Empennage (aillettes roses)
    ctx.fillStyle = '#ff4d8d';
    ctx.beginPath();
    ctx.moveTo(8.5, 32);
    ctx.lineTo(3, 41);
    ctx.lineTo(8.5, 39);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(11.5, 32);
    ctx.lineTo(17, 41);
    ctx.lineTo(11.5, 39);
    ctx.closePath();
    ctx.fill();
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

  if (st.skyBgSprite && st.skyBgSprite.active) {
    st.skyBgSprite.setPosition(w / 2, h / 2);
    st.skyBgSprite.setDisplaySize(w + 18, h + 18);
    st.skyBgSprite.clearTint();
  } else {
    const sky = st.skyGfx;
    sky.clear();
    sky.fillStyle(0x1d4ed8, 1);
    sky.fillRect(0, 0, w, 75);
    sky.fillStyle(0x3b82f6, 1);
    sky.fillRect(0, 75, w, 55);
    sky.fillStyle(0x93c5fd, 1);
    sky.fillRect(0, 130, w, horizonY - 130);
    sky.fillStyle(0xfef08a, 0.32);
    sky.fillCircle(w / 2, horizonY - 12, 86);
  }

  if (st.towerContainer) {
    const towerRevealStart = L4_FLIGHT_DURATION_SEC - 34;
    if (st.phase === 'cruise' && st.flightTimeSec >= towerRevealStart) {
      const growRatio = Phaser.Math.Clamp((st.flightTimeSec - towerRevealStart) / 34, 0, 1);
      st.towerContainer.setVisible(true);
      st.towerContainer.setScale(0.08 + growRatio * 0.42);
      st.towerContainer.setPosition(w / 2, 150 + growRatio * 26);
    } else if (st.phase === 'harpie_intro' || st.phase === 'harpie_fight' || st.phase === 'gameover_checkpoint') {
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
// ICÔNES ET BARRE DE PROGRESSION DU MOTEUR
// =========================================================
function buildLevel4ProgressIcons(scene) {
  const fitIntoSquare = (srcKey, dstKey, size) => {
    if (scene.textures.exists(dstKey) || !scene.textures.exists(srcKey)) return;
    const tex = scene.textures.get(srcKey);
    if (!tex || tex.key === '__MISSING') return;
    const img = tex.getSourceImage();
    if (!img || !img.width || !img.height) return;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const k = Math.min(size / img.width, size / img.height);
    const dw = img.width * k;
    const dh = img.height * k;
    ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
    scene.textures.addCanvas(dstKey, c);
  };
  fitIntoSquare('l4_griffon_marker', 'l4_prog_griffon', 22);
  fitIntoSquare('l4_raw_tournuage', 'l4_prog_tower', 22);
}

function updateFlightProgressHUD(scene) {
  const st = scene.levelState;
  if (st.phase !== 'cruise') {
    if (scene.setProgressBarVisible) scene.setProgressBarVisible(false);
    return;
  }
  const ratio = Phaser.Math.Clamp(st.flightTimeSec / L4_FLIGHT_DURATION_SEC, 0, 1);
  if (scene.updateLevelProgress) scene.updateLevelProgress(ratio);
}

// =========================================================
// SÉLECTION DU DUO (AVEC SUPPORT JOYSTICK & TACTILE MOBILE)
// =========================================================
function openFlightDuoSelectionModal(scene) {
  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  const group = scene.add.container(0, 0).setScrollFactor(0).setDepth(125);

  const backdrop = scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05030d, 0.86)
    .setInteractive();

  const panel = makeHDPanel(scene, cx, cy, 760, 290, {
    topColor: '#191038',
    bottomColor: '#0b061c',
    borderColor: '#ffbe0b',
    borderWidth: 2.5,
    radius: 16,
    alpha: 0.98
  });

  const title = makeSharpText(scene, cx, cy - 110, 'CHOISIS TON DUO POUR LE VOL', {
    isTitle: true,
    fontSize: '20px',
    color: '#72efdd'
  }).setOrigin(0.5);

  const navHint = makeSharpText(
    scene,
    cx,
    cy + 116,
    '◀ ▶ / Stick : Choisir   •   × / Entrée / Touche : Décoller',
    { fontSize: '12px', fontStyle: 'bold', color: '#ffd166' }
  ).setOrigin(0.5);

  const slotPositions = [cx - 235, cx, cx + 235];
  const choices = L4_RIDER_CHOICES.map((c, idx) => ({
    ...c,
    x: slotPositions[idx]
  }));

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
    const cardContainer = scene.add.container(ch.x, cy + 4);
    const glowRing = makeHDPanel(scene, 0, 0, 224, 174, {
      topColor: '#3a2473',
      bottomColor: '#1f1242',
      borderColor: '#ffbe0b',
      borderWidth: 3.5,
      radius: 14,
      alpha: 1
    });

    const card = makeHDPanel(scene, 0, 0, 214, 164, {
      topColor: '#25194d',
      bottomColor: '#130c2b',
      borderColor: ch.color,
      borderWidth: 2,
      radius: 12,
      alpha: 0.96
    }).setInteractive({ useHandCursor: true });

    cardButtons.push(card);

    const portrait = fitSpriteHeight(scene.add.sprite(0, -24, 'portraits', ch.frame), 68);
    const nameTxt = makeSharpText(scene, 0, 42, ch.name, {
      fontSize: '14.5px',
      fontStyle: 'bold',
      color: ch.color
    }).setOrigin(0.5);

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

    cardContainer.add([glowRing, card, portrait, nameTxt]);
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

  const pollInputs = () => {
    if (closed || !scene.sys || !scene.sys.isActive()) {
      cleanupModalListeners();
      return;
    }

    const pad = typeof readGamepadSnapshot === 'function' ? readGamepadSnapshot() : null;
    const hasTouchControls = typeof controls !== 'undefined';
    const leftNow = (hasTouchControls && controls.left) || !!(pad && pad.left);
    const rightNow = (hasTouchControls && controls.right) || !!(pad && pad.right);
    const confirmNow = !!(
      (hasTouchControls && (controls.jumpJustPressed || controls.actionJustPressed)) ||
      (pad && pad.confirm)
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
      callback: pollInputs
    });
  } else {
    pollIntervalId = setInterval(pollInputs, 30);
  }
}

function applyRiderToScene(scene, choice) {
  const st = scene.levelState;
  st.selectedRider = choice;
  st.riderChosen = true;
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
}

function startAerialFlightWithDuo(scene, choice) {
  const st = scene.levelState;
  if (!st || !st.mountSprite) return;

  hideLevel4BasePlayer(scene);
  level4CheckpointState.selectedRiderKey = choice.key;
  applyRiderToScene(scene, choice);

  st.phase = 'cruise';
  st.flightTimeSec = 0;
  st.heart30Spawned = false;
  st.heart60Spawned = false;

  if (scene.objectiveText) {
    scene.objectiveText.setText(`${choice.name} prennent leur envol dans les nuages.`);
  }

  startLevel4SkyMusic('cruise', scene);
}

// =========================================================
// BARRE DE VIE DE BOSS FLOTTANTE (NYXARA)
// =========================================================
function destroyL4BossBar(scene) {
  const st = scene && scene.levelState;
  if (!st || !st.bossBar) return;
  const bar = st.bossBar;
  st.bossBar = null;
  if (bar.container && bar.container.destroy) {
    try { bar.container.destroy(true); } catch (e) {}
  }
}

function getL4SheetTopPadRatio(scene, target) {
  const st = scene && scene.levelState;
  const tex = target && target.texture;
  if (!st || !tex || tex.key === '__MISSING') return null;

  st.bossTopPadCache = st.bossTopPadCache || {};
  const cacheKey = tex.key;
  if (Object.prototype.hasOwnProperty.call(st.bossTopPadCache, cacheKey)) {
    return st.bossTopPadCache[cacheKey];
  }

  let bestTopFrac = null;
  try {
    const src = typeof tex.getSourceImage === 'function' ? tex.getSourceImage() : null;
    if (src && src.width > 0 && src.height > 0) {
      const frameNames = typeof tex.getFrameNames === 'function' ? tex.getFrameNames() : [];
      const frames = frameNames.length
        ? frameNames.map((n) => tex.get(n)).filter(Boolean)
        : [target.frame].filter(Boolean);

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });

      if (ctx) {
        frames.forEach((fr) => {
          const sx = typeof fr.cutX === 'number' ? fr.cutX : (fr.x || 0);
          const sy = typeof fr.cutY === 'number' ? fr.cutY : (fr.y || 0);
          const sw = typeof fr.cutWidth === 'number' ? fr.cutWidth : (fr.width || src.width);
          const sh = typeof fr.cutHeight === 'number' ? fr.cutHeight : (fr.height || src.height);
          if (sw <= 0 || sh <= 0) return;

          const maxScan = 128;
          const scale = Math.min(1, maxScan / Math.max(sw, sh));
          const cw = Math.max(1, Math.round(sw * scale));
          const ch = Math.max(1, Math.round(sh * scale));
          canvas.width = cw;
          canvas.height = ch;
          ctx.clearRect(0, 0, cw, ch);
          ctx.drawImage(src, sx, sy, sw, sh, 0, 0, cw, ch);

          const data = ctx.getImageData(0, 0, cw, ch).data;
          let foundY = ch;
          for (let y = 0; y < ch; y++) {
            let opaqueCount = 0;
            const rowOff = y * cw * 4;
            for (let x = 0; x < cw; x++) {
              if (data[rowOff + x * 4 + 3] > 40) {
                opaqueCount += 1;
                if (opaqueCount >= 2) {
                  foundY = y;
                  break;
                }
              }
            }
            if (foundY < ch) break;
          }
          if (foundY < ch) {
            const frac = foundY / ch;
            if (bestTopFrac === null || frac < bestTopFrac) {
              bestTopFrac = frac;
            }
          }
        });
      }
    }
  } catch (e) {
    bestTopFrac = null;
  }

  st.bossTopPadCache[cacheKey] = bestTopFrac;
  return bestTopFrac;
}

function positionL4BossBar(scene) {
  const st = scene && scene.levelState;
  const bar = st && st.bossBar;
  const target = bar && bar.target;
  if (!bar || !bar.container || !bar.container.active) return;
  if (!target || !target.active || !target.visible) {
    bar.container.setVisible(false);
    return;
  }
  bar.container.setVisible(true);
  bar.container.setAlpha(1);

  const w = (scene && scene.scale && scene.scale.width) || (scene && scene.worldWidth) || 854;
  const halfW = bar.barW / 2 + 4;
  const rawW = Number(target.displayWidth);
  const rawH = Number(target.displayHeight);
  const dispW = Number.isFinite(rawW) && rawW > 0 ? rawW : 0;
  const dispH = Number.isFinite(rawH) && rawH > 0 ? rawH : 80;
  const originX = typeof target.originX === 'number' ? target.originX : 0.5;
  const originY = typeof target.originY === 'number' ? target.originY : 0.5;

  const centerX = target.x + (0.5 - originX) * dispW;
  const rawTopDist = originY * dispH;
  const topPadFrac = getL4SheetTopPadRatio(scene, target);
  const topY = topPadFrac !== null
    ? target.y - rawTopDist + topPadFrac * dispH
    : target.y - Math.min(rawTopDist, 44);

  const clampedX = Math.round(Math.max(halfW, Math.min(w - halfW, centerX)));
  const clampedY = Math.round(Math.max(78, topY - bar.offsetY));
  bar.container.setPosition(clampedX, clampedY);
}

function createL4BossBar(scene, name, maxHp, targetSprite, offsetY = 12) {
  const st = scene && scene.levelState;
  if (!st) return;
  destroyL4BossBar(scene);

  const barW = 70;
  const barH = 6;
  const left = -barW / 2;
  const top = -barH / 2;

  const container = scene.add.container(0, 0).setScrollFactor(0).setDepth(65);

  const frameGfx = scene.add.graphics();
  frameGfx.fillStyle(0x0b0719, 0.92);
  frameGfx.fillRoundedRect(left - 2, top - 2, barW + 4, barH + 4, 4);
  frameGfx.lineStyle(1.4, 0xffd166, 0.95);
  frameGfx.strokeRoundedRect(left - 2, top - 2, barW + 4, barH + 4, 4);

  const fillGfx = scene.add.graphics();
  container.add([frameGfx, fillGfx]);

  st.bossBar = {
    container,
    fillGfx,
    target: targetSprite,
    offsetY,
    left,
    top,
    barW,
    barH,
    maxHp: Math.max(1, maxHp)
  };

  updateL4BossBar(scene, maxHp, maxHp);
  positionL4BossBar(scene);
}

function updateL4BossBar(scene, currentHp, maxHp) {
  const st = scene && scene.levelState;
  const bar = st && st.bossBar;
  if (!bar || !bar.fillGfx || !bar.fillGfx.active) return;

  const max = Math.max(1, maxHp || bar.maxHp);
  const hp = Math.max(0, Math.min(max, currentHp));
  const ratio = hp / max;
  const fillW = Math.round(bar.barW * ratio);

  // Même palette haute lisibilité que la sorcière (Niveau 5)
  const color = ratio > 0.5 ? 0x70e000 : ratio > 0.25 ? 0xffbe0b : 0xff2a55;
  const shineColor = ratio > 0.5 ? 0xd8f3dc : 0xfff3b0;

  bar.fillGfx.clear();
  if (fillW > 0) {
    bar.fillGfx.fillStyle(color, 1);
    if (fillW >= 4) {
      bar.fillGfx.fillRoundedRect(bar.left, bar.top, fillW, bar.barH, Math.min(3, fillW / 2));
      if (fillW > 6) {
        bar.fillGfx.fillStyle(shineColor, 0.3);
        bar.fillGfx.fillRect(bar.left + 1, bar.top + 1, fillW - 2, 2);
      }
    } else {
      bar.fillGfx.fillRect(bar.left, bar.top, fillW, bar.barH);
    }
  }
}

// =========================================================
// REPRISE DIRECTE AU CHECKPOINT DE NYXARA
// =========================================================
function spawnNyxaraBossEntity(scene) {
  const st = scene.levelState;
  st.phase = 'harpie_fight';
  st.harpieHp = L4_NYXARA_MAX_HP;
  st.harpieMaxHp = L4_NYXARA_MAX_HP;
  st.harpieX = 0;
  st.harpieY = -0.14;
  st.harpieZ = 0.44;
  st.harpieStateTimer = 0;
  st.harpieBackExposed = false;
  st.harpieAttackCount = 0;

  level4CheckpointState.reachedHarpie = true;
  if (st.selectedRider) {
    level4CheckpointState.selectedRiderKey = st.selectedRider.key;
  }

   const hasFace = scene.textures.exists('nyxara_face_sheet');
  const startPos = projectToScreen(scene, st.harpieX, st.harpieY, st.harpieZ);
  st.harpie = scene.add
    .sprite(startPos.x, startPos.y, hasFace ? 'nyxara_face_sheet' : 'harpie_wave', hasFace ? 0 : undefined)
    .setDepth(10.5);
  st.harpie.setScale(hasFace ? startPos.scale * 0.34 : startPos.scale * 1.45);

  if (scene.objectiveText) {
    scene.objectiveText.setText("Nyxara te barre la route ! Tire lui dessus quand elle te tourne le dos !");
  }
  createL4BossBar(scene, 'NYXARA', L4_NYXARA_MAX_HP, st.harpie, 12);
}

function resumeAtNyxaraCheckpoint(scene) {
  const st = scene.levelState;
  hideLevel4BasePlayer(scene);

  const savedChoice =
    L4_RIDER_CHOICES.find((c) => c.key === level4CheckpointState.selectedRiderKey) || L4_RIDER_CHOICES[0];

  applyRiderToScene(scene, savedChoice);

  st.flightTimeSec = L4_FLIGHT_DURATION_SEC;
  st.riderX = scene.worldWidth / 2;
  st.riderY = 340;
  st.lastHurtAt = scene.time.now - 500;
  updateFlightProgressHUD(scene);

  scene.lives = scene.maxLives || 3;
  if (typeof scene.hp === 'number') scene.hp = scene.lives;
  if (typeof scene.playerLives === 'number') scene.playerLives = scene.lives;
  if (typeof scene.updateHeartsUI === 'function') {
    scene.updateHeartsUI(scene.lives);
  }

  startLevel4SkyMusic('harpie', scene);
  spawnNyxaraBossEntity(scene);
}

// =========================================================
// PILOTAGE EN VUE ARRIÈRE & ATTAQUES AÉRIENNES (TIRS DROITS)
// =========================================================
function updateRiderControls(scene, now, dt, isBoosted) {
  const st = scene.levelState;
  const moveSpeed = (st.selectedRider ? st.selectedRider.speed : 320) * (isBoosted ? 1.38 : 1.0);

  let moveX = 0;
  let moveY = 0;
  let fireTriggered = false;

  if (typeof controls !== 'undefined') {
    if (controls.left) moveX -= 1;
    if (controls.right) moveX += 1;
    if (controls.up) moveY -= 1;
    if (controls.down) moveY += 1;
    if (controls.jumpJustPressed) fireTriggered = true;
  }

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

  st.wingTimer += dt * (isBoosted ? 18 : moveY < 0 ? 11.5 : 8.5);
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

function ensureLevel4CelesDaggerTexture(scene) {
  const key = 'l4_celes_dagger_v2';
  if (scene.textures.exists(key)) return key;
  const c = document.createElement('canvas');
  c.width = 28;
  c.height = 56;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // Halo mauve discret
  ctx.fillStyle = 'rgba(224, 170, 255, 0.28)';
  ctx.beginPath();
  ctx.ellipse(14, 28, 10, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Lame de dague (sans empennage de carreau)
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.moveTo(14, 3);
  ctx.lineTo(19, 30);
  ctx.lineTo(14, 33);
  ctx.lineTo(9, 30);
  ctx.closePath();
  ctx.fill();

  // Arête intérieure violette
  ctx.fillStyle = '#c77dff';
  ctx.beginPath();
  ctx.moveTo(14, 6);
  ctx.lineTo(16.2, 29);
  ctx.lineTo(11.8, 29);
  ctx.closePath();
  ctx.fill();

  // Garde dorée recourbée
  ctx.fillStyle = '#ffbe0b';
  ctx.fillRect(6, 32, 16, 4);
  ctx.fillRect(5, 31, 3, 3);
  ctx.fillRect(20, 31, 3, 3);

  // Poignée sombre + pommeau
  ctx.fillStyle = '#3c096c';
  ctx.fillRect(11.5, 36, 5, 12);
  ctx.fillStyle = '#e0aaff';
  ctx.fillRect(13, 38, 2, 8);
  ctx.fillStyle = '#ffbe0b';
  ctx.beginPath();
  ctx.arc(14, 50, 3.5, 0, Math.PI * 2);
  ctx.fill();

  scene.textures.addCanvas(key, c);
  scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
  return key;
}


function fireAerialAttack(scene) {
  const st = scene.levelState;
  const now = scene.time.now;
  const cd = st.selectedRider ? st.selectedRider.cooldown : 270;
  if (now - st.lastShotTime < cd) return;
  st.lastShotTime = now;

  sfx.throwShoe();

  const currentMountY = st.mountSprite ? st.mountSprite.y : st.riderY;
  const angleRad = Phaser.Math.DegToRad(st.mountSprite ? st.mountSprite.angle : 0);
  const startX = st.riderX + Math.sin(angleRad) * 8;
  const startY = currentMountY - 14;

  const riderKey = st.selectedRider ? st.selectedRider.key : 'timio';
  let bolt;
  let baseScale = 0.78;
  let spinSpeed = 0;

  if (riderKey === 'celes') {
    const dagKey = ensureLevel4CelesDaggerTexture(scene);
    bolt = scene.add.sprite(startX, startY, dagKey).setDepth(11.5);
    baseScale = 1.05;
    spinSpeed = 0;
  } else if (riderKey === 'galathea' && scene.textures.exists('l4_galathea_bolt')) {
    bolt = scene.add.sprite(startX, startY, 'l4_galathea_bolt').setDepth(11.5);
    baseScale = 1.08;
    spinSpeed = 0;
  } else {
    const hasSheet = scene.textures.exists('attaque_griffon_sheet');
    bolt = hasSheet
      ? scene.add.sprite(startX, startY, 'attaque_griffon_sheet', 2).setDepth(11.5)
      : scene.add.sprite(startX, startY, 'sky_player_bolt').setDepth(11.5);
    baseScale = hasSheet ? 0.21 : 0.78;
    if (st.selectedRider && st.selectedRider.boltTint) {
      bolt.setTint(st.selectedRider.boltTint);
    }
  }

  
  bolt.setScale(baseScale);
  bolt.setAngle(0);

  st.bolts.push({
    sprite: bolt,
    riderKey,
    baseScale,
    spinSpeed,
    x: startX,
    startY,
    z: 0.96
  });
}


function spawnBoltImpactSpark(scene, x, y, scale, tint) {
  const spark = scene.add.circle(x, y, Math.max(7, 18 * scale), tint || 0x72efdd, 0.85).setDepth(15);
  scene.tweens.add({
    targets: spark,
    scale: 1.6,
    alpha: 0,
    duration: 140,
    ease: 'Quad.easeOut',
    onComplete: () => {
      if (spark && spark.active) spark.destroy();
    }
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
    normX: Phaser.Math.FloatBetween(-0.72, 0.72),
    normY: Phaser.Math.FloatBetween(-0.22, 0.34),
    driftX: Phaser.Math.FloatBetween(-0.06, 0.06),
    driftY: Phaser.Math.FloatBetween(-0.04, 0.04),
    z: 0.08
  });
}

function updateRingsPerspective(scene, time, dt, speedFactor) {
  const st = scene.levelState;
  for (let i = st.rings.length - 1; i >= 0; i--) {
    const r = st.rings[i];
    r.z += dt * 0.36 * speedFactor;
    r.normX = Phaser.Math.Clamp(r.normX + (r.driftX || 0) * dt, -0.82, 0.82);
    r.normY = Phaser.Math.Clamp(r.normY + (r.driftY || 0) * dt, -0.25, 0.38);

    const p = projectToScreen(scene, r.normX, r.normY, r.z);
    r.obj.setPosition(p.x, p.y);
    r.obj.setScale(r.hasRingPng ? p.scale * 0.14 : p.scale);
    r.obj.setDepth(r.z >= 0.92 ? 13 : 9);

    if (r.z >= 0.86 && r.z <= 1.04) {
      const dist = Math.hypot(p.x - st.riderX, p.y - st.riderY);
      if (dist <= 62) {
        sfx.switchOn();
        sfx.playTone(587.33, 180, 0.18, 'triangle', 0.06);
                st.boostUntil = scene.time.now + 2600;

        if (st.mountSprite && st.mountSprite.active) {
          st.mountSprite.setTint(0xfff3b0);
          scene.time.delayedCall(260, () => {
            if (st.mountSprite && st.mountSprite.active && scene.time.now >= (st.hitAuraUntil || 0)) {
              st.mountSprite.clearTint();
            }
          });
        }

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
    normX: fixedNormX !== null ? fixedNormX : Phaser.Math.FloatBetween(-0.62, 0.62),
    normY: Phaser.Math.FloatBetween(-0.10, 0.28),
    z: 0.08,
    bob: Phaser.Math.FloatBetween(0, Math.PI * 2)
  });
}

function playLevel4HeartSound(scene) {
  try {
    const ctx =
      (typeof sfx !== 'undefined' && sfx && sfx.ctx) ||
      (scene && scene.sound && scene.sound.context) ||
      null;
    if (ctx && ctx.state !== 'closed') {
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        try { ctx.resume(); } catch (e) {}
      }
      const now = ctx.currentTime;
      // Arpège ascendant type bonus / cœur (Mi5 -> Sol#5 -> Si5 -> Mi6)
      const notes = [659.25, 830.61, 987.77, 1318.51];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t0 = now + idx * 0.065;
        const dur = idx === notes.length - 1 ? 0.34 : 0.19;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0);

        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(0.11, t0 + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      });

      // Petit scintillement harmonique sur la note finale
      const shimmer = ctx.createOscillator();
      const sGain = ctx.createGain();
      const ts = now + 0.195;
      shimmer.type = 'triangle';
      shimmer.frequency.setValueAtTime(2637.02, ts);
      sGain.gain.setValueAtTime(0.0001, ts);
      sGain.gain.linearRampToValueAtTime(0.04, ts + 0.02);
      sGain.gain.exponentialRampToValueAtTime(0.0001, ts + 0.28);
      shimmer.connect(sGain);
      sGain.connect(ctx.destination);
      shimmer.start(ts);
      shimmer.stop(ts + 0.30);
      return;
    }
  } catch (e) {}

  if (typeof sfx !== 'undefined') {
    if (typeof sfx.playTone === 'function') {
      sfx.playTone(659.25, 1318.51, 0.24, 'sine', 0.09);
    } else if (typeof sfx.switchOn === 'function') {
      sfx.switchOn();
    }
  }
}

function updateHeartsPerspective(scene, dt, speedFactor) {
  const st = scene.levelState;
  for (let i = st.hearts.length - 1; i >= 0; i--) {
    const hrt = st.hearts[i];
    hrt.z += dt * 0.28 * speedFactor;
    hrt.bob += dt * 5;
    const p = projectToScreen(scene, hrt.normX, hrt.normY + Math.sin(hrt.bob) * 0.03, hrt.z);
    hrt.sprite.setPosition(p.x, p.y);
    hrt.sprite.setScale(Math.max(0.35, p.scale * 1.45));
    hrt.sprite.setDepth(hrt.z >= 0.90 ? 13 : 10);

    if (hrt.z >= 0.82 && hrt.z <= 1.08) {
      const dx = Math.abs(p.x - st.riderX);
      const dy = Math.abs(p.y - st.riderY);
      if (dx <= 86 && dy <= 68) {
        playLevel4HeartSound(scene);
        if (scene.lives < (scene.maxLives || 3)) {
          scene.lives += 1;
          if (typeof scene.hp === 'number') scene.hp = scene.lives;
          if (typeof scene.playerLives === 'number') scene.playerLives = scene.lives;
          if (scene.updateHeartsUI) scene.updateHeartsUI(scene.lives);
        }
        hrt.sprite.destroy();
        st.hearts.splice(i, 1);
        continue;
      }
    }

    if (hrt.z > 1.09) {
      hrt.sprite.destroy();
      st.hearts.splice(i, 1);
    }
  }
}

function spawnSkyObstacleWave(scene) {
  const st = scene.levelState;
  const hasStormCloud = scene.textures.exists('l4_raw_nuagemenacant') && scene.textures.get('l4_raw_nuagemenacant').key !== '__MISSING';
  const texKey = hasStormCloud ? 'l4_raw_nuagemenacant' : 'sky_bird_enemy';

  const count = st.flightTimeSec > 42 && Math.random() < 0.50 ? 2 : 1;

  for (let n = 0; n < count; n++) {
    const dirMode = Phaser.Math.Between(0, 7);
    let normX = 0;
    let normY = 0;
    let velX = 0;
    let velY = 0;

    if (dirMode === 0) {
      normX = Phaser.Math.FloatBetween(-0.85, -0.50);
      normY = Phaser.Math.FloatBetween(-0.24, 0.36);
      velX = Phaser.Math.FloatBetween(0.32, 0.55);
      velY = Phaser.Math.FloatBetween(-0.08, 0.08);
    } else if (dirMode === 1) {
      normX = Phaser.Math.FloatBetween(0.50, 0.85);
      normY = Phaser.Math.FloatBetween(-0.24, 0.36);
      velX = Phaser.Math.FloatBetween(-0.55, -0.32);
      velY = Phaser.Math.FloatBetween(-0.08, 0.08);
    } else if (dirMode === 2) {
      normX = Phaser.Math.FloatBetween(-0.65, 0.65);
      normY = Phaser.Math.FloatBetween(0.28, 0.48);
      velX = Phaser.Math.FloatBetween(-0.18, 0.18);
      velY = Phaser.Math.FloatBetween(-0.34, -0.18);
    } else if (dirMode === 3) {
      normX = Phaser.Math.FloatBetween(-0.65, 0.65);
      normY = Phaser.Math.FloatBetween(-0.36, -0.14);
      velX = Phaser.Math.FloatBetween(-0.18, 0.18);
      velY = Phaser.Math.FloatBetween(0.18, 0.34);
    } else if (dirMode === 4) {
      normX = Phaser.Math.FloatBetween(-0.82, -0.35);
      normY = Phaser.Math.FloatBetween(-0.34, -0.05);
      velX = Phaser.Math.FloatBetween(0.26, 0.46);
      velY = Phaser.Math.FloatBetween(0.14, 0.28);
    } else if (dirMode === 5) {
      normX = Phaser.Math.FloatBetween(0.35, 0.82);
      normY = Phaser.Math.FloatBetween(-0.34, -0.05);
      velX = Phaser.Math.FloatBetween(-0.46, -0.26);
      velY = Phaser.Math.FloatBetween(0.14, 0.28);
    } else if (dirMode === 6) {
      normX = Phaser.Math.FloatBetween(-0.82, -0.35);
      normY = Phaser.Math.FloatBetween(0.16, 0.46);
      velX = Phaser.Math.FloatBetween(0.26, 0.46);
      velY = Phaser.Math.FloatBetween(-0.28, -0.14);
    } else {
      normX = Phaser.Math.FloatBetween(0.35, 0.82);
      normY = Phaser.Math.FloatBetween(0.16, 0.46);
      velX = Phaser.Math.FloatBetween(-0.46, -0.26);
      velY = Phaser.Math.FloatBetween(-0.28, -0.14);
    }

    const sprite = scene.add.sprite(0, 0, texKey).setDepth(10);
    st.obstacles.push({
      sprite,
      hasStormCloud,
      destroyed: false,
      normX,
      normY,
      velX,
      velY,
      z: 0.06 - n * 0.05,
      wobble: Phaser.Math.FloatBetween(0, Math.PI * 2)
    });
  }
}

function updateObstaclesPerspective(scene, time, dt, speedFactor) {
  const st = scene.levelState;
  const now = scene.time.now;

  for (let i = st.obstacles.length - 1; i >= 0; i--) {
    const ob = st.obstacles[i];
    if (!ob || ob.destroyed || !ob.sprite || !ob.sprite.active) {
      st.obstacles.splice(i, 1);
      continue;
    }

    ob.z += dt * 0.40 * speedFactor;
    ob.wobble += dt * 4.5;
    ob.normX += (ob.velX || 0) * dt * (0.75 + speedFactor * 0.25);
    ob.normY += (ob.velY || 0) * dt * (0.75 + speedFactor * 0.25);

    const p = projectToScreen(scene, ob.normX + Math.sin(ob.wobble) * 0.03, ob.normY, ob.z);
    ob.sprite.setPosition(p.x, p.y);
    ob.sprite.setScale(ob.hasStormCloud ? p.scale * 0.062 : p.scale * 0.85);
    ob.sprite.setDepth(ob.z >= 0.90 ? 13 : 10);

    const canTakeHit = now - (st.lastHurtAt || -99999) > 1500;
    if (ob.z >= 0.88 && ob.z <= 1.05 && canTakeHit && (st.phase === 'cruise' || st.phase === 'harpie_fight')) {
      const dx = Math.abs(p.x - st.riderX);
      const dy = Math.abs(p.y - st.riderY);
      if (dx <= 46 && dy <= 34) {
        ob.destroyed = true;
        ob.sprite.destroy();
        st.obstacles.splice(i, 1);
        damageAerialRider(scene);
        continue;
      }
    }

    if (ob.z > 1.08 || Math.abs(ob.normX) > 1.25 || ob.normY < -0.65 || ob.normY > 0.78) {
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

function damageAerialRider(scene) {
  const st = scene.levelState;
  const now = scene.time.now;

  if (now - (st.lastHurtAt || -99999) <= 1500) return;
  st.lastHurtAt = now;

  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.shake(190, 0.012);
  }
  st.hitAuraUntil = now + 450;
  if (st.mountSprite && st.mountSprite.active) {
    st.mountSprite.setTint(0xff2a55);
    scene.time.delayedCall(240, () => {
      if (st.mountSprite && st.mountSprite.active) st.mountSprite.clearTint();
    });
  }

  sfx.hurt();

  const currentLives = typeof scene.lives === 'number' ? scene.lives : 3;
  const nextLives = Math.max(0, currentLives - 1);
  scene.lives = nextLives;

  if (typeof scene.hp === 'number') scene.hp = nextLives;
  if (typeof scene.playerLives === 'number') scene.playerLives = nextLives;

  if (typeof scene.updateHeartsUI === 'function') {
    scene.updateHeartsUI(nextLives);
  }

  if (nextLives <= 0) {
    stopLevel4SkyMusic();

    if (level4CheckpointState.reachedHarpie && st.phase === 'harpie_fight') {
      st.phase = 'gameover_checkpoint';
      destroyL4BossBar(scene);
      openNyxaraCheckpointGameOverModal(scene);
      return;
    }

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
// MODALE DE REPRISE AU CHECKPOINT (CLAVIER + MANETTE + TACTILE)
// =========================================================
function openNyxaraCheckpointGameOverModal(scene) {
  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  const group = scene.add.container(0, 0).setScrollFactor(0).setDepth(135);

  const backdrop = scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05030d, 0.85).setInteractive();
  const panel = makeHDPanel(scene, cx, cy, 540, 224, {
    topColor: '#260d2e',
    bottomColor: '#110617',
    borderColor: '#ff2a55',
    borderWidth: 2.5,
    radius: 16,
    alpha: 0.98
  });

  const title = makeSharpText(scene, cx, cy - 66, "NYXARA T'A REPOUSSÉ !", {
    isTitle: true,
    fontSize: '20px',
    color: '#ff9ebb'
  }).setOrigin(0.5);

  const sub = makeSharpText(scene, cx, cy - 28, 'Reprendre au dernier checkpoint', {
    fontSize: '14px',
    color: '#ffd166'
  }).setOrigin(0.5);

  const retryBtn = makeHDPanel(scene, cx, cy + 28, 356, 46, {
    topColor: '#3a2473',
    bottomColor: '#1f1242',
    borderColor: '#72efdd',
    borderWidth: 2.5,
    radius: 12,
    alpha: 1
  }).setInteractive({ useHandCursor: true });

  const retryTxt = makeSharpText(scene, cx, cy + 28, '↺ REPRENDRE AU DERNIER CHECKPOINT', {
    fontSize: '13.5px',
    fontStyle: 'bold',
    color: '#72efdd'
  }).setOrigin(0.5);

  const hintTxt = makeSharpText(scene, cx, cy + 78, '× / Entrée / Touche : Continuer', {
    fontSize: '11.5px',
    fontStyle: 'bold',
    color: '#ffd166'
  }).setOrigin(0.5);

  let triggered = false;
  const openedAt = performance.now();
  let pollEvent = null;
  let pollIntervalId = null;

  const cleanupModal = () => {
    window.removeEventListener('keydown', onKey);
    if (pollEvent && typeof pollEvent.remove === 'function') {
      pollEvent.remove(false);
      pollEvent = null;
    }
    if (pollIntervalId !== null) {
      clearInterval(pollIntervalId);
      pollIntervalId = null;
    }
    if (retryBtn && retryBtn.input) retryBtn.disableInteractive();
    if (backdrop && backdrop.input) backdrop.disableInteractive();
  };

  const triggerRetry = () => {
    if (triggered || !scene || !scene.sys || !scene.sys.isActive()) return;
    triggered = true;
    cleanupModal();
    sfx.init();
    sfx.switchOn();
    group.destroy(true);
    scene.scene.restart();
  };

  retryBtn.on('pointerdown', (pointer, localX, localY, event) => {
    if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
    triggerRetry();
  });

  const onKey = (e) => {
    if (triggered) return;
    if (performance.now() - openedAt < 350) return;
    if (e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyE') {
      e.preventDefault();
      triggerRetry();
    }
  };
  window.addEventListener('keydown', onKey);

  let prevConfirm = true;
  const pollCheckpointInputs = () => {
    if (triggered || !scene.sys || !scene.sys.isActive()) {
      cleanupModal();
      return;
    }

    const pad = typeof readGamepadSnapshot === 'function' ? readGamepadSnapshot() : null;
    const hasTouchControls = typeof controls !== 'undefined';
    const touchConfirm = !!(
      hasTouchControls &&
      (controls.jumpJustPressed || controls.actionJustPressed)
    );

    const confirmNow = !!(pad && pad.confirm) || touchConfirm;
    if (confirmNow && !prevConfirm && performance.now() - openedAt >= 400) {
      triggerRetry();
    }
    prevConfirm = confirmNow;
  };

  if (scene.time && typeof scene.time.addEvent === 'function') {
    pollEvent = scene.time.addEvent({
      delay: 30,
      loop: true,
      callback: pollCheckpointInputs
    });
  } else {
    pollIntervalId = setInterval(pollCheckpointInputs, 30);
  }

  scene.events.once('shutdown', cleanupModal);

  group.add([backdrop, panel, title, sub, retryBtn, retryTxt, hintTxt]);
}

// =========================================================
// PHASE 2 : RENCONTRE AVEC NYXARA (25 PV - BULLE IMMÉDIATE & CHECKPOINT)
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

  level4CheckpointState.reachedHarpie = true;
  if (st.selectedRider) {
    level4CheckpointState.selectedRiderKey = st.selectedRider.key;
  }

  startLevel4SkyMusic('harpie', scene);

  const hasPortrait =
    scene.textures.exists('l4_nyxara_portrait') &&
    scene.textures.get('l4_nyxara_portrait').key !== '__MISSING';

  scene.startDialogue(
    [
      {
        speaker: 'NYXARA',
        portraitKey: hasPortrait ? 'l4_nyxara_portrait' : undefined,
        portraitFrame: 2,
        color: '#ff9ebb',
        text: "Halte là ! Personne ne passe aux abords de la Tour Nuage sans m'affronter !"
      },
      {
        speaker: 'TIMIO',
        portraitFrame: 0,
        color: '#72efdd',
        text: "Elle nous barre le chemin ! Attaque dès qu'elle tourne le dos !"
      }
    ],
    () => {
      st.dialogueOpenedAt = 0;
      st.dialogueInputLockUntil = 0;
      st.dialogueEndedAt = scene.time.now;
      spawnNyxaraBossEntity(scene);
    }
  );
}

function updateHarpieEncounter(scene, time, dt) {
  const st = scene.levelState;
  if (!st.harpie || !st.harpie.active) return;

  st.harpieStateTimer += dt;

  const cycle = st.harpieStateTimer % 4.4;
  const wasExposed = st.harpieBackExposed;
  st.harpieBackExposed = cycle >= 3.15;

  if (st.harpieBackExposed !== wasExposed) {
    const sheetKey = st.harpieBackExposed ? 'nyxara_dos_sheet' : 'nyxara_face_sheet';
    if (scene.textures.exists(sheetKey)) {
      st.harpie.setTexture(sheetKey, 0);
    }
    if (!st.harpieBackExposed) {
      spawnHarpieAttack(scene);
    }
  }

  const hFrame = Math.floor(st.harpieStateTimer * 7.2) % 4;
  const activeSheet = st.harpieBackExposed ? 'nyxara_dos_sheet' : 'nyxara_face_sheet';
  if (scene.textures.exists(activeSheet)) {
    st.harpie.setFrame(hFrame);
  }

  const moveTempo = st.harpieBackExposed ? 0.78 : 1.08;
  st.harpieX = Math.sin(st.harpieStateTimer * moveTempo) * 0.52 + Math.sin(st.harpieStateTimer * 1.75) * 0.08;
  st.harpieY = -0.14 + Math.cos(st.harpieStateTimer * 1.45) * 0.12;
  st.harpieZ = st.harpieBackExposed ? 0.50 : 0.43;

  const p = projectToScreen(scene, st.harpieX, st.harpieY, st.harpieZ);
  st.harpie.setPosition(p.x, p.y);
  st.harpie.setScale(scene.textures.exists(activeSheet) ? p.scale * 0.34 : p.scale * 1.45);

     if (time < st.harpieHitFlashUntil) {
    st.harpie.setTint(0xffe66d);
  } else {
    st.harpie.clearTint();
  }
  if (!st.bossBar || !st.bossBar.container || !st.bossBar.container.active) {
    createL4BossBar(scene, 'NYXARA', st.harpieMaxHp || L4_NYXARA_MAX_HP, st.harpie, 12);
    updateL4BossBar(scene, st.harpieHp, st.harpieMaxHp || L4_NYXARA_MAX_HP);
  } else {
    st.bossBar.target = st.harpie;
    positionL4BossBar(scene);
  }
}

function spawnHarpieAttack(scene) {
  const st = scene.levelState;
  sfx.playTone(210, 120, 0.16, 'sawtooth', 0.05);

  const hasNyxaraAtk = scene.textures.exists('attaque_nyxara_sheet');
  const patternIndex = (st.harpieAttackCount || 0) % 3;
  st.harpieAttackCount = (st.harpieAttackCount || 0) + 1;

  const riderNormX = Phaser.Math.Clamp((st.riderX - scene.worldWidth / 2) / (scene.worldWidth * 0.44), -0.78, 0.78);
  const riderNormY = Phaser.Math.Clamp((st.riderY - 178) / 235 - 0.45, -0.25, 0.45);

  const addShot = (frameIdx, targetNormX, targetNormY, driftX = 0, driftY = 0) => {
    const spr = hasNyxaraAtk
      ? scene.add.sprite(0, 0, 'attaque_nyxara_sheet', frameIdx).setDepth(11)
      : scene.add.sprite(0, 0, 'harpie_wave').setDepth(11);

    st.harpieShots.push({
      sprite: spr,
      hasNyxaraAtk,
      patternIndex: frameIdx,
      startNormX: st.harpieX,
      startNormY: st.harpieY + 0.04,
      targetNormX: Phaser.Math.Clamp(targetNormX, -0.88, 0.88),
      targetNormY: Phaser.Math.Clamp(targetNormY, -0.30, 0.50),
      driftX,
      driftY,
      age: 0,
      normX: st.harpieX,
      normY: st.harpieY + 0.04,
      startZ: st.harpieZ,
      z: st.harpieZ
    });
  };

  if (patternIndex === 0) {
    const wideFourTargets = [
      { x: -0.72, y: 0.18 },
      { x: -0.24, y: 0.34 },
      { x: 0.24,  y: 0.14 },
      { x: 0.72,  y: 0.30 }
    ];
    wideFourTargets.forEach((pt, idx) => {
      addShot(0, pt.x, pt.y, (idx - 1.5) * 0.025, 0.01);
    });
  } else if (patternIndex === 1) {
    addShot(1, riderNormX, riderNormY, 0, 0);
  } else {
    const offset = riderNormX >= 0 ? -0.35 : 0.35;
    addShot(2, riderNormX, riderNormY, 0, 0);
    addShot(2, Phaser.Math.Clamp(riderNormX + offset, -0.75, 0.75), riderNormY - 0.08, 0, 0);
  }
}

function updateHarpieProjectiles(scene, time, dt) {
  const st = scene.levelState;
  const now = scene.time.now;

  for (let i = st.harpieShots.length - 1; i >= 0; i--) {
    const shot = st.harpieShots[i];
    if (!shot || !shot.sprite || !shot.sprite.active) {
      st.harpieShots.splice(i, 1);
      continue;
    }

    shot.age = (shot.age || 0) + dt;
    shot.z += dt * 0.43;

    const progress = Phaser.Math.Clamp((shot.z - (shot.startZ || 0.43)) / (0.98 - (shot.startZ || 0.43)), 0, 1.15);
    const nx = Phaser.Math.Linear(shot.startNormX, shot.targetNormX, progress) + (shot.driftX || 0) * shot.age;
    const ny = Phaser.Math.Linear(shot.startNormY, shot.targetNormY, progress) + (shot.driftY || 0) * shot.age;

    shot.normX = Phaser.Math.Clamp(nx, -0.94, 0.94);
    shot.normY = Phaser.Math.Clamp(ny, -0.38, 0.56);

    const p = projectToScreen(scene, shot.normX, shot.normY, shot.z);
    shot.sprite.setPosition(p.x, p.y);

    if (shot.z < 0.89) {
      shot.sprite.setDepth(11);
      shot.sprite.setAlpha(1);
    } else if (shot.z <= 1.05) {
      shot.sprite.setDepth(13);
      shot.sprite.setAlpha(1);
    } else {
      shot.sprite.setDepth(13.5);
      const fadeOut = Phaser.Math.Clamp(1 - (shot.z - 1.05) / 0.06, 0, 1);
      shot.sprite.setAlpha(fadeOut);
    }

    if (shot.hasNyxaraAtk) {
      if (shot.patternIndex === 0) {
        shot.sprite.setScale(p.scale * (0.135 + shot.z * 0.08));
      } else if (shot.patternIndex === 1) {
        shot.sprite.setScale(p.scale * 0.16);
        shot.sprite.angle += dt * 160;
      } else {
        shot.sprite.setScale(p.scale * 0.16);
        shot.sprite.angle -= dt * 180;
      }
    } else {
      shot.sprite.setScale(p.scale * 0.95);
    }

    const canTakeHit = now - (st.lastHurtAt || -99999) > 1500;
    if (shot.z >= 0.89 && shot.z <= 1.05 && canTakeHit && st.phase === 'harpie_fight') {
      const dx = Math.abs(p.x - st.riderX);
      const dy = Math.abs(p.y - st.riderY);
      if (dx <= 45 && dy <= 35) {
        shot.sprite.destroy();
        st.harpieShots.splice(i, 1);
        damageAerialRider(scene);
        continue;
      }
    }

    if (shot.z > 1.11) {
      shot.sprite.destroy();
      st.harpieShots.splice(i, 1);
    }
  }
}

function updatePlayerBolts(scene, time, dt) {
  const st = scene.levelState;
  const horizonY = 186;
  const boltTint = st.selectedRider ? st.selectedRider.boltTint : null;

  for (let i = st.bolts.length - 1; i >= 0; i--) {
    const b = st.bolts[i];
    if (!b || !b.sprite || !b.sprite.active) {
      st.bolts.splice(i, 1);
      continue;
    }

    b.z -= dt * 1.45;
       if (b.spinSpeed) {
      b.sprite.angle += b.spinSpeed * dt;
    } else {
      b.sprite.setAngle(0);
    }


    const travelFactor = Phaser.Math.Clamp((0.96 - b.z) / 0.82, 0, 1);
    const targetX = b.x;
    const targetY = Phaser.Math.Linear(b.startY, horizonY, travelFactor);

    b.sprite.setPosition(targetX, targetY);
    const startSc = b.baseScale || 0.21;
    const minFactor = b.riderKey === 'timio' ? 0.36 : 0.24;
    const curScale = Phaser.Math.Linear(startSc, startSc * minFactor, Math.pow(travelFactor, 0.85));

    b.sprite.setScale(curScale);

    let consumed = false;

    for (let j = st.obstacles.length - 1; j >= 0; j--) {
      const ob = st.obstacles[j];
      if (!ob || ob.destroyed || !ob.sprite || !ob.sprite.active) continue;
      if (Math.abs(ob.z - b.z) < 0.14) {
        const dist = Math.hypot(ob.sprite.x - targetX, ob.sprite.y - targetY);
        if (dist <= 46) {
          ob.destroyed = true;
          sfx.blip();
          spawnBoltImpactSpark(scene, ob.sprite.x, ob.sprite.y, curScale, boltTint);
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
        if (dist <= 58) {
          consumed = true;
          spawnBoltImpactSpark(scene, targetX, targetY, curScale, boltTint);
          if (st.harpieBackExposed) {
            st.harpieHp = Math.max(0, st.harpieHp - 1);
            updateL4BossBar(scene, st.harpieHp, st.harpieMaxHp);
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
  destroyL4BossBar(scene);

  resetLevel4Checkpoint();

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

  resetLevel4Checkpoint();

  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.setZoom(1);
  }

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
// MUSIQUES MP3 DU NIVEAU 4 (volgriffon.mp3 & nyxaracombat.mp3)
// =========================================================
let level4Mp3Sound = null;
let level4Mp3Key = null;
let level4MusicMode = 'cruise';

function stopLevel4SkyMusic() {
  if (level4Mp3Sound) {
    try {
      level4Mp3Sound.stop();
      level4Mp3Sound.destroy();
    } catch (e) {}
    level4Mp3Sound = null;
    level4Mp3Key = null;
  }
}

function syncLevel4MusicState() {
  if (!level4Mp3Sound || typeof sfx === 'undefined') return;
  const shouldMute = !!sfx.bgmMuted;
  const vol = typeof sfx.bgmVolume === 'number' ? sfx.bgmVolume : 1;
  const targetVol = shouldMute ? 0 : 0.45 * vol;
  if (level4Mp3Sound.volume !== targetVol) {
    level4Mp3Sound.setVolume(targetVol);
  }
  if (sfx.bgmPaused && level4Mp3Sound.isPlaying) {
    level4Mp3Sound.pause();
  } else if (!sfx.bgmPaused && level4Mp3Sound.isPaused) {
    level4Mp3Sound.resume();
  }
}

function startLevel4SkyMusic(mode = 'cruise', sceneRef = null) {
  if (mode && typeof mode === 'object') {
    sceneRef = mode;
    mode = 'cruise';
  }
  level4MusicMode = mode === 'harpie' ? 'harpie' : 'cruise';

  const activeScene =
    sceneRef ||
    (typeof game !== 'undefined' && game && game.scene
      ? game.scene.getScene('LevelPlayScene') || game.scene.getScenes(true)[0]
      : null);

  if (!activeScene || !activeScene.sound) return;

  let targetKey = level4MusicMode === 'harpie' ? 'bgm_nyxaracombat' : 'bgm_volgriffon';
  if (!activeScene.cache.audio.exists(targetKey)) {
    targetKey = 'bgm_volgriffon';
  }
  if (!activeScene.cache.audio.exists(targetKey)) return;

  if (level4Mp3Sound && level4Mp3Key === targetKey && (level4Mp3Sound.isPlaying || level4Mp3Sound.isPaused)) {
    syncLevel4MusicState();
    return;
  }

  const prevSound = level4Mp3Sound;
  level4Mp3Sound = null;
  level4Mp3Key = null;

  if (prevSound) {
    try {
      if (activeScene.tweens && prevSound.isPlaying) {
        activeScene.tweens.add({
          targets: prevSound,
          volume: 0,
          duration: 350,
          onComplete: () => {
            try {
              prevSound.stop();
              prevSound.destroy();
            } catch (e) {}
          }
        });
      } else {
        prevSound.stop();
        prevSound.destroy();
      }
    } catch (e) {}
  }

  if (typeof sfx !== 'undefined') {
    if (sfx.bgmTimer) {
      clearInterval(sfx.bgmTimer);
      sfx.bgmTimer = null;
    }
    sfx.currentTrack = level4MusicMode === 'harpie' ? 'level4_harpie' : 'level4_sky';
    sfx.bgmPaused = false;
  }

  const isMuted = typeof sfx !== 'undefined' && sfx.bgmMuted;
  const vol = typeof sfx !== 'undefined' && typeof sfx.bgmVolume === 'number' ? sfx.bgmVolume : 1;
  const targetVol = isMuted ? 0 : 0.45 * vol;

  level4Mp3Key = targetKey;
  level4Mp3Sound = activeScene.sound.add(targetKey, {
    loop: true,
    volume: prevSound && !isMuted ? 0.05 : targetVol
  });
  level4Mp3Sound.play();

  if (prevSound && !isMuted && activeScene.tweens) {
    activeScene.tweens.add({
      targets: level4Mp3Sound,
      volume: targetVol,
      duration: 400
    });
  }
}

if (typeof sfx !== 'undefined' && !sfx.__level4Patched) {
  sfx.__level4Patched = true;
  const _origStartBGM = sfx.startBGM.bind(sfx);
  const _origStopBGM = sfx.stopBGM.bind(sfx);

  sfx.startBGM = function (trackId) {
    if (trackId === 'level4' || trackId === 'level4_sky') {
      _origStopBGM();
      startLevel4SkyMusic(level4MusicMode || 'cruise');
      return;
    }
    if (trackId === 'level4_harpie') {
      _origStopBGM();
      startLevel4SkyMusic('harpie');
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
