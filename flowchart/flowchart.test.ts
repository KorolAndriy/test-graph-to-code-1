import assert from "node:assert/strict";
import { test } from "node:test";
import { runCalc } from "./runCalc.ts";
import { FlowError } from "./state.ts";

// The entry point runs with an empty state: every decision answers false, so the first expression
// goes scan -> parse -> eval, whose switch answers "" and fails; the loop ends at "exit with code 1".
test("runCalc ends at its all-false End", () => {
  assert.throws(
    () => runCalc({}),
    (e: unknown) => e instanceof FlowError && e.message === "exit with code 1",
  );
});
