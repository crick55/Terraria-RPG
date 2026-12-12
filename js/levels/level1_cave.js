// =========================================================
// NIVEAU 1 : LA GROTTE (CHAPITRE 1)
// =========================================================
registerLevel({
  id: 'level1',
  order: 1,
  menuLabel: 'Niveau 1 : La grotte',
  unlocked: true,
  victoryBgKey: 'fond_grotte',
  worldWidth: 9400,
  worldHeight: 480,
  floorY: FLOOR_Y,
  spawn: { x: 80, y: FLOOR_Y - 60 },
  checkpoint: { x: 80, y: FLOOR_Y - 60 },
  initialHero: 'timio',
  initialPortrait: 0,
  hudTitle: 'TIMIO — Ch.1 Niv.1',
  initialObjective: 'Saute et traverse le lac',
  showActionOnStart: false,
  hasDarkness: (scene) => scene.currentAct === 1,
  waterZones: [
    { x: 864, y: FLOOR_Y - 4, width: 576, height: 108 },
    { x: 2240, y: FLOOR_Y - 4, width: 544, height: 108 },
    { x: 4320, y: FLOOR_Y - 4, width: 640, height: 108 },
    { x: 7456, y: FLOOR_Y - 4, width: 608, height: 108 }
  ],
  intro: {
    header: 'CHAPITRE 1 — NIVEAU 1 : LA GROTTE',
    text: "Pour l'anniversaire de Timio, ses deux meilleures amies aménagent la cabane en bois de Timio, au fond de son jardin, avec des objets qu'elles ont dénichés spécialement pour lui. Il y trouve une carte en bois aux drôles de runes, la lit sans effet. Le trio s'endort dans la cabane... Mais celle-ci s'effondre dans la nuit et nos amis se réveillent bien loin de là.",
    enterLabel: '▶ ENTRER DANS LA GROTTE'
  },
  victory: {
    title: 'NIVEAU 1 : LA GROTTE TERMINÉ !',
    text: "Éblouis par la lumière du jour, Timio, Galathea et Célès découvrent les paysages enchanteurs de Terraria... et le vieil Octavius juché sur Esibela, sa coccinelle géante !\n\nMais le rugissement de cette bestiole résonne déjà derrière eux...",
    replayLabel: '↺ REJOUER NIVEAU 1'
  },

  buildLevel(scene) {
    // Texture escarpin rouge à talon aiguille pour Galathea
    const heelCanvas = document.createElement('canvas');
    heelCanvas.width = 24;
    heelCanvas.height = 18;
    const hctx = heelCanvas.getContext('2d');
    hctx.imageSmoothingEnabled = false;
    // Contour sombre net
    hctx.fillStyle = '#140812';
    hctx.fillRect(2, 2, 4, 15);
    hctx.fillRect(5, 7, 16, 7);
    // Talon aiguille élancé
    hctx.fillStyle = '#d90429';
    hctx.fillRect(3, 3, 2, 13);
    hctx.fillStyle = '#adb5bd';
    hctx.fillRect(3, 14, 2, 2);
    // Coque de l'escarpin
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
    // Reflet verni + intérieur beige
    hctx.fillStyle = '#ffccd5';
    hctx.fillRect(7, 8, 6, 1);
    hctx.fillStyle = '#ffe5d9';
    hctx.fillRect(10, 9, 8, 1);

    if (scene.textures.exists('shoe')) {
      scene.textures.remove('shoe');
    }
    scene.textures.addCanvas('shoe', heelCanvas);
    scene.textures.get('shoe').setFilter(Phaser.Textures.FilterMode.NEAREST);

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

    // Plateformes traversables par dessous (on peut sauter au travers !)
    const addPlatform = (startX, count, y) => {
      for (let i = 0; i < count; i++) {
        scene.addOneWayPlatform(startX + i * 32 + 16, y, 'rock_top');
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

    // --- ACTE 2 : CÉLÈS & LE FLASH FACE À BRUTUS (3168 -> 6100) ---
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

    // --- ACTE 3 : GALATHEA & L'ESCARPIN À TALON (6144 -> 9400) ---
    addFloor(6144, 1312);
    addPlatform(6432, 4, scene.floorY - 96);
    addPlatform(6720, 4, scene.floorY - 104);
    addPlatform(7040, 3, scene.floorY - 78);
    addPlatform(7200, 3, scene.floorY - 112);

    addWaterBasin(7456, 608);
    addPlatform(7584, 3, scene.floorY - 82);
    addPlatform(7808, 3, scene.floorY - 108);

    addFloor(8064, 1336);

    // --- ZONE DE L'ÉCHELLE, DU LEVIER ET DE LA SORTIE SOIGNÉE ---
    const wallStartX = 8768;
    const wallWidth = 128; // 4 blocs de large (8768 -> 8896) pour une belle terrasse stable
    const wallTopY = scene.floorY - 128;

    // Pilier rocheux sculpté avec contreforts
    for (let x = wallStartX; x < wallStartX + wallWidth; x += 32) {
      scene.platforms.create(x + 16, wallTopY + 16, 'rock_top');
      for (let y = wallTopY + 32; y < scene.floorY; y += 32) {
        scene.add.image(x + 16, y + 16, 'rock_deep').setDepth(5);
      }
    }

    // Petites lanternes cristallines en bas et en haut de l'échelle pour bien guider l'œil
    const ladderX = wallStartX - 18; // 8750 : collée proprement contre le flanc gauche du mur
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

    // Zone d'échelle étroite et centrée + repères moteur pour éviter tout blocage
    scene.ladderCenterX = ladderX;
    scene.ladderTopY = wallTopY - 14;
    scene.ladderTopExit = { x: wallStartX + 36, y: wallTopY - 34 };
    scene.ladderZone = new Phaser.Geom.Rectangle(ladderX - 24, wallTopY - 46, 48, 190);

    for (let y = wallTopY - 16; y < scene.floorY; y += 32) {
      scene.add.image(ladderX, y + 16, 'ladder_step').setDepth(9);
    }

    const switchX = wallStartX + 76; // 8844 : bien au milieu de la terrasse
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
        scene.objectiveText.setText("La porte est ouverte ! Avance vers l'arche à droite !");
      }
    });

    const doorX = 9160;
    const doorY = scene.floorY - 60;
    scene.levelState.secretDoor = scene.add.image(doorX, doorY, 'cave_door_closed').setDepth(8);
    scene.levelState.doorGlow = scene.add.circle(doorX, doorY, 52, 0x72efdd, 0.14).setDepth(7).setVisible(false);

    // Mur final au bout de la grotte
    for (let x = 9208; x < scene.worldWidth; x += 32) {
      scene.add.image(x + 16, 16, 'rock_top').setDepth(6);
      for (let y = 32; y < scene.floorY; y += 32) {
        scene.add.image(x + 16, y + 16, 'rock_deep').setDepth(6);
      }
    }

    // Lucioles de l'acte 2
    scene.levelState.act2Fireflies = [];
    for (let i = 0; i < 56; i++) {
      const fx = Phaser.Math.Between(3000, 9050);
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
    for (let i = 0; i < 85; i++) {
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

    scene.levelState.celesNPC = fitSpriteHeight(
      scene.physics.add.sprite(3060, scene.floorY - 32, 'celes', 0).setImmovable(true).setDepth(10),
      HERO_TARGET_H
    );
    scene.levelState.celesNPC.body.allowGravity = false;

    scene.levelState.galatheaNPC = fitSpriteHeight(
      scene.physics.add.sprite(6060, scene.floorY - 32, 'galathea', 0).setImmovable(true).setDepth(10),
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
        scene.cameras.main.shake(220, 0.014);

        const shoeBanters = [
          "En plein dans la tignasse ! Même mon après-shampoing ferait mieux que cette touffe !",
          "Et un talon aiguille dans les gencives ! Qui a besoin d'une épée quand on a de la haute couture ?",
          "Regarde-moi ça, il fait la planche ! Faut dire que la semelle avait du rebond !"
        ];
        const line = shoeBanters[scene.levelState.shoeHitCount % shoeBanters.length];
        scene.levelState.shoeHitCount += 1;
        scene.showBanterBanner('GALATHEA', 1, '#72efdd', line, 2600);

        const actionKeyLabel = scene.isMobile ? 'ACTION' : 'E / □';
        scene.objectiveText.setText(`Étourdi un instant ! Grimpe l'échelle puis ${actionKeyLabel} sur le levier !`);
      }
    });

    scene.physics.add.overlap(scene.player, scene.levelState.brutus, () => {
      const actionKeyLabel = scene.isMobile ? 'Bouton ACTION' : 'Touche E / □';
      if (scene.levelState.brutusState === 'pursuit') {
        sfx.roar();
        scene.respawnAtCheckpoint(`Cet abominable homme des cavernes t'a rattrapée ! Utilise le FLASH (${actionKeyLabel}) pour le ralentir !`);
      }
    });
  },

  onStart(scene) {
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
    // Replace proprement les compagnons juste derrière le joueur au checkpoint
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
      brutus.setPosition(6880, scene.floorY - 50);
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

      // Collisions avec le sol et les plateformes traversables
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

      // --- TRANSITION ACTE 2 : TIMIO REJOINT CÉLÈS (et Timio suit désormais Célès) ---
      if (scene.currentAct === 1 && scene.player.x >= 3010) {
        scene.currentAct = 2;
        scene.checkpoint = { x: 3090, y: scene.floorY - 60 };

        const timioOldX = scene.player.x;
        const timioOldY = scene.player.y;

        scene.levelState.celesNPC.setVisible(false);
        scene.applyHeroScaleAndHitbox('celes');
        scene.player.setPosition(3090, scene.floorY - 60);

        addFollower('timio', timioOldX, timioOldY);

        scene.levelState.act2Fireflies.forEach(item => {
          item.bug.setVisible(true);
          item.driftTween.resume();
          item.blinkTween.resume();
        });

        scene.setActionButtonVisible(true);
        scene.heroPortrait.setFrame(2);
        scene.heroNameText.setText('CÉLÈS — Ch.1 Niv.1').setColor('#ff9ebb');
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
          { speaker: 'CÉLÈS', portraitFrame: 2, color: '#ff9ebb', text: "Timio, tu m'as retrouvée ! Regarde ces petites lucioles qui dansent en haut, elles éclairent un peu la galerie... mais regarde derrière toi !" },
          { speaker: 'BRUTUS', portraitFrame: 3, color: '#ff595e', text: "GROOOAAAAAAH !!" },
          { speaker: 'CÉLÈS', portraitFrame: 2, color: '#ff9ebb', text: `Cet homme des cavernes nous suit partout ! Utilise le FLASH (${actionKeyLabel}) pour l'aveugler et passe au-dessus ou devant lui !` }
        ], () => {
          scene.levelState.brutusState = 'pursuit';
          scene.cameras.main.shake(260, 0.012);
        });
      }

      // --- TRANSITION ACTE 3 : LE DUO REJOINT GALATHEA (Célès et Timio la suivent) ---
      if (scene.currentAct === 2 && scene.player.x >= 6010) {
        scene.currentAct = 3;
        scene.checkpoint = { x: 6090, y: scene.floorY - 60 };

        const celesOldX = scene.player.x;
        const celesOldY = scene.player.y;

        scene.levelState.galatheaNPC.setVisible(false);
        scene.applyHeroScaleAndHitbox('galathea');
        scene.player.setPosition(6090, scene.floorY - 60);

        addFollower('celes', celesOldX, celesOldY);
        // Met Célès en 1re position derrière Galathea, et Timio juste derrière Célès
        scene.levelState.followers.sort((a, b) => (a.key === 'celes' ? -1 : 1));

        scene.setActionButtonVisible(true);
        scene.heroPortrait.setFrame(1);
        scene.heroNameText.setText('GALATHEA — Ch.1 Niv.1').setColor('#72efdd');
        scene.objectiveText.setText(`${actionKeyLabel} : Lance ta chaussure sur cet abominable homme des cavernes !`);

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
          { speaker: 'GALATHEA', portraitFrame: 1, color: '#72efdd', text: `Goûte à ma chaussure (${actionKeyLabel}) !` }
        ]);
      }

      if (scene.levelState.doorOpen && scene.player.x >= 9135) {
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

        // Se rapproche un peu plus près quand le leader est arrêté pour tenir sur les petites plateformes
        const spacing = playerMoving ? (idx + 1) * 34 : (idx + 1) * 24;
        const targetX = scene.player.x - dir * spacing;
        const dx = targetX - sp.x;
        const dy = scene.player.y - sp.y;

        // Sécurité : si un compagnon reste bloqué loin derrière, il rejoint le leader dès que celui-ci est au sol
        if (Math.hypot(scene.player.x - sp.x, dy) > 260 && scene.player.body.blocked.down && !scene.isClimbing) {
          sp.setPosition(scene.player.x - dir * 24, scene.player.y - 4);
          sp.setVelocity(0, 0);
          return;
        }

        // Déplacement horizontal fluide
        if (Math.abs(dx) > 6) {
          const speed = Math.min(250, Math.max(120, Math.abs(dx) * 5.5));
          sp.setVelocityX(Math.sign(dx) * speed);
          sp.setFlipX(dx < 0);
        } else {
          sp.setVelocityX(0);
          sp.setFlipX(scene.player.flipX);
        }

        // Saut automatique si le leader est monté sur une plateforme plus haute ou à l'échelle
        if (sp.body.blocked.down && dy < -34) {
          sp.setVelocityY(-485);
        }

        // Animations synchronisées avec son état réel (sol / air / course)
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
      const speed = scene.currentAct === 2 ? 98 : 72;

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
