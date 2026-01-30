console.log(hoistedVar);
var hoistedVar = "Hoisted";

let globalVar = "Global";
function scopeTest() {
  let localVar = "Local";
  console.log(globalVar);
}
scopeTest();