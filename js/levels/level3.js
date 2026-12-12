// =========================================================
// NIVEAU 3 : L'ARÈNE DU PALAIS — ENTRAÎNEMENT DES HÉROS
// =========================================================

function fitSpriteHeight(sprite, targetHeight) {
  if (!sprite || !sprite.height || sprite.height <= 0) return sprite;
  const scale = targetHeight / sprite.height;
  sprite.setScale(scale);
  return sprite;
}

function getSpriteFootRatio(scene, texKey, frameIndex = 0) {
  if (!scene || !scene.textures || !scene.textures.exists(texKey)) return 0.92;
  const tex = scene.textures.get(texKey);
  const frame = tex.get(frameIndex);
  if (!frame || !frame.source || !frame.source.image) return 0.92;

  const img = frame.source.image;
  const fw = Math.max(1, Math.floor(frame.cutWidth));
  const fh = Math.max(1, Math.floor(frame.cutHeight));

  const c = document.createElement('canvas');
  c.width = fw;
  c.height = fh;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, frame.cutX, frame.cutY, fw, fh, 0, 0, fw, fh);

  const data = ctx.getImageData(0, 0, fw, fh).data;
  let bottomY = fh - 1;
  for (let y = fh - 1; y >= 0; y--) {
    let hasPixel = false;
    for (let x = 0; x < fw; x++) {
      if (data[(y * fw + x) * 4 + 3] > 25) {
        hasPixel = true;
        break;
      }
    }
    if (hasPixel) {
      bottomY = y;
      break;
    }
  }
  return (bottomY + 1) / fh;
}

function ensureArenaTextures(scene) {
  const g = scene.make.graphics({ x: 0, y: 0, add: false });

  if (!scene.textures.exists('arena_floor_top')) {
    g.clear();
    g.fillStyle(0x2c2247); g.fillRect(0, 0, 32, 32);
    g.fillStyle(0xd4a017); g.fillRect(0, 0, 32, 4);
    g.fillStyle(0xffe66d); g.fillRect(2, 0, 12, 2); g.fillRect(18, 0, 10, 2);
    g.fillStyle(0x1b142e); g.fillRect(2, 7, 13, 10); g.fillRect(17, 17, 13, 10);
    g.fillStyle(0x46366e); g.fillRect(3, 8, 11, 2); g.fillRect(18, 18, 11, 2);
    g.fillStyle(0x0c0817); g.fillRect(0, 30, 32, 2);
    g.generateTexture('arena_floor_top', 32, 32);
  }

  if (!scene.textures.exists('arena_floor_deep')) {
    g.clear();
    g.fillStyle(0x1b142d); g.fillRect(0, 0, 32, 32);
    g.fillStyle(0x120d21); g.fillRect(3, 4, 12, 10); g.fillRect(17, 16, 12, 11);
    g.fillStyle(0x2f244d); g.fillRect(4, 5, 9, 2); g.fillRect(18, 17, 9, 2);
    g.generateTexture('arena_floor_deep', 32, 32);
  }

  if (!scene.textures.exists('arena_ledge')) {
    g.clear();
    g.fillStyle(0x3a2b5e); g.fillRect(0, 0, 32, 16);
    g.fillStyle(0xffbe0b); g.fillRect(0, 0, 32, 3);
    g.fillStyle(0x181129); g.fillRect(2, 5, 28, 9);
    g.fillStyle(0x564287); g.fillRect(4, 6, 24, 2);
    g.generateTexture('arena_ledge', 32, 16);
  }

  if (!scene.textures.exists('celes_dagger')) {
    g.clear();
    g.fillStyle(0x120d24); g.fillRect(1, 3, 18, 6);
    g.fillStyle(0x72efdd); g.fillRect(2, 4, 10, 4);
    g.fillStyle(0xffffff); g.fillRect(4, 5, 8, 2);
    g.fillStyle(0xffbe0b); g.fillRect(12, 2, 3, 8);
    g.fillStyle(0xc77dff); g.fillRect(15, 4, 3, 4);
    g.generateTexture('celes_dagger', 20, 12);
  }

  g.destroy();
}

function getTrainingHeroOptions() {
  return [
    {
      key: 'timio',
      name: 'TIMIO',
      frame: 0,
      weapon: 'Épée & Pouvoir Astral',
      desc: 'Polyvalent et précis : frappe rapide au corps à corps + onde d\'énergie (F / △).'
    },
    {
      key: 'galathea',
      name: 'GALATHEA',
      frame: 2,
      weapon: 'Chaîne & Ruée Sismique',
      desc: 'Longue portée avec la chaîne (E / □) + onde sismique au sol (F / △).'
    },
    {
      key: 'celes',
      name: 'CELES',
      frame: 1,
      weapon: 'Dagues & Salve Céleste',
      desc: 'Rapide et agile : lance des dagues (E / □) + pluie de lames célestes (F / △).'
    }
  ];
}

function showHeroSelectionOverlay(scene) {
  const st = scene.levelState;
  if (st.heroSelectionGroup) {
    st.heroSelectionGroup.destroy(true);
    st.heroSelectionGroup = null;
  }

  st.heroChosen = false;
  st.inputLocked = true;
  if (scene.setActionButtonVisible) {
    scene.setActionButtonVisible(false);
  }

  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  const container = scene.add.container(0, 0).setScrollFactor(0).setDepth(118);

  const backdrop = scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05030d, 0.86);
  const panel = makeHDPanel(scene, cx, cy, 780, 356, {
    topColor: '#191038',
    bottomColor: '#0b071c',
    borderColor: '#ffbe0b',
    borderWidth: 2.5,
    radius: 16,
    alpha: 0.98
  });

  const title = makeSharpText(scene, cx, cy - 144, 'CHOISIS TON HÉROS POUR L\'ENTRAÎNEMENT', {
    isTitle: true,
    fontSize: '20px',
    color: '#72efdd'
  }).setOrigin(0.5);

  const subtitle = makeSharpText(scene, cx, cy - 116, 'Épée/Action : E / □  •  Pouvoir Ultime : F / △  •  Saut : ESPACE / ×', {
    fontSize: '12.5px',
    fontStyle: 'bold',
    color: '#e0cfff'
  }).setOrigin(0.5);

  container.add([backdrop, panel, title, subtitle]);

  const options = getTrainingHeroOptions();
  options.forEach((opt, idx) => {
    const cardX = cx - 242 + idx * 242;
    const cardY = cy + 12;

    const cardBg = makeHDPanel(scene, cardX, cardY, 222, 218, {
      topColor: '#24184d',
      bottomColor: '#130c2b',
      borderColor: '#9d4edd',
      borderWidth: 2,
      radius: 13,
      alpha: 0.97
    }).setInteractive({ useHandCursor: true });

    const portraitFrame = makeHDPanel(scene, cardX, cardY - 56, 76, 76, {
      topColor: '#120b26',
      bottomColor: '#090514',
      borderColor: '#72efdd',
      borderWidth: 1.8,
      radius: 11,
      gloss: false
    });

    const portrait = scene.textures.exists('portraits')
      ? fitSpriteHeight(scene.add.sprite(cardX, cardY - 56, 'portraits', opt.frame), 62)
      : scene.add.image(cardX, cardY - 56, 'sparkle').setDisplaySize(36, 36);

    const nameTxt = makeSharpText(scene, cardX, cardY - 4, opt.name, {
      isTitle: true,
      fontSize: '16.5px',
      color: '#ffd166'
    }).setOrigin(0.5);

    const weaponTxt = makeSharpText(scene, cardX, cardY + 20, opt.weapon, {
      fontSize: '12px',
      fontStyle: 'bold',
      color: '#72efdd',
      align: 'center',
      wordWrap: { width: 202 }
    }).setOrigin(0.5);

    const descTxt = makeSharpText(scene, cardX, cardY + 58, opt.desc, {
      fontSize: '11.5px',
      fontStyle: 'bold',
      color: '#ffffff',
      align: 'center',
      lineSpacing: 3,
      wordWrap: { width: 202 }
    }).setOrigin(0.5);

    const pickHero = () => {
      if (st.heroChosen) return;
      sfx.init();
      sfx.switchOn();
      container.destroy(true);
      st.heroSelectionGroup = null;
      st.inputLocked = false;
      selectHeroAndStartTraining(scene, opt);
    };

    cardBg.on('pointerover', () => {
      cardBg.setScale(1.03);
    });
    cardBg.on('pointerout', () => {
      cardBg.setScale(1);
    });
    cardBg.on('pointerup', pickHero);
    portrait.setInteractive({ useHandCursor: true }).on('pointerup', pickHero);

    container.add([cardBg, portraitFrame, portrait, nameTxt, weaponTxt, descTxt]);
  });

  st.heroSelectionGroup = container;
}

function selectHeroAndStartTraining(scene, choice) {
  const st = scene.levelState;
  st.selectedHero = choice.key;
  st.heroChosen = true;

  scene.applyHeroScaleAndHitbox(choice.key);

  const targetHeight = choice.key === 'timio' ? 120 : 114;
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

  if (scene.heroNameText) scene.heroNameText.setText(`${choice.name} — Niv.3`);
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

function setFloorTrapsActive(scene, active) {
  const st = scene.levelState;
  st.floorTrapsActive = !!active;
  if (!st.floorTraps) return;

  st.floorTraps.forEach((trap) => {
    trap.active = !!active;
    trap.warning = false;
    trap.dangerNow = false;
    trap.timer = trap.baseOffset || 0;
    trap.graphic.clear();
    trap.graphic.setVisible(!!active);
    if (trap.label) {
      trap.label.setVisible(false);
    }
  });
}

function spawnTrapBurst(scene, x, topY) {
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
  if (!st.floorTrapsActive || !st.floorTraps || st.waveClearedPending) return;

  const dtSec = (delta || 16) / 1000;
  const floorTopY = scene.floorY - 16;
  const trapW = 78;
  const trapH = 14;

  st.floorTraps.forEach((trap) => {
    trap.timer += dtSec;

    // Cycle : 0..1.35s repos | 1.35..2.10s alerte | 2.10..3.25s actif
    const cycle = trap.timer % 3.25;
    const wasDanger = trap.dangerNow;
    trap.warning = cycle >= 1.35 && cycle < 2.10;
    trap.dangerNow = cycle >= 2.10;

    if (trap.dangerNow && !wasDanger) {
      sfx.playTone(170, 95, 0.14, 'sawtooth', 0.045);
      spawnTrapBurst(scene, trap.x, floorTopY - trapH);
    }

    const g = trap.graphic;
    g.clear();
    g.setVisible(true);

    const left = trap.x - trapW / 2;
    const top = floorTopY - trapH;

    if (trap.dangerNow) {
      const pulse = 0.78 + Math.sin(trap.timer * 24) * 0.22;

      g.fillStyle(0xff1e56, 0.24 * pulse);
      g.fillRect(left + 4, top - 44, trapW - 8, 44);
      g.fillStyle(0xff595e, 0.42 * pulse);
      g.fillRect(left + 14, top - 28, trapW - 28, 28);

      g.fillStyle(0xff2a55, 0.96);
      g.fillRect(left, top, trapW, trapH);
      g.fillStyle(0xffe66d, 1);
      for (let sx = left + 5; sx < left + trapW - 4; sx += 12) {
        g.fillTriangle(sx, top, sx + 4, top - 12, sx + 8, top);
      }

      if (trap.label) {
        trap.label
          .setText('▲')
          .setColor('#ffe66d')
          .setPosition(trap.x, top - 48 - Math.sin(trap.timer * 18) * 3)
          .setVisible(true);
      }
    } else if (trap.warning) {
      const blink = Math.sin(trap.timer * 28) > 0;
      g.fillStyle(blink ? 0xffbe0b : 0xff7b00, 0.32);
      g.fillRect(left + 2, top - 14, trapW - 4, trapH + 14);
      g.fillStyle(blink ? 0xffbe0b : 0xfb8500, 0.88);
      g.fillRect(left, top, trapW, trapH);

      if (trap.label) {
        trap.label
          .setText('!')
          .setColor('#ffbe0b')
          .setPosition(trap.x, top - 22)
          .setVisible(true);
      }
    } else {
      g.fillStyle(0x72efdd, 0.18);
      g.fillRect(left, top, trapW, trapH);
      g.lineStyle(1.5, 0x9d4edd, 0.55);
      g.strokeRect(left, top, trapW, trapH);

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
      const hitX = Math.abs(scene.player.x - trap.x) <= trapW * 0.42;
      const hitY = scene.player.y >= floorTopY - 22 && scene.player.y <= floorTopY + 12;
      if (hitX && hitY) {
        triggerTrapHitFlash(scene, trap.x, top - 8);
        scene.respawnAtCheckpoint('Dalle piégée ! Saute ou passe en hauteur !');
      }
    }
  });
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
  st.waveClearedPending = false;
  st.spawnedInWave = 0;
  st.defeatedInWave = 0;

  setFloorTrapsActive(scene, waveNum >= 9);

  const wavePlans = {
    1:  [{ key: 'recrue',      speed: 78,  hp: 2, x: 760 }, { key: 'recrue',      speed: 82,  hp: 2, x: 825 }],
    2:  [{ key: 'recrue',      speed: 88,  hp: 2, x: 770 }, { key: 'spearman',    speed: 92,  hp: 3, x: 835 }],
    3:  [{ key: 'spearman',    speed: 96,  hp: 3, x: 770 }, { key: 'spearman',    speed: 100, hp: 3, x: 835 }],
    4:  [{ key: 'spearman',    speed: 102, hp: 3, x: 770 }, { key: 'heavy_guard', speed: 74,  hp: 5, x: 840 }],
    5:  [{ key: 'recrue',      speed: 105, hp: 2, x: 765 }, { key: 'heavy_guard', speed: 78,  hp: 5, x: 825 }, { key: 'spearman', speed: 105, hp: 3, x: 875 }],
    6:  [{ key: 'heavy_guard', speed: 82,  hp: 5, x: 770 }, { key: 'heavy_guard', speed: 85,  hp: 5, x: 840 }],
    7:  [{ key: 'spearman',    speed: 110, hp: 3, x: 765 }, { key: 'royal_guard', speed: 96,  hp: 6, x: 835 }],
    8:  [{ key: 'heavy_guard', speed: 86,  hp: 5, x: 765 }, { key: 'royal_guard', speed: 100, hp: 6, x: 825 }, { key: 'spearman', speed: 112, hp: 3, x: 880 }],
    9:  [{ key: 'royal_guard', speed: 104, hp: 6, x: 770 }, { key: 'heavy_guard', speed: 88,  hp: 5, x: 840 }],
    10: [{ key: 'spearman',    speed: 115, hp: 3, x: 765 }, { key: 'royal_guard', speed: 108, hp: 6, x: 825 }, { key: 'royal_guard', speed: 106, hp: 6, x: 880 }],
    11: [{ key: 'heavy_guard', speed: 92,  hp: 5, x: 765 }, { key: 'royal_guard', speed: 112, hp: 6, x: 825 }, { key: 'heavy_guard', speed: 92, hp: 5, x: 880 }],
    12: [{ key: 'royal_guard', speed: 116, hp: 7, x: 760 }, { key: 'heavy_guard', speed: 96,  hp: 6, x: 815 }, { key: 'spearman', speed: 120, hp: 4, x: 865 }, { key: 'royal_guard', speed: 118, hp: 7, x: 915 }]
  };

  const roster = wavePlans[waveNum] || wavePlans[12];
  st.totalInWave = roster.length;

  roster.forEach((unit, idx) => {
    scene.time.delayedCall(idx * 680, () => {
      if (!scene.sys || !scene.sys.isActive() || scene.isGameOver || scene.isLeavingScene) return;
      if (st.waveIndex !== waveNum) return;
      createTrainingGuard(scene, unit.x, unit.speed, unit.hp, unit.key);
      st.spawnedInWave++;
    });
  });

  const trapNote = waveNum >= 9 ? ' — Dalles piégées au sol !' : '';
  scene.objectiveText.setText(`Vague ${waveNum}${trapNote}`);
}

function showFloatingDamage(scene, x, y, amount, color = '#ffe66d') {
  const dmgTxt = makeSharpText(scene, x, y, `-${amount}`, {
    fontSize: '15px',
    fontStyle: 'bold',
    color,
    stroke: '#090514',
    strokeThickness: 3
  }).setOrigin(0.5).setDepth(30);

  scene.tweens.add({
    targets: dmgTxt,
    y: y - 34,
    alpha: 0,
    duration: 550,
    onComplete: () => dmgTxt.destroy()
  });
}

function damageGuard(scene, enemy, amount, knockDir = 1) {
  if (!enemy || !enemy.active) return;
  const st = scene.levelState;
  const hp = (enemy.getData('hp') || 1) - amount;
  enemy.setData('hp', hp);

  showFloatingDamage(scene, enemy.x, enemy.y - 36, amount, amount >= 3 ? '#72efdd' : '#ffe66d');
  sfx.playTone(260, 120, 0.11, 'triangle', 0.08);

  if (hp <= 0) {
    st.defeatedInWave++;
    const p = scene.add.image(enemy.x, enemy.y - 10, 'sparkle').setDepth(24);
    scene.tweens.add({
      targets: p,
      scale: 2.2,
      alpha: 0,
      duration: 320,
      onComplete: () => p.destroy()
    });
    enemy.destroy();
    return;
  }

  enemy.setData('hitUntil', scene.time.now + 150);
  enemy.setTint(0xffbe0b);
  if (enemy.body) {
    enemy.setVelocityX(knockDir * 155);
  }
  const sKey = enemy.getData('soldierKey');
  if (sKey && scene.anims.exists(`${sKey}_hit`)) {
    enemy.anims.play(`${sKey}_hit`, true);
  }
  scene.time.delayedCall(150, () => {
    if (enemy && enemy.active) {
      enemy.clearTint();
    }
  });
}

function spawnHeartPickup(scene, x, y) {
  const st = scene.levelState;
  const heart = scene.physics.add.sprite(x, y, 'heart_full')
    .setScale(0.46)
    .setDepth(18);
  heart.body.setAllowGravity(false);

  scene.tweens.add({
    targets: heart,
    y: y - 8,
    duration: 550,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
  });

  const overlap = scene.physics.add.overlap(scene.player, heart, () => {
    if (!heart.active) return;
    overlap.destroy();
    heart.destroy();
    sfx.switchOn();
    if (scene.lives < scene.maxLives) {
      scene.lives++;
      scene.updateHeartsUI(-1);
      scene.objectiveText.setText('Cœur récupéré ! Vie restaurée.');
    } else {
      scene.objectiveText.setText('Vie déjà au maximum !');
    }
  });

  st.pickups.push(heart);
}

function performHeroAttack(scene) {
  const st = scene.levelState;
  if (!st.heroChosen || st.inputLocked || scene.isGameOver) return;
  if (scene.time.now < (st.attackCooldownUntil || 0)) return;

  const hero = st.selectedHero || 'timio';
  st.attackCooldownUntil = scene.time.now + (hero === 'celes' ? 240 : 320);
  scene.actionAnimLock = true;
  scene.playHeroAnim('action', false);
  scene.time.delayedCall(190, () => {
    scene.actionAnimLock = false;
  });

  const dir = scene.player.flipX ? -1 : 1;

  if (hero === 'timio') {
    sfx.playTone(460, 210, 0.12, 'triangle', 0.08);
    const slashX = scene.player.x + dir * 48;
    const slashY = scene.player.y - 6;
    const slash = scene.add.ellipse(slashX, slashY, 54, 34, 0x72efdd, 0.35).setDepth(16);
    scene.tweens.add({
      targets: slash,
      scaleX: 1.35,
      alpha: 0,
      duration: 160,
      onComplete: () => slash.destroy()
    });

    st.enemies.getChildren().forEach((enemy) => {
      if (!enemy || !enemy.active) return;
      const dx = enemy.x - scene.player.x;
      const dy = Math.abs(enemy.y - scene.player.y);
      if (dy < 62 && ((dir > 0 && dx >= -12 && dx <= 92) || (dir < 0 && dx <= 12 && dx >= -92))) {
        damageGuard(scene, enemy, 2, dir);
      }
    });
  } else if (hero === 'galathea') {
    sfx.throwShoe();
    const reach = 148;
    const chainGfx = scene.add.graphics().setDepth(17);
    const startX = scene.player.x + dir * 16;
    const startY = scene.player.y - 8;
    const endX = startX + dir * reach;

    chainGfx.lineStyle(5, 0x94a3b8, 1);
    chainGfx.beginPath();
    chainGfx.moveTo(startX, startY);
    chainGfx.lineTo(endX, startY);
    chainGfx.strokePath();

    const tip = scene.add.image(endX, startY, 'chain_tip').setDepth(18);
    if (dir < 0) tip.setFlipX(true);

    scene.tweens.add({
      targets: [chainGfx, tip],
      alpha: 0,
      duration: 180,
      onComplete: () => {
        chainGfx.destroy();
        tip.destroy();
      }
    });

    st.enemies.getChildren().forEach((enemy) => {
      if (!enemy || !enemy.active) return;
      const dx = enemy.x - scene.player.x;
      const dy = Math.abs(enemy.y - scene.player.y);
      if (dy < 64 && ((dir > 0 && dx >= 0 && dx <= reach + 24) || (dir < 0 && dx <= 0 && dx >= -(reach + 24)))) {
        damageGuard(scene, enemy, 2, dir);
      }
    });
  } else if (hero === 'celes') {
    sfx.playTone(740, 420, 0.11, 'sine', 0.08);
    const dagger = scene.physics.add.sprite(scene.player.x + dir * 24, scene.player.y - 8, 'celes_dagger')
      .setDepth(18);
    dagger.body.setAllowGravity(false);
    dagger.setVelocityX(dir * 520);
    if (dir < 0) dagger.setFlipX(true);

    const checkHit = scene.time.addEvent({
      delay: 16,
      repeat: 26,
      callback: () => {
        if (!dagger || !dagger.active) return;
        const hitEnemy = st.enemies.getChildren().find((enemy) =>
          enemy && enemy.active && Phaser.Math.Distance.Between(dagger.x, dagger.y, enemy.x, enemy.y) < 42
        );
        if (hitEnemy) {
          damageGuard(scene, hitEnemy, 2, dir);
          dagger.destroy();
          checkHit.remove(false);
        }
      }
    });

    scene.time.delayedCall(450, () => {
      if (dagger && dagger.active) dagger.destroy();
    });
  }
}

function performHeroUltimate(scene) {
  const st = scene.levelState;
  if (!st.heroChosen || st.inputLocked || scene.isGameOver) return;
  if (scene.time.now < (st.ultimateCooldownUntil || 0)) {
    const rem = Math.ceil((st.ultimateCooldownUntil - scene.time.now) / 1000);
    sfx.locked();
    scene.objectiveText.setText(`Pouvoir Ultime en recharge (${rem}s)...`);
    return;
  }

  const hero = st.selectedHero || 'timio';
  st.ultimateCooldownUntil = scene.time.now + 4500;
  scene.actionAnimLock = true;
  scene.playHeroAnim('action', false);
  scene.time.delayedCall(260, () => {
    scene.actionAnimLock = false;
  });

  sfx.flash();
  scene.cameras.main.shake(220, 0.011);

  if (hero === 'timio') {
    const wave = scene.add.circle(scene.player.x, scene.player.y - 8, 20, 0x72efdd, 0.45).setDepth(19);
    scene.tweens.add({
      targets: wave,
      radius: 175,
      alpha: 0,
      duration: 360,
      onComplete: () => wave.destroy()
    });
    st.enemies.getChildren().forEach((enemy) => {
      if (!enemy || !enemy.active) return;
      if (Math.abs(enemy.x - scene.player.x) <= 185 && Math.abs(enemy.y - scene.player.y) <= 85) {
        damageGuard(scene, enemy, 4, enemy.x >= scene.player.x ? 1 : -1);
      }
    });
  } else if (hero === 'galathea') {
    const quake = scene.add.rectangle(scene.player.x, scene.floorY - 22, 340, 18, 0xffbe0b, 0.65).setDepth(19);
    scene.tweens.add({
      targets: quake,
      scaleX: 1.25,
      alpha: 0,
      duration: 340,
      onComplete: () => quake.destroy()
    });
    st.enemies.getChildren().forEach((enemy) => {
      if (!enemy || !enemy.active) return;
      if (Math.abs(enemy.x - scene.player.x) <= 210 && Math.abs(enemy.y - scene.player.y) <= 85) {
        damageGuard(scene, enemy, 4, enemy.x >= scene.player.x ? 1 : -1);
      }
    });
  } else if (hero === 'celes') {
    for (let i = -2; i <= 2; i++) {
      const lx = Phaser.Math.Clamp(scene.player.x + i * 68, 70, GAME_WIDTH - 70);
      const blade = scene.add.triangle(lx, scene.floorY - 120, 0, 0, 14, 0, 7, 28, 0xe0aaff, 0.95).setDepth(20);
      scene.tweens.add({
        targets: blade,
        y: scene.floorY - 26,
        alpha: 0,
        duration: 300,
        onComplete: () => blade.destroy()
      });
    }
    st.enemies.getChildren().forEach((enemy) => {
      if (!enemy || !enemy.active) return;
      if (Math.abs(enemy.x - scene.player.x) <= 210 && Math.abs(enemy.y - scene.player.y) <= 90) {
        damageGuard(scene, enemy, 4, enemy.x >= scene.player.x ? 1 : -1);
      }
    });
  }
}

registerLevel({
  id: 'level3',
  order: 3,
  menuLabel: 'Niveau 3 : L\'Arène du Palais',
  hudTitle: 'ARÈNE DU PALAIS',
  initialObjective: 'Choisis ton héros pour l\'entraînement !',
  initialPortrait: 0,
  maxLives: 3,
  worldWidth: GAME_WIDTH,
  worldHeight: GAME_HEIGHT,
  floorY: FLOOR_Y,
  heroTargetHeight: 116,
  useDefinitiveHeroes: true,
  noDefaultBg: true,
  noCameraFollow: true,
  showActionOnStart: false,
  victoryBgKey: 'arene_bg',
  spawn: { x: 140, y: FLOOR_Y - 64 },
  checkpoint: { x: 140, y: FLOOR_Y - 64 },

  intro: {
    header: 'NIVEAU 3 — L\'ARÈNE DU PALAIS',
    text: "Le Grand Maître a rassemblé ses troupes et renforcé le palais.\n\nAvant l'assaut final, entraîne-toi dans l'arène : choisis Timio, Galathea ou Celes, enchaîne les vagues et reste vigilant quand le sol se met à piéger l'arène !",
    enterLabel: '▶ VOIR LA CINÉMATIQUE'
  },

  cutscenes: [
    {
      title: 'ACTE I — LA MENACE DU GRAND MAÎTRE',
      imageKey: 'cine_grand_maitre',
      lines: [
        {
          speaker: 'GRAND MAÎTRE',
          portraitKey: 'grand_maitre',
          color: '#ff595e',
          text: 'Terraria tout entière pliera sous mon ordre. Mes gardes sont prêts à briser votre résistance.'
        },
        {
          speaker: 'TIMIO',
          portraitFrame: 0,
          color: '#72efdd',
          text: 'Nous ne reculerons pas. Chaque pierre de ce palais verra notre détermination.'
        }
      ]
    },
    {
      title: 'ACTE II — L\'ARMEMENT DES HÉROS',
      imageKey: 'cine_armes',
      lines: [
        {
          speaker: 'GALATHEA',
          portraitFrame: 2,
          color: '#ffd166',
          text: 'Nos armes et nos pouvoirs sont affûtés. Montrons-leur ce que vaut notre alliance !'
        },
        {
          speaker: 'CELES',
          portraitFrame: 1,
          color: '#c77dff',
          text: 'Restons alertes et coordonnés : l\'entraînement commence maintenant.'
        }
      ]
    }
  ],

  buildLevel(scene) {
    ensureArenaTextures(scene);
    const st = scene.levelState;
    st.totalWaves = 12;
    st.waveIndex = 0;
    st.heroChosen = false;
    st.inputLocked = true;
    st.attackCooldownUntil = 0;
    st.ultimateCooldownUntil = 0;
    st.waveClearedPending = false;
    st.pickups = [];
    st.floorTrapsActive = false;

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x0b0718);
    if (scene.textures.exists('arene_bg')) {
      const bg = scene.add.image(cx, cy, 'arene_bg');
      if (bg.width > 0 && bg.height > 0) {
        bg.setScale(Math.max(GAME_WIDTH / bg.width, GAME_HEIGHT / bg.height));
      }
      scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x070412, 0.24);
    }

    const floorTopY = scene.floorY - 16;
    for (let x = 0; x < GAME_WIDTH; x += 32) {
      scene.platforms.create(x + 16, floorTopY + 16, 'arena_floor_top');
      for (let y = floorTopY + 48; y <= GAME_HEIGHT + 32; y += 32) {
        scene.platforms.create(x + 16, y, 'arena_floor_deep');
      }
    }

    const leftLedgeY = floorTopY - 76;
    for (let x = 150; x <= 214; x += 32) {
      scene.addOneWayPlatform(x + 16, leftLedgeY, 'arena_ledge');
    }

    const rightLedgeY = floorTopY - 76;
    for (let x = 640; x <= 704; x += 32) {
      scene.addOneWayPlatform(x + 16, rightLedgeY, 'arena_ledge');
    }

    st.floorTraps = [
      {
        x: 290,
        baseOffset: 0,
        timer: 0,
        warning: false,
        dangerNow: false,
        graphic: scene.add.graphics().setDepth(16).setVisible(false),
        label: makeSharpText(scene, 290, floorTopY - 22, '!', {
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#ffbe0b',
          stroke: '#090514',
          strokeThickness: 3
        }).setOrigin(0.5).setDepth(21).setVisible(false)
      },
      {
        x: 564,
        baseOffset: 1.625,
        timer: 1.625,
        warning: false,
        dangerNow: false,
        graphic: scene.add.graphics().setDepth(16).setVisible(false),
        label: makeSharpText(scene, 564, floorTopY - 22, '!', {
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#ffbe0b',
          stroke: '#090514',
          strokeThickness: 3
        }).setOrigin(0.5).setDepth(21).setVisible(false)
      }
    ];

    st.enemyGround = scene.physics.add.staticGroup();
    for (let x = 0; x < GAME_WIDTH; x += 32) {
      st.enemyGround.create(x + 16, floorTopY + 16, 'arena_floor_top');
    }

    st.enemies = scene.physics.add.group();
    scene.physics.add.collider(st.enemies, st.enemyGround);

    scene.physics.add.overlap(scene.player, st.enemies, (player, enemy) => {
      if (!enemy || !enemy.active || st.inputLocked || scene.isGameOver) return;
      if (scene.time.now < scene.invulnerableUntil) return;

      const sKey = enemy.getData('soldierKey');
      if (sKey && scene.anims.exists(`${sKey}_attack`)) {
        enemy.anims.play(`${sKey}_attack`, true);
      }
      scene.respawnAtCheckpoint(`Touché par un garde de l'arène !`);
    });
  },

  onStart(scene) {
    showHeroSelectionOverlay(scene);
  },

  onAction(scene) {
    performHeroAttack(scene);
  },

  onUltimate(scene) {
    performHeroUltimate(scene);
  },

  onUpdate(scene, time, delta, dialogueOpen) {
    const st = scene.levelState;
    if (!st || !st.heroChosen || st.inputLocked || dialogueOpen || scene.isGameOver) return;

    updateFloorTraps(scene, delta);

    const activeGuards = st.enemies.getChildren().filter(e => e && e.active);
    activeGuards.forEach((guard) => {
      if (!guard.body) return;
      const hitUntil = guard.getData('hitUntil') || 0;
      const sKey = guard.getData('soldierKey') || 'recrue';

      if (time < hitUntil) {
        return;
      }

      const dx = scene.player.x - guard.x;
      const speed = guard.getData('speed') || 85;

      if (Math.abs(dx) > 14) {
        const dir = dx > 0 ? 1 : -1;
        guard.setVelocityX(dir * speed);
        guard.setFlipX(dir < 0);
        if (scene.anims.exists(`${sKey}_run`)) {
          guard.anims.play(`${sKey}_run`, true);
        }
      } else {
        guard.setVelocityX(0);
        if (scene.anims.exists(`${sKey}_idle`)) {
          guard.anims.play(`${sKey}_idle`, true);
        }
      }
    });

    const allSpawned = st.spawnedInWave >= (st.totalInWave || 0);
    if (allSpawned && activeGuards.length === 0 && !st.waveClearedPending) {
      st.waveClearedPending = true;
      setFloorTrapsActive(scene, false);

      if (st.waveIndex < st.totalWaves) {
        const nextWave = st.waveIndex + 1;
        if (st.waveIndex === 4 || st.waveIndex === 8 || st.waveIndex === 11) {
          spawnHeartPickup(scene, GAME_WIDTH / 2, scene.floorY - 46);
        }
        scene.objectiveText.setText(`Vague ${st.waveIndex} terminée ! Prépare-toi...`);
        scene.time.delayedCall(900, () => {
          if (!scene.sys || !scene.sys.isActive() || scene.isGameOver || scene.isLeavingScene) return;
          st.waveIndex = nextWave;
          spawnTrainingWave(scene, nextWave);
        });
      } else {
        st.inputLocked = true;
        scene.player.setVelocity(0, 0);
        scene.objectiveText.setText('Entraînement accompli !');
        sfx.victory();
        scene.time.delayedCall(750, () => {
          if (!scene.sys || !scene.sys.isActive() || scene.isLeavingScene) return;
          scene.isLeavingScene = true;
          scene.scene.start('VictoryScene', { levelId: 'level3' });
        });
      }
    }
  },

  victory: {
    title: 'ENTRAÎNEMENT DE L\'ARÈNE ACCOMPLI !',
    text: 'Tu as triomphé de toutes les vagues et survécu aux dalles piégées du palais !\nL\'équipe est prête à affronter les forces du Grand Maître.',
    replayLabel: '↺ REJOUER L\'ARÈNE'
  }
});
