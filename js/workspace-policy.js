(function (root) {
  "use strict";

  function inspectWorkspace(workspace) {
    if (!workspace || typeof workspace.getAllBlocks !== "function") {
      return { ok: false, reason: "invalid_workspace", blockCount: 0, usedTypes: [], blocks: [] };
    }

    var blocks = workspace.getAllBlocks(false);
    var evidence = [];
    var counts = Object.create(null);

    blocks.forEach(function (block) {
      if (!block || typeof block.type !== "string" || !block.type) return;
      counts[block.type] = (counts[block.type] || 0) + 1;
      evidence.push({
        type: block.type,
        shadow: typeof block.isShadow === "function" ? block.isShadow() : false,
        disabled: typeof block.isEnabled === "function" ? !block.isEnabled() : false
      });
    });

    evidence.sort(function (a, b) {
      return a.type.localeCompare(b.type);
    });

    return {
      ok: true,
      blockCount: evidence.length,
      usedTypes: Object.keys(counts).sort(),
      counts: counts,
      blocks: evidence
    };
  }

  function validateWorkspace(workspace, allowedTypes) {
    if (!Array.isArray(allowedTypes) ||
        allowedTypes.some(function (type) { return typeof type !== "string" || !type; })) {
      return {
        ok: false,
        reason: "invalid_allowlist",
        blockCount: 0,
        usedTypes: [],
        forbiddenTypes: []
      };
    }

    var inspection = inspectWorkspace(workspace);
    if (!inspection.ok) {
      return {
        ok: false,
        reason: inspection.reason,
        blockCount: 0,
        usedTypes: [],
        forbiddenTypes: []
      };
    }

    var allowed = Object.create(null);
    allowedTypes.forEach(function (type) { allowed[type] = true; });
    var forbidden = inspection.usedTypes.filter(function (type) { return !allowed[type]; });

    return {
      ok: forbidden.length === 0,
      reason: forbidden.length ? "forbidden_blocks" : null,
      blockCount: inspection.blockCount,
      usedTypes: inspection.usedTypes,
      forbiddenTypes: forbidden,
      blocks: inspection.blocks
    };
  }

  root.NeurobotWorkspacePolicy = {
    inspectWorkspace: inspectWorkspace,
    validateWorkspace: validateWorkspace
  };
}(typeof self !== "undefined" ? self : this));
