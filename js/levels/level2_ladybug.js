// =========================================================
// NIVEAU 2 : VOL EN COCCINELLE VERS LE PALAIS DE TERRARIA
// =========================================================
registerLevel({
  id: 'level2',
  order: 2,
  menuLabel: 'Niveau 2 : Vol en coccinelle',
  unlocked: true,
  worldWidth: 7800,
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

  intro: {
    header: 'CHAPITRE 1 — NIVEAU 2 : VOL EN COCCINELLE',
    text: "À la sortie de la grotte, le vieil Octavius surgit sur Esibela, sa coccinelle géante.\nAlors que Brutus rugit derrière eux, Timio rate son saut du haut de la falaise et est rattrapé in extremis en plein vol !\nCap sur le Palais de Terraria à dos de coccinelle !",
    enterLabel: '▶ PRENDRE L’ENVOL'
  },

  victory: {
    title: 'ARRIVÉE AU PALAIS DE TERRARIA !',
    text: "Après un vol mouvementé au-dessus des rivières cristallines et des arbres en fleurs, Timio, Galathea et Célès posent leurs coccinelles devant un splendide palais d'or et d'ivoire.\n\nUn majestueux griffon veille sur l'entrée... Le Grand Maître les attend !\nFin du Chapitre 1 — Prochaine étape : Les Archives du Grand Maître.",
    replayLabel: '↺ REJOUER LE VOL'
  },

  buildLevel(scene) {
    // 1. Désactivation et masquage du HUD générique par défaut
    if (scene.hudContainer) {
      scene.hudContainer.setVisible(false);
    }

    // 2. Chargement des textures du niveau
    this.ensureFlightTextures(scene);

   // 3. Arrière-plan du décor (ajusté à la hauteur du jeu + défilement lent)
    const bgTex = scene.textures.get('terraria_bg').getSourceImage();
    const bgScale = bgTex && bgTex.height ? (GAME_HEIGHT / bgTex.height) : 1;
    scene.levelState.skyBg = scene.add.tileSprite(0, 0, GAME_WIDTH, GAME_HEIGHT, 'terraria_bg')
      .setOrigin(0, 0)
      .setTileScale(bgScale, bgScale)
      .setScrollFactor(0)
      .setDepth(1);

    // 4. Variables d'état du vol
    scene.levelState.scrollX = 0;
    scene.levelState.flightSpeed = 235;
    scene.levelState.spawnTimer = 900;
    scene.levelState.waveCount = 0;
    scene.levelState.midBanterDone = false;
    scene.levelState.lateBanterDone = false;
    scene.levelState.arrived = false;
    scene.levelState.palaceX = scene.worldWidth - 280;

    scene.levelState.hazards = scene.physics.add.group();

    // 5. Création du HUD personnalisé (exactement comme le mockup)
    this.createCustomHUD(scene);
  },

  ensureFlightTextures(scene) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Timio sur Coccinelle (4 frames)
    if (scene.textures.exists('timio_coccinelle_raw') && !scene.textures.exists('timio_coccinelle')) {
      const src = scene.textures.get('timio_coccinelle_raw').getSourceImage();
      scene.textures.addSpriteSheet('timio_coccinelle', src, {
        frameWidth: Math.max(1, Math.floor(src.width / 4)),
        frameHeight: Math.max(1, src.height)
      });
    }

    // Coccinelles sauvages (3 lignes x 3 frames = 9 frames)
    if (scene.textures.exists('wild_ladybugs_sheet') && !scene.textures.exists('wild_ladybugs')) {
      const src = scene.textures.get('wild_ladybugs_sheet').getSourceImage();
      scene.textures.addSpriteSheet('wild_ladybugs', src, {
        frameWidth: Math.max(1, Math.floor(src.width / 3)),
        frameHeight: Math.max(1, Math.floor(src.height / 3))
      });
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
    scene.levelState.customHUD = scene.add.container(0, 0).setScrollFactor(0).setDepth(100);

    // --- HAUT GAUCHE : VIE, NOM & PORTRAIT ---
    const cardBg = scene.add.rectangle(110, 36, 192, 52, 0x140d28, 0.94).setStrokeStyle(2.5, 0xffbe0b);
    const pBox = scene.add.rectangle(34, 36, 42, 42, 0x090514).setStrokeStyle(2, 0x72efdd);
    const portrait = fitSpriteHeight(scene.add.sprite(34, 36, 'portraits', 0), 40);

    const nameTxt = makeSharpText(scene, 64, 15, 'TIMIO — Ch.1 Niv.2', {
      fontSize: '13px', fontStyle: 'bold', color: '#ffd166',
      stroke: '#06050c', strokeThickness: 2.5
    });

    const heartsLabel = makeSharpText(scene, 64, 34, 'VIE: ', {
      fontSize: '12px', fontStyle: 'bold', color: '#ff758f',
      stroke: '#06050c', strokeThickness: 2.5
    });

    scene.levelState.hudHearts = [];
    for (let i = 0; i < scene.maxLives; i++) {
      const h = scene.add.image(102 + i * 22, 42, 'heart_full').setScale(0.72);
      scene.levelState.hudHearts.push(h);
    }

    scene.levelState.customHUD.add([cardBg, pBox, portrait, nameTxt, heartsLabel, ...scene.levelState.hudHearts]);

    // --- HAUT CENTRE : OBJECTIF ---
    const objW = 420;
    const objBg = scene.add.rectangle(GAME_WIDTH / 2, 34, objW, 42, 0x140d28, 0.94)
      .setStrokeStyle(2, 0xffbe0b);
    const objHeader = makeSharpText(scene, GAME_WIDTH / 2, 21, '◆ OBJECTIF ◆', {
      fontSize: '10.5px', fontStyle: 'bold', color: '#ffd166',
      stroke: '#06050c', strokeThickness: 2.5
    }).setOrigin(0.5);

    scene.levelState.objText = makeSharpText(scene, GAME_WIDTH / 2, 39, 'Esquive les coccinelles et rejoins le Palais !', {
      fontSize: '13.5px', fontStyle: 'bold', color: '#ffffff',
      stroke: '#06050c', strokeThickness: 2.5
    }).setOrigin(0.5);

    scene.levelState.customHUD.add([objBg, objHeader, scene.levelState.objText]);

    // --- HAUT DROITE : PROGRESSION / DISTANCE ---
    const progBg = scene.add.rectangle(GAME_WIDTH - 110, 36, 182, 46, 0x140d28, 0.94)
      .setStrokeStyle(2, 0xffbe0b);

    scene.levelState.progText = makeSharpText(scene, GAME_WIDTH - 186, 21, 'DISTANCE: 0%', {
      fontSize: '12px', fontStyle: 'bold', color: '#ffd166',
      stroke: '#06050c', strokeThickness: 2.5
    });

    const barBg = scene.add.rectangle(GAME_WIDTH - 112, 44, 150, 8, 0x090514)
      .setStrokeStyle(1.5, 0x4a3b78);
    scene.levelState.progBar = scene.add.rectangle(GAME_WIDTH - 187, 44, 0, 6, 0x72efdd)
      .setOrigin(0, 0.5);

    scene.levelState.progIcon = scene.add.image(GAME_WIDTH - 187, 44, 'hud_mini_ladybug');
    const palaceIcon = scene.add.image(GAME_WIDTH - 32, 44, 'hud_mini_palace');

    scene.levelState.customHUD.add([progBg, scene.levelState.progText, barBg, scene.levelState.progBar, scene.levelState.progIcon, palaceIcon]);
  },

  updateCustomHUD(scene, progress) {
    if (!scene.levelState.customHUD) return;

    // Mise à jour de la distance et de la jauge
    const percent = Math.floor(progress * 100);
    scene.levelState.progText.setText(`DISTANCE: ${percent}%`);

    const barW = Math.max(0, Math.min(150, 150 * progress));
    scene.levelState.progBar.width = barW;
    scene.levelState.progIcon.x = (GAME_WIDTH - 187) + barW;

    // Mise à jour des cœurs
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
      fitSpriteHeight(scene.player, 86);
      const w = Math.max(32, scene.player.width);
      const h = Math.max(32, scene.player.height);
      scene.player.body.setSize(w * 0.62, h * 0.64);
      scene.player.body.setOffset(w * 0.19, h * 0.22);
      scene.player.anims.play('timio_coccinelle_fly', true);
    } else {
      const w = Math.max(24, scene.player.width);
      const h = Math.max(32, scene.player.height);
      scene.player.body.setSize(w * 0.52, h * 0.72);
      scene.player.body.setOffset(w * 0.24, h * 0.22);

      scene.levelState.mount = scene.add.sprite(scene.player.x, scene.player.y + 22, 'mount_ladybug', 0)
        .setDepth(11);
      scene.levelState.mount.anims.play('mount_ladybug_fly', true);
    }

    scene.physics.add.overlap(scene.player, scene.levelState.hazards, (player, hazard) => {
      if (scene.levelState.arrived || scene.isGameOver) return;
      if (hazard && hazard.active) {
        hazard.destroy();
      }
      scene.respawnAtCheckpoint("Collision en plein vol ! Évite les coccinelles et les oiseaux !");
    });
  },

  onStart(scene) {
    scene.startDialogue([
      { speaker: 'GALATHEA', portraitFrame: 1, color: '#72efdd', text: "Timio ! Tu nous as fait une peur bleue au-dessus de la falaise ! Heureusement qu'Octavius t'a rattrapé en plein vol !" },
      { speaker: 'OCTAVIUS', portraitFrame: 0, color: '#ffe66d', text: "Accroche-toi bien à ta coccinelle, jeune homme ! Nous mettons le cap sur la Cité de Terraria." },
      { speaker: 'TIMIO', portraitFrame: 0, color: '#c4b0ff', text: "On dirait un remake d'Arthur et les Minimoys... Attention aux autres coccinelles et aux oiseaux !" }
    ]);
  },

  spawnObstacleWave(scene) {
    const spawnX = scene.levelState.scrollX + GAME_WIDTH + 70;
    if (spawnX >= scene.levelState.palaceX - 320) return;

    const progress = scene.levelState.scrollX / scene.worldWidth;
    scene.levelState.waveCount += 1;

    const isBird = (scene.levelState.waveCount % 3 === 0) || (progress > 0.45 && Math.random() < 0.45);
    const laneY = Phaser.Math.Between(115, 395);

    if (isBird) {
      const bird = scene.levelState.hazards.create(spawnX, laneY, 'terraria_bird').setDepth(11);
      bird.body.allowGravity = false;
      bird.body.setSize(44, 22);
      bird.body.setOffset(10, 10);
      bird.setData('type', 'bird');
      bird.setData('baseY', laneY);
      bird.setData('phase', Math.random() * Math.PI * 2);
      bird.setData('speedX', -Phaser.Math.Between(140, 210));
    } else if (scene.textures.exists('wild_ladybugs')) {
      const colors = ['orange', 'green', 'violet'];
      const chosenColor = colors[scene.levelState.waveCount % colors.length];

      const bug = scene.levelState.hazards.create(spawnX, laneY, 'wild_ladybugs').setDepth(11);
      bug.anims.play('wild_fly_' + chosenColor, true);

      bug.body.allowGravity = false;
      bug.body.setSize(62, 38);
      bug.body.setOffset(36, 20);
      bug.setData('type', 'ladybug');
      bug.setData('baseY', laneY);
      bug.setData('phase', Math.random() * Math.PI * 2);
      bug.setData('speedX', -Phaser.Math.Between(55, 105));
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
        if (scene.levelState.mount) {
          const bob = Math.sin(time * 0.012) * 2.5;
          scene.levelState.mount.setPosition(scene.player.x, scene.player.y + 22 + bob);
        }
      }
    };

    if (isDialogueOnly || scene.levelState.arrived) {
      scene.player.setVelocity(0, 0);
      syncMount();
      return;
    }

    const dt = delta / 1000;
    const progress = Math.min(1, scene.levelState.scrollX / (scene.levelState.palaceX - 180));

    // Défilement du fond en parallaxe ultra lente
    if (scene.levelState.skyBg) {
      scene.levelState.skyBg.tilePositionX = scene.levelState.scrollX * 0.15;
    }

    // Mise à jour du HUD
    this.updateCustomHUD(scene, progress);

    const currentScrollSpeed = scene.levelState.flightSpeed + progress * 75;
    scene.levelState.scrollX = Math.min(
      scene.worldWidth - GAME_WIDTH,
      scene.levelState.scrollX + currentScrollSpeed * dt
    );

    const left = controls.left || (scene.cursors && scene.cursors.left.isDown);
    const right = controls.right || (scene.cursors && scene.cursors.right.isDown);
    const up = controls.up || (scene.cursors && scene.cursors.up.isDown);
    const down = controls.down || (scene.cursors && scene.cursors.down.isDown);

    const moveSpeedX = 250;
    const moveSpeedY = 235;
    let vx = currentScrollSpeed;
    let vy = 0;

    if (left) vx -= moveSpeedX;
    if (right) vx += moveSpeedX;
    if (up) vy -= moveSpeedY;
    if (down) vy += moveSpeedY;

    const minX = scene.levelState.scrollX + 68;
    const maxX = scene.levelState.scrollX + GAME_WIDTH - 90;
    const minY = 104;
    const maxY = 408;

    let nextX = Phaser.Math.Clamp(scene.player.x + vx * dt, minX, maxX);
    let nextY = Phaser.Math.Clamp(scene.player.y + vy * dt, minY, maxY);

    scene.player.setPosition(nextX, nextY);
    scene.player.setVelocity(0, 0);
    scene.lastSafePosition = { x: nextX, y: nextY };
    scene.checkpoint = { x: nextX, y: nextY };

    scene.cameras.main.stopFollow();
    scene.cameras.main.scrollX = scene.levelState.scrollX;

    syncMount();

    if (!scene.levelState.midBanterDone && progress >= 0.38) {
      scene.levelState.midBanterDone = true;
      scene.showBanterBanner(
        'CÉLÈS',
        2,
        '#ff9ebb',
        "Regardez en bas cette rivière cristalline et ces arbres en fleurs... On est vraiment au paradis ou quoi ?",
        2800
      );
    }

    if (!scene.levelState.lateBanterDone && progress >= 0.74) {
      scene.levelState.lateBanterDone = true;
      scene.showBanterBanner(
        'GALATHEA',
        1,
        '#72efdd',
        "Hey les amis, regardez droit devant ce magnifique palais avec sa tour d'ivoire ! On approche !",
        2800
      );
    }

    scene.levelState.spawnTimer -= delta;
    if (scene.levelState.spawnTimer <= 0) {
      this.spawnObstacleWave(scene);
      scene.levelState.spawnTimer = Math.max(680, 1380 - progress * 560);
    }

    scene.levelState.hazards.getChildren().forEach(h => {
      if (!h || !h.active) return;
      const sx = h.getData('speedX') || -80;
      const baseY = h.getData('baseY') || h.y;
      const phase = h.getData('phase') || 0;
      const isBird = h.getData('type') === 'bird';

      h.x += sx * dt;
      h.y = baseY + Math.sin(time * (isBird ? 0.007 : 0.004) + phase) * (isBird ? 26 : 16);

      if (h.x < scene.levelState.scrollX - 90) {
        h.destroy();
      }
    });

    if (scene.player.x >= scene.levelState.palaceX - 75) {
      scene.levelState.arrived = true;
      scene.levelState.hazards.clear(true, true);
      sfx.victory();
      scene.startDialogue([
        { speaker: 'OCTAVIUS', portraitFrame: 0, color: '#ffe66d', text: "Silence ! Le silence est de rigueur maintenant. Nous sommes arrivés au Palais de Terraria." },
        { speaker: 'OCTAVIUS', portraitFrame: 0, color: '#72efdd', text: "Le Grand Maître vous attend dans la grande bibliothèque. Suivez-moi !" }
      ], () => {
        scene.scene.start('VictoryScene', { levelId: scene.levelId });
      });
    }
  }
});
