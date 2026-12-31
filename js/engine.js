// =========================================================
// CONFIGURATION GLOBALE & MOTEUR COMMUN DE TERRARIA
// =========================================================
const GAME_WIDTH = 854;
const GAME_HEIGHT = 480;
const RENDER_SCALE = 2; // 1 = normal (854x480), 2 = HD (1708x960)

function applyHDCamera(scene, baseZoom = 1) {
  if (!scene || !scene.cameras || !scene.cameras.main) return;
  const cam = scene.cameras.main;

  if (RENDER_SCALE <= 1) {
    if (baseZoom !== 1) cam.setZoom(baseZoom);
    return;
  }

  if (!cam.__hdPatched) {
    cam.__hdPatched = true;

    const origSetZoom = cam.setZoom.bind(cam);
    cam.setZoom = (z = 1) => origSetZoom(z * RENDER_SCALE);

    const getViewSize = () => ({
      w: cam.width / (cam.zoomX || 1),
      h: cam.height / (cam.zoomY || 1)
    });

    cam.clampX = function (x) {
      if (!this.useBounds) return x;
      const { w } = getViewSize();
      const b = this._bounds;
      if (b.width <= w) return b.x + (b.width - w) * 0.5;
      return Phaser.Math.Clamp(x, b.x, b.x + b.width - w);
    };

    cam.clampY = function (y) {
      if (!this.useBounds) return y;
      const { h } = getViewSize();
      const b = this._bounds;
      if (b.height <= h) return b.y + (b.height - h) * 0.5;
      return Phaser.Math.Clamp(y, b.y, b.y + b.height - h);
    };

    cam.centerOnX = function (x) {
      const { w } = getViewSize();
      this.scrollX = this.clampX(x - w * 0.5);
      return this;
    };

    cam.centerOnY = function (y) {
      const { h } = getViewSize();
      this.scrollY = this.clampY(y - h * 0.5);
      return this;
    };

    cam.centerOn = function (x, y) {
      this.centerOnX(x);
      this.centerOnY(y);
      return this;
    };

    cam.startFollow = function (target, roundPixels = false, lerpX = 1, lerpY = 1, offsetX = 0, offsetY = 0) {
      if (roundPixels) this.setRoundPixels(true);
      this._follow = null;
      this.setFollowOffset(offsetX, offsetY);
      this._hdFollow = target ? { target, lerpX, lerpY } : null;
      if (target) {
        const { w, h } = getViewSize();
        this.scrollX = this.clampX(target.x - this.followOffset.x - w * 0.5);
        this.scrollY = this.clampY(target.y - this.followOffset.y - h * 0.5);
      }
      return this;
    };

    const origStopFollow = cam.stopFollow.bind(cam);
    cam.stopFollow = function () {
      this._hdFollow = null;
      return origStopFollow();
    };

    const origPreRender = cam.preRender.bind(cam);
    cam.preRender = function () {
      if (this._hdFollow && this._hdFollow.target) {
        const f = this._hdFollow;
        const { w, h } = getViewSize();
        const tx = this.clampX(f.target.x - this.followOffset.x - w * 0.5);
        const ty = this.clampY(f.target.y - this.followOffset.y - h * 0.5);
        this.scrollX = Phaser.Math.Linear(this.scrollX, tx, f.lerpX);
        this.scrollY = Phaser.Math.Linear(this.scrollY, ty, f.lerpY);
      }
      const res = origPreRender();
      const { w, h } = getViewSize();
      this.worldView.setTo(this.scrollX, this.scrollY, w, h);
      return res;
    };
  }

  cam.setOrigin(0, 0);
  cam.setZoom(baseZoom);
}

const HERO_TARGET_H = 66;
const BRUTUS_TARGET_H = 92;
const SOLDIER_TARGET_H = 104;
const PORTRAIT_TARGET_H = 62;
const HUD_PORTRAIT_TARGET_H = 34;

const FLOOR_Y = 356;
const TEXT_RES = /iPhone|iPad|iPod/i.test(navigator.userAgent || '')
  ? 2
  : Math.min(Math.max(window.devicePixelRatio || 1, 2) * RENDER_SCALE, 4);


const UI_FONT = "'Nunito', 'Segoe UI', Roboto, sans-serif";
const TITLE_FONT = "'Cinzel', Georgia, serif";

// Passe à true pendant tes tests si tu veux débloquer tous les niveaux d'un coup
const DEV_UNLOCK_ALL = true;
const SAVE_STORAGE_KEY = 'terraria_rpg_unlocked_levels_v1';

const TERRARIA_LEVELS = {};

function registerLevel(levelConfig) {
  if (!levelConfig || !levelConfig.id) return;
  TERRARIA_LEVELS[levelConfig.id] = levelConfig;
}

function getLevelConfig(levelId) {
  return TERRARIA_LEVELS[levelId] || TERRARIA_LEVELS['level1'] || Object.values(TERRARIA_LEVELS)[0];
}

function loadUnlockedLevels() {
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    const savedIds = raw ? JSON.parse(raw) : ['level1'];
    Object.values(TERRARIA_LEVELS).forEach(lvl => {
      if (DEV_UNLOCK_ALL || lvl.order === 1 || savedIds.includes(lvl.id)) {
        lvl.unlocked = true;
      } else {
        lvl.unlocked = false;
      }
    });
  } catch (e) {
    Object.values(TERRARIA_LEVELS).forEach(lvl => {
      if (DEV_UNLOCK_ALL || lvl.order === 1) {
        lvl.unlocked = true;
      }
    });
  }
}

function unlockAndSaveLevel(levelId) {
  if (!levelId || !TERRARIA_LEVELS[levelId]) return;
  TERRARIA_LEVELS[levelId].unlocked = true;
  try {
    const unlockedIds = Object.values(TERRARIA_LEVELS)
      .filter(l => l.unlocked)
      .map(l => l.id);
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(unlockedIds));
  } catch (e) {}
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
  const isTitle = !!style.isTitle;
  const cleanStyle = { ...style };
  delete cleanStyle.isTitle;

  const fontWeight = (cleanStyle.fontStyle === 'bold' || isTitle) ? '800' : '700';

  return scene.add.text(x, y, text, {
    fontFamily: isTitle ? TITLE_FONT : UI_FONT,
    fontStyle: fontWeight,
    resolution: TEXT_RES,
    shadow: {
      offsetX: 0,
      offsetY: 2,
      color: '#05030a',
      blur: 3,
      fill: true
    },
    ...cleanStyle
  });
}

function createHDPanelTexture(scene, key, width, height, opts = {}) {
  if (scene.textures.exists(key)) return key;

  const scale = typeof RENDER_SCALE === 'number' ? RENDER_SCALE : 1;
  const w = Math.max(4, Math.round(width));
  const h = Math.max(4, Math.round(height));
  const c = document.createElement('canvas');
  c.width = w * scale;
  c.height = h * scale;
  const ctx = c.getContext('2d');
  ctx.scale(scale, scale);


  const r = Math.min(opts.radius ?? 10, w / 2 - 2, h / 2 - 2);
  const border = opts.borderColor || '#ffbe0b';
  const topBg = opts.topColor || '#1e143b';
  const botBg = opts.bottomColor || '#0d081d';
  const alpha = opts.alpha ?? 0.96;
  const borderWidth = opts.borderWidth ?? 2;
  const inset = borderWidth / 2 + 0.5;

  ctx.save();
  ctx.globalAlpha = alpha;

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, topBg);
  grad.addColorStop(1, botBg);

  ctx.beginPath();
  ctx.roundRect(inset, inset, w - inset * 2, h - inset * 2, r);
  ctx.fillStyle = grad;
  ctx.fill();

  if (opts.gloss !== false) {
    ctx.save();
    ctx.clip();
    const gloss = ctx.createLinearGradient(0, 0, 0, h * 0.48);
    gloss.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
    gloss.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gloss;
    ctx.fillRect(0, 0, w, h * 0.48);
    ctx.restore();
  }

    if (borderWidth > 0) {
    ctx.save();
    ctx.globalAlpha = opts.borderAlpha ?? alpha;
    ctx.lineWidth = borderWidth;
    ctx.strokeStyle = border;
    ctx.stroke();
    ctx.restore();
  }


  if (opts.innerGlow !== false && w > 16 && h > 16) {
    ctx.beginPath();
    ctx.roundRect(inset + 2, inset + 2, w - (inset + 2) * 2, h - (inset + 2) * 2, Math.max(2, r - 2));
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.stroke();
  }

  ctx.restore();
  scene.textures.addCanvas(key, c);
  return key;
}

function makeHDPanel(scene, x, y, width, height, opts = {}) {
  const w = Math.max(4, Math.round(width));
  const h = Math.max(4, Math.round(height));
  const key = opts.key || `hd_panel_${w}x${h}_${(opts.borderColor || 'ffbe0b').replace('#', '')}_${(opts.topColor || '1e143b').replace('#', '')}_${Math.round((opts.alpha ?? 0.96) * 100)}_${opts.radius ?? 10}`;
  createHDPanelTexture(scene, key, w, h, opts);
  return scene.add.image(x, y, key).setDisplaySize(w, h);
}

function makeHDButton(scene, x, y, width, height, label, opts = {}) {
  const topColor = opts.topColor || '#7b2cbf';
  const bottomColor = opts.bottomColor || '#4a1280';
  const borderColor = opts.borderColor || '#e9d5ff';
  const radius = opts.radius ?? 12;

  const bg = makeHDPanel(scene, x, y, width, height, {
    topColor,
    bottomColor,
    borderColor,
    borderWidth: opts.borderWidth ?? 2.2,
    radius,
    alpha: opts.alpha ?? 0.98
  }).setInteractive({ useHandCursor: true });

  bg.defaultTopColor = topColor;
  bg.defaultBottomColor = bottomColor;
  bg.defaultBorderColor = borderColor;
  bg.hdRadius = radius;

  const txt = makeSharpText(scene, x, y, label, {
    fontSize: opts.fontSize || '16px',
    fontStyle: 'bold',
    color: opts.textColor || '#ffffff'
  }).setOrigin(0.5);

  return { bg, txt };
}

const SPRITE_BODY_METRICS = {};

function registerSpriteBodyMetrics(scene, texKey, frameIndex = 0) {
  if (!scene || !scene.textures || !scene.textures.exists(texKey)) return null;
  const frame = scene.textures.get(texKey).get(frameIndex);
  if (!frame || !frame.source || !frame.source.image) return null;

  const fw = Math.max(1, Math.floor(frame.cutWidth));
  const fh = Math.max(1, Math.floor(frame.cutHeight));
  const c = document.createElement('canvas');
  c.width = fw;
  c.height = fh;
  const ctx = c.getContext('2d');
  ctx.drawImage(frame.source.image, frame.cutX, frame.cutY, fw, fh, 0, 0, fw, fh);

  const data = ctx.getImageData(0, 0, fw, fh).data;
  let minX = fw, maxX = -1, minY = fh, maxY = -1;
  for (let y = 0; y < fh; y++) {
    for (let x = 0; x < fw; x++) {
      if (data[(y * fw + x) * 4 + 3] > 25) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxY < minY || maxX < minX) return null;

  const metrics = {
    minX,
    maxX,
    minY,
    maxY,
    bodyW: maxX - minX + 1,
    bodyH: maxY - minY + 1
  };
  SPRITE_BODY_METRICS[texKey] = metrics;
  return metrics;
}

function sharpenCanvasAlphaSafe(canvas, amount = 0.42) {
  const w = canvas.width;
  const h = canvas.height;
  if (w < 3 || h < 3 || amount <= 0) return;

  const ctx = canvas.getContext('2d');
  let imgData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch (e) {
    return;
  }

  const src = imgData.data;
  const out = new Uint8ClampedArray(src);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      if (src[idx + 3] < 24) continue;

      let sumR = 0, sumG = 0, sumB = 0, wSum = 0;

      if (x > 0) {
        const n = idx - 4;
        const na = src[n + 3];
        if (na > 24) { sumR += src[n] * na; sumG += src[n + 1] * na; sumB += src[n + 2] * na; wSum += na; }
      }
      if (x + 1 < w) {
        const n = idx + 4;
        const na = src[n + 3];
        if (na > 24) { sumR += src[n] * na; sumG += src[n + 1] * na; sumB += src[n + 2] * na; wSum += na; }
      }
      if (y > 0) {
        const n = idx - w * 4;
        const na = src[n + 3];
        if (na > 24) { sumR += src[n] * na; sumG += src[n + 1] * na; sumB += src[n + 2] * na; wSum += na; }
      }
      if (y + 1 < h) {
        const n = idx + w * 4;
        const na = src[n + 3];
        if (na > 24) { sumR += src[n] * na; sumG += src[n + 1] * na; sumB += src[n + 2] * na; wSum += na; }
      }

      if (wSum > 0) {
        const avgR = sumR / wSum;
        const avgG = sumG / wSum;
        const avgB = sumB / wSum;
        out[idx]     = src[idx]     + (src[idx]     - avgR) * amount;
        out[idx + 1] = src[idx + 1] + (src[idx + 1] - avgG) * amount;
        out[idx + 2] = src[idx + 2] + (src[idx + 2] - avgB) * amount;
      }
    }
  }

  imgData.data.set(out);
  ctx.putImageData(imgData, 0, 0);
}

function refineDefHeroTexture(scene, texKey, targetBodyH = 132, sharpenAmount = 0.42) {
  if (!scene || !scene.textures || !scene.textures.exists(texKey)) return;
  const tex = scene.textures.get(texKey);
  const f0 = tex.get(0);
  const src = f0 && f0.source ? f0.source.image : null;
  if (!src || !f0.cutWidth || !f0.cutHeight) return;

  const m = registerSpriteBodyMetrics(scene, texKey, 0);
  const srcBodyH = (m && m.bodyH > 0) ? m.bodyH : f0.cutHeight;
  const srcFW = f0.cutWidth;
  const srcFH = f0.cutHeight;
  const cols = Math.max(1, Math.round(src.width / srcFW));

  const ratio = Math.min(1, targetBodyH / srcBodyH);
  const dstFW = Math.max(1, Math.round(srcFW * ratio));
  const dstFH = Math.max(1, Math.round(srcFH * ratio));

  const finalCanvas = document.createElement('canvas');
  finalCanvas.width = dstFW * cols;
  finalCanvas.height = dstFH;
  const finalCtx = finalCanvas.getContext('2d');
  finalCtx.imageSmoothingEnabled = false;

  for (let i = 0; i < cols; i++) {
    const frame = tex.get(i);
    if (!frame || !frame.source || !frame.source.image) continue;

    let cur = document.createElement('canvas');
    cur.width = frame.cutWidth;
    cur.height = frame.cutHeight;
    cur.getContext('2d').drawImage(
      frame.source.image,
      frame.cutX, frame.cutY, frame.cutWidth, frame.cutHeight,
      0, 0, frame.cutWidth, frame.cutHeight
    );

    let curW = frame.cutWidth;
    let curH = frame.cutHeight;
    while (curH * 0.5 > dstFH) {
      const nextW = Math.max(dstFW, Math.round(curW * 0.5));
      const nextH = Math.max(dstFH, Math.round(curH * 0.5));
      const nextCanvas = document.createElement('canvas');
      nextCanvas.width = nextW;
      nextCanvas.height = nextH;
      const nCtx = nextCanvas.getContext('2d');
      nCtx.imageSmoothingEnabled = true;
      nCtx.imageSmoothingQuality = 'high';
      nCtx.drawImage(cur, 0, 0, curW, curH, 0, 0, nextW, nextH);
      cur.width = 0;
      cur.height = 0;
      cur = nextCanvas;
      curW = nextW;
      curH = nextH;
    }

    const outFrame = document.createElement('canvas');
    outFrame.width = dstFW;
    outFrame.height = dstFH;
    const oCtx = outFrame.getContext('2d');
    oCtx.imageSmoothingEnabled = true;
    oCtx.imageSmoothingQuality = 'high';
    oCtx.drawImage(cur, 0, 0, curW, curH, 0, 0, dstFW, dstFH);
    cur.width = 0;
    cur.height = 0;

    if (sharpenAmount > 0) {
      sharpenCanvasAlphaSafe(outFrame, sharpenAmount);
    }

    finalCtx.drawImage(outFrame, i * dstFW, 0);
    outFrame.width = 0;
    outFrame.height = 0;
  }

  scene.textures.remove(texKey);
  scene.textures.addSpriteSheet(texKey, finalCanvas, {
    frameWidth: dstFW,
    frameHeight: dstFH,
    margin: 0,
    spacing: 0
  });
}

function fitSpriteHeight(sprite, targetHeight) {
  if (!sprite || sprite.height <= 0) return sprite;
  const texKey = sprite.texture ? sprite.texture.key : null;
  const m = texKey ? SPRITE_BODY_METRICS[texKey] : null;
  const refH = (m && m.bodyH > 0) ? m.bodyH : sprite.height;
  sprite.setScale(targetHeight / refH);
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

function drawCaveBackdrop(scene, cx, cy, overlayAlpha = 0.35) {
  scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x090714);
  const bgKey = (scene.textures.exists('menu_terraria_bg') && scene.textures.get('menu_terraria_bg').key !== '__MISSING')
    ? 'menu_terraria_bg'
    : 'fond_grotte';

  if (scene.textures.exists(bgKey)) {
    const bgImg = scene.add.image(cx, cy, bgKey);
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
// NETTOYAGE AUTOMATIQUE DES SPRITESHEETS (TOUS NIVEAUX)
// =========================================================
function cleanHorizontalStripCanvas(source, expectedCols, preserveHeight = true, options = {}) {
  const w = source.width;
  const h = source.height;
  if (!w || !h || expectedCols <= 1) return null;

  const tmpCanvas = document.createElement('canvas');
  tmpCanvas.width = w;
  tmpCanvas.height = h;
  const tmpCtx = tmpCanvas.getContext('2d');
  tmpCtx.drawImage(source, 0, 0);

  let imgData = null;
  try {
    imgData = tmpCtx.getImageData(0, 0, w, h);
  } catch (e) {
    return null;
  }

  const data = imgData.data;
  const totalPixels = w * h;
  const labels = new Int32Array(totalPixels);
  const queue = new Int32Array(totalPixels);
  const components = [];
  let currentLabel = 0;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (labels[idx] !== 0 || data[idx * 4 + 3] <= 20) continue;

      currentLabel++;
      let head = 0;
      let tail = 0;
      queue[tail++] = idx;
      labels[idx] = currentLabel;

      let minX = x, maxX = x, minY = y, maxY = y;
      let sumX = 0, count = 0;

      while (head < tail) {
        const curr = queue[head++];
        const cx = curr % w;
        const cy = (curr - cx) / w;

        if (cx < minX) minX = cx;
        if (cx > maxX) maxX = cx;
        if (cy < minY) minY = cy;
        if (cy > maxY) maxY = cy;
        sumX += cx;
        count++;

        for (let dy = -1; dy <= 1; dy++) {
          const ny = cy + dy;
          if (ny < 0 || ny >= h) continue;
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = cx + dx;
            if (nx < 0 || nx >= w) continue;
            const nIdx = ny * w + nx;
            if (labels[nIdx] === 0 && data[nIdx * 4 + 3] > 20) {
              labels[nIdx] = currentLabel;
              queue[tail++] = nIdx;
            }
          }
        }
      }

      components.push({
        label: currentLabel,
        minX, maxX, minY, maxY,
        centerX: sumX / count,
        count
      });
    }
  }

  if (components.length < expectedCols) return null;

  components.sort((a, b) => b.count - a.count);
  // Trie tout de suite les 6 corps de gauche à droite (frame 0 à 5)
  const mainSprites = components.slice(0, expectedCols).sort((a, b) => a.centerX - b.centerX);
  const extras = components.slice(expectedCols);

  const remap = new Int32Array(currentLabel + 1);
  mainSprites.forEach((sp, i) => { remap[sp.label] = i + 1; });

  for (let i = 0; i < extras.length; i++) {
    const ex = extras[i];
    let bestIdx = (typeof options.assignExtra === 'function')
      ? options.assignExtra(ex, mainSprites)
      : -1;

    if (bestIdx < 0 || bestIdx >= mainSprites.length) {
      bestIdx = 0;
      let bestDist = Infinity;
      for (let m = 0; m < mainSprites.length; m++) {
        const d = Math.abs(ex.centerX - mainSprites[m].centerX);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = m;
        }
      }
    }

    remap[ex.label] = bestIdx + 1;
    const target = mainSprites[bestIdx];
    if (ex.minX < target.minX) target.minX = ex.minX;
    if (ex.maxX > target.maxX) target.maxX = ex.maxX;
    if (ex.minY < target.minY) target.minY = ex.minY;
    if (ex.maxY > target.maxY) target.maxY = ex.maxY;
  }

  const ordered = mainSprites.map((sp, origIdx) => ({ ...sp, groupId: origIdx + 1 }));

  const rawSlotW = Math.floor(w / expectedCols);
  const pad = 20;
  // Prévoit assez de marge symétrique pour que la chaîne/dague ne morde jamais sur la frame voisine
  const maxHalfSpan = Math.max(
    rawSlotW / 2,
    ...ordered.map(s => Math.max(s.centerX - s.minX, s.maxX - s.centerX))
  );
  const cellW = Math.ceil(maxHalfSpan * 2) + pad * 2;
  const cellH = preserveHeight ? h : Math.max(...ordered.map(s => s.maxY - s.minY + 1)) + pad * 2;

  const cleanCanvas = document.createElement('canvas');
  cleanCanvas.width = cellW * expectedCols;
  cleanCanvas.height = cellH;
  const cleanCtx = cleanCanvas.getContext('2d');
  const outImgData = cleanCtx.createImageData(cleanCanvas.width, cleanCanvas.height);
  const outData = outImgData.data;

  for (let i = 0; i < expectedCols; i++) {
    const sp = ordered[i];
    const cellX = i * cellW;
    const anchorOffsetX = sp.centerX - sp.minX;
    const destX = Math.round(cellX + cellW / 2 - anchorOffsetX);
    const destYOffset = preserveHeight ? 0 : Math.round(pad + (cellH - pad * 2 - (sp.maxY - sp.minY + 1)) / 2) - sp.minY;

    for (let sy = sp.minY; sy <= sp.maxY; sy++) {
      const dy = preserveHeight ? sy : sy + destYOffset;
      if (dy < 0 || dy >= cellH) continue;
      for (let sx = sp.minX; sx <= sp.maxX; sx++) {
        const srcIdx = sy * w + sx;
        if (remap[labels[srcIdx]] !== sp.groupId) continue;

        const dx = destX + (sx - sp.minX);
        if (dx < cellX || dx >= cellX + cellW) continue;

        const s4 = srcIdx * 4;
        const d4 = (dy * cleanCanvas.width + dx) * 4;
        outData[d4] = data[s4];
        outData[d4 + 1] = data[s4 + 1];
        outData[d4 + 2] = data[s4 + 2];
        outData[d4 + 3] = data[s4 + 3];
      }
    }
  }

  cleanCtx.putImageData(outImgData, 0, 0);
  return { canvas: cleanCanvas, frameWidth: cellW, frameHeight: cellH };
}

(function installGlobalSpritesheetCleaner() {
  if (window.__spritesheetCleanerInstalled || typeof Phaser === 'undefined') return;
  window.__spritesheetCleanerInstalled = true;

  Phaser.Loader.LoaderPlugin.prototype.spritesheet = function (key, url, frameConfig, xhrSettings) {
    if (this.scene && this.scene.textures && this.scene.textures.exists(key)) {
      return this;
    }

    const rawKey = `__raw_sheet_${key}`;
    this.image(rawKey, url, xhrSettings);

    this.once(`filecomplete-image-${rawKey}`, () => {
      if (!this.scene || !this.scene.textures || this.scene.textures.exists(key)) return;
      const srcTex = this.scene.textures.get(rawKey);
      if (!srcTex || srcTex.key === '__MISSING') return;
      const img = srcTex.getSourceImage();
      if (!img || !img.width || !img.height) return;

      const frameW = frameConfig && frameConfig.frameWidth ? frameConfig.frameWidth : img.width;
      const frameH = frameConfig && frameConfig.frameHeight ? frameConfig.frameHeight : img.height;
      const cols = Math.max(1, Math.round(img.width / frameW));
      const rows = Math.max(1, Math.round(img.height / frameH));

            if (rows === 1 && cols > 1) {
        const cleaned = cleanHorizontalStripCanvas(img, cols, true);
        if (cleaned) {
          this.scene.textures.addSpriteSheet(key, cleaned.canvas, {
            frameWidth: cleaned.frameWidth,
            frameHeight: cleaned.frameHeight
          });
          if (this.scene.textures.exists(rawKey)) {
            this.scene.textures.remove(rawKey);
          }
          return;
        }
      }

      this.scene.textures.addSpriteSheet(key, img, frameConfig);
    });

    return this;
  };
})();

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
    confirm: false,
    back: false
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

  // Croix (0) pour valider dans les menus ; Rond (1) pour retour
  state.confirm = isBtn(0);
  state.back = isBtn(1);
  return state;
}

// =========================================================
// GESTIONNAIRE DE FOCUS & SURBRILLANCE PULSANTE HD POUR MENUS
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
    this.pulseTimer = 0;

    this.items.forEach((item, idx) => {
      if (!item || !item.rect) return;
      const baseW = item.rect.displayWidth || item.rect.width;
      const baseH = item.rect.displayHeight || item.rect.height;
      const glowW = baseW + 10;
      const glowH = baseH + 10;
      const ringRadius = (item.rect.hdRadius ?? 10) + 3;

      item.focusRing = makeHDPanel(scene, item.rect.x, item.rect.y, glowW, glowH, {
        topColor: '#72efdd',
        bottomColor: '#ffe66d',
        borderColor: '#72efdd',
        borderWidth: 2.5,
        radius: ringRadius,
        alpha: 0.25,
        gloss: false,
        innerGlow: false
      })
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

    this.applyFocusVisuals();
  }

  setVisible(visible) {
    this.items.forEach((item, idx) => {
      if (item && item.focusRing) {
        item.focusRing.setVisible(visible && idx === this.selectedIndex);
      }
    });
  }

  resetInputLatch() {
    this.confirmReleasedOnce = false;
    this.backReleasedOnce = false;
    this.prevPrev = true;
    this.prevNext = true;
    this.prevConfirm = true;
    this.prevBack = true;
  }

  select(index, playSound = true) {
    if (!this.items.length) return;
    const len = this.items.length;
    this.selectedIndex = ((index % len) + len) % len;
    if (playSound) {
      sfx.init();
      sfx.blip();
    }
    this.applyFocusVisuals();
  }

  applyFocusVisuals() {
    this.items.forEach((item, idx) => {
      if (!item || !item.rect) return;
      const isSelected = idx === this.selectedIndex;

      if (isSelected) {
        if (item.focusRing) {
          item.focusRing.setVisible(item.rect.visible);
          item.focusRing.setAlpha(0.95);
        }
      } else {
        if (item.focusRing) item.focusRing.setVisible(false);
      }
    });
  }

  update(kbState = {}) {
    if (!this.enabled || !this.items.length || !this.scene || !this.scene.sys || !this.scene.sys.isActive()) return;

    this.pulseTimer += 0.08;
    const currentItem = this.items[this.selectedIndex];
    if (currentItem && currentItem.focusRing && currentItem.focusRing.visible) {
      const wave = 0.65 + Math.sin(this.pulseTimer) * 0.30;
      currentItem.focusRing.setAlpha(wave);
    }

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
      if (currentItem && typeof currentItem.onActivate === 'function') {
        if (!currentItem.keepOpen) {
          this.enabled = false;
        }
        this.prevConfirm = true;
        this.confirmReleasedOnce = false;
        currentItem.onActivate();
        return;
      }
    } else if (backHeld && !this.prevBack && this.backReleasedOnce && typeof this.onBack === 'function') {
      this.enabled = false;
      this.prevBack = true;
      this.backReleasedOnce = false;
      this.onBack();
      return;
    }

    this.prevPrev = prevHeld;
    this.prevNext = nextHeld;
    this.prevConfirm = confirmHeld;
    this.prevBack = backHeld;
  }

  destroy() {
    this.enabled = false;
    this.items.forEach(item => {
      if (item && item.focusRing && item.focusRing.scene) {
        item.focusRing.destroy();
      }
    });
    this.items = [];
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

// =========================================================
// MOTEUR AUDIO ORCHESTRAL & AMBIANT (SYNTHÈSE POLYPHONIQUE + REVERB)
// =========================================================
class RetroSFX {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicBus = null;
    this.reverbNode = null;
    this.reverbSend = null;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.currentTrack = null;
    this.bgmPaused = false;
    this.bgmMuted = localStorage.getItem('terraria_bgm_muted') === 'true';
    this.bgmVolume = parseFloat(localStorage.getItem('terraria_bgm_vol'));
    if (isNaN(this.bgmVolume)) this.bgmVolume = 0.5;
  }

  init() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();

        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-18, this.ctx.currentTime);
        compressor.knee.setValueAtTime(16, this.ctx.currentTime);
        compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
        compressor.attack.setValueAtTime(0.01, this.ctx.currentTime);
        compressor.release.setValueAtTime(0.22, this.ctx.currentTime);
        compressor.connect(this.ctx.destination);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.92, this.ctx.currentTime);
        this.masterGain.connect(compressor);

        this.musicBus = this.ctx.createGain();
        this.musicBus.gain.setValueAtTime(this.bgmMuted ? 0 : this.bgmVolume, this.ctx.currentTime);
        this.musicBus.connect(this.masterGain);

        this.reverbNode = this.createImpulseReverb(2.3, 2.8);
        this.reverbSend = this.ctx.createGain();
        this.reverbSend.gain.setValueAtTime(0.36, this.ctx.currentTime);
        this.reverbSend.connect(this.reverbNode);
        this.reverbNode.connect(this.musicBus);
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    } catch (e) {}
  }

  createImpulseReverb(duration = 2.2, decay = 2.6) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.55;
      }
    }
    const convolver = this.ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  connectMusicSource(node, wetAmount = 0.45) {
    if (!this.musicBus) return;
    node.connect(this.musicBus);
    if (this.reverbSend && wetAmount > 0) {
      const wet = this.ctx.createGain();
      wet.gain.setValueAtTime(wetAmount, this.ctx.currentTime);
      node.connect(wet);
      wet.connect(this.reverbSend);
    }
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
      gain.connect(this.masterGain || this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {}
  }

  playStringPad(freqs, duration, vol = 0.032) {
    if (!this.ctx || !freqs || !freqs.length || this.bgmMuted || this.bgmPaused) return;
    try {
      const now = this.ctx.currentTime;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, now);
      filter.frequency.linearRampToValueAtTime(1350, now + duration * 0.45);
      filter.frequency.linearRampToValueAtTime(760, now + duration);
      filter.Q.setValueAtTime(0.9, now);

      const env = this.ctx.createGain();
      const attack = Math.min(0.45, duration * 0.28);
      const release = Math.min(0.65, duration * 0.35);
      env.gain.setValueAtTime(0.0005, now);
      env.gain.linearRampToValueAtTime(vol, now + attack);
      env.gain.setValueAtTime(vol * 0.92, Math.max(now + attack, now + duration - release));
      env.gain.exponentialRampToValueAtTime(0.0004, now + duration + 0.15);

      filter.connect(env);
      this.connectMusicSource(env, 0.72);

      const detunes = [-7, 0, 7];
      freqs.forEach((f) => {
        if (!f) return;
        detunes.forEach((dt, idx) => {
          const osc = this.ctx.createOscillator();
          osc.type = idx === 1 ? 'triangle' : 'sawtooth';
          osc.frequency.setValueAtTime(f, now);
          osc.detune.setValueAtTime(dt, now);
          osc.connect(filter);
          osc.start(now);
          osc.stop(now + duration + 0.18);
        });
      });
    } catch (e) {}
  }

  playHarpPluck(freq, duration = 0.85, vol = 0.042) {
    if (!this.ctx || !freq || this.bgmMuted || this.bgmPaused) return;
    try {
      const now = this.ctx.currentTime;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.28, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.01, now + duration * 0.45);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2600, now);
      filter.frequency.exponentialRampToValueAtTime(750, now + duration);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0005, now);
      env.gain.linearRampToValueAtTime(vol, now + 0.014);
      env.gain.exponentialRampToValueAtTime(0.0004, now + duration);

      osc1.connect(filter);
      osc2.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(env);
      this.connectMusicSource(env, 0.65);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    } catch (e) {}
  }

  playSoloLead(freq, duration = 0.55, vol = 0.046, timbre = 'flute') {
    if (!this.ctx || !freq || this.bgmMuted || this.bgmPaused) return;
    try {
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const subOsc = this.ctx.createOscillator();
      osc.type = timbre === 'brass' ? 'sawtooth' : 'triangle';
      subOsc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      subOsc.frequency.setValueAtTime(timbre === 'brass' ? freq * 0.5 : freq * 2, now);

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(5.2, now);
      lfoGain.gain.setValueAtTime(0, now);
      lfoGain.gain.linearRampToValueAtTime(timbre === 'brass' ? 3.5 : 5.0, now + Math.min(0.22, duration * 0.5));
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(timbre === 'brass' ? 1650 : 1950, now);
      filter.frequency.exponentialRampToValueAtTime(timbre === 'brass' ? 980 : 1200, now + duration);

      const subGain = this.ctx.createGain();
      subGain.gain.setValueAtTime(timbre === 'brass' ? 0.35 : 0.16, now);

      const env = this.ctx.createGain();
      const att = timbre === 'brass' ? 0.035 : 0.055;
      env.gain.setValueAtTime(0.0005, now);
      env.gain.linearRampToValueAtTime(vol, now + att);
      env.gain.setValueAtTime(vol * 0.88, Math.max(now + att, now + duration * 0.72));
      env.gain.exponentialRampToValueAtTime(0.0004, now + duration + 0.08);

      osc.connect(filter);
      subOsc.connect(subGain);
      subGain.connect(filter);
      filter.connect(env);
      this.connectMusicSource(env, 0.58);

      lfo.start(now);
      osc.start(now);
      subOsc.start(now);
      lfo.stop(now + duration + 0.1);
      osc.stop(now + duration + 0.1);
      subOsc.stop(now + duration + 0.1);
    } catch (e) {}
  }

  playOrchestralBass(freq, duration = 0.65, vol = 0.058) {
    if (!this.ctx || !freq || this.bgmMuted || this.bgmPaused) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const bodyOsc = this.ctx.createOscillator();
      osc.type = 'sine';
      bodyOsc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      bodyOsc.frequency.setValueAtTime(freq, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, now);

      const bodyGain = this.ctx.createGain();
      bodyGain.gain.setValueAtTime(0.32, now);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0005, now);
      env.gain.linearRampToValueAtTime(vol, now + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0005, now + duration);

      osc.connect(env);
      bodyOsc.connect(bodyGain);
      bodyGain.connect(filter);
      filter.connect(env);
      this.connectMusicSource(env, 0.18);

      osc.start(now);
      bodyOsc.start(now);
      osc.stop(now + duration + 0.04);
      bodyOsc.stop(now + duration + 0.04);
    } catch (e) {}
  }

  playTimpani(freq = 92, vol = 0.045) {
    if (!this.ctx || this.bgmMuted || this.bgmPaused) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 1.35, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.78, now + 0.42);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(vol, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0005, now + 0.45);

      osc.connect(env);
      this.connectMusicSource(env, 0.45);
      osc.start(now);
      osc.stop(now + 0.48);
    } catch (e) {}
  }

  startBGM(trackId) {
    const LEVEL_MUSIC_FILES = {
      level1: './images/jeu/lagrotte.mp3',
      level2: './images/jeu/level2/volcoccinelle.mp3',
      level3: './images/jeu/level3/entrainementlvl3.mp3',
      level4: './images/jeu/level4/volgriffon.mp3',
      level4_boss: './images/jeu/level4/nyxaracombat.mp3',
      nyxaracombat: './images/jeu/level4/nyxaracombat.mp3',
      level5: './images/jeu/level5/corridor.mp3'
    };

    const src = LEVEL_MUSIC_FILES[trackId];
    if (!src) {
      this.stopBGM();
      return;
    }

    // Si la même piste est déjà active, on s'assure juste qu'elle reprend proprement
    if (this.currentTrack === trackId && this.bgmAudio) {
      this.bgmPaused = false;
      this.bgmAudio.muted = this.bgmMuted;
      this.bgmAudio.volume = this.bgmMuted ? 0 : this.bgmVolume;
      if (this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {});
      }
      return;
    }

    // Coupe proprement toute musique précédente
    this.stopBGM();

    this.currentTrack = trackId;
    this.bgmPaused = false;

    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = this.bgmMuted ? 0 : this.bgmVolume;
    audio.muted = this.bgmMuted;
    this.bgmAudio = audio;

    audio.play().catch(() => {
      const resumeOnGesture = () => {
        if (this.bgmAudio === audio && !this.bgmPaused && audio.paused) {
          audio.play().catch(() => {});
        }
        window.removeEventListener('pointerdown', resumeOnGesture);
        window.removeEventListener('keydown', resumeOnGesture);
      };
      window.addEventListener('pointerdown', resumeOnGesture, { once: true });
      window.addEventListener('keydown', resumeOnGesture, { once: true });
    });
  }

  setBGMPaused(paused) {
    this.bgmPaused = !!paused;
    if (!this.bgmAudio) return;
    if (this.bgmPaused) {
      this.bgmAudio.pause();
    } else if (!this.bgmMuted) {
      this.bgmAudio.play().catch(() => {});
    }
  }

  toggleBGMMute() {
    this.bgmMuted = !this.bgmMuted;

        if (this.bgmAudio) {
      this.bgmAudio.muted = this.bgmMuted;
      this.bgmAudio.volume = this.bgmMuted ? 0 : this.bgmVolume;
      if (!this.bgmMuted && !this.bgmPaused && this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {});
      }
    }


    if (this.musicBus && this.ctx) {
      this.musicBus.gain.setValueAtTime(
        this.bgmMuted ? 0 : this.bgmVolume,
        this.ctx.currentTime
      );
    }

    try { localStorage.setItem('terraria_bgm_muted', this.bgmMuted); } catch (e) {}
    return this.bgmMuted;
  }

  cycleBGMVolume() {
    const levels = [0.25, 0.5, 0.75, 1.0];
    const currentIndex = levels.findIndex(v => Math.abs(v - this.bgmVolume) < 0.05);
    this.bgmVolume = levels[(currentIndex + 1) % levels.length];

    if (this.bgmAudio && !this.bgmMuted) {
      this.bgmAudio.volume = this.bgmVolume;
    }

    if (this.musicBus && this.ctx && !this.bgmMuted) {
      this.musicBus.gain.setValueAtTime(
        this.bgmVolume,
        this.ctx.currentTime
      );
    }

    try { localStorage.setItem('terraria_bgm_vol', this.bgmVolume); } catch (e) {}
    return this.bgmVolume;
  }

  stopBGM() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.bgmAudio) {
      try {
        this.bgmAudio.pause();
        this.bgmAudio.currentTime = 0;
      } catch (e) {}
      this.bgmAudio = null;
    }
    this.currentTrack = null;
    this.bgmPaused = false;
  }

  jump() { this.playTone(190, 440, 0.14, 'sine', 0.06); }
  swim() { this.playTone(140, 260, 0.12, 'sine', 0.08); }
  splash() { this.playTone(220, 75, 0.25, 'triangle', 0.12); }
  climb() { this.playTone(280, 360, 0.07, 'triangle', 0.05); }
    switchOn() {
    this.playTone(390, 520, 0.11, 'triangle', 0.08);
    setTimeout(() => this.playTone(580, 780, 0.18, 'triangle', 0.08), 100);
  }
  heart() {
    if (!this.ctx) this.init();
    if (!this.ctx || this.ctx.state === 'closed') return;
    try {
      if (this.ctx.state === 'suspended') {
        const res = this.ctx.resume();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }

      const out = this.masterGain || this.ctx.destination;
      const now = this.ctx.currentTime;
      // Arpège ascendant type bonus / cœur (Mi5 -> Sol#5 -> Si5 -> Mi6)
      const notes = [659.25, 830.61, 987.77, 1318.51];

      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const t0 = now + idx * 0.065;
        const dur = idx === notes.length - 1 ? 0.34 : 0.19;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0);

        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(0.11, t0 + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        osc.connect(gain);
        gain.connect(out);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      });

      // Scintillement harmonique synchronisé avec la note finale
      const shimmer = this.ctx.createOscillator();
      const sGain = this.ctx.createGain();
      const ts = now + 0.195;
      shimmer.type = 'triangle';
      shimmer.frequency.setValueAtTime(2637.02, ts);
      sGain.gain.setValueAtTime(0.0001, ts);
      sGain.gain.linearRampToValueAtTime(0.04, ts + 0.02);
      sGain.gain.exponentialRampToValueAtTime(0.0001, ts + 0.28);
      shimmer.connect(sGain);
      sGain.connect(out);
      shimmer.start(ts);
      shimmer.stop(ts + 0.30);
    } catch (e) {}
  }
  throwShoe() { this.playTone(520, 240, 0.15, 'triangle', 0.07); }
  flash() { this.playTone(880, 1450, 0.22, 'sine', 0.09); }
  roar() { this.playTone(110, 48, 0.45, 'sawtooth', 0.12); }
  hurt() {
    this.playTone(320, 140, 0.16, 'sawtooth', 0.09);
    setTimeout(() => this.playTone(210, 90, 0.22, 'sawtooth', 0.09), 110);
  }
  gameOver() {
    this.stopBGM();
    setTimeout(() => this.playTone(330, 290, 0.18, 'triangle', 0.09), 0);
    setTimeout(() => this.playTone(277, 240, 0.18, 'triangle', 0.09), 180);
    setTimeout(() => this.playTone(220, 110, 0.45, 'triangle', 0.10), 360);
  }
  blip() { this.playTone(620, 680, 0.05, 'sine', 0.05); }
  locked() { this.playTone(150, 110, 0.14, 'triangle', 0.06); }
  victory() {
    this.stopBGM();
    setTimeout(() => this.playHarpPluck(440, 0.6, 0.07), 0);
    setTimeout(() => this.playHarpPluck(554.37, 0.6, 0.07), 120);
    setTimeout(() => this.playHarpPluck(659.25, 0.6, 0.07), 240);
    setTimeout(() => this.playStringPad([440, 554.37, 659.25, 880], 1.4, 0.045), 360);
  }
}
const sfx = new RetroSFX();

function syncAllMusicState(levelConfig = null) {
  if (typeof syncLevel4MusicState === 'function') {
    syncLevel4MusicState();
  }
  if (typeof window.setL5MusicState === 'function') {
    window.setL5MusicState(sfx.bgmMuted, sfx.bgmVolume);
  }
  if (typeof window.setL6MusicState === 'function') {
    window.setL6MusicState(sfx.bgmMuted, sfx.bgmVolume);
  }
  if (levelConfig && typeof levelConfig.onMusicChange === 'function') {
    levelConfig.onMusicChange(sfx.bgmMuted, sfx.bgmVolume);
  }
}


// =========================================================
// SCÈNE 1 : PRÉCHARGEMENT & TEXTURES COMMUNES
// =========================================================

// =========================================================
// CHARGEMENT À LA DEMANDE PAR NIVEAU (LAZY LOADING)
// =========================================================
const LOADED_LEVEL_ASSETS = new Set();
const CORE_TEXTURE_KEYS = new Set();
const CORE_TEXTURE_SOURCES = new Set();
const CORE_ANIM_KEYS = new Set();
const PROTECTED_TEXTURE_PREFIXES = [
  '__',
  'hd_panel_',
  'dlg_panel_',
  'dlg_pbg_',
  'cutscene_dlg_',
  'cutscene_pbg_',
  'controls_hint_'
];
let ACTIVE_LOADED_LEVEL_ID = null;
let CORE_ASSETS_CAPTURED = false;

function captureCoreAssets(scene) {
  if (CORE_ASSETS_CAPTURED || !scene) return;
  CORE_ASSETS_CAPTURED = true;

  if (scene.textures) {
    scene.textures.getTextureKeys().forEach((key) => {
      CORE_TEXTURE_KEYS.add(key);
      const tex = scene.textures.get(key);
      if (tex && Array.isArray(tex.source)) {
        tex.source.forEach((src) => {
          if (src && src.image) CORE_TEXTURE_SOURCES.add(src.image);
        });
      }
    });
  }

  if (scene.anims && scene.anims.anims && scene.anims.anims.entries) {
    Object.keys(scene.anims.anims.entries).forEach((animKey) => {
      CORE_ANIM_KEYS.add(animKey);
    });
  }
}

function unloadPreviousLevelAssets(scene, nextLevelId) {
  if (!scene || !CORE_ASSETS_CAPTURED) return;

  let removedAnims = 0;
  if (scene.anims && scene.anims.anims && scene.anims.anims.entries) {
    Object.keys(scene.anims.anims.entries).forEach((animKey) => {
      if (!CORE_ANIM_KEYS.has(animKey)) {
        scene.anims.remove(animKey);
        removedAnims++;
      }
    });
  }

  let removedTextures = 0;
  if (scene.textures) {
    const keys = scene.textures.getTextureKeys().slice();
    keys.forEach((key) => {
      if (CORE_TEXTURE_KEYS.has(key)) return;
      if (PROTECTED_TEXTURE_PREFIXES.some((prefix) => key.startsWith(prefix))) return;

      const canvasesToClear = [];
      const tex = scene.textures.get(key);
      if (tex && Array.isArray(tex.source)) {
        tex.source.forEach((src) => {
          if (
            src &&
            src.image instanceof HTMLCanvasElement &&
            !CORE_TEXTURE_SOURCES.has(src.image)
          ) {
            canvasesToClear.push(src.image);
          }
        });
      }

      scene.textures.remove(key);
      // Force la libération mémoire des canvas temporaires sur Safari iOS
      canvasesToClear.forEach((c) => {
        c.width = 0;
        c.height = 0;
      });
      removedTextures++;
    });
  }

  LOADED_LEVEL_ASSETS.clear();
  if (removedTextures > 0 || removedAnims > 0) {
    console.info(`[Mémoire] ${removedTextures} textures et ${removedAnims} animations libérées avant ${nextLevelId}.`);
  }
}

function buildOctaviusPortrait(scene) {
  if (!scene || !scene.textures || scene.textures.exists('octavius_portrait')) return;
  if (!scene.textures.exists('octavius_portrait_raw')) return;
  const octTex = scene.textures.get('octavius_portrait_raw');
  const octSrc = octTex ? octTex.getSourceImage() : null;
  if (octSrc && octSrc.width > 0 && octSrc.height > 0 && octTex.key !== '__MISSING') {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const cropSize = Math.floor(octSrc.width * 0.56);
    const sx = Math.floor((octSrc.width - cropSize) * 0.54);
    const sy = Math.floor(octSrc.height * 0.14);
    ctx.drawImage(octSrc, sx, sy, cropSize, cropSize, 0, 0, 128, 128);
    scene.textures.addCanvas('octavius_portrait', c);
  }
  scene.textures.remove('octavius_portrait_raw');
}

function ensureLevelAssetsLoaded(scene, levelId) {
  if (!scene || !scene.load || !levelId) return;

  if (ACTIVE_LOADED_LEVEL_ID && ACTIVE_LOADED_LEVEL_ID !== levelId) {
    unloadPreviousLevelAssets(scene, levelId);
    ACTIVE_LOADED_LEVEL_ID = null;
  }

  if (ACTIVE_LOADED_LEVEL_ID === levelId && LOADED_LEVEL_ASSETS.has(levelId)) {
    return;
  }
  ACTIVE_LOADED_LEVEL_ID = levelId;

  const lvl = getLevelConfig(levelId);
  const beforeCount = scene.load.list ? scene.load.list.size : 0;

  if (levelId === 'level2') {
    if (!scene.textures.exists('terraria_bg')) {
      scene.load.image('terraria_bg', './images/jeu/level2/fond_niveau2.jpg');
    }
    if (!scene.textures.exists('timio_coccinelle_raw')) {
      scene.load.image('timio_coccinelle_raw', './images/jeu/level2/timio_coccinelle_sheet.png');
    }
    if (!scene.textures.exists('wild_ladybugs_sheet')) {
      scene.load.image('wild_ladybugs_sheet', './images/jeu/level2/wild_ladybugs_sheet.png');
    }
    if (!scene.textures.exists('octavius_portrait') && !scene.textures.exists('octavius_portrait_raw')) {
      scene.load.image('octavius_portrait_raw', './images/jeu/level2/octavius_portrait.jpg');
    }
  } else if (levelId === 'level3') {
    if (!scene.textures.exists('cine_grand_maitre')) {
      scene.load.image('cine_grand_maitre', './images/jeu/level3/cinematique_grand_maitre.jpeg');
    }
    if (!scene.textures.exists('cine_armes')) {
      scene.load.image('cine_armes', './images/jeu/level3/cinematique_armes.jpeg');
    }
    if (!scene.textures.exists('arene_bg')) {
      scene.load.image('arene_bg', './images/jeu/level3/arene_entrainement.jpeg');
    }
  } else if (levelId === 'level4') {
    if (typeof loadLevel4Assets === 'function') {
      loadLevel4Assets(scene);
    }
  } else if (levelId === 'level5') {
    if (typeof loadLevel5Assets === 'function') {
      loadLevel5Assets(scene);
    }
  } else if (levelId === 'level6') {
    if (typeof loadLevel6Assets === 'function') {
      loadLevel6Assets(scene);
    }
  }


  if (lvl && typeof lvl.preload === 'function') {
    lvl.preload(scene);
  }

  const afterCount = scene.load.list ? scene.load.list.size : 0;
  LOADED_LEVEL_ASSETS.add(levelId);

  if (afterCount <= beforeCount) return;

  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  applyHDCamera(scene);
  const loadBg = scene.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x06040f, 1).setDepth(999);
  const loadTitle = makeSharpText(scene, cx, cy - 26, `Chargement de ${lvl ? lvl.menuLabel : levelId}...`, {
    fontSize: '18px',
    fontStyle: 'bold',
    color: '#c4b0ff'
  }).setOrigin(0.5).setDepth(1000);
  const barW = 360;
  const barH = 14;
  const barBg = scene.add.rectangle(cx, cy + 16, barW, barH, 0x1e143b, 1)
    .setStrokeStyle(2, 0x9d4edd).setDepth(1000);
  const barFill = scene.add.rectangle(cx - barW / 2 + 2, cy + 16, 4, barH - 4, 0x72efdd, 1)
    .setOrigin(0, 0.5).setDepth(1001);
  const loadPct = makeSharpText(scene, cx, cy + 44, '0%', {
    fontSize: '13px',
    fontStyle: 'bold',
    color: '#72efdd'
  }).setOrigin(0.5).setDepth(1000);

  const onProgress = (value) => {
    const p = Phaser.Math.Clamp(value || 0, 0, 1);
    barFill.width = Math.max(4, (barW - 4) * p);
    loadPct.setText(`${Math.round(p * 100)}%`);
  };

  scene.load.on('progress', onProgress);
  scene.events.once('shutdown', () => scene.load.off('progress', onProgress));
  scene.load.once('complete', () => {
    scene.load.off('progress', onProgress);
    if (levelId === 'level2') {
      buildOctaviusPortrait(scene);
      ['timio_coccinelle_raw', 'wild_ladybugs_sheet'].forEach((k) => {
        if (scene.textures.exists(k)) scene.textures.get(k).setFilter(Phaser.Textures.FilterMode.NEAREST);
      });
    } else if (levelId === 'level3') {
      ['cine_grand_maitre', 'cine_armes', 'arene_bg'].forEach((k) => {
        if (scene.textures.exists(k)) scene.textures.get(k).setFilter(Phaser.Textures.FilterMode.NEAREST);
      });
    }
    [loadBg, loadTitle, barBg, barFill, loadPct].forEach((el) => {
      if (el && el.destroy) el.destroy();
    });
  });
}

class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  preload() {
    applyHDCamera(this);
    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;
    makeSharpText(this, cx, cy - 24, 'Chargement des Chroniques de Terraria...', {
      fontSize: '18px', fontStyle: 'bold', color: '#c4b0ff'
    }).setOrigin(0.5);

    this.load.on('loaderror', (file) => {
      console.warn('Image introuvable ou en erreur :', file.key, file.src);
    });

    this.load.image('title_bg', './images/icones/Icon.jepg');
    this.load.image('fond_grotte', './images/jeu/fondgrotte.jpg');
    this.load.image('grotte_tiles', './images/jeu/grotte_sheet.png');

    this.load.image('timio_raw', './images/jeu/timio_sheet.png');
    this.load.image('galathea_raw', './images/jeu/galathea_sheet.png');
    this.load.image('celes_raw', './images/jeu/celes_sheet.png');
    this.load.image('brutus_raw', './images/jeu/brutus_sheet.png');
    this.load.image('portraits_raw', './images/jeu/dialogue_sheet.png');

    this.load.image('grand_maitre', './images/jeu/persodef/grand_maitre.jpeg');
    this.load.image('griffin_portrait', './images/jeu/persodef/Griffin.jpeg');
    this.load.image('iseult_portrait', './images/jeu/persodef/Iseult.jpeg');
    this.load.image('catalina_portrait', './images/jeu/persodef/Catalina.jpeg');
    this.load.image('timio_def_raw', './images/jeu/persodef/timiov2.png');
    this.load.image('celes_def_raw', './images/jeu/persodef/celesv2.png');
    this.load.image('galathea_def_raw', './images/jeu/persodef/galatheav2.png');
    this.load.image('soldats_raw', './images/jeu/persodef/soldats.png');

       // Conservé ici car il sert de fond au menu principal et à l'écran d'intro
    this.load.image('menu_terraria_bg', './images/jeu/level2/fond2.jpeg');
  }

  create() {
    if (Phaser.Input && Phaser.Input.Gamepad && Phaser.Input.Gamepad.GamepadPlugin) {
      Phaser.Input.Gamepad.GamepadPlugin.prototype.stopListeners = function () {};
      Phaser.Input.Gamepad.GamepadPlugin.prototype.startListeners = function () {};
    }

    this.sliceSheetInFour('timio_raw', 'timio');
    this.sliceSheetInFour('galathea_raw', 'galathea');
    this.sliceSheetInFour('celes_raw', 'celes');
    this.sliceSheetInFour('brutus_raw', 'brutus');
    this.sliceSheetInFour('portraits_raw', 'portraits');

       this.sliceGridRow('timio_def_raw', 'timio_def', 0, 1, 6, 0);
    this.sliceGridRow('celes_def_raw', 'celes_def', 0, 1, 6, 0, {
      assignExtra: (ex) => (ex.maxY < 96 && ex.minX >= 415 && ex.maxX <= 485 ? 3 : -1)
    });
    this.sliceGridRow('galathea_def_raw', 'galathea_def', 0, 1, 6, 0, {
      cutCols: [544]
    });

  ['timio_def', 'celes_def', 'galathea_def'].forEach((k) => {
    // refineDefHeroTexture retiré : inutile grâce au rendu 2x HD
  registerSpriteBodyMetrics(this, k, 0);
});



    this.sliceGridRow('soldats_raw', 'recrue', 0, 4, 6, 0);
    this.sliceGridRow('soldats_raw', 'spearman', 1, 4, 6, 0);
    this.sliceGridRow('soldats_raw', 'heavy_guard', 2, 4, 6, 0);
    this.sliceGridRow('soldats_raw', 'royal_guard', 3, 4, 6, 0);

        // Libère les planches brutes déjà découpées dans des canvas séparés (on garde portraits_raw qui est partagé)
    const isDistinctSource = (rawK, targetK) =>
      this.textures.exists(rawK) &&
      this.textures.exists(targetK) &&
      this.textures.get(rawK).getSourceImage() !== this.textures.get(targetK).getSourceImage();

    [
      ['timio_raw', 'timio'],
      ['galathea_raw', 'galathea'],
      ['celes_raw', 'celes'],
      ['brutus_raw', 'brutus'],
      ['timio_def_raw', 'timio_def'],
      ['celes_def_raw', 'celes_def'],
      ['galathea_def_raw', 'galathea_def'],
      ['soldats_raw', 'recrue']
    ].forEach(([rawK, targetK]) => {
      if (isDistinctSource(rawK, targetK)) {
        this.textures.remove(rawK);
      }
    });

    loadUnlockedLevels();
    this.buildProceduralDetails();
    this.applyPixelArtFilter();
    this.createAnimations();
    captureCoreAssets(this);
    this.time.delayedCall(10, () => this.scene.start('TitleScene'));
  }

  applyPixelArtFilter() {
    const pixelKeys = [
      'timio', 'galathea', 'celes', 'brutus',
      'recrue', 'spearman', 'heavy_guard', 'royal_guard',
      'timio_coccinelle_raw', 'wild_ladybugs_sheet',
      'grotte_tiles', 'rock_top', 'rock_deep', 'rune_wall',
      'ladder_step', 'switch_off', 'switch_on', 'shoe',
      'chain_link', 'chain_tip',
      'cave_door_closed', 'cave_door_open',
      'cine_grand_maitre', 'cine_armes', 'arene_bg', 'menu_terraria_bg'
    ];
    pixelKeys.forEach(key => {
      if (this.textures.exists(key)) {
        this.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);
      }
    });

    // Lissage propre pour les sprites haute définition redimensionnés
    ['timio_def', 'celes_def', 'galathea_def'].forEach(key => {
      if (this.textures.exists(key)) {
        this.textures.get(key).setFilter(Phaser.Textures.FilterMode.LINEAR);
      }
    });
  }

  sliceSheetInFour(rawKey, targetKey) {
    if (!this.textures.exists(rawKey) || this.textures.exists(targetKey)) return;
    const source = this.textures.get(rawKey).getSourceImage();
    if (!source || !source.width || !source.height) return;

    if (targetKey !== 'portraits') {
      const cleaned = cleanHorizontalStripCanvas(source, 4, true);
      if (cleaned) {
        this.textures.addSpriteSheet(targetKey, cleaned.canvas, {
          frameWidth: cleaned.frameWidth,
          frameHeight: cleaned.frameHeight
        });
        return;
      }
    }

    const frameW = Math.max(1, Math.floor(source.width / 4));
    const frameH = Math.max(1, source.height);
    this.textures.addSpriteSheet(targetKey, source, {
      frameWidth: frameW,
      frameHeight: frameH
    });
  }

  sliceGridRow(rawKey, targetKey, rowIndex, totalRows, totalCols, cropTopRatio = 0, options = {}) {
    if (!this.textures.exists(rawKey) || this.textures.exists(targetKey)) return;
    const tex = this.textures.get(rawKey);
    if (!tex || tex.key === '__MISSING') return;
    const source = tex.getSourceImage();
    if (!source || !source.width || !source.height || totalRows < 1 || totalCols < 1) return;

    const cellW = Math.floor(source.width / totalCols);
    const cellH = Math.floor(source.height / totalRows);
    const clampedCrop = Math.max(0, Math.min(0.35, cropTopRatio || 0));
    const topTrim = Math.floor(cellH * clampedCrop);

    const rowH = Math.max(1, cellH - topTrim - 2);
    const rawRowCanvas = document.createElement('canvas');
    rawRowCanvas.width = source.width;
    rawRowCanvas.height = rowH;
    const rawRowCtx = rawRowCanvas.getContext('2d');
    rawRowCtx.imageSmoothingEnabled = false;

    const sy = Math.min(
      source.height - rowH,
      Math.max(0, rowIndex * cellH + topTrim + 1)
    );
    rawRowCtx.drawImage(source, 0, sy, source.width, rowH, 0, 0, source.width, rowH);

    if (Array.isArray(options.cutCols) && options.cutCols.length > 0) {
      options.cutCols.forEach((cx) => {
        if (cx >= 0 && cx < source.width) {
          rawRowCtx.clearRect(cx, 0, 1, rowH);
        }
      });
    }

    const cleaned = cleanHorizontalStripCanvas(rawRowCanvas, totalCols, true, options);
    if (cleaned) {
      this.textures.addSpriteSheet(targetKey, cleaned.canvas, {
        frameWidth: cleaned.frameWidth,
        frameHeight: cleaned.frameHeight,
        margin: 0,
        spacing: 0
      });
      return;
    }

    const sideTrim = Math.max(2, Math.round(cellW * 0.03));
    const frameW = Math.max(1, cellW - sideTrim * 2);
    const stripCanvas = document.createElement('canvas');
    stripCanvas.width = frameW * totalCols;
    stripCanvas.height = rowH;
    const ctx = stripCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    for (let col = 0; col < totalCols; col++) {
      const sx = Math.min(source.width - frameW, Math.max(0, col * cellW + sideTrim));
      ctx.drawImage(rawRowCanvas, sx, 0, frameW, rowH, col * frameW, 0, frameW, rowH);
    }

    this.textures.addSpriteSheet(targetKey, stripCanvas, {
      frameWidth: frameW,
      frameHeight: rowH,
      margin: 0,
      spacing: 0
    });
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
    g.fillStyle(0x14121d);
    g.fillRoundedRect(0, 2, 12, 6, 3);
    g.fillStyle(0x94a3b8);
    g.fillRoundedRect(1, 3, 10, 4, 2);
    g.fillStyle(0xe2e8f0);
    g.fillRect(3, 3, 6, 1);
    g.generateTexture('chain_link', 12, 10);

    g.clear();
    g.fillStyle(0x14121d);
    g.fillRect(0, 3, 6, 6);
    g.fillStyle(0xcbd5e1);
    g.fillRect(1, 4, 4, 4);
    g.fillStyle(0x14121d);
    g.fillTriangle(5, 0, 20, 6, 5, 12);
    g.fillStyle(0xe2e8f0);
    g.fillTriangle(6, 2, 18, 6, 6, 10);
    g.fillStyle(0xff2a55);
    g.fillRect(8, 4, 4, 4);
    g.fillStyle(0xffb3c1);
    g.fillRect(9, 4, 2, 2);
    g.generateTexture('chain_tip', 20, 12);

    g.clear();
    g.fillStyle(0x72efdd); g.fillCircle(4, 4, 3);
    g.fillStyle(0xffffff); g.fillCircle(3, 3, 1);
    g.generateTexture('sparkle', 8, 8);

    const makeSmoothHeartTexture = (key, isFull, isAlert = false) => {
      const size = 64;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      const drawHeartPath = () => {
        ctx.beginPath();
        ctx.moveTo(32, 55);
        ctx.bezierCurveTo(32, 55, 7, 39, 7, 21);
        ctx.bezierCurveTo(7, 10, 17, 6, 25, 11);
        ctx.bezierCurveTo(29, 13.5, 32, 18, 32, 18);
        ctx.bezierCurveTo(32, 18, 35, 13.5, 39, 11);
        ctx.bezierCurveTo(47, 6, 57, 10, 57, 21);
        ctx.bezierCurveTo(57, 39, 32, 55, 32, 55);
        ctx.closePath();
      };

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 2;
      drawHeartPath();
      ctx.fillStyle = isFull ? '#9e0028' : '#18112b';
      ctx.fill();
      ctx.restore();

      drawHeartPath();
      const grad = ctx.createRadialGradient(23, 18, 3, 32, 30, 32);
        if (isFull) {
        grad.addColorStop(0, '#ff85a1');
        grad.addColorStop(0.35, '#ff1e56');
        grad.addColorStop(0.85, '#c9184a');
        grad.addColorStop(1, '#800f2f');
      } else if (isAlert) {
        grad.addColorStop(0, '#59162a');
        grad.addColorStop(0.7, '#330c18');
        grad.addColorStop(1, '#1c060d');
      } else {
        grad.addColorStop(0, '#362959');
        grad.addColorStop(0.7, '#22193b');
        grad.addColorStop(1, '#140e24');
      }
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.lineWidth = isAlert ? 4 : 3;
      ctx.strokeStyle = isFull ? '#ffd6e0' : (isAlert ? '#ff3b5c' : '#4a3b78');
      ctx.stroke();


      if (isFull) {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(20, 18, 6.5, 3.5, -0.55, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(15, 25, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.fill();
        ctx.restore();
      }

      if (this.textures.exists(key)) {
        this.textures.remove(key);
      }
      this.textures.addCanvas(key, canvas);
    };

    makeSmoothHeartTexture('heart_full', true);
    makeSmoothHeartTexture('heart_empty', false);
    makeSmoothHeartTexture('heart_empty_alert', false, true);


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
      this.anims.create({ key: `${hero}_jump`, frames: [{ key: hero, frame: 2 }], frameRate: 1 });
      this.anims.create({ key: `${hero}_action`, frames: [{ key: hero, frame: 3 }], frameRate: 1 });
    });

    ['timio_def', 'celes_def', 'galathea_def'].forEach((defKey) => {
      if (!this.textures.exists(defKey)) return;
      this.anims.create({ key: `${defKey}_idle`, frames: [{ key: defKey, frame: 0 }], frameRate: 1 });
      this.anims.create({ key: `${defKey}_run`, frames: this.anims.generateFrameNumbers(defKey, { start: 1, end: 2 }), frameRate: 8, repeat: -1 });
      this.anims.create({ key: `${defKey}_jump`, frames: [{ key: defKey, frame: 2 }], frameRate: 1 });
      this.anims.create({ key: `${defKey}_action`, frames: [{ key: defKey, frame: 3 }], frameRate: 1 });
      this.anims.create({ key: `${defKey}_hit`, frames: [{ key: defKey, frame: 4 }], frameRate: 1 });
      this.anims.create({ key: `${defKey}_victory`, frames: [{ key: defKey, frame: 5 }], frameRate: 1 });
    });


    ['recrue', 'spearman', 'heavy_guard', 'royal_guard'].forEach((soldierKey) => {
      if (!this.textures.exists(soldierKey)) return;
      this.anims.create({ key: `${soldierKey}_idle`, frames: [{ key: soldierKey, frame: 0 }], frameRate: 1 });
      this.anims.create({ key: `${soldierKey}_run`, frames: this.anims.generateFrameNumbers(soldierKey, { start: 1, end: 2 }), frameRate: 7, repeat: -1 });
      this.anims.create({ key: `${soldierKey}_attack`, frames: [{ key: soldierKey, frame: 3 }], frameRate: 1 });
      this.anims.create({ key: `${soldierKey}_hit`, frames: [{ key: soldierKey, frame: 4 }], frameRate: 1 });
      this.anims.create({ key: `${soldierKey}_stun`, frames: [{ key: soldierKey, frame: 5 }], frameRate: 1 });
    });

    if (this.textures.exists('brutus')) {
      this.anims.create({ key: 'brutus_idle', frames: [{ key: 'brutus', frame: 0 }], frameRate: 1 });
      this.anims.create({ key: 'brutus_charge', frames: this.anims.generateFrameNumbers('brutus', { start: 0, end: 1 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'brutus_stun', frames: this.anims.generateFrameNumbers('brutus', { start: 2, end: 2 }), frameRate: 1 });
      this.anims.create({ key: 'brutus_blind', frames: this.anims.generateFrameNumbers('brutus', { start: 3, end: 3 }), frameRate: 1 });
    }
  }
}

// =========================================================
// SCÈNE 2 : PAGE DE GARDE
// =========================================================
class TitleScene extends Phaser.Scene {
  constructor() { super('TitleScene'); }

  create() {
    applyHDCamera(this);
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

    makeHDPanel(this, cx, 404, 540, 44, {
      topColor: '#190f36',
      bottomColor: '#0a0617',
      borderColor: '#c084fc',
      borderWidth: 2,
      radius: 11,
      alpha: 0.88
    });

    makeSharpText(this, cx, 404, 'LES CHRONIQUES DE TERRARIA', {
      isTitle: true,
      fontSize: '20px',
      color: '#ffd166',
      stroke: '#14072b',
      strokeThickness: 4
    }).setOrigin(0.5);

    const { bg: startBtn, txt: startTxt } = makeHDButton(this, cx, 450, 196, 36, '▶ DÉMARRER', {
      topColor: '#8338ec',
      bottomColor: '#4c1182',
      borderColor: '#f3d9fa',
      borderWidth: 2,
      fontSize: '14.5px',
      radius: 10
    });

    const goToMenu = () => {
      if (this.isNavigating) return;
      this.isNavigating = true;
      startBtn.disableInteractive();
      sfx.init();
      sfx.blip();
      this.time.delayedCall(15, () => {
        if (this.sys && this.sys.isActive()) {
          this.scene.start('MenuScene');
        }
      });
    };

    startBtn.on('pointerup', goToMenu);
    this.input.keyboard.once('keydown-ENTER', goToMenu);
    this.input.keyboard.once('keydown-SPACE', goToMenu);

    this.menuNav = new GamepadMenuNavigator(this, [
      { rect: startBtn, text: startTxt, onActivate: goToMenu }
    ]);

    this.events.once('shutdown', () => {
      this.isNavigating = true;
      if (this.menuNav) {
        this.menuNav.destroy();
        this.menuNav = null;
      }
    });
  }

  update() {
    if (this.menuNav && !this.isNavigating) {
      this.menuNav.update();
    }
  }
}

// =========================================================
// SCÈNE 2B : MENU PRINCIPAL DYNAMIQUE AVEC DÉFILEMENT AUTO
// =========================================================
class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }

  create() {
    applyHDCamera(this);
    this.input.addPointer(2);
    this.isLaunching = false;
    this.cursors = this.input.keyboard.createCursorKeys();

    loadUnlockedLevels();

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    drawCaveBackdrop(this, cx, cy, 0.42);

    makeSharpText(this, cx, 42, 'LES CHRONIQUES DE TERRARIA', {
      isTitle: true,
      fontSize: '25px',
      color: '#ffd166',
      stroke: '#120826',
      strokeThickness: 4
    }).setOrigin(0.5);

    const orderedLevels = Object.values(TERRARIA_LEVELS).sort((a, b) => (a.order || 99) - (b.order || 99));
    const unlockedLevels = orderedLevels.filter(l => l.unlocked);
    const resumeLevel = unlockedLevels.length > 0
      ? unlockedLevels[unlockedLevels.length - 1]
      : orderedLevels[0];

    const playLabel = (resumeLevel && resumeLevel.order > 1)
      ? `▶ CONTINUER (NIV. ${resumeLevel.order})`
      : '▶ LANCER LE JEU';

    const { bg: playBtn, txt: playTxt } = makeHDButton(this, cx, 108, 360, 52, playLabel, {
      topColor: '#8338ec',
      bottomColor: '#4c1182',
      borderColor: '#f3d9fa',
      fontSize: '18px',
      radius: 13
    });

    const panelX = cx;
    const panelY = 272;
    const panelW = 740;
    const panelH = 224;

    makeHDPanel(this, panelX, panelY, panelW, panelH, {
      topColor: '#160f30',
      bottomColor: '#0b071a',
      borderColor: '#9d4edd',
      radius: 14,
      alpha: 0.62
    });

    const launchResumeLevel = () => {
      if (this.isLaunching || !resumeLevel) return;
      this.isLaunching = true;
      sfx.init();
      sfx.blip();
      this.time.delayedCall(15, () => {
        if (this.sys && this.sys.isActive()) {
          this.scene.start('IntroScene', { levelId: resumeLevel.id });
        }
      });
    };

    playBtn.on('pointerup', launchResumeLevel);

    const navItems = [
      { rect: playBtn, text: playTxt, onActivate: launchResumeLevel, isListItem: false }
    ];

    const listTopY = panelY - panelH / 2 + 12;
    const listHeight = panelH - 24;
    const rowSpacing = 48;
    const firstRowOffsetY = 28;

    this.levelListContainer = this.add.container(0, 0);
    this.scrollOffset = 0;
    this.targetScrollOffset = 0;
    const contentHeight = firstRowOffsetY + Math.max(0, orderedLevels.length - 1) * rowSpacing + 28;
    this.maxScrollOffset = Math.max(0, contentHeight - listHeight);

    const maskShape = this.make.graphics({ x: 0, y: 0, add: false });
    maskShape.fillStyle(0xffffff);
    maskShape.fillRect(panelX - panelW / 2 + 6, listTopY, panelW - 12, listHeight);
    this.levelListContainer.setMask(maskShape.createGeometryMask());

    if (this.maxScrollOffset > 0) {
      const trackX = panelX + panelW / 2 - 14;
      const trackH = listHeight - 16;
      this.add.rectangle(trackX, panelY, 4, trackH, 0x3b2d63, 0.6);
      const thumbH = Math.max(28, (listHeight / contentHeight) * trackH);
      this.scrollThumb = this.add.rectangle(trackX, panelY - trackH / 2 + thumbH / 2, 6, thumbH, 0x72efdd, 0.9);
      this.scrollTrackTop = panelY - trackH / 2 + thumbH / 2;
      this.scrollTrackRange = trackH - thumbH;
    }

    orderedLevels.forEach((lvl, idx) => {
      const localRowY = listTopY + firstRowOffsetY + idx * rowSpacing;

      if (lvl.unlocked) {
        const lvlBtn = makeHDPanel(this, cx - 6, localRowY, 668, 40, {
          topColor: '#261a4a',
          bottomColor: '#160e2e',
          borderColor: '#c4b0ff',
          radius: 10,
          alpha: 0.72
        }).setInteractive({ useHandCursor: true });
        lvlBtn.hdRadius = 10;

        const lvlLabelTxt = makeSharpText(this, cx - 322, localRowY, `▶ ${lvl.menuLabel}`, {
          fontSize: '15.5px', fontStyle: 'bold', color: '#ffffff'
        }).setOrigin(0, 0.5);

        const playTagTxt = makeSharpText(this, cx + 310, localRowY, 'JOUER', {
          fontSize: '14.5px', fontStyle: 'bold', color: '#72efdd'
        }).setOrigin(1, 0.5);

        this.levelListContainer.add([lvlBtn, lvlLabelTxt, playTagTxt]);

        const openThisLevel = () => {
          if (this.isLaunching) return;
          const worldY = lvlBtn.y + this.levelListContainer.y;
          if (worldY < listTopY || worldY > listTopY + listHeight) return;

          this.isLaunching = true;
          lvlBtn.disableInteractive();
          sfx.init();
          sfx.blip();
          this.time.delayedCall(15, () => {
            if (this.sys && this.sys.isActive()) {
              this.scene.start('IntroScene', { levelId: lvl.id });
            }
          });
        };

        lvlBtn.on('pointerup', openThisLevel);
        navItems.push({
          rect: lvlBtn,
          text: lvlLabelTxt,
          onActivate: openThisLevel,
          isListItem: true,
          localY: localRowY
        });
      } else {
        const lockBg = makeHDPanel(this, cx - 6, localRowY, 668, 38, {
          topColor: '#151029',
          bottomColor: '#0e0a1c',
          borderColor: '#4a3b78',
          borderWidth: 1.5,
          radius: 10,
          alpha: 0.78
        });

        const lockLabel = makeSharpText(this, cx - 322, localRowY, `🔒 Niveau ${lvl.order || idx + 1} : ???`, {
          fontSize: '15px', color: '#a79cc9'
        }).setOrigin(0, 0.5);

        const lockTag = makeSharpText(this, cx + 310, localRowY, 'VERROUILLÉ', {
          fontSize: '13.5px', fontStyle: 'bold', color: '#8d7fb8'
        }).setOrigin(1, 0.5);

        this.levelListContainer.add([lockBg, lockLabel, lockTag]);
      }
    });

    this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY) => {
      if (this.maxScrollOffset <= 0 || this.isLaunching) return;
      this.targetScrollOffset = Phaser.Math.Clamp(
        this.targetScrollOffset + (deltaY > 0 ? 48 : -48),
        0,
        this.maxScrollOffset
      );
    });

    // Défilement tactile / glisser-déposer pour mobile
    let isDraggingList = false;
    let lastDragY = 0;

      this.input.on('pointerdown', (pointer) => {
      if (this.maxScrollOffset <= 0 || this.isLaunching) return;
      isDraggingList = true;
      lastDragY = pointer.y / RENDER_SCALE;
    });

    this.input.on('pointermove', (pointer) => {
      if (!isDraggingList || !pointer.isDown || this.maxScrollOffset <= 0 || this.isLaunching) return;
      const py = pointer.y / RENDER_SCALE;
      const dy = lastDragY - py;
      lastDragY = py;

      if (Math.abs(dy) > 1) {
        this.targetScrollOffset = Phaser.Math.Clamp(
          this.targetScrollOffset + dy,
          0,
          this.maxScrollOffset
        );
      }
    });

    this.input.on('pointerup', () => {
      isDraggingList = false;
    });

    const { bg: backBtn, txt: backTxt } = makeHDButton(this, cx, 424, 220, 38, '◀ ACCUEIL', {
      topColor: '#231942',
      bottomColor: '#120c24',
      borderColor: '#8b6fd6',
      borderWidth: 1.8,
      fontSize: '14px',
      radius: 10
    });

    const goBackTitle = () => {
      if (this.isLaunching) return;
      this.isLaunching = true;
      backBtn.disableInteractive();
      sfx.init();
      sfx.blip();
      this.time.delayedCall(15, () => {
        if (this.sys && this.sys.isActive()) {
          this.scene.start('TitleScene');
        }
      });
    };

    backBtn.on('pointerup', goBackTitle);
    navItems.push({ rect: backBtn, text: backTxt, onActivate: goBackTitle, isListItem: false });

    makeSharpText(this, cx, 464, '🎮 Stick / Croix : Naviguer   |   × : Valider   |   ○ : Retour', {
      fontSize: '12px', fontStyle: 'bold', color: '#d8cbff'
    }).setOrigin(0.5);

    this.menuNav = new GamepadMenuNavigator(this, navItems, {
      axis: 'vertical',
      initialIndex: 0,
      onBack: goBackTitle
    });

    this.menuNav.items.forEach(item => {
      if (item.isListItem && item.focusRing) {
        item.focusRing.setMask(maskShape.createGeometryMask());
      }
    });

    this.listTopY = listTopY;
    this.listBottomY = listTopY + listHeight;

    this.events.once('shutdown', () => {
      this.isLaunching = true;
      maskShape.destroy();
      if (this.menuNav) {
        this.menuNav.destroy();
        this.menuNav = null;
      }
    });
  }

  update() {
    if (!this.menuNav || this.isLaunching) return;

    const prevIndex = this.menuNav.selectedIndex;

    this.menuNav.update({
      up: this.cursors.up.isDown,
      down: this.cursors.down.isDown,
      confirm: this.cursors.space.isDown
    });

    if (this.menuNav.selectedIndex !== prevIndex && this.maxScrollOffset > 0) {
      const selected = this.menuNav.items[this.menuNav.selectedIndex];
      if (selected && selected.isListItem) {
        const currentScreenY = selected.localY - this.targetScrollOffset;
        if (currentScreenY > this.listBottomY - 26) {
          this.targetScrollOffset = Math.min(this.maxScrollOffset, selected.localY - (this.listBottomY - 30));
        } else if (currentScreenY < this.listTopY + 26) {
          this.targetScrollOffset = Math.max(0, selected.localY - (this.listTopY + 30));
        }
      }
    }

    if (Math.abs(this.targetScrollOffset - this.scrollOffset) > 0.2) {
      this.scrollOffset += (this.targetScrollOffset - this.scrollOffset) * 0.22;
      this.levelListContainer.y = -this.scrollOffset;

      if (this.scrollThumb && this.maxScrollOffset > 0) {
        const ratio = this.scrollOffset / this.maxScrollOffset;
        this.scrollThumb.y = this.scrollTrackTop + ratio * this.scrollTrackRange;
      }

      this.menuNav.items.forEach(item => {
        if (item.isListItem && item.focusRing) {
          item.focusRing.y = item.localY - this.scrollOffset;
        }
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
    const lvl = getLevelConfig(this.levelId);

    // Saute la page d'intro uniquement pour le niveau 6
    if (lvl && lvl.id === 'level6') {
      this.isEnteringLevel = true;
      if (Array.isArray(lvl.cutscenes) && lvl.cutscenes.length > 0 && this.scene.get('CutsceneScene')) {
        this.scene.start('CutsceneScene', { levelId: lvl.id });
      } else {
        this.scene.start('LevelPlayScene', { levelId: lvl.id });
      }
      return;
    }

    applyHDCamera(this);
    this.input.addPointer(2);
    this.isEnteringLevel = false;
    this.cursors = this.input.keyboard.createCursorKeys();

    const intro = lvl.intro || {
      header: lvl.menuLabel.toUpperCase(),
      text: "Prépare-toi pour la prochaine étape de l'aventure.",
      enterLabel: '▶ COMMENCER'
    };

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    drawCaveBackdrop(this, cx, cy, 0.48);

    makeSharpText(this, cx, 44, intro.header, {
      isTitle: true,
      fontSize: '20px',
      color: '#72efdd',
      stroke: '#070510',
      strokeThickness: 4
    }).setOrigin(0.5);

    makeHDPanel(this, cx, 208, 780, 232, {
      topColor: '#160f30',
      bottomColor: '#0b071a',
      borderColor: '#9d4edd',
      radius: 14,
      alpha: 0.68,
      borderAlpha: 0.92
    });

    if (this.textures.exists('portraits')) {
      fitSpriteHeight(this.add.sprite(cx - 310, 142, 'portraits', 0), PORTRAIT_TARGET_H);
      fitSpriteHeight(this.add.sprite(cx - 310, 208, 'portraits', 2), PORTRAIT_TARGET_H);
      fitSpriteHeight(this.add.sprite(cx - 310, 274, 'portraits', 1), PORTRAIT_TARGET_H);
    }

    makeSharpText(this, cx - 245, 208, intro.text, {
      fontSize: '15.5px', fontStyle: 'bold', color: '#ffffff',
      lineSpacing: 7, wordWrap: { width: 615 }
    }).setOrigin(0, 0.5);

    const { bg: menuBtn, txt: menuTxt } = makeHDButton(this, cx - 205, 392, 230, 52, '◀ MENU', {
      topColor: '#231942',
      bottomColor: '#120c24',
      borderColor: '#8b6fd6',
      textColor: '#e6dcff',
      fontSize: '16px',
      radius: 12
    });

    const { bg: enterBtn, txt: enterTxt } = makeHDButton(this, cx + 125, 392, 340, 52, intro.enterLabel || '▶ ENTRER', {
      topColor: '#8338ec',
      bottomColor: '#4c1182',
      borderColor: '#f3d9fa',
      fontSize: '17px',
      radius: 12
    });

    const goMenu = () => {
      if (this.isEnteringLevel) return;
      this.isEnteringLevel = true;
      menuBtn.disableInteractive();
      sfx.init();
      sfx.blip();
      this.time.delayedCall(15, () => {
        if (this.sys && this.sys.isActive()) {
          this.scene.start('MenuScene');
        }
      });
    };

    const goLevel = () => {
      if (this.isEnteringLevel) return;
      this.isEnteringLevel = true;
      enterBtn.disableInteractive();
      sfx.init();
      sfx.blip();
      this.time.delayedCall(15, () => {
        if (this.sys && this.sys.isActive()) {
          if (Array.isArray(lvl.cutscenes) && lvl.cutscenes.length > 0 && this.scene.get('CutsceneScene')) {
            this.scene.start('CutsceneScene', { levelId: lvl.id });
          } else {
            this.scene.start('LevelPlayScene', { levelId: lvl.id });
          }
        }
      });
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

    this.events.once('shutdown', () => {
      this.isEnteringLevel = true;
      if (this.menuNav) {
        this.menuNav.destroy();
        this.menuNav = null;
      }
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
// SCÈNE 2D : CINÉMATIQUE INTERACTIVE (IMAGES PIXEL ART + BULLES)
// =========================================================
class CutsceneScene extends Phaser.Scene {
  constructor() { super('CutsceneScene'); }

  init(data) {
    this.levelId = (data && data.levelId) || 'level3';
  }

    preload() {
    ensureLevelAssetsLoaded(this, this.levelId);
  }

    create() {
    applyHDCamera(this);
    this.input.addPointer(2);
    this.isTransitioning = false;
    this.isFinishing = false;
    this.prevConfirm = true;
    this.confirmReleased = false;
    this.sceneOpenedAt = performance.now();
    this.lastSkipPadAt = 0;

    const lvl = getLevelConfig(this.levelId);
    this.slides = Array.isArray(lvl.cutscenes) ? lvl.cutscenes : [];

    if (this.slides.length === 0) {
      this.scene.start('LevelPlayScene', { levelId: lvl.id });
      return;
    }

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;
    this.isMobile = detectMobileDevice(this);

    this.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x06040f);
    this.slideImage = this.add.image(cx, cy, 'fond_grotte').setAlpha(0);

    this.chapterTag = makeHDPanel(this, 168, 26, 308, 32, {
      topColor: '#1a113b',
      bottomColor: '#0b071a',
      borderColor: '#72efdd',
      borderWidth: 1.8,
      radius: 9,
      alpha: 0.88
    }).setDepth(15);

    this.chapterText = makeSharpText(this, 168, 26, '', {
      fontSize: '12.5px',
      fontStyle: 'bold',
      color: '#72efdd'
    }).setOrigin(0.5).setDepth(16);

    const { bg: skipBtn, txt: skipTxt } = makeHDButton(this, GAME_WIDTH - 78, 26, 132, 32, 'PASSER ▶▶', {
      topColor: '#2a1b54',
      bottomColor: '#150d2e',
      borderColor: '#c4b0ff',
      borderWidth: 1.8,
      fontSize: '12px',
      radius: 9,
      alpha: 0.88
    });
    skipBtn.setDepth(20);
    skipTxt.setDepth(21);

       this.dBoxWidth = 826;
    this.dBoxBottomY = GAME_HEIGHT - 6;
    this.dPortraitBoxSize = 58;
    this.dialogueBox = this.add.container(cx, this.dBoxBottomY - 68).setDepth(18);

    this.dBg = makeHDPanel(this, 0, 0, this.dBoxWidth, 136, {
      key: `cutscene_dlg_${this.dBoxWidth}x136`,
      topColor: '#191138',
      bottomColor: '#0b071a',
      borderColor: '#ffbe0b',
      borderWidth: 2,
      radius: 13,
      alpha: 0.62,
      borderAlpha: 0.92
    }).setInteractive({ useHandCursor: true });


    this.pBg = makeHDPanel(this, -364, 0, this.dPortraitBoxSize, this.dPortraitBoxSize, {
      key: `cutscene_pbg_${this.dPortraitBoxSize}`,
      topColor: '#251c4f',
      bottomColor: '#120d29',
      borderColor: '#72efdd',
      borderWidth: 1.8,
      radius: 10,
      alpha: 0.94,
      gloss: false
    });

    this.dPortrait = fitSpriteHeight(this.add.sprite(-364, 0, 'portraits', 0), 56);

    this.dSpeaker = makeSharpText(this, -318, -54, '', {
      fontSize: '14.5px',
      fontStyle: 'bold',
      color: '#ffd166'
    });

    this.dText = makeSharpText(this, -318, -33, '', {
      fontSize: '13px',
      fontStyle: 'bold',
      color: '#ffffff',
      lineSpacing: 3,
      wordWrap: { width: 720 }
    });

    const nextHint = this.isMobile ? '[Touchez ▶]' : '[Clic / ESPACE / × ▶]';
      this.dNext = makeSharpText(this, 398, 54, nextHint, {
    fontSize: '11.5px',
    fontStyle: 'bold',
    color: '#72efdd'
  }).setOrigin(1, 1).setVisible(false);

    this.dialogueBox.add([this.dBg, this.pBg, this.dPortrait, this.dSpeaker, this.dText, this.dNext]);


    this.fadeOverlay = this.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05030a, 1)
      .setDepth(30);

    this.slideIdx = 0;
    this.lineIdx = 0;

    const advance = () => {
      if (this.isTransitioning || this.isFinishing) return;
      sfx.init();
      sfx.blip();
      this.nextStep();
    };

    const skipAll = () => {
      if (this.isFinishing) return;
      sfx.init();
      sfx.blip();
      this.finishCutscene();
    };

       skipBtn.on('pointerup', skipAll);

    this.input.on('pointerup', (pointer) => {
      if (pointer.y / RENDER_SCALE > 50) {
        advance();
      }
    });


    this.cursors = this.input.keyboard.createCursorKeys();
    this.input.keyboard.on('keydown-SPACE', advance);
    this.input.keyboard.on('keydown-ENTER', advance);
    this.input.keyboard.on('keydown-RIGHT', advance);
    this.input.keyboard.on('keydown-ESC', skipAll);

    this.events.once('shutdown', () => {
      this.isFinishing = true;
    });

    this.loadSlide(0, true);
  }

   resolveNamedPortraitKey(speaker, portraitKey) {
    if (portraitKey && this.textures.exists(portraitKey) && this.textures.get(portraitKey).key !== '__MISSING') {
      return portraitKey;
    }
    const s = (speaker || '').toLowerCase();
    if ((s.includes('grand ma') || s.includes('grand_ma')) && this.textures.exists('grand_maitre')) return 'grand_maitre';
    if (s.includes('griffin') && this.textures.exists('griffin_portrait')) return 'griffin_portrait';
    if (s.includes('iseult') && this.textures.exists('iseult_portrait')) return 'iseult_portrait';
    if (s.includes('catalina') && this.textures.exists('catalina_portrait')) return 'catalina_portrait';
    if (s.includes('octavius') && this.textures.exists('octavius_portrait')) return 'octavius_portrait';
    return null;
  }

     applyPortrait(line) {
  if (!this.dPortrait) return;

  if (line.noPortrait) {
    this.dPortrait.setVisible(false);
    if (this.pBg) this.pBg.setVisible(false);
    return;
  }
    if (this.pBg) this.pBg.setVisible(true);
    const s = String(line.speaker || '').trim().toLowerCase();
    const resolvedKey = this.resolveNamedPortraitKey(line.speaker, line.portraitKey);
    if (resolvedKey) {
      this.dPortrait.setVisible(true);
      this.dPortrait.setTexture(resolvedKey);
      fitSpriteHeight(this.dPortrait, 48);
    } else if ((s === 'galathéa' || s === 'galathea') && this.textures.exists('portraits')) {
      this.dPortrait.setVisible(true);
      this.dPortrait.setTexture('portraits', 1);
      fitSpriteHeight(this.dPortrait, 48);
    } else if ((s === 'célès' || s === 'celes') && this.textures.exists('portraits')) {
      this.dPortrait.setVisible(true);
      this.dPortrait.setTexture('portraits', 2);
      fitSpriteHeight(this.dPortrait, 48);
    } else if (s === 'timio' && this.textures.exists('portraits')) {
      this.dPortrait.setVisible(true);
      this.dPortrait.setTexture('portraits', 0);
      fitSpriteHeight(this.dPortrait, 48);
    } else if (line.portraitFrame !== undefined && line.portraitFrame !== null && this.textures.exists('portraits')) {
      this.dPortrait.setVisible(true);
      this.dPortrait.setTexture('portraits', line.portraitFrame);
      fitSpriteHeight(this.dPortrait, 48);
    } else {
      this.dPortrait.setVisible(false);
      if (this.pBg) this.pBg.setVisible(false);
    }
  }

  loadSlide(index, instant = false) {
    const slide = this.slides[index];
    if (!slide) {
      this.finishCutscene();
      return;
    }

    this.isTransitioning = true;
    this.slideIdx = index;
    this.lineIdx = 0;

    const applySlideVisuals = () => {
      const cx = GAME_WIDTH / 2;
      const cy = GAME_HEIGHT / 2;

      const hasValidImg = slide.imageKey &&
        this.textures.exists(slide.imageKey) &&
        this.textures.get(slide.imageKey).key !== '__MISSING';

      const texKey = hasValidImg ? slide.imageKey : 'fond_grotte';
      this.slideImage.setTexture(texKey);
      this.slideImage.setPosition(cx, cy);
      this.slideImage.setAlpha(hasValidImg ? 1 : 0.45);

      if (this.slideImage.width > 0 && this.slideImage.height > 0) {
        const scaleX = GAME_WIDTH / this.slideImage.width;
        const scaleY = GAME_HEIGHT / this.slideImage.height;
        const baseScale = Math.max(scaleX, scaleY);
        this.tweens.killTweensOf(this.slideImage);
        this.slideImage.setScale(baseScale);
      }

      this.chapterText.setText(slide.title || `SCÈNE ${index + 1} / ${this.slides.length}`);
      this.renderCurrentLine();

      this.tweens.add({
        targets: this.fadeOverlay,
        alpha: 0,
        duration: instant ? 260 : 340,
        onComplete: () => {
          this.isTransitioning = false;
        }
      });
    };

    if (instant) {
      this.fadeOverlay.setAlpha(1);
      applySlideVisuals();
    } else {
      this.tweens.add({
        targets: this.fadeOverlay,
        alpha: 1,
        duration: 260,
        onComplete: applySlideVisuals
      });
    }
  }

    layoutDialogueBox(line) {
  if (!this.dialogueBox || !this.dBg || !this.dText) return;

  const boxW = this.dBoxWidth || 826;
  const hasPortrait = !line.noPortrait && this.dPortrait && this.dPortrait.visible;
  const pSize = hasPortrait ? (this.dPortraitBoxSize || 68) : 0;
  const padX = 18;
  const padTop = 8;
  const padBottom = 6;
  const gapSpeakerText = 2;

  const textLeft = hasPortrait ? (-boxW / 2 + 15 + pSize + 12) : (-boxW / 2 + padX);
  const textMaxW = boxW - (hasPortrait ? (15 + pSize + 12 + 15) : (padX * 2));
  this.dText.setWordWrapWidth(textMaxW, true);

  const hasSpeaker = !!(line.speaker && String(line.speaker).trim());
  const hasText = !!(line.text && String(line.text).trim());

  this.dSpeaker.setVisible(hasSpeaker);

  const speakerH = hasSpeaker ? Math.ceil(this.dSpeaker.displayHeight) + gapSpeakerText : 0;
  const textH = hasText ? Math.ceil(this.dText.displayHeight) : 0;

  const textBlockH = speakerH + textH;
  const rawH = padTop + Math.max(textBlockH, pSize) + padBottom;
  const boxH = Math.ceil(rawH / 2) * 2;

  const panelKey = `cutscene_dlg_${boxW}x${boxH}`;
  createHDPanelTexture(this, panelKey, boxW, boxH, {
    topColor: '#191138',
    bottomColor: '#0b071a',
    borderColor: '#ffbe0b',
    borderWidth: 2,
    radius: 13,
    alpha: 0.62,
    borderAlpha: 0.92
  });

  this.dBg.setTexture(panelKey);
  this.dBg.setSize(boxW, boxH);
  if (this.dBg.input && this.dBg.input.hitArea) {
    this.dBg.input.hitArea.setTo(0, 0, boxW, boxH);
  }

  this.dialogueBox.setPosition(GAME_WIDTH / 2, (GAME_HEIGHT - 4) - boxH / 2);

  const topLocalY = -boxH / 2;

  if (this.pBg) {
    this.pBg.setVisible(hasPortrait);
    if (hasPortrait) {
      this.pBg.setPosition(-boxW / 2 + 15 + pSize / 2, 0);
    }
  }
  if (hasPortrait) {
    this.dPortrait.setPosition(-boxW / 2 + 15 + pSize / 2, 0);
  }

  this.dSpeaker.setPosition(textLeft, topLocalY + padTop);
  this.dText.setPosition(textLeft, topLocalY + padTop + speakerH);
}


  renderCurrentLine() {
    const slide = this.slides[this.slideIdx];
    const lines = slide && Array.isArray(slide.lines) ? slide.lines : [];
    const line = lines[this.lineIdx] || { speaker: '', text: '' };

    this.dSpeaker.setText(line.speaker || '').setColor(line.color || '#ffd166');
    this.dText.setText(line.text || '');
    this.applyPortrait(line);

    const isLastSlide = this.slideIdx >= this.slides.length - 1;
    const isLastLine = this.lineIdx >= lines.length - 1;

     if (this.dNext) this.dNext.setVisible(false);

    this.layoutDialogueBox(line);
  }


  nextStep() {
    const slide = this.slides[this.slideIdx];
    const lines = slide && Array.isArray(slide.lines) ? slide.lines : [];

    if (this.lineIdx + 1 < lines.length) {
      this.lineIdx++;
      this.renderCurrentLine();
      return;
    }

    if (this.slideIdx + 1 < this.slides.length) {
      this.loadSlide(this.slideIdx + 1, false);
      return;
    }

    this.finishCutscene();
  }

  finishCutscene() {
    if (this.isFinishing) return;
    this.isFinishing = true;

    this.tweens.add({
      targets: this.fadeOverlay,
      alpha: 1,
      duration: 280,
      onComplete: () => {
        if (this.sys && this.sys.isActive()) {
          this.scene.start('LevelPlayScene', { levelId: this.levelId });
        }
      }
    });
  }

  update() {
    if (this.isTransitioning || this.isFinishing) return;

    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let activePad = null;
    for (let i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i].connected) {
        activePad = pads[i];
        break;
      }
    }

    const nowPerf = performance.now();
    const startPressed = !!(
      activePad &&
      ((activePad.buttons[9] && (activePad.buttons[9].pressed || activePad.buttons[9].value > 0.5)) ||
       (activePad.buttons[16] && (activePad.buttons[16].pressed || activePad.buttons[16].value > 0.5)))
    );

    if (startPressed && nowPerf - this.sceneOpenedAt > 350 && nowPerf - this.lastSkipPadAt > 300) {
      this.lastSkipPadAt = nowPerf;
      sfx.init();
      sfx.blip();
      this.finishCutscene();
      return;
    }

    const crossHeld = !!(
      activePad &&
      activePad.buttons[0] &&
      (activePad.buttons[0].pressed || activePad.buttons[0].value > 0.5)
    );
    const confirmHeld = crossHeld || (this.cursors && this.cursors.space.isDown);

    if (!confirmHeld) this.confirmReleased = true;

    if (confirmHeld && !this.prevConfirm && this.confirmReleased) {
      this.confirmReleased = false;
      sfx.init();
      sfx.blip();
      this.nextStep();
    }

    this.prevConfirm = confirmHeld;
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
    this.selectedHeroId = (data && data.selectedHeroId) || (this.levelConfig && this.levelConfig.initialHero) || 'timio';
  }

    preload() {
    ensureLevelAssetsLoaded(this, this.levelId);
  }


  create() {
    try {
      applyHDCamera(this);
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
      this.controlsHintForcedHidden = false;
      this._heartsBlinkActive = false;
      this._heartsBlinkTimer = null;


      const cfg = this.levelConfig;
      this.worldWidth = cfg.worldWidth || 6800;
      this.worldHeight = cfg.worldHeight || 480;
      this.floorY = cfg.floorY || FLOOR_Y;
      this.currentAct = 1;
      this.useDefinitiveHeroes = !!(cfg.useDefinitiveHeroes || (cfg.order && cfg.order >= 3));
      this.activeHeroKey = this.selectedHeroId || cfg.initialHero || 'timio';

      const initialSpawn = cfg.spawn || { x: 80, y: this.floorY - 60 };
      this.checkpoint = { ...(cfg.checkpoint || initialSpawn) };
      this.lastSafePosition = { x: initialSpawn.x, y: initialSpawn.y };

      this.physics.world.setBounds(0, 0, this.worldWidth, this.worldHeight);

      if (!cfg.noDefaultBg) {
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
      }

      this.waterZones = (cfg.waterZones || []).map(
        z => new Phaser.Geom.Rectangle(z.x, z.y, z.width, z.height)
      );
      this.waterGraphics = this.add.graphics().setDepth(15);
      this.platforms = this.physics.add.staticGroup();
      this.oneWayPlatforms = this.physics.add.staticGroup();
      this.shoes = this.physics.add.group();

      if (typeof cfg.buildLevel === 'function') {
        cfg.buildLevel(this);
      }

      this.player = this.physics.add.sprite(initialSpawn.x, initialSpawn.y, this.resolveSpriteKey(this.activeHeroKey), 0);
      this.applyHeroScaleAndHitbox(this.activeHeroKey);
      this.player.setCollideWorldBounds(true);
      this.player.setBounce(0.02);
      this.player.setDepth(10);

      this.physics.add.collider(this.player, this.platforms);

      this.physics.add.collider(this.player, this.oneWayPlatforms, null, (player, plat) => {
        if (this.isClimbing) return false;
        const downHeld = controls.down || (this.cursors && this.cursors.down.isDown);
        if (downHeld) return false;
        if (!player || !player.body || !plat || !plat.body) return false;
        return player.body.velocity.y >= 0 && player.body.bottom <= plat.body.top + 10;
      }, this);

      if (typeof cfg.onAfterPlayerCreate === 'function') {
        cfg.onAfterPlayerCreate(this);
      }

      this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);
      const camZoom = cfg.cameraZoom || 1;
      this.cameras.main.setZoom(camZoom);
      this.cameras.main.setRoundPixels(true);
      if (!cfg.noCameraFollow) {
      this.cameras.main.startFollow(this.player, true, 1, 1);
      } else {
      this.cameras.main.centerOn(GAME_WIDTH / 2, this.worldHeight / 2);
      }


      if (this.textures.exists('cave_darkness_v3')) {
        this.textures.remove('cave_darkness_v3');
      }
      this.caveDarkCanvas = document.createElement('canvas');
      this.caveDarkCanvas.width = GAME_WIDTH;
      this.caveDarkCanvas.height = GAME_HEIGHT;
      this.caveDarkCtx = this.caveDarkCanvas.getContext('2d');
      this.caveDarkTex = this.textures.addCanvas('cave_darkness_v3', this.caveDarkCanvas);
      this.caveDarkTex.setFilter(Phaser.Textures.FilterMode.LINEAR);
      this.caveDarkOverlay = this.add.image(0, 0, 'cave_darkness_v3')
        .setOrigin(0, 0)
        .setScrollFactor(0)
        .setDepth(25)
        .setDisplaySize(GAME_WIDTH, GAME_HEIGHT)
        .setVisible(false);


      this.createHUD();
      this.createPauseButtonAndModal();
      this.createPlatformControls();
      this.setupKeyboard();

      syncAllMusicState(cfg);

      sfx.startBGM(this.levelId);


      this.events.once('shutdown', () => {
        this.isLeavingScene = true;
        this.isPaused = false;
          if (this.banterTimer) {
          this.banterTimer.remove(false);
          this.banterTimer = null;
        }
        if (this._heartsBlinkTimer) {
          this._heartsBlinkTimer.remove(false);
          this._heartsBlinkTimer = null;
        }
        this._heartsBlinkActive = false;
        sfx.stopBGM();
        if (this.pauseNav) {
          this.pauseNav.destroy();
          this.pauseNav = null;
        }
                if (this.gameOverNav) {
          this.gameOverNav.destroy();
          this.gameOverNav = null;
        }
        if (Array.isArray(this.gameOverElements)) {
          this.gameOverElements.forEach((el) => {
            if (el && el.destroy) el.destroy();
          });
          this.gameOverElements = [];
        }
      });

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

  addOneWayPlatform(x, y, textureKey = 'rock_top') {
    if (!this.oneWayPlatforms) return null;
    const plat = this.oneWayPlatforms.create(x, y, textureKey);
    if (plat && plat.body) {
      plat.body.checkCollision.left = false;
      plat.body.checkCollision.right = false;
      plat.body.checkCollision.down = false;
    }
    return plat;
  }

  resolveSpriteKey(heroKey) {
    if (this.useDefinitiveHeroes) {
      const defKey = heroKey.endsWith('_def') ? heroKey : `${heroKey}_def`;
      if (this.textures.exists(defKey)) {
        return defKey;
      }
    }
    return heroKey;
  }

  playHeroAnim(actionSuffix, ignoreIfPlaying = true) {
    if (!this.player || !this.player.anims) return;
    const baseKey = this.resolveSpriteKey(this.activeHeroKey);
    const animKey = `${baseKey}_${actionSuffix}`;
    if (this.anims.exists(animKey)) {
      this.player.anims.play(animKey, ignoreIfPlaying);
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
    const texKey = this.resolveSpriteKey(heroKey);
    if (this.textures.exists(texKey)) {
      this.player.setTexture(texKey, 0);
    }
    const targetH = (this.levelConfig && this.levelConfig.heroTargetHeight) || HERO_TARGET_H;
    fitSpriteHeight(this.player, targetH);

    const w = Math.max(24, this.player.width);
    const h = Math.max(32, this.player.height);
    const m = SPRITE_BODY_METRICS[texKey];
        if (m) {
      const hitW = Math.max(28, m.bodyW * 0.72);
      this.player.body.setSize(hitW, Math.max(20, m.bodyH));
      this.player.body.setOffset((w - hitW) / 2, m.minY);
    } else {
      const footRatio = getSpriteFootRatio(this, texKey, 0);
      const offsetY = h * 0.08;
      const boxH = Math.max(20, h * footRatio - offsetY);
      this.player.body.setSize(w * 0.36, boxH);
      this.player.body.setOffset(w * 0.32, offsetY);
    }
  }

  createPauseButtonAndModal() {
    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    this.pauseBtn = makeHDPanel(this, GAME_WIDTH - 58, 34, 104, 40, {
      topColor: '#2e1c59',
      bottomColor: '#190f33',
      borderColor: '#e9d5ff',
      borderWidth: 2,
      radius: 10,
      alpha: 0.96
    })
      .setScrollFactor(0)
      .setDepth(110)
      .setInteractive({ useHandCursor: true });

    this.pauseBtnText = makeSharpText(this, GAME_WIDTH - 58, 34, '❚❚ PAUSE', {
      fontSize: '13px', fontStyle: 'bold', color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(111);

    this.pauseBtn.on('pointerup', () => {
      if (this.isGameOver || this.isLeavingScene) return;
      sfx.init();
      sfx.blip();
      this.togglePause();
    });

    this.pauseBackdrop = this.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05040c, 0.84)
      .setScrollFactor(0)
      .setDepth(120)
      .setVisible(false);

    this.pauseBox = makeHDPanel(this, cx, cy, 386, 410, {
      topColor: '#181036',
      bottomColor: '#0c071c',
      borderColor: '#9d4edd',
      borderWidth: 2.5,
      radius: 16,
      alpha: 0.98
    })
      .setScrollFactor(0)
      .setDepth(121)
      .setVisible(false);

    this.pauseTitle = makeSharpText(this, cx, cy - 166, 'JEU EN PAUSE', {
      isTitle: true,
      fontSize: '21px',
      color: '#72efdd'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(122).setVisible(false);

    this.pauseModalElements = [this.pauseBackdrop, this.pauseBox, this.pauseTitle];
    const pauseNavItems = [];

    const makeModalButton = (y, label, topColor, bottomColor, borderColor, onClick, keepOpen = false) => {
      const btnW = 314;
      const btnH = 44;
      const btn = makeHDPanel(this, cx, y, btnW, btnH, {
        topColor,
        bottomColor,
        borderColor,
        borderWidth: 2,
        radius: 11,
        alpha: 0.98
      })
        .setScrollFactor(0)
        .setDepth(123)
        .setVisible(false)
        .setInteractive({ useHandCursor: true });
      btn.hdRadius = 11;

      const txt = makeSharpText(this, cx, y, label, {
        fontSize: '15px', fontStyle: 'bold', color: '#ffffff'
      }).setOrigin(0.5).setScrollFactor(0).setDepth(124).setVisible(false);

      const trigger = () => {
        if (!this.isPaused || this.isLeavingScene) return;
        sfx.init();
        sfx.blip();
        onClick();
      };

      btn.on('pointerup', trigger);

      this.pauseModalElements.push(btn, txt);
        pauseNavItems.push({
        rect: btn,
        text: txt,
        onActivate: trigger,
        keepOpen
      });

      return btn;
    };

    makeModalButton(cy - 106, '▶ REPRENDRE', '#3b2485', '#21134f', '#e9d5ff', () => {
      this.setPaused(false);
    });

    makeModalButton(cy - 54, '⚑ CHECKPOINT', '#194575', '#0f2947', '#72efdd', () => {
      this.setPaused(false);
      this.goToCheckpoint('Retour au checkpoint !');
    });

    makeModalButton(cy - 2, '↺ REDÉMARRER LE NIVEAU', '#7b2cbf', '#48127a', '#e0aaff', () => {
      if (this.isLeavingScene) return;
      this.setPaused(false);
      this.isLeavingScene = true;
      this.anims.resumeAll();
      this.physics.world.resume();
      this.scene.restart({ levelId: this.levelId, selectedHeroId: this.selectedHeroId });
    });

        const muteTxtRef = { obj: null };
    makeModalButton(
      cy + 50,
      sfx.bgmMuted ? '🔇 MUSIQUE : OFF' : '🔊 MUSIQUE : ON',
      '#1e3a5f', '#102036', '#72efdd',
      () => {
        const muted = sfx.toggleBGMMute();
        if (muteTxtRef.obj) {
          muteTxtRef.obj.setText(muted ? '🔇 MUSIQUE : OFF' : '🔊 MUSIQUE : ON');
        }
        syncAllMusicState(this.levelConfig);
      },
      true
    );
    muteTxtRef.obj = this.pauseModalElements[this.pauseModalElements.length - 1];

    const volTxtRef = { obj: null };
    makeModalButton(
      cy + 102,
      `🔉 VOLUME MUSIQUE : ${Math.round(sfx.bgmVolume * 100)}%`,
      '#1e3a5f', '#102036', '#a8dadc',
      () => {
        const vol = sfx.cycleBGMVolume();
        if (volTxtRef.obj) {
          volTxtRef.obj.setText(`🔉 VOLUME MUSIQUE : ${Math.round(vol * 100)}%`);
        }
        syncAllMusicState(this.levelConfig);
      },
      true
    );
    volTxtRef.obj = this.pauseModalElements[this.pauseModalElements.length - 1];


    makeModalButton(cy + 154, '✕ QUITTER', '#691b32', '#3d0e1c', '#ff758f', () => {
      if (this.isLeavingScene) return;
      this.setPaused(false);
      this.isLeavingScene = true;
      this.anims.resumeAll();
      this.physics.world.resume();
      this.time.delayedCall(20, () => {
        if (this.sys && this.sys.isActive()) {
          this.scene.start('MenuScene');
        }
      });
    });

    this.pauseNav = new GamepadMenuNavigator(this, pauseNavItems, {
      axis: 'vertical',
      initialIndex: 0,
      onBack: () => {
        if (this.isPaused && !this.isLeavingScene) {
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
        this.pauseNav.applyFocusVisuals();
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
    if (this.isGameOver || this.isLeavingScene) return;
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
      const topH = Math.min(28, z.height * 0.28);
      const midH = Math.min(44, z.height * 0.42);

      this.waterGraphics.fillStyle(0x0096c7, 0.34);
      this.waterGraphics.fillRect(z.x, z.y + 3, z.width, topH);
      this.waterGraphics.fillStyle(0x0077b6, 0.46);
      this.waterGraphics.fillRect(z.x, z.y + 3 + topH, z.width, midH);
      this.waterGraphics.fillStyle(0x023e8a, 0.62);
      this.waterGraphics.fillRect(z.x, z.y + 3 + topH + midH, z.width, Math.max(0, z.height - topH - midH - 3));

      this.waterGraphics.fillStyle(0x90e0ef, 0.06);
      for (let rx = z.x + 32; rx < z.x + z.width - 44; rx += 110) {
        const sway = Math.sin(time * 0.0014 + rx * 0.02) * 7;
        this.waterGraphics.fillTriangle(
          rx, z.y + 5,
          rx + 24, z.y + 5,
          rx + 42 + sway, z.y + z.height - 6
        );
      }

      for (let gx = z.x + 16; gx < z.x + z.width - 16; gx += 42) {
        this.waterGraphics.fillStyle(0x132743, 0.72);
        this.waterGraphics.fillEllipse(gx, z.y + z.height - 5, 14, 5);
        this.waterGraphics.fillStyle(0x48cae4, 0.22);
        this.waterGraphics.fillEllipse(gx + 14, z.y + z.height - 4, 9, 3.5);
      }

      this.waterGraphics.fillStyle(0xcaf0f8, 0.42);
      for (let bx = z.x + 28; bx < z.x + z.width - 28; bx += 74) {
        const progress = ((time * 0.03 + bx * 1.7) % Math.max(24, z.height - 14));
        const by = z.y + z.height - 10 - progress;
        const driftX = bx + Math.sin(time * 0.0035 + bx) * 3.5;
        this.waterGraphics.fillCircle(driftX, by, 1.8);
      }

      const step = 6;
      this.waterGraphics.fillStyle(0x48cae4, 0.42);
      this.waterGraphics.beginPath();
      this.waterGraphics.moveTo(z.x, z.y + 6);
      for (let wx = z.x; wx <= z.x + z.width; wx += step) {
        const wy = z.y + 1.5 + Math.sin(time * 0.0035 + wx * 0.045) * 1.3;
        this.waterGraphics.lineTo(wx, wy);
      }
      this.waterGraphics.lineTo(z.x + z.width, z.y + 6);
      this.waterGraphics.closePath();
      this.waterGraphics.fillPath();

      this.waterGraphics.lineStyle(1.5, 0x90e0ef, 0.65);
      this.waterGraphics.beginPath();
      for (let wx = z.x; wx <= z.x + z.width; wx += step) {
        const wy = z.y + 1.5 + Math.sin(time * 0.0035 + wx * 0.045) * 1.3;
        if (wx === z.x) this.waterGraphics.moveTo(wx, wy);
        else this.waterGraphics.lineTo(wx, wy);
      }
      this.waterGraphics.strokePath();
    });
  }

  createHUD() {
    const cfg = this.levelConfig;
    this.hudContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(100);

    const cardBg = makeHDPanel(this, 114, 35, 208, 52, {
      topColor: '#211642',
      bottomColor: '#100a24',
      borderColor: '#ffbe0b',
      radius: 11,
      alpha: 0.95
    });

    this.heroPortraitFrame = makeHDPanel(this, 34, 35, 40, 40, {
      topColor: '#140e29',
      bottomColor: '#080512',
      borderColor: '#72efdd',
      borderWidth: 1.8,
      radius: 8,
      gloss: false
    });

    this.heroPortrait = fitSpriteHeight(
      this.add.sprite(34, 35, 'portraits', cfg.initialPortrait || 0),
      HUD_PORTRAIT_TARGET_H
    );

    this.heroNameText = makeSharpText(this, 62, 13, cfg.hudTitle || 'TIMIO', {
      fontSize: '13px', fontStyle: 'bold', color: '#ffd166'
    });

    const heartsLabel = makeSharpText(this, 62, 34, 'VIE :', {
      fontSize: '12px', fontStyle: 'bold', color: '#ff758f'
    });

    this.heartSprites = [];
    for (let i = 0; i < this.maxLives; i++) {
      const heart = this.add.image(110 + i * 26, 40, 'heart_full').setScale(0.40);
      this.heartSprites.push(heart);
    }

    const objCenterX = 394;
    const objBg = makeHDPanel(this, objCenterX, 35, 340, 52, {
      topColor: '#211642',
      bottomColor: '#100a24',
      borderColor: '#ffbe0b',
      radius: 11,
      alpha: 0.95
    });

    const objHeader = makeSharpText(this, objCenterX, 20, '◆ OBJECTIF ◆', {
      fontSize: '10.5px', fontStyle: 'bold', color: '#ffd166'
    }).setOrigin(0.5);

    this.objectiveBg = objBg;
    this.objectiveHeader = objHeader;


    this.objectiveText = makeSharpText(this, objCenterX, 39, cfg.initialObjective || '', {
      fontSize: '12.5px', fontStyle: 'bold', color: '#ffffff',
      align: 'center',
      wordWrap: { width: 324 }
    }).setOrigin(0.5);

    const rightCenterX = 654;
    this.oxygenPanel = makeHDPanel(this, rightCenterX, 35, 168, 52, {
      topColor: '#162642',
      bottomColor: '#0b1426',
      borderColor: '#72efdd',
      radius: 11,
      alpha: 0.95
    }).setVisible(false);

    this.oxygenLabel = makeSharpText(this, rightCenterX, 17, 'OXYGÈNE', {
      fontSize: '11.5px', fontStyle: 'bold', color: '#72efdd'
    }).setOrigin(0.5).setVisible(false);

    this.oxygenBg = makeHDPanel(this, rightCenterX, 41, 140, 10, {
      topColor: '#090514',
      bottomColor: '#090514',
      borderColor: '#4a3b78',
      borderWidth: 1.5,
      radius: 5,
      gloss: false,
      innerGlow: false
    }).setVisible(false);

    this.oxygenBar = this.add.rectangle(rightCenterX - 68, 41, 136, 6, 0x72efdd)
      .setOrigin(0, 0.5).setVisible(false);

    const barWidth = 124;
    const barStartX = rightCenterX - 68;
    this.progBarStartX = barStartX;
    this.progBarMaxW = barWidth;

    this.progressPanel = makeHDPanel(this, rightCenterX, 35, 168, 52, {
      topColor: '#211642',
      bottomColor: '#100a24',
      borderColor: '#ffbe0b',
      radius: 11,
      alpha: 0.95
    }).setVisible(false);

    this.progText = makeSharpText(this, rightCenterX, 17, `${cfg.progressLabel || 'DISTANCE'} : 0%`, {
      fontSize: '11.5px', fontStyle: 'bold', color: '#ffd166'
    }).setOrigin(0.5).setVisible(false);

    this.progBarBg = makeHDPanel(this, barStartX + barWidth / 2, 41, barWidth, 8, {
      topColor: '#090514',
      bottomColor: '#090514',
      borderColor: '#4a3b78',
      borderWidth: 1.5,
      radius: 4,
      gloss: false,
      innerGlow: false
    }).setVisible(false);

    this.progBar = this.add.rectangle(barStartX, 41, 0, 6, 0x72efdd)
      .setOrigin(0, 0.5).setVisible(false);

    const isValidTex = (k) => !!(k && this.textures.exists(k) && this.textures.get(k).key !== '__MISSING');

    const startIconKey = (cfg.progressIcons && isValidTex(cfg.progressIcons.start))
      ? cfg.progressIcons.start : 'sparkle';
    const endIconKey = (cfg.progressIcons && isValidTex(cfg.progressIcons.end))
      ? cfg.progressIcons.end : 'sparkle';

    this.progIcon = this.add.image(barStartX, 41, startIconKey).setDisplaySize(22, 22).setVisible(false);
    this.progEndIcon = this.add.image(barStartX + barWidth + 12, 41, endIconKey).setDisplaySize(22, 22).setVisible(false);

    this.hudContainer.add([
      cardBg, this.heroPortraitFrame, this.heroPortrait,
      this.heroNameText, heartsLabel, ...this.heartSprites,
      objBg, objHeader, this.objectiveText,
      this.oxygenPanel, this.oxygenLabel, this.oxygenBg, this.oxygenBar,
      this.progressPanel, this.progText, this.progBarBg, this.progBar, this.progIcon, this.progEndIcon
    ]);

    if (cfg.showProgressBar) {
      this.setProgressBarVisible(true);
    }

    const nextHint = this.isMobile ? '[Touchez ▶]' : '[Clic / ESPACE / × ▶]';
    const initW = 790;
    const initH = 114;
    const initCenterY = 128;

    this.dialogueBox = this.add.container(GAME_WIDTH / 2, initCenterY).setScrollFactor(0).setDepth(105).setVisible(false);

       this.dBg = makeHDPanel(this, 0, 0, initW, initH, {
      topColor: '#191138',
      bottomColor: '#0b071a',
      borderColor: '#9d4edd',
      borderWidth: 2.5,
      radius: 15,
      alpha: 0.62,
      borderAlpha: 0.92
    });


    this.pBg = makeHDPanel(this, -342, 0, 74, 74, {
      topColor: '#251c4f',
      bottomColor: '#120d29',
      borderColor: '#72efdd',
      borderWidth: 2,
      radius: 12,
      gloss: false
    });

    this.dPortrait = fitSpriteHeight(this.add.sprite(-342, 0, 'portraits', 0), PORTRAIT_TARGET_H);

    this.dSpeaker = makeSharpText(this, -290, -45, '', {
      fontSize: '15px', fontStyle: 'bold', color: '#72efdd'
    });
    this.dText = makeSharpText(this, -290, -21, '', {
      fontSize: '13.5px', fontStyle: 'bold', color: '#ffffff',
      lineSpacing: 3,
      wordWrap: { width: 655 }
    });
    this.dNext = makeSharpText(this, 374, 41, nextHint, {
      fontSize: '12px', fontStyle: 'bold', color: '#e0cfff'
    }).setOrigin(1, 0.5);

    this.dBg.setInteractive().on('pointerup', () => {
      if (this.isPaused || this.isGameOver) return;
      sfx.init();
      sfx.blip();
      this.advanceDialogue();
    });
    this.dialogueBox.add([this.dBg, this.pBg, this.dPortrait, this.dSpeaker, this.dText, this.dNext]);
  }

    layoutDialogueBox(speakerStr, bodyStr) {
    if (!this.dialogueBox || !this.dBg || !this.dText) return;

    const cleanBody = String(bodyStr || '').trim();
    const cleanSpeaker = String(speakerStr || '').trim();
    const hasSpeaker = !!cleanSpeaker;
    const hasText = !!cleanBody;
    const hasPortrait = !!(this.dPortrait && this.dPortrait.visible);

    const longestLineLen = cleanBody
      ? cleanBody.split('\n').reduce((max, part) => Math.max(max, part.length), 0)
      : 0;
    const sampleLen = Math.max(longestLineLen, cleanSpeaker.length * 1.4);

    // Largeur ajustée au texte (arrondie au pair pour rester nette)
    const rawW = Phaser.Math.Clamp(Math.round(250 + sampleLen * 4.8), 340, 760);
    const boxW = Math.ceil(rawW / 2) * 2;

    const padX = 14;
    const padTop = 8;
    const padBottom = 8;
    const gapSpeakerText = 2;
    const gapTextHint = 4;
    const portraitBoxSize = hasPortrait ? 48 : 0;
    const gapAfterPortrait = hasPortrait ? 12 : 0;

    const textLeft = -boxW / 2 + padX + portraitBoxSize + gapAfterPortrait;
    const textMaxW = Math.max(160, boxW / 2 - textLeft - padX);

    // Styles et wordWrap appliqués AVANT de mesurer les vraies hauteurs
    if (this.dSpeaker) {
      this.dSpeaker.setVisible(hasSpeaker);
      this.dSpeaker.setFontSize('14px');
    }
    this.dText.setVisible(hasText);
    this.dText.setFontSize('13px');
    this.dText.setWordWrapWidth(textMaxW, true);

    const showHint = !!(this.dNext && this.dNext.visible);
    if (this.dNext) {
      this.dNext.setFontSize('11px');
      this.dNext.setOrigin(1, 1);
    }

    const speakerH = (this.dSpeaker && hasSpeaker)
      ? Math.ceil(this.dSpeaker.displayHeight) + (hasText ? gapSpeakerText : 0)
      : 0;
    const textH = hasText ? Math.ceil(this.dText.displayHeight) : 0;
    const hintH = showHint ? Math.ceil(this.dNext.displayHeight) : 0;
    const gapHint = (showHint && (hasSpeaker || hasText)) ? gapTextHint : 0;

    const textBlockH = speakerH + textH + gapHint + hintH;
    const contentH = Math.max(textBlockH, portraitBoxSize);
    const rawH = padTop + contentH + padBottom;
    // Arrondi au pair pour éviter le texte flou sur des demi-pixels
    const boxH = Math.ceil(rawH / 2) * 2;

    const boxTopY = 68;
    this.dialogueBox.setPosition(GAME_WIDTH / 2, boxTopY + boxH / 2);

        const panelKey = `dlg_panel_${boxW}x${boxH}`;
    createHDPanelTexture(this, panelKey, boxW, boxH, {
      topColor: '#191138',
      bottomColor: '#0b071a',
      borderColor: '#9d4edd',
      borderWidth: 2.5,
      radius: 14,
      alpha: 0.62,
      borderAlpha: 0.92
    });
    this.dBg.setTexture(panelKey);
    this.dBg.setSize(boxW, boxH);
    this.dBg.setPosition(0, 0);
    if (this.dBg.input && this.dBg.input.hitArea && typeof this.dBg.input.hitArea.setTo === 'function') {
      this.dBg.input.hitArea.setTo(0, 0, boxW, boxH);
    }

    if (this.pBg) {
      this.pBg.setVisible(hasPortrait);
      if (hasPortrait) {
        const pKey = `dlg_pbg_${portraitBoxSize}`;
        createHDPanelTexture(this, pKey, portraitBoxSize, portraitBoxSize, {
          topColor: '#251c4f',
          bottomColor: '#120d29',
          borderColor: '#72efdd',
          borderWidth: 2,
          radius: 10,
          gloss: false
        });
        this.pBg.setTexture(pKey);
        this.pBg.setPosition(-boxW / 2 + padX + portraitBoxSize / 2, 0);
      }
    }

    if (this.dPortrait && hasPortrait) {
      this.dPortrait.setPosition(-boxW / 2 + padX + portraitBoxSize / 2, 0);
      if (this.dPortrait.height > 0) {
        const targetP = Math.min(PORTRAIT_TARGET_H * 0.72, portraitBoxSize - 6);
        this.dPortrait.setScale(targetP / this.dPortrait.height);
      }
    }

    // Centre verticalement le texte si le portrait est plus grand (ex. bandeau court)
    const verticalOffset = (hasPortrait && textBlockH < portraitBoxSize)
      ? Math.floor((portraitBoxSize - textBlockH) / 2)
      : 0;
    const contentTopY = -boxH / 2 + padTop + verticalOffset;

    if (this.dSpeaker) {
      this.dSpeaker.setPosition(textLeft, contentTopY);
    }
    this.dText.setPosition(textLeft, contentTopY + speakerH);

    if (this.dNext) {
      this.dNext.setPosition(boxW / 2 - 12, boxH / 2 - padBottom);
    }
  }


  setProgressBarVisible(visible) {
    if (!this.progressPanel) return;
    this.progressPanel.setVisible(visible);
    this.progText.setVisible(visible);
    this.progBarBg.setVisible(visible);
    this.progBar.setVisible(visible);
    this.progIcon.setVisible(visible);
    this.progEndIcon.setVisible(visible);
  }

  updateLevelProgress(progress, startIconKey = null, endIconKey = null) {
    if (!this.progressPanel) return;
    if (!this.progressPanel.visible) {
      this.setProgressBarVisible(true);
    }
    const isValidTex = (k) => !!(k && this.textures.exists(k) && this.textures.get(k).key !== '__MISSING');
    if (isValidTex(startIconKey) && this.progIcon.texture.key !== startIconKey) {
      this.progIcon.setTexture(startIconKey).setDisplaySize(22, 22);
    }
    if (isValidTex(endIconKey) && this.progEndIcon.texture.key !== endIconKey) {
      this.progEndIcon.setTexture(endIconKey).setDisplaySize(22, 22);
    }

    const clamped = Phaser.Math.Clamp(progress || 0, 0, 1);
    const percent = Math.floor(clamped * 100);
    this.progText.setText(`${(this.levelConfig && this.levelConfig.progressLabel) || 'DISTANCE'} : ${percent}%`);

    const maxW = this.progBarMaxW || 124;
    const startX = this.progBarStartX || 586;
    const barW = Math.max(0, Math.min(maxW, maxW * clamped));
    this.progBar.width = barW;
    this.progIcon.x = startX + barW;
  }

   updateHeartsUI(lostIndex = -1) {
    if (!this.heartSprites) return;
    if (this._heartsBlinkActive) {
      if (this.lives > 0) {
        this.setHeartsEmptyBlink(false);
      }
      return;
    }
    this.heartSprites.forEach((heart, idx) => {
      const alive = idx < this.lives;
      heart.setTexture(alive ? 'heart_full' : 'heart_empty');
      heart.setAlpha(1);
      heart.setScale(0.40);
      if (idx === lostIndex) {
        this.tweens.add({
          targets: heart,
          scaleX: 0.56,
          scaleY: 0.56,
          duration: 130,
          yoyo: true
        });
      }
    });
  }

  setHeartsEmptyBlink(enabled) {
    if (!this.heartSprites) return;
    const shouldBlink = !!enabled;
    this._heartsBlinkActive = shouldBlink;

    if (this._heartsBlinkTimer) {
      this._heartsBlinkTimer.remove(false);
      this._heartsBlinkTimer = null;
    }

    this.heartSprites.forEach((heart) => {
      if (!heart) return;
      this.tweens.killTweensOf(heart);
      heart.setAlpha(1);
      heart.setScale(0.40);
    });

    if (!shouldBlink) {
      this.updateHeartsUI();
      return;
    }

    let alertOn = true;
    const applyBlinkFrame = () => {
      if (!this.heartSprites) return;
      const texKey = (alertOn && this.textures.exists('heart_empty_alert'))
        ? 'heart_empty_alert'
        : 'heart_empty';
      this.heartSprites.forEach((heart) => {
        if (!heart) return;
        heart.setTexture(texKey);
        heart.setScale(alertOn ? 0.45 : 0.40);
        heart.setAlpha(alertOn ? 1 : 0.55);
      });
    };

    applyBlinkFrame();
    this._heartsBlinkTimer = this.time.addEvent({
      delay: 360,
      loop: true,
      callback: () => {
        if (!this.sys || !this.sys.isActive() || this.isPaused) return;
        alertOn = !alertOn;
        applyBlinkFrame();
      }
    });
  }


    triggerLevelGameOver() {
    if (this.isGameOver) return;
    this.isGameOver = true;
    this.isClimbing = false;
    this.dialogueActive = false;
    if (this.dialogueBox) this.dialogueBox.setVisible(false);

    this.resetJoystick();
    controls.left = false;
    controls.right = false;
    controls.up = false;
    controls.down = false;

    sfx.gameOver();
    this.cameras.main.shake(360, 0.018);
    this.physics.world.pause();
    this.anims.pauseAll();

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    const backdrop = this.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x05040c, 0.86)
      .setScrollFactor(0).setDepth(130);

    const panel = makeHDPanel(this, cx, cy, 504, 250, {
      topColor: '#260e38',
      bottomColor: '#12061c',
      borderColor: '#ff3b5c',
      borderWidth: 2.8,
      radius: 16,
      alpha: 0.98
    }).setScrollFactor(0).setDepth(131);

    const titleTxt = makeSharpText(this, cx, cy - 78, 'PLUS DE VIES !', {
      isTitle: true,
      fontSize: '27px',
      color: '#ff595e'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(132);

    const bodyTxt = makeSharpText(this, cx, cy - 22, 'Tu as perdu tes 3 cœurs...\nAppuie sur × ou clique pour recommencer.', {
      fontSize: '15px', fontStyle: 'bold', color: '#ffffff',
      align: 'center', lineSpacing: 6
    }).setOrigin(0.5).setScrollFactor(0).setDepth(132);

    const btnW = 330;
    const btnH = 52;
    const btnY = cy + 62;
    const restartBtn = makeHDPanel(this, cx, btnY, btnW, btnH, {
      topColor: '#8338ec',
      bottomColor: '#4c1182',
      borderColor: '#f3d9fa',
      borderWidth: 2.2,
      radius: 13,
      alpha: 0.98
    })
      .setScrollFactor(0)
      .setDepth(133)
      .setInteractive({ useHandCursor: true });
    restartBtn.hdRadius = 13;

    const restartTxt = makeSharpText(this, cx, btnY, '↺ RECOMMENCER LE NIVEAU', {
      fontSize: '16px', fontStyle: 'bold', color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(134);

    this.gameOverElements = [backdrop, panel, titleTxt, bodyTxt, restartBtn, restartTxt];

    const confirmRestart = () => {
      if (this.isLeavingScene) return;
      this.isLeavingScene = true;
      this.isGameOver = false;
      restartBtn.disableInteractive();

      if (this.gameOverNav) {
        this.gameOverNav.destroy();
        this.gameOverNav = null;
      }
      if (Array.isArray(this.gameOverElements)) {
        this.gameOverElements.forEach((el) => {
          if (el && el.destroy) el.destroy();
        });
        this.gameOverElements = [];
      }

      sfx.init();
      sfx.blip();
      this.anims.resumeAll();
      this.physics.world.resume();
      this.scene.restart({ levelId: this.levelId, selectedHeroId: this.selectedHeroId });
    };

    restartBtn.on('pointerup', confirmRestart);
    this.input.keyboard.once('keydown-ENTER', confirmRestart);
    this.input.keyboard.once('keydown-SPACE', confirmRestart);

    this.gameOverNav = new GamepadMenuNavigator(this, [
      { rect: restartBtn, text: restartTxt, onActivate: confirmRestart }
    ]);
    this.gameOverNav.resetInputLatch();
  }

  triggerGameOver() {
    this.triggerLevelGameOver();
  }

    goToCheckpoint(msg) {
    if (this.isGameOver) return;
    this.isClimbing = false;
    this.actionAnimLock = false;
    if (this.dialogueActive) {
      this.dialogueActive = false;
      this.dialogueQueue = [];
      this.onDialogueComplete = null;
      if (this.dialogueBox) this.dialogueBox.setVisible(false);
    }
    if (this.player && this.player.body) {
      this.player.body.setGravityY(0);
    }
    this.player.setPosition(this.checkpoint.x, this.checkpoint.y);
    this.player.setVelocity(0, 0);
    this.lastSafePosition = { x: this.checkpoint.x, y: this.checkpoint.y };
    this.oxygen = 100;
    this.updateOxygenUI(false);
    if (this.objectiveText) this.objectiveText.setText(msg);
    this.cameras.main.shake(180, 0.008);
    if (typeof this.levelConfig.onRespawn === 'function') {
      this.levelConfig.onRespawn(this, msg);
    }
  }


  respawnAtCheckpoint(msg, options = {}) {
    if (this.isGameOver) return;

    const cfgOpts = typeof options === 'boolean' ? {} : (options || {});
    const isHazardReset = !!cfgOpts.repositionSafe;

    if (!isHazardReset && this.time.now < this.invulnerableUntil) return;
    this.invulnerableUntil = this.time.now + 1800;

    this.lives = Math.max(0, this.lives - 1);
    this.updateHeartsUI(this.lives);

    if (this.lives <= 0) {
      this.triggerLevelGameOver();
      return;
    }

    sfx.hurt();
    this.cameras.main.shake(220, 0.012);

    this.tweens.killTweensOf(this.player);
    this.player.setAlpha(1);
    this.tweens.add({
      targets: this.player,
      alpha: 0.3,
      duration: 100,
      yoyo: true,
      repeat: 8,
      onComplete: () => { if (this.player) this.player.setAlpha(1); }
    });

    if (isHazardReset) {
      this.isClimbing = false;
      this.player.body.setGravityY(0);
      const safeX = (this.lastSafePosition && this.lastSafePosition.x) || this.checkpoint.x;
      const safeY = (this.lastSafePosition && this.lastSafePosition.y) || this.checkpoint.y;
      this.player.setPosition(safeX, safeY - 6);
      this.player.setVelocity(0, 0);
      this.oxygen = 100;
      this.updateOxygenUI(false);
    } else {
      const knockDir = this.player.flipX ? 1 : -1;
      this.player.setVelocity(knockDir * 170, -190);
    }

    const livesTag = ` (${this.lives} ${this.lives > 1 ? 'vies' : 'vie'})`;
    this.objectiveText.setText(`${msg}${livesTag}`);
  }

      applyDialoguePortrait(speaker, portraitFrame, portraitKey, noPortrait = false) {
    if (!this.dPortrait) return;
    const cleanSpeaker = String(speaker || '').trim();
    const s = cleanSpeaker.toLowerCase();

    if (noPortrait || cleanSpeaker === '•') {
      this.dPortrait.setVisible(false);
      if (this.pBg) this.pBg.setVisible(false);
      return;
    }

    this.dPortrait.setVisible(true);
    if (this.pBg) this.pBg.setVisible(true);

    if (s.includes('nyxara') && this.textures.exists('l4_nyxara_portrait') && this.textures.get('l4_nyxara_portrait').key !== '__MISSING') {
      this.dPortrait.setTexture('l4_nyxara_portrait');
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
      return;
    }
    if (portraitKey && this.textures.exists(portraitKey) && this.textures.get(portraitKey).key !== '__MISSING') {
      this.dPortrait.setTexture(portraitKey);
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
      return;
    }
    if ((s.includes('grand ma') || s.includes('grand_ma')) && this.textures.exists('grand_maitre')) {
      this.dPortrait.setTexture('grand_maitre');
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
    } else if (s.includes('griffin') && this.textures.exists('griffin_portrait')) {
      this.dPortrait.setTexture('griffin_portrait');
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
    } else if (s.includes('iseult') && this.textures.exists('iseult_portrait')) {
      this.dPortrait.setTexture('iseult_portrait');
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
    } else if (s.includes('catalina') && this.textures.exists('catalina_portrait')) {
      this.dPortrait.setTexture('catalina_portrait');
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
    } else if (speaker === 'OCTAVIUS' && this.textures.exists('octavius_portrait')) {
      this.dPortrait.setTexture('octavius_portrait');
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
    } else if (s.includes('galath') && this.textures.exists('portraits')) {
      this.dPortrait.setTexture('portraits', 1);
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
    } else if ((s.includes('célès') || s.includes('celes')) && this.textures.exists('portraits')) {
      this.dPortrait.setTexture('portraits', 2);
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
    } else if (s.includes('timio') && this.textures.exists('portraits')) {
      this.dPortrait.setTexture('portraits', 0);
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
    } else if (portraitFrame !== undefined && portraitFrame !== null && this.textures.exists('portraits')) {
      this.dPortrait.setTexture('portraits', portraitFrame);
      fitSpriteHeight(this.dPortrait, PORTRAIT_TARGET_H);
    }
  }


  showBanterBanner(speaker, portraitFrame, color, text, duration = 2600, portraitKey = null) {
    if (!this.dialogueBox || !this.dSpeaker || !this.dText) return;
    if (this.banterTimer) {
      this.banterTimer.remove(false);
      this.banterTimer = null;
    }
    this.dSpeaker.setText(speaker).setColor(color || '#72efdd');
    this.dText.setText(text);
    this.applyDialoguePortrait(speaker, portraitFrame, portraitKey);
    this.dNext.setVisible(false);
    this.layoutDialogueBox(speaker, text);
    this.dialogueBox.setVisible(true);

    this.banterTimer = this.time.delayedCall(duration, () => {
      this.banterTimer = null;
      this.dNext.setVisible(true);
      if (!this.dialogueActive && this.dialogueBox) {
        this.dialogueBox.setVisible(false);
      }
    });
  }

  createPlatformControls() {
    const uiDepth = 55;
    this.idleBtnAlpha = 0.65;
    this.actionButtons = [];
    this.joystickPointerId = null;

        if (!this.isMobile) {
      const hintText = '× Saut | □ Attaque | ○ Spécial | △ Ultime';
      this.controlsHintText = makeSharpText(this, GAME_WIDTH - 10, GAME_HEIGHT - 20, hintText, {
        fontSize: '12px', fontStyle: 'bold', color: '#f2ebff'
      }).setOrigin(0.5).setScrollFactor(0).setDepth(uiDepth + 1);

      const barH = 26;
      const rawW = Math.ceil(this.controlsHintText.displayWidth) + 24;
      const barW = Math.ceil(rawW / 2) * 2;
      const centerX = (GAME_WIDTH - 10) - barW / 2;
      const centerY = GAME_HEIGHT - 20;

      this.controlsHintBg = makeHDPanel(this, centerX, centerY, barW, barH, {
        key: `controls_hint_${barW}x${barH}`,
        topColor: '#181133',
        bottomColor: '#090617',
        borderColor: '#7b2cbf',
        borderWidth: 1.5,
        radius: 9,
        alpha: 0.90,
        gloss: false
      }).setScrollFactor(0).setDepth(uiDepth);

      this.controlsHintText.setPosition(centerX, centerY);
      return;
    }

    const joyX = 88;
    const joyY = GAME_HEIGHT - 64;
    this.joystickRadius = 42;
    this.joystickHitRadius = 74;

    this.joystickBase = this.add.circle(joyX, joyY, this.joystickRadius, 0x241748, 0.58)
      .setScrollFactor(0).setDepth(uiDepth)
      .setStrokeStyle(2.5, 0xc4b0ff, 0.85);

    this.joystickThumb = this.add.circle(joyX, joyY, 19, 0x9d4edd, 0.9)
      .setScrollFactor(0).setDepth(uiDepth + 1)
      .setStrokeStyle(2, 0xffffff, 0.9);

    this.actionButtons = [
      { id: 'jump', x: GAME_WIDTH - 154, y: GAME_HEIGHT - 52, r: 34, hitR: 50, label: 'SAUT', color: 0x0077b6 },
      { id: 'action', x: GAME_WIDTH - 58, y: GAME_HEIGHT - 58, r: 34, hitR: 50, label: 'ACTION', color: 0x7b2cbf }
    ];

    this.actionButtons.forEach(btn => {
      btn.circle = this.add.circle(btn.x, btn.y, btn.r, btn.color, this.idleBtnAlpha)
        .setScrollFactor(0).setDepth(uiDepth)
        .setStrokeStyle(2.5, 0xffffff, 0.85);

      btn.txt = makeSharpText(this, btn.x, btn.y, btn.label, {
        fontSize: '12.5px',
        fontStyle: 'bold',
        color: '#ffffff',
        align: 'center'
      }).setOrigin(0.5).setScrollFactor(0).setDepth(uiDepth + 1).setAlpha(1);
    });

    this.actionBtn = this.actionButtons.find(b => b.id === 'action');
    this.touchControlsHidden = false;
    this.actionBtnDesiredVisible = !!this.levelConfig.showActionOnStart;
    this.setActionButtonVisible(this.actionBtnDesiredVisible);

    const initialPad = this.getActiveNativeGamepad();
    this.lastGamepadConnected = !!initialPad;
    if (initialPad) {
      this.setTouchControlsHidden(true);
    }

    this.input.on('pointerdown', (pointer) => {
      if (this.isPaused || this.isGameOver) return;
      sfx.init();

      const px = pointer.x / RENDER_SCALE;
      const py = pointer.y / RENDER_SCALE;

      if (this.dialogueActive) {
        const hitAction = this.actionButtons.some(b => b.circle.visible && Phaser.Math.Distance.Between(px, py, b.x, b.y) <= b.hitR);
        const hitBox = Math.abs(px - GAME_WIDTH / 2) < 400 && Math.abs(py - this.dialogueBox.y) < 70;
        if (hitAction || hitBox) {
          sfx.blip();
          this.advanceDialogue();
          return;
        }
      }

      if (!this.touchControlsHidden && this.joystickPointerId === null && pointer.x < GAME_WIDTH * 0.48) {
        const distJoy = Phaser.Math.Distance.Between(px, py, this.joystickBase.x, this.joystickBase.y);
        if (distJoy <= this.joystickHitRadius) {
          this.joystickPointerId = pointer.id;
          this.updateJoystickFromPointer(pointer);
        }
      }

      this.actionButtons.forEach(btn => {
        if (btn.circle.visible) {
          const dist = Phaser.Math.Distance.Between(px, py, btn.x, btn.y);
          if (dist <= btn.hitR) {
            btn.circle.setAlpha(0.95);
            this.time.delayedCall(120, () => btn.circle.setAlpha(this.idleBtnAlpha));
            if (btn.id === 'jump') controls.jumpJustPressed = true;
            if (btn.id === 'action') controls.actionJustPressed = true;
          }
        }
      });
    });

    this.input.on('pointerup', (pointer) => {
      if (pointer.id === this.joystickPointerId) {
        this.resetJoystick();
        controls.left = false;
        controls.right = false;
        controls.up = false;
        controls.down = false;
      }
    });
  }

    updateJoystickFromPointer(pointer) {
    const dx = (pointer.x / RENDER_SCALE) - this.joystickBase.x;
    const dy = (pointer.y / RENDER_SCALE) - this.joystickBase.y;
    const dist = Math.hypot(dx, dy);
    const maxDist = this.joystickRadius - 8;

    if (dist > 0) {
      const clampedDist = Math.min(dist, maxDist);
      const angle = Math.atan2(dy, dx);
      this.joystickThumb.setPosition(
        this.joystickBase.x + Math.cos(angle) * clampedDist,
        this.joystickBase.y + Math.sin(angle) * clampedDist
      );
    } else {
      this.joystickThumb.setPosition(this.joystickBase.x, this.joystickBase.y);
    }

    const deadzone = 12;
    controls.left = dx < -deadzone;
    controls.right = dx > deadzone;
    controls.up = dy < -deadzone;
    controls.down = dy > deadzone;
  }

    setActionButtonVisible(visible) {
    this.actionBtnDesiredVisible = !!visible;
    if (!this.actionBtn) return;
    const shouldShow = this.actionBtnDesiredVisible && !this.touchControlsHidden;
    this.actionBtn.circle.setVisible(shouldShow);
    this.actionBtn.txt.setVisible(shouldShow);
  }

  setTouchControlsHidden(hidden) {
    this.touchControlsHidden = !!hidden;

    if (this.touchControlsHidden) {
      this.resetJoystick();
      controls.left = false;
      controls.right = false;
      controls.up = false;
      controls.down = false;
    }

    if (this.joystickBase) this.joystickBase.setVisible(!this.touchControlsHidden);
    if (this.joystickThumb) this.joystickThumb.setVisible(!this.touchControlsHidden);

    if (Array.isArray(this.actionButtons)) {
      this.actionButtons.forEach(btn => {
        const show = !this.touchControlsHidden && (btn.id === 'action' ? !!this.actionBtnDesiredVisible : true);
        if (btn.circle) btn.circle.setVisible(show);
        if (btn.txt) btn.txt.setVisible(show);
      });
    }
  }


    pollHeldTouchButtons() {
    if (!this.isMobile || this.touchControlsHidden) {
      if (this.joystickPointerId !== null) this.resetJoystick();
      controls.left = false;
      controls.right = false;
      controls.up = false;
      controls.down = false;
      return;
    }

    if (this.isPaused || this.isGameOver) {
      this.resetJoystick();
      controls.left = false;
      controls.right = false;
      controls.up = false;
      controls.down = false;
      return;
    }

    const pointers = [
      this.input.activePointer,
      this.input.pointer1,
      this.input.pointer2,
      this.input.pointer3
    ].filter(p => p && p.isDown);

    const activeStick = pointers.find(p => p.id === this.joystickPointerId);
    if (activeStick) {
      this.updateJoystickFromPointer(activeStick);
    } else {
      if (this.joystickPointerId !== null) {
        this.resetJoystick();
      }
      controls.left = false;
      controls.right = false;
      controls.up = false;
      controls.down = false;
    }
  }

  getActiveNativeGamepad() {
    if (!navigator || typeof navigator.getGamepads !== 'function') return null;
    const list = navigator.getGamepads();
    if (!list) return null;
    let fallback = null;
    for (let i = 0; i < list.length; i++) {
      const gp = list[i];
      if (!gp || !gp.connected) continue;
      if (gp.buttons && gp.buttons.length >= 10) return gp;
      if (!fallback) fallback = gp;
    }
    return fallback;
  }

    layoutControlsHintBar() {
    if (!this.controlsHintBg || !this.controlsHintText) return;
    const barH = 26;
    const rawW = Math.ceil(this.controlsHintText.displayWidth) + 24;
    const barW = Math.ceil(rawW / 2) * 2;
    const panelKey = `controls_hint_${barW}x${barH}`;

    createHDPanelTexture(this, panelKey, barW, barH, {
      topColor: '#181133',
      bottomColor: '#090617',
      borderColor: '#7b2cbf',
      borderWidth: 1.5,
      radius: 9,
      alpha: 0.90,
      gloss: false
    });

        const centerX = (GAME_WIDTH - 10) - barW / 2;
    const centerY = GAME_HEIGHT - 20;
    this.controlsHintBg.setTexture(panelKey);
    this.controlsHintBg.setSize(barW, barH);
    this.controlsHintBg.setPosition(centerX, centerY);
    this.controlsHintText.setPosition(centerX, centerY);
    const show = !this.controlsHintForcedHidden;
    this.controlsHintBg.setVisible(show);
    this.controlsHintText.setVisible(show);
  }

  setControlsHintVisible(visible) {
    const show = !!visible;
    this.controlsHintForcedHidden = !show;
    if (this.controlsHintBg) this.controlsHintBg.setVisible(show);
    if (this.controlsHintText) this.controlsHintText.setVisible(show);
  }


  pollGamepad() {

    const pad = this.getActiveNativeGamepad();
    const isConnected = !!pad;

      if (isConnected !== this.lastGamepadConnected) {
      this.lastGamepadConnected = isConnected;
      if (this.isMobile) {
        this.setTouchControlsHidden(isConnected);
      }
      if (this.controlsHintText) {
        this.controlsHintText.setText('× Saut | □ Attaque | ○ Spécial | △ Ultime');
        this.layoutControlsHintBar();
      }
    }


        if (!pad) {
      this.prevPadA = false;
      this.prevPadX = false;
      this.prevPadB = false;
      this.prevPadY = false;
      this.prevPadStart = false;
      if (this.isGameOver && this.gameOverNav) {
        this.gameOverNav.update();
      } else if (this.isPaused && this.pauseNav && !this._heroModalCleanup) {
        this.pauseNav.update({
          up: this.cursors && this.cursors.up.isDown,
          down: this.cursors && this.cursors.down.isDown,
          confirm: this.cursors && this.cursors.space.isDown
        });
      }
      return;
    }

    const isBtnDown = (index) => {
      const btn = pad.buttons && pad.buttons[index];
      return !!(btn && (btn.pressed || btn.value > 0.5));
    };

    const startDown = isBtnDown(9) || isBtnDown(16);
    const startJustPressed = startDown && !this.prevPadStart;
    this.prevPadStart = startDown;

    // Croix (0) = Saut / Valider, Rond (1) & Carré (2) = Action / Spéciale, Triangle (3) = Ultime
    const jumpDown = isBtnDown(0);
    const actionDown = isBtnDown(2) || isBtnDown(1);
    const ultDown = isBtnDown(3);

    if (this.isGameOver) {
      if (this.gameOverNav) this.gameOverNav.update();
      this.prevPadA = jumpDown;
      this.prevPadX = actionDown;
      this.prevPadY = ultDown;
      return;
    }

        if (this._heroModalCleanup) {
      this.prevPadA = jumpDown;
      this.prevPadX = actionDown;
      this.prevPadY = ultDown;
      return;
    }


    if (startJustPressed) {
      sfx.init();
      sfx.blip();
      this.togglePause();
    }

    if (this.isPaused) {
      if (this.pauseNav) {
        this.pauseNav.update({
          up: this.cursors && this.cursors.up.isDown,
          down: this.cursors && this.cursors.down.isDown,
          confirm: this.cursors && this.cursors.space.isDown
        });
      }
      this.prevPadA = jumpDown;
      this.prevPadX = actionDown;
      this.prevPadY = ultDown;
      return;
    }

    const deadzone = 0.25;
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


    if (axisX < -deadzone || isBtnDown(14) || povLeft) controls.left = true;
    if (axisX > deadzone || isBtnDown(15) || povRight) controls.right = true;
    if (axisY < -deadzone || isBtnDown(12) || povUp) controls.up = true;
    if (axisY > deadzone || isBtnDown(13) || povDown) controls.down = true;

    if (jumpDown && !this.prevPadA) {
      sfx.init();
      if (this.dialogueActive) { sfx.blip(); this.advanceDialogue(); }
      else controls.jumpJustPressed = true;
    }

    if (actionDown && !this.prevPadX) {
      sfx.init();
      if (this.dialogueActive) { sfx.blip(); this.advanceDialogue(); }
      else controls.actionJustPressed = true;
    }

    if (ultDown && !this.prevPadY) {
      sfx.init();
      if (!this.dialogueActive) controls.ultimateJustPressed = true;
    }

    this.prevPadA = jumpDown;
    this.prevPadX = actionDown;
    this.prevPadY = ultDown;
  }

  setupKeyboard() {
    this.cursors = this.input.keyboard.createCursorKeys();

      const onPauseKey = () => {
      if (this.isGameOver || this._heroModalCleanup) return;
      sfx.init();
      sfx.blip();
      this.togglePause();
    };
    const onSpaceKey = () => {
      if (this.isPaused || this.isGameOver || this._heroModalCleanup) return;
      sfx.init();
      if (this.dialogueActive) { sfx.blip(); this.advanceDialogue(); }
      else controls.jumpJustPressed = true;
    };
    const onActionKey = () => {
      if (this.isPaused || this.isGameOver || this._heroModalCleanup) return;
      sfx.init();
      if (this.dialogueActive) { sfx.blip(); this.advanceDialogue(); }
      else controls.actionJustPressed = true;
    };
    const onUltimateKey = () => {
      if (this.isPaused || this.isGameOver || this._heroModalCleanup) return;
      sfx.init();
      if (!this.dialogueActive) controls.ultimateJustPressed = true;
    };

    this.input.keyboard.on('keydown-ESC', onPauseKey);
    this.input.keyboard.on('keydown-P', onPauseKey);
    this.input.keyboard.on('keydown-SPACE', onSpaceKey);
    this.input.keyboard.on('keydown-E', onActionKey);
    this.input.keyboard.on('keydown-F', onUltimateKey);

    this.events.once('shutdown', () => {
      this.input.keyboard.off('keydown-ESC', onPauseKey);
      this.input.keyboard.off('keydown-P', onPauseKey);
      this.input.keyboard.off('keydown-SPACE', onSpaceKey);
      this.input.keyboard.off('keydown-E', onActionKey);
      this.input.keyboard.off('keydown-F', onUltimateKey);
    });
  }

  startDialogue(lines, onComplete) {
    if (this.banterTimer) {
      this.banterTimer.remove(false);
      this.banterTimer = null;
    }
    this.dNext.setVisible(true);
    this.dialogueActive = true;
    this.dialogueQueue = [...lines];
    this.onDialogueComplete = onComplete || null;
    this.player.setVelocityX(0);
    this.playHeroAnim('idle', true);
    if (typeof this.levelConfig.onDialogueStart === 'function') {
      this.levelConfig.onDialogueStart(this);
    }
    this.advanceDialogue();
  }

  advanceDialogue() {
    if (this.dialogueQueue.length === 0) {
      this.dialogueActive = false;
      this.dialogueBox.setVisible(false);
      if (this.levelState) {
        this.levelState.dialogueEndedAt = this.time ? this.time.now : performance.now();
        this.levelState.prevFirePad = true;
      }
      if (this.onDialogueComplete) {
        const cb = this.onDialogueComplete;
        this.onDialogueComplete = null;
        cb();
      }
      return;
    }
    const current = this.dialogueQueue.shift();
    const speaker = current.speaker || '';
    const text = current.text || '';
    this.dSpeaker.setText(speaker).setColor(current.color || '#72efdd');
    this.dText.setText(text);
    this.applyDialoguePortrait(speaker, current.portraitFrame, current.portraitKey, !!current.noPortrait);
    this.layoutDialogueBox(speaker, text);
    this.dialogueBox.setVisible(true);
  }

  update(time, delta) {
    this.pollHeldTouchButtons();
    this.pollGamepad();

    if (this.isPaused || this.isGameOver || this.isLeavingScene) {
      this.resetJustPressed();
      return;
    }

    const camX = this.cameras.main.scrollX;
    if (this.bgCave) this.bgCave.tilePositionX = camX * 0.35;

    this.drawAnimatedWater(time);

    if (this.dialogueActive) {
      if (typeof this.levelConfig.onUpdate === 'function') {
        this.levelConfig.onUpdate(this, time, delta, true);
      }
      this.updateDarknessMask();
      this.resetJustPressed();
      return;
    }

    if (this.levelConfig.customMovement) {
      if (typeof this.levelConfig.onUpdate === 'function') {
        this.levelConfig.onUpdate(this, time, delta, false);
      }
      if (controls.actionJustPressed && typeof this.levelConfig.onAction === 'function') {
        this.levelConfig.onAction(this);
      }
      if (controls.ultimateJustPressed && typeof this.levelConfig.onUltimate === 'function') {
        this.levelConfig.onUltimate(this);
      }
      this.updateDarknessMask();
      this.resetJustPressed();
      return;
    }

    if (this.climbCooldown > 0) this.climbCooldown -= delta;

    const left = controls.left || this.cursors.left.isDown;
    const right = controls.right || this.cursors.right.isDown;
    const upHeld = controls.up || this.cursors.up.isDown;

    const onLadder = this.ladderZone && this.ladderZone.contains(this.player.x, this.player.y + 8);
    const wantsClimbUp = upHeld || controls.jumpJustPressed;
    const wantsClimbDown = controls.down || (this.cursors && this.cursors.down.isDown);

    if (onLadder && this.climbCooldown <= 0 && (wantsClimbUp || wantsClimbDown)) {
      this.isClimbing = true;
    } else if (!onLadder) {
      this.isClimbing = false;
    }

    const isUnderwater = !this.isClimbing && this.waterZones.some(z => z.contains(this.player.x, this.player.y + 4));
    if (isUnderwater && !this.wasUnderwater) {
      sfx.splash();
      this.spawnSplashParticles(this.player.x, this.floorY - 4);
    }
    this.wasUnderwater = isUnderwater;

    if (!isUnderwater && !this.isClimbing && this.player.body.blocked.down && this.player.y <= this.floorY - 12) {
      this.lastSafePosition = { x: this.player.x, y: this.player.y };
    }

    let isMoving = false;

    if (this.isClimbing) {
      this.player.body.setGravityY(-900);
      this.player.setVelocityX(0);
      this.player.setFlipX(false);

      if (typeof this.ladderCenterX === 'number') {
        const diffX = this.ladderCenterX - this.player.x;
        if (Math.abs(diffX) > 1) {
          this.player.x += diffX * 0.35;
        } else {
          this.player.x = this.ladderCenterX;
        }
      }

      if (wantsClimbUp) {
        this.player.setVelocityY(-195);
        isMoving = true;
        if (Math.random() < 0.14) sfx.climb();
      } else if (wantsClimbDown) {
        this.player.setVelocityY(195);
        isMoving = true;
      } else {
        this.player.setVelocityY(0);
      }

      const topExit = this.ladderTopExit || { x: (this.ladderCenterX || this.player.x) + 46, y: this.floorY - 164 };
      const topThreshold = typeof this.ladderTopY === 'number' ? this.ladderTopY : (this.floorY - 126);

      if (this.player.y <= topThreshold) {
        this.isClimbing = false;
        this.climbCooldown = 420;
        this.player.body.setGravityY(0);
        this.player.setPosition(topExit.x, topExit.y);
        this.player.setVelocity(0, 0);
        isMoving = false;
      } else if (wantsClimbDown && this.player.body.blocked.down) {
        this.isClimbing = false;
        this.climbCooldown = 300;
        this.player.body.setGravityY(0);
        this.player.setVelocityY(0);
      } else if ((left || right) && !wantsClimbUp && !wantsClimbDown) {
        this.isClimbing = false;
        this.climbCooldown = 280;
        this.player.body.setGravityY(0);
        this.player.setVelocityY(0);
      }
    } else if (isUnderwater) {
      this.player.body.setGravityY(-650);
      const swimSpeed = 175;
      if (left) { this.player.setVelocityX(-swimSpeed); this.player.setFlipX(true); isMoving = true; }
      else if (right) { this.player.setVelocityX(swimSpeed); this.player.setFlipX(false); isMoving = true; }
      else { this.player.setVelocityX(this.player.body.velocity.x * 0.9); }

      if (controls.jumpJustPressed) {
        sfx.swim();
        this.player.setVelocityY(-270);
        this.spawnBubble(this.player.x, this.player.y - 12);
      }

      this.oxygen = Math.max(0, this.oxygen - delta * 0.014);
      this.updateOxygenUI(true);
      if (this.oxygen <= 0) {
        this.respawnAtCheckpoint("L'eau est glacée ! Tu as manqué d'air...", { repositionSafe: true });
      }
        } else if (this.levelState && this.levelState.isKnockingBack) {
      this.player.body.setGravityY(0);
      this.player.setVelocityX(0);
    } else {
      this.player.body.setGravityY(0);

      const runSpeed = this.currentAct === 2 ? 250 : 225;
      if (left) { this.player.setVelocityX(-runSpeed); this.player.setFlipX(true); isMoving = true; }
      else if (right) { this.player.setVelocityX(runSpeed); this.player.setFlipX(false); isMoving = true; }
      else { this.player.setVelocityX(0); }

      if (controls.jumpJustPressed && this.player.body.blocked.down) {
        sfx.jump();
        this.player.setVelocityY(-485);
      }

      if (this.oxygen < 100) {
        this.oxygen = Math.min(100, this.oxygen + delta * 0.05);
        this.updateOxygenUI(this.oxygen < 99.5);
      } else {
        this.updateOxygenUI(false);
      }
    }

    if (!this.actionAnimLock) {
      if (this.isClimbing) {
        this.playHeroAnim(isMoving ? 'run' : 'idle', true);
     } else if (!this.player.body.blocked.down && !isUnderwater) {
        this.playHeroAnim('jump', true);
      } else if (isMoving) {
        this.playHeroAnim('run', true);
      } else {
        this.playHeroAnim('idle', true);
      }
    }

    if (this.player.y > this.floorY + 26 && !isUnderwater && !this.isClimbing) {
      this.respawnAtCheckpoint("Attention au gouffre !", { repositionSafe: true });
    }

    if (typeof this.levelConfig.onUpdate === 'function') {
      this.levelConfig.onUpdate(this, time, delta, false);
    }

    if (controls.actionJustPressed) {
      const nearbyObj = this.interactables.find(obj =>
        Phaser.Math.Distance.Between(this.player.x, this.player.y, obj.x, obj.y) < 95
      );
      if (nearbyObj && typeof nearbyObj.onInteract === 'function') {
        nearbyObj.onInteract();
      } else if (typeof this.levelConfig.onAction === 'function') {
        this.levelConfig.onAction(this);
      }
    }

    if (controls.ultimateJustPressed) {
      if (typeof this.levelConfig.onUltimate === 'function') {
        this.levelConfig.onUltimate(this);
      } else {
        sfx.locked();
        this.objectiveText.setText("Pouvoir Ultime (F / △) : pas encore éveillé !");
      }
    }

    this.updateDarknessMask();
    this.resetJustPressed();
  }

  resetJustPressed() {
    controls.jumpJustPressed = false;
    controls.actionJustPressed = false;
    controls.ultimateJustPressed = false;
  }

  updateOxygenUI(visible) {
    if (!this.oxygenPanel) return;
    this.oxygenPanel.setVisible(visible);
    this.oxygenBg.setVisible(visible);
    this.oxygenBar.setVisible(visible);
    this.oxygenLabel.setVisible(visible);
    if (visible) this.oxygenBar.width = 136 * (this.oxygen / 100);
  }

  spawnBubble(x, y) {
    const b = this.add.image(x, y - 10, 'sparkle').setDepth(16);
    this.tweens.add({
      targets: b, y: y - 50, alpha: 0, duration: 600,
      onComplete: () => b.destroy()
    });
  }

  spawnSplashParticles(x, y) {
    for (let i = 0; i < 8; i++) {
      const p = this.add.image(x, y, 'sparkle').setDepth(16);
      this.tweens.add({
        targets: p,
        x: x + Phaser.Math.Between(-35, 35),
        y: y - Phaser.Math.Between(15, 45),
        alpha: 0,
        duration: 450,
        onComplete: () => p.destroy()
      });
    }
  }

         updateDarknessMask() {
    if (!this.caveDarkOverlay || !this.caveDarkCtx || !this.caveDarkTex) return;

    const useDarkness = typeof this.levelConfig.hasDarkness === 'function'
      ? this.levelConfig.hasDarkness(this)
      : !!this.levelConfig.hasDarkness;

    if (!useDarkness || !this.player) {
      this.caveDarkOverlay.setVisible(false);
      return;
    }

    const cam = this.cameras.main;
    const view = cam.worldView;
    const viewW = (view && view.width > 0) ? view.width : GAME_WIDTH;
    const viewH = (view && view.height > 0) ? view.height : GAME_HEIGHT;
    const viewX = (view && Number.isFinite(view.x)) ? view.x : cam.scrollX;
    const viewY = (view && Number.isFinite(view.y)) ? view.y : cam.scrollY;

    // Position de Timio ramenée dans le repère 854x480 du canvas de masque
    const px = ((this.player.x - viewX) / viewW) * GAME_WIDTH;
    const py = ((this.player.y - viewY) / viewH) * GAME_HEIGHT;
    const dir = this.player.flipX ? -1 : 1;

    const ctx = this.caveDarkCtx;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    ctx.fillStyle = 'rgba(5, 4, 13, 0.90)';
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    ctx.globalCompositeOperation = 'destination-out';

    // 1) Halo radial centré directement sur Timio
    const haloR = 115;
    const haloGrad = ctx.createRadialGradient(px, py - 6, 12, px, py - 6, haloR);
    haloGrad.addColorStop(0, 'rgba(0, 0, 0, 0.98)');
    haloGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.72)');
    haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(px, py - 6, haloR, 0, Math.PI * 2);
    ctx.fill();

        // 2) Faisceau doux (pas de bords coupés au scalpel)
    const originX = px + dir * 14;
    const originY = py - 10;
    const beamSteps = [
      { d: 22,  r: 36,  a: 0.65 },
      { d: 62,  r: 58,  a: 0.52 },
      { d: 108, r: 82,  a: 0.45 },
      { d: 158, r: 108, a: 0.36 },
      { d: 212, r: 136, a: 0.25 },
      { d: 268, r: 165, a: 0.14 }
    ];

    for (let i = 0; i < beamSteps.length; i++) {
      const st = beamSteps[i];
      const bx = originX + dir * st.d;
      const g = ctx.createRadialGradient(bx, originY, st.r * 0.12, bx, originY, st.r);
      g.addColorStop(0, `rgba(0, 0, 0, ${st.a})`);
      g.addColorStop(0.55, `rgba(0, 0, 0, ${st.a * 0.5})`);
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, originY, st.r, 0, Math.PI * 2);
      ctx.fill();
    }

   ctx.globalCompositeOperation = 'source-over';

    // Flou optionnel via un canvas temporaire (évite le 'copy' sur soi-même)
    if (!this._blurCanvas) {
      this._blurCanvas = document.createElement('canvas');
      this._blurCanvas.width = GAME_WIDTH;
      this._blurCanvas.height = GAME_HEIGHT;
      this._blurCtx = this._blurCanvas.getContext('2d');
    }
    const bCtx = this._blurCtx;
    bCtx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    bCtx.filter = 'blur(8px)';
    bCtx.drawImage(this.caveDarkCanvas, 0, 0);
    bCtx.filter = 'none';

    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    ctx.drawImage(this._blurCanvas, 0, 0);

    this.caveDarkTex.refresh();
    this.caveDarkOverlay.setVisible(true).setAlpha(1);
  }
}

// =========================================================
// SCÈNE DE FIN DE NIVEAU (FOND DU NIVEAU + POSE VICTOIRE)
// =========================================================
class VictoryScene extends Phaser.Scene {
  constructor() { super('VictoryScene'); }

  init(data) {
    this.levelId = (data && data.levelId) || 'level1';
  }

  getVictoryPose(heroKey) {
    const defKey = `${heroKey}_def`;
    if (this.textures.exists(defKey) && this.textures.get(defKey).key !== '__MISSING') {
      const tex = this.textures.get(defKey);
      const maxFrame = Math.max(0, (tex.frameTotal || 2) - 2);
      return { key: defKey, frame: Math.min(5, maxFrame) };
    }
    if (this.textures.exists(heroKey) && this.textures.get(heroKey).key !== '__MISSING') {
      const tex = this.textures.get(heroKey);
      const maxFrame = Math.max(0, (tex.frameTotal || 2) - 2);
      return { key: heroKey, frame: maxFrame };
    }
    return { key: 'portraits', frame: 0 };
  }

  drawBackdrop(lvl, cx, cy) {
    this.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x090617);

    const candidates = [lvl.victoryBgKey, 'fond_grotte'].filter(Boolean);
    const chosenBg = candidates.find(k => this.textures.exists(k) && this.textures.get(k).key !== '__MISSING');

    if (chosenBg) {
      const bgImg = this.add.image(cx, cy, chosenBg);
      if (bgImg.width > 0 && bgImg.height > 0) {
        bgImg.setScale(Math.max(GAME_WIDTH / bgImg.width, GAME_HEIGHT / bgImg.height));
      }
    }

    this.add.rectangle(cx, cy, GAME_WIDTH, GAME_HEIGHT, 0x070412, 0.34);
  }

    create() {
    applyHDCamera(this);
    this.input.addPointer(2);
    this.isNavigating = false;
    this.cursors = this.input.keyboard.createCursorKeys();

    const lvl = getLevelConfig(this.levelId);
    const orderedLevels = Object.values(TERRARIA_LEVELS).sort((a, b) => (a.order || 99) - (b.order || 99));
    const currentIndex = orderedLevels.findIndex(l => l.id === lvl.id);
    const nextLevel = (currentIndex !== -1 && currentIndex + 1 < orderedLevels.length)
      ? orderedLevels[currentIndex + 1]
      : null;

    if (nextLevel) {
      unlockAndSaveLevel(nextLevel.id);
    }

    const victoryCfg = lvl.victory || {
      title: `${lvl.menuLabel.toUpperCase()} TERMINÉ !`,
      text: 'Bravo ! Tu as terminé cette étape.',
      replayLabel: '↺ REJOUER'
    };

    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;

    this.drawBackdrop(lvl, cx, cy);

    makeSharpText(this, cx, 32, victoryCfg.title, {
      isTitle: true,
      fontSize: '23px',
      color: '#72efdd',
      stroke: '#090717',
      strokeThickness: 4
    }).setOrigin(0.5);

    const vText = makeSharpText(this, cx, 118, victoryCfg.text, {
      fontSize: '14.5px',
      fontStyle: 'bold',
      color: '#ffffff',
      align: 'center',
      lineSpacing: 5,
      wordWrap: { width: 736 }
    }).setOrigin(0.5);

    const boxW = Math.ceil(Phaser.Math.Clamp(Math.ceil(vText.displayWidth) + 56, 240, 776) / 2) * 2;
    const boxH = Math.ceil(Phaser.Math.Clamp(Math.ceil(vText.displayHeight) + 28, 48, 152) / 2) * 2;
    const boxY = 62 + boxH / 2;

    vText.setPosition(cx, boxY);

    makeHDPanel(this, cx, boxY, boxW, boxH, {
      topColor: '#191138',
      bottomColor: '#0b071c',
      borderColor: '#ffbe0b',
      borderWidth: 2.2,
      radius: 14,
      alpha: 0.56,
      borderAlpha: 0.92
    });

    this.children.bringToTop(vText);

    const stageY = 336;
    const galPose = this.getVictoryPose('galathea');
    const timPose = this.getVictoryPose('timio');
    const celPose = this.getVictoryPose('celes');

    const galSprite = fitSpriteHeight(
      this.add.sprite(cx - 125, stageY, galPose.key, galPose.frame).setOrigin(0.5, 1),
      114
    );
    const timSprite = fitSpriteHeight(
      this.add.sprite(cx, stageY, timPose.key, timPose.frame).setOrigin(0.5, 1),
      120
    );
    const celSprite = fitSpriteHeight(
      this.add.sprite(cx + 125, stageY, celPose.key, celPose.frame).setOrigin(0.5, 1),
      114
    );

    [galSprite, timSprite, celSprite].forEach((sp, idx) => {
      if (!sp) return;
      this.tweens.add({
        targets: sp,
        y: sp.y - 5,
        duration: 650 + idx * 100,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    });

    const navigateTo = (targetScene, params) => {
      if (this.isNavigating) return;
      this.isNavigating = true;
      sfx.init();
      sfx.blip();
      this.time.delayedCall(20, () => {
        if (this.sys && this.sys.isActive()) {
          this.scene.start(targetScene, params);
        }
      });
    };

    const replayAction = () => navigateTo('IntroScene', { levelId: lvl.id });
    const menuAction = () => navigateTo('MenuScene');

    const navItems = [];
    const btnY = 406;

    if (nextLevel) {
      const { bg: replayBtn, txt: replayTxt } = makeHDButton(this, cx - 265, btnY, 224, 48, victoryCfg.replayLabel || '↺ REJOUER', {
        topColor: '#231942',
        bottomColor: '#120c24',
        borderColor: '#8b6fd6',
        fontSize: '14px',
        radius: 11
      });
      replayBtn.on('pointerup', replayAction);
      navItems.push({ rect: replayBtn, text: replayTxt, onActivate: replayAction });

        const { bg: menuBtn, txt: menuTxt } = makeHDButton(this, cx - 35, btnY, 210, 48, '☰ RETOUR AU MENU', {
        topColor: '#231942',
        bottomColor: '#120c24',
        borderColor: '#8b6fd6',
        fontSize: '14px',
        radius: 11
      });
      menuBtn.on('pointerup', menuAction);
      navItems.push({ rect: menuBtn, text: menuTxt, onActivate: menuAction });

      const nextAction = () => navigateTo('IntroScene', { levelId: nextLevel.id });
      const { bg: nextBtn, txt: nextTxt } = makeHDButton(this, cx + 215, btnY, 266, 48, `▶ NIVEAU ${nextLevel.order} : SUIVANT`, {
        topColor: '#7b2cbf',
        bottomColor: '#48127a',
        borderColor: '#f3d9fa',
        fontSize: '14.5px',
        radius: 11
      });
      nextBtn.on('pointerup', nextAction);
      navItems.push({ rect: nextBtn, text: nextTxt, onActivate: nextAction });
    } else {
      const { bg: replayBtn, txt: replayTxt } = makeHDButton(this, cx - 155, btnY, 260, 48, victoryCfg.replayLabel || '↺ REJOUER', {
        topColor: '#231942',
        bottomColor: '#120c24',
        borderColor: '#8b6fd6',
        fontSize: '14.5px',
        radius: 11
      });
      replayBtn.on('pointerup', replayAction);
      navItems.push({ rect: replayBtn, text: replayTxt, onActivate: replayAction });

      const { bg: menuBtn, txt: menuTxt } = makeHDButton(this, cx + 155, btnY, 260, 48, '☰ RETOUR AU MENU', {
        topColor: '#7b2cbf',
        bottomColor: '#48127a',
        borderColor: '#f3d9fa',
        fontSize: '14.5px',
        radius: 11
      });
      menuBtn.on('pointerup', menuAction);
      navItems.push({ rect: menuBtn, text: menuTxt, onActivate: menuAction });
    }

    makeSharpText(this, cx, 454, '🎮 Stick / Croix : Choisir   |   × : Valider   |   ○ : Retour au Menu', {
      fontSize: '12px', fontStyle: 'bold', color: '#e6dcff'
    }).setOrigin(0.5);

    this.menuNav = new GamepadMenuNavigator(this, navItems, {
      axis: 'horizontal',
      initialIndex: navItems.length - 1,
      onBack: menuAction
    });

    this.events.once('shutdown', () => {
      this.isNavigating = true;
      if (this.menuNav) {
        this.menuNav.destroy();
        this.menuNav = null;
      }
    });
  }

  update() {
    if (this.menuNav && !this.isNavigating) {
      this.menuNav.update({
        left: this.cursors.left.isDown,
        right: this.cursors.right.isDown,
        confirm: this.cursors.space.isDown
      });
    }
  }
}
