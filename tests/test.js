import { parse } from "acorn";

const code = `
for (
    let [_ = probeDecl = function() { return x; }]
    in
    { '': probeExpr = function() { return x; }}
  )
  var x = 2, __ = probeBody = function() { return x; };
`;

shouldThrow(() => {
  parse(code, { ecmaVersion: 5 });
}, () => {
  console.log("Test passed: SyntaxError thrown as expected.");
}, () => {
  console.error("Test failed: SyntaxError was not thrown.");
});

function shouldThrow(f, success, failure) {
  try {
    f();
  } catch (e) {
    success();
  }
  failure();
}
