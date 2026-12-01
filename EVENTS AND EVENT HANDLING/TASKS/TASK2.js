let form = document.querySelector("form");

let ips = document.querySelectorAll("input");

let main= document.querySelector("#main");

form.addEventListener("submit", function(dets){
//this command prevents the page from reloading once submit button is pressed.
dets.preventDefault();  

//both these elements will be created once the form is submitted. 
//this is the main element i.e., the box inside which the profile of the person will be shown.
let card=document.createElement("div");
card.classList.add("card");
//this mainly contains the profile picture.
let profile=document.createElement("div");
profile.classList.add("profile");

//creating and setting the photo or the profile picture:
let img=document.createElement("img");
//since ips is selected using querySelectorAll, all the data entered in ips is stored in the form of an array.
img.setAttribute("src", ips[0].value);

//creating an element for the name of the candidiate:
let h3=document.createElement("h3");
h3.textContent = ips[1].value;

//creating an element for the occupation of the candidiate:
let h5= document.createElement("h5");
h5.textContent= ips[2].value;

//creating an element for the information regarding the candidiate:
let p= document.createElement("p");
p.textContent= ips[3].value;

//this attaches the image inside the profile tag:
profile.appendChild(img);

//this attaches the whole profile div i.e, the image in the card div:
card.appendChild(profile);


//attaching the rest of the information inside the card div:
card.appendChild(h3);
card.appendChild(h5);
card.appendChild(p);


//attaching the card div to the main div:
main.appendChild(card);

//after the form is submitted, i.e, the submit button is clicked, all the data entered by the user must be deleted from the ips array and a blank form must be displayed along with a card of the details entered.
ips.forEach(function(inp){
    if (inp.type!=="submit" ){
        inp.value= "";
    }
});
});