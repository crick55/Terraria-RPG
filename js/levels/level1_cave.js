// =========================================================
// NIVEAU 1 : LA GROTTE (CHAPITRE 1)
// =========================================================
registerLevel({
  id: 'level1',
  order: 1,
  menuLabel: 'Niveau 1 : La grotte',
  unlocked: true,
  worldWidth: 6800,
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
    { x: 3392, y: FLOOR_Y - 4, width: 640, height: 108 },
    { x: 5440, y: FLOOR_Y - 4, width: 544, height: 108 }
  ],
  intro: {
    header: 'CHAPITRE 1 — NIVEAU 1 : LA GROTTE',
    text: "Pour l'anniversaire de Timio, ses deux meilleures amies aménagent la cabane en bois de Timio, au fond de son jardin, avec des objets qu'elles ont dénichés spécialement pour lui. Il y trouve une carte en bois aux drôles de runes, la lit sans effet. Le trio s'endort dans la cabane... Mais celle-ci s'effondre dans la nuit et nos amis se réveillent bien loin de là.",
    enterLabel: '▶ ENTRER DANS LA GROTTE'
  },
  victory: {
    title: 'NIVEAU 1 : LA GROTTE TERMINÉ !',
    text: "Éblouis par la lumière du jour, Timio, Galathea et Célès découvrent les paysages enchanteurs de Terraria... et le vieil Octavius juché sur Esibela, sa coccinelle géante !\n\nMais le rugissement de cette bestiole résonne déjà derrière eux...\nChapitre 1 : Arrivée à Terraria — Prochaine étape : Niveau 2 : Vol en coccinelle !",
    replayLabel: '↺ REJOUER NIVEAU 1'
  },

  buildLevel(scene) {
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

    const addPlatform = (startX, count, y) => {
      for (let i = 0; i < count; i++) {
        scene.platforms.create(startX + i * 32 + 16, y, 'rock_top');
      }
    };

    addFloor(0, 288);
    addPlatform(320, 3, scene.floorY - 64);
    addPlatform(448, 3, scene.floorY - 104);
    addFloor(576, 288);
    addWaterBasin(864, 576);
    addPlatform(992, 3, scene.floorY - 76);
    addPlatform(1216, 3, scene.floorY - 104);
    addFloor(1440, 800);
    addPlatform(1664, 4, scene.floorY - 76);
    addPlatform(1856, 3, scene.floorY - 108);

    addFloor(2240, 640);
    addPlatform(2464, 4, scene.floorY - 96);
    addPlatform(2688, 3, scene.floorY - 118);
    addPlatform(2928, 4, scene.floorY - 68);
    addFloor(3104, 288);
    addWaterBasin(3392, 640);
    addPlatform(3520, 3, scene.floorY - 76);
    addPlatform(3744, 3, scene.floorY - 104);
    addFloor(4032, 320);

    addFloor(4352, 1088);
    addPlatform(4544, 4, scene.floorY - 96);
    addPlatform(4832, 4, scene.floorY - 104);
    addPlatform(5152, 3, scene.floorY - 78);
    addPlatform(5280, 3, scene.floorY - 112);
    addWaterBasin(5440, 544);
    addPlatform(5568, 3, scene.floorY - 82);
    addPlatform(5760, 3, scene.floorY - 108);
    addFloor(5984, 816);

    // Mur, échelle, levier et sortie
    const wallTopY = scene.floorY - 128;
    for (let x = 6208; x < 6272; x += 32) {
      scene.platforms.create(x + 16, wallTopY + 16, 'rock_top');
      for (let y = wallTopY + 32; y < scene.floorY; y += 32) {
        scene.add.image(x + 16, y + 16, 'rock_deep').setDepth(5);
      }
    }

    scene.ladderZone = new Phaser.Geom.Rectangle(6145, wallTopY - 44, 92, 196);
    for (let y = wallTopY; y < scene.floorY; y += 32) {
      scene.add.image(6190, y + 16, 'ladder_step').setDepth(9);
    }

    const switchX = 6240;
    const switchY = wallTopY - 14;
    scene.levelState.doorSwitch = scene.add.image(switchX, switchY, 'switch_off').setDepth(10);

    // Badge HD lisible au-dessus du levier
    scene.levelState.switchBadge = makeHDPanel(scene, switchX, switchY - 28, 86, 24, {
      topColor: '#25194a',
      bottomColor: '#110a26',
      borderColor: '#ffbe0b',
      borderWidth: 1.8,
      radius: 8,
      alpha: 0.96,
      innerGlow: false
    }).setDepth(11);

    scene.levelState.switchPrompt = makeSharpText(
      scene, switchX, switchY - 28, scene.isMobile ? 'ACTION' : 'E / □',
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
        scene.levelState.switchBadge = makeHDPanel(scene, switchX, switchY - 28, 92, 24, {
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

    const doorY = scene.floorY - 60;
    scene.levelState.secretDoor = scene.add.image(6560, doorY, 'cave_door_closed').setDepth(8);
    scene.levelState.doorGlow = scene.add.circle(6560, doorY, 52, 0x72efdd, 0.14).setDepth(7).setVisible(false);

    for (let x = 6600; x < scene.worldWidth; x += 32) {
      scene.add.image(x + 16, 16, 'rock_top').setDepth(6);
      for (let y = 32; y < scene.floorY; y += 32) {
        scene.add.image(x + 16, y + 16, 'rock_deep').setDepth(6);
      }
    }

    // Lucioles de l'acte 2
    scene.levelState.act2Fireflies = [];
    for (let i = 0; i < 42; i++) {
      const fx = Phaser.Math.Between(2080, 6450);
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
    for (let i = 0; i < 65; i++) {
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
    scene.levelState.celesNPC = fitSpriteHeight(
      scene.physics.add.sprite(2120, scene.floorY - 32, 'celes', 0).setImmovable(true).setDepth(10),
      HERO_TARGET_H
    );
    scene.levelState.celesNPC.body.allowGravity = false;

    scene.levelState.galatheaNPC = fitSpriteHeight(
      scene.physics.add.sprite(4220, scene.floorY - 32, 'galathea', 0).setImmovable(true).setDepth(10),
      HERO_TARGET_H
    );
    scene.levelState.galatheaNPC.body.allowGravity = false;

    scene.levelState.brutus = fitSpriteHeight(
      scene.physics.add.sprite(2620, scene.floorY - 50, 'brutus', 0).setDepth(11),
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
    const brutus = scene.levelState.brutus;
    if (!brutus) return;
    if (scene.currentAct === 2) {
      brutus.setPosition(2620, scene.floorY - 50);
      brutus.setFlipX(true);
      scene.levelState.brutusDir = -1;
      scene.levelState.brutusState = 'pursuit';
      scene.levelState.brutusBlindTimer = 0;
      scene.levelState.brutusStunTimer = 0;
    } else if (scene.currentAct === 3) {
      brutus.setPosition(4960, scene.floorY - 50);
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
    if (!isDialogueOnly) {
      const actionKeyLabel = scene.isMobile ? 'Bouton ACTION' : 'Touche E / □';

      if (scene.currentAct === 1 && scene.player.x >= 2070) {
        scene.currentAct = 2;
        scene.checkpoint = { x: 2150, y: scene.floorY - 60 };

        scene.levelState.celesNPC.setVisible(false);
        scene.applyHeroScaleAndHitbox('celes');
        scene.player.setPosition(2150, scene.floorY - 60);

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
        brutus.setPosition(2620, scene.floorY - 50);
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

      if (scene.currentAct === 2 && scene.player.x >= 4170) {
        scene.currentAct = 3;
        scene.checkpoint = { x: 4250, y: scene.floorY - 60 };

        scene.levelState.galatheaNPC.setVisible(false);
        scene.applyHeroScaleAndHitbox('galathea');
        scene.player.setPosition(4250, scene.floorY - 60);

        scene.setActionButtonVisible(true);
        scene.heroPortrait.setFrame(1);
        scene.heroNameText.setText('GALATHEA — Ch.1 Niv.1').setColor('#72efdd');
        scene.objectiveText.setText(`${actionKeyLabel} : Lance ta chaussure sur cet abominable homme des cavernes !`);

        const brutus = scene.levelState.brutus;
        brutus.setPosition(4960, scene.floorY - 50);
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

      if (scene.levelState.doorOpen && scene.player.x >= 6535) {
        sfx.victory();
        scene.scene.start('VictoryScene', { levelId: scene.levelId });
      }
    }

    // Mise à jour de Brutus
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

      // 1. Si le joueur est sur la même plateforme et qu'il y a du sol devant, Brutus vise le joueur
      if (Math.abs(dx) > 16 && Math.abs(dx) < 420 && dy < 110) {
        const desiredDir = dx < 0 ? -1 : 1;
        const probeX = brutus.x + desiredDir * 34;
        const probeY = brutus.body.bottom + 8;
        if (typeof scene.hasGroundAt !== 'function' || scene.hasGroundAt(probeX, probeY)) {
          scene.levelState.brutusDir = desiredDir;
        }
      }

      // 2. Détection de trou ou de mur devant les pieds -> demi-tour immédiat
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

      // 3. Déplacement fluide
      const finalDir = scene.levelState.brutusDir;
      brutus.setFlipX(finalDir < 0);
      brutus.setVelocityX(finalDir * speed);
      brutus.anims.play('brutus_charge', true);
    }
  }
});
