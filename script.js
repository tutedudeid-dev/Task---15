let array = [1,2,3,4,5,6,7,8,9,10,2,1,2,3,4]

// Question 01
let f1 = () => {
    let max = 0;
for(let i = 0;i<array.length;i++){
    if(array[i] > max){
        max = array[i]
    }
}

console.log("Maximum number in the array : "+max);
}

//Question - 02

let f2 = function(){
    let sum = 0;
for(let i =0 ; i<array.length;i++){
    sum += array[i]
}
console.log("The sum of all the number in the array is : "+sum);
}

// Question - 03

function f3(){
    let count = 0;
for(let i = 0;i<array.length;i++){
    if(array[i]%2 != 0){
        count++;
    }
}
console.log("Total number of odd numbers are : "+count);
}

f1();
f2();
f3();


