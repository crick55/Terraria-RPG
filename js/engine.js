// =========================================================
// CONFIGURATION GLOBALE & MOTEUR COMMUN DE TERRARIA
// =========================================================
const GAME_WIDTH = 854;
const GAME_HEIGHT = 480;

const HERO_TARGET_H = 64;
const BRUTUS_TARGET_H = 86;
const PORTRAIT_TARGET_H = 62;
const HUD_PORTRAIT_TARGET_H = 40;

const FLOOR_Y = 356;
const TEXT_RES = Math.min(window.devicePixelRatio || 2, 3);

// Registre central des niveaux (rempli par chaque fichier dans js/levels/)
const TERRARIA_LEVELS = {};

function registerLevel(levelConfig) {
  if (!levelConfig || !levelConfig.id) return;
  TERRARIA_LEVELS[levelConfig.id] = levelConfig;
}

function getLevelConfig(levelId) {
  return TERRARIA_LEVELS[levelId] || TERRARIA_LEVELS['level1'] || Object.values(TERRARIA_LEVELS)[0];
}

function detectMobileDevice(scene) {
  const hasTouch = !!(
    (scene && scene.sys && scene.sys.game && scene.sys.game.device && scene.sys.game.device.input && scene.sys.game.device.input.touch) ||
    ('ontouchstart' in window) ||
    (navigator.maxTouchPoints && navigator.maxTouchPoints > 0)
  );
  const mobileUA = /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle|BlackBerry|Opera Mini/i.test(navigator.userAgent || '');
  const coarsePointer = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  return !!(hasTouch || mobileUA || coarsePointer);
}

function makeSharpText(scene, x, y, text, style = {}) {
  return scene.add.text(x, y, text, {
    fontFamily: "'Courier New', Courier, monospace",
    resolution: TEXT_RES,
    ...style
  });
}

function fitSpriteHeight(sprite, targetHeight) {
  if (sprite && sprite.height > 0) {
    sprite.setScale(targetHeight / sprite.height);
  }
  return sprite;
}

function drawCaveBackdrop(scene, cx, cy, overlayAlpha = 0.35) {
  scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x090714);
  if (scene.textures.exists('fond_grotte')) {
    const bgImg = scene.add.image(cx, cy, 'fond_grotte');
    if (bgImg.width > 0 && bgImg.height > 0) {
      const scaleX = GAME_WIDTH / bgImg.width;
      const scaleY = GAME_HEIGHT / bgImg.height;
      bgImg.setScale(Math.max(scaleX, scaleY));
    }
  } else if (scene.textures.exists('rune_wall')) {
    scene.add.tileSprite(0, 0, GAME_WIDTH, GAME_HEIGHT, 'rune_wall').setOrigin(0, 0);
  }
  if (overlayAlpha > 0) {
    scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x070511, overlayAlpha);
  }
}

// =========================================================
// LECTURE UNIFIÉE DE LA MANETTE (DUALSENSE / STANDARD)
// =========================================================
function readGamepadSnapshot() {
  const state = {
    connected: false,
    left: false,
    right: false,
    up: false,
    down: false,
    confirm: false, // ×, □, △, Options
    back: false     // ○
  };

  if (!navigator || typeof navigator.getGamepads !== 'function') return state;
  const list = navigator.getGamepads();
  if (!list) return state;

  let pad = null;
  for (let i = 0; i < list.length; i++) {
    const gp = list[i];
    if (!gp || !gp.connected) continue;
    if (gp.buttons && gp.buttons.length >= 10) { pad = gp; break; }
    if (!pad) pad = gp;
  }
  if (!pad) return state;

  state.connected = true;
  const isBtn = (idx) => {
    const b = pad.buttons && pad.buttons[idx];
    return !!(b && (b.pressed || b.value > 0.5));
  };

  const deadzone = 0.35;
  const axes = pad.axes || [];
  const axisX = axes.length > 0 ? axes[0] : 0;
  const axisY = axes.length > 1 ? axes[1] : 0;

  let povLeft = false;
  let povRight = false;
  let povUp = false;
  let povDown = false;
  if (axes.length > 9) {
    const pov = axes[9];
    if (pov >= -1.05 && pov <= 1.05) {
      if (Math.abs(pov - (-1.0)) < 0.15) povUp = true;
      else if (Math.abs(pov - (-0.714)) < 0.15) { povUp = true; povRight = true; }
      else if (Math.abs(pov - (-0.428)) < 0.15) povRight = true;
      else if (Math.abs(pov - (-0.143)) < 0.15) { povDown = true; povRight = true; }
      else if (Math.abs(pov - 0.143) < 0.15) povDown = true;
      else if (Math.abs(pov - 0.428) < 0.15) { povDown = true; povLeft = true; }
      else if (Math.abs(pov - 0.714) < 0.15) povLeft = true;
      else if (Math.abs(pov - 1.0) < 0.15) { povUp = true; povLeft = true; }
    }
  }

  state.left = axisX < -deadzone || isBtn(14) || povLeft;
  state.right = axisX > deadzone || isBtn(15) || povRight;
  state.up = axisY < -deadzone || isBtn(12) || povUp;
  state.down = axisY > deadzone || isBtn(13) || povDown;

  state.confirm = isBtn(0) || isBtn(2) || isBtn(3) || isBtn(9);
  state.back = isBtn(1);
  return state;
}

// =========================================================
// GESTIONNAIRE DE FOCUS & SURBRILLANCE PULSANTE POUR MENUS
// =========================================================
class GamepadMenuNavigator {
  constructor(scene, items, options = {}) {
    this.scene = scene;
    this.items = items || [];
    this.axis = options.axis || 'vertical';
    this.onBack = options.onBack || null;
    this.selectedIndex = Math.max(0, Math.min(options.initialIndex || 0, this.items.length - 1));
    this.enabled = true;

    this.prevPrev = false;
    this.prevNext = false;
    this.prevConfirm = false;
    this.prevBack = false;
    this.confirmReleasedOnce = false;
    this.backReleasedOnce = false;
    this.pulseTween = null;

    this.items.forEach((item, idx) => {
      if (!item || !item.rect) return;
      item.defaultStrokeWidth = item.defaultStrokeWidth || item.rect.lineWidth || 2;
      item.defaultStrokeColor = item.defaultStrokeColor !== undefined ? item.defaultStrokeColor : item.rect.strokeColor;
      item.defaultFillColor = item.defaultFillColor !== undefined ? item.defaultFillColor : item.rect.fillColor;

      const glowW = item.rect.width + 8;
      const glowH = item.rect.height + 8;
      item.focusRing = scene.add.rectangle(item.rect.x, item.rect.y, glowW, glowH)
        .setStrokeStyle(3, 0xffe66d, 1)
        .setFillStyle(0xffffff, 0.06)
        .setScrollFactor(item.rect.scrollFactorX, item.rect.scrollFactorY)
        .setDepth((item.rect.depth || 1) + 2)
        .setVisible(false);

      item.rect.on('pointerover', () => {
        if (!this.enabled) return;
        if (this.selectedIndex !== idx) {
          this.select(idx, true);
        }
      });
    });

    this.applyFocusVisuals(false);
  }

  setVisible(visible) {
    this.items.forEach((item, idx) => {
      if (item.focusRing) {
        item.focusRing.setVisible(visible && idx === this.selectedIndex);
      }
    });
  }

  resetInputLatch() {
    this.confirmReleasedOnce = false;
    this.backReleasedOnce = false;
    this.prevPrev = true;
    this.prevNext = true;
  }

  select(index, playSound = true) {
    if (!this.items.length) return;
    const len = this.items.length;
    this.selectedIndex = ((index % len) + len) % len;
    if (playSound) {
      sfx.init();
      sfx.blip();
    }
    this.applyFocusVisuals(true);
  }

  applyFocusVisuals(withScaleBounce = false) {
    if (this.pulseTween) {
      this.pulseTween.stop();
      this.pulseTween = null;
    }

    this.items.forEach((item, idx) => {
      if (!item || !item.rect) return;
      const isSelected = idx === this.selectedIndex;

      if (isSelected) {
        item.rect.setStrokeStyle(3, 0x72efdd, 1);
        if (item.focusRing) {
          item.focusRing.setVisible(item.rect.visible);
          item.focusRing.setAlpha(0.95);
          item.focusRing.setScale(1);

          this.pulseTween = this.scene.tweens.add({
            targets: item.focusRing,
            alpha: { from: 0.95, to: 0.30 },
            scaleX: { from: 1.0, to: 1.025 },
            scaleY: { from: 1.0, to: 1.06 },
            duration: 620,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
          });
        }
        if (withScaleBounce) {
          this.scene.tweens.add({
            targets: item.text ? [item.rect, item.text] : [item.rect],
            scaleX: 1.03,
            scaleY: 1.03,
            duration: 90,
            yoyo: true
          });
        }
      } else {
        item.rect.setStrokeStyle(item.defaultStrokeWidth, item.defaultStrokeColor, 1);
        item.rect.setScale(1);
        if (item.text) item.text.setScale(1);
        if (item.focusRing) item.focusRing.setVisible(false);
      }
    });
  }

  update(kbState = {}) {
    if (!this.enabled || !this.items.length) return;

    const pad = readGamepadSnapshot();
    const prevHeld = this.axis === 'horizontal'
      ? (pad.left || !!kbState.left)
      : (pad.up || !!kbState.up);
    const nextHeld = this.axis === 'horizontal'
      ? (pad.right || !!kbState.right)
      : (pad.down || !!kbState.down);

    const confirmHeld = pad.confirm || !!kbState.confirm;
    const backHeld = pad.back || !!kbState.back;

    if (!confirmHeld) this.confirmReleasedOnce = true;
    if (!backHeld) this.backReleasedOnce = true;

    if (prevHeld && !this.prevPrev && this.items.length > 1) {
      this.select(this.selectedIndex - 1, true);
    } else if (nextHeld && !this.prevNext && this.items.length > 1) {
      this.select(this.selectedIndex + 1, true);
    }

    if (confirmHeld && !this.prevConfirm && this.confirmReleasedOnce) {
      const current = this.items[this.selectedIndex];
      if (current && typeof current.onActivate === 'function') {
        current.onActivate();
      }
    } else if (backHeld && !this.prevBack && this.backReleasedOnce && typeof this.onBack === 'function') {
      this.onBack();
    }

    this.prevPrev = prevHeld;
    this.prevNext = nextHeld;
    this.prevConfirm = confirmHeld;
    this.prevBack = backHeld;
  }

  destroy() {
    if (this.pulseTween) {
      this.pulseTween.stop();
      this.pulseTween = null;
    }
    this.items.forEach(item => {
      if (item && item.focusRing) item.focusRing.destroy();
    });
  }
}

const controls = {
  left: false,
  right: false,
  up: false,
  down: false,
  jumpJustPressed: false,
  actionJustPressed: false,
  ultimateJustPressed: false
};

class RetroSFX {
  constructor() {
    this.ctx = null;
  }
  init() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) {}
  }
  playTone(freq, endFreq, duration, type = 'square', vol = 0.08) {
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {}
  }
  jump() { this.playTone(190, 440, 0.14, 'square', 0.06); }
  swim() { this.playTone(140, 260, 0.12, 'sine', 0.08); }
  splash() { this.playTone(220, 75, 0.25, 'triangle', 0.12); }
  climb() { this.playTone(280, 360, 0.07, 'triangle', 0.05); }
  switchOn() {
    this.playTone(390, 520, 0.11, 'square', 0.08);
    setTimeout(() => this.playTone(580, 780, 0.18, 'square', 0.08), 100);
  }
  throwShoe() { this.playTone(520, 240, 0.15, 'square', 0.07); }
  flash() { this.playTone(880, 1450, 0.22, 'sawtooth', 0.09); }
  roar() { this.playTone(110, 48, 0.45, 'sawtooth', 0.12); }
  hurt() {
    this.playTone(320, 140, 0.16, 'sawtooth', 0.09);
    setTimeout(() => this.playTone(210, 90, 0.22, 'sawtooth', 0.09), 110);
  }
  gameOver() {
    setTimeout(() => this.playTone(330, 290, 0.18, 'sawtooth', 0.09), 0);
    setTimeout(() => this.playTone(277, 240, 0.18, 'sawtooth', 0.09), 180);
    setTimeout(() => this.playTone(220, 110, 0.45, 'sawtooth', 0.10), 360);
  }
  blip() { this.playTone(620, 680, 0.05, 'sine', 0.05); }
  locked() { this.playTone(150, 110, 0.14, 'sawtooth', 0.06); }
  victory() {
    setTimeout(() => this.playTone(440, 440, 0.12, 'square', 0.08), 0);
    setTimeout(() => this.playTone(554, 554, 0.12, 'square', 0.08), 120);
    setTimeout(() => this.playTone(659, 659, 0.12, 'square', 0.08), 240);
    setTimeout(() => this.playTone(880, 880, 0.35, 'square', 0.09), 360);
  }
}
const sfx = new RetroSFX();

// =========================================================
// SCÈNE 1 : PRÉCHARGEMENT & TEXTURES COMMUNES
// =========================================================
class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  preload() {
    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;
    makeSharpText(this, cx, cy - 24, 'Chargement des Chroniques de Terraria...', {
      fontSize: '18px', fontStyle: 'bold', color: '#c4b0ff',
      stroke: '#070510', strokeThickness: 3
    }).setOrigin(0.5);

    this.load.on('loaderror', (file) => {
      console.warn('Image introuvable ou en erreur :', file.key, file.src);
    });

    this.load.image('title_bg', './images/icones/Icon.jpg');
    this.load.image('fond_grotte', './images/jeu/fondgrotte.jpg');
    this.load.image('grotte_tiles', './images/jeu/grotte_sheet.png');

    this.load.image('timio_raw', './images/jeu/timio_sheet.png');
    this.load.image('galathea_raw', './images/jeu/galathea_sheet.png');
    this.load.image('celes_raw', './images/jeu/celes_sheet.png');
    this.load.image('brutus_raw', './images/jeu/brutus_sheet.png');
    this.load.image('portraits_raw', './images/jeu/dialogue_sheet.png');
  }

  create() {
    this.sliceSheetInFour('timio_raw', 'timio');
    this.sliceSheetInFour('galathea_raw', 'galathea');
    this.sliceSheetInFour('celes_raw', 'celes');
    this.sliceSheetInFour('brutus_raw', 'brutus');
    this.sliceSheetInFour('portraits_raw', 'portraits');

    this.buildProceduralDetails();
    this.createAnimations();
    this.scene.start('TitleScene');
  }

  sliceSheetInFour(rawKey, targetKey) {
    if (!this.textures.exists(rawKey)) return;
    const source = this.textures.get(rawKey).getSourceImage();
    if (!source || !source.width || !source.height) return;
    const frameW = Math.max(1, Math.floor(source.width / 4));
    const frameH = Math.max(1, source.height);
    if (!this.textures.exists(targetKey)) {
      this.textures.addSpriteSheet(targetKey, source, {
        frameWidth: frameW,
        frameHeight: frameH
      });
    }
  }

  buildProceduralDetails() {
    const g = this.make.graphics({ x: 0, y: 0, add: false });

    g.clear();
    g.fillStyle(0x231d36); g.fillRect(0, 0, 32, 32);
    g.fillStyle(0x6b4aa8); g.fillRect(0, 0, 32, 5);
    g.fillStyle(0x956ce0); g.fillRect(3, 0, 10, 2); g.fillRect(18, 0, 11, 2);
    g.fillStyle(0x161224); g.fillRect(3, 8, 12, 9); g.fillRect(17, 17, 12, 10);
    g.fillStyle(0x372f52); g.fillRect(4, 9, 10, 2); g.fillRect(18, 18, 10, 2);
    g.fillStyle(0x0b0912); g.fillRect(0, 30, 32, 2);
    g.generateTexture('rock_top', 32, 32);

    g.clear();
    g.fillStyle(0x171324); g.fillRect(0, 0, 32, 32);
    g.fillStyle(0x100d1a); g.fillRect(2, 4, 13, 11); g.fillRect(17, 16, 12, 12);
    g.fillStyle(0x28223d); g.fillRect(3, 5, 10, 2); g.fillRect(18, 17, 9, 2);
    g.generateTexture('rock_deep', 32, 32);

    g.clear();
    g.fillStyle(0x1a1529, 0.85); g.fillRect(0, 0, 32, 32);
    g.fillStyle(0x27203d, 0.8); g.fillRect(2, 3, 14, 11); g.fillRect(16, 15, 13, 12);
    g.fillStyle(0x120e1d, 0.75); g.fillRect(18, 4, 10, 8); g.fillRect(4, 18, 10, 10);
    g.fillStyle(0x493875, 0.35); g.fillRect(4, 4, 9, 2); g.fillRect(18, 17, 8, 2);
    g.generateTexture('rune_wall', 32, 32);

    g.clear();
    g.fillStyle(0x7c4d2b);
    g.fillRect(6, 0, 3, 32);
    g.fillRect(23, 0, 3, 32);
    g.fillStyle(0xb87d4b);
    g.fillRect(9, 5, 14, 3);
    g.fillRect(9, 15, 14, 3);
    g.fillRect(9, 25, 14, 3);
    g.generateTexture('ladder_step', 32, 32);

    g.clear();
    g.fillStyle(0x2a233d); g.fillRect(4, 18, 20, 8);
    g.fillStyle(0x4b3f6e); g.fillRect(6, 19, 16, 2);
    g.fillStyle(0x9b92b8); g.fillRect(12, 7, 4, 12);
    g.fillStyle(0xff595e); g.fillCircle(14, 6, 4);
    g.generateTexture('switch_off', 28, 28);

    g.clear();
    g.fillStyle(0x2a233d); g.fillRect(4, 18, 20, 8);
    g.fillStyle(0x4b3f6e); g.fillRect(6, 19, 16, 2);
    g.fillStyle(0xb8f2e6); g.fillRect(15, 8, 4, 11);
    g.fillStyle(0x72efdd); g.fillCircle(18, 7, 4);
    g.fillStyle(0xffffff); g.fillCircle(18, 7, 2);
    g.generateTexture('switch_on', 28, 28);

    g.clear();
    g.fillStyle(0xfff3b0, 0.35); g.fillCircle(5, 5, 4);
    g.fillStyle(0xffe66d, 1); g.fillCircle(5, 5, 2);
    g.fillStyle(0xffffff, 1); g.fillCircle(5, 5, 1);
    g.generateTexture('firefly', 10, 10);

    g.clear();
    g.fillStyle(0xe63946); g.fillRect(2, 3, 14, 6);
    g.fillStyle(0xff758f); g.fillRect(4, 1, 8, 3);
    g.fillStyle(0xffffff); g.fillRect(12, 6, 5, 3);
    g.generateTexture('shoe', 18, 10);

    g.clear();
    g.fillStyle(0x72efdd); g.fillCircle(4, 4, 3);
    g.fillStyle(0xffffff); g.fillCircle(3, 3, 1);
    g.generateTexture('sparkle', 8, 8);

    const drawPixelHeart = (fillMain, fillHighlight, strokeColor) => {
      g.clear();
      const rows = [
        '..XXXX...XXXX..',
        '.XXXXXX.XXXXXX.',
        'XXXXXXXXXXXXXXX',
        'XXXXXXXXXXXXXXX',
        'XXXXXXXXXXXXXXX',
        '.XXXXXXXXXXXXX.',
        '..XXXXXXXXXXX..',
        '...XXXXXXXXX...',
        '....XXXXXXX....',
        '.....XXXXX.....',
        '......XXX......',
        '.......X.......'
      ];
      const px = 2;
      rows.forEach((row, ry) => {
        for (let rx = 0; rx < row.length; rx++) {
          if (row[rx] === 'X') {
            g.fillStyle(strokeColor, 1);
            g.fillRect(rx * px, ry * px + 1, px + 1, px + 1);
            g.fillStyle(fillMain, 1);
            g.fillRect(rx * px + 1, ry * px + 1, px, px);
          }
        }
      });
      if (fillHighlight) {
        g.fillStyle(fillHighlight, 1);
        g.fillRect(5, 5, 4, 2);
        g.fillRect(5, 7, 2, 2);
      }
    };

    drawPixelHeart(0xff3b5c, 0xff9ebb, 0x1a0612);
    g.generateTexture('heart_full', 32, 26);

    drawPixelHeart(0x281e42, null, 0x120d21);
    g.generateTexture('heart_empty', 32, 26);

    g.clear();
    g.fillStyle(0x2c2442); g.fillRect(6, 26, 68, 94);
    g.fillStyle(0x2c2442); g.fillCircle(40, 28, 34);
    g.fillStyle(0x483a6e); g.fillRect(6, 26, 12, 94); g.fillRect(62, 26, 12, 94);
    g.fillStyle(0x120e21); g.fillRect(18, 30, 44, 90);
    g.fillStyle(0x120e21); g.fillCircle(40, 32, 22);
    g.fillStyle(0x5e4b8c);
    g.fillRect(26, 18, 3, 102);
    g.fillRect(38, 14, 3, 106);
    g.fillRect(50, 18, 3, 102);
    g.fillStyle(0x7b5cbf);
    g.fillCircle(40, 68, 7);
    g.generateTexture('cave_door_closed', 80, 120);

    g.clear();
    g.fillStyle(0x362b54); g.fillRect(6, 26, 68, 94);
    g.fillStyle(0x362b54); g.fillCircle(40, 28, 34);
    g.fillStyle(0x69529e); g.fillRect(6, 26, 12, 94); g.fillRect(62, 26, 12, 94);
    g.fillStyle(0x00bbf9, 0.75); g.fillRect(18, 30, 44, 90);
    g.fillStyle(0x00bbf9, 0.75); g.fillCircle(40, 32, 22);
    g.fillStyle(0x72efdd, 0.85); g.fillRect(22, 34, 36, 86);
    g.fillStyle(0x72efdd, 0.85); g.fillCircle(40, 34, 18);
    g.fillStyle(0xe8fffb, 0.85); g.fillRect(30, 42, 20, 78);
    g.generateTexture('cave_door_open', 80, 120);

    g.destroy();
  }

  createAnimations() {
    ['timio', 'galathea', 'celes'].forEach((hero) => {
      if (!this.textures.exists(hero)) return;
      this.anims.create({ key: `${hero}_idle`, frames: [{ key: hero, frame: 0 }], frameRate: 1 });
      this.anims.create({ key: `${hero}_run`, frames: this.anims.generateFrameNumbers(hero, { start: 1, end: 2 }), frameRate: 8, repeat: -1 });
      this.anims.create({ key: `${hero}_action`, frames: [{ key: hero, frame: 3 }], frameRate: 1 });
    });

    if (this.textures.exists('brutus')) {
      this.anims.create({ key: 'brutus_idle', frames: [{ key: 'brutus', frame: 0 }], frameRate: 1 });
      this.anims.create({ key: 'brutus_charge', frames: this.anims.generateFrameNumbers('brutus', { start: 0, end: 1 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'brutus_stun', frames: [{ key: 'brutus', frame: 2 }], frameRate: 1 });
      this.anims.create({ key: 'brutus_blind', frames: [{ key: 'brutus', frame: 3 }], frameRate: 1 });
    }
  }
}

// =========================================================
// SCÈNE 2 : PAGE DE GARDE
// =========================================================
class TitleScene extends Phaser.Scene {
  constructor() { super('TitleScene'); }

  create() {
    this.input.addPointer(2);
    this.isNavigating = false;

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    this.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x0b081a);

    if (this.textures.exists('title_bg')) {
      const bgImg = this.add.image(cx, cy, 'title_bg');
      if (bgImg.width > 0 && bgImg.height > 0) {
        const scaleX = GAME_WIDTH / bgImg.width;
        const scaleY = GAME_HEIGHT / bgImg.height;
        bgImg.setScale(Math.max(scaleX, scaleY));
      }
    }

    this.add.rectangle(cx, 66, 700, 78, 0x0b0718, 0.72)
      .setStrokeStyle(2, 0xc084fc, 0.85);

    makeSharpText(this, cx, 50, 'LES CHRONIQUES DE TERRARIA', {
      fontSize: '28px', fontStyle: 'bold',
      color: '#ffffff', stroke: '#14072b', strokeThickness: 6
    }).setOrigin(0.5);

    makeSharpText(this, cx, 83, 'CHAPITRE 1 — ARRIVÉE À TERRARIA', {
      fontSize: '15px', fontStyle: 'bold',
      color: '#72efdd', stroke: '#070510', strokeThickness: 4
    }).setOrigin(0.5);

    const startBtn = this.add.rectangle(cx, 376, 280, 58, 0x6a1b9a, 0.96)
      .setStrokeStyle(3, 0xe9d5ff)
      .setInteractive({ useHandCursor: true });

    const startTxt = makeSharpText(this, cx, 376, '▶ DÉMARRER', {
      fontSize: '19px', fontStyle: 'bold', color: '#ffffff',
      stroke: '#160629', strokeThickness: 3
    }).setOrigin(0.5);

    const goToMenu = () => {
      if (this.isNavigating) return;
      this.isNavigating = true;
      startBtn.disableInteractive();
      sfx.init();
      sfx.blip();
      this.scene.start('MenuScene');
    };

    startBtn.on('pointerup', goToMenu);
    this.input.keyboard.once('keydown-ENTER', goToMenu);
    this.input.keyboard.once('keydown-SPACE', goToMenu);

    this.menuNav = new GamepadMenuNavigator(this, [
      { rect: startBtn, text: startTxt, onActivate: goToMenu }
    ]);
  }

  update() {
    if (this.menuNav && !this.isNavigating) {
      this.menuNav.update();
    }
  }
}

// =========================================================
// SCÈNE 2B : MENU PRINCIPAL DYNAMIQUE (LIT TERRARIA_LEVELS)
// =========================================================
class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }

  create() {
    this.input.addPointer(2);
    this.isLaunching = false;
    this.cursors = this.input.keyboard.createCursorKeys();

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    drawCaveBackdrop(this, cx, cy, 0.42);

    makeSharpText(this, cx, 42, 'LES CHRONIQUES DE TERRARIA', {
      fontSize: '26px', fontStyle: 'bold',
      color: '#ffffff', stroke: '#120826', strokeThickness: 6
    }).setOrigin(0.5);

    const playBtn = this.add.rectangle(cx, 108, 340, 52, 0x6a1b9a, 0.96)
      .setStrokeStyle(2.5, 0xe9d5ff)
      .setInteractive({ useHandCursor: true });

    const playTxt = makeSharpText(this, cx, 108, '▶ LANCER LE JEU', {
      fontSize: '18px', fontStyle: 'bold', color: '#ffffff',
      stroke: '#140626', strokeThickness: 3
    }).setOrigin(0.5);

    this.add.rectangle(cx, 272, 740, 220, 0x0d091f, 0.86)
      .setStrokeStyle(2, 0x9d4edd, 0.9);

    makeSharpText(this, cx, 184, 'CHAPITRE 1 : ARRIVÉE À TERRARIA', {
      fontSize: '16px', fontStyle: 'bold',
      color: '#72efdd', stroke: '#070510', strokeThickness: 3.5
    }).setOrigin(0.5);

    const orderedLevels = Object.values(TERRARIA_LEVELS).sort((a, b) => (a.order || 99) - (b.order || 99));

    const launchFirstLevel = () => {
      if (this.isLaunching) return;
      const firstUnlocked = orderedLevels.find(l => l.unlocked);
      if (!firstUnlocked) return;
      this.isLaunching = true;
      sfx.init();
      sfx.blip();
      this.scene.start('IntroScene', { levelId: firstUnlocked.id });
    };

    playBtn.on('pointerup', launchFirstLevel);

    const navItems = [
      { rect: playBtn, text: playTxt, onActivate: launchFirstLevel }
    ];

    orderedLevels.forEach((lvl, idx) => {
      const rowY = 224 + idx * 48;
      if (lvl.unlocked) {
        const lvlBtn = this.add.rectangle(cx, rowY, 680, 40, 0x1d1438, 0.95)
          .setStrokeStyle(2, 0xc4b0ff)
          .setInteractive({ useHandCursor: true });

        const lvlLabelTxt = makeSharpText(this, cx - 320, rowY, `▶ ${lvl.menuLabel}`, {
          fontSize: '16px', fontStyle: 'bold', color: '#ffffff'
        }).setOrigin(0, 0.5);

        makeSharpText(this, cx + 320, rowY, 'JOUER', {
          fontSize: '15px', fontStyle: 'bold', color: '#72efdd'
        }).setOrigin(1, 0.5);

        const openThisLevel = () => {
          if (this.isLaunching) return;
          this.isLaunching = true;
          lvlBtn.disableInteractive();
          sfx.init();
          sfx.blip();
          this.scene.start('IntroScene', { levelId: lvl.id });
        };

        lvlBtn.on('pointerup', openThisLevel);
        navItems.push({ rect: lvlBtn, text: lvlLabelTxt, onActivate: openThisLevel });
      } else {
        this.add.rectangle(cx, rowY, 680, 38, 0x120e24, 0.72)
          .setStrokeStyle(1.5, 0x4a3b78, 0.6);

        makeSharpText(this, cx - 320, rowY, `• ${lvl.menuLabel}`, {
          fontSize: '15px', color: '#a79cc9'
        }).setOrigin(0, 0.5);

        makeSharpText(this, cx + 320, rowY, 'BIENTÔT', {
          fontSize: '14px', fontStyle: 'bold', color: '#8d7fb8'
        }).setOrigin(1, 0.5);
      }
    });

    const backBtn = this.add.rectangle(cx, 424, 220, 38, 0x18122e, 0.92)
      .setStrokeStyle(1.5, 0x8b6fd6)
      .setInteractive({ useHandCursor: true });

    const backTxt = makeSharpText(this, cx, 424, '◀ PAGE DE GARDE', {
      fontSize: '14px', fontStyle: 'bold', color: '#ffffff'
    }).setOrigin(0.5);

    const goBackTitle = () => {
      if (this.isLaunching) return;
      this.isLaunching = true;
      backBtn.disableInteractive();
      sfx.init();
      sfx.blip();
      this.scene.start('TitleScene');
    };

    backBtn.on('pointerup', goBackTitle);
    navItems.push({ rect: backBtn, text: backTxt, onActivate: goBackTitle });

    makeSharpText(this, cx, 464, '🎮 Stick / Croix : Naviguer   |   × : Valider   |   ○ : Retour', {
      fontSize: '11.5px', fontStyle: 'bold', color: '#c4b0ff',
      stroke: '#06050c', strokeThickness: 2.5
    }).setOrigin(0.5);

    this.menuNav = new GamepadMenuNavigator(this, navItems, {
      axis: 'vertical',
      initialIndex: 0,
      onBack: goBackTitle
    });
  }

  update() {
    if (this.menuNav && !this.isLaunching) {
      this.menuNav.update({
        up: this.cursors.up.isDown,
        down: this.cursors.down.isDown,
        confirm: this.cursors.space.isDown
      });
    }
  }
}

// =========================================================
// SCÈNE 2C : INTRO DU NIVEAU SÉLECTIONNÉ
// =========================================================
class IntroScene extends Phaser.Scene {
  constructor() { super('IntroScene'); }

  init(data) {
    this.levelId = (data && data.levelId) || 'level1';
  }

  create() {
    this.input.addPointer(2);
    this.isEnteringLevel = false;
    this.cursors = this.input.keyboard.createCursorKeys();

    const lvl = getLevelConfig(this.levelId);
    const intro = lvl.intro || {
      header: lvl.menuLabel.toUpperCase(),
      text: "Prépare-toi pour la prochaine étape de l'aventure.",
      enterLabel: '▶ COMMENCER'
    };

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    drawCaveBackdrop(this, cx, cy, 0.48);

    makeSharpText(this, cx, 44, intro.header, {
      fontSize: '20px', fontStyle: 'bold',
      color: '#72efdd', stroke: '#070510', strokeThickness: 5
    }).setOrigin(0.5);

    this.add.rectangle(cx, 208, 780, 232, 0x0d091f, 0.94)
      .setStrokeStyle(2, 0x9d4edd);

    if (this.textures.exists('portraits')) {
      fitSpriteHeight(this.add.sprite(cx - 310, 142, 'portraits', 0), PORTRAIT_TARGET_H);
      fitSpriteHeight(this.add.sprite(cx - 310, 208, 'portraits', 2), PORTRAIT_TARGET_H);
      fitSpriteHeight(this.add.sprite(cx - 310, 274, 'portraits', 1), PORTRAIT_TARGET_H);
    }

    makeSharpText(this, cx - 245, 208, intro.text, {
      fontSize: '15px', fontStyle: 'bold', color: '#ffffff',
      lineSpacing: 7, wordWrap: { width: 615 }
    }).setOrigin(0, 0.5);

    const menuBtn = this.add.rectangle(cx - 205, 392, 230, 52, 0x18122e, 0.92)
      .setStrokeStyle(2, 0x8b6fd6)
      .setInteractive({ useHandCursor: true });

    const menuTxt = makeSharpText(this, cx - 205, 392, '◀ MENU', {
      fontSize: '16px', fontStyle: 'bold', color: '#e6dcff'
    }).setOrigin(0.5);

    const enterBtn = this.add.rectangle(cx + 125, 392, 340, 52, 0x6a1b9a, 0.96)
      .setStrokeStyle(3, 0xe9d5ff)
      .setInteractive({ useHandCursor: true });

    const enterTxt = makeSharpText(this, cx + 125, 392, intro.enterLabel || '▶ ENTRER', {
      fontSize: '17px', fontStyle: 'bold', color: '#ffffff',
      stroke: '#120524', strokeThickness: 3
    }).setOrigin(0.5);

    const goMenu = () => {
      if (this.isEnteringLevel) return;
      this.isEnteringLevel = true;
      menuBtn.disableInteractive();
      sfx.init();
      sfx.blip();
      this.scene.start('MenuScene');
    };

    const goLevel = () => {
      if (this.isEnteringLevel) return;
      this.isEnteringLevel = true;
      enterBtn.disableInteractive();
      sfx.init();
      sfx.blip();
      this.scene.start('LevelPlayScene', { levelId: lvl.id });
    };

    menuBtn.on('pointerup', goMenu);
    enterBtn.on('pointerup', goLevel);
    this.input.keyboard.once('keydown-ENTER', goLevel);

    this.menuNav = new GamepadMenuNavigator(this, [
      { rect: menuBtn, text: menuTxt, onActivate: goMenu },
      { rect: enterBtn, text: enterTxt, onActivate: goLevel }
    ], {
      axis: 'horizontal',
      initialIndex: 1,
      onBack: goMenu
    });
  }

  update() {
    if (this.menuNav && !this.isEnteringLevel) {
      this.menuNav.update({
        left: this.cursors.left.isDown,
        right: this.cursors.right.isDown,
        confirm: this.cursors.space.isDown
      });
    }
  }
}

// =========================================================
// SCÈNE DE JEU GÉNÉRIQUE (MOTEUR COMMUN À TOUS LES NIVEAUX)
// =========================================================
class LevelPlayScene extends Phaser.Scene {
  constructor() { super('LevelPlayScene'); }

  init(data) {
    this.levelId = (data && data.levelId) || 'level1';
    this.levelConfig = getLevelConfig(this.levelId);
  }

  create() {
    try {
      this.input.addPointer(3);
      this.isMobile = detectMobileDevice(this);

      controls.left = false;
      controls.right = false;
      controls.up = false;
      controls.down = false;
      controls.jumpJustPressed = false;
      controls.actionJustPressed = false;
      controls.ultimateJustPressed = false;

      this.prevPadA = false;
      this.prevPadX = false;
      this.prevPadB = false;
      this.prevPadY = false;
      this.prevPadStart = false;
      this.lastGamepadConnected = null;

      this.isPaused = false;
      this.isLeavingScene = false;
      this.isGameOver = false;
      this.invulnerableUntil = 0;
      this.actionAnimLock = false;
      this.maxLives = this.levelConfig.maxLives || 3;
      this.lives = this.maxLives;
      this.oxygen = 100;
      this.wasUnderwater = false;
      this.isClimbing = false;
      this.climbCooldown = 0;
      this.dialogueActive = false;
      this.dialogueQueue = [];
      this.interactables = [];
      this.levelState = {};

      const cfg = this.levelConfig;
      this.worldWidth = cfg.worldWidth || 6800;
      this.worldHeight = cfg.worldHeight || 480;
      this.floorY = cfg.floorY || FLOOR_Y;
      this.currentAct = 1;
      this.activeHeroKey = cfg.initialHero || 'timio';

      const initialSpawn = cfg.spawn || { x: 80, y: this.floorY - 60 };
      this.checkpoint = { ...(cfg.checkpoint || initialSpawn) };
      this.lastSafePosition = { x: initialSpawn.x, y: initialSpawn.y };

      this.physics.world.setBounds(0, 0, this.worldWidth, this.worldHeight);

      if (this.textures.exists('fond_grotte')) {
        const bgTex = this.textures.get('fond_grotte').getSourceImage();
        const bgScale = bgTex && bgTex.height ? (GAME_HEIGHT / bgTex.height) : 1;
        this.bgCave = this.add.tileSprite(0, 0, GAME_WIDTH, GAME_HEIGHT, 'fond_grotte')
          .setOrigin(0, 0)
          .setScrollFactor(0)
          .setTileScale(bgScale, bgScale);
      } else {
        this.bgCave = this.add.tileSprite(0, 0, GAME_WIDTH, GAME_HEIGHT, 'rune_wall')
          .setOrigin(0, 0)
          .setScrollFactor(0);
      }

      this.waterZones = (cfg.waterZones || []).map(
        z => new Phaser.Geom.Rectangle(z.x, z.y, z.width, z.height)
      );
      this.waterGraphics = this.add.graphics().setDepth(15);
      this.platforms = this.physics.add.staticGroup();
      this.shoes = this.physics.add.group();

      if (typeof cfg.buildLevel === 'function') {
        cfg.buildLevel(this);
      }

      this.player = this.physics.add.sprite(initialSpawn.x, initialSpawn.y, this.activeHeroKey, 0);
      this.applyHeroScaleAndHitbox(this.activeHeroKey);
      this.player.setCollideWorldBounds(true);
      this.player.setBounce(0.02);
      this.player.setDepth(10);

      this.physics.add.collider(this.player, this.platforms);

      if (typeof cfg.onAfterPlayerCreate === 'function') {
        cfg.onAfterPlayerCreate(this);
      }

      this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);
      this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

      this.darknessRT = this.add.renderTexture(0, 0, GAME_WIDTH, GAME_HEIGHT)
        .setOrigin(0, 0).setScrollFactor(0).setDepth(25);
      this.lightBrush = this.make.graphics({ x: 0, y: 0, add: false });

      this.createHUD();
      this.createPauseButtonAndModal();
      this.createPlatformControls();
      this.setupKeyboard();

      if (typeof cfg.onStart === 'function') {
        cfg.onStart(this);
      }
    } catch (err) {
      console.error('Erreur LevelPlayScene.create:', err);
      makeSharpText(this, GAME_WIDTH / 2, GAME_HEIGHT / 2, 'Erreur au lancement :\n' + err.message, {
        fontSize: '16px', color: '#ff6b6b', backgroundColor: '#12091f', padding: { x: 14, y: 14 }
      }).setOrigin(0.5).setScrollFactor(0).setDepth(100);
    }
  }

  hasGroundAt(x, probeY) {
    if (!this.platforms) return false;
    const children = this.platforms.getChildren();
    for (let i = 0; i < children.length; i++) {
      const p = children[i];
      if (!p || !p.active || !p.body) continue;
      const b = p.body;
      if (x >= b.left && x <= b.right && probeY >= b.top - 6 && probeY <= b.bottom + 12) {
        return true;
      }
    }
    return false;
  }

  applyHeroScaleAndHitbox(heroKey) {
    this.activeHeroKey = heroKey;
    if (this.textures.exists(heroKey)) {
      this.player.setTexture(heroKey, 0);
    }
    fitSpriteHeight(this.player, HERO_TARGET_H);
    const w = Math.max(24, this.player.width);
    const h = Math.max(32, this.player.height);
    this.player.body.setSize(w * 0.38, h * 0.86);
    this.player.body.setOffset(w * 0.31, h * 0.10);
  }

  createPauseButtonAndModal() {
    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    this.pauseBtn = this.add.rectangle(GAME_WIDTH - 58, 34, 104, 40, 0x241748, 0.98)
      .setStrokeStyle(2.5, 0xe9d5ff)
      .setScrollFactor(0)
      .setDepth(110)
      .setInteractive(new Phaser.Geom.Rectangle(-10, -10, 124, 60), Phaser.Geom.Rectangle.Contains);

    if (this.pauseBtn.input) {
      this.pauseBtn.input.cursor = 'pointer';
    }

    this.pauseBtnText = makeSharpText(this, GAME_WIDTH - 58, 34, '❚❚ PAUSE', {
      fontSize: '13px', fontStyle: 'bold', color: '#ffffff',
      stroke: '#06050c', strokeThickness: 2.5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(111);

    this.pauseBtn.on('pointerup', () => {
      if (this.isGameOver) return;
      sfx.init();
      sfx.blip();
      this.togglePause();
    });

    this.pauseBackdrop = this.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05040c, 0.84)
      .setScrollFactor(0)
      .setDepth(120)
      .setVisible(false);

    this.pauseBox = this.add.rectangle(cx, cy, 380, 296, 0x100b26, 0.98)
      .setStrokeStyle(3, 0x9d4edd)
      .setScrollFactor(0)
      .setDepth(121)
      .setVisible(false);

    this.pauseTitle = makeSharpText(this, cx, cy - 112, 'JEU EN PAUSE', {
      fontSize: '21px', fontStyle: 'bold', color: '#72efdd',
      stroke: '#06050c', strokeThickness: 3.5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(122).setVisible(false);

    this.pauseModalElements = [this.pauseBackdrop, this.pauseBox, this.pauseTitle];
    const pauseNavItems = [];

    const makeModalButton = (y, label, fillColor, borderColor, onClick) => {
      const btnW = 310;
      const btnH = 44;
      const btn = this.add.rectangle(cx, y, btnW, btnH, fillColor, 0.98)
        .setStrokeStyle(2, borderColor)
        .setScrollFactor(0)
        .setDepth(123)
        .setVisible(false)
        .setInteractive(new Phaser.Geom.Rectangle(0, 0, btnW, btnH), Phaser.Geom.Rectangle.Contains);

      if (btn.input) {
        btn.input.cursor = 'pointer';
      }

      const txt = makeSharpText(this, cx, y, label, {
        fontSize: '15px', fontStyle: 'bold', color: '#ffffff',
        stroke: '#06050c', strokeThickness: 2.5
      }).setOrigin(0.5).setScrollFactor(0).setDepth(124).setVisible(false);

      const trigger = () => {
        if (!this.isPaused) return;
        sfx.init();
        sfx.blip();
        onClick();
      };

      btn.on('pointerup', trigger);

      this.pauseModalElements.push(btn, txt);
      pauseNavItems.push({
        rect: btn,
        text: txt,
        defaultStrokeWidth: 2,
        defaultStrokeColor: borderColor,
        onActivate: trigger
      });
      return btn;
    };

    makeModalButton(cy - 54, '▶ REPRENDRE', 0x2d1b69, 0xe9d5ff, () => {
      this.setPaused(false);
    });

    makeModalButton(cy - 2, '⚑ CHECKPOINT', 0x14365d, 0x72efdd, () => {
      this.setPaused(false);
      this.goToCheckpoint('Retour au checkpoint !');
    });

    makeModalButton(cy + 50, '↺ REDÉMARRER LE NIVEAU', 0x5a189a, 0xe0aaff, () => {
      if (this.isLeavingScene) return;
      this.isLeavingScene = true;
      this.setPaused(false);
      this.scene.restart({ levelId: this.levelId });
    });

    makeModalButton(cy + 102, '✕ QUITTER', 0x4a1525, 0xff758f, () => {
      if (this.isLeavingScene) return;
      this.isLeavingScene = true;
      this.setPaused(false);
      this.scene.start('MenuScene');
    });

    this.pauseNav = new GamepadMenuNavigator(this, pauseNavItems, {
      axis: 'vertical',
      initialIndex: 0,
      onBack: () => {
        if (this.isPaused) {
          sfx.init();
          sfx.blip();
          this.setPaused(false);
        }
      }
    });
    this.pauseNav.enabled = false;
    this.pauseNav.setVisible(false);
  }

  setPaused(paused) {
    if (this.isPaused === paused) return;
    this.isPaused = paused;
    this.resetJoystick();
    controls.left = false;
    controls.right = false;
    controls.up = false;
    controls.down = false;
    controls.jumpJustPressed = false;
    controls.actionJustPressed = false;
    controls.ultimateJustPressed = false;

    if (this.pauseModalElements) {
      this.pauseModalElements.forEach(el => el.setVisible(paused));
    }

    if (this.pauseNav) {
      this.pauseNav.enabled = paused;
      if (paused) {
        this.pauseNav.selectedIndex = 0;
        this.pauseNav.resetInputLatch();
        this.pauseNav.applyFocusVisuals(false);
      }
      this.pauseNav.setVisible(paused);
    }

    if (paused) {
      this.physics.world.pause();
      this.anims.pauseAll();
    } else {
      this.physics.world.resume();
      this.anims.resumeAll();
    }
  }

  togglePause() {
    if (this.isGameOver) return;
    this.setPaused(!this.isPaused);
  }

  resetJoystick() {
    this.joystickPointerId = null;
    if (this.joystickThumb && this.joystickBase) {
      this.joystickThumb.setPosition(this.joystickBase.x, this.joystickBase.y);
      this.joystickThumb.setAlpha(0.85);
    }
  }

  drawAnimatedWater(time) {
    if (!this.waterGraphics || !this.waterZones) return;
    this.waterGraphics.clear();
    this.waterZones.forEach(z => {
      this.waterGraphics.fillStyle(0x0077b6, 0.56);
      this.waterGraphics.fillRect(z.x, z.y, z.width, z.height);

      this.waterGraphics.fillStyle(0x72efdd, 0.9);
      for (let wx = z.x + 2; wx < z.x + z.width - 14; wx += 16) {
        const waveY = z.y + Math.sin(time * 0.005 + wx * 0.05) * 2;
        this.waterGraphics.fillRect(wx, waveY, 12, 3);
      }
    });
  }

  createHUD() {
    const cfg = this.levelConfig;
    this.hudContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(50);

    const panel = this.add.rectangle(242, 36,
