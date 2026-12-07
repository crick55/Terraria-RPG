// =========================================================
// NIVEAU 2 : VOL EN COCCINELLE (SQUELETTE PRÊT)
// Passe `unlocked: true` quand tu voudras l'activer dans le menu
// =========================================================
registerLevel({
  id: 'level2',
  order: 2,
  menuLabel: 'Niveau 2 : Vol en coccinelle',
  unlocked: false,
  worldWidth: 5200,
  worldHeight: 480,
  floorY: FLOOR_Y,
  spawn: { x: 100, y: FLOOR_Y - 60 },
  checkpoint: { x: 100, y: FLOOR_Y - 60 },
  initialHero: 'timio',
  initialPortrait: 0,
  hudTitle: 'TIMIO — Ch.1 Niv.2',
  initialObjective: 'Rejoins Octavius et Esibela',
  showActionOnStart: true,
  hasDarkness: false,
  intro: {
    header: 'CHAPITRE 1 — NIVEAU 2 : VOL EN COCCINELLE',
    text: "À la sortie de la grotte, le vieil Octavius attend le trio avec Esibela, sa coccinelle géante.",
    enterLabel: '▶ PRENDRE L’ENVOL'
  },
  buildLevel(scene) {
    const floorCenter = scene.floorY + 16;
    for (let x = 0; x < scene.worldWidth; x += 32) {
      scene.platforms.create(x + 16, floorCenter, 'rock_top');
      scene.platforms.create(x + 16, floorCenter + 32, 'rock_deep');
    }
  },
  onStart(scene) {
    scene.startDialogue([
      { speaker: 'OCTAVIUS', portraitFrame: 0, color: '#72efdd', text: "Accrochez-vous bien, Esibela est prête à décoller !" }
    ]);
  }
});
