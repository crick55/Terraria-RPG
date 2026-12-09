// =========================================================
// NIVEAU 2 : VOL EN COCCINELLE VERS LE PALAIS DE TERRARIA
// =========================================================
registerLevel({
  id: 'level2',
  order: 2,
  menuLabel: 'Niveau 2 : Vol en coccinelle',
  unlocked: true,
  worldWidth: 26000,
  worldHeight: 480,
  floorY: 446,
  spawn: { x: 170, y: 230 },
  checkpoint: { x: 170, y: 230 },
  initialHero: 'timio',
  initialPortrait: 0,
  hudTitle: 'TIMIO — Ch.1 Niv.2',
  initialObjective: 'Esquive les coccinelles et rejoins le Palais !',
  showActionOnStart: false,
  hasDarkness: false,

  // Options moteur pour le vol libre & HUD personnalisé
  noDefaultBg: true,
  noCameraFollow: true,
  hideDefaultHUD: true,
  customMovement: true,

  intro: {
    header: 'CHAPITRE 1 — NIVEAU 2 : VOL EN COCCINELLE',
    text: "À la sortie de la grotte, le vieil Octavius surgit sur Esibela, sa coccinelle géante.\nAlors que Brutus rugit derrière eux, Timio rate son saut du haut de la falaise et est rattrapé in extremis en plein vol !\nCap sur le Palais de Terraria à dos de coccinelle !",
    enterLabel: '▶ PRENDRE L’ENVOL'
  },

  victory: {
    title: 'ARRIVÉE AU PALAIS DE TERRARIA !',
    text: "Après un long vol au-dessus des rivières cristallines et des arbres en fleurs, Timio, Galathea et Célès posent leurs coccinelles devant un splendide palais d'or et d'ivoire.\n\nUn majestueux griffon veille sur l'entrée... Le Grand Maître les attend !\nFin du Chapitre 1 — Prochaine étape : Les Archives du Grand Maître.",
    replayLabel: '↺ REJOUER LE VOL'
  },

  buildLevel(scene) {
    // 1. Chargement des textures du niveau
    this.ensureFlightTextures(scene);

    // 2. Arrière-plan panoramique continu (sans duplication : la cité à droite apparaît en fin de niveau)
    const bgTexObj = scene.textures.exists('terraria_bg') ? scene.textures.get('terraria_bg') : null;
    const bgImg = bgTexObj ? bgTexObj.getSourceImage() : null;

    if (bgImg && bgImg.width > 0 && bgImg.height > 0 && bgTexObj.key !== '__MISSING') {
      const bgScale = GAME_HEIGHT / bgImg.height;
      const renderedWidth = bgImg.width * bgScale;
      scene.levelState.bgPanRange = Math.max(0, renderedWidth - GAME_WIDTH);
      scene.levelState.skyBg = scene.add.image(0, 0, 'terraria_bg')
        .setOrigin(0, 0)
        .setScale(bgScale)
        .setScrollFactor(0)
        .setDepth(1);
    } else {
      scene.levelState.bgPanRange = 0;
      scene.levelState.skyBg = scene.add.tileSprite(0, 0, GAME_WIDTH, GAME_HEIGHT, 'terraria_sky_fallback')
        .setOrigin(0, 0)
        .setScrollFactor(0)
        .setDepth(1);
    }

    // 3. Variables d'état du vol (~1 min 45 au total)
    scene.levelState.scrollX = 0;
    scene.levelState.flightSpeed = 225;
    scene.levelState.spawnTimer = 1800;
    scene.levelState.waveCount = 0;
    scene.levelState.arrived = false;
    scene.levelState.palaceX = scene.worldWidth - 360;

    scene.levelState.hazards = scene.physics.add.group();

    // 4. Création du HUD personnalisé
    this.createCustomHUD(scene);
  },

  ensureFlightTextures(scene) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Fond de secours céleste si fond_niveau2.jpg est introuvable
    if (!scene.textures.exists('terraria_sky_fallback')) {
      g.clear();
      g.fillGradientStyle(0x1b4965, 0x1b4965, 0x62b6cb, 0x62b6cb, 1);
      g.fillRect(0, 0, 512, GAME_HEIGHT);
      g.fillStyle(0xffffff, 0.22);
      g.fillCircle(95, 110, 34); g.fillCircle(125, 105, 42); g.fillCircle(160, 112, 30);
      g.fillCircle(340, 155, 28); g.fillCircle(372, 148, 38); g.fillCircle(405, 156, 26);
      g.fillStyle(0x2d6a4f, 0.85);
      g.fillEllipse(120, GAME_HEIGHT - 20, 320, 110);
      g.fillEllipse(390, GAME_HEIGHT - 15, 340, 130);
      g.fillStyle(0x40916c, 0.9);
      g.fillRect(0, GAME_HEIGHT - 36, 512, 36);
      g.generateTexture('terraria_sky_fallback', 512, GAME_HEIGHT);
    }

    // Timio sur Coccinelle (4 frames)
    const timioRawTex = scene.textures.exists('timio_coccinelle_raw') ? scene.textures.get('timio_coccinelle_raw') : null;
    if (timioRawTex && timioRawTex.key !== '__MISSING' && !scene.textures.exists('timio_coccinelle')) {
      const src = timioRawTex.getSourceImage();
      if (src && src.width > 0 && src.height > 0) {
        scene.textures.addSpriteSheet('timio_coccinelle', src, {
          frameWidth: Math.max(1, Math.floor(src.width / 4)),
          frameHeight: Math.max(1, src.height)
        });
      }
    }

    // Coccinelles sauvages (3 lignes x 3 frames = 9 frames)
    const wildRawTex = scene.textures.exists('wild_ladybugs_sheet') ? scene.textures.get('wild_ladybugs_sheet') : null;
    if (wildRawTex && wildRawTex.key !== '__MISSING' && !scene.textures.exists('wild_ladybugs')) {
      const src = wildRawTex.getSourceImage();
      if (src && src.width > 0 && src.height > 0) {
        scene.textures.addSpriteSheet('wild_ladybugs', src, {
          frameWidth: Math.max(1, Math.floor(src.width / 3)),
          frameHeight: Math.max(1, Math.floor(src.height / 3))
        });
      }
    }

    // Coccinelle sauvage de secours si wild_ladybugs_sheet n'est pas chargé
    if (!scene.textures.exists('wild_ladybug_fallback')) {
      g.clear();
      g.fillStyle(0xf77f00, 1); g.fillEllipse(26, 22, 36, 24);
      g.fillStyle(0x140d1f, 1); g.fillCircle(10, 22, 8);
      g.fillCircle(22, 18, 3); g.fillCircle(30, 24, 3); g.fillCircle(24, 27, 2.5);
      g.fillStyle(0xffffff, 0.7); g.fillEllipse(28, 11, 18, 8);
      g.generateTexture('wild_ladybug_fallback', 52, 42);
    }

    // Oiseau
    if (!scene.textures.exists('terraria_bird')) {
      g.clear();
      g.fillStyle(0x00b4d8, 1); g.fillEllipse(30, 22, 38, 16);
      g.fillStyle(0x0077b6, 1); g.fillTriangle(46, 20, 62, 12, 58, 26);
      g.fillStyle(0x90e0ef, 1); g.fillTriangle(24, 18, 36, 2, 42, 18); g.fillTriangle(26, 24, 38, 38, 42, 24);
      g.fillStyle(0x0096c7, 1); g.fillCircle(12, 19, 7);
      g.fillStyle(0xffbe0b, 1); g.fillTriangle(6, 18, 0, 21, 6, 23);
      g.fillStyle(0xffffff, 1); g.fillCircle(10, 17, 2);
      g.generateTexture('terraria_bird', 64, 42);
    }

    // Mini-icônes pour le HUD
    if (!scene.textures.exists('hud_mini_ladybug')) {
      g.clear();
      g.fillStyle(0xe63946, 1); g.fillCircle(8, 8, 7);
      g.fillStyle(0x140d1f, 1); g.fillCircle(12, 8, 3); g.fillRect(5, 7, 2, 2); g.fillRect(8, 5, 2, 2); g.fillRect(7, 10, 2, 2);
      g.generateTexture('hud_mini_ladybug', 16, 16);
    }

    if (!scene.textures.exists('hud_mini_palace')) {
      g.clear();
      g.fillStyle(0xffd166, 1); g.fillRect(4, 8, 12, 12); g.fillTriangle(3, 8, 10, 2, 17, 8);
      g.fillStyle(0x72efdd, 1); g.fillRect(8, 10, 4, 6);
      g.generateTexture('hud_mini_palace', 20, 20);
    }

    g.destroy();

    // Animations
    if (scene.textures.exists('timio_coccinelle') && !scene.anims.exists('timio_coccinelle_fly')) {
      scene.anims.create({
        key: 'timio_coccinelle_fly',
        frames: scene.anims.generateFrameNumbers('timio_coccinelle', { start: 0, end: 3 }),
        frameRate: 11,
        repeat: -1
      });
    }

    if (scene.textures.exists('wild_ladybugs')) {
      if (!scene.anims.exists('wild_fly_orange')) {
        scene.anims.create({
          key: 'wild_fly_orange',
          frames: scene.anims.generateFrameNumbers('wild_ladybugs', { start: 0, end: 2 }),
          frameRate: 10,
          repeat: -1
        });
      }
      if (!scene.anims.exists('wild_fly_green')) {
        scene.anims.create({
          key: 'wild_fly_green',
          frames: scene.anims.generateFrameNumbers('wild_ladybugs', { start: 3, end: 5 }),
          frameRate: 10,
          repeat: -1
        });
      }
      if (!scene.anims.exists('wild_fly_violet')) {
        scene.anims.create({
          key: 'wild_fly_violet',
          frames: scene.anims.generateFrameNumbers('wild_ladybugs', { start: 6, end: 8 }),
          frameRate: 10,
          repeat: -1
        });
      }
    }
  },

  createCustomHUD(scene) {
    // Masque explicitement le HUD par défaut de engine.js
    if (scene.hudContainer) {
      scene.hudContainer.setVisible(false);
    }

    scene.levelState.customHUD = scene.add.container(0, 0).setScrollFactor(0).setDepth(100);

    // --- 1. HAUT GAUCHE : PORTRAIT, NOM & CŒURS (x: 10 -> 218) ---
    const cardBg = scene.add.rectangle(114, 35, 208, 52, 0x140d28, 0.94)
      .setStrokeStyle(2, 0xffbe0b);
    const pBox = scene.add.rectangle(34, 35, 42, 42, 0x090514)
      .setStrokeStyle(2, 0x72efdd);
    const portrait = fitSpriteHeight(scene.add.sprite(34, 35, 'portraits', 0), 40);

    const nameTxt = makeSharpText(scene, 62, 14, 'TIMIO — Ch.1 Niv.2', {
      fontSize: '12.5px', fontStyle: 'bold', color: '#ffd166',
      stroke: '#06050c', strokeThickness: 2.5
    });

    const heartsLabel = makeSharpText(scene, 62, 34, 'VIE :', {
      fontSize: '11.5px', fontStyle: 'bold', color: '#ff758f',
      stroke: '#06050c', strokeThickness: 2.5
    });

    scene.levelState.hudHearts = [];
    for (let i = 0; i < scene.maxLives; i++) {
      const h = scene.add.image(110 + i * 26, 40, 'heart_full').setScale(0.40);
      scene.levelState.hudHearts.push(h);
    }

    scene.levelState.customHUD.add([cardBg, pBox, portrait, nameTxt, heartsLabel, ...scene.levelState.hudHearts]);

    // --- 2. HAUT CENTRE : OBJECTIF (x: 224 -> 564) ---
    const objCenterX = 394;
    const objW = 340;
    const objBg = scene.add.rectangle(objCenterX, 35, objW, 52, 0x140d28, 0.94)
      .setStrokeStyle(2, 0xffbe0b);
    const objHeader = makeSharpText(scene, objCenterX, 17, '◆ OBJECTIF ◆', {
      fontSize: '10.5px', fontStyle: 'bold', color: '#ffd166',
      stroke: '#06050c', strokeThickness: 2.5
    }).setOrigin(0.5);

    scene.levelState.objText = makeSharpText(scene, objCenterX, 38, 'Esquive les coccinelles et rejoins le Palais !', {
      fontSize: '12px', fontStyle: 'bold', color: '#ffffff',
      stroke: '#06050c', strokeThickness: 2.5,
      align: 'center',
      wordWrap: { width: 324 }
    }).setOrigin(0.5);

    scene.levelState.customHUD.add([objBg, objHeader, scene.levelState.objText]);

    // --- 3. HAUT DROITE : DISTANCE (x: 570 -> 738, juste à gauche de PAUSE) ---
    const progCenterX = 654;
    const progBg = scene.add.rectangle(progCenterX, 35, 168, 52, 0x140d28, 0.94)
      .setStrokeStyle(2, 0xffbe0b);

    scene.levelState.progText = makeSharpText(scene, progCenterX, 18, 'DISTANCE : 0%', {
      fontSize: '11.5px', fontStyle: 'bold', color: '#ffd166',
      stroke: '#06050c', strokeThickness: 2.5
    }).setOrigin(0.5);

    const barWidth = 124;
    const barStartX = progCenterX - 68;
    const barBg = scene.add.rectangle(barStartX + barWidth / 2, 41, barWidth, 8, 0x090514)
      .setStrokeStyle(1.5, 0x4a3b78);
    scene.levelState.progBar = scene.add.rectangle(barStartX, 41, 0, 6, 0x72efdd)
      .setOrigin(0, 0.5);

    scene.levelState.progBarStartX = barStartX;
    scene.levelState.progBarMaxW = barWidth;

    scene.levelState.progIcon = scene.add.image(barStartX, 41, 'hud_mini_ladybug');
    const palaceIcon = scene.add.image(barStartX + barWidth + 12, 41, 'hud_mini_palace');

    scene.levelState.customHUD.add([progBg, scene.levelState.progText, barBg, scene.levelState.progBar, scene.levelState.progIcon, palaceIcon]);
  },

  updateCustomHUD(scene, progress) {
    if (!scene.levelState.customHUD) return;

    const percent = Math.floor(progress * 100);
    scene.levelState.progText.setText(`DISTANCE : ${percent}%`);

    const maxW = scene.levelState.progBarMaxW || 124;
    const startX = scene.levelState.progBarStartX || 586;
    const barW = Math.max(0, Math.min(maxW, maxW * progress));
    scene.levelState.progBar.width = barW;
    scene.levelState.progIcon.x = startX + barW;

    if (scene.levelState.hudHearts) {
      scene.levelState.hudHearts.forEach((h, idx) => {
        h.setTexture(idx < scene.lives ? 'heart_full' : 'heart_empty');
      });
    }
  },

  onAfterPlayerCreate(scene) {
    scene.player.body.allowGravity = false;
    scene.player.setCollideWorldBounds(false);
    scene.player.setDepth(12);

    const hasCombinedSprite = scene.textures.exists('timio_coccinelle');

    if (hasCombinedSprite) {
      scene.player.setTexture('timio_coccinelle', 0);
      fitSpriteHeight(scene.player, 125);
      const w = Math.max(32, scene.player.width);
      const h = Math.max(32, scene.player.height);
      scene.player.body.setSize(w * 0.56, h * 0.56);
      scene.player.body.setOffset(w * 0.22, h * 0.26);
      scene.player.anims.play('timio_coccinelle_fly', true);
    } else {
      const w = Math.max(24, scene.player.width);
      const h = Math.max(32, scene.player.height);
      scene.player.body.setSize(w * 0.52, h * 0.72);
      scene.player.body.setOffset(w * 0.24, h * 0.22);
    }

    scene.physics.add.overlap(scene.player, scene.levelState.hazards, (player, hazard) => {
      if (scene.levelState.arrived || scene.isGameOver) return;
      if (hazard && hazard.active) {
        hazard.destroy();
      }
      scene.respawnAtCheckpoint("Collision en plein vol ! Évite les coccinelles et les oiseaux !");
      if (scene.levelState.objText) {
        scene.levelState.objText.setText("Aïe ! Évite les coccinelles et les oiseaux !");
      }
    });
  },

  onStart(scene) {
    if (scene.hudContainer) {
      scene.hudContainer.setVisible(false);
    }
    scene.startDialogue([
      { speaker: 'GALATHEA', portraitFrame: 1, color: '#72efdd', text: "Timio ! Tu nous as fait une peur bleue au-dessus de la falaise ! Heureusement qu'Octavius t'a rattrapé en plein vol !" },
      { speaker: 'OCTAVIUS', portraitFrame: 0, color: '#ffe66d', text: "Accroche-toi bien à ta coccinelle, jeune homme ! Nous mettons le cap sur la Cité de Terraria." },
      { speaker: 'TIMIO', portraitFrame: 0, color: '#c4b0ff', text: "On dirait un remake d'Arthur et les Minimoys... Attention aux autres coccinelles et aux oiseaux !" }
    ]);
  },

  spawnObstacleWave(scene, progress) {
    const spawnX = scene.levelState.scrollX + GAME_WIDTH + 90;
    // Laisse les dernières secondes calmes pour admirer l'arrivée devant la cité
    if (spawnX >= scene.levelState.palaceX - 950) return;

    scene.levelState.waveCount += 1;

    // Au début (progress < 0.22), uniquement des coccinelles douces pour prendre en main le vol
    const allowBirds = progress >= 0.22;
    const birdChance = Math.min(0.42, Math.max(0, (progress - 0.22) * 0.55));
    const isBird = allowBirds && ((scene.levelState.waveCount % 4 === 0) || Math.random() < birdChance);

    const laneY = Phaser.Math.Between(115, 405);
    const speedScale = 0.72 + progress * 0.58;

    if (isBird) {
      const bird = scene.levelState.hazards.create(spawnX, laneY, 'terraria_bird').setDepth(11);
      fitSpriteHeight(bird, 62);
      const bw = Math.max(24, bird.width);
      const bh = Math.max(24, bird.height);
      bird.body.allowGravity = false;
      bird.body.setSize(bw * 0.65, bh * 0.48);
      bird.body.setOffset(bw * 0.16, bh * 0.26);
      bird.setData('type', 'bird');
      bird.setData('baseY', laneY);
      bird.setData('phase', Math.random() * Math.PI * 2);
      bird.setData('ampY', 16 + progress * 14);
      bird.setData('speedX', -Phaser.Math.Between(110, 155) * speedScale);
    } else if (scene.textures.exists('wild_ladybugs')) {
      const colors = ['orange', 'green', 'violet'];
      const chosenColor = colors[scene.levelState.waveCount % colors.length];

      const bug = scene.levelState.hazards.create(spawnX, laneY, 'wild_ladybugs').setDepth(11);
      bug.anims.play('wild_fly_' + chosenColor, true);
      fitSpriteHeight(bug, 84);

      const bw = Math.max(24, bug.width);
      const bh = Math.max(24, bug.height);
      bug.body.allowGravity = false;
      bug.body.setSize(bw * 0.58, bh * 0.52);
      bug.body.setOffset(bw * 0.21, bh * 0.26);
      bug.setData('type', 'ladybug');
      bug.setData('baseY', laneY);
      bug.setData('phase', Math.random() * Math.PI * 2);
      bug.setData('ampY', 10 + progress * 10);
      bug.setData('speedX', -Phaser.Math.Between(45, 85) * speedScale);
    } else {
      const bug = scene.levelState.hazards.create(spawnX, laneY, 'wild_ladybug_fallback').setDepth(11);
      fitSpriteHeight(bug, 64);
      bug.body.allowGravity = false;
      bug.body.setSize(36, 22);
      bug.body.setOffset(8, 10);
      bug.setData('type', 'ladybug');
      bug.setData('baseY', laneY);
      bug.setData('phase', Math.random() * Math.PI * 2);
      bug.setData('ampY', 10 + progress * 10);
      bug.setData('speedX', -Phaser.Math.Between(55, 95) * speedScale);
    }
  },

  onUpdate(scene, time, delta, isDialogueOnly) {
    const hasCombinedSprite = scene.textures.exists('timio_coccinelle');

    const syncMount = () => {
      if (!scene.player) return;
      scene.player.setFlipX(false);

      if (hasCombinedSprite) {
        scene.player.anims.play('timio_coccinelle_fly', true);
      } else {
        scene.player.anims.play('timio_idle', true);
      }
    };

    if (isDialogueOnly || scene.levelState.arrived) {
      scene.player.setVelocity(0, 0);
      syncMount();
      return;
    }

    const dt = delta / 1000;
    const progress = Math.min(1, scene.levelState.scrollX / (scene.levelState.palaceX - 180));

    // Défilement panoramique unique : la cité située tout à droite n'entre dans le cadre qu'à la fin
    if (scene.levelState.skyBg) {
      if (scene.levelState.bgPanRange > 0) {
        scene.levelState.skyBg.x = -scene.levelState.bgPanRange * progress;
      } else {
        scene.levelState.skyBg.tilePositionX = scene.levelState.scrollX * 0.15;
      }
    }

    this.updateCustomHUD(scene, progress);

    // Vitesse progressive (douce au départ, un peu plus soutenue vers la fin)
    const currentScrollSpeed = scene.levelState.flightSpeed + progress * 55;
    scene.levelState.scrollX = Math.min(
      scene.worldWidth - GAME_WIDTH,
      scene.levelState.scrollX + currentScrollSpeed * dt
    );

    const left = controls.left || (scene.cursors && scene.cursors.left.isDown);
    const right = controls.right || (scene.cursors && scene.cursors.right.isDown);
    const up = controls.up || (scene.cursors && scene.cursors.up.isDown);
    const down = controls.down || (scene.cursors && scene.cursors.down.isDown);

    const moveSpeedX = 255;
    const moveSpeedY = 240;
    let vx = currentScrollSpeed;
    let vy = 0;

    if (left) vx -= moveSpeedX;
    if (right) vx += moveSpeedX;
    if (up) vy -= moveSpeedY;
    if (down) vy += moveSpeedY;

    const minX = scene.levelState.scrollX + 78;
    const maxX = scene.levelState.scrollX + GAME_WIDTH - 95;
    const minY = 108;
    const maxY = 418;

    let nextX = Phaser.Math.Clamp(scene.player.x + vx * dt, minX, maxX);
    let nextY = Phaser.Math.Clamp(scene.player.y + vy * dt, minY, maxY);

    scene.player.setPosition(nextX, nextY);
    scene.player.setVelocity(0, 0);
    scene.lastSafePosition = { x: nextX, y: nextY };
    scene.checkpoint = { x: nextX, y: nextY };

    scene.cameras.main.stopFollow();
    scene.cameras.main.scrollX = scene.levelState.scrollX;

    syncMount();

    // Apparition progressive : espacée au début (~2,1 s), plus rythmée vers la fin (~1,05 s)
    scene.levelState.spawnTimer -= delta;
    if (scene.levelState.spawnTimer <= 0) {
      this.spawnObstacleWave(scene, progress);
      scene.levelState.spawnTimer = Math.max(1050, 2150 - progress * 1100);
    }

    scene.levelState.hazards.getChildren().forEach(h => {
      if (!h || !h.active) return;
      const sx = h.getData('speedX') || -80;
      const baseY = h.getData('baseY') || h.y;
      const phase = h.getData('phase') || 0;
      const ampY = h.getData('ampY') || 16;
      const isBird = h.getData('type') === 'bird';

      h.x += sx * dt;
      h.y = baseY + Math.sin(time * (isBird ? 0.0065 : 0.0038) + phase) * ampY;

      if (h.x < scene.levelState.scrollX - 110) {
        h.destroy();
      }
    });

    if (scene.player.x >= scene.levelState.palaceX - 75) {
      scene.levelState.arrived = true;
      scene.levelState.hazards.clear(true, true);
      sfx.victory();
      scene.startDialogue([
        { speaker: 'OCTAVIUS', portraitFrame: 0, color: '#ffe66d', text: "Regardez devant vous, mes jeunes amis ! Voici enfin les portes d'or et d'ivoire du Palais de Terraria." },
        { speaker: 'TIMIO', portraitFrame: 0, color: '#c4b0ff', text: "C'est grandiose... Merci pour ce vol incroyable, Octavius ! Allons voir le Grand Maître." }
      ], () => {
        scene.scene.start('VictoryScene', { levelId: scene.levelId });
      });
    }
  }
});
