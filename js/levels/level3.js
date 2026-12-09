// =========================================================
// NIVEAU 3 : ARÈNE D'ENTRAÎNEMENT & CHOIX DU HÉROS
// =========================================================
registerLevel({
  id: 'level3',
  order: 3,
  menuLabel: "Niveau 3 : L'arène d'entraînement",
  hudTitle: 'TIMIO — Niv.3',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: 'Choisis ton héros puis repousse les vagues de soldats !',
  maxLives: 3,
  worldWidth: 854,
  worldHeight: 480,
  floorY: 356,
  noCameraFollow: true,
  spawn: { x: 427, y: 290 },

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
          color: '#ffd166',
          text: "Je sais que c'est la carte ancienne qui vous a menés ici. Hélas, Icy, la reine d'Omega, nous a dérobé le Cristal d'Obsidienne..."
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          color: '#ffd166',
          text: "Sans lui, un dôme magique nous retient prisonniers. Vous seuls, en tant que Terriens, pouvez le traverser !"
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Mais nous ne sommes que trois face à toute une armée ! Comment pourrait-on vous aider ?"
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          color: '#ffd166',
          text: "En retrouvant les 4 fragments du Codex. Avant de partir, entrez dans l'arène pour prendre vos armes en main !"
        }
      ]
    },
    {
      title: 'LA SALLE D\'ARMES DU PALAIS',
      imageKey: 'cine_armes',
      lines: [
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Ces doubles pointes à rubis verts reliées par une chaîne sont légères et redoutables à mi-distance."
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Une dague vive pour moi, et mon Bracelet de l'Esprit me permet de filer entre les gardes."
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Wahou, cette arbalète est superbe ! Et promis, je mets de vraies bottes avant l'expédition !"
        }
      ]
    }
  ],

  buildLevel(scene) {
    // Sol fixe de l'arène (854 px de large)
    for (let x = 0; x < scene.worldWidth + 32; x += 32) {
      scene.platforms.create(x + 16, scene.floorY + 16, 'rock_top');
      scene.platforms.create(x + 16, scene.floorY + 48, 'rock_deep');
      scene.platforms.create(x + 16, scene.floorY + 80, 'rock_deep');
    }

    // Deux petites plateformes tactiques à gauche et à droite
    [150, 182, 214, 640, 672, 704].forEach((px) => {
      scene.platforms.create(px, scene.floorY - 76, 'rock_top');
    });

    scene.levelState.selectedHero = null;
    scene.levelState.heroChosen = false;
    scene.levelState.waveIndex = 0;
    scene.levelState.totalWaves = 3;
    scene.levelState.waveSpawning = false;
    scene.levelState.waveCleared = false;
    scene.levelState.lastAttackTime = 0;
    scene.levelState.dashUntil = 0;
    scene.levelState.enemies = scene.physics.add.group();
    scene.levelState.projectiles = scene.physics.add.group();
    scene.levelState.slashGraphics = scene.add.graphics().setDepth(18);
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
    const now = scene.time.now;
    if (scene.levelState.selectedHero === 'celes') {
      scene.levelState.dashUntil = now + 380;
      scene.invulnerableUntil = Math.max(scene.invulnerableUntil, now + 450);
      const dir = scene.player.flipX ? -1 : 1;
      scene.player.setVelocityX(dir * 440);
      sfx.flash();
      scene.objectiveText.setText("Célès — Spiritus Evasio ! (Esquive fantôme)");
    } else {
      performHeroAttack(scene);
    }
  },

  onUpdate(scene, time, delta, isDialogue) {
    if (isDialogue || !scene.levelState.heroChosen) return;

    const st = scene.levelState;
    if (st.slashGraphics) {
      st.slashGraphics.clear();
      const dir = scene.player.flipX ? -1 : 1;
      if (st.activeChainAnimUntil && time < st.activeChainAnimUntil) {
        const reach = 92;
        const tipX = scene.player.x + dir * reach;
        const tipY = scene.player.y - 4;
        st.slashGraphics.lineStyle(2.5, 0x72efdd, 0.95);
        st.slashGraphics.lineBetween(scene.player.x, tipY, tipX, tipY);
        st.slashGraphics.fillStyle(0x2ec4b6, 1);
        st.slashGraphics.fillCircle(tipX, tipY, 7);
      } else if (st.activeSlashUntil && time < st.activeSlashUntil) {
        const arcX = scene.player.x + dir * 36;
        const arcY = scene.player.y - 4;
        st.slashGraphics.lineStyle(4, 0xffe66d, 0.95);
        st.slashGraphics.strokeCircle(arcX, arcY, 22);
      }
    }

    // Nettoyage des projectiles sortis de l'arène
    if (st.projectiles) {
      st.projectiles.getChildren().forEach((proj) => {
        if (!proj.active) return;
        if (proj.x < -30 || proj.x > scene.worldWidth + 30) {
          proj.destroy();
        }
      });
    }

    // Déplacement et IA des soldats d'entraînement
    if (st.enemies) {
      st.enemies.getChildren().forEach((enemy) => {
        if (!enemy.active) return;
        const dx = scene.player.x - enemy.x;
        const moveSpeed = enemy.getData('speed') || 78;
        if (Math.abs(dx) > 12) {
          enemy.setVelocityX(dx > 0 ? moveSpeed : -moveSpeed);
          enemy.setFlipX(dx < 0);
        } else {
          enemy.setVelocityX(0);
        }

        if (enemy.anims && scene.anims.exists('brutus_charge')) {
          enemy.anims.play('brutus_charge', true);
        }

        const isDashing = time < st.dashUntil;
        if (!isDashing && Phaser.Geom.Intersects.RectangleToRectangle(scene.player.getBounds(), enemy.getBounds())) {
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
      sfx.victory();
      scene.time.delayedCall(500, () => {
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

// --- Fonctions locales au Niveau 3 ---
function openHeroSelectionModal(scene) {
  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  const group = scene.add.container(0, 0).setScrollFactor(0).setDepth(115);

  const backdrop = scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05030d, 0.86);
  const panel = makeHDPanel(scene, cx, cy, 740, 290, {
    topColor: '#191038',
    bottomColor: '#0b061c',
    borderColor: '#ffbe0b',
    borderWidth: 2.5,
    radius: 16,
    alpha: 0.98
  });

  const title = makeSharpText(scene, cx, cy - 112, 'CHOISIS TON HÉROS POUR L\'ENTRAÎNEMENT', {
    isTitle: true,
    fontSize: '20px',
    color: '#72efdd'
  }).setOrigin(0.5);

  const choices = [
    {
      key: 'timio',
      frame: 0,
      x: cx - 225,
      name: 'TIMIO',
      weapon: 'Lames à chaîne',
      desc: 'Portée moyenne\nRubis verts',
      color: '#72efdd'
    },
    {
      key: 'galathea',
      frame: 2,
      x: cx,
      name: 'GALATHÉA',
      weapon: 'Arbalète',
      desc: 'Tir à distance\nCarreaux rapides',
      color: '#ff9ebb'
    },
    {
      key: 'celes',
      frame: 1,
      x: cx + 225,
      name: 'CÉLÈS',
      weapon: 'Dague + Esprit',
      desc: 'Corps-à-corps vif\nDash fantôme (F)',
      color: '#e0aaff'
    }
  ];

  group.add([backdrop, panel, title]);

  choices.forEach((ch) => {
    const card = makeHDPanel(scene, ch.x, cy + 12, 206, 186, {
      topColor: '#25194d',
      bottomColor: '#130c2b',
      borderColor: ch.color,
      borderWidth: 2,
      radius: 12,
      alpha: 0.96
    }).setInteractive({ useHandCursor: true });

    const portrait = fitSpriteHeight(scene.add.sprite(ch.x, cy - 42, 'portraits', ch.frame), 54);
    const nameTxt = makeSharpText(scene, ch.x, cy + 2, ch.name, {
      fontSize: '15px', fontStyle: 'bold', color: ch.color
    }).setOrigin(0.5);
    const weaponTxt = makeSharpText(scene, ch.x, cy + 24, ch.weapon, {
      fontSize: '13px', fontStyle: 'bold', color: '#ffffff'
    }).setOrigin(0.5);
    const descTxt = makeSharpText(scene, ch.x, cy + 56, ch.desc, {
      fontSize: '12px', color: '#d8cbff', align: 'center', lineSpacing: 3
    }).setOrigin(0.5);

    card.on('pointerup', () => {
      sfx.init();
      sfx.switchOn();
      group.destroy();
      selectHeroAndStartTraining(scene, ch);
    });

    group.add([card, portrait, nameTxt, weaponTxt, descTxt]);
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

function spawnTrainingWave(scene, waveNum) {
  const st = scene.levelState;
  st.waveSpawning = true;
  st.waveCleared = false;

  const count = Math.min(2 + waveNum, 5);
  const speed = 68 + waveNum * 12;

  for (let i = 0; i < count; i++) {
    const fromLeft = i % 2 === 0;
    const spawnX = fromLeft ? 48 + i * 26 : scene.worldWidth - 48 - i * 26;
    const guard = st.enemies.create(spawnX, scene.floorY - 46, 'brutus', 0);
    fitSpriteHeight(guard, BRUTUS_TARGET_H * 0.85);
    guard.setCollideWorldBounds(true);
    guard.setData('hp', waveNum >= 3 && i === 0 ? 2 : 1);
    guard.setData('speed', speed);
    scene.physics.add.collider(guard, scene.platforms);
  }

  scene.objectiveText.setText(`Vague ${waveNum}/${st.totalWaves} : repousse les soldats (${count}) !`);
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
  if (scene.anims.exists(`${scene.activeHeroKey}_action`)) {
    scene.player.anims.play(`${scene.activeHeroKey}_action`, true);
  }
  scene.time.delayedCall(220, () => {
    scene.actionAnimLock = false;
  });

  if (st.selectedHero === 'galathea') {
    sfx.throwShoe();
    const bolt = st.projectiles.create(scene.player.x + dir * 24, scene.player.y - 4, 'shoe');
    bolt.setVelocityX(dir * 520);
    bolt.setFlipX(dir < 0);
    bolt.body.setAllowGravity(false);

    scene.physics.add.overlap(bolt, st.enemies, (proj, enemy) => {
      if (!proj.active || !enemy.active) return;
      proj.destroy();
      damageGuard(enemy, 1);
    });
    return;
  }

  if (st.selectedHero === 'timio') {
    sfx.throwShoe();
    st.activeChainAnimUntil = now + 180;
    const reach = 98;
    const hitCenterX = scene.player.x + dir * (reach * 0.55);
    st.enemies.getChildren().forEach((enemy) => {
      if (!enemy.active) return;
      if (Math.abs(enemy.x - hitCenterX) <= reach * 0.65 && Math.abs(enemy.y - scene.player.y) <= 52) {
        damageGuard(enemy, 1);
      }
    });
    return;
  }

  // Célès : dague vive au corps-à-corps
  sfx.blip();
  st.activeSlashUntil = now + 150;
  const hitCenterX = scene.player.x + dir * 38;
  st.enemies.getChildren().forEach((enemy) => {
    if (!enemy.active) return;
    if (Math.abs(enemy.x - hitCenterX) <= 46 && Math.abs(enemy.y - scene.player.y) <= 48) {
      damageGuard(enemy, 1);
    }
  });
}

function damageGuard(enemy, dmg) {
  const hp = (enemy.getData('hp') || 1) - dmg;
  if (hp > 0) {
    enemy.setData('hp', hp);
    enemy.setTint(0xffbe0b);
    enemy.setVelocityX(enemy.flipX ? 140 : -140);
    enemy.scene.time.delayedCall(120, () => {
      if (enemy.active) enemy.clearTint();
    });
    return;
  }
  enemy.destroy();
}
