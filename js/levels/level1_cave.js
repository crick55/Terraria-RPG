// =========================================================
// NIVEAU 1 : LA GROTTE (CHAPITRE 1)
// =========================================================
registerLevel({
  id: 'level1',
  order: 1,
  menuLabel: 'Niveau 1 : La grotte',
  unlocked: true,
  victoryBgKey: 'fond_grotte',
  worldWidth: 12400,
  worldHeight: 480,
  floorY: FLOOR_Y,
  spawn: { x: 80, y: FLOOR_Y - 60 },
  checkpoint: { x: 80, y: FLOOR_Y - 60 },
  initialHero: 'timio',
  initialPortrait: 0,
  hudTitle: 'TIMIO',
  initialObjective: 'Traverse la grotte et retrouve tes amis',
  showActionOnStart: false,
  hasDarkness: (scene) => scene.currentAct === 1,
  waterZones: [
    { x: 864, y: FLOOR_Y - 4, width: 576, height: 108 },
    { x: 2240, y: FLOOR_Y - 4, width: 544, height: 108 },
    { x: 4320, y: FLOOR_Y - 4, width: 640, height: 108 },
    { x: 9600, y: FLOOR_Y - 4, width: 640, height: 108 }
  ],
  intro: {
    header: 'NIVEAU 1 : LA GROTTE',
    text: "Pour l'anniversaire de Timio, ses deux meilleures amies aménagent la cabane en bois de Timio, au fond de son jardin, avec des objets qu'elles ont dénichés spécialement pour lui. Il y trouve une carte en bois aux drôles de runes, la lit sans effet. Le trio s'endort dans la cabane... Mais celle-ci s'effondre dans la nuit et nos amis se réveillent bien loin de là.",
    enterLabel: '▶ ENTRER DANS LA GROTTE'
  },
  victory: {
    title: 'NIVEAU 1 : LA GROTTE TERMINÉ !',
    text: "Éblouis par la lumière du jour, Timio, Galathea et Célès découvrent les paysages enchanteurs de Terraria... Non loin, un vieil homme, Octavius, les attendait, juché sur Esibela, sa coccinelle géante !\n\nMais le rugissement de Brutus résonne déjà derrière eux, il faut partir vite...",
    replayLabel: '↺ REJOUER NIVEAU 1'
  },

  preload(scene) {
    if (!scene.cache.audio.exists('bgm_lagrotte')) {
      scene.load.audio('bgm_lagrotte', './images/jeu/lagrotte.mp3');
    }
  },

  buildLevel(scene) {
    // Supprime uniquement la collision avec le plafond du monde pour ne jamais couper les grands sauts
    if (scene.physics && scene.physics.world && scene.physics.world.checkCollision) {
      scene.physics.world.checkCollision.up = false;
    }

    scene.events.once('shutdown', () => stopLevel1CaveMusic());
    scene.events.once('destroy', () => stopLevel1CaveMusic());

    // 1. Texture escarpin rouge à talon aiguille pour Galathea
    const heelCanvas = document.createElement('canvas');
    heelCanvas.width = 24;
    heelCanvas.height = 18;
    const hctx = heelCanvas.getContext('2d');
    hctx.imageSmoothingEnabled = false;
    hctx.fillStyle = '#140812';
    hctx.fillRect(2, 2, 4, 15);
    hctx.fillRect(5, 7, 16, 7);
    hctx.fillStyle = '#d90429';
    hctx.fillRect(3, 3, 2, 13);
    hctx.fillStyle = '#adb5bd';
    hctx.fillRect(3, 14, 2, 2);
    hctx.fillStyle = '#ef233c';
    hctx.beginPath();
    hctx.moveTo(4, 3);
    hctx.lineTo(10, 9);
    hctx.lineTo(22, 10);
    hctx.lineTo(22, 13);
    hctx.lineTo(11, 13);
    hctx.lineTo(5, 7);
    hctx.closePath();
    hctx.fill();
    hctx.fillStyle = '#ffccd5';
    hctx.fillRect(7, 8, 6, 1);
    hctx.fillStyle = '#ffe5d9';
    hctx.fillRect(10, 9, 8, 1);

    if (scene.textures.exists('shoe')) scene.textures.remove('shoe');
    scene.textures.addCanvas('shoe', heelCanvas);
    scene.textures.get('shoe').setFilter(Phaser.Textures.FilterMode.NEAREST);

    // 2. Textures procédurales : pics cristallins, pont-levis et grande porte runique encastrée
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Pics cristallins violets/rouges mortels
    g.clear();
    for (let i = 0; i < 4; i++) {
      const bx = i * 8;
      g.fillStyle(0x160926);
      g.fillTriangle(bx, 22, bx + 4, 1, bx + 8, 22);
      g.fillStyle(0x9d4edd);
      g.fillTriangle(bx + 1, 22, bx + 4, 3, bx + 7, 22);
      g.fillStyle(0xff4d6d);
      g.fillTriangle(bx + 3, 22, bx + 4, 4, bx + 6, 22);
    }
    g.generateTexture('crystal_spikes', 32, 22);

    // Segment de pont-levis en bois renforcé de fer
    g.clear();
    g.fillStyle(0x1b120c);
    g.fillRect(0, 0, 32, 16);
    g.fillStyle(0x7f4f24);
    g.fillRect(1, 2, 30, 12);
    g.fillStyle(0xb07d48);
    g.fillRect(2, 2, 28, 3);
    g.fillStyle(0x495057);
    g.fillRect(0, 1, 32, 2);
    g.fillRect(0, 13, 32, 2);
    g.fillStyle(0xced4da);
    g.fillRect(5, 6, 3, 3);
    g.fillRect(24, 6, 3, 3);
    g.generateTexture('bridge_plank', 32, 16);

    // Porte fermée encastrée à ras du mur droit (bord droit plat contre la paroi)
    const makeSanctuaryDoor = (key, isOpen) => {
      const dw = 64;
      const dh = 128;
      const c = document.createElement('canvas');
      c.width = dw;
      c.height = dh;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = false;

      // Pilier de pierre gauche sculpté + linteau supérieur collé à droite (x = dw)
      ctx.fillStyle = '#1b152b';
      ctx.fillRect(4, 18, dw - 4, dh - 18);
      ctx.beginPath();
      ctx.arc(dw, 26, dw - 6, Math.PI, Math.PI * 1.5);
      ctx.lineTo(dw, dh);
      ctx.lineTo(6, dh);
      ctx.closePath();
      ctx.fill();

      // Bordure en pierre runique
      ctx.fillStyle = '#483a6e';
      ctx.fillRect(6, 24, 10, dh - 24);
      ctx.fillRect(6, 16, dw - 6, 10);
      ctx.fillStyle = '#7b5cbf';
      ctx.fillRect(8, 26, 3, dh - 28);
      ctx.fillRect(10, 18, dw - 12, 3);

      // Intérieur de la porte (battants scellés ou portail lumineux ouvert)
      const innerX = 16;
      const innerY = 26;
      const innerW = dw - 16;
      const innerH = dh - 26;

      if (!isOpen) {
        const grad = ctx.createLinearGradient(innerX, innerY, dw, dh);
        grad.addColorStop(0, '#2a2042');
        grad.addColorStop(1, '#140f24');
        ctx.fillStyle = grad;
        ctx.fillRect(innerX, innerY, innerW, innerH);

        // Ferronneries horizontales & clous
        ctx.fillStyle = '#5c4b8a';
        ctx.fillRect(innerX, 44, innerW, 5);
        ctx.fillRect(innerX, 78, innerW, 5);
        ctx.fillRect(innerX, 110, innerW, 5);

        // Serrure runique au centre
        ctx.fillStyle = '#ff595e';
        ctx.beginPath();
        ctx.arc(innerX + innerW * 0.45, 64, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(innerX + innerW * 0.45 - 1, 61, 2, 7);
      } else {
        const grad = ctx.createLinearGradient(innerX, innerY, dw, innerY);
        grad.addColorStop(0, '#00bbf9');
        grad.addColorStop(0.55, '#72efdd');
        grad.addColorStop(1, '#ffffff');
        ctx.fillStyle = grad;
        ctx.fillRect(innerX, innerY, innerW, innerH);

        // Étincelles magiques dans l'embrasure ouverte
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fillRect(innerX + 10, 42, 4, 4);
        ctx.fillRect(innerX + 24, 68, 5, 5);
        ctx.fillRect(innerX + 14, 96, 4, 4);
      }

      if (scene.textures.exists(key)) scene.textures.remove(key);
      scene.textures.addCanvas(key, c);
      scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
    };

    makeSanctuaryDoor('cave_door_closed', false);
    makeSanctuaryDoor('cave_door_open', true);
    g.destroy();

    const floorCenter = scene.floorY + 16;

    const addFloor = (startX, width) => {
      for (let x = startX; x < startX + width; x += 32) {
        scene.platforms.create(x + 16, floorCenter, 'rock_top');
        scene.platforms.create(x + 16, floorCenter + 32, 'rock_deep');
        scene.platforms.create(x + 16, floorCenter + 64, 'rock_deep');
        scene.platforms.create(x + 16, floorCenter + 96, 'rock_deep');
      }
    };

    const addWaterBasin = (startX, width) => {
      for (let x = startX; x < startX + width; x += 32) {
        scene.platforms.create(x + 16, scene.floorY + 120, 'rock_deep');
      }
    };

    // Fosse avec pics cristallins mortels au fond
    scene.levelState.spikeZones = [];
    const addSpikePit = (startX, width) => {
      const spikeY = scene.floorY + 74;
      for (let x = startX; x < startX + width; x += 32) {
        scene.platforms.create(x + 16, scene.floorY + 96, 'rock_deep');
        scene.platforms.create(x + 16, scene.floorY + 128, 'rock_deep');
        scene.add.image(x + 16, spikeY, 'crystal_spikes').setDepth(7);
      }
      scene.levelState.spikeZones.push(
        new Phaser.Geom.Rectangle(startX + 4, spikeY - 12, width - 8, 36)
      );
    };

    // Plateformes traversables par dessous
    const addPlatform = (startX, count, y) => {
      for (let i = 0; i < count; i++) {
        scene.addOneWayPlatform(startX + i * 32 + 16, y, 'rock_top');
      }
    };

    // Plateformes rocheuses solides en hauteur (corniches)
    const addSolidLedge = (startX, count, y) => {
      for (let i = 0; i < count; i++) {
        scene.platforms.create(startX + i * 32 + 16, y, 'rock_top');
      }
    };

    // --- ACTE 1 : TIMIO DANS L'OBSCURITÉ (0 -> 3100) ---
    addFloor(0, 288);
    addPlatform(320, 3, scene.floorY - 64);
    addPlatform(448, 3, scene.floorY - 104);
    addFloor(576, 288);

    addWaterBasin(864, 576);
    addPlatform(992, 3, scene.floorY - 76);
    addPlatform(1216, 3, scene.floorY - 104);

    addFloor(1440, 800);
    addPlatform(1632, 4, scene.floorY - 76);
    addPlatform(1856, 3, scene.floorY - 108);

    addWaterBasin(2240, 544);
    addPlatform(2368, 3, scene.floorY - 72);
    addPlatform(2560, 3, scene.floorY - 104);

    addFloor(2784, 384);

    // --- ACTE 2 : CÉLÈS & LE FLASH FACE À BRUTUS (3168 -> 6144) ---
    addFloor(3168, 864);
    addPlatform(3392, 4, scene.floorY - 96);
    addPlatform(3648, 3, scene.floorY - 118);
    addPlatform(3872, 4, scene.floorY - 68);

    addFloor(4032, 288);
    addWaterBasin(4320, 640);
    addPlatform(4448, 3, scene.floorY - 76);
    addPlatform(4672, 3, scene.floorY - 104);

    addFloor(4960, 1184);
    addPlatform(5184, 4, scene.floorY - 88);
    addPlatform(5440, 3, scene.floorY - 114);
    addPlatform(5696, 4, scene.floorY - 78);

    // --- ACTE 3 : GALATHEA — PARCOURS AÉRIEN, PICS & PONTS-LEVIS (6144 -> 12400) ---
    // 1) Sol d'accueil + rencontre avec Galathea et premier face-à-face avec Brutus
    addFloor(6144, 1184);
    addPlatform(6432, 4, scene.floorY - 92);
    addPlatform(6720, 4, scene.floorY - 116);
    addPlatform(7008, 3, scene.floorY - 78);

    // 2) Premier ravin profond garni de pics cristallins + sauts de plateformes en hauteur
    addSpikePit(7328, 672); // 7328 -> 8000
    addPlatform(7392, 3, scene.floorY - 68);
    addPlatform(7568, 3, scene.floorY - 118);
    addPlatform(7760, 3, scene.floorY - 156);
    addPlatform(7920, 2, scene.floorY - 88);

    // 3) Terre-plein + Ascension vers le LEVIER DU PONT N°1
    addFloor(8000, 672); // 8000 -> 8672
    addPlatform(8128, 3, scene.floorY - 76);
    addPlatform(8288, 3, scene.floorY - 134);
    addSolidLedge(8448, 5, scene.floorY - 176); // Corniche haute (8448 -> 8608)

    // Premier gouffre à franchir grâce au Pont-Levis n°1 (8672 -> 8928 = 256 px = 8 dalles)
    addSpikePit(8672, 256);

    // Création du Pont-Levis n°1 (relevé verticalement au départ, s'abaisse quand on actionne le levier)
    scene.levelState.bridge1Lowered = false;
    scene.levelState.bridge1Planks = [];
    const bridge1StartX = 8672;
    const bridge1Y = scene.floorY + 8;
    for (let i = 0; i < 8; i++) {
      const targetX = bridge1StartX + i * 32 + 16;
      const plank = scene.platforms.create(bridge1StartX + 8, bridge1Y - 16 - i * 18, 'bridge_plank');
      plank.setDepth(9);
      plank.targetX = targetX;
      plank.targetY = bridge1Y;
      plank.refreshBody();
      scene.levelState.bridge1Planks.push(plank);
    }

    // Levier n°1 sur la corniche haute (x = 8544)
    const lev1X = 8544;
    const lev1Y = scene.floorY - 190;
    scene.levelState.bridge1Switch = scene.add.image(lev1X, lev1Y, 'switch_off').setDepth(10);
    scene.levelState.bridge1Badge = makeHDPanel(scene, lev1X, lev1Y - 28, 92, 22, {
      topColor: '#25194a', bottomColor: '#110a26', borderColor: '#ffbe0b', borderWidth: 1.8, radius: 7, alpha: 0.96, innerGlow: false
    }).setDepth(11);
    scene.levelState.bridge1Prompt = makeSharpText(
      scene, lev1X, lev1Y - 28, scene.isMobile ? 'ACTION' : 'E / □',
      { fontSize: '11.5px', fontStyle: 'bold', color: '#ffd166' }
    ).setOrigin(0.5).setDepth(12);

    scene.interactables.push({
      x: lev1X,
      y: lev1Y,
      onInteract: () => {
        if (scene.levelState.bridge1Lowered) return;
        scene.levelState.bridge1Lowered = true;
        sfx.switchOn();
        scene.cameras.main.shake(220, 0.008);
        scene.levelState.bridge1Switch.setTexture('switch_on');
        scene.levelState.bridge1Prompt.setText('✓ PONT 1').setColor('#72efdd');

        scene.levelState.bridge1Planks.forEach((plank, idx) => {
          scene.tweens.add({
            targets: plank,
            x: plank.targetX,
            y: plank.targetY,
            duration: 380 + idx * 45,
            ease: 'Bounce.easeOut',
            onUpdate: () => plank.refreshBody(),
            onComplete: () => plank.refreshBody()
          });
        });

        scene.objectiveText.setText('Le premier pont est abaissé ! Traverse le gouffre !');
      }
    });

    // 4) Plateforme intermédiaire après le Pont 1 + Grand lac souterrain avec parcours aérien
    addFloor(8928, 672); // 8928 -> 9600
    addPlatform(9088, 3, scene.floorY - 82);
    addPlatform(9280, 4, scene.floorY - 126);

    // Bassin d'eau (9600 -> 10240) surplombé de plateformes hautes et d'un second levier
    addWaterBasin(9600, 640);
    addPlatform(9664, 3, scene.floorY - 72);
    addPlatform(9856, 3, scene.floorY - 128);
    addPlatform(10048, 3, scene.floorY - 168);

    // 5) Saut de précision vers la corniche du LEVIER DU PONT N°2 + Second ravin avec pics
    addFloor(10240, 480); // 10240 -> 10720
    addPlatform(10352, 1, scene.floorY - 178);  // Mini-plateforme tout en haut (1 bloc : saut de précision !)
    addSolidLedge(10464, 5, scene.floorY - 156); // Grande corniche du levier (10464 -> 10624)

    // Gouffre avec pics (10720 -> 10976 = 256 px = 8 dalles)
    addSpikePit(10720, 256);

    scene.levelState.bridge2Lowered = false;
    scene.levelState.bridge2Planks = [];
    const bridge2StartX = 10720;
    const bridge2Y = scene.floorY + 8;
    for (let i = 0; i < 8; i++) {
      const targetX = bridge2StartX + i * 32 + 16;
      const plank = scene.platforms.create(bridge2StartX + 8, bridge2Y - 16 - i * 18, 'bridge_plank');
      plank.setDepth(9);
      plank.targetX = targetX;
      plank.targetY = bridge2Y;
      plank.refreshBody();
      scene.levelState.bridge2Planks.push(plank);
    }

    const lev2X = 10560;
    const lev2Y = scene.floorY - 170;
    scene.levelState.bridge2Switch = scene.add.image(lev2X, lev2Y, 'switch_off').setDepth(10);
    scene.levelState.bridge2Badge = makeHDPanel(scene, lev2X, lev2Y - 28, 92, 22, {
      topColor: '#25194a', bottomColor: '#110a26', borderColor: '#ffbe0b', borderWidth: 1.8, radius: 7, alpha: 0.96, innerGlow: false
    }).setDepth(11);
    scene.levelState.bridge2Prompt = makeSharpText(
      scene, lev2X, lev2Y - 28, scene.isMobile ? 'ACTION' : 'E / □',
      { fontSize: '11.5px', fontStyle: 'bold', color: '#ffd166' }
    ).setOrigin(0.5).setDepth(12);

    scene.interactables.push({
      x: lev2X,
      y: lev2Y,
      onInteract: () => {
        if (scene.levelState.bridge2Lowered) return;
        scene.levelState.bridge2Lowered = true;
        sfx.switchOn();
        scene.cameras.main.shake(220, 0.008);
        scene.levelState.bridge2Switch.setTexture('switch_on');
        scene.levelState.bridge2Prompt.setText('✓ PONT 2').setColor('#72efdd');

        scene.levelState.bridge2Planks.forEach((plank, idx) => {
          scene.tweens.add({
            targets: plank,
            x: plank.targetX,
            y: plank.targetY,
            duration: 380 + idx * 45,
            ease: 'Bounce.easeOut',
            onUpdate: () => plank.refreshBody(),
            onComplete: () => plank.refreshBody()
          });
        });

        scene.objectiveText.setText('Le second pont est abaissé ! En route vers la sortie !');
      }
    });

    // 6) Dernière galerie + Échelle calibrée + Porte collée à ras du mur final (10976 -> 12400)
    addFloor(10976, 1424);
    addPlatform(11168, 4, scene.floorY - 84);
    addPlatform(11424, 3, scene.floorY - 116);

    const wallStartX = 11712;
    const wallWidth = 128; // 11712 -> 11840
    const wallTopY = scene.floorY - 128;

    for (let x = wallStartX; x < wallStartX + wallWidth; x += 32) {
      scene.platforms.create(x + 16, wallTopY + 16, 'rock_top');
      for (let y = wallTopY + 32; y < scene.floorY; y += 32) {
        scene.add.image(x + 16, y + 16, 'rock_deep').setDepth(5);
      }
    }

    // Échelle parfaitement calée entre wallTopY et scene.floorY
    const ladderX = wallStartX - 16; // 11696
    const lanternBottom = scene.add.circle(ladderX - 24, scene.floorY - 16, 10, 0x72efdd, 0.25).setDepth(7);
    const lanternTop = scene.add.circle(wallStartX + 16, wallTopY - 16, 12, 0xffd166, 0.28).setDepth(7);
    scene.tweens.add({
      targets: [lanternBottom, lanternTop],
      alpha: 0.55,
      scale: 1.2,
      duration: 950,
      yoyo: true,
      repeat: -1
    });

    scene.ladderCenterX = ladderX;
    scene.ladderTopY = wallTopY - 14;
    scene.ladderTopExit = { x: wallStartX + 36, y: wallTopY - 34 };
    scene.ladderZone = new Phaser.Geom.Rectangle(ladderX - 24, wallTopY - 46, 48, 174);

    for (let y = wallTopY; y < scene.floorY; y += 32) {
      scene.add.image(ladderX, y + 16, 'ladder_step').setDepth(9);
    }

    const switchX = wallStartX + 76; // 11788
    const switchY = wallTopY - 14;
    scene.levelState.doorSwitch = scene.add.image(switchX, switchY, 'switch_off').setDepth(10);

    scene.levelState.switchBadge = makeHDPanel(scene, switchX, switchY - 30, 88, 24, {
      topColor: '#25194a',
      bottomColor: '#110a26',
      borderColor: '#ffbe0b',
      borderWidth: 1.8,
      radius: 8,
      alpha: 0.96,
      innerGlow: false
    }).setDepth(11);

    scene.levelState.switchPrompt = makeSharpText(
      scene, switchX, switchY - 30, scene.isMobile ? 'ACTION' : 'E / □',
      { fontSize: '12px', fontStyle: 'bold', color: '#ffd166' }
    ).setOrigin(0.5).setDepth(12);
    scene.levelState.doorOpen = false;

    scene.interactables.push({
      x: switchX,
      y: switchY,
      onInteract: () => {
        if (scene.levelState.doorOpen) return;
        sfx.switchOn();
        scene.levelState.doorOpen = true;
        scene.levelState.doorSwitch.setTexture('switch_on');
        scene.levelState.switchBadge.destroy();
        scene.levelState.switchBadge = makeHDPanel(scene, switchX, switchY - 30, 94, 24, {
          topColor: '#13384a',
          bottomColor: '#091d26',
          borderColor: '#72efdd',
          borderWidth: 1.8,
          radius: 8,
          alpha: 0.96,
          innerGlow: false
        }).setDepth(11);
        scene.levelState.switchPrompt.setText('✓ OUVERT').setColor('#72efdd');
        scene.levelState.secretDoor.setTexture('cave_door_open');
        scene.levelState.doorGlow.setVisible(true);
        scene.tweens.add({
          targets: scene.levelState.doorGlow, scale: 1.15, alpha: 0.24,
          duration: 900, yoyo: true, repeat: -1
        });
        scene.objectiveText.setText("La porte du sanctuaire est ouverte ! File vers la sortie !");
      }
    });

    // Mur final et grande porte runique collée exactement à ras de la paroi (endWallX = 12208)
    const endWallX = 12208;
    const doorX = endWallX - 32;
    const doorY = scene.floorY - 64;
    scene.levelState.secretDoor = scene.add.image(doorX, doorY, 'cave_door_closed').setDepth(8);
    scene.levelState.doorGlow = scene.add.circle(doorX, doorY, 54, 0x72efdd, 0.16).setDepth(7).setVisible(false);

    for (let x = endWallX; x < scene.worldWidth; x += 32) {
      scene.add.image(x + 16, 16, 'rock_top').setDepth(6);
      for (let y = 32; y < scene.floorY; y += 32) {
        scene.add.image(x + 16, y + 16, 'rock_deep').setDepth(6);
      }
    }

    // Lucioles de l'acte 2 & 3
    scene.levelState.act2Fireflies = [];
    for (let i = 0; i < 72; i++) {
      const fx = Phaser.Math.Between(3000, 12100);
      const fy = Phaser.Math.Between(65, scene.floorY - 110);
      const bug = scene.add.image(fx, fy, 'firefly')
        .setDepth(6).setScale(Phaser.Math.FloatBetween(0.65, 1.0))
        .setAlpha(0).setVisible(false);

      const driftTween = scene.tweens.add({
        targets: bug,
        x: fx + Phaser.Math.Between(-24, 24),
        y: fy + Phaser.Math.Between(-16, 16),
        duration: Phaser.Math.Between(1600, 3200),
        yoyo: true, repeat: -1, paused: true
      });

      const blinkTween = scene.tweens.add({
        targets: bug,
        alpha: { from: 0.25, to: 0.95 },
        duration: Phaser.Math.Between(700, 1500),
        yoyo: true, repeat: -1, paused: true
      });

      scene.levelState.act2Fireflies.push({ bug, driftTween, blinkTween });
    }

    // Spores ambiants
    for (let i = 0; i < 110; i++) {
      const sp = scene.add.image(
        Phaser.Math.Between(0, scene.worldWidth),
        Phaser.Math.Between(35, scene.floorY - 30),
        'sparkle'
      ).setAlpha(Phaser.Math.FloatBetween(0.2, 0.7)).setScale(Phaser.Math.FloatBetween(0.5, 1.1));
      scene.tweens.add({
        targets: sp,
        y: sp.y - Phaser.Math.Between(20, 50),
        alpha: 0.1,
        duration: Phaser.Math.Between(1800, 3500),
        yoyo: true, repeat: -1
      });
    }
  },

  onAfterPlayerCreate(scene) {
    scene.levelState.followers = [];

    const npcGroundY = (key) =>
      scene.floorY + HERO_TARGET_H * 0.5 - HERO_TARGET_H * getSpriteFootRatio(scene, key, 0);

    scene.levelState.celesNPC = fitSpriteHeight(
      scene.physics.add.sprite(3060, npcGroundY('celes'), 'celes', 0).setImmovable(true).setDepth(10),
      HERO_TARGET_H
    );
    scene.levelState.celesNPC.body.allowGravity = false;

    scene.levelState.galatheaNPC = fitSpriteHeight(
      scene.physics.add.sprite(6060, npcGroundY('galathea'), 'galathea', 0).setImmovable(true).setDepth(10),
      HERO_TARGET_H
    );
    scene.levelState.galatheaNPC.body.allowGravity = false;

    scene.levelState.brutus = fitSpriteHeight(
      scene.physics.add.sprite(3560, scene.floorY - 50, 'brutus', 0).setDepth(11),
      BRUTUS_TARGET_H
    );
    scene.levelState.brutus.setCollideWorldBounds(true);
    scene.levelState.brutus.setVisible(false);
    scene.levelState.brutus.body.enable = false;
    scene.levelState.brutus.body.setSize(
      Math.max(16, scene.levelState.brutus.width * 0.45),
      Math.max(16, scene.levelState.brutus.height * 0.86)
    );
    scene.levelState.brutus.body.setOffset(
      scene.levelState.brutus.width * 0.27,
      scene.levelState.brutus.height * 0.10
    );
    scene.levelState.brutusState = 'idle';
    scene.levelState.brutusDir = -1;
    scene.levelState.brutusBlindTimer = 0;
    scene.levelState.brutusStunTimer = 0;
    scene.levelState.shoeHitCount = 0;

    scene.physics.add.collider(scene.levelState.brutus, scene.platforms);
    scene.physics.add.overlap(scene.shoes, scene.levelState.brutus, (brutus, shoe) => {
      shoe.destroy();
      if (scene.currentAct === 3) {
        scene.levelState.brutusState = 'stunned_temp';
        scene.levelState.brutusStunTimer = 3200;
        brutus.setVelocityX(0);
        brutus.anims.play('brutus_stun', true);
        
        const shoeBanters = [
          "En plein dans la tignasse ! Même mon après-shampoing ferait mieux que cette touffe !",
          "Et un talon aiguille dans les gencives ! Qui a besoin d'une épée quand on a de la haute couture ?",
          "Regarde-moi ça, il fait la planche ! Faut dire que la semelle avait du rebond !"
        ];
        const line = shoeBanters[scene.levelState.shoeHitCount % shoeBanters.length];
        scene.levelState.shoeHitCount += 1;
        scene.showBanterBanner('GALATHEA', 1, '#72efdd', line, 2600);

        scene.objectiveText.setText("Étourdi un instant ! File vers les hauteurs et les leviers !");
      }
    });

    scene.physics.add.overlap(scene.player, scene.levelState.brutus, () => {
      const actionKeyLabel = scene.isMobile ? 'Bouton ACTION' : 'Touche E / □';
      if (scene.levelState.brutusState === 'pursuit') {
        sfx.roar();
        scene.respawnAtCheckpoint(`Cet abominable homme des cavernes t'a rattrapée ! Utilise (${actionKeyLabel}) pour le stopper !`);
      }
    });
  },

  onStart(scene) {
    startLevel1CaveMusic(scene);
    const jumpHint = scene.isMobile ? 'SAUT' : 'ESPACE / ×';
    scene.startDialogue([
      { speaker: 'GALATHEA (au loin)', portraitFrame: 1, color: '#72efdd', text: "Mais où sommes-nous ?! La cabane s'est effondrée... Est-ce que tout le monde va bien ?" },
      { speaker: 'CÉLÈS', portraitFrame: 2, color: '#ff9ebb', text: "Je ne sais pas, il fait si sombre... Timio ? Tu es là ?" },
      { speaker: 'TIMIO', portraitFrame: 0, color: '#c4b0ff', text: `Pas de réseau... J'éclaire avec mon téléphone ! Je dois sauter (${jumpHint}) et nager pour retrouver Célès.` }
    ]);
  },

  onDialogueStart(scene) {
    const brutus = scene.levelState.brutus;
    if (brutus && brutus.visible) {
      brutus.setVelocityX(0);
      if (scene.levelState.brutusState === 'pursuit') {
        brutus.anims.play('brutus_idle', true);
      }
    }
  },

  onRespawn(scene) {
    if (scene.levelState.followers && scene.player) {
      scene.levelState.followers.forEach((f, idx) => {
        if (!f || !f.sprite) return;
        f.sprite.setPosition(scene.player.x - (idx + 1) * 28, scene.player.y);
        if (f.sprite.body) f.sprite.setVelocity(0, 0);
        f.sprite.setFlipX(scene.player.flipX);
        f.sprite.anims.play(`${f.key}_idle`, true);
      });
    }

    const brutus = scene.levelState.brutus;
    if (!brutus) return;
    if (scene.currentAct === 2) {
      brutus.setPosition(3560, scene.floorY - 50);
      brutus.setFlipX(true);
      scene.levelState.brutusDir = -1;
      scene.levelState.brutusState = 'pursuit';
      scene.levelState.brutusBlindTimer = 0;
      scene.levelState.brutusStunTimer = 0;
    } else if (scene.currentAct === 3) {
      const spawnX = scene.player.x > 10900 ? 11480 : 6880;
      brutus.setPosition(spawnX, scene.floorY - 50);
      brutus.setFlipX(true);
      scene.levelState.brutusDir = -1;
      scene.levelState.brutusState = 'pursuit';
      scene.levelState.brutusBlindTimer = 0;
      scene.levelState.brutusStunTimer = 0;
    }
  },

  onAction(scene) {
    const actionKeyLabel = scene.isMobile ? 'ACTION' : 'E / □';
    const brutus = scene.levelState.brutus;

    if (scene.currentAct === 2) {
      sfx.flash();
      scene.actionAnimLock = true;
      scene.player.anims.play('celes_action', true);
      scene.time.delayedCall(350, () => { scene.actionAnimLock = false; });
      scene.cameras.main.flash(350, 255, 255, 255);

      const dist = Math.abs(scene.player.x - brutus.x);
      if (dist < 460 && (scene.levelState.brutusState === 'pursuit' || scene.levelState.brutusState === 'blinded_temp')) {
        scene.levelState.brutusState = 'blinded_temp';
        scene.levelState.brutusBlindTimer = 3200;
        brutus.setVelocityX(0);
        brutus.anims.play('brutus_blind', true);
        scene.objectiveText.setText("Il est aveuglé ! Passe vite vers la droite !");
      } else {
        scene.objectiveText.setText(`Approche-toi un peu pour le flasher (${actionKeyLabel}) !`);
      }
      return;
    }

    if (scene.currentAct === 3) {
      sfx.throwShoe();
      scene.actionAnimLock = true;
      scene.player.anims.play('galathea_action', true);
      scene.time.delayedCall(350, () => { scene.actionAnimLock = false; });

      const dir = scene.player.flipX ? -1 : 1;
      const shoe = scene.shoes.create(scene.player.x + dir * 20, scene.player.y - 5, 'shoe').setDepth(14);
      shoe.body.allowGravity = false;
      shoe.setVelocityX(dir * 480);
      shoe.setAngularVelocity(dir * 720);
      scene.time.delayedCall(1500, () => { if (shoe.active) shoe.destroy(); });
    }
  },

  onUpdate(scene, time, delta, isDialogueOnly) {
    syncLevel1CaveMusicState();

    const addFollower = (heroKey, startX, startY) => {
      if (!scene.levelState.followers) scene.levelState.followers = [];
      if (scene.levelState.followers.some(f => f.key === heroKey)) return;

      const sp = fitSpriteHeight(
        scene.physics.add.sprite(startX, startY, heroKey, 0).setDepth(9),
        HERO_TARGET_H
      );
      sp.setCollideWorldBounds(true);

      const w = Math.max(24, sp.width);
      const h = Math.max(32, sp.height);
      const footRatio = getSpriteFootRatio(scene, heroKey, 0);
      const offsetY = h * 0.08;
      const boxH = Math.max(20, h * footRatio - offsetY);
      sp.body.setSize(w * 0.36, boxH);
      sp.body.setOffset(w * 0.32, offsetY);

      scene.physics.add.collider(sp, scene.platforms);
      scene.physics.add.collider(sp, scene.oneWayPlatforms, null, (follower, plat) => {
        if (!follower || !follower.body || !plat || !plat.body) return false;
        const playerFarBelow = scene.player && (scene.player.body.top > plat.body.bottom + 18);
        if (playerFarBelow) return false;
        return follower.body.velocity.y >= 0 && follower.body.bottom <= plat.body.top + 10;
      });

      scene.levelState.followers.push({ key: heroKey, sprite: sp });
    };

    if (!isDialogueOnly) {
      const actionKeyLabel = scene.isMobile ? 'Bouton ACTION' : 'Touche E / □';

      // Vérification des fosses de pics cristallins
      if (scene.levelState.spikeZones && scene.player && scene.player.body) {
        const hitSpikes = scene.levelState.spikeZones.some(z =>
          z.contains(scene.player.x, scene.player.body.bottom - 4)
        );
        if (hitSpikes) {
          scene.respawnAtCheckpoint("Aïe ! Attention aux cristaux tranchants au fond du gouffre !", { repositionSafe: true });
          return;
        }
      }

      // Checkpoints intermédiaires dans l'Acte 3 pour ne pas tout refaire après un pont
      if (scene.currentAct === 3) {
        if (!scene.levelState.cpBridge1 && scene.player.x >= 8960 && scene.player.body.blocked.down) {
          scene.levelState.cpBridge1 = true;
          scene.checkpoint = { x: 8960, y: scene.floorY - 60 };
          scene.showBanterBanner('CÉLÈS', 2, '#ff9ebb', "Bien joué Galathea ! Encore un pont à abaisser plus loin !", 2200);
        }
        if (!scene.levelState.cpBridge2 && scene.player.x >= 11020 && scene.player.body.blocked.down) {
          scene.levelState.cpBridge2 = true;
          scene.checkpoint = { x: 11020, y: scene.floorY - 60 };
          const brutus = scene.levelState.brutus;
          brutus.setPosition(11520, scene.floorY - 50);
          brutus.setFlipX(true);
          scene.levelState.brutusDir = -1;
          scene.levelState.brutusState = 'pursuit';
          sfx.roar();
          scene.showBanterBanner('BRUTUS', 3, '#ff595e', "GROOOAAAH !!", 1800);
          scene.objectiveText.setText("Il garde l'échelle finale ! Assomme-le et actionne le levier en haut !");
        }
      }

        const getHeroGroundY = (spr, floorY) => {
        if (!spr || !spr.body) return floorY - HERO_TARGET_H * 0.5;
        const footFromCenter = spr.body.offset.y * spr.scaleY + spr.body.height - spr.displayHeight * 0.5;
        return floorY - footFromCenter;
      };

      // --- TRANSITION ACTE 2 : TIMIO REJOINT CÉLÈS ---
      if (scene.currentAct === 1 && scene.player.x >= 3010) {
        scene.currentAct = 2;

        const timioOldX = scene.player.x;
        const timioOldY = scene.player.y;
        const celesNpc = scene.levelState.celesNPC;
        const targetX = celesNpc ? celesNpc.x : 3090;
        const fallbackY = celesNpc ? celesNpc.y : (scene.floorY - 33);

        if (celesNpc) celesNpc.setVisible(false);
        scene.applyHeroScaleAndHitbox('celes');
        const targetY = typeof getHeroGroundY === 'function'
          ? getHeroGroundY(scene.player, scene.floorY)
          : fallbackY;
        scene.player.setPosition(targetX, targetY);
        scene.player.setVelocity(0, 0);
        scene.checkpoint = { x: targetX, y: targetY };

        addFollower('timio', timioOldX, timioOldY);

        scene.levelState.act2Fireflies.forEach(item => {
          item.bug.setVisible(true);
          item.driftTween.resume();
          item.blinkTween.resume();
        });
        
        scene.setActionButtonVisible(true);
        scene.heroPortrait.setFrame(2);
        scene.heroNameText.setText('CÉLÈS').setColor('#ff9ebb');
        scene.objectiveText.setText(`Cette bestiole te suit ! ${actionKeyLabel} : Flash`);

        const brutus = scene.levelState.brutus;
        brutus.setPosition(3560, scene.floorY - 50);
        brutus.setFlipX(true);
        scene.levelState.brutusDir = -1;
        brutus.setVisible(true);
        brutus.body.enable = true;
        brutus.anims.play('brutus_idle', true);
        sfx.roar();

        scene.startDialogue([
          { speaker: 'CÉLÈS', portraitFrame: 2, color: '#ff9ebb', text: "Timio, tu m'as retrouvée ! Regarde ces petites lucioles qui dansent en haut, elles éclairent un peu la galerie... Oh purée ! regarde devant nous !" },
          { speaker: 'BRUTUS', portraitFrame: 3, color: '#ff595e', text: "GROOOAAAAAAH !!" },
          { speaker: 'CÉLÈS', portraitFrame: 2, color: '#ff9ebb', text: `Cet homme des cavernes nous suit partout ! Utilise le FLASH (${actionKeyLabel}) pour l'aveugler et passe au-dessus ou devant lui !` }
        ], () => {
          scene.levelState.brutusState = 'pursuit';
        });
      }

        // --- TRANSITION ACTE 3 : LE DUO REJOINT GALATHEA ---
      if (scene.currentAct === 2 && scene.player.x >= 6010) {
        scene.currentAct = 3;

        const celesOldX = scene.player.x;
        const celesOldY = scene.player.y;
        const galatheaNpc = scene.levelState.galatheaNPC;
        const targetX = galatheaNpc ? galatheaNpc.x : 6090;
        const fallbackY = galatheaNpc ? galatheaNpc.y : (scene.floorY - 33);

        if (galatheaNpc) galatheaNpc.setVisible(false);
        scene.applyHeroScaleAndHitbox('galathea');
        const targetY = typeof getHeroGroundY === 'function'
          ? getHeroGroundY(scene.player, scene.floorY)
          : fallbackY;
        scene.player.setPosition(targetX, targetY);
        scene.player.setVelocity(0, 0);
        scene.checkpoint = { x: targetX, y: targetY };

        addFollower('celes', celesOldX, celesOldY);
        scene.levelState.followers.sort((a, b) => (a.key === 'celes' ? -1 : 1));

        scene.setActionButtonVisible(true);
        scene.heroPortrait.setFrame(1);
        scene.heroNameText.setText('GALATHEA').setColor('#72efdd');
        scene.objectiveText.setText(`Grimpe sur les hauteurs et actionne les leviers des ponts (${actionKeyLabel}) !`);
        const brutus = scene.levelState.brutus;
        brutus.setPosition(6880, scene.floorY - 50);
        brutus.setFlipX(true);
        scene.levelState.brutusDir = -1;
        brutus.anims.play('brutus_idle', true);
        scene.levelState.brutusState = 'pursuit';
        scene.levelState.brutusBlindTimer = 0;
        scene.levelState.brutusStunTimer = 0;

        scene.startDialogue([
          { speaker: 'GALATHEA', portraitFrame: 1, color: '#72efdd', text: "Célès, passe derrière moi ! Hors de question que cet abominable homme des cavernes tout moche et poilu abîme mon brushing !" },
          { speaker: 'TIMIO', portraitFrame: 0, color: '#c4b0ff', text: "Les galeries deviennent escarpées devant nous ! Il faudra sauter de plateforme en plateforme et actionner les leviers en hauteur pour abaisser les ponts." },
          { speaker: 'GALATHEA', portraitFrame: 1, color: '#72efdd', text: `Et s'il s'approche trop, il goûtera à mon escarpin (${actionKeyLabel}) !` }
        ]);
      }

      // Passage par la porte du sanctuaire une fois ouverte
      if (scene.levelState.doorOpen && scene.player.x >= 12155) {
        stopLevel1CaveMusic();
        sfx.victory();
        scene.scene.start('VictoryScene', { levelId: scene.levelId });
      }
    }

    // --- MISE À JOUR DES COMPAGNONS QUI SUIVENT LE PERSONNAGE ACTIF ---
    const followers = scene.levelState.followers || [];
    if (followers.length > 0 && scene.player && scene.player.body) {
      const playerMoving = Math.abs(scene.player.body.velocity.x) > 15;
      const dir = scene.player.flipX ? -1 : 1;

      followers.forEach((f, idx) => {
        const sp = f && f.sprite;
        if (!sp || !sp.active || !sp.body) return;

        const spacing = playerMoving ? (idx + 1) * 34 : (idx + 1) * 24;
        const targetX = scene.player.x - dir * spacing;
        const dx = targetX - sp.x;
        const dy = scene.player.y - sp.y;

        if (Math.hypot(scene.player.x - sp.x, dy) > 250 && scene.player.body.blocked.down && !scene.isClimbing) {
          sp.setPosition(scene.player.x - dir * 24, scene.player.y - 4);
          sp.setVelocity(0, 0);
          return;
        }

        if (Math.abs(dx) > 6) {
          const speed = Math.min(250, Math.max(120, Math.abs(dx) * 5.5));
          sp.setVelocityX(Math.sign(dx) * speed);
          sp.setFlipX(dx < 0);
        } else {
          sp.setVelocityX(0);
          sp.setFlipX(scene.player.flipX);
        }

          if (!isDialogueOnly && sp.body.blocked.down && dy < -34) {
          sp.setVelocityY(-485);
        }

        if (!sp.body.blocked.down) {
          sp.anims.play(`${f.key}_action`, true);
        } else if (Math.abs(sp.body.velocity.x) > 12) {
          sp.anims.play(`${f.key}_run`, true);
        } else {
          sp.anims.play(`${f.key}_idle`, true);
        }
      });
    }

    // --- MISE À JOUR DE BRUTUS ---
    const brutus = scene.levelState.brutus;
    if (!brutus || !brutus.visible) return;

    if (isDialogueOnly) {
      brutus.setVelocityX(0);
      return;
    }

    if (scene.levelState.brutusState === 'stunned_temp') {
      brutus.setVelocityX(0);
      scene.levelState.brutusStunTimer -= delta;
      if (scene.levelState.brutusStunTimer <= 0) {
        scene.levelState.brutusState = 'pursuit';
        scene.objectiveText.setText("Il se remet et te poursuit à nouveau !");
      }
      return;
    }

    if (scene.levelState.brutusState === 'blinded_temp') {
      brutus.setVelocityX(0);
      scene.levelState.brutusBlindTimer -= delta;
      if (scene.levelState.brutusBlindTimer <= 0) {
        scene.levelState.brutusState = 'pursuit';
        scene.objectiveText.setText("Il recouvre la vue et te suit à nouveau !");
      }
      return;
    }

    if (scene.levelState.brutusState === 'pursuit') {
      const dx = scene.player.x - brutus.x;
      const dy = Math.abs(scene.player.y - brutus.y);
      const speed = scene.currentAct === 2 ? 98 : 74;

      if (!scene.levelState.brutusDir) {
        scene.levelState.brutusDir = dx < 0 ? -1 : 1;
      }

      if (Math.abs(dx) > 16 && Math.abs(dx) < 420 && dy < 110) {
        const desiredDir = dx < 0 ? -1 : 1;
        const probeX = brutus.x + desiredDir * 34;
        const probeY = brutus.body.bottom + 8;
        if (typeof scene.hasGroundAt !== 'function' || scene.hasGroundAt(probeX, probeY)) {
          scene.levelState.brutusDir = desiredDir;
        }
      }

      const dir = scene.levelState.brutusDir;
      const frontX = brutus.x + dir * 34;
      const footProbeY = brutus.body.bottom + 8;
      const hitsWall = (dir < 0 && brutus.body.blocked.left) || (dir > 0 && brutus.body.blocked.right);
      const noGroundAhead = brutus.body.blocked.down &&
        typeof scene.hasGroundAt === 'function' &&
        !scene.hasGroundAt(frontX, footProbeY);

      if (hitsWall || noGroundAhead) {
        scene.levelState.brutusDir = -dir;
      }

      const finalDir = scene.levelState.brutusDir;
      brutus.setFlipX(finalDir < 0);
      brutus.setVelocityX(finalDir * speed);
      brutus.anims.play('brutus_charge', true);
    }
  }
});

// =========================================================
// MUSIQUE MP3 DU NIVEAU 1 (images/jeu/lagrotte.mp3)
// =========================================================
let level1Mp3Sound = null;

function stopLevel1CaveMusic() {
  if (level1Mp3Sound) {
    try {
      level1Mp3Sound.stop();
      level1Mp3Sound.destroy();
    } catch (e) {}
    level1Mp3Sound = null;
  }
}

function syncLevel1CaveMusicState() {
  if (!level1Mp3Sound || typeof sfx === 'undefined') return;
  const shouldMute = !!sfx.bgmMuted;
  const vol = typeof sfx.bgmVolume === 'number' ? sfx.bgmVolume : 1;
  const targetVol = shouldMute ? 0 : 0.45 * vol;
  if (level1Mp3Sound.mute !== shouldMute) {
    level1Mp3Sound.setMute(shouldMute);
  }
  if (level1Mp3Sound.volume !== targetVol) {
    level1Mp3Sound.setVolume(targetVol);
  }
  if (sfx.bgmPaused && level1Mp3Sound.isPlaying) {
    level1Mp3Sound.pause();
  } else if (!sfx.bgmPaused && level1Mp3Sound.isPaused) {
    level1Mp3Sound.resume();
  }
}

function startLevel1CaveMusic(sceneRef = null) {
  const activeScene =
    sceneRef ||
    (typeof game !== 'undefined' && game && game.scene
      ? game.scene.getScene('LevelPlayScene') || game.scene.getScenes(true)[0]
      : null);

  if (!activeScene || !activeScene.sound) return;
  if (!activeScene.cache.audio.exists('bgm_lagrotte')) return;

  if (level1Mp3Sound && (level1Mp3Sound.isPlaying || level1Mp3Sound.isPaused)) {
    syncLevel1CaveMusicState();
    return;
  }

  stopLevel1CaveMusic();

  if (typeof sfx !== 'undefined') {
    if (sfx.bgmTimer) {
      clearInterval(sfx.bgmTimer);
      sfx.bgmTimer = null;
    }
    sfx.currentTrack = 'level1';
    sfx.bgmPaused = false;
  }

  const isMuted = typeof sfx !== 'undefined' && sfx.bgmMuted;
  const vol = typeof sfx !== 'undefined' && typeof sfx.bgmVolume === 'number' ? sfx.bgmVolume : 1;
  const targetVol = isMuted ? 0 : 0.45 * vol;

  level1Mp3Sound = activeScene.sound.add('bgm_lagrotte', {
    loop: true,
    volume: targetVol
  });
  level1Mp3Sound.play();
}

if (typeof sfx !== 'undefined' && !sfx.__level1Patched) {
  sfx.__level1Patched = true;
  const _origStartBGM = sfx.startBGM.bind(sfx);
  const _origStopBGM = sfx.stopBGM.bind(sfx);

  sfx.startBGM = function (trackId) {
    if (trackId === 'level1') {
      _origStopBGM();
      startLevel1CaveMusic();
      return;
    }
    stopLevel1CaveMusic();
    _origStartBGM(trackId);
  };

  sfx.stopBGM = function () {
    stopLevel1CaveMusic();
    _origStopBGM();
  };
}
