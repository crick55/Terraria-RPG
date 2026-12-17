// =========================================================
// NIVEAU 2 : VOL EN COCCINELLE VERS LE PALAIS DE TERRARIA
// =========================================================
registerLevel({
  id: 'level2',
  order: 2,
  menuLabel: 'Niveau 2 : Vol en coccinelle',
  unlocked: false,
  worldWidth: 20500,
  worldHeight: 480,
  floorY: 446,
  spawn: { x: 185, y: 245 },
  checkpoint: { x: 185, y: 245 },
  initialHero: 'timio',
  initialPortrait: 0,
  hudTitle: 'TIMIO',
  initialObjective: 'Rejoins le Palais à dos de coccinelle !',
  showActionOnStart: false,
  hasDarkness: false,

  
  // Options moteur pour le vol libre & barre de progression unifiée
  noDefaultBg: true,
  noCameraFollow: true,
  customMovement: true,
  showProgressBar: true,
  victoryBgKey: 'terraria_bg',
  progressIcons: { start: 'hud_mini_ladybug', end: 'hud_mini_palace' },

  intro: {
    header: 'NIVEAU 2 : VOL EN COCCINELLE',
    text: "À la sortie de la grotte, le vieil Octavius surgit sur Esibela, sa coccinelle géante.\nAlors que Brutus rugit derrière eux, Timio rate son saut du haut de la falaise et est rattrapé in extremis en plein vol !\nCap sur le Palais de Terraria à dos de coccinelle !",
    enterLabel: '▶ PRENDRE L’ENVOL'
  },

  victory: {
    title: 'ARRIVÉE AU PALAIS DE TERRARIA !',
    text: "Après un vol spectaculaire au-dessus des rivières cristallines et des arbres en fleurs, Timio, Galathea et Célès posent leurs coccinelles devant un splendide palais d'or et d'ivoire.",
    replayLabel: '↺ REJOUER LE VOL'
  },

  preload(scene) {
    if (!scene.cache.audio.exists('bgm_volcoccinelle')) {
      scene.load.audio('bgm_volcoccinelle', './images/jeu/level2/volcoccinelle.mp3');
    }
  },

  buildLevel(scene) {
    scene.events.once('shutdown', () => stopLevel2LadybugMusic());
    scene.events.once('destroy', () => stopLevel2LadybugMusic());

    // 1. Chargement des textures du niveau (icônes HUD incluses avant createHUD)
    this.ensureFlightTextures(scene);

    // 2. Arrière-plan zoomé (x1.32) pour garantir un défilement horizontal et vertical marqué
    const bgTexObj = scene.textures.exists('terraria_bg') ? scene.textures.get('terraria_bg') : null;
    const bgImg = bgTexObj ? bgTexObj.getSourceImage() : null;

    if (bgImg && bgImg.width > 0 && bgImg.height > 0 && bgTexObj.key !== '__MISSING') {
      const zoomFactor = 1.32;
      const baseScale = Math.max(GAME_WIDTH / bgImg.width, GAME_HEIGHT / bgImg.height);
      const bgScale = baseScale * zoomFactor;
      const renderedWidth = bgImg.width * bgScale;
      const renderedHeight = bgImg.height * bgScale;

      scene.levelState.bgPanRangeX = Math.max(120, renderedWidth - GAME_WIDTH);
      scene.levelState.bgPanRangeY = Math.max(0, renderedHeight - GAME_HEIGHT);
      scene.levelState.skyBg = scene.add.image(0, -scene.levelState.bgPanRangeY * 0.5, 'terraria_bg')
        .setOrigin(0, 0)
        .setScale(bgScale)
        .setScrollFactor(0)
        .setDepth(1);
    } else {
      scene.levelState.bgPanRangeX = 0;
      scene.levelState.bgPanRangeY = 0;
      scene.levelState.skyBg = scene.add.tileSprite(0, 0, GAME_WIDTH, GAME_HEIGHT, 'terraria_sky_fallback')
        .setOrigin(0, 0)
        .setScrollFactor(0)
        .setDepth(1);
    }

    // 3. Variables d'état du vol (~1 min 20 au total)
    scene.levelState.scrollX = 0;
    scene.levelState.flightSpeed = 225;
    scene.levelState.spawnTimer = 1700;
    scene.levelState.waveCount = 0;
    scene.levelState.arrived = false;
    scene.levelState.palaceX = scene.worldWidth - 360;

    scene.levelState.hazards = scene.physics.add.group();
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

    // Timio sur Coccinelle (4 frames — rendu pixel art net)
    const timioRawTex = scene.textures.exists('timio_coccinelle_raw') ? scene.textures.get('timio_coccinelle_raw') : null;
    if (timioRawTex && timioRawTex.key !== '__MISSING' && !scene.textures.exists('timio_coccinelle')) {
      const src = timioRawTex.getSourceImage();
      if (src && src.width > 0 && src.height > 0) {
        scene.textures.addSpriteSheet('timio_coccinelle', src, {
          frameWidth: Math.max(1, Math.floor(src.width / 4)),
          frameHeight: Math.max(1, Math.floor(src.height))
        });
        scene.textures.get('timio_coccinelle').setFilter(Phaser.Textures.FilterMode.NEAREST);
      }
    }

    // Coccinelles sauvages (3 lignes x 3 frames = 9 frames — rendu pixel art net)
    const wildRawTex = scene.textures.exists('wild_ladybugs_sheet') ? scene.textures.get('wild_ladybugs_sheet') : null;
    if (wildRawTex && wildRawTex.key !== '__MISSING' && !scene.textures.exists('wild_ladybugs')) {
      const src = wildRawTex.getSourceImage();
      if (src && src.width > 0 && src.height > 0) {
        scene.textures.addSpriteSheet('wild_ladybugs', src, {
          frameWidth: Math.max(1, Math.floor(src.width / 3)),
          frameHeight: Math.max(1, Math.floor(src.height / 3))
        });
        scene.textures.get('wild_ladybugs').setFilter(Phaser.Textures.FilterMode.NEAREST);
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
      scene.textures.get('wild_ladybug_fallback').setFilter(Phaser.Textures.FilterMode.NEAREST);
    }

    g.destroy();

    // Mini-icônes HD supersamplées (48x48 -> affichées en 22x22) pour la barre de distance
    if (!scene.textures.exists('hud_mini_ladybug')) {
      const c = document.createElement('canvas');
      c.width = 48;
      c.height = 48;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2);

      // Carapace rouge
      ctx.beginPath();
      ctx.ellipse(11, 12, 8.5, 7, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#e63946';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#140d1f';
      ctx.stroke();

      // Tête noire à droite
      ctx.beginPath();
      ctx.arc(18.5, 12, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = '#140d1f';
      ctx.fill();

      // Points noirs + reflet
      ctx.fillStyle = '#140d1f';
      ctx.beginPath(); ctx.arc(8, 9.5, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(12.5, 9, 1.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(9.5, 14.5, 1.5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath(); ctx.ellipse(9, 7.5, 2.5, 1.2, -0.3, 0, Math.PI * 2); ctx.fill();

      scene.textures.addCanvas('hud_mini_ladybug', c);
    }

    if (!scene.textures.exists('hud_mini_palace')) {
      const c = document.createElement('canvas');
      c.width = 48;
      c.height = 48;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2);

      // Tours latérales ivoire & or
      ctx.fillStyle = '#f8edeb';
      ctx.strokeStyle = '#3d2c00';
      ctx.lineWidth = 1.5;
      ctx.fillRect(3, 10, 4, 11);
      ctx.strokeRect(3, 10, 4, 11);
      ctx.fillRect(17, 10, 4, 11);
      ctx.strokeRect(17, 10, 4, 11);

      // Corps central du palais
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(7, 8, 10, 13);
      ctx.strokeRect(7, 8, 10, 13);

      // Dôme central doré
      ctx.beginPath();
      ctx.moveTo(6, 8);
      ctx.quadraticCurveTo(12, 1, 18, 8);
      ctx.closePath();
      ctx.fillStyle = '#ffb703';
      ctx.fill();
      ctx.stroke();

      // Flèche & porte turquoise
      ctx.beginPath();
      ctx.moveTo(12, 1);
      ctx.lineTo(12, 4);
      ctx.stroke();

      ctx.fillStyle = '#72efdd';
      ctx.fillRect(10, 14, 4, 7);

      scene.textures.addCanvas('hud_mini_palace', c);
    }

    // Oiseau lisse haute résolution (3 frames d'animation des ailes : haut / milieu / bas)
    if (!scene.textures.exists('terraria_bird_sheet')) {
      const fw = 128;
      const fh = 96;
      const canvas = document.createElement('canvas');
      canvas.width = fw * 3;
      canvas.height = fh;
      const ctx = canvas.getContext('2d');

      const drawBirdFrame = (frameIdx) => {
        const ox = frameIdx * fw;
        ctx.save();
        ctx.translate(ox, 0);

        // Aile arrière (plus sombre pour le relief)
        ctx.save();
        ctx.beginPath();
        if (frameIdx === 0) {
          ctx.moveTo(64, 46);
          ctx.quadraticCurveTo(78, 10, 98, 14);
          ctx.quadraticCurveTo(86, 36, 76, 48);
        } else if (frameIdx === 1) {
          ctx.moveTo(64, 48);
          ctx.quadraticCurveTo(80, 32, 96, 36);
          ctx.quadraticCurveTo(84, 46, 75, 50);
        } else {
          ctx.moveTo(64, 52);
          ctx.quadraticCurveTo(78, 72, 94, 70);
          ctx.quadraticCurveTo(84, 58, 75, 52);
        }
        ctx.closePath();
        ctx.fillStyle = '#1d4e89';
        ctx.fill();
        ctx.restore();

        // Queue effilée en plumes dorées/bleues
        ctx.beginPath();
        ctx.moveTo(86, 48);
        ctx.lineTo(120, 35);
        ctx.lineTo(112, 49);
        ctx.lineTo(122, 60);
        ctx.lineTo(86, 55);
        ctx.closePath();
        const tailGrad = ctx.createLinearGradient(86, 48, 122, 48);
        tailGrad.addColorStop(0, '#0077b6');
        tailGrad.addColorStop(1, '#48cae4');
        ctx.fillStyle = tailGrad;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#072540';
        ctx.stroke();

        // Corps profilé
        ctx.beginPath();
        ctx.moveTo(32, 48);
        ctx.bezierCurveTo(44, 34, 76, 36, 92, 49);
        ctx.bezierCurveTo(76, 64, 44, 65, 32, 48);
        ctx.closePath();
        const bodyGrad = ctx.createLinearGradient(45, 35, 65, 65);
        bodyGrad.addColorStop(0, '#00b4d8');
        bodyGrad.addColorStop(0.55, '#0096c7');
        bodyGrad.addColorStop(1, '#caf0f8');
        ctx.fillStyle = bodyGrad;
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#072540';
        ctx.stroke();

        // Tête et huppe élégante
        ctx.beginPath();
        ctx.arc(33, 45, 13, 0, Math.PI * 2);
        ctx.fillStyle = '#0096c7';
        ctx.fill();
        ctx.stroke();

        // Plume de huppe
        ctx.beginPath();
        ctx.moveTo(36, 33);
        ctx.quadraticCurveTo(48, 22, 56, 26);
        ctx.quadraticCurveTo(47, 32, 41, 36);
        ctx.closePath();
        ctx.fillStyle = '#ffd166';
        ctx.fill();
        ctx.stroke();

        // Bec doré
        ctx.beginPath();
        ctx.moveTo(21, 42);
        ctx.lineTo(7, 47);
        ctx.lineTo(22, 51);
        ctx.closePath();
        ctx.fillStyle = '#ffb703';
        ctx.fill();
        ctx.stroke();

        // Œil expressif
        ctx.beginPath();
        ctx.arc(29, 43, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(28.2, 43, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#090717';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(27.5, 42.2, 0.8, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Aile avant articulée
        ctx.beginPath();
        if (frameIdx === 0) {
          ctx.moveTo(52, 47);
          ctx.bezierCurveTo(56, 16, 78, 8, 92, 16);
          ctx.bezierCurveTo(84, 34, 74, 45, 68, 50);
        } else if (frameIdx === 1) {
          ctx.moveTo(52, 48);
          ctx.bezierCurveTo(64, 34, 86, 34, 98, 42);
          ctx.bezierCurveTo(84, 52, 72, 53, 66, 52);
        } else {
          ctx.moveTo(52, 50);
          ctx.bezierCurveTo(58, 76, 78, 86, 90, 78);
          ctx.bezierCurveTo(82, 62, 74, 54, 68, 50);
        }
        ctx.closePath();
        const wingGrad = ctx.createLinearGradient(52, 15, 90, 80);
        wingGrad.addColorStop(0, '#90e0ef');
        wingGrad.addColorStop(0.5, '#48cae4');
        wingGrad.addColorStop(1, '#ffd166');
        ctx.fillStyle = wingGrad;
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#072540';
        ctx.stroke();

        ctx.restore();
      };

      drawBirdFrame(0);
      drawBirdFrame(1);
      drawBirdFrame(2);

      scene.textures.addSpriteSheet('terraria_bird_sheet', canvas, {
        frameWidth: fw,
        frameHeight: fh
      });
    }

    // Animations
    if (scene.textures.exists('timio_coccinelle') && !scene.anims.exists('timio_coccinelle_fly')) {
      scene.anims.create({
        key: 'timio_coccinelle_fly',
        frames: scene.anims.generateFrameNumbers('timio_coccinelle', { start: 0, end: 3 }),
        frameRate: 11,
        repeat: -1
      });
    }

    if (scene.textures.exists('terraria_bird_sheet') && !scene.anims.exists('terraria_bird_fly')) {
      scene.anims.create({
        key: 'terraria_bird_fly',
        frames: [
          { key: 'terraria_bird_sheet', frame: 0 },
          { key: 'terraria_bird_sheet', frame: 1 },
          { key: 'terraria_bird_sheet', frame: 2 },
          { key: 'terraria_bird_sheet', frame: 1 }
        ],
        frameRate: 9,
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

  onAfterPlayerCreate(scene) {
    scene.player.body.allowGravity = false;
    scene.player.setCollideWorldBounds(false);
    scene.player.setDepth(12);

    const hasCombinedSprite = scene.textures.exists('timio_coccinelle');

    if (hasCombinedSprite) {
      scene.player.setTexture('timio_coccinelle', 0);
      // Agrandi à 165 px de haut pour une meilleure visibilité en vol
      fitSpriteHeight(scene.player, 165);
      const w = Math.max(32, scene.player.width);
      const h = Math.max(32, scene.player.height);
      scene.player.body.setSize(w * 0.52, h * 0.52);
      scene.player.body.setOffset(w * 0.24, h * 0.26);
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
    });
  },

  onStart(scene) {
    startLevel2LadybugMusic(scene);
    scene.updateLevelProgress(0, 'hud_mini_ladybug', 'hud_mini_palace');
    scene.startDialogue([
      { speaker: 'GALATHEA', portraitFrame: 1, color: '#72efdd', text: "Timio ! Tu nous as fait une peur bleue au-dessus de la falaise ! Heureusement qu'Octavius t'a rattrapé en plein vol !" },
      { speaker: 'OCTAVIUS', portraitFrame: 0, color: '#ffe66d', text: "Accroche-toi bien à ta coccinelle, jeune homme ! Nous mettons le cap sur la Cité de Terraria." },
      { speaker: 'TIMIO', portraitFrame: 0, color: '#c4b0ff', text: "On dirait un remake d'Arthur et les Minimoys... Attention aux autres coccinelles et aux oiseaux !" }
    ]);
  },

  spawnObstacleWave(scene, progress) {
    const spawnX = scene.levelState.scrollX + GAME_WIDTH + 90;
    if (spawnX >= scene.levelState.palaceX - 850) return;

    scene.levelState.waveCount += 1;

    const allowBirds = progress >= 0.20;
    const birdChance = Math.min(0.45, Math.max(0, (progress - 0.20) * 0.6));
    const isBird = allowBirds && ((scene.levelState.waveCount % 4 === 0) || Math.random() < birdChance);

    const laneY = Phaser.Math.Between(118, 405);
    const speedScale = 0.75 + progress * 0.55;

    if (isBird) {
      const bird = scene.levelState.hazards.create(spawnX, laneY, 'terraria_bird_sheet', 0).setDepth(11);
      bird.anims.play('terraria_bird_fly', true);
      fitSpriteHeight(bird, 68);
      const bw = Math.max(24, bird.width);
      const bh = Math.max(24, bird.height);
      bird.body.allowGravity = false;
      bird.body.setSize(bw * 0.62, bh * 0.44);
      bird.body.setOffset(bw * 0.16, bh * 0.28);
      bird.setData('type', 'bird');
      bird.setData('baseY', laneY);
      bird.setData('phase', Math.random() * Math.PI * 2);
      bird.setData('ampY', 16 + progress * 14);
      bird.setData('speedX', -Phaser.Math.Between(115, 160) * speedScale);
    } else if (scene.textures.exists('wild_ladybugs')) {
      const colors = ['orange', 'green', 'violet'];
      const chosenColor = colors[scene.levelState.waveCount % colors.length];

      const bug = scene.levelState.hazards.create(spawnX, laneY, 'wild_ladybugs').setDepth(11);
      bug.anims.play('wild_fly_' + chosenColor, true);
      // Retournée horizontalement pour voler tête vers la gauche
      bug.setFlipX(true);
      fitSpriteHeight(bug, 88);

      const bw = Math.max(24, bug.width);
      const bh = Math.max(24, bug.height);
      bug.body.allowGravity = false;
      bug.body.setSize(bw * 0.56, bh * 0.50);
      bug.body.setOffset(bw * 0.22, bh * 0.26);
      bug.setData('type', 'ladybug');
      bug.setData('baseY', laneY);
      bug.setData('phase', Math.random() * Math.PI * 2);
      bug.setData('ampY', 10 + progress * 10);
      bug.setData('speedX', -Phaser.Math.Between(50, 90) * speedScale);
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
    syncLevel2LadybugMusicState();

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

    // Défilement panoramique continu (droite -> gauche) + léger décalage vertical selon l'altitude
    if (scene.levelState.skyBg) {
      if (scene.levelState.bgPanRangeX > 0) {
        scene.levelState.skyBg.x = -scene.levelState.bgPanRangeX * progress;
        if (scene.levelState.bgPanRangeY > 0 && scene.player) {
          const altRatio = Phaser.Math.Clamp((scene.player.y - 110) / (415 - 110), 0, 1);
          scene.levelState.skyBg.y = -scene.levelState.bgPanRangeY * altRatio;
        }
      } else {
        scene.levelState.skyBg.tilePositionX = scene.levelState.scrollX * 0.25;
      }
    }

    // Mise à jour de la barre de progression du HUD unifié
    scene.updateLevelProgress(progress);

    // Vitesse progressive pour un vol nerveux d'environ 1 min 20
    const currentScrollSpeed = scene.levelState.flightSpeed + progress * 55;
    scene.levelState.scrollX = Math.min(
      scene.worldWidth - GAME_WIDTH,
      scene.levelState.scrollX + currentScrollSpeed * dt
    );

    const left = controls.left || (scene.cursors && scene.cursors.left.isDown);
    const right = controls.right || (scene.cursors && scene.cursors.right.isDown);
    const up = controls.up || (scene.cursors && scene.cursors.up.isDown);
    const down = controls.down || (scene.cursors && scene.cursors.down.isDown);

    const moveSpeedX = 265;
    const moveSpeedY = 245;
    let vx = currentScrollSpeed;
    let vy = 0;

    if (left) vx -= moveSpeedX;
    if (right) vx += moveSpeedX;
    if (up) vy -= moveSpeedY;
    if (down) vy += moveSpeedY;

    const minX = scene.levelState.scrollX + 92;
    const maxX = scene.levelState.scrollX + GAME_WIDTH - 105;
    const minY = 112;
    const maxY = 415;

    let nextX = Phaser.Math.Clamp(scene.player.x + vx * dt, minX, maxX);
    let nextY = Phaser.Math.Clamp(scene.player.y + vy * dt, minY, maxY);

    scene.player.setPosition(nextX, nextY);
    scene.player.setVelocity(0, 0);
    scene.lastSafePosition = { x: nextX, y: nextY };
    scene.checkpoint = { x: nextX, y: nextY };

    scene.cameras.main.stopFollow();
    scene.cameras.main.scrollX = scene.levelState.scrollX;

    syncMount();

    // Apparition progressive des obstacles
    scene.levelState.spawnTimer -= delta;
    if (scene.levelState.spawnTimer <= 0) {
      this.spawnObstacleWave(scene, progress);
      scene.levelState.spawnTimer = Math.max(980, 1950 - progress * 970);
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
      stopLevel2LadybugMusic();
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

// =========================================================
// MUSIQUE MP3 DU NIVEAU 2 (images/jeu/level2/volcoccinelle.mp3)
// =========================================================
let level2Mp3Sound = null;

function stopLevel2LadybugMusic() {
  if (level2Mp3Sound) {
    try {
      level2Mp3Sound.stop();
      level2Mp3Sound.destroy();
    } catch (e) {}
    level2Mp3Sound = null;
  }
}

function syncLevel2LadybugMusicState() {
  if (!level2Mp3Sound || typeof sfx === 'undefined') return;
  const shouldMute = !!sfx.bgmMuted;
  const vol = typeof sfx.bgmVolume === 'number' ? sfx.bgmVolume : 1;
  const targetVol = shouldMute ? 0 : 0.45 * vol;
  if (level2Mp3Sound.mute !== shouldMute) {
    level2Mp3Sound.setMute(shouldMute);
  }
  if (level2Mp3Sound.volume !== targetVol) {
    level2Mp3Sound.setVolume(targetVol);
  }
  if (sfx.bgmPaused && level2Mp3Sound.isPlaying) {
    level2Mp3Sound.pause();
  } else if (!sfx.bgmPaused && level2Mp3Sound.isPaused) {
    level2Mp3Sound.resume();
  }
}

function startLevel2LadybugMusic(sceneRef = null) {
  const activeScene =
    sceneRef ||
    (typeof game !== 'undefined' && game && game.scene
      ? game.scene.getScene('LevelPlayScene') || game.scene.getScenes(true)[0]
      : null);

  if (!activeScene || !activeScene.sound) return;
  if (!activeScene.cache.audio.exists('bgm_volcoccinelle')) return;

  if (level2Mp3Sound && (level2Mp3Sound.isPlaying || level2Mp3Sound.isPaused)) {
    syncLevel2LadybugMusicState();
    return;
  }

  stopLevel2LadybugMusic();

  if (typeof sfx !== 'undefined') {
    if (sfx.bgmTimer) {
      clearInterval(sfx.bgmTimer);
      sfx.bgmTimer = null;
    }
    sfx.currentTrack = 'level2';
    sfx.bgmPaused = false;
  }

  const isMuted = typeof sfx !== 'undefined' && sfx.bgmMuted;
  const vol = typeof sfx !== 'undefined' && typeof sfx.bgmVolume === 'number' ? sfx.bgmVolume : 1;
  const targetVol = isMuted ? 0 : 0.45 * vol;

  level2Mp3Sound = activeScene.sound.add('bgm_volcoccinelle', {
    loop: true,
    volume: targetVol
  });
  level2Mp3Sound.play();
}

if (typeof sfx !== 'undefined' && !sfx.__level2Patched) {
  sfx.__level2Patched = true;
  const _origStartBGM = sfx.startBGM.bind(sfx);
  const _origStopBGM = sfx.stopBGM.bind(sfx);

  sfx.startBGM = function (trackId) {
    if (trackId === 'level2') {
      _origStopBGM();
      startLevel2LadybugMusic();
      return;
    }
    stopLevel2LadybugMusic();
    _origStartBGM(trackId);
  };

  sfx.stopBGM = function () {
    stopLevel2LadybugMusic();
    _origStopBGM();
  };
}
