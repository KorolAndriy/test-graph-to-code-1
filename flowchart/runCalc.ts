import { evalFlow } from "./evalFlow.ts";
import { parse } from "./parse.ts";
import { scanExpr } from "./scanExpr.ts";
import { FlowError } from "./state.ts";
import type { State } from "./state.ts";

/**
 * Generated from the flowchart "Start: run Calc()" (layer eed60c20-75dc-4d65-9b8b-194aebb460de,
 * Start actor 9747855d-7e2a-429c-a81b-9a3aab784f2f). Code: main.py, Calc.__init__.
 * Entry point: the read-eval-print loop of the calculator.
 */
export function runCalc(state: State): void {
  // "Output: print welcome message" — input/output
  printTheWelcomeMessage(state);
  for (;;) {
    // "Reset ast, tokens, scanner, parser, evaluator" — process (loop head)
    resetAstTokensScannerParserEvaluator(state);
    // "Input: read expression from the prompt \">> \"" — input/output
    readExpressionFromThePrompt(state);
    // "Is the expression \"exit\"?" — decision
    if (isTheExpressionExit(state)) {
      // "End: leave the calculator" — end
      return;
    }
    // "Add a newline to the expression" — process
    addANewlineToTheExpression(state);
    try {
      // "Call: Scanner.scan_expr (text → tokens)" — call
      scanExpr(state);
      // "Call: Parser.parse (tokens → AST)" — call
      parse(state);
      // "Call: Evaluator.eval (AST → result)" — call
      evalFlow(state);
    } catch (e) {
      if (!(e instanceof FlowError)) {
        throw e;
      }
      // "Output: print the CalcException message" — input/output (edge "CalcException")
      printTheCalcExceptionMessage(state, e);
      // "End: exit with code 1" — end (failure)
      throw new FlowError("exit with code 1");
    }
    // "Output: print \"> result\"" — input/output (then "next expression" back to the loop head)
    printResult(state);
  }
}

/** Block "Output: print welcome message" (212e2d63-f5c2-42c4-9ee5-1c0809c06b65). */
function printTheWelcomeMessage(state: State): void {
  // TODO: print the welcome message.
}

/** Block "Reset ast, tokens, scanner, parser, evaluator" (9546d6f2-f981-4e00-9646-3a395709deb2). */
function resetAstTokensScannerParserEvaluator(state: State): void {
  // TODO: reset the AST, the tokens, the scanner, the parser and the evaluator.
}

/** Block "Input: read expression from the prompt" (56c4fd5d-ccae-4919-8963-f61eea7414fe). */
function readExpressionFromThePrompt(state: State): void {
  // TODO: read the expression from the prompt.
}

/** Block "Is the expression exit?" (6ac96a85-0e4e-4e52-a5e5-b183d5611257): yes → End: leave the calculator, no → Add a newline. */
function isTheExpressionExit(state: State): boolean {
  // TODO: decide.
  return false;
}

/** Block "Add a newline to the expression" (de87f3b9-dac5-4b4d-8551-72313e1e3512). */
function addANewlineToTheExpression(state: State): void {
  // TODO: append a newline to the expression.
}

/** Block "Output: print the CalcException message" (c81fb6a2-6949-41f4-a191-ce1604e2b14f). */
function printTheCalcExceptionMessage(state: State, error: FlowError): void {
  // TODO: print error.message.
}

/** Block "Output: print result" (c6c765e6-362b-4859-9ba9-594468ea095b). */
function printResult(state: State): void {
  // TODO: print the result.
}
