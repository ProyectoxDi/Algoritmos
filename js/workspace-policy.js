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

  function utf8ByteLength(value) {
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(value).length;
    return unescape(encodeURIComponent(value)).length;
  }

  function importAndValidateXml(xmlText, workspace, allowedTypes, BlocklyApi, options) {
    var limits = options || {};
    var maxBytes = Number.isInteger(limits.maxBytes) ? limits.maxBytes : 262144;
    var maxBlocks = Number.isInteger(limits.maxBlocks) ? limits.maxBlocks : 300;
    var result = { ok: false, reason: null, importedBlockCount: 0, usedTypes: [], forbiddenTypes: [] };

    if (typeof xmlText !== "string" || !workspace || !BlocklyApi ||
        !BlocklyApi.utils || !BlocklyApi.utils.xml ||
        typeof BlocklyApi.utils.xml.textToDom !== "function" ||
        !BlocklyApi.Xml || typeof BlocklyApi.Xml.domToWorkspace !== "function" ||
        typeof BlocklyApi.Xml.workspaceToDom !== "function") {
      result.reason = "invalid_import_arguments";
      return result;
    }
    if (!Array.isArray(allowedTypes) ||
        allowedTypes.some(function (type) { return typeof type !== "string" || !type; })) {
      result.reason = "invalid_allowlist";
      return result;
    }
    if (utf8ByteLength(xmlText) > maxBytes) {
      result.reason = "xml_too_large";
      return result;
    }

    var parsed;
    try {
      parsed = BlocklyApi.utils.xml.textToDom(xmlText);
    } catch (_) {
      result.reason = "invalid_xml";
      return result;
    }
    if (!parsed || String(parsed.tagName || "").toLowerCase() !== "xml") {
      result.reason = "invalid_xml_root";
      return result;
    }
    var declaredBlocks = parsed.querySelectorAll("block, shadow").length;
    if (!declaredBlocks) {
      result.reason = "empty_xml";
      return result;
    }
    if (declaredBlocks > maxBlocks) {
      result.reason = "too_many_blocks";
      return result;
    }

    var backup;
    try {
      backup = BlocklyApi.Xml.workspaceToDom(workspace);
      workspace.clear();
      BlocklyApi.Xml.domToWorkspace(parsed, workspace);
      var validation = validateWorkspace(workspace, allowedTypes);
      result.importedBlockCount = validation.blockCount;
      result.usedTypes = validation.usedTypes;
      result.forbiddenTypes = validation.forbiddenTypes || [];
      if (!validation.ok) {
        workspace.clear();
        BlocklyApi.Xml.domToWorkspace(backup, workspace);
        result.reason = validation.reason || "forbidden_blocks";
        return result;
      }
      result.ok = true;
      return result;
    } catch (_) {
      try {
        workspace.clear();
        if (backup) BlocklyApi.Xml.domToWorkspace(backup, workspace);
      } catch (_) {}
      result.reason = "xml_import_failed";
      return result;
    }
  }

  function validateChallengeWorkspace(workspace, entry) {
    var inspection = inspectWorkspace(workspace);
    if (!inspection.ok) return inspection;
    if (!entry || entry.status === "recommended" || entry.status === "alternative" || entry.status === "unresolved") {
      return {
        ok: true,
        reason: null,
        enforcement: "advisory",
        usedTypes: inspection.usedTypes,
        missingTypes: []
      };
    }
    if (entry.status !== "mandatory") {
      return { ok: false, reason: "invalid_policy_status", enforcement: "rejected", usedTypes: inspection.usedTypes, missingTypes: [] };
    }
    var evidence = entry.evidence || {};
    if (entry.approval !== "human-approved" ||
        !Array.isArray(evidence.positive) || evidence.positive.length === 0 ||
        !Array.isArray(evidence.negative) || evidence.negative.length === 0 ||
        !Array.isArray(entry.requiredTypes) || entry.requiredTypes.length === 0 ||
        entry.requiredTypes.some(function (type) { return typeof type !== "string" || !type; })) {
      return { ok: false, reason: "mandatory_policy_unapproved", enforcement: "rejected", usedTypes: inspection.usedTypes, missingTypes: [] };
    }
    var missing = entry.requiredTypes.filter(function (type) {
      return inspection.usedTypes.indexOf(type) < 0;
    });
    return {
      ok: missing.length === 0,
      reason: missing.length ? "mandatory_blocks_missing" : null,
      enforcement: "mandatory",
      usedTypes: inspection.usedTypes,
      missingTypes: missing
    };
  }

  root.NeurobotWorkspacePolicy = {
    inspectWorkspace: inspectWorkspace,
    validateWorkspace: validateWorkspace,
    importAndValidateXml: importAndValidateXml,
    validateChallengeWorkspace: validateChallengeWorkspace
  };
}(typeof self !== "undefined" ? self : this));
