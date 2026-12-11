// =========================================================
// NIVEAU 3 : ARÈNE D'ENTRAÎNEMENT & CHOIX DU HÉROS
// =========================================================
registerLevel({
  id: 'level3',
  order: 3,
  useDefinitiveHeroes: true,
  menuLabel: "Niveau 3 : L'arène d'entraînement",
  hudTitle: 'TIMIO — Niv.3',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: 'Choisis ton héros puis repousse les vagues de soldats !',
  maxLives: 3,
  worldWidth: 854,
  worldHeight: 480,
  floorY: 374,
  noCameraFollow: true,
  cameraZoom: 1,
  spawn: { x: 427, y: 294 },

  intro: {
    header: 'NIVEAU 3 : LA SALLE D\'ENTRAÎNEMENT',
    text: "Le Grand Maître t'invite à rejoindre l'arène d'entraînement du palais.\nChoisis le héros de ton choix et affronte des vagues de soldats pour éprouver tes nouvelles armes !",
    enterLabel: '▶ REJOINDRE L\'ARÈNE'
  },

  cutscenes: [
    {
      title: 'LA BIBLIOTHÈQUE — LE GRAND MAÎTRE',
      imageKey: 'cine_grand_maitre',
      imagePath: './images/jeu/level3/cinematique_grand_maitre.jpeg',
      lines: [
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Enfin vous voilà, mes enfants... Bienvenue dans la cité de Terraria. Vous venez de la Terre, n'est-ce pas ?"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Vous... vous nous attendiez ?! On n'a jamais voulu vous envahir, on veut juste rentrer chez nous !"
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Je sais que c'est la carte ancienne qui vous a menés ici. Hélas, Icy, la reine d'Omega, nous a dérobé le Cristal d'Obsidienne..."
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Sans lui, un dôme magique nous retient prisonniers. En retrouvant les 4 fragments du Codex, vous pourrez nous aider."
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Je vous présente Griffin ! Experte en magie et en survie, elle connaît presque tous les secrets de Terraria. Le devoir m'appelle !"
        },
        {
          speaker: 'NARRATION',
          color: '#d8cbff',
          text: "Émerveillés par la pièce, Galathéa touche un livre qui lui souffle de la suie au visage. Ses amis se retiennent de rire."
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Ça commence bien !"
        },
        {
          speaker: 'GRIFFIN',
          portraitKey: 'griffin_portrait',
          color: '#ffd166',
          text: "On va vous proposer de choisir un objet magique, mais choisissez bien, vous ne pourrez en avoir qu'un chacun !"
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Bon les amis, je vous propose qu'on prenne quelques minutes pour y réfléchir !"
        }
      ]
    },
    {
      title: 'LA SALLE DES RELIQUES — ISEULT & CATALINA',
      imageKey: 'cine_armes',
      lines: [
        {
          speaker: 'NARRATION',
          color: '#d8cbff',
          text: "Conduits dans une salle encore plus belle, ils découvrent trois jeunes femmes. L'une s'avance vers Galathéa, tandis qu'Iseult rejoint Célès."
        },
        {
          speaker: 'ISEULT',
          portraitKey: 'iseult_portrait',
          color: '#e0aaff',
          text: "Spécialiste de l'âme et de l'esprit, je te propose ceci : la dague de vérité, le bracelet de l'esprit, ou le diadème de raison."
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Le choix n'est pas simple du tout... Je choisis le bracelet."
        },
        {
          speaker: 'GRIFFIN',
          portraitKey: 'griffin_portrait',
          color: '#ffd166',
          text: "Tu as le choix entre un collier qui te permet de comprendre le langage de la faune, un talisman pour devenir invisible ou des graines de lumière pour vaincre des monstres de l'ombre."
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Je choisis le collier qui permet de comprendre la faune ! J'adore les animaux, surtout les cerfs !"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Catalina s'approche de moi avec un seul objet ? Mais pourquoi qu'un seul ? C'est de la triche !"
        },
        {
          speaker: 'CATALINA',
          portraitKey: 'catalina_portrait',
          color: '#72efdd',
          text: "La Pierre de l'Esprit : voir et contrôler ce qui nous entoure. Elle vaut plus que votre vie, prenez-en soin !"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Ah d'accord, ça me va du coup... vu que j'ai pas trop le choix... mais ça a l'air sympa cette petite pierre blanche."
        },
        {
          speaker: 'NARRATION',
          color: '#d8cbff',
          text: "Catalina pose la pierre sur le front de Timio : une lumière bleue et blanche envahit la pièce, puis la pierre disparaît de sa main."
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Euuuh, elle est où la pierre ?... Elle est... en moi ? Coooooooool, comme ça je la perdrais pas."
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Wahou, cette arbalète est superbe ! Et promis, je mets de vraies bottes avant l'expédition !"
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Je prends la dague. Mes ennemis n'auront qu'à bien se tenir !"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Je prends les chaînes aux pointes serties de rubis ! Je vais pouvoir les attaquer ou me balancer à la Spider-Man !"
        }
      ]
    }
  ],

  buildLevel(scene) {
    buildLevel3WeaponsTextures(scene);

    const st = scene.levelState;
    st.enemyGround = scene.physics.add.staticGroup();

    // Sol compact de l'arène (2 rangées au lieu de 3 pour éviter un bloc trop épais en bas)
    for (let x = 0; x < scene.worldWidth + 32; x += 32) {
      scene.platforms.create(x + 16, scene.floorY + 16, 'rock_top');
      scene.platforms.create(x + 16, scene.floorY + 48, 'rock_deep');
      st.enemyGround.create(x + 16, scene.floorY + 16, 'rock_top').setVisible(false);
    }

    // Deux passerelles one-way surélevées (uniquement pour le joueur, jamais bloquantes pour les soldats)
    [150, 182, 214, 640, 672, 704].forEach((px) => {
      scene.addOneWayPlatform(px, scene.floorY - 102, 'rock_top');
    });

    st.selectedHero = null;
    st.heroChosen = false;
    st.waveIndex = 0;
    st.totalWaves = 3;
    st.waveSpawning = false;
    st.waveCleared = false;
    st.victoryTriggered = false;
    st.lastAttackTime = 0;
    st.enemies = scene.physics.add.group();
    st.projectiles = scene.physics.add.group();
    st.chainGraphics = null;
    st.chainTipSprite = null;
  },

  onStart(scene) {
    openHeroSelectionModal(scene);
  },

  onAction(scene) {
    if (!scene.levelState.heroChosen || scene.dialogueActive) return;
    performHeroAttack(scene);
  },

  onUltimate(scene) {
    if (!scene.levelState.heroChosen || scene.dialogueActive) return;
    sfx.locked();
    scene.objectiveText.setText("Les pouvoirs ultimes ne sont pas encore débloqués — utilise ton attaque principale !");
  },

  onUpdate(scene, time, delta, isDialogue) {
    if (isDialogue || !scene.levelState.heroChosen) return;

    const st = scene.levelState;

    // Mise à jour fluide de la chaîne articulée (fouet fin + pointe rubis) depuis la main/poignet
    if (st.chainGraphics || st.chainTipSprite) {
      if (st.activeChainAnimUntil && time < st.activeChainAnimUntil) {
        const dir = st.chainDir || (scene.player.flipX ? -1 : 1);
        const reach = st.chainReach || 138;
        const handX = scene.player.x + dir * (scene.player.body.width * 0.42);
        const handY = scene.player.y + scene.player.body.height * 0.08;

        const totalDuration = 190;
        const remaining = Math.max(0, st.activeChainAnimUntil - time);
        const progress = 1 - Math.min(1, remaining / totalDuration);
        const currentReach = reach * Math.min(1, progress * 1.45);
        const whipAmp = Math.sin(progress * Math.PI) * 14;

        const tipX = handX + dir * currentReach;
        const tipY = handY - Math.sin(progress * Math.PI) * 6;

        drawWhipChain(scene, st.chainGraphics, handX, handY, tipX, tipY, dir, whipAmp);

        if (st.chainTipSprite && st.chainTipSprite.active) {
          st.chainTipSprite.setPosition(tipX, tipY);
          st.chainTipSprite.setFlipX(dir < 0);
          st.chainTipSprite.setAngle(dir * Math.sin(progress * Math.PI) * -10);
        }
      } else {
        clearChainVisual(scene);
      }
    }

    // Nettoyage des projectiles : la dague tombe au sol après sa portée horizontale
    if (st.projectiles) {
      st.projectiles.getChildren().forEach((proj) => {
        if (!proj.active) return;

        if (proj.getData('isDagger')) {
          if (!proj.getData('falling')) {
            const startX = proj.getData('startX') || proj.x;
            const maxCarry = proj.getData('maxCarry') || 210;
            if (Math.abs(proj.x - startX) >= maxCarry) {
              proj.setData('falling', true);
              proj.body.setAllowGravity(true);
              proj.setVelocityX(proj.body.velocity.x * 0.35);
              proj.setVelocityY(-40);
            }
          } else {
            const spinDir = proj.getData('dir') || 1;
            proj.angle += spinDir * 14;
          }
        }

        if (proj.x < -30 || proj.x > scene.worldWidth + 30 || proj.y > scene.floorY + 20) {
          proj.destroy();
        }
      });
    }

    // Déplacement et IA des soldats d'entraînement
    if (st.enemies) {
      st.enemies.getChildren().forEach((enemy) => {
        if (!enemy.active) return;

        // Sécurité anti-passage sous le sol de l'arène
        if (enemy.body && enemy.body.bottom > scene.floorY + 2) {
          const offsetFromBottom = enemy.body.bottom - enemy.y;
          enemy.setY(scene.floorY - offsetFromBottom);
          if (enemy.body.velocity.y > 0) {
            enemy.setVelocityY(0);
          }
        }

        const soldierKey = enemy.getData('soldierKey') || 'recrue';
        const stunUntil = enemy.getData('stunUntil') || 0;
        const hitUntil = enemy.getData('hitUntil') || 0;

        if (time < stunUntil) {
          enemy.setVelocityX(0);
          const stunAnim = `${soldierKey}_stun`;
          if (enemy.anims && scene.anims.exists(stunAnim)) {
            enemy.anims.play(stunAnim, true);
          }
          return;
        }

        if (time < hitUntil) {
          const hitAnim = `${soldierKey}_hit`;
          if (enemy.anims && scene.anims.exists(hitAnim)) {
            enemy.anims.play(hitAnim, true);
          }
          return;
        }

        const dx = scene.player.x - enemy.x;
        const moveSpeed = enemy.getData('speed') || 78;
        if (Math.abs(dx) > 12) {
          enemy.setVelocityX(dx > 0 ? moveSpeed : -moveSpeed);
          enemy.setFlipX(dx < 0);
          const runAnim = `${soldierKey}_run`;
          if (enemy.anims && scene.anims.exists(runAnim)) {
            enemy.anims.play(runAnim, true);
          }
        } else {
          enemy.setVelocityX(0);
          const idleAnim = `${soldierKey}_idle`;
          if (enemy.anims && scene.anims.exists(idleAnim)) {
            enemy.anims.play(idleAnim, true);
          }
        }

        if (Phaser.Geom.Intersects.RectangleToRectangle(scene.player.getBounds(), enemy.getBounds())) {
          const atkAnim = `${soldierKey}_attack`;
          if (enemy.anims && scene.anims.exists(atkAnim)) {
            enemy.anims.play(atkAnim, true);
          }
          scene.respawnAtCheckpoint("Un soldat d'entraînement t'a touché !");
        }
      });
    }

    // Passage à la vague suivante dès que tous les soldats de la vague courante sont vaincus
    const aliveCount = st.enemies ? st.enemies.countActive(true) : 0;
    if (!st.waveSpawning && aliveCount === 0 && st.waveIndex > 0 && st.waveIndex < st.totalWaves && !st.waveCleared) {
      st.waveCleared = true;
      st.waveIndex++;
      scene.objectiveText.setText(`Vague ${st.waveIndex - 1} réussie ! Prépare-toi pour la vague ${st.waveIndex}/${st.totalWaves}...`);
      scene.time.delayedCall(1200, () => {
        if (!scene.sys || !scene.sys.isActive() || scene.isGameOver) return;
        spawnTrainingWave(scene, st.waveIndex);
      });
    } else if (!st.waveSpawning && aliveCount === 0 && st.waveIndex >= st.totalWaves && !st.victoryTriggered) {
      st.victoryTriggered = true;
      scene.playHeroAnim('victory', true);
      sfx.victory();
      scene.time.delayedCall(650, () => {
        if (scene.sys && scene.sys.isActive()) {
          scene.scene.start('VictoryScene', { levelId: 'level3' });
        }
      });
    }
  },

  victory: {
    title: 'ENTRAÎNEMENT RÉUSSI !',
    text: "Tu as repoussé toutes les vagues d'entraînement du palais.\nLe trio est prêt pour la quête des 4 fragments du Codex !",
    replayLabel: '↺ REJOUER L\'ARÈNE'
  }
});

// --- Textures fines & soignées des armes du Niveau 3 ---
function buildLevel3WeaponsTextures(scene) {
  // Pointe à chaîne effilée sertie de rubis (Timio)
  if (!scene.textures.exists('chain_tip_ruby')) {
    const cTip = document.createElement('canvas');
    cTip.width = 34;
    cTip.height = 16;
    const ctx = cTip.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // Anneau de liaison à gauche
    ctx.fillStyle = '#0d0914';
    ctx.fillRect(0, 5, 6, 6);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(1, 6, 4, 4);

    // Lame effilée pointant vers la droite (+X)
    ctx.fillStyle = '#0d0914';
    ctx.beginPath();
    ctx.moveTo(5, 3);
    ctx.lineTo(33, 8);
    ctx.lineTo(5, 13);
    ctx.closePath();
    ctx.fill();

    // Facette supérieure acier clair
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(6, 4);
    ctx.lineTo(30, 8);
    ctx.lineTo(6, 8);
    ctx.closePath();
    ctx.fill();

    // Facette inférieure gris bleuté
    ctx.fillStyle = '#7c8ba1';
    ctx.beginPath();
    ctx.moveTo(6, 8);
    ctx.lineTo(30, 8);
    ctx.lineTo(6, 12);
    ctx.closePath();
    ctx.fill();

    // Rubis rouge vif serti près de la base de la pointe
    ctx.fillStyle = '#26030f';
    ctx.fillRect(8, 5, 6, 6);
    ctx.fillStyle = '#ff1654';
    ctx.fillRect(9, 6, 4, 4);
    ctx.fillStyle = '#ff85a1';
    ctx.fillRect(9, 6, 2, 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(9, 6, 1, 1);

    scene.textures.addCanvas('chain_tip_ruby', cTip);
    scene.textures.get('chain_tip_ruby').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }

  // Carreau d'arbalète (Galathéa) — orienté vers la droite (+X)
  if (!scene.textures.exists('crossbow_bolt')) {
    const cBolt = document.createElement('canvas');
    cBolt.width = 26;
    cBolt.height = 10;
    const ctx = cBolt.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#120e1c';
    ctx.fillRect(1, 3, 18, 4);

    ctx.fillStyle = '#ff758f';
    ctx.fillRect(0, 1, 5, 2);
    ctx.fillRect(0, 7, 5, 2);
    ctx.fillStyle = '#ffd6e0';
    ctx.fillRect(1, 1, 3, 1);
    ctx.fillRect(1, 7, 3, 1);

    ctx.fillStyle = '#b07d4f';
    ctx.fillRect(2, 4, 16, 2);
    ctx.fillStyle = '#deb080';
    ctx.fillRect(2, 4, 16, 1);

    ctx.fillStyle = '#120e1c';
    ctx.beginPath();
    ctx.moveTo(17, 1);
    ctx.lineTo(26, 5);
    ctx.lineTo(17, 9);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(18, 2);
    ctx.lineTo(24, 5);
    ctx.lineTo(18, 5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(18, 5);
    ctx.lineTo(24, 5);
    ctx.lineTo(18, 8);
    ctx.closePath();
    ctx.fill();

    scene.textures.addCanvas('crossbow_bolt', cBolt);
    scene.textures.get('crossbow_bolt').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }

  // Dague de Célès — orientée vers la droite (+X)
  if (!scene.textures.exists('celes_dagger')) {
    const cDag = document.createElement('canvas');
    cDag.width = 24;
    cDag.height = 12;
    const ctx = cDag.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#140c24';
    ctx.fillRect(0, 4, 4, 4);
    ctx.fillStyle = '#e0aaff';
    ctx.fillRect(1, 5, 2, 2);

    ctx.fillStyle = '#4a1d6e';
    ctx.fillRect(3, 5, 4, 2);

    ctx.fillStyle = '#140c24';
    ctx.fillRect(6, 2, 4, 8);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(7, 3, 2, 6);

    ctx.fillStyle = '#140c24';
    ctx.beginPath();
    ctx.moveTo(9, 3);
    ctx.lineTo(24, 6);
    ctx.lineTo(9, 9);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(10, 4);
    ctx.lineTo(22, 6);
    ctx.lineTo(10, 6);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(10, 6);
    ctx.lineTo(22, 6);
    ctx.lineTo(10, 8);
    ctx.closePath();
    ctx.fill();

    scene.textures.addCanvas('celes_dagger', cDag);
    scene.textures.get('celes_dagger').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }
}

function clearChainVisual(scene) {
  const st = scene.levelState;
  if (st.chainGraphics) {
    st.chainGraphics.destroy();
    st.chainGraphics = null;
  }
  if (st.chainTipSprite) {
    st.chainTipSprite.destroy();
    st.chainTipSprite = null;
  }
}

function drawWhipChain(scene, gfx, x0, y0, x1, y1, dir, whipAmp) {
  if (!gfx || !gfx.active) return;
  gfx.clear();

  const totalLen = Math.hypot(x1 - x0, y1 - y0);
  if (totalLen < 6) return;

  const steps = 11;
  for (let i = 0; i < steps; i++) {
    const tA = i / steps;
    const tB = (i + 1) / steps;
    const tMid = (tA + tB) * 0.5;

    // Ondulation en fouet qui s'amplifie vers l'extrémité
    const waveA = Math.sin(tA * Math.PI * 1.5) * whipAmp * tA;
    const waveB = Math.sin(tB * Math.PI * 1.5) * whipAmp * tB;

    const ax = Phaser.Math.Linear(x0, x1, tA);
    const ay = Phaser.Math.Linear(y0, y1, tA) + waveA;
    const bx = Phaser.Math.Linear(x0, x1, tB);
    const by = Phaser.Math.Linear(y0, y1, tB) + waveB;

    const isHorizontalLink = i % 2 === 0;
    const thickness = isHorizontalLink ? 3 : 4.5;

    // Contour sombre net
    gfx.lineStyle(thickness + 2, 0x0d0914, 0.95);
    gfx.beginPath();
    gfx.moveTo(ax, ay);
    gfx.lineTo(bx, by);
    gfx.strokePath();

    // Maillon métallique clair
    gfx.lineStyle(thickness, isHorizontalLink ? 0xcbd5e1 : 0x8fa1b8, 1);
    gfx.beginPath();
    gfx.moveTo(ax, ay);
    gfx.lineTo(bx, by);
    gfx.strokePath();

    // Petit éclat blanc sur le sommet de l'onde
    if (i === Math.floor(steps * 0.65) || tMid > 0.8) {
      gfx.fillStyle(0xffffff, 0.9);
      gfx.fillCircle((ax + bx) * 0.5, (ay + by) * 0.5 - 1, 1.5);
    }
  }
}

// --- Fonctions locales au Niveau 3 ---
function openHeroSelectionModal(scene) {
  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  const group = scene.add.container(0, 0).setScrollFactor(0).setDepth(115);

  const backdrop = scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05030d, 0.86);
  const panel = makeHDPanel(scene, cx, cy, 760, 316, {
    topColor: '#191038',
    bottomColor: '#0b061c',
    borderColor: '#ffbe0b',
    borderWidth: 2.5,
    radius: 16,
    alpha: 0.98
  });

  const title = makeSharpText(scene, cx, cy - 126, "CHOISIS TON HÉROS POUR L'ENTRAÎNEMENT", {
    isTitle: true,
    fontSize: '20px',
    color: '#72efdd'
  }).setOrigin(0.5);

  const choices = [
    {
      key: 'timio',
      frame: 0,
      x: cx - 235,
      name: 'TIMIO',
      weapon: 'Pointes à chaîne',
      range: 'Portée : moyenne',
      power: 'Puissance : forte',
      color: '#72efdd'
    },
    {
      key: 'celes',
      frame: 1,
      x: cx,
      name: 'CÉLÈS',
      weapon: 'Dague',
      range: 'Portée : moyenne',
      power: 'Forte près / moyenne',
      color: '#e0aaff'
    },
    {
      key: 'galathea',
      frame: 2,
      x: cx + 235,
      name: 'GALATHÉA',
      weapon: 'Arbalète',
      range: 'Portée : longue',
      power: 'Tir sûr à distance',
      color: '#ff9ebb'
    }
  ];

  group.add([backdrop, panel, title]);

  choices.forEach((ch) => {
    const card = makeHDPanel(scene, ch.x, cy + 16, 214, 212, {
      topColor: '#25194d',
      bottomColor: '#130c2b',
      borderColor: ch.color,
      borderWidth: 2,
      radius: 12,
      alpha: 0.96
    }).setInteractive({ useHandCursor: true });

    const portrait = fitSpriteHeight(scene.add.sprite(ch.x, cy - 52, 'portraits', ch.frame), 54);
    const nameTxt = makeSharpText(scene, ch.x, cy - 8, ch.name, {
      fontSize: '15px', fontStyle: 'bold', color: ch.color
    }).setOrigin(0.5);

    const detailsTxt = makeSharpText(
      scene,
      ch.x,
      cy + 48,
      `Arme : ${ch.weapon}\n${ch.range}\n${ch.power}`,
      {
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#ffffff',
        align: 'center',
        lineSpacing: 4
      }
    ).setOrigin(0.5);

    card.on('pointerup', () => {
      sfx.init();
      sfx.switchOn();
      group.destroy();
      selectHeroAndStartTraining(scene, ch);
    });

    group.add([card, portrait, nameTxt, detailsTxt]);
  });
}

function selectHeroAndStartTraining(scene, choice) {
  const st = scene.levelState;
  st.selectedHero = choice.key;
  st.heroChosen = true;

  scene.applyHeroScaleAndHitbox(choice.key);
  scene.player.setPosition(scene.levelConfig.spawn.x, scene.levelConfig.spawn.y);
  scene.player.setVelocity(0, 0);

  if (scene.heroNameText) scene.heroNameText.setText(`${choice.name} — Niv.3`);
  if (scene.heroPortrait && scene.textures.exists('portraits')) {
    scene.heroPortrait.setTexture('portraits', choice.frame);
    fitSpriteHeight(scene.heroPortrait, HUD_PORTRAIT_TARGET_H);
  }
  if (scene.setActionButtonVisible) {
    scene.setActionButtonVisible(true);
  }

  st.waveIndex = 1;
  scene.objectiveText.setText(`Vague 1/${st.totalWaves} — ${choice.name} (${choice.weapon}) en action !`);
  spawnTrainingWave(scene, 1);
}

function createTrainingGuard(scene, spawnX, speed, hp, soldierKey = 'recrue') {
  const st = scene.levelState;
  const texKey = scene.textures.exists(soldierKey) ? soldierKey : 'brutus';
  const targetH = typeof SOLDIER_TARGET_H !== 'undefined' ? SOLDIER_TARGET_H : BRUTUS_TARGET_H * 0.92;

  // Positionne le soldat bien au-dessus de scene.floorY pour éviter tout passage sous le sol au spawn
  const spawnY = scene.floorY - targetH * 0.72;
  const guard = st.enemies.create(spawnX, spawnY, texKey, 0);
  fitSpriteHeight(guard, targetH);

  const rawW = Math.max(24, guard.width);
  const rawH = Math.max(32, guard.height);
  if (guard.body) {
    guard.body.setSize(rawW * 0.36, rawH * 0.84);
    guard.body.setOffset(rawW * 0.32, rawH * 0.12);
    guard.body.setGravityY(0);
  }

  guard.setCollideWorldBounds(true);
  guard.setData('soldierKey', texKey);
  guard.setData('hp', hp);
  guard.setData('speed', speed);
  scene.physics.add.collider(guard, st.enemyGround);
  scene.physics.add.collider(guard, scene.platforms);
  return guard;
}

function spawnTrainingWave(scene, waveNum) {
  const st = scene.levelState;
  st.waveSpawning = true;
  st.waveCleared = false;

  const speed = 68 + waveNum * 12;

  if (waveNum === 1) {
    createTrainingGuard(scene, 64, speed, 3, 'recrue');
    scene.objectiveText.setText(`Vague 1/${st.totalWaves} : repousse la recrue de gauche !`);
  } else if (waveNum === 2) {
    createTrainingGuard(scene, scene.worldWidth - 64, speed, 4, 'spearman');
    scene.objectiveText.setText(`Vague 2/${st.totalWaves} : repousse le lancier de droite !`);
  } else {
    createTrainingGuard(scene, 64, speed, 6, 'heavy_guard');
    createTrainingGuard(scene, scene.worldWidth - 64, speed, 5, 'royal_guard');
    scene.objectiveText.setText(`Vague 3/${st.totalWaves} : repousse le garde lourd et le garde royal !`);
  }

  st.waveSpawning = false;
}

function performHeroAttack(scene) {
  const st = scene.levelState;
  const now = scene.time.now;
  const cooldown = st.selectedHero === 'galathea' ? 320 : 280;
  if (now - st.lastAttackTime < cooldown) return;
  st.lastAttackTime = now;

  const dir = scene.player.flipX ? -1 : 1;
  scene.actionAnimLock = true;
  scene.playHeroAnim('action', true);
  scene.time.delayedCall(220, () => {
    scene.actionAnimLock = false;
  });

  // 1. Arbalète de Galathéa : grande portée, tir sûr à distance (1 dmg)
  if (st.selectedHero === 'galathea') {
    sfx.throwShoe();
    const boltTex = scene.textures.exists('crossbow_bolt') ? 'crossbow_bolt' : 'shoe';
    const bolt = st.projectiles.create(scene.player.x + dir * 26, scene.player.y + 4, boltTex);
    bolt.setScale(1.15);
    bolt.setVelocityX(dir * 560);
    bolt.setFlipX(dir < 0);
    bolt.body.setAllowGravity(false);

    scene.physics.add.overlap(bolt, st.enemies, (proj, enemy) => {
      if (!proj.active || !enemy.active) return;
      proj.destroy();
      damageGuard(enemy, 1);
    });
    return;
  }

  // 2. Pointes à chaîne de Timio : portée étendue et articulée, puissance forte (3 dmg CàC / 2 dmg)
  if (st.selectedHero === 'timio') {
    sfx.throwShoe();
    clearChainVisual(scene);

    const reach = 138;
    const closeThreshold = 68;
    const handX = scene.player.x + dir * (scene.player.body.width * 0.42);
    const handY = scene.player.y + scene.player.body.height * 0.08;

    st.activeChainAnimUntil = now + 190;
    st.chainDir = dir;
    st.chainReach = reach;

    st.chainGraphics = scene.add.graphics().setDepth(18);
    const tipTex = scene.textures.exists('chain_tip_ruby') ? 'chain_tip_ruby' : 'chain_tip';
    st.chainTipSprite = scene.add.image(handX + dir * reach, handY, tipTex)
      .setScale(1.15)
      .setFlipX(dir < 0)
      .setDepth(19);

    drawWhipChain(scene, st.chainGraphics, handX, handY, handX + dir * reach, handY, dir, 6);

    const hitCenterX = handX + dir * (reach * 0.58);

    st.enemies.getChildren().forEach((enemy) => {
      if (!enemy.active) return;
      const distToEnemy = Math.abs(enemy.x - scene.player.x);
      if (Math.abs(enemy.x - hitCenterX) <= reach * 0.72 && Math.abs(enemy.y - scene.player.y) <= 64) {
        const dmg = distToEnemy <= closeThreshold ? 3 : 2;
        damageGuard(enemy, dmg);
      }
    });
    return;
  }

  // 3. Dague de Célès : portée moyenne, forte près (2 dmg) / moyenne (1 dmg) puis chute au sol
  sfx.throwShoe();
  const startX = scene.player.x + dir * 24;
  const daggerTex = scene.textures.exists('celes_dagger') ? 'celes_dagger' : 'sparkle';
  const dagger = st.projectiles.create(startX, scene.player.y + 4, daggerTex);
  dagger.setScale(1.15);
  dagger.setFlipX(dir < 0);
  dagger.setVelocityX(dir * 490);
  dagger.body.setAllowGravity(false);
  dagger.setData('isDagger', true);
  dagger.setData('dir', dir);
  dagger.setData('startX', startX);
  dagger.setData('maxCarry', 210);

  scene.physics.add.overlap(dagger, st.enemies, (proj, enemy) => {
    if (!proj.active || !enemy.active) return;
    const distFromThrow = Math.abs(enemy.x - (proj.getData('startX') || startX));
    const dmg = distFromThrow <= 115 ? 2 : 1;
    proj.destroy();
    damageGuard(enemy, dmg);
  });
}

function damageGuard(enemy, dmg) {
  const hp = (enemy.getData('hp') || 1) - dmg;
  const now = enemy.scene && enemy.scene.time ? enemy.scene.time.now : 0;
  if (hp > 0) {
    enemy.setData('hp', hp);
    enemy.setData('hitUntil', now + 180);
    enemy.setTint(0xffbe0b);
    enemy.setVelocityX(enemy.flipX ? 140 : -140);
    enemy.scene.time.delayedCall(150, () => {
      if (enemy.active) enemy.clearTint();
    });
    return;
  }
  enemy.destroy();
}
