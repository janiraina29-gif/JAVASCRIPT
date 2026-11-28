//create an upload file input type and customize a button according to your preferences, but when the user clicks on your customized button, the original input file type button must be clicked and must be in action.


//clicking on the customized btn performs the function of the input tag.
let btn = document.querySelector(".btn");
let ip = document.querySelector("input");
btn.addEventListener("click", function(){
    ip.click();   //clicking on the input button through javascript. VERY IMPORTANT.
})

//to display the name of the file inside the button once a file is selected.
ip.addEventListener("change", function(dets){
   // console.log(dets);  : to check in which property is the name of the file stored.
    btn.textContent=dets.target.files[0].name;
})