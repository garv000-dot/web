// function menghitung(a, b) {
//     let c = a + b;
//     console.log(c);
// }

// menghitung(5, 5);

// function perkenalan(NamaDepan) {
//   const greeting= `Hello ${NamaDepan}`;
//   return greeting;
// }

// const result = perkenalan("Rudi");
// console.log(result);

// function isContain(array, searchValue) {
//     for (const element of array){
//       if (element === searchValue){
//         return true;
//       }

//     }
//     return false;
// }

// console.log(isContain([1, 5, 8, 7, 6, 3, 4, 9, 2, 10], 11));

function register(NamaDepan = "Rudi", namaBelakang = "Hartono") {
    console.log(NamaDepan);
    console.log(namaBelakang);
}

register("Suharjo");