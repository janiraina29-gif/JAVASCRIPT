
document.querySelector(".nav").addEventListener("click", function(){
    alert("Clicked!");
})

//when you click on the button, since it doesnt have an event listener of its own, it goes on to see if there is an event listener on its parent element. since nav is its parent element, and it does have an event listener, the button takes upon the event listener of its parent div. 