function* numberGenerator (){
    yield 1;
    yield 2;
    yield 3;
}
//yield remembers the value. here only 3 yields are present that means it cannot be hit beyond 3 times. 
let gen = numberGenerator(); 
let gen2 = numberGenerator();

console.log (gen.next().value); //1
console.log (gen.next().value); //2
console.log (gen.next().value); //3
console.log (gen.next().value); //undefined

console.log (gen2.next().value); //1
console.log (gen2.next().value); //2