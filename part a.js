//q1
let arr1=[10,20,30]
let arr2=[40,50]

let combined=[...arr1,...arr2]
console.log(combined)

//q2
let person={name:"Venu",age:25}
let extra={city:"Banglore"}
let profile={...person,...extra}
console.log(profile)

//q3
function sumAll(...args){
    return args.reduce((sum,val)=>sum+val,0)
}

//q4
let numbers=[10,20,30,40,50];
let [a,...remaining]=numbers;
console.log(a);
console.log(remaining);

//q5
let user={name:"Alice",address={
    city:"Banglore",
    pin:560001,
    geo={lat:11.22,lng:77.33}
}
};
const {address:{city,geo:{lat,lng}}}=user;

//q6
const multiply=(a,b)=>a*b;

//q7
let emp={
    name:"Prakash",
    details:{
        department:"IT",
    profile:{role:"Developer"} 
  }
};
let role=emp?.details?.profile?.role;