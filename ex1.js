const num=[1,2,3,4,5];
const even =num.filter((i)=>(i%2));
const even =num.filter("num=",num);
console.log("even",even);
const square =even.map((i)=>(i*i));
console.log("sum=",sum);