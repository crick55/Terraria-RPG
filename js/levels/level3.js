// =========================================================
// NIVEAU 3 : LE PALAIS DE TERRARIA & LA MAÎTRISE DES ARMES
// =========================================================
registerLevel({
  id: 'level3',
  order: 3,
  menuLabel: 'Niveau 3 : La salle d\'entraînement',
  hudTitle: 'TIMIO — Niv.3',
  initialHero: 'timio',
  initialPortrait: 0,
  initialObjective: "Teste les nouvelles armes du trio sur les cibles d'entraînement !",
  maxLives: 3,
  worldWidth: 2600,
  worldHeight: 480,
  floorY: 356,
  spawn: { x: 100, y: 290 },

  intro: {
    header: 'NIVEAU 3 : LE PALAIS DE TERRARIA',
    text: "Guidés par Octavius, Timio, Galathéa et Célès pénètrent dans l'immense bibliothèque du palais.\nLe Grand Maître les attend pour leur révéler le secret de Terraria et leur confier leurs artefacts...",
    enterLabel: '▶ ENTRER DANS LE PALAIS'
  },

  // Cinématique en 3 illustrations Pixel Art avant l'entraînement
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
          text: "Je sais que c'est la carte ancienne qui vous a menés ici. Hélas, Icy, la reine glaciale d'Omega, nous a dérobé le Cristal d'Obsidienne..."
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          color: '#ffd166',
          text: "Sans lui, les portails sont éteints et un dôme magique nous retient prisonniers. Vous seuls, en tant que Terriens, pouvez le traverser !"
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
          text: "En retrouvant les 4 fragments du Codex pour affaiblir le dôme. Et je ne vous laisserai pas partir les mains vides... Suivez-moi !"
        }
      ]
    },
    {
      title: 'LA CHAMBRE DES RELIQUES',
      imageKey: 'cine_relique',
      lines: [
        {
          speaker: 'LE GRAND MAÎTRE',
          color: '#ffd166',
          text: "Voici Griffin, Iseult et Catalina. Chacune va vous confier un artefact magique pour votre périple."
        },
        {
          speaker: 'CATALINA',
          color: '#90e0ef',
          text: "Pour toi, Timio : la Pierre de l'Esprit. Elle te permettra de percevoir et contrôler ce qui t'entoure."
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Je choisis ce collier en roche de Terraria ! Oh... je sens toute la nature en harmonie autour de moi !"
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Et moi le Bracelet de l'Esprit ! « Spiritus Evasio »... Génial, je peux projeter mon esprit, mais mes cheveux sont tout blancs !"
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
          text: "Ces doubles pointes à rubis verts reliées par une fine chaîne sont ultra légères... Parfaites et discrètes !"
        },
        {
          speaker: 'CÉLÈS',
          portraitFrame: 1,
          color: '#e0aaff',
          text: "Une dague vive et précise pour moi. Avec mon bracelet, personne ne me verra venir."
        },
        {
          speaker: 'GALATHÉA',
          portraitFrame: 2,
          color: '#ff9ebb',
          text: "Wahou, regardez cette arbalète ! Et promis, je troque mes talons contre de vraies bottes avant le départ !"
        },
        {
          speaker: 'LE GRAND MAÎTRE',
          color: '#ffd166',
          text: "Vous voici équipés. Passez maintenant dans la salle d'entraînement pour maîtriser vos armes avant l'aube !"
        }
      ]
    }
  ],

  buildLevel(scene) {
    for (let x = 0; x < scene.worldWidth + 32; x += 32) {
      scene.platforms.create(x + 16, scene.floorY + 16, 'rock_top');
      scene.platforms.create(x + 16, scene.floorY + 48, 'rock_deep');
      scene.platforms.create(x + 16, scene.floorY + 80, 'rock_deep');
    }
  },

  onStart(scene) {
    scene.startDialogue([
      {
        speaker: 'TIMIO',
        portraitFrame: 0,
        color: '#72efdd',
        text: "Nous voilà dans la salle d'entraînement ! Testons mes lames à chaîne, l'arbalète de Galathéa et la dague de Célès."
      }
    ]);
  },

  victory: {
    title: 'ENTRAÎNEMENT RÉUSSI !',
    text: "Timio, Galathéa et Célès maîtrisent désormais leurs artefacts et leurs armes.\nDemain à l'aube, ils enfourcheront Condor, Azzuria et Artax vers la Tour Nuage !",
    replayLabel: '↺ REJOUER LE NIVEAU'
  }
});
