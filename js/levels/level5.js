// =========================================================
// PRÉCHARGEMENT DES ASSETS DU NIVEAU 5 (APPELÉ PAR BOOTSCENE)
// =========================================================
const LEVEL5_PORTRAIT_KEYS = [
  'l5_tab1',
  'l5_tab2',
  'l5_tab3',
  'l5_tab4',
  'l5_tab5',
  'l5_tab6'
];
const LEVEL5_ARMOR_KEY = 'l5_armor';

// RÉGLAGE MANUEL DES ÉLÉMENTS DU COULOIR (COULOIR DOUBLÉ ~5900PX) :
// - type: 'portrait' (alterne tableau1..6) ou 'armor' (statue armure)
// - x: position horizontale dans le couloir (augmente pour décaler à droite)
// - offsetY: réglage fin vertical en pixels (+ = descend, - = monte)
const LEVEL5_PROPS = [
  { type: 'portrait', x: 340,  offsetY: 0 },
  { type: 'portrait', x: 685,  offsetY: 0 },
  { type: 'armor',    x: 940,  offsetY: 15 },
  { type: 'portrait', x: 1365, offsetY: 0 },
  { type: 'portrait', x: 1705, offsetY: 0 },
  { type: 'armor',    x: 1962, offsetY: 15 },
  { type: 'portrait', x: 2390, offsetY: 0 },
  { type: 'portrait', x: 2730, offsetY: 0 },
  { type: 'armor',    x: 2990, offsetY: 15 },
  { type: 'portrait', x: 3412, offsetY: 0 },
  { type: 'portrait', x: 3755, offsetY: 0 },
  { type: 'armor',    x: 4015, offsetY: 15 },
  { type: 'portrait', x: 4437, offsetY: 0 },
  { type: 'portrait', x: 4780, offsetY: 0 },
  { type: 'armor',    x: 5045, offsetY: 15 },
  { type: 'portrait', x: 5460, offsetY: 0 }
];

// RÉGLAGE FIN VERTICAL DES COMPAGNONS (en pixels, par rapport à scene.player.y)
const LEVEL5_COMPANION_FOOT_OFFSET = {
  timio: 0,
  celes: 0,
  galathea: 0
};

function getLevel5ActiveId(scene) {
  const fromScene =
    (scene && scene.levelConfig && scene.levelConfig.id) ||
    (scene && scene.currentLevelId) ||
    (scene && scene.levelState && scene.levelState.levelId) ||
    null;

  if (fromScene) return fromScene;

  if (typeof game !== 'undefined' && game && game.scene && Array.isArray(game.scene.scenes)) {
    const activeSc = game.scene.scenes.find((s) => s && s.sys && s.sys.isActive());
    if (activeSc) {
      return (
        (activeSc.levelConfig && activeSc.levelConfig.id) ||
        activeSc.currentLevelId ||
        (activeSc.levelState && activeSc.levelState.levelId) ||
        null
      );
    }
  }
  return null;
}

function isLevel5Active(scene) {
  if (scene && scene.sys && scene.sys.isActive && !scene.sys.isActive()) {
    return false;
  }
  const activeId = getLevel5ActiveId(scene);
  if (activeId) return activeId === 'level5';
  return !!(scene && scene.levelState && scene.levelState.isLevel5);
}

function loadLevel5Assets(scene) {
  if (!scene || !scene.load) return;
  if (!scene.textures.exists('cine_terrasse_vent')) {
    scene.load.image('cine_terrasse_vent', './images/jeu/level5/terrasse_vent.jpeg');
  }
  if (!scene.textures.exists('cine_salle_potions')) {
    scene.load.image('cine_salle_potions', './images/jeu/level5/salle_potions.jpeg');
  }
  if (!scene.textures.exists('couloir_bg')) {
    scene.load.image('couloir_bg', './images/jeu/level5/couloir_bg.jpeg');
  }

  const sheetFiles = [
    { key: 'l5_tab1', path: './images/jeu/level5/tableau1.png' },
    { key: 'l5_tab2', path: './images/jeu/level5/tableau2.png' },
    { key: 'l5_tab3', path: './images/jeu/level5/tableau3.png' },
    { key: 'l5_tab4', path: './images/jeu/level5/tableau4.png' },
    { key: 'l5_tab5', path: './images/jeu/level5/tableau5.png' },
    { key: 'l5_tab6', path: './images/jeu/level5/tableau6.png' },
    { key: LEVEL5_ARMOR_KEY, path: './images/jeu/level5/armure.png' }
  ];

  sheetFiles.forEach((item) => {
    if (!scene.textures.exists(item.key)) {
      scene.load.image(item.key, item.path);
    }
  });
}

function ensureLevel5SpriteSheets(scene) {
  if (!scene || !scene.textures) return;
  const allKeys = [...LEVEL5_PORTRAIT_KEYS, LEVEL5_ARMOR_KEY];

  allKeys.forEach((key) => {
    if (!scene.textures.exists(key)) return;
    const tex = scene.textures.get(key);
    if (!tex || tex.key === '__MISSING') return;
    const srcImg = tex.getSourceImage();
    if (!srcImg || !srcImg.width || !srcImg.height) return;

    if (tex.has(0) && tex.has(1) && tex.has(2) && tex.has(3)) return;

    const cols = 4;
    const rows = 1;
    const frameW = Math.max(1, Math.floor(srcImg.width / cols));
    const frameH = Math.max(1, Math.floor(srcImg.height / rows));

    for (let i = 0; i < cols; i++) {
      tex.add(i, 0, i * frameW, 0, frameW, frameH);
    }
  });
}

function cleanupLevel5Scene(scene) {
  stopLevel5Music();
  const st = scene && scene.levelState;
  if (st && st.isLevel5) {
    if (Array.isArray(st.portraits)) {
      st.portraits.forEach((p) => {
        if (p && p.cone && p.cone.clear) p.cone.clear();
        if (p && p.whisper && p.whisper.setAlpha) p.whisper.setAlpha(0);
      });
    }
    if (Array.isArray(st.companions)) {
      st.companions.forEach((c) => {
        if (c && c.sprite && c.sprite.destroy) {
          try { c.sprite.destroy(); } catch (e) {}
        }
      });
      st.companions = [];
    }
    st.heroChosen = false;
    st.isLevel5 = false;
  }
}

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
  initialObjective: "Avance quand les regards se ferment !",
  maxLives: 3,
  worldWidth: 5900,
  worldHeight: 480,
  floorY: 424,
  noDefaultBg: true,
  victoryBgKey: 'couloir_bg',
  noCameraFollow: false,
  cameraZoom: 1,
  spawn: { x: 110, y: 424 },

  intro: {
    header: 'NIVEAU 5 : LA TOUR NUAGE',
    text: "Déposés sur la Terrasse des Quatre Vents, Timio, Célès et Galathéa ont été piégés par une fausse gardienne.\nEn fuyant, ils s'engouffrent dans un couloir interminable tapissé de portraits et d'armures aux regards perçants.\nAvance quand les regards se ferment — reste immobile si tu es dans un champ de vision actif !",
    enterLabel: '▶ ENTRER DANS LA TOUR'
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
      title: 'LA SALLE DES POTIONS',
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
          text: "Les filles, j'ai compris ! Tant qu'ils nous regardent, il ne faut pas bouger si on est dans leur champ de vision — on avance quand les regards se ferment !"
        }
      ]
    }
  ],

  buildLevel(scene) {
    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    const worldW = scene.worldWidth || lvlCfg.worldWidth || 5900;
    const worldH = scene.worldHeight || lvlCfg.worldHeight || 480;

    buildLevel5Textures(scene);
    ensureLevel5SpriteSheets(scene);

    if (scene.textures.exists('couloir_bg') && scene.textures.get('couloir_bg').key !== '__MISSING') {
      const bgTex = scene.textures.get('couloir_bg');
      const src = bgTex.getSourceImage();
      if (src && src.width > 0 && src.height > 0) {
        const scale = worldH / src.height;
        const tileW = src.width * scale;
        const tileCount = Math.ceil(worldW / tileW) + 1;

        for (let i = 0; i < tileCount; i++) {
          const tileX = i * tileW + tileW / 2;
          const bgTile = scene.add.image(tileX, worldH / 2, 'couloir_bg').setDepth(-10);
          bgTile.setScale(scale);
        }
      }
    } else {
      const bgGfx = scene.add.graphics().setDepth(-10);
      bgGfx.fillGradientStyle(0x0b0719, 0x0b0719, 0x1e133b, 0x1e133b, 1);
      bgGfx.fillRect(0, 0, worldW, worldH);
    }

    const st = HeroCombat.init(scene, {
      defaultTargetHeight: lvlCfg.heroTargetHeight || 114,
      timioTargetHeight: 120,
      keepOriginBottom: true
    });

    st.isLevel5 = true;
    st.levelId = 'level5';
    st.corridorLength = worldW - 95;
    st.cycleDuration = 9.6;
    st.spottedCooldown = 0;
    st.isKnockingBack = false;
    st.labReached = false;
    st.portraitTargets = scene.physics.add.group();

    if (scene.platforms) {
      for (let x = 0; x < worldW + 32; x += 32) {
        const topTile = scene.platforms.create(x + 16, floorY + 16, 'l5_floor_top');
        const deepTile = scene.platforms.create(x + 16, floorY + 48, 'l5_floor_deep');
        topTile.setVisible(false);
        deepTile.setVisible(false);
        if (topTile.body) topTile.body.updateFromGameObject();
        if (deepTile.body) deepTile.body.updateFromGameObject();
      }
    }

    st.portraits = [];
    const portraitBaseY = floorY - 104;
    const armorBaseY = floorY;
    let portraitCycleIdx = 0;

    LEVEL5_PROPS.forEach((cfg, idx) => {
      const px = cfg.x;
      const customOffsetY = cfg.offsetY || 0;
      const wantArmor = cfg.type === 'armor' && scene.textures.exists(LEVEL5_ARMOR_KEY);
      const chosenPortraitKey = LEVEL5_PORTRAIT_KEYS[portraitCycleIdx % LEVEL5_PORTRAIT_KEYS.length];
      if (!wantArmor) {
        portraitCycleIdx += 1;
      }

      const texKey = wantArmor
        ? LEVEL5_ARMOR_KEY
        : (scene.textures.exists(chosenPortraitKey) ? chosenPortraitKey : 'l5_portrait_closed');

      const hasSheetFrames = scene.textures.exists(texKey) && scene.textures.get(texKey).has(3);
      const initialTex = hasSheetFrames ? texKey : 'l5_portrait_closed';
      const initialFrame = hasSheetFrames ? (wantArmor ? 0 : 2) : undefined;

      // Décalage temporel : statues en opposition de phase par rapport aux tableaux
      const phaseOffset = wantArmor ? (st.cycleDuration * 0.5) : ((idx % 2) * 0.4);

      const propY = (wantArmor ? armorBaseY : portraitBaseY) + customOffsetY;
      const propSprite = hasSheetFrames
        ? scene.add.sprite(px, propY, initialTex, initialFrame).setDepth(-2)
        : scene.add.image(px, propY, initialTex).setDepth(-2);

      if (wantArmor) {
        propSprite.setOrigin(0.5, 1);
      }

      const targetPropH = wantArmor ? 195 : 250;
      if (typeof fitSpriteHeight === 'function') {
        fitSpriteHeight(propSprite, targetPropH);
      }

      const coneGfx = scene.add.graphics().setDepth(3);

      // Chuchotement uniquement sur les tableaux (jamais sur les statues)
      let whisperTxt = null;
      if (!wantArmor) {
        whisperTxt = makeSharpText(
          scene,
          px,
          propY - 56,
          '« Shchauchuooo... »',
          {
            fontSize: '11px',
            fontStyle: 'italic',
            color: '#e0aaff',
            stroke: '#0b0719',
            strokeThickness: 3
          }
        ).setOrigin(0.5).setDepth(4).setAlpha(0);
      }

      const hitY = wantArmor ? (floorY - 60 + customOffsetY) : propY;
      const hitZone = st.portraitTargets.create(px, hitY, 'sparkle').setAlpha(0.01);
      hitZone.body.setAllowGravity(false);
      hitZone.body.setSize(80, 110);
      hitZone.body.setOffset(-36, -50);

      const pObj = {
        x: px,
        y: hitY,
        isArmor: wantArmor,
        phaseOffset,
        state: 'closed',
        hasSheetFrames,
        sheetKey: texKey,
        sprite: propSprite,
        cone: coneGfx,
        whisper: whisperTxt,
        stunnedUntil: 0
      };
      hitZone.setData('portraitRef', pObj);
      st.portraits.push(pObj);
    });

    // Porte en bois et fer forgé, réduite et remontée dans l'alcôve
    st.doorX = st.corridorLength;
    st.labDoor = scene.add.image(st.doorX, floorY - 42, 'l5_lab_door')
      .setOrigin(0.5, 1)
      .setDepth(-1);
    st.doorAura = scene.add.circle(st.doorX, floorY - 98, 42, 0xd4af37, 0.14).setDepth(-2);
    scene.tweens.add({
      targets: st.doorAura,
      scale: 1.18,
      alpha: 0.26,
      duration: 1200,
      yoyo: true,
      repeat: -1
    });

    const chosenHero = scene.selectedHeroId || lvlCfg.initialHero || 'timio';
    rebuildLevel5Companions(scene, chosenHero, spawnCfg.x || 110, floorY);

    scene.events.off('shutdown');
    scene.events.off('destroy');
    scene.events.once('shutdown', () => cleanupLevel5Scene(scene));
    scene.events.once('destroy', () => cleanupLevel5Scene(scene));
  },

  onAfterPlayerCreate(scene) {
    if (!isLevel5Active(scene) || !scene || !scene.player) return;
    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    scene.player.setOrigin(0.5, 1);
    scene.player.setPosition(spawnCfg.x || 110, floorY);
  },

  onStart(scene) {
    if (!isLevel5Active(scene)) return;
    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;

    HeroCombat.openSelectionModal(
      scene,
      (choice) => {
        if (!isLevel5Active(scene)) return;
        rebuildLevel5Companions(scene, choice.key, spawnCfg.x || 110, floorY);
        if (scene.player) {
          scene.player.setPosition(spawnCfg.x || 110, floorY);
          scene.player.setVelocity(0, 0);
        }
        if (scene.objectiveText) {
          scene.objectiveText.setText("Avance quand les regards se ferment !");
        }
        startLevel5Music();
      },
      { title: 'CHOISIS TON HÉROS POUR LA TOUR NUAGE' }
    );
  },

  onAction(scene) {
    if (!isLevel5Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel5 || !st.heroChosen || st.labReached) return;

    if (Math.abs(scene.player.x - st.doorX) < 75) {
      triggerLabScene(scene);
      return;
    }

    HeroCombat.performAttack(scene, st.portraitTargets, stunPortraitTarget);
  },

  onUltimate(scene) {
    if (!isLevel5Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel5 || !st.heroChosen || st.labReached) return;
    HeroCombat.performAttack(scene, st.portraitTargets, stunPortraitTarget);
  },

  onUpdate(scene, time, delta, isDialogue) {
    if (!isLevel5Active(scene)) {
      cleanupLevel5Scene(scene);
      return;
    }

    const st = scene && scene.levelState;
    if (!st || !st.isLevel5) return;

    if (!st.heroChosen) {
      if (scene.player && scene.player.body) {
        scene.player.setVelocity(0, 0);
      }
      return;
    }

    syncLevel5MusicState();
    HeroCombat.update(scene, time);

    if (st.labReached || !scene.player || !scene.player.body) return;

    const movingNow = Math.abs(scene.player.body.velocity.x) > 12;
    const dirSign = scene.player.flipX ? 1 : -1;

    (st.companions || []).forEach((comp, idx) => {
      if (!comp.sprite || !comp.sprite.active) return;
      const spacing = idx === 0 ? 24 : 46;
      const targetX = scene.player.x + dirSign * spacing;
      const footOffset = LEVEL5_COMPANION_FOOT_OFFSET[comp.id] || 0;
      comp.sprite.x = Phaser.Math.Linear(comp.sprite.x, targetX, 0.18);
      comp.sprite.y = scene.player.y + footOffset;
      comp.sprite.setFlipX(scene.player.flipX);

      const compKey = comp.sprite.texture.key;
      if (movingNow) {
        if (scene.anims.exists(`${compKey}_run`)) {
          if (!comp.sprite.anims.isPlaying || comp.sprite.anims.currentAnim.key !== `${compKey}_run`) {
            comp.sprite.anims.play(`${compKey}_run`, true);
          }
        } else {
          comp.sprite.setFrame((Math.floor(time / 130) + idx) % 2 === 0 ? 1 : 2);
        }
      } else {
        if (comp.sprite.anims && comp.sprite.anims.isPlaying) {
          comp.sprite.anims.stop();
        }
        comp.sprite.setFrame(0);
      }
    });

    if (isDialogue || st.isKnockingBack) return;

    const duration = st.cycleDuration || 9.6;
    const baseSec = time / 1000;

    updatePortraitsAndArmors(scene, baseSec, duration, time);
    renderPortraitVisionCones(scene, time);

    // Le joueur n'est repéré que s'il BOUGE pendant qu'un regard est actif dans son champ de vision.
    // S'il reste immobile (même dans le cône), il ne perd pas de vie.
    const isMoving =
      Math.abs(scene.player.body.velocity.x) > 18 ||
      Math.abs(scene.player.body.velocity.y) > 25;

    const isInsideActiveVisionCone = (st.portraits || []).some((p) => {
      if (p.state !== 'open') return false;
      if (p.stunnedUntil && time < p.stunnedUntil) return false;
      return Math.abs(scene.player.x - p.x) <= 105;
    });

    if (isMoving && isInsideActiveVisionCone && time > st.spottedCooldown) {
      st.spottedCooldown = time + 1800;
      handleSpottedByPortraits(scene);
    }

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

function computePropCycleState(localSec, duration, isArmor) {
  const t = ((localSec % duration) + duration) % duration;
  if (!isArmor) {
    if (t >= 7.2) return 'open';
    if (t >= 5.4) return 'warning';
    return 'closed';
  }
  // Statues : regarde de face uniquement pendant 2.4s (0..2.4s), sinon regarde sur le côté
  if (t < 2.4) return 'open';
  if (t < 3.4) return 'warning';
  return 'closed';
}

function applyPropStateFrame(pObj, mode) {
  if (!pObj || !pObj.sprite) return;
  if (pObj.hasSheetFrames) {
    pObj.sprite.setTexture(pObj.sheetKey);
    if (pObj.isArmor) {
      // Frame 3 = regard de face actif (cône rouge), Frame 1 = transition, Frame 0 = de côté (sans danger)
      if (mode === 'open') {
        pObj.sprite.setFrame(3);
      } else if (mode === 'warning') {
        pObj.sprite.setFrame(1);
      } else {
        pObj.sprite.setFrame(0);
      }
    } else {
      if (mode === 'closed') {
        pObj.sprite.setFrame(2);
      } else if (mode === 'warning') {
        pObj.sprite.setFrame(1);
      } else {
        pObj.sprite.setFrame(0);
      }
    }
  } else {
    const fallbackKey = mode === 'closed'
      ? 'l5_portrait_closed'
      : (mode === 'warning' ? 'l5_portrait_warn' : 'l5_portrait_open');
    pObj.sprite.setTexture(fallbackKey);
  }
}

function stunPortraitTarget(scene, target) {
  const portrait = target && target.getData ? target.getData('portraitRef') : null;
  if (!portrait) return;
  portrait.stunnedUntil = (scene.time ? scene.time.now : 0) + 2000;
  portrait.state = 'closed';
  applyPropStateFrame(portrait, 'closed');
  portrait.cone.clear();
  if (portrait.whisper) portrait.whisper.setAlpha(0);

  const flash = scene.add.circle(portrait.x, portrait.y, 18, 0x72efdd, 0.55).setDepth(6);
  scene.tweens.add({
    targets: flash,
    scale: 1.8,
    alpha: 0,
    duration: 220,
    onComplete: () => flash.destroy()
  });
}

function rebuildLevel5Companions(scene, chosenHero, baseX, floorY) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5) return;

  (st.companions || []).forEach((c) => {
    if (c && c.sprite && c.sprite.destroy) c.sprite.destroy();
  });
  st.companions = [];

  const allHeroes = [
    { id: 'timio', baseKey: 'timio' },
    { id: 'celes', baseKey: 'celes' },
    { id: 'galathea', baseKey: 'galathea' }
  ];

  allHeroes.filter((h) => h.id !== chosenHero).forEach((compCfg, i) => {
    const sprKey = typeof scene.resolveSpriteKey === 'function'
      ? scene.resolveSpriteKey(compCfg.baseKey)
      : compCfg.baseKey;
    if (scene.textures.exists(sprKey)) {
      const footOffset = LEVEL5_COMPANION_FOOT_OFFSET[compCfg.id] || 0;
      const compSpr = scene.add.sprite(Math.max(40, baseX - 24 * (i + 1)), floorY + footOffset, sprKey, 0)
        .setOrigin(0.5, 1)
        .setDepth(9 - i);
      fitSpriteHeight(compSpr, 112);
      st.companions.push({
        id: compCfg.id,
        sprite: compSpr
      });
    }
  });
}

function updatePortraitsAndArmors(scene, nowSec, duration, time) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || !Array.isArray(st.portraits)) return;

  st.portraits.forEach((p) => {
    if (p.stunnedUntil && time < p.stunnedUntil) {
      p.state = 'closed';
      applyPropStateFrame(p, 'closed');
      if (p.whisper) p.whisper.setAlpha(0);
      return;
    }

    const nextState = computePropCycleState(nowSec + (p.phaseOffset || 0), duration, p.isArmor);
    if (nextState !== p.state) {
      p.state = nextState;
      applyPropStateFrame(p, nextState);

      if (nextState === 'closed') {
        if (p.whisper) p.whisper.setAlpha(0);
      } else if (nextState === 'warning') {
        if (p.whisper) p.whisper.setAlpha(0.95);
        if (!p.isArmor && typeof sfx !== 'undefined' && sfx.playTone) {
          sfx.playTone(320, 90, 0.1, 'triangle', 0.03);
        }
      } else if (nextState === 'open') {
        if (p.whisper) p.whisper.setAlpha(0.6);
        if (!p.isArmor && typeof sfx !== 'undefined' && sfx.playTone) {
          sfx.playTone(150, 140, 0.16, 'sawtooth', 0.04);
        }
      }
    }
  });
}

function renderPortraitVisionCones(scene, time) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || !Array.isArray(st.portraits)) return;
  const gw = typeof GAME_WIDTH !== 'undefined' ? GAME_WIDTH : scene.scale.width;
  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;
  const camX = scene.cameras && scene.cameras.main ? scene.cameras.main.scrollX : 0;

  st.portraits.forEach((p) => {
    p.cone.clear();
    if (p.state !== 'open') return;
    if (p.stunnedUntil && time < p.stunnedUntil) return;
    if (p.x < camX - 180 || p.x > camX + gw + 180) return;

    const pulse = 0.14 + Math.sin(time * 0.01 + p.x) * 0.04;
    p.cone.fillStyle(0xff2a55, pulse);
    p.cone.beginPath();
    p.cone.moveTo(p.x, p.y - 4);
    p.cone.lineTo(p.x - 105, floorY);
    p.cone.lineTo(p.x + 105, floorY);
    p.cone.closePath();
    p.cone.fillPath();
  });
}

function handleSpottedByPortraits(scene) {
  const st = scene && scene.levelState;
  if (!isLevel5Active(scene) || !scene || !st || !st.isLevel5 || scene.isGameOver || scene.isLeavingScene || st.isKnockingBack) return;

  HeroCombat.clearChainVisual(scene);
  st.isKnockingBack = true;
  if (typeof sfx !== 'undefined') {
    if (typeof sfx.hurt === 'function') sfx.hurt();
    else if (typeof sfx.locked === 'function') sfx.locked();
  }

  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(180, 255, 42, 85, false, null, 0.35);
    scene.cameras.main.shake(180, 0.009);
  }

  if (typeof scene.lives === 'number') {
    scene.lives = Math.max(0, scene.lives - 1);
    if (typeof scene.updateHeartsUI === 'function') {
      scene.updateHeartsUI(scene.lives);
    }
    if (scene.lives <= 0 && typeof scene.triggerLevelGameOver === 'function') {
      st.isKnockingBack = false;
      scene.triggerLevelGameOver();
      return;
    }
  }

  const knockbackX = Math.max(110, scene.player.x - 220);
  scene.player.setVelocity(0, 0);

  scene.tweens.add({
    targets: scene.player,
    x: knockbackX,
    duration: 300,
    ease: 'Cubic.easeOut',
    onComplete: () => {
      st.isKnockingBack = false;
    }
  });

  const livesTag = typeof scene.lives === 'number'
    ? ` (${scene.lives} ${scene.lives > 1 ? 'vies' : 'vie'})`
    : '';
  if (scene.objectiveText) {
    scene.objectiveText.setText(`Repéré ! Le couloir te repousse en arrière !${livesTag}`);
  }
}

function triggerLabScene(scene) {
  const st = scene && scene.levelState;
  if (!isLevel5Active(scene) || !st || !st.isLevel5 || st.labReached) return;
  st.labReached = true;

  HeroCombat.clearChainVisual(scene);
  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;
  if (scene.player) scene.player.setVelocity(0, 0);

  (st.portraits || []).forEach((p) => {
    p.cone.clear();
    if (p.whisper) p.whisper.setAlpha(0);
  });

  if (typeof sfx !== 'undefined' && typeof sfx.switchOn === 'function') {
    sfx.switchOn();
  }

  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.flash(450, 255, 255, 255);
  }

  const labBg = scene.add.graphics().setDepth(-1);
  labBg.fillStyle(0x160d2e, 0.96);
  labBg.fillRect(st.doorX - 500, 0, 900, floorY);

  const portraitMorla = scene.add.image(st.doorX - 120, floorY - 125, 'l5_morla_frame').setDepth(5);
  const codexGlow = scene.add.circle(st.doorX - 120, floorY - 125, 34, 0xffbe0b, 0.35).setDepth(4);

  scene.tweens.add({
    targets: codexGlow,
    scale: 1.3,
    alpha: 0.65,
    duration: 800,
    yoyo: true,
    repeat: -1
  });

  if (scene.objectiveText) {
    scene.objectiveText.setText("Vous êtes entrés dans le laboratoire secret de la véritable Morla !");
  }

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
    scene.tweens.add({
      targets: portraitMorla,
      scaleX: 0.15,
      x: portraitMorla.x - 28,
      duration: 450
    });

    const codexSprite = scene.add.image(st.doorX - 120, floorY - 125, 'l5_codex_page').setDepth(7);
    scene.tweens.add({
      targets: codexSprite,
      y: floorY - 150,
      scale: 1.25,
      duration: 500,
      yoyo: true,
      onComplete: () => {
        stopLevel5Music();
        if (typeof scene.playHeroAnim === 'function') {
          scene.playHeroAnim('victory', true);
        }
        if (typeof sfx !== 'undefined' && typeof sfx.victory === 'function') {
          sfx.victory();
        }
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

  const activeId = getLevel5ActiveId(null);
  if (activeId && activeId !== 'level5') {
    stopLevel5Music();
    return;
  }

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
  const activeId = getLevel5ActiveId(null);
  if (activeId && activeId !== 'level5') {
    stopLevel5Music();
    return;
  }

  if (typeof sfx !== 'undefined') {
    if (sfx.bgmTimer) {
      clearInterval(sfx.bgmTimer);
      sfx.bgmTimer = null;
    }
    sfx.currentTrack = 'level5';
    sfx.bgmPaused = false;
  }

  if (!level5Audio) {
    level5Audio = new Audio('./images/jeu/level5/corridor.mp3');
    level5Audio.loop = true;
    level5Audio.preload = 'auto';
  }

  level5AudioActive = true;
  syncLevel5MusicState();

  if (level5Audio.paused && !(typeof sfx !== 'undefined' && sfx.bgmPaused)) {
    level5Audio.play().catch(() => {
      const resumeOnGesture = () => {
        if (level5AudioActive && level5Audio.paused && getLevel5ActiveId(null) === 'level5') {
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

function buildLevel5Textures(scene) {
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

  ['closed', 'warn', 'open'].forEach((mode) => {
    const key = `l5_portrait_${mode}`;
    if (scene.textures.exists(key)) return;
    const c = document.createElement('canvas');
    c.width = 56;
    c.height = 72;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = '#8f6b32';
    ctx.fillRect(0, 0, 56, 72);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(2, 2, 52, 68);
    ctx.fillStyle = '#160f29';
    ctx.fillRect(6, 6, 44, 60);

    ctx.fillStyle = '#3b2d5e';
    ctx.fillRect(16, 38, 24, 28);
    ctx.fillStyle = '#c8b8db';
    ctx.fillRect(20, 18, 16, 20);

    if (mode === 'closed') {
      ctx.fillStyle = '#160f29';
      ctx.fillRect(22, 26, 4, 2);
      ctx.fillRect(30, 26, 4, 2);
    } else if (mode === 'warn') {
      ctx.fillStyle = '#ffe66d';
      ctx.fillRect(22, 24, 4, 4);
      ctx.fillRect(30, 24, 4, 4);
    } else {
      ctx.fillStyle = '#ff2a55';
      ctx.fillRect(21, 23, 5, 5);
      ctx.fillRect(30, 23, 5, 5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(22, 24, 2, 2);
      ctx.fillRect(31, 24, 2, 2);
    }

    scene.textures.addCanvas(key, c);
  });

  if (!scene.textures.exists('l5_lab_door')) {
    const c = document.createElement('canvas');
    c.width = 74;
    c.height = 118;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // 1. Arc et encadrement en pierre gothique assorti aux colonnes du couloir
    ctx.fillStyle = '#261e36';
    ctx.fillRect(4, 14, 66, 104);
    ctx.beginPath();
    ctx.arc(37, 22, 33, Math.PI, 0, false);
    ctx.fill();

    // Ombre portée intérieure de l'alcôve
    ctx.fillStyle = '#141021';
    ctx.fillRect(10, 22, 54, 96);
    ctx.beginPath();
    ctx.arc(37, 22, 27, Math.PI, 0, false);
    ctx.fill();

    // Moulure dorée / bronze fin autour de l'ouverture
    ctx.strokeStyle = '#9c7c44';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 24, 50, 94);

    // 2. Battant en chêne sombre avec double panneau et biseaux
    ctx.fillStyle = '#4a2c18';
    ctx.fillRect(14, 26, 46, 92);

    const panels = [
      { x: 19, y: 31, w: 36, h: 34 },
      { x: 19, y: 72, w: 36, h: 38 }
    ];
    panels.forEach((p) => {
      ctx.fillStyle = '#2c180c';
      ctx.fillRect(p.x - 1, p.y - 1, p.w + 2, p.h + 2);
      ctx.fillStyle = '#5c371e';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = '#754829';
      ctx.fillRect(p.x + 1, p.y + 1, p.w - 2, 2);
      ctx.fillRect(p.x + 1, p.y + 1, 2, p.h - 2);
      ctx.fillStyle = '#361e0f';
      ctx.fillRect(p.x + 1, p.y + p.h - 2, p.w - 2, 2);
      ctx.fillRect(p.x + p.w - 2, p.y + 1, 2, p.h - 2);

      ctx.fillStyle = '#3d2312';
      for (let ly = p.y + 6; ly < p.y + p.h - 4; ly += 6) {
        ctx.fillRect(p.x + 4, ly, p.w - 8, 1);
      }
    });

    // Rainure centrale verticale
    ctx.fillStyle = '#1f1008';
    ctx.fillRect(36, 26, 2, 92);

    // 3. Pentures / bandes en fer forgé travaillées
    const strapsY = [37, 88];
    strapsY.forEach((sy) => {
      ctx.fillStyle = '#1c2029';
      ctx.fillRect(12, sy, 50, 6);
      ctx.fillStyle = '#566075';
      ctx.fillRect(13, sy + 1, 48, 1);
      ctx.fillStyle = '#101318';
      ctx.fillRect(13, sy + 4, 48, 1);

      ctx.fillStyle = '#2d3442';
      ctx.fillRect(59, sy - 1, 4, 8);
      ctx.fillRect(62, sy + 1, 3, 4);

      [17, 27, 46, 56].forEach((rx) => {
        ctx.fillStyle = '#aeb8cc';
        ctx.fillRect(rx, sy + 2, 2, 2);
      });
    });

    // 4. Serrure et anneau forgé au centre droit
    ctx.fillStyle = '#262b36';
    ctx.fillRect(43, 62, 8, 11);
    ctx.fillStyle = '#8b95a8';
    ctx.fillRect(44, 63, 6, 1);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(46, 66, 2, 4);
    ctx.strokeStyle = '#9aa4b8';
    ctx.lineWidth = 2;
    ctx.strokeRect(44, 71, 6, 5);

    scene.textures.addCanvas('l5_lab_door', c);
  }

  if (!scene.textures.exists('l5_morla_frame')) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 80;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(0, 0, 64, 80);
    ctx.fillStyle = '#2b1647';
    ctx.fillRect(6, 6, 52, 68);
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(18, 16, 28, 22);
    ctx.fillStyle = '#e0aaff';
    ctx.fillRect(22, 22, 20, 16);
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(24, 27, 3, 3);
    ctx.fillRect(37, 27, 3, 3);
    scene.textures.addCanvas('l5_morla_frame', c);
  }

  if (!scene.textures.exists('l5_codex_page')) {
    const c = document.createElement('canvas');
    c.width = 40;
    c.height = 48;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff3b0';
    ctx.fillRect(2, 2, 36, 44);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, 36, 44);
    ctx.fillStyle = '#5a189a';
    ctx.fillRect(8, 10, 24, 3);
    ctx.fillRect(8, 17, 20, 3);
    ctx.fillStyle = '#ff2a55';
    ctx.beginPath();
    ctx.arc(20, 31, 6, 0, Math.PI * 2);
    ctx.fill();
    scene.textures.addCanvas('l5_codex_page', c);
  }
}
