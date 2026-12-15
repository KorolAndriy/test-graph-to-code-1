import { FlowError } from "./state.ts";
import type { State } from "./state.ts";

/**
 * Generated from the flowchart "Start: Evaluator.eval(ast)" (layer eed60c20-75dc-4d65-9b8b-194aebb460de,
 * Start actor 72cd722b-a39d-4f54-a454-e31c5cf18f25). Code: src/evaluator.py, Evaluator.eval.
 * Named evalFlow because "eval" cannot name a function in strict mode.
 */
export function evalFlow(state: State): void {
  // "Is the node a number?" — decision
  if (isTheNodeANumber(state)) {
    // "Output: return the number" — input/output
    returnTheNumber(state);
    // "End" — end
    return;
  }
  // "Take operator" — process
  takeOperator(state);
  // "Call: eval(lhs) and eval(rhs) (recursion)" — call (no calls edge: stub)
  evalLhsAndRhs(state);
  // "Define _div (division with zero check)" — process
  defineDiv(state);
  // "Build the table of operations" — process
  buildTheTableOfOperations(state);
  // "Apply operations[op](lhs, rhs): division by zero?" — decision
  switch (applyOperationDivisionByZero(state)) {
    case "division by zero":
      // "Output: raise CalcException (divide by zero)" — input/output
      raiseCalcExceptionDivideByZero(state);
      // "End: error raised" — end (failure)
      throw new FlowError("error raised");
    case "ok":
      // "Output: return the result" — input/output
      returnTheResult(state);
      // "End" — end
      return;
    default:
      throw new FlowError("unknown case");
  }
}

/** Block "Is the node a number?" (097db7e4-bba8-4a56-8a7c-603d6a084fc7): yes → return the number, no → Take operator. */
function isTheNodeANumber(state: State): boolean {
  // TODO: decide.
  return false;
}

/** Block "Output: return the number" (c78db6a2-a843-4140-8e5f-6c3d395b5927). */
function returnTheNumber(state: State): void {
  // TODO: return the number.
}

/** Block "Take operator" (e1c5458c-2399-4375-965e-487ec90c6b56). */
function takeOperator(state: State): void {
  // TODO: take the operator of the node.
}

/** Block "Call: eval(lhs) and eval(rhs) (recursion)" (63f9aff3-9b09-4c64-84c6-1a894dbdcd96). */
function evalLhsAndRhs(state: State): void {
  // TODO: evaluate the left and the right operand (recursion).
}

/** Block "Define _div (division with zero check)" (23a44023-1a24-49a3-857d-6cfe0e145937). */
function defineDiv(state: State): void {
  // TODO: define the division with its zero check.
}

/** Block "Build the table of operations" (31dbd6dd-6270-4e5b-b59a-7f9cdbef62ce). */
function buildTheTableOfOperations(state: State): void {
  // TODO: build the table of operations.
}

/** Block "Apply operations[op](lhs, rhs): division by zero?" (12dce5ba-3744-4fd0-aee0-004dfb9eb1c3): cases "division by zero", "ok". */
function applyOperationDivisionByZero(state: State): string {
  // TODO: apply the operation and answer "division by zero" or "ok".
  return "";
}

/** Block "Output: raise CalcException (divide by zero)" (9aea6195-d37d-4469-89ac-f7b01fa448a0). */
function raiseCalcExceptionDivideByZero(state: State): void {
  // TODO: prepare the CalcException message (divide by zero).
}

/** Block "Output: return the result" (26c6d803-a85d-45db-bc8d-cd43590738ac). */
function returnTheResult(state: State): void {
  // TODO: return the result.
}
