// =========================================================
// NIVEAU 3 : ARÈNE D'ENTRAÎNEMENT & CHOIX DU HÉROS
// =========================================================
registerLevel({
  id: 'level3',
  order: 3,
  useDefinitiveHeroes: true,
  heroTargetHeight: 70,
  menuLabel: "Niveau 3 : L'arène d'entraînement",
  hudTitle: 'TIMIO',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: 'Choisis ton héros puis repousse les vagues de soldats !',
  maxLives: 3,
  worldWidth: 854,
  worldHeight: 480,
  floorY: 402,
  noDefaultBg: true,
  victoryBgKey: 'arene_bg',
  noCameraFollow: true,
  cameraZoom: 1,
  spawn: { x: 427, y: 336 },

  intro: {
    header: 'NIVEAU 3 : LA SALLE D\'ENTRAÎNEMENT',
    text: "Le Grand Maître t'invite à rejoindre l'arène d'entraînement du palais.\nChoisis le héros de ton choix et affronte les vagues de soldats de plus en plus coriaces pour éprouver tes nouvelles armes !",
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
          text: "Vous... Comment vous savez ?! Et euh... On n'a jamais voulu vous envahir, on veut juste rentrer chez nous !"
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Je sais que c'est la carte ancienne qui vous a menés ici. Mais malheureusement vous ne pouvez repartir. Icy, la reine d'Omega, nous a dérobé le Cristal d'Obsidienne et l'a séparé en 4 morceaux, 4 codex..."
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Sans eux, nous ne pouvons relancer à pleine puissance les moteurs de notre cité et permettre de contrôler le dôme magique qui nous y retient prisonniers. En retrouvant les 4 fragments de Codex, vous pourrez nous aider et rentrer chez vous."
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ffd166',
          text: "Je vous présente Griffin ! Experte en magie et en survie, elle connaît presque tous les secrets de Terraria. Je vous laisse entre ses mains. Une fois que vous vous serez familiarisés avec vos armes, vous pourrez partir en quête des codex. À très vite !"
        },
        {
          speaker: '',
          color: '#d8cbff',
          text: "Émerveillés par tous les objets posés dans la pièce, Galathéa touche un livre, qui lui souffle de la suie au visage. Ses amis se retiennent de rire."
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
          text: "Bonjour étrangers de la Terre. On va vous proposer de choisir un objet magique et une arme, mais choisissez bien, vous ne pourrez en avoir qu'un chacun !"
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
      title: 'LA SALLE DES RELIQUES',
      imageKey: 'cine_armes',
      lines: [
        {
          speaker: '',
          color: '#d8cbff',
          text: "Conduits dans une salle encore plus belle par Griffin, ils rejoignent deux autres jeunes femmes. Griffin s'avance vers Galathéa, Iseult vers Célès et Catalina rejoint Timio."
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
          text: "Le choix n'est pas simple du tout... Mais... Je choisis le bracelet."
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
          speaker: '',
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
          text: "Wahou, cette arbalète est superbe ! Je suis la future Robin des bois !"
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
    if (scene.textures.exists('arene_bg')) {
      const bg = scene.add.image(scene.worldWidth / 2, scene.worldHeight / 2, 'arene_bg').setDepth(-10);
      if (bg.width > 0 && bg.height > 0) {
        bg.setScale(Math.max(scene.worldWidth / bg.width, scene.worldHeight / bg.height));
      }
    }

    buildArenaStoneTextures(scene);
    buildLevel3WeaponsTextures(scene);

    const st = scene.levelState;
    st.enemyGround = scene.physics.add.staticGroup();
    st.heartPlatforms = scene.physics.add.staticGroup();

    // Sol en pierre du palais : 3 rangées pour couvrir jusqu'au bord tout en bas de l'écran (480 px)
    for (let x = 0; x < scene.worldWidth + 32; x += 32) {
      scene.platforms.create(x + 16, scene.floorY + 16, 'arena_floor_top');
      scene.platforms.create(x + 16, scene.floorY + 48, 'arena_floor_deep');
      scene.platforms.create(x + 16, scene.floorY + 80, 'arena_floor_deep');
      st.enemyGround.create(x + 16, scene.floorY + 16, 'arena_floor_top').setVisible(false);
    }

    // Deux passerelles en pierre sculptée assorties au palais (uniquement pour le joueur + cœur)
    [150, 182, 214, 640, 672, 704].forEach((px) => {
      scene.addOneWayPlatform(px, scene.floorY - 102, 'arena_plat');
      st.heartPlatforms.create(px, scene.floorY - 102, 'arena_plat').setVisible(false);
    });

    // Dalles piégées au sol (activées à partir de la vague 9, placement aléatoire)
    st.floorTrapsActive = false;
    st.floorTraps = [
      {
        x: 260,
        baseOffset: 0.4,
        timer: 0.4,
        warning: false,
        dangerNow: false,
        graphic: scene.add.graphics().setDepth(14).setVisible(false),
        label: makeSharpText(scene, 260, scene.floorY - 26, '!', {
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#ffe66d',
          stroke: '#1a112b',
          strokeThickness: 3
        }).setOrigin(0.5).setDepth(21).setVisible(false)
      },
      {
        x: 590,
        baseOffset: 4.0,
        timer: 4.0,
        warning: false,
        dangerNow: false,
        graphic: scene.add.graphics().setDepth(14).setVisible(false),
        label: makeSharpText(scene, 590, scene.floorY - 26, '!', {
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#ffe66d',
          stroke: '#1a112b',
          strokeThickness: 3
        }).setOrigin(0.5).setDepth(21).setVisible(false)
      }
    ];

    st.selectedHero = null;
    st.heroChosen = false;
    st.waveIndex = 0;
    st.totalWaves = 12;
    st.pendingSpawns = 0;
    st.waveCleared = false;
    st.victoryTriggered = false;
    st.heartDropsDone = {};
    st.bonusHearts = [];
    st.lastFullHeartHint = 0;
    st.lastAttackTime = 0;
    st.waveTimers = [];
    st.enemies = scene.physics.add.group();
    st.projectiles = scene.physics.add.group();
    st.chainGraphics = null;
    st.chainTipSprite = null;
    st.activeChainAnimUntil = 0;

    // Nettoyage automatique de la musique dédiée si la scène se ferme ou redémarre
    scene.events.once('shutdown', () => stopLevel3TrainingMusic());
    scene.events.once('destroy', () => stopLevel3TrainingMusic());
  },

  onStart(scene) {
    startLevel3TrainingMusic();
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
    syncLevel3TrainingMusicState();

    if (isDialogue || !scene.levelState.heroChosen) return;

    const st = scene.levelState;

    // Mise à jour des dalles piégées au sol (vague 9 et suivantes)
    updateFloorTraps(scene, delta);

    // Chaîne articulée fine partant de la main avec pointe barbelée à rubis
    if (st.chainGraphics || st.chainTipSprite || (st.chainLinks && st.chainLinks.length)) {
      if (st.activeChainAnimUntil && time < st.activeChainAnimUntil) {
        const dir = st.chainDir || (scene.player.flipX ? -1 : 1);
        const reach = st.chainReach || 126;
        const hand = getTimioHandPos(scene, dir);

        const totalDuration = 175;
        const remaining = Math.max(0, st.activeChainAnimUntil - time);
        const progress = 1 - Math.min(1, remaining / totalDuration);
        const currentReach = Math.max(22, reach * Math.min(1, progress * 1.45));
        const whipAmp = Math.sin(progress * Math.PI) * 2;

        const tipX = hand.x + dir * currentReach;
        const tipY = hand.y - Math.sin(progress * Math.PI) * 2;
        const chainEndX = tipX - dir * 20;

        drawFineChain(scene, st.chainGraphics, hand.x, hand.y, chainEndX, tipY, whipAmp, dir, progress);

        if (st.chainTipSprite && st.chainTipSprite.active) {
          st.chainTipSprite.setPosition(tipX - dir * 11, tipY);
          st.chainTipSprite.setFlipX(dir < 0);
          st.chainTipSprite.setAngle(0);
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

        // Sécurité anti-passage sous le sol de l'arène (alignée sur floorY)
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
        const moveSpeed = enemy.getData('speed') || 84;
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

        // Contact réel uniquement si les boîtes physiques se chevauchent ET sur le même niveau vertical
        if (scene.player.body && enemy.body) {
          const pBody = scene.player.body;
          const eBody = enemy.body;
          const horizOverlap = pBody.right > eBody.left + 6 && pBody.left < eBody.right - 6;
          const vertOverlap = Math.abs(pBody.center.y - eBody.center.y) < 34;

          if (horizOverlap && vertOverlap) {
            const atkAnim = `${soldierKey}_attack`;
            if (enemy.anims && scene.anims.exists(atkAnim)) {
              enemy.anims.play(atkAnim, true);
            }
            clearChainVisual(scene);
            scene.respawnAtCheckpoint("Un soldat d'entraînement t'a touché !");
          }
        }
      });
    }

    // Passage à la vague suivante dès que tous les soldats (actifs + renforts prévus) sont vaincus
    const aliveCount = st.enemies ? st.enemies.countActive(true) : 0;
    const waveFinished = (st.pendingSpawns || 0) === 0 && aliveCount === 0;

    if (waveFinished && st.waveIndex > 0 && st.waveIndex < st.totalWaves && !st.waveCleared) {
      st.waveCleared = true;
      setFloorTrapsActive(scene, false);
      const finishedWave = st.waveIndex;
      st.waveIndex++;

      const isHeartBreak = (finishedWave === 3 || finishedWave === 6 || finishedWave === 9) && !st.heartDropsDone[finishedWave];
      if (isHeartBreak) {
        st.heartDropsDone[finishedWave] = true;
        spawnBonusHeartOnPlatform(scene);
        scene.objectiveText.setText(`Vague ${finishedWave} terminée ! Un cœur de vie est tombé sur une plateforme !`);
      } else {
        scene.objectiveText.setText(`Vague ${finishedWave} terminée ! Prépare-toi pour la vague ${st.waveIndex}...`);
      }

      const pauseDelay = isHeartBreak ? 2200 : 1200;
      const nextWaveTimer = scene.time.delayedCall(pauseDelay, () => {
        if (!scene.sys || !scene.sys.isActive() || scene.isGameOver) return;
        spawnTrainingWave(scene, st.waveIndex);
      });
      st.waveTimers.push(nextWaveTimer);
    } else if (waveFinished && st.waveIndex >= st.totalWaves && !st.victoryTriggered) {
      st.victoryTriggered = true;
      setFloorTrapsActive(scene, false);
      clearChainVisual(scene);
      clearWaveTimers(scene);
      stopLevel3TrainingMusic();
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
    text: "Tu as repoussé toutes les vagues d'entraînement du palais et déjoué les dalles piégées.\nLe trio est prêt pour la quête des 4 fragments du Codex !",
    replayLabel: '↺ REJOUER L\'ARÈNE'
  }
});

// =========================================================
// MUSIQUE MP3 DU NIVEAU 3 (images/jeu/level3/entrainementlvl3.mp3)
// =========================================================
let level3Audio = null;
let level3AudioActive = false;

function stopLevel3TrainingMusic() {
  level3AudioActive = false;
  if (level3Audio) {
    try {
      level3Audio.pause();
      level3Audio.currentTime = 0;
    } catch (e) {}
  }
}

function syncLevel3TrainingMusicState() {
  if (!level3Audio || !level3AudioActive) return;

  const isMuted = typeof sfx !== 'undefined' && !!sfx.bgmMuted;
  const isPaused = typeof sfx !== 'undefined' && !!sfx.bgmPaused;
  const vol = typeof sfx !== 'undefined' && typeof sfx.bgmVolume === 'number' ? sfx.bgmVolume : 1;

  level3Audio.muted = isMuted;
  level3Audio.volume = isMuted ? 0 : 0.45 * vol;

  if (isPaused && !level3Audio.paused) {
    level3Audio.pause();
  } else if (!isPaused && level3Audio.paused) {
    level3Audio.play().catch(() => {});
  }
}

function startLevel3TrainingMusic() {
  if (typeof sfx !== 'undefined') {
    if (sfx.bgmTimer) {
      clearInterval(sfx.bgmTimer);
      sfx.bgmTimer = null;
    }
    sfx.currentTrack = 'level3';
    sfx.bgmPaused = false;
  }

  if (!level3Audio) {
    level3Audio = new Audio('images/jeu/level3/entrainementlvl3.mp3');
    level3Audio.loop = true;
    level3Audio.preload = 'auto';
  }

  level3AudioActive = true;
  syncLevel3TrainingMusicState();

  if (level3Audio.paused && !(typeof sfx !== 'undefined' && sfx.bgmPaused)) {
    level3Audio.play().catch(() => {
      const resumeOnGesture = () => {
        if (level3AudioActive && level3Audio.paused) {
          level3Audio.play().catch(() => {});
        }
        window.removeEventListener('pointerdown', resumeOnGesture);
        window.removeEventListener('keydown', resumeOnGesture);
      };
      window.addEventListener('pointerdown', resumeOnGesture, { once: true });
      window.addEventListener('keydown', resumeOnGesture, { once: true });
    });
  }
}

// Intercepte l'appel moteur sfx.startBGM('level3') dès le chargement du script
if (typeof sfx !== 'undefined' && !sfx.__level3Patched) {
  sfx.__level3Patched = true;
  const _origStartBGM = sfx.startBGM.bind(sfx);
  const _origStopBGM = sfx.stopBGM.bind(sfx);

  sfx.startBGM = function (trackId) {
    if (trackId === 'level3') {
      _origStopBGM();
      startLevel3TrainingMusic();
      return;
    }
    stopLevel3TrainingMusic();
    _origStartBGM(trackId);
  };

  sfx.stopBGM = function () {
    stopLevel3TrainingMusic();
    _origStopBGM();
  };
}


// --- Dalles piégées au sol (vague 9+, placement aléatoire) ---
function pickRandomTrapX(scene, currentTrap, allTraps) {
  const minX = 110;
  const maxX = (scene.worldWidth || 854) - 110;
  const playerX = scene.player && scene.player.body ? scene.player.body.center.x : -999;

  for (let attempt = 0; attempt < 18; attempt++) {
    const candidate = Phaser.Math.Between(minX, maxX);
    const farFromPlayer = Math.abs(candidate - playerX) > 95;
    const farFromOthers = allTraps.every(
      (other) => other === currentTrap || Math.abs(candidate - other.x) >= 150
    );
    if (farFromPlayer && farFromOthers) {
      return candidate;
    }
  }
  return Phaser.Math.Between(minX, maxX);
}

function setFloorTrapsActive(scene, active) {
  const st = scene.levelState;
  st.floorTrapsActive = !!active;
  if (!st.floorTraps) return;

  st.floorTraps.forEach((trap) => {
    trap.warning = false;
    trap.dangerNow = false;
    trap.timer = trap.baseOffset || 0;
    if (active) {
      trap.x = pickRandomTrapX(scene, trap, st.floorTraps);
    }
    trap.graphic.clear();
    trap.graphic.setVisible(!!active);
    if (trap.label) {
      trap.label.setPosition(trap.x, scene.floorY - 26).setVisible(false);
    }
  });
}

function spawnTrapBurst(scene, x, topY) {
  if (!scene.textures.exists('sparkle')) return;
  for (let i = 0; i < 9; i++) {
    const spark = scene.add.image(
      x + Phaser.Math.Between(-30, 30),
      topY - Phaser.Math.Between(2, 10),
      'sparkle'
    ).setDepth(22);

    spark.setTint(i % 2 === 0 ? 0xff2a55 : 0xffe66d);
    spark.setScale(Phaser.Math.FloatBetween(0.9, 1.5));

    scene.tweens.add({
      targets: spark,
      x: spark.x + Phaser.Math.Between(-42, 42),
      y: spark.y - Phaser.Math.Between(28, 66),
      alpha: 0,
      scale: 0.2,
      duration: Phaser.Math.Between(320, 520),
      ease: 'Cubic.easeOut',
      onComplete: () => spark.destroy()
    });
  }
}

function triggerTrapHitFlash(scene, trapX, hitY) {
  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(140, 255, 42, 85, false, null, 0.28);
    scene.cameras.main.shake(150, 0.008);
  }

  if (scene.player && scene.player.active) {
    scene.player.setTint(0xff2a55);
    scene.time.delayedCall(160, () => {
      if (scene.player && scene.player.active) {
        scene.player.clearTint();
      }
    });
  }

  const burst = scene.add.circle(trapX, hitY, 16, 0xffe66d, 0.75).setDepth(25);
  scene.tweens.add({
    targets: burst,
    radius: 64,
    alpha: 0,
    duration: 210,
    onComplete: () => burst.destroy()
  });
}

function updateFloorTraps(scene, delta) {
  const st = scene.levelState;
  if (!st.floorTrapsActive || !st.floorTraps || st.waveCleared) return;

  const dtSec = (delta || 16) / 1000;
  const floorTopY = scene.floorY;
  const trapW = 84;
  const trapH = 10;

  // Cycle total : 7.20s
  // 0.00 -> 3.20s : repos discret (dalle gravée au sol)
  // 3.20 -> 5.40s : charge runique progressive (2.20s pour anticiper)
  // 5.40 -> 7.20s : décharge d'énergie active (1.80s)
  const CYCLE_TOTAL = 7.20;
  const WARN_START = 3.20;
  const DANGER_START = 5.40;

  st.floorTraps.forEach((trap) => {
    const prevCycle = trap.timer % CYCLE_TOTAL;
    trap.timer += dtSec;
    const cycle = trap.timer % CYCLE_TOTAL;

    // Dès qu'un cycle complet se termine, la dalle se déplace à un nouvel endroit aléatoire
    if (cycle < prevCycle) {
      trap.x = pickRandomTrapX(scene, trap, st.floorTraps);
    }

    const wasDanger = trap.dangerNow;
    trap.warning = cycle >= WARN_START && cycle < DANGER_START;
    trap.dangerNow = cycle >= DANGER_START;

    if (trap.dangerNow && !wasDanger) {
      sfx.playTone(170, 95, 0.14, 'sawtooth', 0.045);
      spawnTrapBurst(scene, trap.x, floorTopY - trapH);
    }

    const g = trap.graphic;
    g.clear();
    g.setVisible(true);

    const left = trap.x - trapW / 2;
    const top = floorTopY - trapH;

    // Socle de dalle gravée assorti à la pierre dorée du palais
    g.fillStyle(0x2a211b, 0.95);
    g.fillRoundedRect(left, top, trapW, trapH, 3);
    g.lineStyle(1.5, 0xd4af6a, 0.85);
    g.strokeRoundedRect(left, top, trapW, trapH, 3);

    g.fillStyle(0xf3dfa2, 0.9);
    g.fillRect(left + 4, top + 3, 4, 4);
    g.fillRect(left + trapW - 8, top + 3, 4, 4);

    if (trap.dangerNow) {
      const dangerRatio = (cycle - DANGER_START) / (CYCLE_TOTAL - DANGER_START);
      const fadeEnvelope = dangerRatio > 0.82 ? (1 - dangerRatio) / 0.18 : 1;
      const pulse = (0.82 + Math.sin(trap.timer * 20) * 0.18) * fadeEnvelope;

      g.fillStyle(0x9d4edd, 0.22 * pulse);
      g.fillRoundedRect(left + 6, top - 38, trapW - 12, 38, 6);
      g.fillStyle(0xffbe0b, 0.28 * pulse);
      g.fillRoundedRect(left + 14, top - 24, trapW - 28, 24, 4);

      g.fillStyle(0xffe66d, 0.95 * fadeEnvelope);
      g.fillRect(left + 8, top + 1, trapW - 16, 3);

      for (let sx = left + 12; sx < left + trapW - 14; sx += 15) {
        g.fillStyle(0xff595e, 0.9 * fadeEnvelope);
        g.fillTriangle(sx, top, sx + 5, top - 14 * pulse, sx + 10, top);
        g.fillStyle(0xffe66d, 0.95 * fadeEnvelope);
        g.fillTriangle(sx + 2, top, sx + 5, top - 9 * pulse, sx + 8, top);
      }

      if (trap.label) {
        trap.label
          .setText('▲')
          .setColor('#ffe66d')
          .setAlpha(fadeEnvelope)
          .setPosition(trap.x, top - 42 - Math.sin(trap.timer * 14) * 2)
          .setVisible(true);
      }
    } else if (trap.warning) {
      const charge = (cycle - WARN_START) / (DANGER_START - WARN_START);
      const pulse = 0.55 + Math.sin(trap.timer * (10 + charge * 14)) * 0.45;

      const fillW = Math.max(4, (trapW - 16) * charge);
      g.fillStyle(0xffbe0b, 0.35 + charge * 0.5);
      g.fillRect(left + 8, top + 2, fillW, trapH - 4);

      g.fillStyle(0xffbe0b, (0.08 + charge * 0.2) * pulse);
      g.fillRect(left + 8, top - (6 + charge * 10), trapW - 16, 6 + charge * 10);

      if (trap.label) {
        trap.label
          .setText('!')
          .setColor(charge > 0.7 ? '#ff9f1c' : '#ffe66d')
          .setAlpha(0.75 + pulse * 0.25)
          .setPosition(trap.x, top - 20)
          .setVisible(true);
      }
    } else {
      g.fillStyle(0x72efdd, 0.35);
      g.fillRect(trap.x - 12, top + 4, 24, 2);

      if (trap.label) {
        trap.label.setVisible(false);
      }
    }

    if (
      trap.dangerNow &&
      scene.player &&
      scene.player.body &&
      scene.time.now >= scene.invulnerableUntil &&
      !scene.isClimbing
    ) {
      const pBody = scene.player.body;
      const hitX = Math.abs(pBody.center.x - trap.x) <= trapW * 0.38;
      const hitY = pBody.bottom >= floorTopY - 14 && pBody.bottom <= floorTopY + 12;
      if (hitX && hitY) {
        clearChainVisual(scene);
        triggerTrapHitFlash(scene, trap.x, top - 8);
        scene.respawnAtCheckpoint('Dalle piégée ! Saute ou passe par les plateformes !');
      }
    }
  });
}

// --- Textures de pierre dorée/chaude assorties à l'arène du palais ---
function buildArenaStoneTextures(scene) {
  if (!scene.textures.exists('arena_floor_top')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // Base pierre chaude ombrée
    ctx.fillStyle = '#4a3d31';
    ctx.fillRect(0, 0, 32, 32);

    // Bordure supérieure dorée / calcaire éclairé par le soleil
    ctx.fillStyle = '#d4af6a';
    ctx.fillRect(0, 0, 32, 3);
    ctx.fillStyle = '#f3dfa2';
    ctx.fillRect(1, 0, 13, 1);
    ctx.fillRect(17, 0, 14, 1);
    ctx.fillStyle = '#8f7245';
    ctx.fillRect(0, 3, 32, 2);

    // Blocs de pierre taillée
    ctx.fillStyle = '#5e4e3f';
    ctx.fillRect(1, 6, 14, 11);
    ctx.fillRect(17, 6, 14, 11);
    ctx.fillStyle = '#73604e';
    ctx.fillRect(2, 7, 12, 2);
    ctx.fillRect(18, 7, 12, 2);

    ctx.fillStyle = '#524436';
    ctx.fillRect(0, 19, 7, 11);
    ctx.fillRect(9, 19, 14, 11);
    ctx.fillRect(25, 19, 7, 11);
    ctx.fillStyle = '#695746';
    ctx.fillRect(10, 20, 12, 2);

    // Joints sombres
    ctx.fillStyle = '#2e251d';
    ctx.fillRect(15, 5, 2, 13);
    ctx.fillRect(0, 17, 32, 2);
    ctx.fillRect(7, 19, 2, 12);
    ctx.fillRect(23, 19, 2, 12);
    ctx.fillRect(0, 30, 32, 2);

    scene.textures.addCanvas('arena_floor_top', c);
    scene.textures.get('arena_floor_top').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }

  if (!scene.textures.exists('arena_floor_deep')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#382e25';
    ctx.fillRect(0, 0, 32, 32);

    ctx.fillStyle = '#473a2f';
    ctx.fillRect(1, 1, 14, 14);
    ctx.fillRect(17, 1, 14, 14);
    ctx.fillRect(9, 17, 14, 14);
    ctx.fillRect(0, 17, 7, 14);
    ctx.fillRect(25, 17, 7, 14);

    ctx.fillStyle = '#57483b';
    ctx.fillRect(2, 2, 11, 2);
    ctx.fillRect(18, 2, 11, 2);
    ctx.fillRect(10, 18, 11, 2);

    ctx.fillStyle = '#241d17';
    ctx.fillRect(15, 0, 2, 16);
    ctx.fillRect(0, 15, 32, 2);
    ctx.fillRect(7, 17, 2, 15);
    ctx.fillRect(23, 17, 2, 15);
    ctx.fillRect(0, 30, 32, 2);

    scene.textures.addCanvas('arena_floor_deep', c);
    scene.textures.get('arena_floor_deep').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }

  if (!scene.textures.exists('arena_plat')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 24;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // Corniche supérieure dorée
    ctx.fillStyle = '#292018';
    ctx.fillRect(0, 0, 32, 24);

    ctx.fillStyle = '#e0be79';
    ctx.fillRect(0, 0, 32, 3);
    ctx.fillStyle = '#faecc3';
    ctx.fillRect(1, 0, 14, 1);
    ctx.fillRect(17, 0, 14, 1);

    // Corps de corniche sculptée
    ctx.fillStyle = '#6e5b49';
    ctx.fillRect(1, 4, 14, 11);
    ctx.fillRect(17, 4, 14, 11);
    ctx.fillStyle = '#87705b';
    ctx.fillRect(2, 5, 12, 2);
    ctx.fillRect(18, 5, 12, 2);

    // Moulure basse en bronze/pierre
    ctx.fillStyle = '#4d3f32';
    ctx.fillRect(0, 16, 32, 5);
    ctx.fillStyle = '#b59154';
    ctx.fillRect(2, 17, 12, 2);
    ctx.fillRect(18, 17, 12, 2);

    scene.textures.addCanvas('arena_plat', c);
    scene.textures.get('arena_plat').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }
}

// --- Cœur bonus tombant du ciel entre deux vagues ---
function spawnBonusHeartOnPlatform(scene) {
  const st = scene.levelState;
  st.bonusHearts = (st.bonusHearts || []).filter((h) => h && h.active);

  // Plateformes disponibles (gauche = 182, droite = 672)
  const spots = [182, 672];
  const freeSpots = spots.filter(
    (sx) => !st.bonusHearts.some((h) => Math.abs(h.x - sx) < 48)
  );

  // Si une plateforme est libre on la choisit, sinon on le fait tomber au centre de l'arène
  const targetX = freeSpots.length > 0 ? Phaser.Math.RND.pick(freeSpots) : 427;

  const heart = scene.physics.add.sprite(targetX, -20, 'heart_full');
  heart.setScale(0.45);
  heart.setDepth(20);
  heart.setBounce(0.48);
  heart.setCollideWorldBounds(true);

  if (heart.body) {
    heart.body.setAllowGravity(true);
    heart.body.setDragX(40);
  }

  scene.physics.add.collider(heart, st.heartPlatforms, () => {
    if (!heart.getData('landedOnce')) {
      heart.setData('landedOnce', true);
      sfx.blip();
    }
  });
  scene.physics.add.collider(heart, st.enemyGround, () => {
    if (!heart.getData('landedOnce')) {
      heart.setData('landedOnce', true);
      sfx.blip();
    }
  });

  scene.tweens.add({
    targets: heart,
    scaleX: 0.52,
    scaleY: 0.52,
    duration: 550,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
  });

  // Ramassage uniquement si le joueur n'a pas déjà sa vie pleine (sinon le cœur reste en place)
  scene.physics.add.overlap(scene.player, heart, () => {
    if (!heart.active) return;

    if (scene.lives >= scene.maxLives) {
      const now = scene.time.now;
      if (now - (st.lastFullHeartHint || 0) > 2500) {
        st.lastFullHeartHint = now;
        scene.objectiveText.setText("Vie déjà au maximum ! Le cœur reste en réserve si tu en as besoin.");
      }
      return;
    }

       const gainedIndex = scene.lives;
    scene.lives = Math.min(scene.maxLives, scene.lives + 1);
    scene.updateHeartsUI(gainedIndex);

    if (typeof sfx !== 'undefined' && typeof sfx.heart === 'function') {
      sfx.heart();
    }
    scene.objectiveText.setText(`Cœur récupéré ! (${scene.lives}/${scene.maxLives} vies)`);
    heart.destroy();
    st.bonusHearts = st.bonusHearts.filter((h) => h && h.active);
  });

  st.bonusHearts.push(heart);
}

// --- Textures fines & soignées des armes du Niveau 3 ---
function buildLevel3WeaponsTextures(scene) {
    // Maillon argenté de face (10x6) avec vrai centre creux transparent
  if (!scene.textures.exists('chain_link_flat')) {
    const cFlat = document.createElement('canvas');
    cFlat.width = 10;
    cFlat.height = 6;
    const ctx = cFlat.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#141024';
    ctx.fillRect(2, 0, 6, 1);
    ctx.fillRect(1, 1, 1, 1);
    ctx.fillRect(8, 1, 1, 1);
    ctx.fillRect(0, 2, 1, 2);
    ctx.fillRect(9, 2, 1, 2);
    ctx.fillRect(1, 4, 1, 1);
    ctx.fillRect(8, 4, 1, 1);
    ctx.fillRect(2, 5, 6, 1);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(2, 1, 4, 1);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(6, 1, 2, 1);

    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(1, 2, 1, 1);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(1, 3, 1, 1);
    ctx.fillRect(8, 2, 1, 1);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(8, 3, 1, 1);

    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(2, 4, 3, 1);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(5, 4, 3, 1);

    scene.textures.addCanvas('chain_link_flat', cFlat);
    scene.textures.get('chain_link_flat').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }

  // Maillon de profil (7x4) qui s'emboîte dans les deux anneaux creux voisins
  if (!scene.textures.exists('chain_link_edge')) {
    const cEdge = document.createElement('canvas');
    cEdge.width = 7;
    cEdge.height = 4;
    const ctx = cEdge.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#141024';
    ctx.fillRect(1, 0, 5, 1);
    ctx.fillRect(0, 1, 1, 2);
    ctx.fillRect(6, 1, 1, 2);
    ctx.fillRect(1, 3, 5, 1);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(1, 1, 4, 1);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(5, 1, 1, 1);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(1, 2, 3, 1);
    ctx.fillStyle = '#475569';
    ctx.fillRect(4, 2, 2, 1);

    scene.textures.addCanvas('chain_link_edge', cEdge);
    scene.textures.get('chain_link_edge').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }

  // Petite virole dorée aux extrémités (poignée et base de la pointe)
  if (!scene.textures.exists('chain_link_accent')) {
    const cAcc = document.createElement('canvas');
    cAcc.width = 6;
    cAcc.height = 4;
    const ctx = cAcc.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#1a0f1c';
    ctx.fillRect(1, 0, 4, 1);
    ctx.fillRect(0, 1, 1, 2);
    ctx.fillRect(5, 1, 1, 2);
    ctx.fillRect(1, 3, 4, 1);

    ctx.fillStyle = '#ffe66d';
    ctx.fillRect(1, 1, 2, 1);
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(3, 1, 2, 1);
    ctx.fillStyle = '#d98a1c';
    ctx.fillRect(1, 2, 3, 1);
    ctx.fillStyle = '#9c5a0d';
    ctx.fillRect(4, 2, 1, 1);

    scene.textures.addCanvas('chain_link_accent', cAcc);
    scene.textures.get('chain_link_accent').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }

  // Pointe effilée barbelée à rubis facetté (24x12)
  if (!scene.textures.exists('chain_tip_ruby')) {
    const cTip = document.createElement('canvas');
    cTip.width = 24;
    cTip.height = 12;
    const ctx = cTip.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // Anneau arrière d'attache
    ctx.fillStyle = '#141024';
    ctx.fillRect(0, 4, 4, 4);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(1, 5, 2, 1);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(1, 6, 2, 1);

    // Lame barbelée (contour sombre net)
    ctx.fillStyle = '#141024';
    ctx.beginPath();
    ctx.moveTo(5, 2);
    ctx.lineTo(11, 3);
    ctx.lineTo(24, 6);
    ctx.lineTo(11, 9);
    ctx.lineTo(5, 10);
    ctx.lineTo(6, 6);
    ctx.closePath();
    ctx.fill();

    // Face supérieure argent clair
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(6, 3);
    ctx.lineTo(22, 6);
    ctx.lineTo(7, 6);
    ctx.closePath();
    ctx.fill();

    // Face inférieure acier bleuté
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(7, 6);
    ctx.lineTo(22, 6);
    ctx.lineTo(6, 9);
    ctx.closePath();
    ctx.fill();

    // Reflet d'arête centrale
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(12, 5, 8, 1);

    // Virole dorée à la base de la lame
    ctx.fillStyle = '#1a0f1c';
    ctx.fillRect(3, 3, 3, 6);
    ctx.fillStyle = '#ffe66d';
    ctx.fillRect(4, 4, 1, 2);
    ctx.fillStyle = '#d98a1c';
    ctx.fillRect(4, 6, 1, 2);

    // Rubis facetté serti
    ctx.fillStyle = '#2b0512';
    ctx.fillRect(7, 4, 4, 4);
    ctx.fillStyle = '#ff1654';
    ctx.fillRect(8, 5, 2, 2);
    ctx.fillStyle = '#ff758f';
    ctx.fillRect(9, 5, 1, 1);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(8, 5, 1, 1);

    scene.textures.addCanvas('chain_tip_ruby', cTip);
    scene.textures.get('chain_tip_ruby').setFilter(Phaser.Textures.FilterMode.NEAREST);
  }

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

function clearWaveTimers(scene) {
  const st = scene.levelState;
  if (!st || !st.waveTimers) return;
  st.waveTimers.forEach((t) => {
    if (t && typeof t.remove === 'function') t.remove(false);
  });
  st.waveTimers = [];
}

// Point d'attache unique dans le gant de Timio (à retoucher ici si besoin)
function getTimioHandPos(scene, dir) {
  const offsetX = Math.round(scene.player.body.width * 0.45) + 12; // +12 px vers le gant
  const offsetY = 40; // hauteur au-dessus de body.bottom (monte si tu augmentes)
  return {
    x: scene.player.x + dir * offsetX,
    y: scene.player.body.bottom - offsetY
  };
}

function clearChainVisual(scene) {
  const st = scene.levelState;
  if (!st) return;
  st.activeChainAnimUntil = 0;
  if (st.chainGraphics) {
    st.chainGraphics.destroy();
    st.chainGraphics = null;
  }
  if (st.chainLinks && st.chainLinks.length) {
    st.chainLinks.forEach((lnk) => {
      if (lnk && lnk.destroy) lnk.destroy();
    });
    st.chainLinks = [];
  }
  if (st.chainTipSprite) {
    st.chainTipSprite.destroy();
    st.chainTipSprite = null;
  }
}

function drawFineChain(scene, gfx, x0, y0, x1, y1, whipAmp, dir = 1, progress = 0.5) {
  const st = scene.levelState;
  if (!st) return;

  const dx = x1 - x0;
  const dy = y1 - y0;
  const totalLen = Math.hypot(dx, dy);

  // Reflet de vitesse très léger derrière les maillons
  if (gfx && gfx.active) {
    gfx.clear();
    if (totalLen >= 8) {
      const shimmerAlpha = Math.max(0.08, (1 - progress) * 0.28);
      gfx.lineStyle(1.4, 0xe2e8f0, shimmerAlpha);
      gfx.beginPath();
      const segs = 12;
      for (let s = 0; s <= segs; s++) {
        const t = s / segs;
        const sx = x0 + dx * t;
        const sy = y0 + dy * t + Math.sin(t * Math.PI) * whipAmp;
        if (s === 0) gfx.moveTo(sx, sy);
        else gfx.lineTo(sx, sy);
      }
      gfx.strokePath();
    }
  }

  if (!scene.textures.exists('chain_link_flat') || !scene.textures.exists('chain_link_edge')) {
    return;
  }

  if (!st.chainLinks) st.chainLinks = [];
  const step = 5.75;
  const count = totalLen < 4 ? 0 : Math.min(24, Math.max(2, Math.floor(totalLen / step)));

  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1);
    const px = x0 + dx * t;
    const py = y0 + dy * t + Math.sin(t * Math.PI) * whipAmp;

    const tNext = Math.min(1, t + 0.04);
    const nx = x0 + dx * tNext;
    const ny = y0 + dy * tNext + Math.sin(tNext * Math.PI) * whipAmp;
    const angle = (nx === px && ny === py) ? (dir < 0 ? Math.PI : 0) : Math.atan2(ny - py, nx - px);

    const isEndClasp = (i === 0 || i === count - 1) && scene.textures.exists('chain_link_accent');
    const isFlat = !isEndClasp && (i % 2 === 1);
    const texKey = isEndClasp ? 'chain_link_accent' : (isFlat ? 'chain_link_flat' : 'chain_link_edge');

    let lnk = st.chainLinks[i];
    if (!lnk || !lnk.active) {
      lnk = scene.add.image(px, py, texKey);
      st.chainLinks[i] = lnk;
    } else if (lnk.texture.key !== texKey) {
      lnk.setTexture(texKey);
    }

    lnk.setPosition(px, py);
    lnk.setRotation(angle);
    lnk.setDepth(isEndClasp ? 18.8 : (isFlat ? 18 : 18.5));
    lnk.setVisible(true);
  }

  for (let i = count; i < st.chainLinks.length; i++) {
    if (st.chainLinks[i] && st.chainLinks[i].active) {
      st.chainLinks[i].setVisible(false);
    }
  }
}


// --- Fonctions locales au Niveau 3 (avec support complet Manette PS5 + Clavier + Souris) ---
function openHeroSelectionModal(scene) {
  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  const group = scene.add.container(0, 0).setScrollFactor(0).setDepth(115);

  const backdrop = scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05030d, 0.86);
  const panel = makeHDPanel(scene, cx, cy, 760, 326, {
    topColor: '#191038',
    bottomColor: '#0b061c',
    borderColor: '#ffbe0b',
    borderWidth: 2.5,
    radius: 16,
    alpha: 0.98
  });

  const title = makeSharpText(scene, cx, cy - 130, "CHOISIS TON HÉROS POUR L'ENTRAÎNEMENT", {
    isTitle: true,
    fontSize: '20px',
    color: '#72efdd'
  }).setOrigin(0.5);

  const navHint = makeSharpText(
    scene,
    cx,
    cy + 140,
    '◀ ▶ / Stick : Choisir   •   × / Entrée / Clic : Valider',
    { fontSize: '12px', fontStyle: 'bold', color: '#ffd166' }
  ).setOrigin(0.5);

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
      frame: 2,
      x: cx,
      name: 'CÉLÈS',
      weapon: 'Dague',
      range: 'Portée : moyenne',
      power: 'Forte près / moyenne',
      color: '#e0aaff'
    },
    {
      key: 'galathea',
      frame: 1,
      x: cx + 235,
      name: 'GALATHÉA',
      weapon: 'Arbalète',
      range: 'Portée : longue',
      power: 'Tir sûr à distance',
      color: '#ff9ebb'
    }
  ];

  group.add([backdrop, panel, title, navHint]);

  let selectedIndex = 0;
  let closed = false;
  const openedAt = performance.now();
  const cardContainers = [];

  const updateSelectionHighlight = () => {
    cardContainers.forEach((item, idx) => {
      const isSelected = idx === selectedIndex;
      item.container.setScale(isSelected ? 1.05 : 0.97);
      item.glowRing.setVisible(isSelected);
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
    selectHeroAndStartTraining(scene, choices[idx]);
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
      fontSize: '15px', fontStyle: 'bold', color: ch.color
    }).setOrigin(0.5);

    const detailsTxt = makeSharpText(
      scene,
      0,
      36,
      `Arme : ${ch.weapon}\n${ch.range}\n${ch.power}`,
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
        updateSelectionHighlight();
      }
    });

    card.on('pointerup', () => confirmChoice(idx));

    cardContainer.add([glowRing, card, portrait, nameTxt, detailsTxt]);
    group.add(cardContainer);
    cardContainers.push({ container: cardContainer, glowRing });
  });

  updateSelectionHighlight();

  // Navigation clavier
  const onKeyDown = (e) => {
    if (closed) return;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'KeyQ') {
      e.preventDefault();
      selectedIndex = (selectedIndex + choices.length - 1) % choices.length;
      sfx.blip();
      updateSelectionHighlight();
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % choices.length;
      sfx.blip();
      updateSelectionHighlight();
    } else if (e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyE') {
      if (performance.now() - openedAt < 250) return;
      e.preventDefault();
      confirmChoice(selectedIndex);
    }
  };
  window.addEventListener('keydown', onKeyDown);

  // Navigation manette PS5 (DualSense) : Stick gauche, Croix directionnelle et Bouton Croix (buttons[0])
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
        updateSelectionHighlight();
      } else if (rightNow && !prevRight) {
        selectedIndex = (selectedIndex + 1) % choices.length;
        sfx.blip();
        updateSelectionHighlight();
      }

      if (confirmNow && !prevConfirm && performance.now() - openedAt > 250) {
        confirmChoice(selectedIndex);
        return;
      }

      prevLeft = leftNow;
      prevRight = rightNow;
      prevConfirm = confirmNow;
    }
  });
}

function selectHeroAndStartTraining(scene, choice) {
  const st = scene.levelState;
  st.selectedHero = choice.key;
  st.heroChosen = true;

  scene.applyHeroScaleAndHitbox(choice.key);

  const targetHeight = choice.key === 'timio' ? 73 : 70;
  st.heroTargetHeight = targetHeight;
  fitSpriteHeight(scene.player, targetHeight);

  const texKey = scene.resolveSpriteKey(choice.key);
  const footRatio = getSpriteFootRatio(scene, texKey, 0);
  const pw = Math.max(24, scene.player.width);
  const ph = Math.max(32, scene.player.height);
  const offsetY = ph * 0.08;
  const boxH = Math.max(20, ph * footRatio - offsetY);

  scene.player.body.setSize(pw * 0.34, boxH);
  scene.player.body.setOffset(pw * 0.33, offsetY);

  scene.player.setPosition(scene.levelConfig.spawn.x, scene.floorY - 64);
  scene.player.setVelocity(0, 0);

  if (scene.heroNameText) scene.heroNameText.setText(choice.name);
  if (scene.heroPortrait && scene.textures.exists('portraits')) {
    scene.heroPortrait.setTexture('portraits', choice.frame);
    fitSpriteHeight(scene.heroPortrait, HUD_PORTRAIT_TARGET_H);
  }
  if (scene.setActionButtonVisible) {
    scene.setActionButtonVisible(true);
  }

  st.waveIndex = 1;
  scene.objectiveText.setText(`Vague 1 — ${choice.name} (${choice.weapon}) en action !`);
  spawnTrainingWave(scene, 1);
}

function createTrainingGuard(scene, spawnX, speed, hp, soldierKey = 'recrue') {
  const st = scene.levelState;
  const texKey = scene.textures.exists(soldierKey) ? soldierKey : 'brutus';
  const targetH = 116;

  const spawnY = scene.floorY - targetH * 0.65;
  const guard = st.enemies.create(spawnX, spawnY, texKey, 0);
  fitSpriteHeight(guard, targetH);

  const rawW = Math.max(24, guard.width);
  const rawH = Math.max(32, guard.height);
  if (guard.body) {
    const footRatio = getSpriteFootRatio(scene, texKey, 0);
    const boxW = rawW * 0.34;
    const offsetX = (rawW - boxW) * 0.5;
    const offsetY = rawH * 0.08;
    const boxH = Math.max(20, rawH * footRatio - offsetY);

    guard.body.setSize(boxW, boxH);
    guard.body.setOffset(offsetX, offsetY);
    guard.body.setGravityY(0);
  }

  guard.setCollideWorldBounds(true);
  guard.setData('soldierKey', texKey);
  guard.setData('hp', hp);
  guard.setData('speed', speed);
  scene.physics.add.collider(guard, st.enemyGround);
  return guard;
}

function spawnTrainingWave(scene, waveNum) {
  const st = scene.levelState;
  clearWaveTimers(scene);
  st.waveCleared = false;

  // Activation des dalles piégées au sol à partir de la vague 9
  setFloorTrapsActive(scene, waveNum >= 9);

  const leftX = 56;
  const rightX = scene.worldWidth - 56;

  // Points de vie : recrue = 3, spearman = 4, heavy_guard = 5, royal_guard = 6
  const wavesConfig = {
    1: {
      label: "Vague 1 — Échauffement : repousse les recrues !",
      spawns: [
        { delay: 0, x: leftX, speed: 84, hp: 3, key: 'recrue' },
        { delay: 1400, x: rightX, speed: 88, hp: 3, key: 'recrue' },
        { delay: 2700, x: leftX, speed: 88, hp: 3, key: 'recrue' }
      ]
    },
    2: {
      label: "Vague 2 — Les lanciers entrent dans l'arène !",
      spawns: [
        { delay: 0, x: rightX, speed: 94, hp: 4, key: 'spearman' },
        { delay: 1350, x: leftX, speed: 88, hp: 3, key: 'recrue' },
        { delay: 2600, x: leftX, speed: 96, hp: 4, key: 'spearman' }
      ]
    },
    3: {
      label: "Vague 3 — Attention à la garde lourde !",
      spawns: [
        { delay: 0, x: leftX, speed: 68, hp: 5, key: 'heavy_guard' },
        { delay: 1400, x: rightX, speed: 94, hp: 4, key: 'spearman' },
        { delay: 2700, x: rightX, speed: 88, hp: 3, key: 'recrue' }
      ]
    },
    4: {
      label: "Vague 4 — La garde royale passe à l'offensive !",
      spawns: [
        { delay: 0, x: rightX, speed: 98, hp: 6, key: 'royal_guard' },
        { delay: 1500, x: leftX, speed: 94, hp: 4, key: 'spearman' },
        { delay: 2900, x: rightX, speed: 96, hp: 4, key: 'spearman' }
      ]
    },
    5: {
      label: "Vague 5 — Double percée des régiments !",
      spawns: [
        { delay: 0, x: leftX, speed: 90, hp: 3, key: 'recrue' },
        { delay: 450, x: rightX, speed: 96, hp: 4, key: 'spearman' },
        { delay: 1850, x: leftX, speed: 70, hp: 5, key: 'heavy_guard' },
        { delay: 3200, x: rightX, speed: 98, hp: 4, key: 'spearman' }
      ]
    },
    6: {
      label: "Vague 6 — Assaut combiné des gardes d'élite !",
      spawns: [
        { delay: 0, x: leftX, speed: 70, hp: 5, key: 'heavy_guard' },
        { delay: 1550, x: rightX, speed: 100, hp: 6, key: 'royal_guard' },
        { delay: 3000, x: leftX, speed: 96, hp: 4, key: 'spearman' },
        { delay: 4200, x: rightX, speed: 92, hp: 3, key: 'recrue' }
      ]
    },
    7: {
      label: "Vague 7 — Encerclement de la garde royale !",
      spawns: [
        { delay: 0, x: rightX, speed: 100, hp: 6, key: 'royal_guard' },
        { delay: 600, x: leftX, speed: 96, hp: 4, key: 'spearman' },
        { delay: 2100, x: leftX, speed: 100, hp: 6, key: 'royal_guard' },
        { delay: 3400, x: rightX, speed: 98, hp: 4, key: 'spearman' }
      ]
    },
    8: {
      label: "Vague 8 — Mur d'acier : double garde lourde !",
      spawns: [
        { delay: 0, x: leftX, speed: 72, hp: 5, key: 'heavy_guard' },
        { delay: 1300, x: rightX, speed: 72, hp: 5, key: 'heavy_guard' },
        { delay: 2650, x: leftX, speed: 102, hp: 6, key: 'royal_guard' },
        { delay: 3900, x: rightX, speed: 98, hp: 4, key: 'spearman' }
      ]
    },
    9: {
      label: "Vague 9 — Attention aux dalles piégées du palais !",
      spawns: [
        { delay: 0, x: leftX, speed: 92, hp: 3, key: 'recrue' },
        { delay: 450, x: rightX, speed: 98, hp: 4, key: 'spearman' },
        { delay: 1800, x: leftX, speed: 74, hp: 5, key: 'heavy_guard' },
        { delay: 3100, x: rightX, speed: 104, hp: 6, key: 'royal_guard' }
      ]
    },
    10: {
      label: "Vague 10 — Cadence infernale sur sol piégé !",
      spawns: [
        { delay: 0, x: rightX, speed: 104, hp: 6, key: 'royal_guard' },
        { delay: 850, x: leftX, speed: 98, hp: 4, key: 'spearman' },
        { delay: 2200, x: rightX, speed: 76, hp: 5, key: 'heavy_guard' },
        { delay: 3450, x: leftX, speed: 104, hp: 6, key: 'royal_guard' }
      ]
    },
    11: {
      label: "Vague 11 — La phalange d'élite du Grand Maître !",
      spawns: [
        { delay: 0, x: leftX, speed: 76, hp: 5, key: 'heavy_guard' },
        { delay: 550, x: rightX, speed: 76, hp: 5, key: 'heavy_guard' },
        { delay: 1950, x: leftX, speed: 100, hp: 4, key: 'spearman' },
        { delay: 3200, x: rightX, speed: 106, hp: 6, key: 'royal_guard' },
        { delay: 4300, x: leftX, speed: 106, hp: 6, key: 'royal_guard' }
      ]
    },
    12: {
      label: "Vague 12 — Assaut final de la garnison royale !",
      spawns: [
        { delay: 0, x: leftX, speed: 96, hp: 3, key: 'recrue' },
        { delay: 450, x: rightX, speed: 102, hp: 4, key: 'spearman' },
        { delay: 1700, x: leftX, speed: 78, hp: 5, key: 'heavy_guard' },
        { delay: 2950, x: rightX, speed: 106, hp: 6, key: 'royal_guard' },
        { delay: 4100, x: leftX, speed: 108, hp: 6, key: 'royal_guard' },
        { delay: 5100, x: rightX, speed: 102, hp: 4, key: 'spearman' }
      ]
    }
  };

  const currentWave = wavesConfig[waveNum] || wavesConfig[12];
  scene.objectiveText.setText(currentWave.label);
  st.pendingSpawns = currentWave.spawns.length;

  currentWave.spawns.forEach((s) => {
    if (s.delay === 0) {
      st.pendingSpawns = Math.max(0, st.pendingSpawns - 1);
      createTrainingGuard(scene, s.x, s.speed, s.hp, s.key);
    } else {
      const timer = scene.time.delayedCall(s.delay, () => {
        if (!scene.sys || !scene.sys.isActive() || scene.isGameOver || st.victoryTriggered) return;
        st.pendingSpawns = Math.max(0, st.pendingSpawns - 1);
        createTrainingGuard(scene, s.x, s.speed, s.hp, s.key);
      });
      st.waveTimers.push(timer);
    }
  });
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
      damageGuard(scene, enemy, 1);
    });
    return;
  }

  // 2. Pointes à chaîne de Timio : réduite de 1/4 (126 px) avec pointe effilée à rubis
  if (st.selectedHero === 'timio') {
    sfx.throwShoe();
    clearChainVisual(scene);

        const reach = 126;
    const closeThreshold = 62;
    const hand = getTimioHandPos(scene, dir);
    const initReach = Math.round(reach * 0.42);
    const initTipX = hand.x + dir * initReach;

    st.activeChainAnimUntil = now + 175;
    st.chainDir = dir;
    st.chainReach = reach;

    st.chainGraphics = scene.add.graphics().setDepth(17.5);
    const tipTex = scene.textures.exists('chain_tip_ruby') ? 'chain_tip_ruby' : 'chain_tip';
    st.chainTipSprite = scene.add.image(initTipX - dir * 11, hand.y, tipTex)
      .setScale(1)
      .setFlipX(dir < 0)
      .setDepth(19);

    drawFineChain(scene, st.chainGraphics, hand.x, hand.y, initTipX - dir * 20, hand.y, 1.5, dir, 0);

    const hitCenterX = hand.x + dir * (reach * 0.56);

    st.enemies.getChildren().forEach((enemy) => {
      if (!enemy.active) return;
      const distToEnemy = Math.abs(enemy.x - scene.player.x);
      if (Math.abs(enemy.x - hitCenterX) <= reach * 0.68 && Math.abs(enemy.y - scene.player.y) <= 56) {
        const dmg = distToEnemy <= closeThreshold ? 3 : 2;
        damageGuard(scene, enemy, dmg);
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
    damageGuard(scene, enemy, dmg);
  });
}

function damageGuard(scene, enemy, dmg) {
  const hp = (enemy.getData('hp') || 1) - dmg;
  const now = scene && scene.time ? scene.time.now : 0;
  if (hp > 0) {
    enemy.setData('hp', hp);
    enemy.setData('hitUntil', now + 180);
    enemy.setTint(0xffbe0b);
    enemy.setVelocityX(enemy.flipX ? 165 : -165);
    scene.time.delayedCall(150, () => {
      if (enemy.active) enemy.clearTint();
    });
    return;
  }
  enemy.destroy();
}
