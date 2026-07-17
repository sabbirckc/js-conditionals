/**
 * MULTIPLE CONDITIONS
 * 
 * 
 * 
 * 
 * 
 * 
*/

const salary = 75000;
const isBCS = false;
const hasCar = true;

if(salary > 50000 && isBCS === true && hasCar){
    // console.log('su........patro');
}
else{
    // console.log('tor kopale biye nai');
}

if(salary > 75000 || isBCS === true || hasCar){
    console.log('biye korano jay');
}
else {
    console.log('biye deya jabe na');
}

// ---------------------------------------------

if((salary > 50000 && hasCar) || isBCS){
    
}