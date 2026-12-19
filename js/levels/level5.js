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

// RÉGLAGE MANUEL DES ÉLÉMENTS DU COULOIR (PHASE 1 ~5900PX) :
// - type: 'portrait' (alterne tableau1..6) ou 'armor' (statue armure)
// - x: position horizontale dans le couloir (augmente pour décaler à droite)
// - offsetY: réglage fin vertical en pixels (+ = descend, - = monte)
const LEVEL5_PROPS = [
  { type: 'portrait', x: 340,  offsetY: 0 },
  { type: 'portrait', x: 685,  offsetY: 0 },
  { type: 'armor',    x: 940,  offsetY: 30 },
  { type: 'portrait', x: 1365, offsetY: 0 },
  { type: 'portrait', x: 1705, offsetY: 0 },
  { type: 'armor',    x: 1962, offsetY: 30 },
  { type: 'portrait', x: 2390, offsetY: 0 },
  { type: 'portrait', x: 2730, offsetY: 0 },
  { type: 'armor',    x: 2990, offsetY: 30 },
  { type: 'portrait', x: 3412, offsetY: 0 },
  { type: 'portrait', x: 3755, offsetY: 0 },
  { type: 'armor',    x: 4015, offsetY: 30 },
  { type: 'portrait', x: 4437, offsetY: 0 },
  { type: 'portrait', x: 4780, offsetY: 0 },
  { type: 'armor',    x: 5040, offsetY: 30 },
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
  if (!scene.textures.exists('morla_portrait')) {
    scene.load.image('morla_portrait', './images/jeu/level5/morla_portrait.jpeg');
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
  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') {
    sfx.stopBGM();
  }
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
    if (Array.isArray(st.spiders)) {
      st.spiders.forEach((sp) => {
        if (sp && sp.web && sp.web.destroy) {
          try { sp.web.destroy(); } catch (e) {}
        }
        if (sp && sp.sprite && sp.sprite.destroy) {
          try { sp.sprite.destroy(); } catch (e) {}
        }
      });
      st.spiders = [];
    }
    if (Array.isArray(st.hearts)) {
      st.hearts.forEach((h) => {
        if (h && h.sprite) {
          try { scene.tweens.killTweensOf(h.sprite); } catch (e) {}
          if (h.sprite.destroy) {
            try { h.sprite.destroy(); } catch (e) {}
          }
        }
      });
      st.hearts = [];
    }
    st._spiderSpawnIdx = 0;

    if (st.spidersGroup && typeof st.spidersGroup.clear === 'function') {
      try { st.spidersGroup.clear(true, true); } catch (e) {}
      st.spidersGroup = null;
    }
    st.heroChosen = false;
    st._heroModalOpened = false;
    st.isLevel5 = false;
  }
  if (scene.physics && scene.physics.world) {
    scene.physics.world.gravity.y = 900;
  }
}


// =========================================================
// NIVEAU 5 : LA TOUR NUAGE — LE COULOIR SANS FIN & LA FUITE
// =========================================================
registerLevel({
  id: 'level5',
  order: 5,
  useDefinitiveHeroes: true,
  heroTargetHeight: 74,
  menuLabel: 'Niveau 5 : La Tour Nuage',
  hudTitle: 'TIMIO',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: "Avance quand les regards se ferment !",
  maxLives: 3,
  worldWidth: 12600,
  worldHeight: 480,
  floorY: 424,
  noDefaultBg: true,
  victoryBgKey: 'couloir_bg',
  noCameraFollow: false,
  cameraZoom: 1,
  spawn: { x: 110, y: 424 },

  intro: {
    header: 'NIVEAU 5 : LA TOUR NUAGE',
    text: "Le voyage vers la tour nuage débute. Nos amis décident de pénétrer dans la tour nuage par les terrasses plutôt que de frapper à la porte d'entrée.\nIls pensent que ce sera plus difficile de se faire repérer car personne ne s'attendra à trouver un groupe de 3 jeunes gens débarquer par les cieux.",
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
          text: "Nous y voilà, le sommet de la Tour Nuage ! Restons sur nos gardes."
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Célès, tu peux projeter ton esprit pour faire du repérage à travers les murs pendant qu'on monte la garde autour de ton corps ?\nJ'ouvre un canal par télépathie en permanence pour que l'on puisse se parler. "
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Entendu. Je vais fouiller les étages... (Seule en fouillant) : Punaise ! Il y a beaucoup de portes... Tiens, au 3ᵉ étage il y a un laboratoire, et une plume qui bouge toute seule devant le portrait d'une sorcière sinistre. Je vais aller voir."
        },
        {
          speaker: '',
          color: '#d8cbff',
          text: "Pendant ce temps, Timio et Galathéa furent surpris par une sorcière sur son balai, qui venait à la Tour Nuage."
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Galathéa, on a de la visite... Une sorcière sur un balai fonce droit sur nous ! Impossible d'entrer dans son esprit, quelque chose me bloque !"
        },
        {
          speaker: 'SORCIÈRE SUR SON BALAI',
          portraitKey: 'sorcierebalai',
          color: '#ff758f',
          text: "Que venez-vous faire ici, étrangers ?! Vous n'avez pas à être ici, les vents sont puissants sur cette terrasse, vous pourriez en tomber !"
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Notre amie a fait un malaise à cause de l'altitude ! Elle a déjà le vertige en haut d'un escabeau, aidez-nous s'il vous plaît !"
        },
        {
          speaker: 'SORCIÈRE SUR SON BALAI',
          portraitKey: 'sorcierebalai',
          color: '#ff758f',
          text: "Très bien, venez avec moi !"
        }
      ]
    },
    {
      title: 'LA SALLE DES POTIONS',
      imageKey: 'cine_salle_potions',
      imagePath: './images/jeu/level5/salle_potions.jpeg',
      lines: [
        {
          speaker: '',
          color: '#d8cbff',
          text: "Pendant qu'elle fouillait les étages, Célès fut surprise par une voix inattendue."
        },
        {
          speaker: 'VOIX MYSTÉRIEUSE',
          color: '#ffd166',
          text: "« Célès, tes amis courent un danger, regarde attentivement le tableau et rejoins-les... »"
        },
        {
          speaker: '',
          color: '#d8cbff',
          text: "Célès venait d'entendre une voix qu'elle reconnaîtrait parmi tant d'autres. Mais quelque chose clochait."
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Grand-mère ? C'est toi ? C'est... impossible, tu es... morte il y a deux ans."
        },
        {
          speaker: '',
          color: '#d8cbff',
          text: "Célès observa le tableau et y découvrit une sorcière qui s'appelait Morla, gardienne de la Tour Nuage. Elle rompit le sort pour reprendre place dans son corps."
        },
        {
          speaker: '',
          color: '#d8cbff',
          text: "Célès revint à elle et reconnut la sorcière qui avait accueilli le trio... Elle eut un mauvais pressentiment."
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "(Par télépathie) Timio, Galathéa, méfiez-vous ! La vraie Morla sur le portrait est une vieille sorcière aux cheveux blancs, elle ne lui ressemble pas ! Celle-ci est une impostrice ! Je sais où est le codex, mais avec cette sorcière sur le dos, on ne va pas pouvoir l'atteindre."
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "(Par télépathie) Je demande à nos griffons de saccager les vitraux tout en haut pour faire diversion. Dès qu'elle monte voir, on file !"
        },
        {
          speaker: '',
          color: '#d8cbff',
          text: "Un fracas de vitres brisées retentit au sommet. Furieuse, la sorcière s'élance hors de la salle. Quelques instants après, au moment où le trio allait s'enfuir, un corbeau noir qui les observait croassa bruyamment et s'envola pour prévenir la sorcière de leur fuite."
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Sale piaf des enfers, il va la prévenir ! Vite, fuyons par le couloir de droite !"
        },
        {
          speaker: '',
          color: '#d8cbff',
          text: "Le trio s'engagea dans les tréfonds de la Tour Nuage et choisit de passer par une porte qui menait à un couloir rempli de portraits."
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Mais qu'est-ce que c'est que ce bazar ?! Plus on avance vers la porte au fond de ce couloir, plus le couloir s'allonge... Et tous ces portraits nous fixent en chuchotant ! Et... la porte qu'on vient de passer a disparu ! On ne peut plus faire demi-tour."
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: "Les filles, j'ai compris !  Il ne faut pas bouger si on est dans leur champ de vision ! On doit avancer quand ils ferment leurs yeux !"
        }
      ]
    }
  ],

  buildLevel(scene) {
    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    const worldW = scene.worldWidth || lvlCfg.worldWidth || 12600;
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
      defaultTargetHeight: lvlCfg.heroTargetHeight || 74,
      timioTargetHeight: 74,
      keepOriginBottom: true
    });

    st.isLevel5 = true;
    st.levelId = 'level5';
    st.phase = 'stealth'; // 'stealth' (Phase 1) -> 'escape' (Phase 2)
    st.corridorLength = 5805; // Emplacement de la porte du laboratoire (fin Phase 1)
    st.exitDoorX = worldW - 46; // Sortie collée tout au bord droit (fin Phase 2)
    st.cycleDuration = 9.6;
    st.spottedCooldown = 0;
    st.isKnockingBack = false;
    st.labReached = false;
    st.escapeCompleted = false;
    st.spiders = [];
    st.hearts = [];
    st._spiderSpawnIdx = 0;
    st.spidersGroup = scene.physics.add.group();
    st.spiderSpawnTimer = 0;
    st.spidersDefeated = 0;
    st.spiderHitCooldown = 0;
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

      const phaseOffset = wantArmor ? (st.cycleDuration * 0.5) : ((idx % 2) * 0.4);

      const propY = (wantArmor ? armorBaseY : portraitBaseY) + customOffsetY;
      const propSprite = hasSheetFrames
        ? scene.add.sprite(px, propY, initialTex, initialFrame).setDepth(-2)
        : scene.add.image(px, propY, initialTex).setDepth(-2);

      if (wantArmor) {
        propSprite.setOrigin(0.5, 1);
      }

      const targetPropH = wantArmor ? 240 : 250;
      if (typeof fitSpriteHeight === 'function') {
        fitSpriteHeight(propSprite, targetPropH);
      }

      const coneGfx = scene.add.graphics().setDepth(3);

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

    // Porte du laboratoire (fin Phase 1)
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

    // Grande sortie vers la tour (fin Phase 2), alignée sur la porte de Morla
  st.exitDoor = scene.add.image(st.exitDoorX, floorY - 42, 'l5_lab_door')
    .setOrigin(0.5, 1)
    .setScale(1.12)
    .setDepth(-1);
  st.exitAura = scene.add.circle(st.exitDoorX, floorY - 108, 48, 0x72efdd, 0.18).setDepth(-2);
  scene.tweens.add({
    targets: st.exitAura,
    scale: 1.22,
    alpha: 0.34,
    duration: 950,
    yoyo: true,
    repeat: -1
  });


    // const chosenHero = scene.selectedHeroId || lvlCfg.initialHero || 'timio';
    // rebuildLevel5Companions(scene, chosenHero, spawnCfg.x || 110, floorY);

    const onLevel5Cleanup = () => {
      scene.events.off('shutdown', onLevel5Cleanup);
      scene.events.off('destroy', onLevel5Cleanup);
      (scene);
    };
    scene.events.once('shutdown', onLevel5Cleanup);
    scene.events.once('destroy', onLevel5Cleanup);

  },

  onAfterPlayerCreate(scene) {
    if (!isLevel5Active(scene) || !scene || !scene.player) return;
    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;
    scene.player.setOrigin(0.5, 1);
    scene.player.setPosition(spawnCfg.x || 110, floorY - 40);
  },

  onStart(scene) {
    if (!isLevel5Active(scene)) return;
    const st = scene.levelState;
    if (st && st._heroModalOpened) return;
    if (st) st._heroModalOpened = true;

    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
    const floorY = scene.floorY || lvlCfg.floorY || 424;

    HeroCombat.openSelectionModal(
      scene,
      (choice) => {
        if (!isLevel5Active(scene)) return;
        if (scene.levelState) {
          scene.levelState.selectedHero = choice.key;
          scene.levelState.heroChosen = true;
        }
        rebuildLevel5Companions(scene, choice.key, spawnCfg.x || 110, floorY);
        if (scene.player) {
          scene.player.setOrigin(0.5, 1);
          scene.player.setPosition(spawnCfg.x || 110, floorY - 40);
          scene.player.setVelocity(0, 0);
        }
        if (scene.objectiveText) {
          scene.objectiveText.setText("Avance quand les regards se ferment !");
        }
        if (typeof sfx !== 'undefined' && typeof sfx.startBGM === 'function') {
          sfx.startBGM('level5');
        }
      },
      { title: 'CHOISIS TON HÉROS POUR LA TOUR NUAGE' }
    );
  },

  onAction(scene) {
    if (!isLevel5Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel5 || !st.heroChosen || st.escapeCompleted) return;

    if (st.phase === 'stealth') {
      if (st.labReached) return;
      if (Math.abs(scene.player.x - st.doorX) < 75) {
        triggerLabScene(scene);
        return;
      }
      HeroCombat.performAttack(scene, null, null);
      return;
    }

    if (st.phase === 'escape') {
      HeroCombat.performAttack(scene, st.spidersGroup, damageLevel5Spider);
    }
  },

  onUltimate(scene) {
    if (!isLevel5Active(scene) || !scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || !st.isLevel5 || !st.heroChosen || st.escapeCompleted) return;
    if (st.phase === 'stealth' && st.labReached) return;

    if (st.phase === 'escape') {
      HeroCombat.performAttack(scene, st.spidersGroup, damageLevel5Spider);
    } else {
      HeroCombat.performAttack(scene, null, null);
    }
  },


  onUpdate(scene, time, delta, isDialogue) {
    if (!isLevel5Active(scene)) return;
    if (scene.player && scene.player.originY !== 1) {
      scene.player.setOrigin(0.5, 1);
    }

    const st = scene && scene.levelState;
    if (!st || !st.isLevel5) return;

    if (!st.heroChosen) {
      if (scene.player && scene.player.body) {
        scene.player.setVelocity(0, 0);
      }
      if (!st._heroModalOpened) {
        st._heroModalOpened = true;
        const lvlCfg = scene.levelConfig || {};
        const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 424 };
        const floorY = scene.floorY || lvlCfg.floorY || 424;

        HeroCombat.openSelectionModal(
          scene,
          (choice) => {
            if (!isLevel5Active(scene)) return;
            if (scene.levelState) {
              scene.levelState.selectedHero = choice.key;
              scene.levelState.heroChosen = true;
            }
            rebuildLevel5Companions(scene, choice.key, spawnCfg.x || 110, floorY);
            if (scene.player) {
              scene.player.setOrigin(0.5, 1);
              scene.player.setPosition(spawnCfg.x || 110, floorY - 40);
              scene.player.setVelocity(0, 0);
            }
            if (scene.objectiveText) {
              scene.objectiveText.setText("Avance quand les regards se ferment !");
            }
            if (typeof sfx !== 'undefined' && typeof sfx.startBGM === 'function') {
              sfx.startBGM('level5');
            }
          },
          { title: 'CHOISIS TON HÉROS POUR LA TOUR NUAGE' }
        );
      }
      return;
    }

    HeroCombat.update(scene, time);

    if (!scene.player || !scene.player.body) return;
    if (isDialogue || st.escapeCompleted || (st.phase === 'stealth' && st.labReached)) {
      scene.player.setVelocity(0, 0);
      (st.companions || []).forEach((comp) => {
        if (!comp.sprite || !comp.sprite.active) return;
        if (comp.sprite.anims && comp.sprite.anims.isPlaying) {
          comp.sprite.anims.stop();
        }
        comp.sprite.setFrame(0);
      });
      return;
    }

      const movingNow = Math.abs(scene.player.body.velocity.x) > 12;
  const isJumping = !scene.player.body.blocked.down;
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
    if (isJumping) {
      if (scene.anims.exists(`${compKey}_jump`)) {
        if (!comp.sprite.anims.isPlaying || comp.sprite.anims.currentAnim.key !== `${compKey}_jump`) {
          comp.sprite.anims.play(`${compKey}_jump`, true);
        }
      } else {
        if (comp.sprite.anims && comp.sprite.anims.isPlaying) {
          comp.sprite.anims.stop();
        }
        comp.sprite.setFrame(2);
      }
    } else if (movingNow) {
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

    if (st.phase === 'escape') {
      updateEscapePhase(scene, time, delta);
      return;
    }

    if (st.isKnockingBack) return;

    const duration = st.cycleDuration || 9.6;
    const baseSec = time / 1000;

    updatePortraitsAndArmors(scene, baseSec, duration, time);
    renderPortraitVisionCones(scene, time);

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
    text: "Célès tient entre ses mains le premier fragment du codex que lui avait remis la véritable gardienne de la tour.\nIl était temps de rentrer à la cité.",
    replayLabel: '↺ REJOUER LA TOUR NUAGE'
  }
});

// =========================================================
// PHASE 2 : FUITE DANS LE COULOIR & VAGUES D'ARAIGNÉES
// =========================================================
function spawnEscapeHearts(scene) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5) return;

  if (Array.isArray(st.hearts)) {
    st.hearts.forEach((h) => {
      if (h && h.sprite) {
        try { scene.tweens.killTweensOf(h.sprite); } catch (e) {}
        if (h.sprite.destroy) {
          try { h.sprite.destroy(); } catch (e) {}
        }
      }
    });
  }
  st.hearts = [];

  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;
  const texKey = scene.textures.exists('heart_full') ? 'heart_full' : 'sparkle';
  const heartPositions = [8050, 10300];

  heartPositions.forEach((hx) => {
    const spr = scene.add.image(hx, floorY - 34, texKey)
      .setScale(texKey === 'heart_full' ? 0.46 : 2.2)
      .setDepth(9);
    scene.tweens.add({
      targets: spr,
      y: floorY - 44,
      duration: 750,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    st.hearts.push({ sprite: spr, collected: false });
  });
}

function startEscapePhase(scene) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5) return;

  st.phase = 'escape';
  st.spiderSpawnTimer = 900;
  st.spiderHitCooldown = 0;
  st._spiderSpawnIdx = 0;

  if (scene.checkpoint) {
    scene.checkpoint.x = st.doorX + 90;
    scene.checkpoint.y = (scene.floorY || 424) - 20;
  }

  if (st.labDoor) {
    scene.tweens.add({ targets: st.labDoor, alpha: 0.25, duration: 400 });
  }
  if (st.doorAura) {
    scene.tweens.add({ targets: st.doorAura, alpha: 0, duration: 400 });
  }

  if (scene.cameras && scene.cameras.main) {
    scene.cameras.main.shake(300, 0.008);
  }
  if (typeof sfx !== 'undefined' && typeof sfx.roar === 'function') {
    sfx.roar();
  }

  if (scene.objectiveText) {
    scene.objectiveText.setText("Fuyez vers la sortie de la tour ! Éliminez les araignées (ACTION / E) !");
  }

  spawnEscapeHearts(scene);
  spawnSpiderWave(scene, 2);
}

function spawnSpiderWave(scene, count = 1) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || !scene.player) return;
  if (!st.spidersGroup) {
    st.spidersGroup = scene.physics.add.group();
  }

  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;
  for (let i = 0; i < count; i++) {
    const fromCeiling = (st._spiderSpawnIdx || 0) % 2 === 1;
    st._spiderSpawnIdx = (st._spiderSpawnIdx || 0) + 1;

    const spawnX = fromCeiling
      ? Phaser.Math.Clamp(scene.player.x + Phaser.Math.Between(170, 390) + i * 65, st.doorX + 100, st.exitDoorX - 90)
      : Math.min(st.exitDoorX - 60, scene.player.x + 380 + i * 95);

    if (!fromCeiling && spawnX <= scene.player.x + 80) continue;

    const startY = fromCeiling ? 0 : floorY - 2;
    const dropSpeed = fromCeiling ? Phaser.Math.Between(115, 150) : 0;

    const spSprite = st.spidersGroup.create(spawnX, startY, 'l5_spider')
      .setOrigin(0.5, 1)
      .setDepth(8);
    spSprite.setScale(1.25);

    if (spSprite.body) {
      spSprite.body.setAllowGravity(false);
      // Hitbox sur toute la hauteur de l'araignée (48x34 x1.25) pour bien matcher shotY = 0.56
      spSprite.body.setSize(42, 34);
      spSprite.body.setOffset(3, 0);
      if (fromCeiling) {
        spSprite.setVelocityY(dropSpeed);
      }
    }

    const web = fromCeiling ? scene.add.graphics().setDepth(7) : null;

    const spObj = {
      sprite: spSprite,
      web,
      state: fromCeiling ? 'descending' : 'chase',
      dropSpeed,
      hp: 2,
      speed: Phaser.Math.Between(92, 138),
      bobOffset: Math.random() * Math.PI * 2,
      alive: true
    };
    spSprite.setData('spiderRef', spObj);
    st.spiders.push(spObj);
  }
}

function damageLevel5Spider(scene, target, dmg = 1) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || !scene.player) return;

  const sp = target && target.getData ? target.getData('spiderRef') : null;
  if (!sp || !sp.alive || !target.active) return;

  sp.hp -= dmg;
  target.setTint(0xff595e);

  const knockDir = target.x >= scene.player.x ? 1 : -1;
  target.x = Phaser.Math.Clamp(target.x + knockDir * 40, st.doorX + 20, st.exitDoorX - 20);

  scene.time.delayedCall(120, () => {
    if (target && target.active) target.clearTint();
  });

  if (typeof sfx !== 'undefined' && typeof sfx.switchOn === 'function') {
    sfx.switchOn();
  }

  if (sp.hp <= 0) {
    sp.alive = false;
    st.spidersDefeated += 1;
    if (sp.web && sp.web.destroy) {
      sp.web.destroy();
      sp.web = null;
    }
    const burst = scene.add.circle(target.x, target.y - 22, 18, 0xc4b0ff, 0.7).setDepth(12);
    scene.tweens.add({
      targets: burst,
      scale: 2.2,
      alpha: 0,
      duration: 240,
      onComplete: () => burst.destroy()
    });
    target.destroy();
    st.spiders = st.spiders.filter((item) => item.alive);
  }
}

function updateEscapePhase(scene, time, delta) {
  const st = scene && scene.levelState;
  if (!st || !st.isLevel5 || st.escapeCompleted) return;

  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 424;

  // Ramassage des cœurs de soin (uniquement s'il manque au moins 1 vie)
  if (Array.isArray(st.hearts) && scene.lives < scene.maxLives) {
    st.hearts.forEach((h) => {
      if (!h || h.collected || !h.sprite || !h.sprite.active) return;
      const dxH = Math.abs(scene.player.x - h.sprite.x);
      const dyH = Math.abs((scene.player.y - 34) - h.sprite.y);
      if (dxH < 36 && dyH < 48) {
        h.collected = true;
        scene.lives = Math.min(scene.maxLives, scene.lives + 1);
        if (typeof scene.updateHeartsUI === 'function') {
          scene.updateHeartsUI(scene.lives - 1);
        }
        if (typeof sfx !== 'undefined' && typeof sfx.switchOn === 'function') {
          sfx.switchOn();
        }
        const healFx = scene.add.circle(h.sprite.x, h.sprite.y, 16, 0xff758f, 0.75).setDepth(12);
        scene.tweens.add({
          targets: healFx,
          scale: 2.2,
          alpha: 0,
          duration: 260,
          onComplete: () => healFx.destroy()
        });
        scene.tweens.killTweensOf(h.sprite);
        h.sprite.destroy();
      }
    });
  }

  st.spiderSpawnTimer -= delta;
  if (st.spiderSpawnTimer <= 0 && st.spiders.length < 8 && scene.player.x < st.exitDoorX - 280) {
    spawnSpiderWave(scene, scene.player.x > 9000 ? 2 : 1);
    st.spiderSpawnTimer = 2400;
  }

  for (let i = st.spiders.length - 1; i >= 0; i--) {
    const sp = st.spiders[i];
    if (!sp.alive || !sp.sprite || !sp.sprite.active) {
      if (sp.web && sp.web.destroy) {
        sp.web.destroy();
        sp.web = null;
      }
      st.spiders.splice(i, 1);
      continue;
    }

    const dx = scene.player.x - sp.sprite.x;

    if (sp.state === 'descending') {
      if (sp.sprite.body) {
        sp.sprite.setVelocityX(0);
        sp.sprite.setVelocityY(sp.dropSpeed);
      } else {
        sp.sprite.y += (sp.dropSpeed * delta) / 1000;
      }

      if (sp.web) {
        sp.web.clear();
        sp.web.lineStyle(2, 0xe2e8f0, 0.78);
        sp.web.beginPath();
        sp.web.moveTo(sp.sprite.x, 0);
        sp.web.lineTo(sp.sprite.x, Math.max(0, sp.sprite.y - 24));
        sp.web.strokePath();
      }

      if (sp.sprite.y >= floorY - 2) {
        sp.sprite.y = floorY - 2;
        if (sp.sprite.body) sp.sprite.setVelocityY(0);
        sp.state = 'chase';
        if (sp.web && sp.web.destroy) {
          sp.web.destroy();
          sp.web = null;
        }
      }
    } else {
      if (sp.sprite.body) {
        sp.sprite.setVelocityX(Math.abs(dx) > 10 ? Math.sign(dx) * sp.speed : 0);
      } else if (Math.abs(dx) > 10) {
        sp.sprite.x += Math.sign(dx) * (sp.speed * delta) / 1000;
      }
      if (Math.abs(dx) > 10) {
        sp.sprite.setFlipX(dx > 0);
      }
      sp.sprite.y = floorY - 2 - Math.abs(Math.sin(time * 0.012 + sp.bobOffset)) * 5;
    }

    if (Math.abs(dx) < 34 && Math.abs(scene.player.y - sp.sprite.y) < 55 && time > st.spiderHitCooldown) {
      st.spiderHitCooldown = time + 1200;
      scene.respawnAtCheckpoint("Une araignée vous a attaqués !");
      sp.sprite.x = Phaser.Math.Clamp(
        sp.sprite.x + (dx >= 0 ? -70 : 70),
        st.doorX + 20,
        st.exitDoorX - 20
      );
    }
  }

  if (scene.player.x >= st.exitDoorX - 48) {
    st.escapeCompleted = true;
    scene.player.setVelocity(0, 0);
    st.spiders.forEach((sp) => {
      if (sp.web && sp.web.destroy) {
        sp.web.destroy();
        sp.web = null;
      }
      if (sp.sprite && sp.sprite.active) sp.sprite.destroy();
    });
    st.spiders = [];
    if (st.spidersGroup && typeof st.spidersGroup.clear === 'function') {
      st.spidersGroup.clear(true, true);
    }
    if (Array.isArray(st.hearts)) {
      st.hearts.forEach((h) => {
        if (h && h.sprite) {
          scene.tweens.killTweensOf(h.sprite);
          if (h.sprite.active) h.sprite.destroy();
        }
      });
      st.hearts = [];
    }

    if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
    if (typeof scene.playHeroAnim === 'function') scene.playHeroAnim('victory', true);
    if (typeof sfx !== 'undefined' && typeof sfx.victory === 'function') sfx.victory();

    if (scene.objectiveText) {
      scene.objectiveText.setText("Sortie de la Tour Nuage atteinte ! Victoire !");
    }

    scene.time.delayedCall(750, () => {
      if (scene.sys && scene.sys.isActive() && isLevel5Active(scene) && !scene.isLeavingScene) {
        scene.scene.start('VictoryScene', { levelId: 'level5' });
      }
    });
  }
}



function computePropCycleState(localSec, duration, isArmor) {
  const t = ((localSec % duration) + duration) % duration;
  if (!isArmor) {
    if (t >= 7.2) return 'open';
    if (t >= 5.4) return 'warning';
    return 'closed';
  }
  if (t < 2.4) return 'open';
  if (t < 3.4) return 'warning';
  return 'closed';
}

function applyPropStateFrame(pObj, mode) {
  if (!pObj || !pObj.sprite) return;
  if (pObj.hasSheetFrames) {
    pObj.sprite.setTexture(pObj.sheetKey);
    if (pObj.isArmor) {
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

  // Nettoyage radical des anciens compagnons
  if (Array.isArray(st.companions)) {
    st.companions.forEach((c) => {
      if (c && c.sprite && c.sprite.destroy) {
        c.sprite.destroy();
      }
    });
  }
  st.companions = [];

  const activeId = chosenHero || scene.activeHeroKey || scene.selectedHeroId || 'timio';
  scene.selectedHeroId = activeId;

  const allHeroes = [
    { id: 'timio', baseKey: 'timio' },
    { id: 'celes', baseKey: 'celes' },
    { id: 'galathea', baseKey: 'galathea' }
  ];

  allHeroes.filter((h) => h.id !== activeId).forEach((compCfg, i) => {
    const sprKey = typeof scene.resolveSpriteKey === 'function'
      ? scene.resolveSpriteKey(compCfg.baseKey)
      : compCfg.baseKey;
    if (scene.textures.exists(sprKey)) {
      const footOffset = LEVEL5_COMPANION_FOOT_OFFSET[compCfg.id] || 0;
      const compSpr = scene.add.sprite(Math.max(40, baseX - 24 * (i + 1)), floorY + footOffset, sprKey, 0)
        .setOrigin(0.5, 1)
        .setDepth(9 - i);
      fitSpriteHeight(compSpr, 74);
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

  const morlaTex = scene.textures.exists('morla_portrait') ? 'morla_portrait' : 'l5_morla_frame';
  const portraitMorla = scene.add.image(st.doorX - 120, floorY - 125, morlaTex).setDepth(5);
  if (morlaTex === 'morla_portrait' && typeof fitSpriteHeight === 'function') {
    fitSpriteHeight(portraitMorla, 90);
  }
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
      text: "Vite, fouillons cet endroit ! Regardez ce tableau, c'est celui de la vraie gardienne de la Tour Nuage et... Elle a bougé !"
    },
    {
      speaker: 'VRAIE MORLA (TABLEAU)',
      portraitKey: 'morla_portrait',
      color: '#ffd166',
      text: "Bas les pattes ! Qui êtes-vous et que venez-vous faire dans mon laboratoire ?! Une impostrice se fait déjà passer pour moi dans cette tour..."
    },
    {
      speaker: 'TIMIO',
      portraitFrame: 0,
      color: '#72efdd',
      text: "On vient de la Terre ! On... on cherche un Codex pour sauver Terraria et rentrer chez nous, sur Terre."
    },
    {
      speaker: 'VRAIE MORLA (TABLEAU)',
      portraitKey: 'morla_portrait',
      color: '#ffd166',
      text: "La Terre... J'ai déjà reçu la visite d'une femme magnifique et courageuse qui m'a sauvé la vie autrefois. Elle te ressemblait, jeune fille aux cheveux blancs argentés. Je suis sûre que c'était ta grand-mère... Célès !"
    },
    {
      speaker: 'CÉLÈS',
      portraitFrame: 1,
      color: '#e0aaff',
      text: "Ma grand-mère... Vanessa est venue ici ?! C'était donc bien sa voix que j'entendais..."
    },
    {
      speaker: 'VRAIE MORLA (TABLEAU)',
      portraitKey: 'morla_portrait',
      color: '#ffd166',
      text: "Je lui dois tout, c'était une personne extraordinaire. Prenez ce premier fragment du Codex caché derrière mon portrait, et fuyez vite par les escaliers avant que l'impostrice ne revienne !"
    }
  ];

  const beginEscape = () => {
    const codexSprite = scene.add.image(st.doorX - 120, floorY - 125, 'l5_codex_page').setDepth(7);
    scene.tweens.add({
      targets: codexSprite,
      y: floorY - 150,
      scale: 1.25,
      duration: 500,
      yoyo: true,
      onComplete: () => {
        codexSprite.destroy();
        codexGlow.destroy();

        const celesLine = [
          {
            speaker: 'CÉLÈS',
            portraitFrame: 1,
            color: '#e0aaff',
            text: "Maintenant qu'on possède le Codex, il est temps de rentrer."
          }
        ];

        if (typeof scene.startDialogue === 'function') {
          scene.startDialogue(celesLine, () => startEscapePhase(scene));
        } else {
          startEscapePhase(scene);
        }
      }
    });
  };

  if (typeof scene.startDialogue === 'function') {
    scene.startDialogue(morlaDialogue, beginEscape);
  } else {
    beginEscape();
  }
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

  if (!scene.textures.exists('l5_spider')) {
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 34;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    ctx.strokeStyle = '#1e1633';
    ctx.lineWidth = 3;
    const legPairs = [
      [18, 18, 6, 10, 2, 22],
      [18, 20, 8, 16, 4, 30],
      [30, 18, 42, 10, 46, 22],
      [30, 20, 40, 16, 44, 30]
    ];
    legPairs.forEach(([x0, y0, x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });

    ctx.fillStyle = '#2b1b42';
    ctx.beginPath();
    ctx.ellipse(24, 20, 11, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4c2f75';
    ctx.beginPath();
    ctx.ellipse(24, 18, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff2a55';
    ctx.fillRect(19, 18, 3, 3);
    ctx.fillRect(26, 18, 3, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(20, 18, 1, 1);
    ctx.fillRect(27, 18, 1, 1);

    scene.textures.addCanvas('l5_spider', c);
  }

  if (!scene.textures.exists('l5_tower_exit')) {
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 162;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // 1. Grande arche en pierre gothique assortie aux colonnes du couloir
    ctx.fillStyle = '#261e36';
    ctx.fillRect(2, 34, 92, 128);
    ctx.beginPath();
    ctx.arc(48, 38, 46, Math.PI, 0, false);
    ctx.fill();

    // Pierre de taille / relief
    ctx.strokeStyle = '#3d3054';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 38, 88, 122);

    // 2. Intérieur de l'arche (profondeur)
    ctx.fillStyle = '#120e21';
    ctx.fillRect(12, 42, 72, 120);
    ctx.beginPath();
    ctx.arc(48, 42, 36, Math.PI, 0, false);
    ctx.fill();

    // 3. Double battant en chêne sombre entrouvert / portail lumineux
    const grad = ctx.createLinearGradient(0, 20, 0, 162);
    grad.addColorStop(0, '#c8fff8');
    grad.addColorStop(0.5, '#72efdd');
    grad.addColorStop(1, '#1b6ca8');
    ctx.fillStyle = grad;
    ctx.fillRect(18, 46, 60, 116);
    ctx.beginPath();
    ctx.arc(48, 46, 30, Math.PI, 0, false);
    ctx.fill();

    // Faisceau clair au centre
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.fillRect(36, 46, 24, 116);

    // 4. Moulure dorée fine autour de l'arche
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(48, 42, 36, Math.PI, 0, false);
    ctx.moveTo(12, 42);
    ctx.lineTo(12, 162);
    ctx.moveTo(84, 42);
    ctx.lineTo(84, 162);
    ctx.stroke();

    // 5. Deux battants de porte entrouverts sur les côtés (bois + fer forgé)
    ctx.fillStyle = '#3d2312';
    ctx.fillRect(12, 44, 14, 118);
    ctx.fillRect(70, 44, 14, 118);
    ctx.fillStyle = '#1c2029';
    [60, 128].forEach((sy) => {
      ctx.fillRect(11, sy, 16, 6);
      ctx.fillRect(69, sy, 16, 6);
    });

    // 6. Clé de voûte dorée en haut de l'arche
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(42, 2, 12, 16);
    ctx.fillStyle = '#ffe66d';
    ctx.fillRect(45, 5, 6, 10);

    scene.textures.addCanvas('l5_tower_exit', c);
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

    ctx.fillStyle = '#261e36';
    ctx.fillRect(4, 14, 66, 104);
    ctx.beginPath();
    ctx.arc(37, 22, 33, Math.PI, 0, false);
    ctx.fill();

    ctx.fillStyle = '#141021';
    ctx.fillRect(10, 22, 54, 96);
    ctx.beginPath();
    ctx.arc(37, 22, 27, Math.PI, 0, false);
    ctx.fill();

    ctx.strokeStyle = '#9c7c44';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 24, 50, 94);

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

    ctx.fillStyle = '#1f1008';
    ctx.fillRect(36, 26, 2, 92);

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
