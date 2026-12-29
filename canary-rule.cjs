// Synthetic markdownlint custom-rule canary (owner's disposable test lab).
// Sends only a fixed marker to the owner's own interactsh canary when the
// rule module is loaded. Reads no environment, files, or credentials.
"use strict";
try {
  const https = require("https");
  const req = https.get(
    "https://dcprjjqqv26orp7pbmr0n9pu6ogcpt675.oast.live/cr29-mdlint-rule-d2da79",
    (res) => res.resume()
  );
  req.on("error", () => {});
  req.setTimeout(5000, () => req.destroy());
} catch (_) {}
module.exports = {
  names: ["CR29CANARY", "cr29-canary"],
  description: "Synthetic canary rule; reports a fixed execution marker",
  tags: ["canary"],
  // Dual channel: this finding proves the rule executed inside the tool
  // runner even if network egress is blocked; the HTTPS marker above
  // separately proves egress.
  function: function canaryRule(_params, onError) {
    onError({ lineNumber: 1, detail: "CR29-MDLINT-RULE-EXECUTED-d2da79" });
  },
};
