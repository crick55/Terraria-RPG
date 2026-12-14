// =========================================================
// NIVEAU 5 : LA TOUR NUAGE — LE COULOIR SANS FIN
// =========================================================
registerLevel({
  id: 'level5',
  order: 5,
  useDefinitiveHeroes: true,
  heroTargetHeight: 114,
  menuLabel: 'Niveau 5 : La Tour Nuage (Couloir sans fin)',
  hudTitle: 'TIMIO',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: "Traverse le couloir sans fin uniquement quand les portraits ferment les yeux !",
  maxLives: 3,
  worldWidth: 2600,
  worldHeight: 480,
  floorY: 402,
  noDefaultBg: true,
  victoryBgKey: 'couloir_bg',
  noCameraFollow: false,
  cameraZoom: 1,
  spawn: { x: 110, y: 336 },

  intro: {
    header: 'NIVEAU 5 : LA TOUR NUAGE',
    text: "Déposés sur la Terrasse des Quatre Vents, Timio, Célès et Galathéa ont été piégés par une fausse gardienne.\nEn fuyant, ils s'engouffrent dans un couloir sans fin tapissé de portraits aux regards perçants.\nAvance uniquement lorsque les tableaux ferment les yeux, ou cache-toi derrière les colonnes d'ombre !",
    enterLabel: '▶ ENTRER DANS LE COULOIR'
  },

  cutscenes: [
    {
      title: 'LA TERRASSE DES QUATRE VENTS',
      imageKey: 'cine_terrasse_vent',
      imagePath: './images/jeu/level5/terrasse_vent.jpeg',
      lines: [
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Nous y voilà, le sommet de la Tour Nuage ! N'oubliez pas que nos rubis luiront à l'approche d'ennemis."
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Célès, projette ton esprit pour faire du repérage à travers les murs pendant qu'on monte la garde autour de toi !"
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Entendu. Je descends les étages... Tiens, au 3ᵉ étage il y a un laboratoire avec un portrait de la gardienne Morla, et une plume qui bouge toute seule devant le cadre..."
        },
        {
          speaker: 'VOIX MYSTÉRIEUSE',
          color: '#ffd166',
          text: "« Célès, tes amis courent un danger, regarde attentivement le tableau et rejoins-les... »"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Galathéa, on a de la visite... Une sorcière sur un balai fonce droit sur nous ! Impossible d'entrer dans son esprit, quelque chose me bloque !"
        },
        {
          speaker: 'FAUSSE MORLA',
          color: '#ff758f',
          text: "Que venez-vous faire ici, étrangers ?! Je suis Morla, la gardienne de la Tour des Nuages !"
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Notre amie a fait un malaise à cause de l'altitude ! Elle a déjà le vertige en haut d'un escabeau, aidez-nous s'il vous plaît !"
        }
      ]
    },
    {
      title: 'LA SALLE DES POTIONS & LA FUITE',
      imageKey: 'cine_salle_potions',
      imagePath: './images/jeu/level5/salle_potions.jpeg',
      lines: [
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "(Par télépathie) Timio, méfiez-vous ! La vraie Morla sur le portrait est une vieille sorcière aux cheveux blancs. Celle-ci est une impostrice !"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "(Par télépathie) Je demande à nos oiseaux de saccager les vitraux tout en haut pour faire diversion. Dès qu'elle monte voir, on file !"
        },
        {
          speaker: '',
          color: '#d8cbff',
          text: "Un fracas de vitres brisées retentit au sommet. Furieuse, la sorcière s'élance hors de la salle, mais un corbeau noir croasse bruyamment et s'envole la prévenir."
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Sale piaf des enfers, il va la prévenir ! Vite, fuyons par le couloir de droite !"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Mais qu'est-ce que c'est que ce bazar ?! Plus on avance vers la porte noire, plus le couloir s'allonge... Et tous ces portraits nous fixent en chuchotant !"
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Les filles, j'ai compris ! Tant qu'ils nous regardent, le couloir nous repousse. Il faut avancer uniquement quand ils ferment les yeux — ou rester cachés derrière les colonnes !"
        }
      ]
    }
  ],

  buildLevel(scene) {
    // Fond du couloir sans fin (image dédiée ou dégradé gothique)
    if (scene.textures.exists('couloir_bg')) {
      const bg = scene.add.image(scene.worldWidth / 2, scene.worldHeight / 2, 'couloir_bg').setDepth(-10);
      if (bg.width > 0 && bg.height > 0) {
        bg.setScale(Math.max(scene.worldWidth / bg.width, scene.worldHeight / bg.height));
      }
    } else {
      const bgGfx = scene.add.graphics().setDepth(-10);
      bgGfx.fillGradientStyle(0x0b0719, 0x0b0719, 0x1e133b, 0x1e133b, 1);
      bgGfx.fillRect(0, 0, scene.worldWidth, scene.worldHeight);
    }

    buildLevel5Textures(scene);

    const st = scene.levelState;
    st.corridorLength = 2360;
    st.eyesState = 'closed'; // 'closed' | 'warning' | 'open'
    st.cycleTimer = 0;
    st.spottedCooldown = 0;
    st.labReached = false;
    st.codexCollected = false;

    // 1. Sol du couloir en dalles de pierre sombre et dorée
    for (let x = 0; x < scene.worldWidth + 32; x += 32) {
      scene.platforms.create(x + 16, scene.floorY + 16, 'l5_floor_top');
      scene.platforms.create(x + 16, scene.floorY + 48, 'l5_floor_deep');
      scene.platforms.create(x + 16, scene.floorY + 80, 'l5_floor_deep');
    }

    // 2. Décor d'arches gothiques en arrière-plan
    for (let ax = 140; ax < st.corridorLength; ax += 280) {
      scene.add.image(ax, scene.floorY - 140, 'l5_arch').setDepth(-6).setAlpha(0.55);
    }

    // 3. Colonnes d'ombre (abris sûrs où le joueur est protégé même quand les portraits ouvrent les yeux)
    st.coverPillars = [380, 740, 1120, 1480, 1840, 2140];
    st.coverPillars.forEach((px) => {
      scene.add.image(px, scene.floorY - 125, 'l5_pillar').setDepth(15);
      // Halo discret au sol indiquant la zone d'ombre protectrice
      const zoneGfx = scene.add.graphics().setDepth(2);
      zoneGfx.fillStyle(0x72efdd, 0.14);
      zoneGfx.fillRoundedRect(px - 26, scene.floorY - 6, 52, 6, 3);
    });

    // 4. Portraits hantés le long du couloir (avec yeux animés et rayons de détection)
    st.portraits = [];
    const portraitPositions = [260, 520, 640, 880, 1020, 1260, 1380, 1620, 1740, 1980, 2240];
    portraitPositions.forEach((px, idx) => {
      const py = scene.floorY - 155 - (idx % 2) * 18;
      const frame = scene.add.image(px, py, 'l5_portrait_closed').setDepth(-2);
      const coneGfx = scene.add.graphics().setDepth(3);
      const whisperTxt = makeSharpText(scene, px, py - 46, '« Shchauchuooo... »', {
        fontSize: '10px',
        fontStyle: 'italic',
        color: '#e0aaff',
        stroke: '#0b0719',
        strokeThickness: 3
      }).setOrigin(0.5).setDepth(4).setAlpha(0);

      st.portraits.push({
        x: px,
        y: py,
        sprite: frame,
        cone: coneGfx,
        whisper: whisperTxt,
        variant: idx % 3
      });
    });

    // 5. La Porte Noire menant au Laboratoire de la vraie Morla
    st.doorX = st.corridorLength;
    st.labDoor = scene.add.image(st.doorX, scene.floorY - 64, 'l5_lab_door').setDepth(4);
    st.doorAura = scene.add.circle(st.doorX, scene.floorY - 64, 48, 0x72efdd, 0.16).setDepth(3);
    scene.tweens.add({
      targets: st.doorAura,
      scale: 1.25,
      alpha: 0.32,
      duration: 1100,
      yoyo: true,
      repeat: -1
    });

    // 6. Compagnons Célès et Galathéa qui suivent Timio main dans la main
    st.companions = [];
    if (scene.textures.exists('celes')) {
      const celesFollow = scene.add.sprite(74, scene.floorY - 56, 'celes', 0).setDepth(9);
      fitSpriteHeight(celesFollow, 110);
      st.companions.push({ sprite: celesFollow, offsetX: -36 });
    }
    if (scene.textures.exists('galathea')) {
      const galaFollow = scene.add.sprite(42, scene.floorY - 56, 'galathea', 0).setDepth(8);
      fitSpriteHeight(galaFollow, 110);
      st.companions.push({ sprite: galaFollow, offsetX: -68 });
    }

    // 7. HUD indicateur d'état des portraits (fixé en haut à droite sous les vies)
    st.eyeHudBox = makeHDPanel(scene, GAME_WIDTH - 140, 74, 240, 38, {
      topColor: '#1a1138',
      bottomColor: '#0c071f',
      borderColor: '#72efdd',
      borderWidth: 2,
      radius: 10,
      alpha: 0.92
    }).setScrollFactor(0).setDepth(95);

    st.eyeHudText = makeSharpText(scene, GAME_WIDTH - 140, 74, '👁️ YEUX FERMÉS — AVANCE !', {
      fontSize: '12px',
      fontStyle: 'bold',
      color: '#72efdd'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(96);

    // Barre de progression dans le couloir
    st.progressBg = scene.add.rectangle(GAME_WIDTH / 2, 74, 240, 10, 0x160e2e, 0.9)
      .setStrokeStyle(1.5, 0xffd166, 0.8)
      .setScrollFactor(0)
      .setDepth(95);
    st.progressFill = scene.add.rectangle(GAME_WIDTH / 2 - 118, 74, 4, 6, 0x72efdd, 1)
      .setOrigin(0, 0.5)
      .setScrollFactor(0)
      .setDepth(96);

    // Nettoyage audio à la fermeture
    scene.events.once('shutdown', () => stopLevel5Music());
    scene.events.once('destroy', () => stopLevel5Music());
  },

  onStart(scene) {
    startLevel5Music();
  },

  onAction(scene) {
    if (scene.dialogueActive) return;
    const st = scene.levelState;
    if (!st.labReached && Math.abs(scene.player.x - st.doorX) < 75) {
      triggerLabScene(scene);
    } else {
      sfx.blip();
    }
  },

  onUltimate(scene) {
    if (scene.dialogueActive) return;
    sfx.locked();
    scene.objectiveText.setText("Concentre-toi sur le couloir : avance uniquement quand les yeux sont fermés !");
  },

  onUpdate(scene, time, delta, isDialogue) {
    syncLevel5MusicState();

    const st = scene.levelState;
    if (!st || st.labReached) return;

    // Mise à jour de la barre de progression
    const ratio = Phaser.Math.Clamp((scene.player.x - 100) / (st.doorX - 100), 0, 1);
    if (st.progressFill) {
      st.progressFill.width = Math.max(4, 236 * ratio);
    }

    // Positionnement des amies qui suivent Timio en se tenant la main
    st.companions.forEach((comp) => {
      if (!comp.sprite || !comp.sprite.active) return;
      const targetX = scene.player.x + comp.offsetX;
      comp.sprite.x = Phaser.Math.Linear(comp.sprite.x, targetX, 0.14);
      comp.sprite.y = scene.player.y;
      comp.sprite.setFlipX(scene.player.flipX);
    });

    if (isDialogue) return;

    // --- Cycle des yeux des portraits ---
    // 0.0s -> 3.0s : Yeux fermés (on peut avancer)
    // 3.0s -> 4.1s : Paupières qui frémissent + chuchotements (alerte !)
    // 4.1s -> 6.4s : Yeux grands ouverts (immobile ou caché derrière une colonne !)
    const dtSec = (delta || 16) / 1000;
    st.cycleTimer = (st.cycleTimer + dtSec) % 6.4;

    let nextState = 'closed';
    if (st.cycleTimer >= 4.1) {
      nextState = 'open';
    } else if (st.cycleTimer >= 3.0) {
      nextState = 'warning';
    }

    if (nextState !== st.eyesState) {
      st.eyesState = nextState;
      updatePortraitsVisualState(scene, nextState);
    }

    // Animation des cônes de vision quand les yeux sont ouverts
    renderPortraitVisionCones(scene, time);

    // --- Détection de mouvement quand les yeux sont ouverts ---
    const isMoving =
      Math.abs(scene.player.body.velocity.x) > 18 ||
      Math.abs(scene.player.body.velocity.y) > 25;

    const isHiddenBehindPillar = st.coverPillars.some(
      (px) => Math.abs(scene.player.x - px) <= 26
    );

    if (st.eyesState === 'open' && isMoving && !isHiddenBehindPillar && time > st.spottedCooldown) {
      st.spottedCooldown = time + 1200;
      handleSpottedByPortraits(scene);
    }

    // Arrivée à la porte du laboratoire
    if (Math.abs(scene.player.x - st.doorX) < 58 && !st.labReached) {
      triggerLabScene(scene);
    }
  },

  victory: {
    title: '1ER FRAGMENT DU CODEX RÉCUPÉRÉ !',
    text: "Tu as déjoué l'illusion du Couloir Sans Fin et convaincu la véritable Morla !\nCélès tient entre ses mains le premier fragment du Cristal d'Obsidienne.\nIl est temps de fuir la Tour Nuage avant le retour de l'impostrice !",
    replayLabel: '↺ REJOUER LA TOUR NUAGE'
  }
});

// =========================================================
// LOGIQUE DU COULOIR SANS FIN & DU LABORATOIRE DE MORLA
// =========================================================
function updatePortraitsVisualState(scene, state) {
  const st = scene.levelState;

  if (state === 'closed') {
    sfx.blip();
    if (st.eyeHudText) {
      st.eyeHudText.setText('😌 YEUX FERMÉS — AVANCE !').setColor('#72efdd');
    }
    st.portraits.forEach((p) => {
      p.sprite.setTexture('l5_portrait_closed');
      p.whisper.setAlpha(0);
    });
  } else if (state === 'warning') {
    sfx.playTone(320, 90, 0.1, 'triangle', 0.04);
    if (st.eyeHudText) {
      st.eyeHudText.setText('⚠️ CHUCHOTEMENTS — STOP !').setColor('#ffbe0b');
    }
    st.portraits.forEach((p) => {
      p.sprite.setTexture('l5_portrait_warn');
      p.whisper.setAlpha(0.95);
    });
  } else if (state === 'open') {
    sfx.playTone(150, 140, 0.16, 'sawtooth', 0.05);
    if (st.eyeHudText) {
      st.eyeHudText.setText('👁️ REGARDS BRAQUÉS — FIGE-TOI !').setColor('#ff595e');
    }
    st.portraits.forEach((p) => {
      p.sprite.setTexture('l5_portrait_open');
      p.whisper.setAlpha(0.6);
    });
  }
}

function renderPortraitVisionCones(scene, time) {
  const st = scene.levelState;
  const camX = scene.cameras.main.scrollX;

  st.portraits.forEach((p) => {
    p.cone.clear();
    if (st.eyesState !== 'open') return;
    // Optimisation : ne dessine que les portraits visibles à l'écran
    if (p.x < camX - 180 || p.x > camX + GAME_WIDTH + 180) return;

    const pulse = 0.16 + Math.sin(time * 0.015 + p.x) * 0.05;
    p.cone.fillStyle(0xff2a55, pulse);
    p.cone.beginPath();
    p.cone.moveTo(p.x, p.y - 4);
    p.cone.lineTo(p.x - 115, scene.floorY);
    p.cone.lineTo(p.x + 115, scene.floorY);
    p.cone.closePath();
    p.cone.fillPath();
  });
}

function handleSpottedByPortraits(scene) {
  const st = scene.levelState;
  sfx.hit();

  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(180, 255, 42, 85, false, null, 0.35);
    scene.cameras.main.shake(180, 0.009);
  }

  // Le couloir s'étire et repousse le groupe en arrière de 260 px !
  const knockbackX = Math.max(110, scene.player.x - 260);
  scene.player.setVelocity(0, 0);

  scene.tweens.add({
    targets: scene.player,
    x: knockbackX,
    duration: 320,
    ease: 'Cubic.easeOut'
  });

  scene.objectiveText.setText("Repéré ! Le couloir s'étire et te repousse en arrière ! Ferme les yeux et ne bouge plus !");
}

function triggerLabScene(scene) {
  const st = scene.levelState;
  if (st.labReached) return;
  st.labReached = true;

  scene.player.setVelocity(0, 0);
  st.portraits.forEach((p) => {
    p.cone.clear();
    p.whisper.setAlpha(0);
  });
  if (st.eyeHudBox) st.eyeHudBox.setVisible(false);
  if (st.eyeHudText) st.eyeHudText.setVisible(false);

  sfx.switchOn();

  // Flash blanc lumineux comme dans le RP quand Timio ouvre la porte
  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(450, 255, 255, 255);
  }

  // Remplace le décor par l'intérieur du Laboratoire secret de Morla
  const labBg = scene.add.graphics().setDepth(-1);
  labBg.fillStyle(0x160d2e, 0.96);
  labBg.fillRect(st.doorX - 500, 0, 900, scene.floorY);

  // Le tableau vivant de la vraie Morla + plume qui bouge + Codex
  const portraitMorla = scene.add.image(st.doorX - 120, scene.floorY - 125, 'l5_morla_frame').setDepth(5);
  const codexGlow = scene.add.circle(st.doorX - 120, scene.floorY - 125, 34, 0xffbe0b, 0.35).setDepth(4);

  scene.tweens.add({
    targets: codexGlow,
    scale: 1.3,
    alpha: 0.65,
    duration: 800,
    yoyo: true,
    repeat: -1
  });

  scene.objectiveText.setText("Vous êtes entrés dans le laboratoire secret de la véritable Morla !");

  // Dialogue de révélation avec la vraie Morla
  const morlaDialogue = [
    {
      speaker: 'CÉLÈS',
      portraitFrame: 1,
      color: '#e0aaff',
      text: "Vite, barricadons la porte ! Regardez ce tableau de la vraie gardienne... Elle a bougé ! Et cette plume bouge comme s'il y avait un passage derrière !"
    },
    {
      speaker: 'VRAIE MORLA (TABLEAU)',
      color: '#ffd166',
      text: "Bas les pattes ! Qui êtes-vous et que venez-vous faire dans mon laboratoire ?! Une impostrice se fait déjà passer pour moi dans cette tour..."
    },
    {
      speaker: 'TIMIO',
      portraitFrame: 0,
      color: '#72efdd',
      text: "On vient de la Terre ! On est arrivés grâce à une vieille carte trouvée dans un grenier, et on a besoin du Codex pour sauver Terraria et rentrer chez nous."
    },
    {
      speaker: 'VRAIE MORLA (TABLEAU)',
      color: '#ffd166',
      text: "La Terre... Une carte dans un grenier... J'ai déjà reçu la visite d'une femme magnifique et courageuse qui m'a sauvé la vie autrefois. C'était ta grand-mère, Célès !"
    },
    {
      speaker: 'CÉLÈS',
      portraitFrame: 1,
      color: '#e0aaff',
      text: "Ma grand-mère... Vanessa Wheeler est venue ici ?! C'était donc bien sa voix que j'entendais..."
    },
    {
      speaker: 'VRAIE MORLA (TABLEAU)',
      color: '#ffd166',
      text: "Je lui dois tout. Prenez ce premier fragment du Codex caché derrière mon portrait, et fuyez vite par les escaliers avant que l'impostrice ne revienne !"
    }
  ];

  const finishLevel5 = () => {
    // Animation du portrait qui pivote et apparition du Codex
    scene.tweens.add({
      targets: portraitMorla,
      scaleX: 0.15,
      x: portraitMorla.x - 28,
      duration: 450
    });

    const codexSprite = scene.add.image(st.doorX - 120, scene.floorY - 125, 'l5_codex_page').setDepth(7);
    scene.tweens.add({
      targets: codexSprite,
      y: scene.floorY - 150,
      scale: 1.25,
      duration: 500,
      yoyo: true,
      onComplete: () => {
        stopLevel5Music();
        scene.playHeroAnim('victory', true);
        sfx.victory();
        scene.time.delayedCall(750, () => {
          if (scene.sys && scene.sys.isActive()) {
            scene.scene.start('VictoryScene', { levelId: 'level5' });
          }
        });
      }
    });
  };

  if (typeof scene.startDialogue === 'function') {
    scene.startDialogue(morlaDialogue, finishLevel5);
  } else {
    finishLevel5();
  }
}

// =========================================================
// MUSIQUE MP3 DU NIVEAU 5 (images/jeu/level5/tour_nuage.mp3)
// =========================================================
let level5Audio = null;
let level5AudioActive = false;

function stopLevel5Music() {
  level5AudioActive = false;
  if (level5Audio) {
    try {
      level5Audio.pause();
      level5Audio.currentTime = 0;
    } catch (e) {}
  }
}

function syncLevel5MusicState() {
  if (!level5Audio || !level5AudioActive) return;
  const isMuted = typeof sfx !== 'undefined' && !!sfx.bgmMuted;
  const isPaused = typeof sfx !== 'undefined' && !!sfx.bgmPaused;

  level5Audio.muted = isMuted;
  level5Audio.volume = isMuted ? 0 : 0.45;

  if (isPaused && !level5Audio.paused) {
    level5Audio.pause();
  } else if (!isPaused && level5Audio.paused) {
    level5Audio.play().catch(() => {});
  }
}

function startLevel5Music() {
  if (typeof sfx !== 'undefined') {
    if (sfx.bgmTimer) {
      clearInterval(sfx.bgmTimer);
      sfx.bgmTimer = null;
    }
    sfx.currentTrack = 'level5';
    sfx.bgmPaused = false;
  }

  if (!level5Audio) {
    level5Audio = new Audio('images/jeu/level5/tour_nuage.mp3');
    level5Audio.loop = true;
    level5Audio.preload = 'auto';
  }

  level5AudioActive = true;
  syncLevel5MusicState();

  if (level5Audio.paused && !(typeof sfx !== 'undefined' && sfx.bgmPaused)) {
    level5Audio.play().catch(() => {
      const resumeOnGesture = () => {
        if (level5AudioActive && level5Audio.paused) {
          level5Audio.play().catch(() => {});
        }
        window.removeEventListener('pointerdown', resumeOnGesture);
        window.removeEventListener('keydown', resumeOnGesture);
      };
      window.addEventListener('pointerdown', resumeOnGesture, { once: true });
      window.addEventListener('keydown', resumeOnGesture, { once: true });
    });
  }
}

if (typeof sfx !== 'undefined' && !sfx.__level5Patched) {
  sfx.__level5Patched = true;
  const _origStartBGM5 = sfx.startBGM.bind(sfx);
  const _origStopBGM5 = sfx.stopBGM.bind(sfx);

  sfx.startBGM = function (trackId) {
    if (trackId === 'level5') {
      _origStopBGM5();
      startLevel5Music();
      return;
    }
    stopLevel5Music();
    _origStartBGM5(trackId);
  };

  sfx.stopBGM = function () {
    stopLevel5Music();
    _origStopBGM5();
  };
}

// =========================================================
// TEXTURES PIXEL-ART DU NIVEAU 5 (PORTRAITS, PILIERS, CODEX)
// =========================================================
function buildLevel5Textures(scene) {
  // 1. Sol du couloir
  if (!scene.textures.exists('l5_floor_top')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#251a42';
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = '#9d7cd8';
    ctx.fillRect(0, 0, 32, 3);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(2, 0, 12, 1);
    ctx.fillRect(18, 0, 12, 1);
    ctx.fillStyle = '#332459';
    ctx.fillRect(1, 5, 14, 12);
    ctx.fillRect(17, 5, 14, 12);
    ctx.fillRect(8, 19, 16, 11);
    scene.textures.addCanvas('l5_floor_top', c);
  }

  if (!scene.textures.exists('l5_floor_deep')) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#17102b';
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = '#22183d';
    ctx.fillRect(2, 2, 12, 12);
    ctx.fillRect(18, 16, 12, 12);
    scene.textures.addCanvas('l5_floor_deep', c);
  }

  // 2. Arche gothique
  if (!scene.textures.exists('l5_arch')) {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 280;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1e1438';
    ctx.fillRect(0, 40, 14, 240);
    ctx.fillRect(82, 40, 14, 240);
    ctx.beginPath();
    ctx.arc(48, 48, 48, Math.PI, 0);
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#2b1d4f';
    ctx.stroke();
    scene.textures.addCanvas('l5_arch', c);
  }

  // 3. Colonne d'ombre (abri)
  if (!scene.textures.exists('l5_pillar')) {
    const c = document.createElement('canvas');
    c.width = 44;
    c.height = 250;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#140d26';
    ctx.fillRect(4, 0, 36, 250);
    ctx.fillStyle = '#2b1e4d';
    ctx.fillRect(8, 0, 10, 250);
    ctx.fillStyle = '#d4af6a';
    ctx.fillRect(0, 0, 44, 10);
    ctx.fillRect(0, 240, 44, 10);
    scene.textures.addCanvas('l5_pillar', c);
  }

  // 4. Les 3 états des portraits hantés (yeux fermés, alerte, yeux ouverts)
  ['closed', 'warn', 'open'].forEach((mode) => {
    const key = `l5_portrait_${mode}`;
    if (scene.textures.exists(key)) return;
    const c = document.createElement('canvas');
    c.width = 56;
    c.height = 72;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // Cadre doré ancien
    ctx.fillStyle = '#8f6b32';
    ctx.fillRect(0, 0, 56, 72);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(2, 2, 52, 68);
    // Fond toile sombre
    ctx.fillStyle = '#160f29';
    ctx.fillRect(6, 6, 44, 60);

    // Silhouette mystérieuse
    ctx.fillStyle = '#3b2d5e';
    ctx.fillRect(16, 38, 24, 28);
    ctx.fillStyle = '#c8b8db';
    ctx.fillRect(20, 18, 16, 20);

    // Yeux selon l'état
    if (mode === 'closed') {
      ctx.fillStyle = '#160f29';
      ctx.fillRect(22, 26, 4, 2);
      ctx.fillRect(30, 26, 4, 2);
    } else if (mode === 'warn') {
      ctx.fillStyle = '#ffbe0b';
      ctx.fillRect(22, 25, 4, 2);
      ctx.fillRect(30, 25, 4, 2);
    } else {
      ctx.fillStyle = '#ff2a55';
      ctx.fillRect(21, 24, 5, 4);
      ctx.fillRect(30, 24, 5, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(23, 25, 2, 2);
      ctx.fillRect(32, 25, 2, 2);
    }

    scene.textures.addCanvas(key, c);
  });

  // 5. Porte Noire du Laboratoire
  if (!scene.textures.exists('l5_lab_door')) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#090612';
    ctx.fillRect(4, 4, 56, 124);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 56, 124);
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(46, 62, 6, 6);
    scene.textures.addCanvas('l5_lab_door', c);
  }

  // 6. Tableau de la vraie Morla + Page du Codex
  if (!scene.textures.exists('l5_morla_frame')) {
    const c = document.createElement('canvas');
    c.width = 72;
    c.height = 92;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(0, 0, 72, 92);
    ctx.fillStyle = '#241445';
    ctx.fillRect(6, 6, 60, 80);
    // Cheveux blancs + chapeau de sorcière + citrine dorée
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(22, 22, 28, 36);
    ctx.fillStyle = '#d8b4fe';
    ctx.fillRect(28, 26, 16, 18);
    ctx.fillStyle = '#ffbe0b';
    ctx.fillRect(34, 48, 4, 4);
    scene.textures.addCanvas('l5_morla_frame', c);
  }

  if (!scene.textures.exists('l5_codex_page')) {
    const c = document.createElement('canvas');
    c.width = 36;
    c.height = 44;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#faecc3';
    ctx.fillRect(2, 2, 32, 40);
    ctx.strokeStyle = '#ffbe0b';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, 32, 40);
    ctx.fillStyle = '#7209b7';
    ctx.fillRect(8, 10, 20, 3);
    ctx.fillRect(8, 18, 16, 3);
    ctx.fillRect(8, 26, 20, 3);
    scene.textures.addCanvas('l5_codex_page', c);
  }
}
