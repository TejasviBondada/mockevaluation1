function counter(){
    let cnt=0;
    return function(){
        cnt+=1;
        return cnt;
    }
}
const c=counter();
console.log(c());
console.log(c());
console.log(c());
