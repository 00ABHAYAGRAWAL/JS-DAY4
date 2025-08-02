let x = 5;
if (x>10){
    console.log('x is grater than 10');
 } else{
        console.log('x is smaller or equal to 10');
    }
// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 

    let a = 2;
    if (a%2 === 0){                         //output - a is even
        console.log('a is even');
    }
    else{
        console.log('odd')
    }
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// let day = parseInt(prompt('enter a number'));
// let res;
// switch (day) {
//     case 1:
//         res = 'monday';
//         break;
//     case 2:
//         res = 'Tuesday';
//         break;
//     case 3:
//         res = 'Wednesday';
//         break;
//     case 4:
//         res = 'Thursday';
//         break;
//     case 5:
//         res = 'Friday';
//         break;
//     case 6:
//         res = 'Saturday';
//         break;
//     case 7:
//         res = 'Sunday';
//         break;    

//     default:
//         res = 'invalid number';
//         break;
// }

// console.log(res);

//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


// let marks = parseInt(prompt('enter your marks'));
// let result;
// switch (true) {
//     case (marks >= 0 && marks <= 10):
//         result = 'E';
//         break;
//     case (marks >=11 && marks <=20 ):
//         result = 'D';
//         break;
//     case (marks>=21 && marks <=30):
//         result = 'C';
//         break;
//     case (marks>=31 && marks <=40):
//         result = 'B';
//         break;
//     case (marks>=41 && marks <=50):
//         result = 'A';
//         break;

//     default:
//         result = 'out'
//         break;
// }
// console.log(result);

//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

let num = parseInt(prompt('enter month number'));
let res;
switch (num) {
    case 1:
        res='January'
        break;
    case 2:
        res='February'
        break;
    case 3:
        res='March'
        break;
    case 4:
        res='April'
        break;
    case 5:
        res='May'
        break;
    case 6:
        res='June'
        break;
    case 7:
        res='July'
        break;
    case 8:
        res='August'
        break;
    case 9:
        res='September'
        break;
    case 10:
        res='October'
        break;
    case 11:
        res='November'
        break;
    case 12:
        res='December'
        break;

    default:
        res='wrong num'
        break;
}
console.log(res)




