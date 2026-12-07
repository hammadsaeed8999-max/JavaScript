// ====================================================================================
// let name = prompt("Enter Your Name");
// let num = prompt("Enter Your Roll Number");
// console.log("Student-Name:", "name");      //String Data Type   
// console.log("Student-Roll-Number:", num);   //Number Data Type 
// ====================================================================================

// let num1 = Number(prompt("Total Marks"));
// let num2 = Number(prompt("Obatin Marks"));
// let sum = num1 + num2;
// let persentage = (num2 / num1) *100;
// let multiplay = (num1 * num2)
// console.log("Total MARKS", sum)  //Sum
// console.log("Persntage", persentage)  //Persentage
// console.log("Multiplay Marks", multiplay) //Multiplay

// let totalbill = Number(prompt("Enter Your Bill Amount"));
// let discount = Number(prompt("Enter Your Discount"));
// let persentage = (totalbill * 10) / 100;
// console.log(persentage)
// let type = typeof(totalbill)
// let type2 = typeof(discount)
// console.log(type + type2);
 
// let totalCost = 1 + 3 * 4;
// console.log(totalCost)

// let addition;
// addition=10 - 10;
// console.log(addition)

// let firstname= prompt("hammad");
// let lastname= prompt("saeed");
// let fullname= (firstname + " " + lastname);
// console.log(fullname);

// // Moduls operatores in javascript
// let modoles;
// modoles= 10%6;
// console.log(modoles);

// ======comparion operation=====
// if(true){
//     console.log(2==="2")
//     console.log(4==4)
// }


// let name1 = prompt("Enter Your Name");
// let fathername = prompt("Enter Your Father Name");
// let english = Number (prompt("Enter Your English Marks"));
// let math = Number(prompt("Enter Your Math Marks"));
// let urdu = Number(prompt("Enter Your Urdu Marks"));
// let total = prompt("Enter Your Total Marks");
// let Obatin = prompt("Enter Your Obtain Marks");
// let sum = english + math + urdu
// let persentage= total/Obatin*100
// console.log(sum);
// console.log("Student Name: " + name1);
// console.log("Father Name: " + fathername);
// console.log("Total Marks: " + sum);
// console.log("Percenatge: " + persentage);


// let sign = +prompt("Enter Your Sign + , - ")
// let num = +prompt("Enter Your Number")
// let num2 = +prompt("Enter Your sECOND nUMBER")
// if (sign === "+"){
//     console.log(num + num2);
// }else if (sign === "-"){
//     console.log(num-num2)
// }else{
//     console.log("NOT MATCH")
// }



let name = +prompt("Enter Your Name")
let id = +prompt("Enter Your Id")
if (id === 1234){
    if(name == "Rayaan" ){
        console.log("Hello Rayyan")
    } else if (name == "Umer"){
        console.log("Hello Umer")
    } else if (name == "Aliyan"){
        console.log("Hello Aliyan")
    } else{
        console.log("NOT MATCH")
    }
    console.log("Hello Hammad")
}


let weight = +prompt("Enter Your Weight");
let Age = +prompt("Enter Your Age");
if (weight >= 60 && weight <= 75 && Age >= 19 <= 25){
    console.log("Your Fit")
}else if (weight > 75 && Age < 18){
    console.log("Your Weight is Good")
} else if (weight < 75 && Age > 18)
    console.log("Your Weight is  High Your Are Not Fit")
else if (weight < 75 && Age < 18)
    console.log("Your  Child")

    else{
    console.log("Good")
}