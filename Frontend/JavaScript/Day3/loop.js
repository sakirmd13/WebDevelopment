// For loop
// for (initilization; condition; update){

// }

// step 1  initilization
// step 2 condition
// step 3 condtion jab tak true hai tab tak chalega step 1 bas ek bar chalega
// step=4 update
// for (let i = 1; (j = i < 10); i++) {
//   console.log(`items ${i} = ${i}`);
// }
// for (let i = 1; (j = i <=10); i++) {    
//   console.log(`items ${i} = ${i}`);
// }


// While loop
// i=intilization
// while(conditon){
//     updation
// }

// i=0;
// while(i<=5){
//     console.log(`items ${i} = ${i}`);
//     i++;
// }


// do while

// conditon true
// let i=0

// do{
//     console.log(`items ${i} = ${i}`);
//     i++
// }
// while(i<=5)

// // condition false me ek bar chalega hi loop
// let j=0

// do{
//     console.log(`items ${j} = ${j}`);
//     j++
// }
// while(j<=-5)


// break and continue
// break ko use karte hai stop and exit
// for (let i=0 ; i<=5; i++){
//     if (i===3){
//         break;
//     }
//     console.log(`items ${i} = ${i}`);
// }


// // continue ko use karte hai break and continue
// for (let i=0 ; i<=5; i++){
//     if (i===3){
//         continue;
//     }
//     console.log(`items ${i} = ${i}`);
// }
// for (let i=0 ; i<=10; i++){
//     if (i===3 || i===7 || i===9){
//         continue;
//     }
//     console.log(`items ${i} = ${i}`);
// }
// for (let i=0 ; i<=10; i++){
//     if (i%2 !==0){
//         continue;
//     }
//     console.log(`items ${i} = ${i}`);
// }


// 5 ka table
for (let j =1 ; j<=10; j++){
    console.log(`5 * ${j}= ${5*j}`)
}