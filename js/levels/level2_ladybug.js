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
  initialObjective: 'Esquive les coccinelles et les oiseaux vers le Palais !',
  showActionOnStart: true,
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
    // 1. Génération des textures pixel-art dédiées au vol (si absentes)
    this.ensureFlightTextures(scene);

    // 2. Arrière-plan céleste de Terraria (recouvre le fond de grotte)
    scene.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x1b4965)
      .setScrollFactor(0).setDepth(1);
    scene.add.rectangle(GAME_WIDTH / 2, 130, GAME_WIDTH, 260, 0x3a86ff, 0.45)
      .setScrollFactor(0).setDepth(1);
    scene.add.circle(GAME_WIDTH - 140, 88, 54, 0xfff3b0, 0.25)
      .setScrollFactor(0).setDepth(1);
    scene.add.circle(GAME_WIDTH - 140, 88, 28, 0xffe66d, 0.75)
      .setScrollFactor(0).setDepth(1);

    // Montagnes lointaines en parallaxe lente
    scene.levelState.mountains = [];
    for (let mx = -100; mx < scene.worldWidth + 400; mx += 260) {
      const mh = Phaser.Math.Between(110, 185);
      const peak = scene.add.triangle(mx, 415, 0, mh, 140, 0, 280, mh, 0x274c77, 0.85)
        .setOrigin(0, 1).setScrollFactor(0.25).setDepth(2);
      scene.levelState.mountains.push(peak);
    }

    // Nuages flottants en parallaxe
    scene.levelState.clouds = [];
    for (let i = 0; i < 38; i++) {
      const cx = Phaser.Math.Between(60, scene.worldWidth);
      const cy = Phaser.Math.Between(42, 230);
      const cloud = scene.add.image(cx, cy, 'terraria_cloud')
        .setScrollFactor(Phaser.Math.FloatBetween(0.35, 0.65))
        .setScale(Phaser.Math.FloatBetween(0.8, 1.5))
        .setAlpha(Phaser.Math.FloatBetween(0.55, 0.9))
        .setDepth(3);
      scene.levelState.clouds.push(cloud);
    }

    // Paysage défilant au sol : prairies fleuries, arbres roses & rivière cristalline
    for (let gx = 0; gx < scene.worldWidth + 64; gx += 64) {
      scene.add.rectangle(gx + 32, 434, 66, 26, 0x2b9348).setDepth(4);
      scene.add.rectangle(gx + 32, 458, 66, 44, 0x0096c7).setDepth(4);
      scene.add.rectangle(gx + 32, 446, 42, 3, 0x90e0ef, 0.85).setDepth(5);
    }

    for (let tx = 140; tx < scene.worldWidth - 450; tx += Phaser.Math.Between(170, 280)) {
      scene.add.image(tx, 410, 'terraria_tree')
        .setScale(Phaser.Math.FloatBetween(0.85, 1.25))
        .setDepth(5);
    }

    // 3. Palais Impérial de Terraria à la fin du niveau (x = 7580)
    const palaceX = scene.worldWidth - 220;
    scene.levelState.palaceX = palaceX;
    scene.add.image(palaceX, 275, 'terraria_palace').setDepth(6);
    scene.levelState.palaceAura = scene.add.circle(palaceX, 260, 120, 0x72efdd, 0.14).setDepth(5);
    scene.tweens.add({
      targets: scene.levelState.palaceAura,
      scale: 1.15,
      alpha: 0.26,
      duration: 1200,
      yoyo: true,
      repeat: -1
    });

    // 4. Variables d'état du vol
    scene.levelState.scrollX = 0;
    scene.levelState.flightSpeed = 235;
    scene.levelState.dashCooldown = 0;
    scene.levelState.dashActiveUntil = 0;
    scene.levelState.spawnTimer = 900;
    scene.levelState.waveCount = 0;
    scene.levelState.midBanterDone = false;
    scene.levelState.lateBanterDone = false;
    scene.levelState.arrived = false;

    scene.levelState.hazards = scene.physics.add.group();
  },

  ensureFlightTextures(scene) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Monture : Coccinelle géante de Timio (frame 0 : ailes fermées / haut, frame 1 : battement)
    if (!scene.textures.exists('mount_ladybug')) {
      g.clear();
      // Frame 0 (0..96) & Frame 1 (96..192)
      [0, 96].forEach((ox, idx) => {
        // Ailes translucides qui battent
        g.fillStyle(0xe0fbfc, 0.72);
        if (idx === 0) {
          g.fillEllipse(ox + 44, 16, 44, 16);
          g.fillEllipse(ox + 56, 20, 38, 14);
        } else {
          g.fillEllipse(ox + 42, 26, 42, 12);
          g.fillEllipse(ox + 54, 28, 36, 10);
        }
        // Pattes
        g.fillStyle(0x1b1528, 1);
        g.fillRect(ox + 28, 48, 4, 10);
        g.fillRect(ox + 46, 50, 4, 10);
        g.fillRect(ox + 64, 48, 4, 10);
        // Carapace rouge/orange lumineuse
        g.fillStyle(0xe63946, 1);
        g.fillEllipse(ox + 48, 36, 62, 34);
        g.fillStyle(0xff758f, 0.85);
        g.fillEllipse(ox + 44, 28, 44, 12);
        // Points noirs
        g.fillStyle(0x140d1f, 1);
        g.fillCircle(ox + 32, 34, 4);
        g.fillCircle(ox + 48, 30, 5);
        g.fillCircle(ox + 60, 38, 4);
        g.fillCircle(ox + 42, 43, 3.5);
        // Tête & antennes à droite
        g.fillStyle(0x181226, 1);
        g.fillCircle(ox + 78, 36, 12);
        g.fillStyle(0xffffff, 1);
        g.fillCircle(ox + 82, 33, 3);
        g.fillStyle(0x181226, 1);
        g.fillRect(ox + 84, 20, 2, 8);
        g.fillRect(ox + 88, 22, 2, 8);
      });
      g.generateTexture('mount_ladybug_raw', 192, 64);
      const src = scene.textures.get('mount_ladybug_raw').getSourceImage();
      scene.textures.addSpriteSheet('mount_ladybug', src, { frameWidth: 96, frameHeight: 64 });
    }

    // Coccinelles sauvages (obstacles venant en sens inverse)
    const wildColors = [
      { key: 'wild_ladybug_orange', shell: 0xf77f00, spot: 0x2b0902 },
      { key: 'wild_ladybug_green', shell: 0x52b788, spot: 0x081c15 },
      { key: 'wild_ladybug_violet', shell: 0x9d4edd, spot: 0x10002b }
    ];
    wildColors.forEach(({ key, shell, spot }) => {
      if (scene.textures.exists(key)) return;
      g.clear();
      // Ailes
      g.fillStyle(0xffffff, 0.65);
      g.fillEllipse(34, 10, 30, 12);
      // Carapace
      g.fillStyle(shell, 1);
      g.fillEllipse(34, 24, 44, 26);
      // Points
      g.fillStyle(spot, 1);
      g.fillCircle(26, 22, 3.5);
      g.fillCircle(38, 20, 4);
      g.fillCircle(44, 28, 3);
      // Tête orientée à gauche (vers Timio)
      g.fillStyle(0x140d1f, 1);
      g.fillCircle(12, 25, 9);
      g.fillStyle(0xffe66d, 1);
      g.fillCircle(9, 23, 2.5);
      g.generateTexture(key, 62, 42);
    });

    // Oiseaux de Terraria (obstacles rapides)
    if (!scene.textures.exists('terraria_bird')) {
      g.clear();
      // Corps bleu-turquoise & plumage doré
      g.fillStyle(0x00b4d8, 1);
      g.fillEllipse(30, 22, 38, 16);
      // Queue
      g.fillStyle(0x0077b6, 1);
      g.fillTriangle(46, 20, 62, 12, 58, 26);
      // Ailes déployées
      g.fillStyle(0x90e0ef, 1);
      g.fillTriangle(24, 18, 36, 2, 42, 18);
      g.fillTriangle(26, 24, 38, 38, 42, 24);
      // Tête & bec jaune à gauche
      g.fillStyle(0x0096c7, 1);
      g.fillCircle(12, 19, 7);
      g.fillStyle(0xffbe0b, 1);
      g.fillTriangle(6, 18, 0, 21, 6, 23);
      g.fillStyle(0xffffff, 1);
      g.fillCircle(10, 17, 2);
      g.generateTexture('terraria_bird', 64, 42);
    }

    // Nuage
    if (!scene.textures.exists('terraria_cloud')) {
      g.clear();
      g.fillStyle(0xffffff, 0.9);
      g.fillCircle(24, 24, 16);
      g.fillCircle(44, 20, 20);
      g.fillCircle(66, 24, 15);
      g.fillRect(22, 22, 44, 18);
      g.generateTexture('terraria_cloud', 90, 44);
    }

    // Arbre en fleurs
    if (!scene.textures.exists('terraria_tree')) {
      g.clear();
      g.fillStyle(0x6f4518, 1);
      g.fillRect(26, 36, 12, 36);
      g.fillStyle(0xff8fab, 1);
      g.fillCircle(32, 26, 22);
      g.fillStyle(0xffb3c6, 1);
      g.fillCircle(22, 22, 14);
      g.fillCircle(42, 24, 14);
      g.generateTexture('terraria_tree', 64, 72);
    }

    // Palais impérial de Terraria + Tour Ivoire
    if (!scene.textures.exists('terraria_palace')) {
      g.clear();
      // Tour d'ivoire centrale
      g.fillStyle(0xf8f9fa, 1);
      g.fillRect(88, 24, 44, 216);
      g.fillStyle(0xffd166, 1);
      g.fillTriangle(84, 24, 110, 0, 136, 24);
      // Corps principal or & cristal
      g.fillStyle(0xe9ecef, 1);
      g.fillRect(30, 110, 160, 130);
      g.fillStyle(0xffb703, 1);
      g.fillRect(26, 104, 168, 10);
      g.fillRect(54, 76, 112, 34);
      g.fillStyle(0x72efdd, 0.85);
      g.fillRect(72, 140, 22, 42);
      g.fillRect(126, 140, 22, 42);
      // Arche d'entrée dorée
      g.fillStyle(0x3a0ca3, 1);
      g.fillRect(96, 176, 28, 64);
      g.fillCircle(110, 176, 14);
      g.generateTexture('terraria_palace', 220, 240);
    }

    g.destroy();

    if (!scene.anims.exists('mount_ladybug_fly')) {
      scene.anims.create({
        key: 'mount_ladybug_fly',
        frames: scene.anims.generateFrameNumbers('mount_ladybug', { start: 0, end: 1 }),
        frameRate: 10,
        repeat: -1
      });
    }
  },

  onAfterPlayerCreate(scene) {
    // Timio est en vol : pas de gravité terrestre
    scene.player.body.allowGravity = false;
    scene.player.setCollideWorldBounds(false);
    scene.player.setDepth(12);

    // Hitbox ajustée sur le duo Timio + Coccinelle
    const w = Math.max(24, scene.player.width);
    const h = Math.max(32, scene.player.height);
    scene.player.body.setSize(w * 0.52, h * 0.72);
    scene.player.body.setOffset(w * 0.24, h * 0.22);

    // Coccinelle géante juste sous Timio
    scene.levelState.mount = scene.add.sprite(scene.player.x, scene.player.y + 22, 'mount_ladybug', 0)
      .setDepth(11);
    scene.levelState.mount.anims.play('mount_ladybug_fly', true);

    // Collision avec les coccinelles sauvages et les oiseaux
    scene.physics.add.overlap(scene.player, scene.levelState.hazards, (player, hazard) => {
      if (scene.levelState.arrived || scene.isGameOver) return;
      if (scene.time.now < scene.levelState.dashActiveUntil) return;

      if (hazard && hazard.active) {
        hazard.destroy();
      }
      scene.respawnAtCheckpoint("Collision en plein vol ! Évite les coccinelles et les oiseaux !");
    });
  },

  onStart(scene) {
    const dashHint = scene.isMobile ? 'ACTION' : 'E / □';
    scene.startDialogue([
      { speaker: 'GALATHEA', portraitFrame: 1, color: '#72efdd', text: "Timio ! Tu nous as fait une peur bleue au-dessus de la falaise ! Heureusement qu'Octavius t'a rattrapé en plein vol !" },
      { speaker: 'OCTAVIUS', portraitFrame: 0, color: '#ffe66d', text: "Accroche-toi bien à ta coccinelle, jeune homme ! Nous mettons le cap sur la Cité de Terraria." },
      { speaker: 'TIMIO', portraitFrame: 0, color: '#c4b0ff', text: `On dirait un remake d'Arthur et les Minimoys... Attention aux autres coccinelles et aux oiseaux ! (${dashHint} : coup d'aile)` }
    ]);
  },

  onAction(scene) {
    if (scene.dialogueActive || scene.isPaused || scene.isGameOver || scene.levelState.arrived) return;

    if (scene.time.now < scene.levelState.dashCooldown) {
      sfx.locked();
      return;
    }

    // Mini coup d'aile (esquive brève + invulnérabilité de 0,65s)
    sfx.swim();
    scene.levelState.dashCooldown = scene.time.now + 1800;
    scene.levelState.dashActiveUntil = scene.time.now + 650;

    scene.tweens.add({
      targets: [scene.player, scene.levelState.mount],
      alpha: 0.45,
      duration: 90,
      yoyo: true,
      repeat: 3,
      onComplete: () => {
        if (scene.player) scene.player.setAlpha(1);
        if (scene.levelState.mount) scene.levelState.mount.setAlpha(1);
      }
    });

    for (let i = 0; i < 6; i++) {
      const sp = scene.add.image(scene.player.x - 24, scene.player.y + Phaser.Math.Between(-14, 24), 'sparkle')
        .setDepth(13);
      scene.tweens.add({
        targets: sp,
        x: sp.x - Phaser.Math.Between(30, 70),
        alpha: 0,
        duration: 380,
        onComplete: () => sp.destroy()
      });
    }
  },

  spawnObstacleWave(scene) {
    const spawnX = scene.levelState.scrollX + GAME_WIDTH + 70;
    if (spawnX >= scene.levelState.palaceX - 320) return;

    const progress = scene.levelState.scrollX / scene.worldWidth;
    scene.levelState.waveCount += 1;

    // Alterne entre coccinelles volantes (louvoiement doux) et oiseaux rapides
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
    } else {
      const keys = ['wild_ladybug_orange', 'wild_ladybug_green', 'wild_ladybug_violet'];
      const texKey = keys[scene.levelState.waveCount % keys.length];
      const bug = scene.levelState.hazards.create(spawnX, laneY, texKey).setDepth(11);
      bug.body.allowGravity = false;
      bug.body.setSize(42, 24);
      bug.body.setOffset(10, 9);
      bug.setData('type', 'ladybug');
      bug.setData('baseY', laneY);
      bug.setData('phase', Math.random() * Math.PI * 2);
      bug.setData('speedX', -Phaser.Math.Between(55, 105));
    }

    // En deuxième moitié de niveau, ajoute parfois un deuxième obstacle décalé en hauteur
    if (progress > 0.35 && Math.random() < 0.55) {
      const secondY = laneY > 255 ? Phaser.Math.Between(115, 200) : Phaser.Math.Between(300, 395);
      const keys = ['wild_ladybug_orange', 'wild_ladybug_green', 'wild_ladybug_violet'];
      const bug2 = scene.levelState.hazards.create(spawnX + 110, secondY, keys[(scene.levelState.waveCount + 1) % keys.length])
        .setDepth(11);
      bug2.body.allowGravity = false;
      bug2.body.setSize(42, 24);
      bug2.body.setOffset(10, 9);
      bug2.setData('type', 'ladybug');
      bug2.setData('baseY', secondY);
      bug2.setData('phase', Math.random() * Math.PI * 2);
      bug2.setData('speedX', -Phaser.Math.Between(65, 115));
    }
  },

  onUpdate(scene, time, delta, isDialogueOnly) {
    // Synchronise toujours la coccinelle sous Timio
    const syncMount = () => {
      if (!scene.levelState.mount || !scene.player) return;
      const bob = Math.sin(time * 0.012) * 2.5;
      scene.levelState.mount.setPosition(scene.player.x, scene.player.y + 22 + bob);
      // Timio regarde toujours vers l'avant (droite) en chevauchant sa monture
      scene.player.setFlipX(false);
      scene.player.anims.play('timio_idle', true);
    };

    if (isDialogueOnly || scene.levelState.arrived) {
      scene.player.setVelocity(0, 0);
      syncMount();
      return;
    }

    const dt = delta / 1000;
    const progress = Math.min(1, scene.levelState.scrollX / (scene.levelState.palaceX - 180));

    // Accélération progressive au fil du trajet
    const currentScrollSpeed = scene.levelState.flightSpeed + progress * 75;
    scene.levelState.scrollX = Math.min(
      scene.worldWidth - GAME_WIDTH,
      scene.levelState.scrollX + currentScrollSpeed * dt
    );

    // Déplacements libres haut / bas / gauche / droite dans l'écran visible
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

    // Borne Timio à l'intérieur de la fenêtre visible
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

    // La caméra suit exactement l'avancée automatique du niveau
    scene.cameras.main.stopFollow();
    scene.cameras.main.scrollX = scene.levelState.scrollX;

    syncMount();

    // Répliques RP en plein vol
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

    // Apparition régulière des coccinelles volantes et des oiseaux
    scene.levelState.spawnTimer -= delta;
    if (scene.levelState.spawnTimer <= 0) {
      this.spawnObstacleWave(scene);
      scene.levelState.spawnTimer = Math.max(680, 1380 - progress * 560);
    }

    // Animation et nettoyage des obstacles hors écran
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

    // Arrivée devant le Palais Impérial de Terraria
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
