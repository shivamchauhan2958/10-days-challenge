//Task1
{
  let age=18;
  if(age>=18){
    console.log("Eligible to vote");
  }
  else{
    console.log("Not Eligible to vote");
  }
}
//Task2
{
    let num=0;
    if(num==0){
        console.log("Zero");
    }
    else if(num>0){
        console.log("Positive");
    }
    else{
        console.log("Negative");
    }
}
//Task3
{
    let marks=80;
    if(marks>=90){
        console.log("A");
    }
    else if(marks>=75){
        console.log("B");
    }
    else if(marks>=50){
        console.log("C");
    }
    else{
        console.log("Fail");
    }
}
//Task4
{
    let year=2024;
    if(year%400==0){
        console.log(`${year} is a leap year`);
    }
    else if(year%4==0&&year%100!=0){
        console.log(`${year} is a leap year`);
    }
    else{
        console.log(`${year} is not a leap year`);
    }
}
//Task5
{
    let a=15;
    let b=42;
    let c=27;
    if(a>=b&&a>=c){
        console.log(`Largest: ${a}`);
    }
    else if(b>=a&&b>=c){
        console.log(`Largest: ${b}`);
    }
    else {
        console.log(`Largest: ${c}`);
    }

}
//Task6
{
    let day =3;
    switch (day) {
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        
        case 3:
            console.log("Wensday");
            break; 
        
        case 4:
            console.log("Thursday");
            break;       
        
        case 5:
            console.log("Friday");
            break;
        
        case 6:
            console.log("Saturday");
            break;
        
        case 7:
            console.log("Sunday");
            break;  
        default :
            console.log("Invalid day");          
    }
}
//Task7
{
    let num=7;
    let n = num%2==0 ? `${num} is even` : `${num} is odd`;
    console.log(n);

}
//Task8
{
    console.log(5 == "5");
console.log(5 === "5");
console.log(0 == false);
console.log(null == undefined);
console.log(null === undefined);
console.log(NaN === NaN);
console.log(Boolean(0), Boolean(""), Boolean("hello"), Boolean([]), Boolean(null),
Boolean(undefined), Boolean("0"));
}

