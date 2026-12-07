let weight = prompt("Enter Your Weight");
let age = prompt("Enter Your Age")
if(weight >= 60 && weight <= 75 && age >= 18 <= 25){
    console.log("Your FIT");
    
}else if(weight >=75 && age <=18){
    console.log("Your Not Fit");
    
} else if (weight < 60 && age < 18) {
    console.log("Your Child");
}else("Other Cause Your Good")