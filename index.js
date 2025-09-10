console.log("Olá, mundo!");

let A = "a"
let B = "b"
let C = "c"

const varATemp = A
A = B
B = C
C = varATemp

console.log(A, B, C)