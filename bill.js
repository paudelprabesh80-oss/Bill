const amount = document.querySelector(".amount-container")
const prize = document.querySelector("#prize")
const boxes = document.querySelectorAll(".good");
const people = document.querySelector(".people")
const button = document.querySelector(".btn")
const active = document.querySelector("#active")
const bills = document.querySelector(".btn")
const work = document.querySelector("#tips")
const total = document.querySelector("#total")
const person = document.querySelector("#person")
const reset = document.querySelector("#reset")

const box1 = document.querySelector("#box-1")
const box2 = document.querySelector("#box-2")
const box3 = document.querySelector("#box-3")
const box4 = document.querySelector("#box-4")
const box5 = document.querySelector("#box-5")
const box6 = document.querySelector("#box-6")

let rupeevalue = 0;
let man = 0;
let tip = 0;
let valueofbills = 0;
prize.addEventListener("input", ()=> {
 rupeevalue = parseFloat(prize.value);
    console.log(rupeevalue)
   
})

function tiphandle(percent) {
return (percent/100)*rupeevalue
}


function handleboxclick(percent) {
 tip = tiphandle(percent)
    console.log(tip)
    
}

box1.addEventListener("click", ()=> handleboxclick(5))
box2.addEventListener("click", ()=> handleboxclick(10))
box3.addEventListener("click", ()=> handleboxclick(15))
box4.addEventListener("click", ()=> handleboxclick(25))
box5.addEventListener("click", ()=> handleboxclick(50))
box6.addEventListener("click", ()=> handleboxclick(75))






boxes.forEach((box) => {
    amount.addEventListener("click", ()=> {
        box.style.backgroundColor = "blue";
        box.disabled = false;
        box.style.color = "white"
// let prize = amount.innerHTML
// console.log(prize)
   });  
});

active.addEventListener("input", ()=> {
     man = parseInt(active.value);
    console.log(man)
    return man
})


people.addEventListener("click", ()=> {
button.disabled = false;
button.style.color = "black"

})

bills.addEventListener("click", ()=> {
if (man === 0) {
    console.log("Number of people cannot be zero.");
    return;  
}



 valueofbills = (rupeevalue/man)-tip;
console.log(valueofbills);

work.innerText = `${tip}`
total.innerText = `${tip+rupeevalue}`
person.innerText = `${valueofbills}`

reset.disabled = false;
})
    reset.addEventListener("click", () => {
        
        prize.value = '';
        active.value = '';
        
     
        work.innerText = '0';
        total.innerText = '0';
        person.innerText = '0';
        
       
        boxes.forEach((box) => {
            box.style.backgroundColor = '';  
            box.style.color = ''; 
            box.disabled = false;  
        });
        

        // rupeevalue = 0;
        // man = 0;
        // tip = 0;
        // valueofbills = 0;
    

        button.disabled = true;
        button.style.color = 'gray'; 
        

        reset.disabled = true;
    });
    


