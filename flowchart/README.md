# Code from the flowcharts of layer "Layer 1"

Generated in TypeScript from the four flowcharts of layer "Layer 1" (eed60c20-75dc-4d65-9b8b-194aebb460de) by the AI function «Code from flowchart». Every step is a stub carrying its block's title; every decision is a predicate stub that returns `false` (or `""`). Fill the stubs in. Repository: https://github.com/KorolAndriy/test-graph-to-code-1

## Build and test

Run the tests yourself before taking the code (the commit is marked `[skip ci]`).

```sh
cd flowchart
node --test flowchart.test.ts    # Node 23.6+; Node 22: add --experimental-strip-types
npm install && npm run typecheck
```

## Map (entry point first)

| File | Function | Flowchart (Start) | Blocks |
|---|---|---|---|
| runCalc.ts | runCalc | Start: run Calc() (9747855d-7e2a-429c-a81b-9a3aab784f2f), entry point | Start: run Calc(); Output: print welcome message (212e2d63-f5c2-42c4-9ee5-1c0809c06b65); Reset ast, tokens, scanner, parser, evaluator (9546d6f2-f981-4e00-9646-3a395709deb2); Input: read expression from the prompt (56c4fd5d-ccae-4919-8963-f61eea7414fe); Is the expression "exit"? (6ac96a85-0e4e-4e52-a5e5-b183d5611257); End: leave the calculator (6ef490e3-90b9-400e-bd73-3ae9f9c04b11); Add a newline to the expression (de87f3b9-dac5-4b4d-8551-72313e1e3512); Call: Scanner.scan_expr (6902ef99-16ac-4fe3-81ff-e449d5a5dc16); Call: Parser.parse (02811c66-1153-44e5-abae-7d1a2c48e5b4); Call: Evaluator.eval (468db090-e8c8-4814-86ea-3f640d33bf05); Output: print "> result" (c6c765e6-362b-4859-9ba9-594468ea095b); Output: print the CalcException message (c81fb6a2-6949-41f4-a191-ce1604e2b14f); End: exit with code 1 (b7db8c6a-95a7-4283-9602-03c0001e7016) — 13 blocks |
| scanExpr.ts | scanExpr | Start: Scanner.scan_expr(expr) (91f4e20a-2940-41f5-a524-feced6c2aee0), src/scanner.py | Start; Store expression, position = -1 (0ce80fb6-9a9d-4001-9ded-49f54c855327); Call: advance_position (5680a733-9537-4bde-8e2e-dfc782e739b0); Call: get_next_token (94c8ea27-97a0-4b6b-936c-37b22e40c33d); Token found and not end of text? (fbe2bd3c-ace8-4292-a48f-a375e93cd262); Is the token whitespace? (20d02218-6857-48f7-afd8-baf7d7c082f8); Append token to the list (ceee81fc-795c-44b3-9827-ed2771120d94); Output: return the tokens list (94f8a329-5f91-4335-834f-6b708c7d2ad9); End (dcece2bc-75d2-4b9e-9654-b7a8776e7a2a) — 9 blocks |
| parse.ts | parse | Start: Parser.parse(tokens) (76564e2c-a0a4-4a8f-ab65-673537c2f323), src/parser.py | Start; Is the token list empty? (00cc9a74-e65d-4503-a6b8-6be23c429aa2); Output: raise CalcException (empty tokens list) (3b3f051a-4c5b-4a1b-839a-054473dd4f94); Store tokens, current token = first token (5d0dbf20-d6b2-4527-bc7e-e19a0d2ac3ac); Call: parse_expr (5f98fe2f-1b5d-424f-a6e3-933799eda166); Tokens left unconsumed? (9261cb27-22ce-46b2-934d-8db2733a307e); Output: raise CalcException (unconsumed token) (1e64a092-7e8f-44fd-a726-a3cdbe4b0d93); Output: return the AST (06533a6c-5e98-4a32-8cbd-a82d4e600b39); End (0f68628a-f902-4ddf-96ff-dcabbaeb80e4); End: error raised (9a14b562-9ca2-4705-925f-3cba8df6feec) — 10 blocks |
| evalFlow.ts | evalFlow | Start: Evaluator.eval(ast) (72cd722b-a39d-4f54-a454-e31c5cf18f25), src/evaluator.py | Start; Is the node a number? (097db7e4-bba8-4a56-8a7c-603d6a084fc7); Output: return the number (c78db6a2-a843-4140-8e5f-6c3d395b5927); Take operator (e1c5458c-2399-4375-965e-487ec90c6b56); Call: eval(lhs) and eval(rhs) (63f9aff3-9b09-4c64-84c6-1a894dbdcd96); Define _div (23a44023-1a24-49a3-857d-6cfe0e145937); Build the table of operations (31dbd6dd-6270-4e5b-b59a-7f9cdbef62ce); Apply operations[op](lhs, rhs): division by zero? (12dce5ba-3744-4fd0-aee0-004dfb9eb1c3); Output: raise CalcException (divide by zero) (9aea6195-d37d-4469-89ac-f7b01fa448a0); Output: return the result (26c6d803-a85d-45db-bc8d-cd43590738ac); End (57c5ba0d-9b6a-474c-84a7-a96c426d2c0c); End: error raised (b4184563-4fca-488d-bb99-42791a4ba7fc) — 12 blocks |

The «calls» edges from runCalc's call blocks name `scanExpr`, `parse` and `evalFlow`, which runCalc calls. Other call blocks have no «calls» edge and are stubs.

## Stubs to fill

All steps and predicates are stubs: runCalc 7, scanExpr 7, parse 7, evalFlow 9. Nothing is implemented yet.

## Decisions

- Entry point: runCalc (no «calls» edge reaches it); the other three flowcharts are called from it.
- `eval` is a reserved name in strict mode, so that function is `evalFlow`.
- The CalcException edges from the three call blocks in runCalc are a `try`/`catch` of `FlowError`, then the print step and the failure End ("exit with code 1").
- runCalc's loop (return edge "next expression" to the reset step) is a `for (;;)`; scanExpr's loop is a `for (;;)` with `break`.
- The decision in evalFlow has the labels "division by zero" and "ok", so it is a `switch`.
- Failure Ends throw `FlowError` with the End's title (without the "End:" prefix).

## Not mapped

None: 44 of 44 blocks are mapped. The layer's other 10 nodes (repository, sections, people, commits) are no flowchart blocks.
