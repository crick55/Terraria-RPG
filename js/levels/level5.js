// =========================================================
// PRÉCHARGEMENT DES ASSETS DU NIVEAU 5 (APPELÉ PAR BOOTSCENE)
// =========================================================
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
  initialObjective: "Traverse le couloir sans fin uniquement quand les portraits ferment les yeux !",
  maxLives: 3,
  worldWidth: 2600,
  worldHeight: 480,
  floorY: 402,
  noDefaultBg: true,
  victoryBgKey: 'couloir_bg',
  noCameraFollow: false,
  cameraZoom: 1,
  spawn: { x: 110, y: 402 },

  intro: {
    header: 'NIVEAU 5 : LA TOUR NUAGE',
    text: "Déposés sur la Terrasse des Quatre Vents, Timio, Célès et Galathéa ont été piégés par une fausse gardienne.\nEn fuyant, ils s'engouffrent dans un couloir sans fin tapissé de portraits aux regards perçants.\nAvance uniquement lorsque les tableaux ferment les yeux, ou cache-toi derrière les colonnes d'ombre !",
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
    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 402 };
    const floorY = scene.floorY || lvlCfg.floorY || 402;
    const worldW = scene.worldWidth || lvlCfg.worldWidth || 2600;
    const worldH = scene.worldHeight || lvlCfg.worldHeight || 480;

    if (scene.textures.exists('couloir_bg') && scene.textures.get('couloir_bg').key !== '__MISSING') {
      const bg = scene.add.image(worldW / 2, worldH / 2, 'couloir_bg').setDepth(-10);
      if (bg.width > 0 && bg.height > 0) {
        bg.setScale(Math.max(worldW / bg.width, worldH / bg.height));
      }
    } else {
      const bgGfx = scene.add.graphics().setDepth(-10);
      bgGfx.fillGradientStyle(0x0b0719, 0x0b0719, 0x1e133b, 0x1e133b, 1);
      bgGfx.fillRect(0, 0, worldW, worldH);
    }

    buildLevel5Textures(scene);

    const st = scene.levelState || (scene.levelState = {});
    st.corridorLength = 2360;
    st.eyesState = 'closed';
    st.cycleTimer = 0;
    st.spottedCooldown = 0;
    st.attackCooldownUntil = 0;
    st.isKnockingBack = false;
    st.labReached = false;
    st.characterSelectOpen = false;
    st.charSelectNav = null;
    st.projectiles = [];

    if (scene.platforms) {
      for (let x = 0; x < worldW + 32; x += 32) {
        scene.platforms.create(x + 16, floorY + 16, 'l5_floor_top');
        scene.platforms.create(x + 16, floorY + 48, 'l5_floor_deep');
        scene.platforms.create(x + 16, floorY + 80, 'l5_floor_deep');
      }
    }

    for (let ax = 140; ax < st.corridorLength; ax += 280) {
      scene.add.image(ax, floorY - 140, 'l5_arch').setDepth(-6).setAlpha(0.55);
    }

    st.coverPillars = [380, 740, 1120, 1480, 1840, 2140];
    st.coverPillars.forEach((px) => {
      scene.add.image(px, floorY - 125, 'l5_pillar').setDepth(15);
      const zoneGfx = scene.add.graphics().setDepth(2);
      zoneGfx.fillStyle(0x72efdd, 0.14);
      zoneGfx.fillRoundedRect(px - 26, floorY - 6, 52, 6, 3);
    });

    st.portraits = [];
    const portraitPositions = [260, 520, 640, 880, 1020, 1260, 1380, 1620, 1740, 1980, 2240];
    portraitPositions.forEach((px, idx) => {
      const py = floorY - 155 - (idx % 2) * 18;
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
        variant: idx % 3,
        stunnedUntil: 0
      });
    });

    st.doorX = st.corridorLength;
    st.labDoor = scene.add.image(st.doorX, floorY - 64, 'l5_lab_door').setDepth(4);
    st.doorAura = scene.add.circle(st.doorX, floorY - 64, 48, 0x72efdd, 0.16).setDepth(3);
    scene.tweens.add({
      targets: st.doorAura,
      scale: 1.25,
      alpha: 0.32,
      duration: 1100,
      yoyo: true,
      repeat: -1
    });

    const chosenHero = scene.selectedHeroId || lvlCfg.initialHero || 'timio';
    const targetH = lvlCfg.heroTargetHeight || (typeof HERO_TARGET_H !== 'undefined' ? HERO_TARGET_H : 114);
    const allHeroes = [
      { id: 'timio', baseKey: 'timio', offsetX: -38 },
      { id: 'celes', baseKey: 'celes', offsetX: -74 },
      { id: 'galathea', baseKey: 'galathea', offsetX: -110 }
    ];
    st.companions = [];
    allHeroes.filter((h) => h.id !== chosenHero).forEach((compCfg, i) => {
      const sprKey = typeof scene.resolveSpriteKey === 'function'
        ? scene.resolveSpriteKey(compCfg.baseKey)
        : compCfg.baseKey;
      if (scene.textures.exists(sprKey)) {
        const startX = Math.max(40, (spawnCfg.x || 110) - 36 * (i + 1));
        const compSpr = scene.add.sprite(startX, floorY, sprKey, 0)
          .setOrigin(0.5, 1)
          .setDepth(9 - i);
        if (typeof fitSpriteHeight === 'function') {
          fitSpriteHeight(compSpr, targetH);
        }
        st.companions.push({ sprite: compSpr, offsetX: compCfg.offsetX * (i === 0 ? 1 : 0.85) });
      }
    });

    const gw = typeof GAME_WIDTH !== 'undefined' ? GAME_WIDTH : scene.scale.width;
    st.progressBg = scene.add.rectangle(gw / 2, 74, 240, 10, 0x160e2e, 0.9)
      .setStrokeStyle(1.5, 0xffd166, 0.8)
      .setScrollFactor(0)
      .setDepth(95);
    st.progressFill = scene.add.rectangle(gw / 2 - 118, 74, 4, 6, 0x72efdd, 1)
      .setOrigin(0, 0.5)
      .setScrollFactor(0)
      .setDepth(96);

    scene.events.once('shutdown', () => {
      if (st.charSelectNav) {
        st.charSelectNav.destroy();
        st.charSelectNav = null;
      }
      stopLevel5Music();
    });
    scene.events.once('destroy', () => {
      if (st.charSelectNav) {
        st.charSelectNav.destroy();
        st.charSelectNav = null;
      }
      stopLevel5Music();
    });
  },

  onAfterPlayerCreate(scene) {
    if (!scene || !scene.player) return;
    const lvlCfg = scene.levelConfig || {};
    const spawnCfg = lvlCfg.spawn || scene.spawn || { x: 110, y: 402 };
    const floorY = scene.floorY || lvlCfg.floorY || 402;
    const chosenHero = scene.selectedHeroId || lvlCfg.initialHero || 'timio';

    if (typeof scene.applyHeroScaleAndHitbox === 'function') {
      scene.applyHeroScaleAndHitbox(chosenHero);
    }
    scene.player.setOrigin(0.5, 1);
    scene.player.setPosition(spawnCfg.x || 110, floorY);
    applyLevel5Hero(scene, chosenHero);
  },

  onStart(scene) {
    openLevel5CharacterSelect(scene, () => {
      startLevel5Music();
    });
  },

  onAction(scene) {
    if (!scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || st.characterSelectOpen || st.labReached) return;

    if (Math.abs(scene.player.x - st.doorX) < 75) {
      triggerLabScene(scene);
      return;
    }

    fireLevel5HeroAttack(scene, false);
  },

  onUltimate(scene) {
    if (!scene || scene.dialogueActive || !scene.player) return;
    const st = scene.levelState;
    if (!st || st.characterSelectOpen || st.labReached) return;
    fireLevel5HeroAttack(scene, true);
  },

  onUpdate(scene, time, delta, isDialogue) {
    const st = scene && scene.levelState;
    if (!st) return;

    if (st.characterSelectOpen) {
      if (scene.player && scene.player.body) {
        scene.player.setVelocity(0, 0);
      }
      if (st.charSelectNav && scene.cursors) {
        st.charSelectNav.update({
          left: scene.cursors.left.isDown,
          right: scene.cursors.right.isDown,
          confirm: scene.cursors.space.isDown
        });
      }
      return;
    }

    syncLevel5MusicState();
    updateLevel5Projectiles(scene, time, delta);

    if (st.labReached || !scene.player || !scene.player.body) return;

    const ratio = Phaser.Math.Clamp((scene.player.x - 100) / (st.doorX - 100), 0, 1);
    if (st.progressFill) {
      st.progressFill.width = Math.max(4, 236 * ratio);
    }

    const movingNow = Math.abs(scene.player.body.velocity.x) > 12;
    (st.companions || []).forEach((comp, idx) => {
      if (!comp.sprite || !comp.sprite.active) return;
      const targetX = scene.player.x + comp.offsetX;
      comp.sprite.x = Phaser.Math.Linear(comp.sprite.x, targetX, 0.14);
      comp.sprite.y = scene.player.y;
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
      updatePortraitsVisualState(scene, nextState, time);
    }

    renderPortraitVisionCones(scene, time);

    const isMoving =
      Math.abs(scene.player.body.velocity.x) > 18 ||
      Math.abs(scene.player.body.velocity.y) > 25;

    const isHiddenBehindPillar = (st.coverPillars || []).some(
      (px) => Math.abs(scene.player.x - px) <= 26
    );

    if (st.eyesState === 'open' && isMoving && !isHiddenBehindPillar && time > st.spottedCooldown) {
      st.spottedCooldown = time + 1400;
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

// =========================================================
// ATTAQUES EN PERMANENCE DES 3 HÉROS (TIMIO, CÉLÈS, GALATHÉA)
// =========================================================
function fireLevel5HeroAttack(scene, isUltimate = false) {
  if (!scene || !scene.player) return;
  const st = scene.levelState || (scene.levelState = {});
  const now = scene.time ? scene.time.now : performance.now();
  const cooldown = isUltimate ? 550 : 240;

  if (st.attackCooldownUntil && now < st.attackCooldownUntil) return;
  st.attackCooldownUntil = now + cooldown;

  const heroId = scene.selectedHeroId || scene.activeHeroKey || 'timio';
  const dir = scene.player.flipX ? -1 : 1;
  const startX = scene.player.x + dir * 28;
  const startY = scene.player.y - (scene.player.displayHeight || 96) * 0.48;

  if (typeof scene.triggerHeroAttackPose === 'function') {
    scene.triggerHeroAttackPose(isUltimate ? 340 : 250);
  }

  if (typeof sfx !== 'undefined') {
    if (heroId === 'timio' && typeof sfx.throwShoe === 'function') sfx.throwShoe();
    else if (heroId === 'celes' && typeof sfx.flash === 'function') sfx.flash();
    else if (typeof sfx.blip === 'function') sfx.blip();
  }

  const texKey = heroId === 'celes'
    ? 'l5_atk_celes'
    : (heroId === 'galathea' ? 'l5_atk_galathea' : 'l5_atk_timio');

  const proj = scene.add.image(startX, startY, texKey)
    .setDepth(18)
    .setFlipX(dir < 0)
    .setScale(isUltimate ? 1.45 : 1.05);

  const speed = isUltimate ? 640 : 500;
  st.projectiles.push({
    sprite: proj,
    vx: dir * speed,
    vy: 0,
    lifeMs: isUltimate ? 950 : 720,
    isUltimate
  });
}

function updateLevel5Projectiles(scene, time, delta) {
  const st = scene && scene.levelState;
  if (!st || !Array.isArray(st.projectiles)) return;

  const dtSec = (delta || 16) / 1000;
  for (let i = st.projectiles.length - 1; i >= 0; i--) {
    const p = st.projectiles[i];
    if (!p || !p.sprite || !p.sprite.active) {
      st.projectiles.splice(i, 1);
      continue;
    }

    p.sprite.x += p.vx * dtSec;
    p.sprite.y += p.vy * dtSec;
    p.lifeMs -= (delta || 16);

    // Si un projectile touche un portrait, il le ferme/étourdit brièvement avec un flash visuel
    (st.portraits || []).forEach((portrait) => {
      if (!portrait || !portrait.sprite) return;
      const dist = Phaser.Math.Distance.Between(p.sprite.x, p.sprite.y, portrait.x, portrait.y);
      if (dist < 42) {
        portrait.stunnedUntil = time + (p.isUltimate ? 2200 : 1200);
        portrait.sprite.setTexture('l5_portrait_closed');
        portrait.cone.clear();
        portrait.whisper.setAlpha(0);

        const hitFlash = scene.add.circle(portrait.x, portrait.y, 18, 0x72efdd, 0.55).setDepth(6);
        scene.tweens.add({
          targets: hitFlash,
          scale: 1.8,
          alpha: 0,
          duration: 220,
          onComplete: () => hitFlash.destroy()
        });
      }
    });

    if (p.lifeMs <= 0) {
      p.sprite.destroy();
      st.projectiles.splice(i, 1);
    }
  }
}

// =========================================================
// SÉLECTION DU PERSONNAGE PROPRE AU NIVEAU 5
// =========================================================
function applyLevel5Hero(scene, heroId) {
  if (!scene) return;
  const lvlCfg = scene.levelConfig || {};
  const chosenHero = heroId || lvlCfg.initialHero || 'timio';
  const heroMetaMap = {
    timio: { title: 'TIMIO', portrait: 0 },
    celes: { title: 'CÉLÈS', portrait: 1 },
    galathea: { title: 'GALATHÉA', portrait: 2 }
  };
  const chosenMeta = heroMetaMap[chosenHero] || heroMetaMap.timio;

  scene.selectedHeroId = chosenHero;
  scene.activeHeroKey = chosenHero;

  if (scene.heroNameText) scene.heroNameText.setText(chosenMeta.title);
  if (scene.heroPortrait && scene.textures.exists('portraits')) {
    scene.heroPortrait.setTexture('portraits', chosenMeta.portrait);
    if (typeof HUD_PORTRAIT_TARGET_H !== 'undefined') {
      fitSpriteHeight(scene.heroPortrait, HUD_PORTRAIT_TARGET_H);
    }
  }

  if (scene.player && typeof scene.applyHeroScaleAndHitbox === 'function') {
    const prevY = scene.player.y;
    scene.applyHeroScaleAndHitbox(chosenHero);
    scene.player.setOrigin(0.5, 1);
    scene.player.y = prevY;
  }

  const st = scene.levelState;
  if (st && Array.isArray(st.companions)) {
    st.companions.forEach((c) => {
      if (c && c.sprite && c.sprite.destroy) c.sprite.destroy();
    });
    st.companions = [];

    const targetH = lvlCfg.heroTargetHeight || (typeof HERO_TARGET_H !== 'undefined' ? HERO_TARGET_H : 114);
    const floorY = scene.floorY || lvlCfg.floorY || 402;
    const baseX = scene.player ? scene.player.x : ((lvlCfg.spawn && lvlCfg.spawn.x) || 110);
    const allHeroes = [
      { id: 'timio', baseKey: 'timio', offsetX: -38 },
      { id: 'celes', baseKey: 'celes', offsetX: -74 },
      { id: 'galathea', baseKey: 'galathea', offsetX: -110 }
    ];

    allHeroes.filter((h) => h.id !== chosenHero).forEach((compCfg, i) => {
      const sprKey = typeof scene.resolveSpriteKey === 'function'
        ? scene.resolveSpriteKey(compCfg.baseKey)
        : compCfg.baseKey;
      if (scene.textures.exists(sprKey)) {
        const compSpr = scene.add.sprite(Math.max(40, baseX - 36 * (i + 1)), floorY, sprKey, 0)
          .setOrigin(0.5, 1)
          .setDepth(9 - i);
        if (typeof fitSpriteHeight === 'function') {
          fitSpriteHeight(compSpr, targetH);
        }
        st.companions.push({ sprite: compSpr, offsetX: compCfg.offsetX * (i === 0 ? 1 : 0.85) });
      }
    });
  }
}

function openLevel5CharacterSelect(scene, onSelected) {
  if (!scene) return;
  const gw = typeof GAME_WIDTH !== 'undefined' ? GAME_WIDTH : scene.scale.width;
  const gh = typeof GAME_HEIGHT !== 'undefined' ? GAME_HEIGHT : scene.scale.height;
  const cx = gw / 2;
  const cy = gh / 2;

  const st = scene.levelState || (scene.levelState = {});
  st.characterSelectOpen = true;
  if (scene.player && scene.player.body) {
    scene.player.setVelocity(0, 0);
  }

  const container = scene.add.container(0, 0).setScrollFactor(0).setDepth(118);

  const backdrop = scene.add.rectangle(cx, cy, gw, gh, 0x060410, 0.86)
    .setInteractive();
  container.add(backdrop);

  const panel = makeHDPanel(scene, cx, cy, 740, 320, {
    topColor: '#191038',
    bottomColor: '#0c071e',
    borderColor: '#ffd166',
    borderWidth: 2.4,
    radius: 16,
    alpha: 0.98
  });
  container.add(panel);

  const title = makeSharpText(scene, cx, cy - 126, 'CHOISIS TON PERSONNAGE', {
    isTitle: true,
    fontSize: '21px',
    color: '#ffd166'
  }).setOrigin(0.5);

  const subtitle = makeSharpText(scene, cx, cy - 96, 'Qui mène la traversée du couloir sans fin ?', {
    fontSize: '13.5px',
    fontStyle: 'bold',
    color: '#e0aaff'
  }).setOrigin(0.5);

  container.add([title, subtitle]);

  const chars = [
    { id: 'timio', name: 'Timio', portraitFrame: 0 },
    { id: 'celes', name: 'Célès', portraitFrame: 1 },
    { id: 'galathea', name: 'Galathéa', portraitFrame: 2 }
  ];

  const cardW = 204;
  const cardH = 186;
  const gap = 24;
  const totalW = chars.length * cardW + (chars.length - 1) * gap;
  const startX = cx - totalW / 2 + cardW / 2;
  const cardY = cy + 14;

  const navItems = [];
  let picked = false;

  const finishPick = (heroId) => {
    if (picked) return;
    picked = true;
    if (typeof sfx !== 'undefined' && sfx.blip) sfx.blip();
    if (st.charSelectNav) {
      st.charSelectNav.destroy();
      st.charSelectNav = null;
    }
    container.destroy();
    st.characterSelectOpen = false;
    applyLevel5Hero(scene, heroId);
    if (typeof onSelected === 'function') onSelected(heroId);
  };

  chars.forEach((ch, idx) => {
    const x = startX + idx * (cardW + gap);

    const cardBg = makeHDPanel(scene, x, cardY, cardW, cardH, {
      topColor: '#231747',
      bottomColor: '#110a26',
      borderColor: '#9d4edd',
      borderWidth: 2,
      radius: 13,
      alpha: 0.98
    }).setInteractive({ useHandCursor: true });
    cardBg.hdRadius = 13;

    const pBox = makeHDPanel(scene, x, cardY - 30, 78, 78, {
      topColor: '#160f2e',
      bottomColor: '#090614',
      borderColor: '#72efdd',
      borderWidth: 1.8,
      radius: 11,
      gloss: false
    });

    container.add([cardBg, pBox]);

    if (scene.textures.exists('portraits')) {
      const pSpr = fitSpriteHeight(
        scene.add.sprite(x, cardY - 30, 'portraits', ch.portraitFrame),
        66
      );
      container.add(pSpr);
    }

    const nameTxt = makeSharpText(scene, x, cardY + 34, ch.name.toUpperCase(), {
      isTitle: true,
      fontSize: '15.5px',
      color: '#ffffff'
    }).setOrigin(0.5);

    const hintTxt = makeSharpText(scene, x, cardY + 66, '▶ CHOISIR', {
      fontSize: '12px',
      fontStyle: 'bold',
      color: '#72efdd'
    }).setOrigin(0.5);

    container.add([nameTxt, hintTxt]);

    cardBg.on('pointerup', () => finishPick(ch.id));
    navItems.push({ rect: cardBg, text: nameTxt, onActivate: () => finishPick(ch.id) });
  });

  if (typeof GamepadMenuNavigator !== 'undefined') {
    st.charSelectNav = new GamepadMenuNavigator(scene, navItems, {
      axis: 'horizontal',
      initialIndex: 0
    });
    st.charSelectNav.resetInputLatch();
  }
}

// =========================================================
// LOGIQUE DU COULOIR SANS FIN & DU LABORATOIRE DE MORLA
// =========================================================
function updatePortraitsVisualState(scene, state, time = 0) {
  const st = scene && scene.levelState;
  if (!st || !Array.isArray(st.portraits)) return;

  if (state === 'closed') {
    if (typeof sfx !== 'undefined' && sfx.blip) sfx.blip();
    st.portraits.forEach((p) => {
      p.sprite.setTexture('l5_portrait_closed');
      p.whisper.setAlpha(0);
    });
  } else if (state === 'warning') {
    if (typeof sfx !== 'undefined' && sfx.playTone) {
      sfx.playTone(320, 90, 0.1, 'triangle', 0.04);
    }
    st.portraits.forEach((p) => {
      if (p.stunnedUntil && time < p.stunnedUntil) return;
      p.sprite.setTexture('l5_portrait_warn');
      p.whisper.setAlpha(0.95);
    });
  } else if (state === 'open') {
    if (typeof sfx !== 'undefined' && sfx.playTone) {
      sfx.playTone(150, 140, 0.16, 'sawtooth', 0.05);
    }
    st.portraits.forEach((p) => {
      if (p.stunnedUntil && time < p.stunnedUntil) return;
      p.sprite.setTexture('l5_portrait_open');
      p.whisper.setAlpha(0.6);
    });
  }
}

function renderPortraitVisionCones(scene, time) {
  const st = scene && scene.levelState;
  if (!st || !Array.isArray(st.portraits)) return;
  const gw = typeof GAME_WIDTH !== 'undefined' ? GAME_WIDTH : scene.scale.width;
  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 402;
  const camX = scene.cameras && scene.cameras.main ? scene.cameras.main.scrollX : 0;

  st.portraits.forEach((p) => {
    p.cone.clear();
    if (st.eyesState !== 'open') return;
    if (p.stunnedUntil && time < p.stunnedUntil) return;
    if (p.x < camX - 180 || p.x > camX + gw + 180) return;

    const pulse = 0.16 + Math.sin(time * 0.015 + p.x) * 0.05;
    p.cone.fillStyle(0xff2a55, pulse);
    p.cone.beginPath();
    p.cone.moveTo(p.x, p.y - 4);
    p.cone.lineTo(p.x - 115, floorY);
    p.cone.lineTo(p.x + 115, floorY);
    p.cone.closePath();
    p.cone.fillPath();
  });
}

function handleSpottedByPortraits(scene) {
  const st = scene && scene.levelState;
  if (!scene || !st || scene.isGameOver || scene.isLeavingScene || st.isKnockingBack) return;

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

  const knockbackX = Math.max(110, scene.player.x - 240);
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
  if (!st || st.labReached) return;
  st.labReached = true;

  const floorY = scene.floorY || (scene.levelConfig && scene.levelConfig.floorY) || 402;
  if (scene.player) scene.player.setVelocity(0, 0);

  (st.portraits || []).forEach((p) => {
    p.cone.clear();
    p.whisper.setAlpha(0);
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
// TEXTURES PIXEL-ART DU NIVEAU 5 (PORTRAITS, PILIERS, ATTAQUES, CODEX)
// =========================================================
function buildLevel5Textures(scene) {
  if (!scene.textures.exists('l5_atk_timio')) {
    const c = document.createElement('canvas');
    c.width = 44;
    c.height = 16;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(2, 7, 22, 2);
    ctx.fillStyle = '#ff2a55';
    ctx.fillRect(24, 5, 12, 6);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(36, 7, 6, 2);
    scene.textures.addCanvas('l5_atk_timio', c);
  }

  if (!scene.textures.exists('l5_atk_celes')) {
    const c = document.createElement('canvas');
    c.width = 40;
    c.height = 16;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(4, 6, 24, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(10, 7, 24, 2);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(34, 5, 4, 6);
    scene.textures.addCanvas('l5_atk_celes', c);
  }

  if (!scene.textures.exists('l5_atk_galathea')) {
    const c = document.createElement('canvas');
    c.width = 38;
    c.height = 14;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#d4a373';
    ctx.fillRect(2, 6, 24, 2);
    ctx.fillStyle = '#72efdd';
    ctx.fillRect(26, 4, 10, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(34, 6, 4, 2);
    scene.textures.addCanvas('l5_atk_galathea', c);
  }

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
    c.width = 68;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#241842';
    ctx.fillRect(0, 0, 68, 128);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(3, 3, 62, 122);
    ctx.fillStyle = '#120b24';
    ctx.fillRect(8, 8, 52, 112);
    ctx.fillStyle = '#72efdd';
    ctx.beginPath();
    ctx.arc(48, 66, 5, 0, Math.PI * 2);
    ctx.fill();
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
