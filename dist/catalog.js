(function (global) {
  "use strict";

  // Référentiel initial fondé sur les programmes et horaires publiés par la DPFC.
  // Les options de langues et certains enseignements peuvent varier selon la série
  // et l'établissement. La DPFC publie les programmes par classe et met à jour les textes.
  const groups = [
    { label: "Primaire", classes: ["CP1", "CP2", "CE1", "CE2", "CM1", "CM2"] },
    { label: "Collège", classes: ["6e", "5e", "4e", "3e"] },
    { label: "Lycée", classes: ["2nde A", "2nde C", "1ère A", "1ère C", "1ère D", "Terminale A", "Terminale C", "Terminale D"] }
  ];

  const primaryCore = ["Français", "Mathématiques", "EDHC", "EPS", "AEC"];
  const primaryCycle = ["Français", "Mathématiques", "Sciences et technologie", "Histoire-Géographie", "EDHC", "EPS", "AEC"];
  const middleCore = ["Français", "Anglais", "Mathématiques", "Histoire-Géographie", "Physique-Chimie", "SVT", "EDHC", "Arts plastiques", "Éducation musicale", "EPS", "TICE"];
  const upperCore = ["Français", "Anglais", "Mathématiques", "Histoire-Géographie", "Physique-Chimie", "SVT", "EPS", "TICE"];

  const subjectsByClass = {
    "CP1": primaryCore.slice(),
    "CP2": primaryCore.slice(),
    "CE1": primaryCycle.slice(),
    "CE2": primaryCycle.slice(),
    "CM1": primaryCycle.slice(),
    "CM2": primaryCycle.slice(),
    "6e": middleCore.slice(),
    "5e": middleCore.slice(),
    "4e": middleCore.concat(["Allemand", "Espagnol"]),
    "3e": middleCore.concat(["Allemand", "Espagnol"]),
    "2nde A": upperCore.concat(["Allemand", "Espagnol"]),
    "2nde C": upperCore.concat(["Allemand", "Espagnol"]),
    "1ère A": upperCore.concat(["Philosophie", "Allemand", "Espagnol"]),
    "1ère C": upperCore.concat(["Philosophie", "Allemand", "Espagnol"]),
    "1ère D": upperCore.concat(["Philosophie", "Allemand", "Espagnol"]),
    "Terminale A": upperCore.concat(["Philosophie", "Allemand", "Espagnol"]),
    "Terminale C": upperCore.concat(["Philosophie", "Allemand", "Espagnol"]),
    "Terminale D": upperCore.concat(["Philosophie", "Allemand", "Espagnol"])
  };

  global.REPETI_CATALOG = Object.freeze({ groups: groups, subjectsByClass: subjectsByClass });
})(window);
