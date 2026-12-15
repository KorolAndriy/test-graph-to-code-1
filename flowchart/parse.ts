import { FlowError } from "./state.ts";
import type { State } from "./state.ts";

/**
 * Generated from the flowchart "Start: Parser.parse(tokens)" (layer eed60c20-75dc-4d65-9b8b-194aebb460de,
 * Start actor 76564e2c-a0a4-4a8f-ab65-673537c2f323). Code: src/parser.py, Parser.parse.
 */
export function parse(state: State): void {
  // "Is the token list empty?" — decision
  if (isTheTokenListEmpty(state)) {
    // "Output: raise CalcException (empty tokens list)" — input/output
    raiseCalcExceptionEmptyTokensList(state);
    // "End: error raised" — end (failure)
    throw new FlowError("error raised");
  }
  // "Store tokens, current token = first token" — process
  storeTokensCurrentTokenFirstToken(state);
  // "Call: parse_expr (build the tree)" — call (no calls edge: stub)
  parseExpr(state);
  // "Tokens left unconsumed?" — decision
  if (tokensLeftUnconsumed(state)) {
    // "Output: raise CalcException (unconsumed token)" — input/output
    raiseCalcExceptionUnconsumedToken(state);
    // "End: error raised" — end (failure)
    throw new FlowError("error raised");
  }
  // "Output: return the AST" — input/output
  returnTheAst(state);
  // "End" — end
  return;
}

/** Block "Is the token list empty?" (00cc9a74-e65d-4503-a6b8-6be23c429aa2): yes → raise CalcException (empty tokens list), no → Store tokens. */
function isTheTokenListEmpty(state: State): boolean {
  // TODO: decide.
  return false;
}

/** Block "Output: raise CalcException (empty tokens list)" (3b3f051a-4c5b-4a1b-839a-054473dd4f94). */
function raiseCalcExceptionEmptyTokensList(state: State): void {
  // TODO: prepare the CalcException message (empty tokens list).
}

/** Block "Store tokens, current token = first token" (5d0dbf20-d6b2-4527-bc7e-e19a0d2ac3ac). */
function storeTokensCurrentTokenFirstToken(state: State): void {
  // TODO: store the tokens and take the first one as the current token.
}

/** Block "Call: parse_expr (build the tree)" (5f98fe2f-1b5d-424f-a6e3-933799eda166). */
function parseExpr(state: State): void {
  // TODO: build the tree.
}

/** Block "Tokens left unconsumed?" (9261cb27-22ce-46b2-934d-8db2733a307e): yes → raise CalcException (unconsumed token), no → return the AST. */
function tokensLeftUnconsumed(state: State): boolean {
  // TODO: decide.
  return false;
}

/** Block "Output: raise CalcException (unconsumed token)" (1e64a092-7e8f-44fd-a726-a3cdbe4b0d93). */
function raiseCalcExceptionUnconsumedToken(state: State): void {
  // TODO: prepare the CalcException message (unconsumed token).
}

/** Block "Output: return the AST" (06533a6c-5e98-4a32-8cbd-a82d4e600b39). */
function returnTheAst(state: State): void {
  // TODO: return the AST.
}
