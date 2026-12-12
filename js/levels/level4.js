// =========================================================
// NIVEAU 4 : ENVOL VERS LA TOUR NUAGE (VUE ARRIÈRE AÉRIENNE)
// =========================================================
registerLevel({
  id: 'level4',
  order: 4,
  useDefinitiveHeroes: true,
  heroTargetHeight: 96,
  menuLabel: 'Niveau 4 : Envol vers la Tour Nuage',
  hudTitle: 'VOL — Niv.4',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: 'Choisis ton duo aérien puis rejoins la Tour Nuage !',
  maxLives: 3,
  worldWidth: 854,
  worldHeight: 480,
  floorY: 468,
  noDefaultBg: true,
  noCameraFollow: true,
  cameraZoom: 1,
  spawn: { x: 427, y: 350 },

  intro: {
    header: 'NIVEAU 4 : LES CIEUX DU BOIS BRISÉ',
    text: "Le Grand Maître vous confie trois majestueux rapaces : Artax, Condor et Azzuria.\nSurvole le Bois Brisé en vue arrière, esquive les nuées sauvages et méfie-toi de la Harpie qui rôde sur la route de la Tour Nuage !",
    enterLabel: '▶ PRENDRE SON ENVOL'
  },

  cutscenes: [
    {
      title: 'LA SALLE DU TRÔNE — LES COMPAGNONS AILÉS',
      imageKey: 'cine_salle_trone',
      imagePath: './images/jeu/level4/salle_du_trone.png',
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

  buildLevel(scene) {
    // Masque le sprite plateforme standard : on pilote notre propre duo vu de derrière
    if (scene.player) {
      scene.player.setVisible(false);
      if (scene.player.body) {
        scene.player.body.setAllowGravity(false);
        scene.player.body.enable = false;
      }
    }

    // Génère les textures pixel-art de secours (remplacées auto si tes PNG existent)
    buildLevel4FallbackTextures(scene);

    const st = scene.levelState;
    st.skyGfx = scene.add.graphics().setDepth(-20);
    st.groundGfx = scene.add.graphics().setDepth(-15);
    st.towerContainer = scene.add.container(scene.worldWidth / 2, 138).setDepth(-12);
    buildDistantCloudTower(scene, st.towerContainer);

    st.selectedRider = null;
    st.riderChosen = false;
    st.phase = 'select'; // 'select' -> 'cruise' -> 'harpie_intro' -> 'harpie_fight' -> 'victory'
    st.progress = 0; // 0 à 100
    st.baseSpeed = 1.0;
    st.boostUntil = 0;
    st.scrollOffset = 0;
    st.wingTimer = 0;
    st.wingFrame = 0;

    // Position 2.5D du joueur (x écran, y écran)
    st.riderX = scene.worldWidth / 2;
    st.riderY = 340;
    st.riderVX = 0;
    st.riderVY = 0;

    // Conteneur du duo vu de derrière (ombre + monture + héros)
    st.shadowEllipse = scene.add.ellipse(st.riderX, 438, 76, 16, 0x09131c, 0.35).setDepth(6);
    st.mountSprite = scene.add.sprite(st.riderX, st.riderY, 'mount_timio_back', 0).setDepth(12);
    st.riderSprite = scene.add.sprite(st.riderX, st.riderY - 14, 'rider_timio_back', 0).setDepth(13);

    // Entités aériennes en perspective (nuages, oiseaux obstacles, anneaux de vent, projectiles)
    st.clouds = [];
    st.obstacles = [];
    st.rings = [];
    st.bolts = [];
    st.harpieShots = [];
    st.spawnCooldown = 900;
    st.ringCooldown = 2400;
    st.lastShotTime = 0;

    // État du duel final contre la Harpie
    st.harpie = null;
    st.harpieHp = 6;
    st.harpieMaxHp = 6;
    st.harpieZ = 0.25; // 0.15 (loin) -> 0.85 (proche)
    st.harpieX = 0; // -1 à +1 en coordonnées normalisées
    st.harpieY = -0.15;
    st.harpieState = 'circling'; // 'circling' | 'charging' | 'turning_back' | 'recover'
    st.harpieStateTimer = 0;
    st.harpieBackExposed = false;
    st.harpieHitFlashUntil = 0;

    // Pré-remplissage de nuages en perspective
    for (let i = 0; i < 14; i++) {
      st.clouds.push({
        lane: Phaser.Math.FloatBetween(-1.45, 1.45),
        alt: Phaser.Math.FloatBetween(-0.65, 0.55),
        z: Phaser.Math.FloatBetween(0.05, 0.98),
        scale: Phaser.Math.FloatBetween(0.8, 1.5)
      });
    }

    // Barre de progression aérienne en haut de l'écran
    buildFlightProgressHUD(scene);

    scene.events.once('shutdown', () => stopLevel4SkyMusic());
    scene.events.once('destroy', () => stopLevel4SkyMusic());
  },

  onStart(scene) {
    startLevel4SkyMusic('cruise');
    openFlightDuoSelectionModal(scene);
  },

  onAction(scene) {
    const st = scene.levelState;
    if (!st.riderChosen || scene.dialogueActive) return;
    if (st.phase !== 'cruise' && st.phase !== 'harpie_fight') return;
    fireAerialAttack(scene);
  },

  onUltimate(scene) {
    const st = scene.levelState;
    if (!st.riderChosen || scene.dialogueActive) return;
    sfx.locked();
    scene.objectiveText.setText("Concentre-toi sur le pilotage et vise le dos de la Harpie !");
  },

  onUpdate(scene, time, delta, isDialogue) {
    const st = scene.levelState;
    const dt = Math.min(0.05, (delta || 16) / 1000);

    // Mise à jour continue du ciel en perspective même pendant le choix initial
    const speedFactor =
      st.phase === 'select'
        ? 0.45
        : time < st.boostUntil
          ? 1.65
          : st.phase === 'harpie_fight'
            ? 1.2
            : 1.0;

    st.scrollOffset += dt * 220 * speedFactor;
    renderSkyPerspective(scene, time, speedFactor);

    if (isDialogue || !st.riderChosen || st.phase === 'victory') return;

    // 1. Pilotage 8 directions du duo (Clavier + Stick/Croix PS5)
    updateRiderControls(scene, time, dt);

    // 2. Progression de distance vers la Tour Nuage
    if (st.phase === 'cruise') {
      st.progress = Math.min(72, st.progress + dt * 2.55 * speedFactor);
      updateFlightProgressHUD(scene);

      // Apparition des nuées d'oiseaux & anneaux de vent
      st.spawnCooldown -= delta * speedFactor;
      if (st.spawnCooldown <= 0) {
        spawnSkyObstacleWave(scene);
        st.spawnCooldown = Phaser.Math.Between(950, 1450);
      }

      st.ringCooldown -= delta;
      if (st.ringCooldown <= 0) {
        spawnWindRing(scene);
        st.ringCooldown = Phaser.Math.Between(2600, 3600);
      }

      if (st.progress >= 72) {
        triggerHarpieAmbush(scene);
      }
    } else if (st.phase === 'harpie_fight') {
      updateHarpieEncounter(scene, time, dt);
      updateFlightProgressHUD(scene);
    }

    // 3. Mise à jour des objets 3D projetés (nuages, anneaux, obstacles, projectiles)
    updateCloudsPerspective(scene, dt, speedFactor);
    updateRingsPerspective(scene, time, dt, speedFactor);
    updateObstaclesPerspective(scene, time, dt, speedFactor);
    updatePlayerBolts(scene, time, dt);
    updateHarpieProjectiles(scene, time, dt);
  },

  victory: {
    title: 'LA TOUR NUAGE EN VUE !',
    text: "La Harpie a été repoussée dans les cieux du Bois Brisé !\nArtax, Condor et Azzuria amorcent leur descente vers la terrasse des quatre vents de la Tour Nuage.",
    replayLabel: '↺ REJOUER LE VOL'
  }
});

// =========================================================
// PRÉPARATION DES TEXTURES (PRÊTES POUR TES SPRITES PNG VUS DE DOS)
// =========================================================
// Dès que tu déposeras tes fichiers PNG dans ./images/jeu/level4/ :
// - timio_condor_back.png / celes_artax_back.png / galathea_azzuria_back.png
// - harpie_front.png / harpie_back.png / harpie_side.png
// il suffira de les précharger et le niveau les utilisera directement !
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
    scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
  };

  // Montures vues de derrière (2 frames d'animation d'ailes : frame 0 haut, frame 1 bas)
  const buildMountSheet = (key, bodyMain, bodyDark, wingTip) => {
    if (scene.textures.exists(key)) return;
    const fw = 96;
    const fh = 64;
    const c = document.createElement('canvas');
    c.width = fw * 2;
    c.height = fh;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    for (let f = 0; f < 2; f++) {
      const ox = f * fw;
      const wingY = f === 0 ? 14 : 30;

      // Ailes déployées vues de derrière
      ctx.fillStyle = '#0d0a1a';
      ctx.fillRect(ox + 4, wingY - 2, 34, 14);
      ctx.fillRect(ox + 58, wingY - 2, 34, 14);

      ctx.fillStyle = bodyMain;
      ctx.fillRect(ox + 6, wingY, 32, 10);
      ctx.fillRect(ox + 58, wingY, 32, 10);

      ctx.fillStyle = wingTip;
      ctx.fillRect(ox + 6, wingY + 7, 28, 3);
      ctx.fillRect(ox + 62, wingY + 7, 28, 3);

      // Plumes de queue en éventail
      ctx.fillStyle = '#0d0a1a';
      ctx.fillRect(ox + 38, 42, 20, 16);
      ctx.fillStyle = bodyDark;
      ctx.fillRect(ox + 40, 43, 16, 13);
      ctx.fillStyle = wingTip;
      ctx.fillRect(ox + 42, 52, 12, 3);

      // Dos / corps central du rapace vu de derrière
      ctx.fillStyle = '#0d0a1a';
      ctx.fillRect(ox + 34, 18, 28, 26);
      ctx.fillStyle = bodyMain;
      ctx.fillRect(ox + 36, 20, 24, 22);
      ctx.fillStyle = bodyDark;
      ctx.fillRect(ox + 38, 32, 20, 10);
    }

    const tex = scene.textures.addCanvas(key, c);
    tex.add(0, 0, 0, 0, fw, fh);
    tex.add(1, 0, fw, 0, fw, fh);
    scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
  };

  // Condor (brun doré), Artax (vert émeraude), Azzuria (bleu saphir)
  buildMountSheet('mount_timio_back', '#b07d4f', '#7a5230', '#ffd166');
  buildMountSheet('mount_celes_back', '#2ec4b6', '#1b7a70', '#cbf3f0');
  buildMountSheet('mount_galathea_back', '#4ea8de', '#275dad', '#bde0fe');

  // Héros vus de dos sur la selle
  const buildRiderBack = (key, hairColor, cloakColor, accentColor) => {
    makeCanvasTex(key, 36, 42, (ctx) => {
      // Contour sombre pixel art
      ctx.fillStyle = '#0d0a1a';
      ctx.fillRect(10, 4, 16, 14);
      ctx.fillRect(8, 17, 20, 18);

      // Cheveux / capuche vus de dos
      ctx.fillStyle = hairColor;
      ctx.fillRect(12, 6, 12, 11);

      // Cape / tunique vue de dos
      ctx.fillStyle = cloakColor;
      ctx.fillRect(10, 18, 16, 15);
      ctx.fillStyle = accentColor;
      ctx.fillRect(12, 20, 12, 3);
      ctx.fillRect(16, 23, 4, 8);
    });
  };

  buildRiderBack('rider_timio_back', '#4a3222', '#1d4ed8', '#72efdd');
  buildRiderBack('rider_celes_back', '#f1f5f9', '#6d28d9', '#e0aaff'); // Cheveux blancs (bracelet !)
  buildRiderBack('rider_galathea_back', '#d97706', '#e0f2fe', '#ff9ebb'); // Tenue blanche et bleue

  // Oiseau sauvage obstacle (vu de face)
  makeCanvasTex('sky_bird_enemy', 44, 28, (ctx) => {
    ctx.fillStyle = '#140c24';
    ctx.fillRect(2, 8, 14, 6);
    ctx.fillRect(28, 8, 14, 6);
    ctx.fillRect(15, 6, 14, 14);
    ctx.fillStyle = '#6c757d';
    ctx.fillRect(4, 9, 12, 4);
    ctx.fillRect(28, 9, 12, 4);
    ctx.fillStyle = '#495057';
    ctx.fillRect(17, 8, 10, 10);
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(20, 13, 4, 4);
  });

  // Harpie : face (blindée) vs dos (point faible lumineux !)
  makeCanvasTex('harpie_front', 72, 64, (ctx) => {
    ctx.fillStyle = '#12081c';
    ctx.fillRect(4, 14, 22, 16);
    ctx.fillRect(46, 14, 22, 16);
    ctx.fillRect(22, 10, 28, 38);
    // Ailes sombres
    ctx.fillStyle = '#5a189a';
    ctx.fillRect(6, 16, 20, 12);
    ctx.fillRect(46, 16, 20, 12);
    // Torse & griffes de face
    ctx.fillStyle = '#7b2cbf';
    ctx.fillRect(24, 12, 24, 32);
    ctx.fillStyle = '#ff0055';
    ctx.fillRect(29, 18, 4, 3);
    ctx.fillRect(39, 18, 4, 3);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(26, 44, 6, 8);
    ctx.fillRect(40, 44, 6, 8);
  });

  makeCanvasTex('harpie_back', 72, 64, (ctx) => {
    ctx.fillStyle = '#12081c';
    ctx.fillRect(4, 16, 22, 16);
    ctx.fillRect(46, 16, 22, 16);
    ctx.fillRect(22, 10, 28, 38);
    ctx.fillStyle = '#3c096c';
    ctx.fillRect(6, 18, 20, 12);
    ctx.fillRect(46, 18, 20, 12);
    ctx.fillStyle = '#5a189a';
    ctx.fillRect(24, 12, 24, 32);
    // Cible / point faible entre les omoplates (mentionné par Azzuria !)
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(30, 19, 12, 12);
    ctx.fillStyle = '#ff1654';
    ctx.fillRect(33, 22, 6, 6);
  });

  // Trait d'énergie du joueur
  makeCanvasTex('sky_player_bolt', 18, 18, (ctx) => {
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(4, 4, 10, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(6, 6, 6, 6);
  });

  // Onde sonore / plume noire de la Harpie
  makeCanvasTex('harpie_wave', 24, 24, (ctx) => {
    ctx.fillStyle = '#ff0055';
    ctx.fillRect(4, 4, 16, 16);
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(8, 8, 8, 8);
  });
}

// =========================================================
// DÉCOR & PERSPECTIVE AÉRIENNE (BOIS BRISÉ EN BAS + TOUR NUAGE AU LOIN)
// =========================================================
function buildDistantCloudTower(scene, container) {
  const g = scene.add.graphics();
  // Nuage socle de la Tour Nuage
  g.fillStyle(0xffffff, 0.85);
  g.fillEllipse(0, 24, 130, 26);
  g.fillEllipse(-34, 20, 64, 22);
  g.fillEllipse(34, 20, 64, 22);

  // Flèches de la Tour Nuage
  g.fillStyle(0xd8e2dc, 0.95);
  g.fillRect(-16, -34, 32, 54);
  g.fillRect(-30, -14, 14, 34);
  g.fillRect(16, -14, 14, 34);

  // Toits dorés / azur
  g.fillStyle(0xffbe0b, 0.95);
  g.fillTriangle(-18, -34, 0, -56, 18, -34);
  g.fillTriangle(-32, -14, -23, -28, -14, -14);
  g.fillTriangle(14, -14, 23, -28, 32, -14);

  // Fenêtres lumineuses
  g.fillStyle(0x72efdd, 0.9);
  g.fillRect(-4, -22, 8, 12);
  g.fillRect(-4, -4, 8, 12);

  container.add(g);
  container.setScale(0.32);
}

function renderSkyPerspective(scene, time, speedFactor) {
  const st = scene.levelState;
  const w = scene.worldWidth;
  const h = scene.worldHeight;
  const horizonY = 175;

  // Dégradé de ciel lumineux (s'assombrit légèrement pendant le combat contre la Harpie)
  const sky = st.skyGfx;
  sky.clear();
  const isFight = st.phase === 'harpie_fight';
  sky.fillStyle(isFight ? 0x1e1b4b : 0x1d4ed8, 1);
  sky.fillRect(0, 0, w, 75);
  sky.fillStyle(isFight ? 0x312e81 : 0x3b82f6, 1);
  sky.fillRect(0, 75, w, 55);
  sky.fillStyle(isFight ? 0x6d28d9 : 0x93c5fd, 1);
  sky.fillRect(0, 130, w, horizonY - 130);

  // Soleil / halo derrière la Tour Nuage
  sky.fillStyle(0xfef08a, isFight ? 0.16 : 0.32);
  sky.fillCircle(w / 2, horizonY - 12, 86);

  // La Tour Nuage grossit au loin à mesure que la progression avance
  if (st.towerContainer) {
    const tScale = 0.30 + (st.progress / 100) * 0.85;
    st.towerContainer.setScale(tScale);
    st.towerContainer.setPosition(w / 2 + Math.sin(time * 0.0008) * 8, horizonY - 12);
  }

  // Sol en perspective (la canopée du Bois Brisé tout en bas avec lignes de vitesse)
  const gnd = st.groundGfx;
  gnd.clear();
  const groundTop = 398;
  gnd.fillStyle(0x143628, 1);
  gnd.fillRect(0, groundTop, w, h - groundTop);

  // Bandes horizontales en perspective pour la sensation de vitesse
  const bandCount = 6;
  for (let i = 0; i < bandCount; i++) {
    const raw = ((i / bandCount) + (st.scrollOffset * 0.0022)) % 1;
    const persp = raw * raw;
    const y = groundTop + persp * (h - groundTop);
    const bandH = 2 + persp * 10;
    gnd.fillStyle(0x1f4e3a, 0.75);
    gnd.fillRect(0, y, w, bandH);
  }

  // Lignes fuyantes latérales façon jeux de course rétro
  gnd.lineStyle(2, 0x2d6a4f, 0.55);
  for (let lane = -3; lane <= 3; lane++) {
    gnd.beginPath();
    gnd.moveTo(w / 2 + lane * 38, groundTop);
    gnd.lineTo(w / 2 + lane * 170, h);
    gnd.strokePath();
  }
}

// =========================================================
// HUD DE PROGRESSION AÉRIENNE
// =========================================================
function buildFlightProgressHUD(scene) {
  const st = scene.levelState;
  const cx = scene.worldWidth / 2;

  st.hudBarBg = scene.add.rectangle(cx, 54, 300, 12, 0x0b061c, 0.85)
    .setStrokeStyle(1.5, 0xffbe0b, 0.9)
    .setScrollFactor(0)
    .setDepth(90);

  st.hudBarFill = scene.add.rectangle(cx - 148, 54, 4, 8, 0x72efdd, 1)
    .setOrigin(0, 0.5)
    .setScrollFactor(0)
    .setDepth(91);

  st.hudBarLabel = makeSharpText(scene, cx, 39, 'DISTANCE VERS LA TOUR NUAGE : 0 %', {
    fontSize: '11px',
    fontStyle: 'bold',
    color: '#ffe66d'
  }).setOrigin(0.5).setScrollFactor(0).setDepth(92);
}

function updateFlightProgressHUD(scene) {
  const st = scene.levelState;
  if (!st.hudBarFill || !st.hudBarLabel) return;

  if (st.phase === 'harpie_fight') {
    const ratio = Math.max(0, st.harpieHp / st.harpieMaxHp);
    st.hudBarFill.width = Math.max(2, 296 * ratio);
    st.hudBarFill.setFillStyle(0xff1654, 1);
    st.hudBarLabel.setText(`HARPIE FÉROCE — VIE : ${st.harpieHp} / ${st.harpieMaxHp}`);
  } else {
    const pct = Math.min(100, Math.floor(st.progress));
    st.hudBarFill.width = Math.max(4, 296 * (pct / 100));
    st.hudBarFill.setFillStyle(0x72efdd, 1);
    st.hudBarLabel.setText(`DISTANCE VERS LA TOUR NUAGE : ${pct} %`);
  }
}

// =========================================================
// SÉLECTION DU DUO (TIMIO & CONDOR / CÉLÈS & ARTAX / GALATHÉA & AZZURIA)
// =========================================================
function openFlightDuoSelectionModal(scene) {
  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  const group = scene.add.container(0, 0).setScrollFactor(0).setDepth(115);

  const backdrop = scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05030d, 0.84);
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
      frame: 0,
      x: cx - 235,
      name: 'TIMIO & CONDOR',
      weapon: 'Pointes d\'énergie',
      stat1: 'Vitesse : équilibrée',
      stat2: 'Tir : double trait rapide',
      speed: 310,
      cooldown: 260,
      color: '#72efdd'
    },
    {
      key: 'celes',
      frame: 1,
      x: cx,
      name: 'CÉLÈS & ARTAX',
      weapon: 'Dagues astrales',
      stat1: 'Stabilité : élevée',
      stat2: 'Tir : cadence soutenue',
      speed: 325,
      cooldown: 230,
      color: '#e0aaff'
    },
    {
      key: 'galathea',
      frame: 2,
      x: cx + 235,
      name: 'GALATHÉA & AZZURIA',
      weapon: 'Carreaux d\'arbalète',
      stat1: 'Agilité : maximale',
      stat2: 'Tir : précis à longue portée',
      speed: 355,
      cooldown: 290,
      color: '#ff9ebb'
    }
  ];

  group.add([backdrop, panel, title, navHint]);

  let selectedIndex = 0;
  let closed = false;
  const openedAt = performance.now();
  const cardContainers = [];

  const updateHighlight = () => {
    cardContainers.forEach((item, idx) => {
      const sel = idx === selectedIndex;
      item.container.setScale(sel ? 1.05 : 0.97);
      item.glowRing.setVisible(sel);
    });
  };

  const confirmChoice = (idx) => {
    if (closed) return;
    closed = true;
    window.removeEventListener('keydown', onKeyDown);
    if (pollTimer) pollTimer.remove(false);
    sfx.init();
    sfx.switchOn();
    group.destroy();
    startAerialFlightWithDuo(scene, choices[idx]);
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
      `Arme : ${ch.weapon}\n${ch.stat1}\n${ch.stat2}`,
      {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#ffffff',
        align: 'center',
        lineSpacing: 4
      }
    ).setOrigin(0.5);

    card.on('pointerover', () => {
      if (selectedIndex !== idx) {
        selectedIndex = idx;
        sfx.blip();
        updateHighlight();
      }
    });
    card.on('pointerup', () => confirmChoice(idx));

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
      if (performance.now() - openedAt < 250) return;
      e.preventDefault();
      confirmChoice(selectedIndex);
    }
  };
  window.addEventListener('keydown', onKeyDown);

  let prevLeft = false;
  let prevRight = false;
  let prevConfirm = true;
  const pollTimer = scene.time.addEvent({
    delay: 30,
    loop: true,
    callback: () => {
      if (closed || !scene.sys || !scene.sys.isActive()) {
        window.removeEventListener('keydown', onKeyDown);
        if (pollTimer) pollTimer.remove(false);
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
      if (confirmNow && !prevConfirm && performance.now() - openedAt > 250) {
        confirmChoice(selectedIndex);
      }
      prevLeft = leftNow;
      prevRight = rightNow;
      prevConfirm = confirmNow;
    }
  });
}

function startAerialFlightWithDuo(scene, choice) {
  const st = scene.levelState;
  st.selectedRider = choice;
  st.riderChosen = true;
  st.phase = 'cruise';

  // Applique les textures de dos correspondantes (ou tes futurs PNG si chargés)
  const mountKey = `mount_${choice.key}_back`;
  const riderKey = `rider_${choice.key}_back`;
  if (scene.textures.exists(mountKey)) st.mountSprite.setTexture(mountKey, 0);
  if (scene.textures.exists(riderKey)) st.riderSprite.setTexture(riderKey, 0);

  st.mountSprite.setScale(1.45);
  st.riderSprite.setScale(1.35);

  if (scene.heroNameText) scene.heroNameText.setText(`${choice.name} — Niv.4`);
  if (scene.heroPortrait && scene.textures.exists('portraits')) {
    scene.heroPortrait.setTexture('portraits', choice.frame);
    fitSpriteHeight(scene.heroPortrait, HUD_PORTRAIT_TARGET_H);
  }
  if (scene.setActionButtonVisible) {
    scene.setActionButtonVisible(true);
  }

  scene.objectiveText.setText(
    `Envol avec ${choice.name} ! Esquive les oiseaux et passe dans les anneaux dorés !`
  );
}

// =========================================================
// PILOTAGE EN VUE ARRIÈRE & ATTAQUES AÉRIENNES
// =========================================================
function updateRiderControls(scene, time, dt) {
  const st = scene.levelState;
  const moveSpeed = st.selectedRider ? st.selectedRider.speed : 320;

  let moveX = 0;
  let moveY = 0;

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

  // Lecture Manette PS5 (stick gauche + croix directionnelle + bouton tir)
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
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

      const firePressed =
        (pad.buttons[0] && pad.buttons[0].pressed) ||
        (pad.buttons[2] && pad.buttons[2].pressed) ||
        (pad.buttons[7] && pad.buttons[7].pressed);
      if (firePressed && (st.phase === 'cruise' || st.phase === 'harpie_fight')) {
        fireAerialAttack(scene);
      }
      break;
    }
  }

  moveX = Phaser.Math.Clamp(moveX, -1, 1);
  moveY = Phaser.Math.Clamp(moveY, -1, 1);

  st.riderX = Phaser.Math.Clamp(st.riderX + moveX * moveSpeed * dt, 90, scene.worldWidth - 90);
  st.riderY = Phaser.Math.Clamp(st.riderY + moveY * (moveSpeed * 0.85) * dt, 185, 405);

  // Battement d'ailes + léger tangage visuel
  st.wingTimer += dt * (moveY < 0 ? 11 : 7.5);
  const frame = Math.floor(st.wingTimer) % 2;
  if (frame !== st.wingFrame) {
    st.wingFrame = frame;
    if (st.mountSprite && st.mountSprite.active) {
      st.mountSprite.setFrame(frame);
    }
  }

  const bobY = Math.sin(st.wingTimer * Math.PI) * 3;
  const bankAngle = moveX * 14;

  st.mountSprite.setPosition(st.riderX, st.riderY + bobY);
  st.mountSprite.setAngle(bankAngle);

  st.riderSprite.setPosition(st.riderX + moveX * 3, st.riderY - 16 + bobY);
  st.riderSprite.setAngle(bankAngle * 0.85);

  // Ombre projetée sur la canopée du Bois Brisé en bas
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
  const bolt = scene.add.sprite(st.riderX, st.riderY - 12, 'sky_player_bolt').setDepth(14);
  st.bolts.push({
    sprite: bolt,
    x: st.riderX,
    y: st.riderY - 12,
    z: 0.95 // part du premier plan (0.95) vers l'horizon (0.15)
  });
}

// =========================================================
// PROJECTION EN PERSPECTIVE (NUAGES, ANNEAUX, OISEAUX, HARPIE)
// =========================================================
function projectToScreen(scene, normX, normY, z) {
  // z = 0.05 (très loin à l'horizon) -> z = 1.0 (au niveau du joueur)
  const w = scene.worldWidth;
  const horizonY = 178;
  const persp = Math.pow(Math.max(0.04, z), 1.35);
  const screenX = w / 2 + normX * (w * 0.44) * persp;
  const screenY = horizonY + (normY + 0.45) * 235 * persp;
  const scale = 0.16 + persp * 1.25;
  return { x: screenX, y: screenY, scale };
}

function updateCloudsPerspective(scene, dt, speedFactor) {
  const st = scene.levelState;
  st.clouds.forEach((cl) => {
    cl.z += dt * 0.42 * speedFactor;
    if (cl.z > 1.08) {
      cl.z = 0.05;
      cl.lane = Phaser.Math.FloatBetween(-1.45, 1.45);
      cl.alt = Phaser.Math.FloatBetween(-0.65, 0.45);
    }
    if (!cl.sprite) {
      cl.sprite = scene.add.ellipse(0, 0, 96, 26, 0xffffff, 0.55).setDepth(-8);
    }
    const p = projectToScreen(scene, cl.lane, cl.alt, cl.z);
    cl.sprite.setPosition(p.x, p.y);
    cl.sprite.setScale(p.scale * cl.scale);
    cl.sprite.setAlpha(Math.min(0.75, cl.z * 0.9));
  });
}

function spawnWindRing(scene) {
  const st = scene.levelState;
  const ringGfx = scene.add.graphics().setDepth(9);
  ringGfx.lineStyle(4, 0xffbe0b, 0.95);
  ringGfx.strokeCircle(0, 0, 28);
  ringGfx.lineStyle(2, 0x72efdd, 0.9);
  ringGfx.strokeCircle(0, 0, 22);

  st.rings.push({
    gfx: ringGfx,
    normX: Phaser.Math.FloatBetween(-0.72, 0.72),
    normY: Phaser.Math.FloatBetween(-0.22, 0.32),
    z: 0.08
  });
}

function updateRingsPerspective(scene, time, dt, speedFactor) {
  const st = scene.levelState;
  for (let i = st.rings.length - 1; i >= 0; i--) {
    const r = st.rings[i];
    r.z += dt * 0.52 * speedFactor;
    const p = projectToScreen(scene, r.normX, r.normY, r.z);
    r.gfx.setPosition(p.x, p.y);
    r.gfx.setScale(p.scale);

    // Passage dans l'anneau doré au niveau du joueur
    if (r.z >= 0.88 && r.z <= 1.02) {
      const dist = Math.hypot(p.x - st.riderX, p.y - st.riderY);
      if (dist <= 52) {
        sfx.switchOn();
        st.boostUntil = time + 1600;
        st.progress = Math.min(72, st.progress + 3.5);
        scene.objectiveText.setText("Courant ascendant ! Vitesse accrue vers la Tour Nuage !");
        r.gfx.destroy();
        st.rings.splice(i, 1);
        continue;
      }
    }

    if (r.z > 1.08) {
      r.gfx.destroy();
      st.rings.splice(i, 1);
    }
  }
}

function spawnSkyObstacleWave(scene) {
  const st = scene.levelState;
  const count = st.progress > 40 ? 2 : 1;
  for (let c = 0; c < count; c++) {
    const sprite = scene.add.sprite(0, 0, 'sky_bird_enemy').setDepth(10);
    st.obstacles.push({
      sprite,
      normX: Phaser.Math.FloatBetween(-0.82, 0.82),
      normY: Phaser.Math.FloatBetween(-0.26, 0.36),
      z: 0.07 - c * 0.05,
      wobble: Phaser.Math.FloatBetween(0, Math.PI * 2)
    });
  }
}

function updateObstaclesPerspective(scene, time, dt, speedFactor) {
  const st = scene.levelState;
  for (let i = st.obstacles.length - 1; i >= 0; i--) {
    const ob = st.obstacles[i];
    ob.z += dt * 0.58 * speedFactor;
    ob.wobble += dt * 6;
    const p = projectToScreen(scene, ob.normX + Math.sin(ob.wobble) * 0.05, ob.normY, ob.z);
    ob.sprite.setPosition(p.x, p.y);
    ob.sprite.setScale(p.scale * 1.15);

    // Collision au plan du joueur
    if (ob.z >= 0.90 && ob.z <= 1.02 && time >= scene.invulnerableUntil) {
      const dist = Math.hypot(p.x - st.riderX, p.y - st.riderY);
      if (dist <= 38) {
        ob.sprite.destroy();
        st.obstacles.splice(i, 1);
        damageAerialRider(scene, "Collision avec un rapace sauvage !");
        continue;
      }
    }

    if (ob.z > 1.08) {
      ob.sprite.destroy();
      st.obstacles.splice(i, 1);
    }
  }
}

function damageAerialRider(scene, reasonText) {
  const st = scene.levelState;
  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.shake(180, 0.01);
  }
  st.mountSprite.setTint(0xff2a55);
  st.riderSprite.setTint(0xff2a55);
  scene.time.delayedCall(220, () => {
    if (st.mountSprite && st.mountSprite.active) st.mountSprite.clearTint();
    if (st.riderSprite && st.riderSprite.active) st.riderSprite.clearTint();
  });

  // Perd un cœur sans réinitialiser tout le vol
  sfx.hurt();
  scene.invulnerableUntil = scene.time.now + 1300;
  scene.lives = Math.max(0, scene.lives - 1);
  scene.updateHeartsUI();
  scene.objectiveText.setText(reasonText);

  if (scene.lives <= 0) {
    stopLevel4SkyMusic();
    scene.triggerGameOver(reasonText);
  }
}

// =========================================================
// PHASE 2 : EMBUSCADE DE LA HARPIE (POINT FAIBLE DANS LE DOS)
// =========================================================
function triggerHarpieAmbush(scene) {
  const st = scene.levelState;
  if (st.phase !== 'cruise') return;
  st.phase = 'harpie_intro';

  // Nettoie les oiseaux restants
  st.obstacles.forEach((o) => o.sprite.destroy());
  st.obstacles = [];

  // Bascule la musique sur le thème de poursuite aérienne
  startLevel4SkyMusic('harpie');

  scene.startDialogue(
    [
      {
        speaker: 'AZZURIA (PAR LE COLLIER)',
        portraitFrame: 2,
        color: '#ff9ebb',
        text: "Attention Galathéa ! Une Harpie féroce fond sur nous ! Elles sont redoutables de face, mais leur point faible se situe dans leur dos !"
      },
      {
        speaker: 'TIMIO',
        portraitFrame: 0,
        color: '#72efdd',
        text: "Esquive ses ondes de choc et dès qu'elle vire de bord en exposant son dos, tire ! On la repousse avant d'atteindre la Tour Nuage !"
      }
    ],
    () => {
      st.phase = 'harpie_fight';
      st.harpieHp = 6;
      st.harpieMaxHp = 6;
      st.harpieX = 0;
      st.harpieY = -0.1;
      st.harpieZ = 0.42;
      st.harpieState = 'circling';
      st.harpieStateTimer = 0;
      st.harpieBackExposed = false;

      st.harpie = scene.add.sprite(scene.worldWidth / 2, 220, 'harpie_front').setDepth(11);
      st.harpieHintText = makeSharpText(scene, scene.worldWidth / 2, 74, 'DE FACE : PROTÉGÉE — ATTENDS QU\'ELLE TOURNE LE DOS !', {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#ff9ebb',
        stroke: '#12081c',
        strokeThickness: 3
      }).setOrigin(0.5).setScrollFactor(0).setDepth(92);

      scene.objectiveText.setText("Duel aérien : esquive ses ondes et vise son dos dès qu'elle vire !");
    }
  );
}

function updateHarpieEncounter(scene, time, dt) {
  const st = scene.levelState;
  if (!st.harpie || !st.harpie.active) return;

  st.harpieStateTimer += dt;

  // Cycle d'attaque :
  // 0.0 -> 2.6s : vol de face (tire une onde sonore)
  // 2.6 -> 4.8s : virage serré en exposant son dos (vulnérable aux tirs !)
  const cycle = st.harpieStateTimer % 4.8;
  const wasExposed = st.harpieBackExposed;
  st.harpieBackExposed = cycle >= 2.6;

  if (st.harpieBackExposed !== wasExposed) {
    st.harpie.setTexture(st.harpieBackExposed ? 'harpie_back' : 'harpie_front');
    if (st.harpieHintText) {
      st.harpieHintText
        .setText(st.harpieBackExposed ? '★ DOS EXPOSÉ — TIRE MAINTENANT ! ★' : 'DE FACE : PROTÉGÉE — ESQUIVE SES ONDES !')
        .setColor(st.harpieBackExposed ? '#ffe66d' : '#ff9ebb');
    }
    if (!st.harpieBackExposed) {
      // Tire une onde d'énergie quand elle repasse de face
      spawnHarpieWave(scene);
    }
  }

  // Déplacement latéral sinusoïdal devant le joueur
  st.harpieX = Math.sin(st.harpieStateTimer * 1.45) * 0.62;
  st.harpieY = -0.14 + Math.cos(st.harpieStateTimer * 2.1) * 0.14;
  st.harpieZ = st.harpieBackExposed ? 0.52 : 0.44;

  const p = projectToScreen(scene, st.harpieX, st.harpieY, st.harpieZ);
  st.harpie.setPosition(p.x, p.y);
  st.harpie.setScale(p.scale * 1.45);

  if (time < st.harpieHitFlashUntil) {
    st.harpie.setTint(0xffe66d);
  } else {
    st.harpie.clearTint();
  }
}

function spawnHarpieWave(scene) {
  const st = scene.levelState;
  sfx.playTone(210, 120, 0.16, 'sawtooth', 0.05);
  const spr = scene.add.sprite(0, 0, 'harpie_wave').setDepth(11);
  st.harpieShots.push({
    sprite: spr,
    normX: st.harpieX,
    normY: st.harpieY + 0.05,
    z: st.harpieZ
  });
}

function updateHarpieProjectiles(scene, time, dt) {
  const st = scene.levelState;
  for (let i = st.harpieShots.length - 1; i >= 0; i--) {
    const shot = st.harpieShots[i];
    shot.z += dt * 0.64;
    const p = projectToScreen(scene, shot.normX, shot.normY, shot.z);
    shot.sprite.setPosition(p.x, p.y);
    shot.sprite.setScale(p.scale * 1.2);
    shot.sprite.angle += 10;

    if (shot.z >= 0.90 && shot.z <= 1.02 && time >= scene.invulnerableUntil) {
      const dist = Math.hypot(p.x - st.riderX, p.y - st.riderY);
      if (dist <= 38) {
        shot.sprite.destroy();
        st.harpieShots.splice(i, 1);
        damageAerialRider(scene, "Touché par le cri d'énergie de la Harpie !");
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
    b.z -= dt * 1.35; // s'éloigne vers l'horizon
    const persp = Math.pow(Math.max(0.1, b.z), 1.2);
    const targetX = Phaser.Math.Linear(scene.worldWidth / 2, b.x, persp);
    const targetY = Phaser.Math.Linear(195, b.y, persp);

    b.sprite.setPosition(targetX, targetY);
    b.sprite.setScale(0.35 + persp * 0.85);

    // Impact sur les oiseaux sauvages ou sur la Harpie
    let consumed = false;

    for (let j = st.obstacles.length - 1; j >= 0; j--) {
      const ob = st.obstacles[j];
      if (Math.abs(ob.z - b.z) < 0.10) {
        const dist = Math.hypot(ob.sprite.x - targetX, ob.sprite.y - targetY);
        if (dist <= 34) {
          sfx.blip();
          ob.sprite.destroy();
          st.obstacles.splice(j, 1);
          consumed = true;
          break;
        }
      }
    }

    if (!consumed && st.phase === 'harpie_fight' && st.harpie && st.harpie.active) {
      if (Math.abs(st.harpieZ - b.z) < 0.12) {
        const dist = Math.hypot(st.harpie.x - targetX, st.harpie.y - targetY);
        if (dist <= 48) {
          consumed = true;
          if (st.harpieBackExposed) {
            st.harpieHp = Math.max(0, st.harpieHp - 1);
            st.harpieHitFlashUntil = time + 180;
            sfx.switchOn();

            if (st.harpieHp <= 0) {
              completeLevel4AerialVictory(scene);
            }
          } else {
            // Tir dévié tant qu'elle est de face
            sfx.locked();
          }
        }
      }
    }

    if (consumed || b.z <= 0.14) {
      b.sprite.destroy();
      st.bolts.splice(i, 1);
    }
  }
}

function completeLevel4AerialVictory(scene) {
  const st = scene.levelState;
  if (st.phase === 'victory') return;
  st.phase = 'victory';
  st.progress = 100;

  if (st.harpie) {
    scene.tweens.add({
      targets: st.harpie,
      alpha: 0,
      scale: 0.2,
      angle: 360,
      duration: 550,
      onComplete: () => {
        if (st.harpie) st.harpie.destroy();
      }
    });
  }
  if (st.harpieHintText) st.harpieHintText.destroy();
  st.harpieShots.forEach((s) => s.sprite.destroy());
  st.harpieShots = [];

  stopLevel4SkyMusic();
  sfx.victory();
  scene.time.delayedCall(750, () => {
    if (scene.sys && scene.sys.isActive()) {
      scene.scene.start('VictoryScene', { levelId: 'level4' });
    }
  });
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

  // Thème 1 : Envol aérien lumineux (Mi majeur / Do# mineur) — ample et mélodieux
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

  // Thème 2 : Poursuite aérienne contre la Harpie (plus vif et tendu)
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
