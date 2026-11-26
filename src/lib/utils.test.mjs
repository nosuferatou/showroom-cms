import assert from "node:assert/strict";
import { cn, formatIDR } from "./utils.ts";

// ponytail: basic IDR formatting test ceiling. add currency switch when multi-currency requested.
assert.strictEqual(cn("px-2", false && "hidden", "px-4"), "px-4");
assert.match(formatIDR(2500000000), /Rp.*2\.500\.000\.000/);

console.log("utils self-check passed");
