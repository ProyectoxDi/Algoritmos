(function (root) {
  "use strict";
  // Registro conservador: recommended y alternative son orientaciones, no requisitos.
  var entries = {
    "T16-N4": { status: "recommended", candidateTypes: ["lists_repeat"] },
    "T16-N8": { status: "recommended", candidateTypes: ["lists_reverse"] },
    "T18-N4": { status: "alternative", candidateTypes: ["lists_reverse"] },
    "T18-N5": { status: "recommended", candidateTypes: ["math_on_list"] },
    "T18-N6": { status: "recommended", candidateTypes: ["math_on_list"] },
    "T18-N7": { status: "recommended", candidateTypes: ["math_on_list"] },
    "T18-N8": { status: "recommended", candidateTypes: ["math_on_list"] },
    "T20-N9": { status: "recommended", candidateTypes: ["lists_reverse"] },
    "T21-N1": { status: "recommended", candidateTypes: ["lists_split"] },
    "T22-N1": { status: "recommended", candidateTypes: ["lists_getSublist"] },
    "T22-N5": { status: "recommended", candidateTypes: ["lists_getSublist"] },
    "T22-N6": { status: "recommended", candidateTypes: ["lists_getSublist"] },
    "T22-N7": { status: "recommended", candidateTypes: ["lists_getSublist"] },
    "T22-N8": { status: "recommended", candidateTypes: ["lists_getSublist", "lists_reverse"] },
    "T22-N9": { status: "recommended", candidateTypes: ["lists_getSublist"] },
    "T22-N10": { status: "recommended", candidateTypes: ["lists_getSublist"] },
    "T23-N1": { status: "recommended", candidateTypes: ["text_charAt"] },
    "T23-N2": { status: "recommended", candidateTypes: ["text_charAt"] },
    "T23-N3": { status: "recommended", candidateTypes: ["text_charAt"] },
    "T23-N4": { status: "recommended", candidateTypes: ["text_getSubstring"] },
    "T23-N5": { status: "recommended", candidateTypes: ["text_getSubstring"] },
    "T23-N6": { status: "recommended", candidateTypes: ["text_indexOf"] },
    "T23-N7": { status: "recommended", candidateTypes: ["text_indexOf"] },
    "T23-N8": { status: "recommended", candidateTypes: ["text_indexOf"] },
    "T23-N9": { status: "recommended", candidateTypes: ["text_charAt"] },
    "T23-N10": { status: "recommended", candidateTypes: ["text_charAt"] },
    "T26-N5": { status: "recommended", candidateTypes: ["text_getSubstring"] },
    "T26-N6": { status: "recommended", candidateTypes: ["text_charAt"] },
    "T26-N10": { status: "recommended", candidateTypes: ["text_charAt"] },
    "T28-N1": { status: "recommended", candidateTypes: ["math_on_list"] },
    "T28-N2": { status: "recommended", candidateTypes: ["math_on_list"] },
    "T30-N8": { status: "recommended", candidateTypes: ["lists_getSublist", "math_on_list"] }
  };
  root.NeurobotChallengeBlockPolicy = {
    get: function (key) { return entries[key] || null; },
    all: function () {
      return Object.keys(entries).map(function (key) {
        return { key: key, status: entries[key].status, candidateTypes: entries[key].candidateTypes.slice() };
      });
    },
    summary: function () {
      var result = { total: 0, recommended: 0, alternative: 0, mandatory: 0, unresolved: 0 };
      Object.keys(entries).forEach(function (key) {
        result.total++;
        result[entries[key].status] = (result[entries[key].status] || 0) + 1;
      });
      return result;
    }
  };
}(typeof self !== "undefined" ? self : this));
