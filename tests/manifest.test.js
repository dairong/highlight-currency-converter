const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const manifest = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "manifest.json"), "utf8")
);

test("manifest requests no host permissions", () => {
  // Rates are fetched from the service worker as a simple CORS request:
  // Frankfurter answers with Access-Control-Allow-Origin: *, and custom
  // rate servers must send CORS headers too. A host permission would
  // trigger in-depth Chrome Web Store review for no functional gain.
  assert.equal(manifest.host_permissions, undefined);
  assert.equal(manifest.optional_host_permissions, undefined);
  // Content script match patterns count as host access too, and the
  // other keys below would widen the surface the same way.
  assert.equal(manifest.content_scripts, undefined);
  assert.equal(manifest.externally_connectable, undefined);
  assert.equal(manifest.web_accessible_resources, undefined);
  assert.equal(manifest.optional_permissions, undefined);
});

test("manifest permissions stay minimal", () => {
  assert.deepEqual(
    [...manifest.permissions].sort(),
    ["activeTab", "contextMenus", "scripting", "storage"]
  );
});
