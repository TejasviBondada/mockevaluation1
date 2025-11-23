//1st
let nums=[10,3,7,20,13,2];
let squares=nums.map(x=.x*x);
console.log(squares);

//2nd
function isPrime(n){
    if(n<2) return false;
    for(let i=2;i<=Math.sqrt(n);i++){
        if(n%i===0) return false;
    }
    return true;
}
let primes=nums.filter(isPrime);
console.log(primes);

//3rd
let sum=nums.reduce((acc,curr)=>acc+curr,0);
console.log("Sum:",sum);

//4th
let desc=nums.sort((a,b) =>b-a);
console.log(desc);
