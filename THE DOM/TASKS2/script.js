

//example 1: Accessing DOM elements.
document.getElementById("changeTextButton").addEventListener("click", function (){
   let para = document.getElementById("myParagraph");
   para.textContent = "The paragraph is changed!"
})

//example 2: Traversing the DOM.
document.getElementById("highlightFirstCity").addEventListener("click", function (){
    let FirstCity = document.getElementById("citiesList");
    let subject = FirstCity.firstElementChild;
    subject.classList.add("highlight");
})

//example 3: Manipulating DOM elements.
document.getElementById("changeOrder").addEventListener("click", function(){
    let order = document.getElementById("coffeeType");
    order.textContent = "Espresso";
    order.style.backgroundColor = "brown";
})

//example 4: Creating and Inserting Elements.
document.getElementById("addNewItem").addEventListener("click", function () {
  let newItem = document.createElement("li");
  newItem.textContent = "Eggs";

  document.getElementById("shoppingList").appendChild(newItem);
});

//example 5: Removing the DOM elements.
document.getElementById("removeLastTask").addEventListener("click", function (){
    let taskList = document.getElementById("taskList");
    taskList.lastElementChild.remove();
})

//example 6: Event handling in the DOM.
document.getElementById("clickMeButton").addEventListener("click", function(){
    alert("Button-Clicked!");
})
//in this example you may use different types of event listeners.

//example 7: Event Delegation: IMP example
document.getElementById("teaList").addEventListener("click", function (event){
    if (event.target && event.target.matches('.teaItem')){
        alert ("You selected: " + event.target.textContent);
    }
})

//example 8: Form Handling.
document.getElementById("feedbackForm").addEventListener("submit", function (event){
    event.preventDefault(); //this is the first step while handling any form related DOM questions i.e., preventing the default behavior of the form that is to submit.
    let feedback = document.getElementById("feedbackInput").value;
    document.getElementById("feedbackDisplay").textContent = `Feedback is ${feedback}`;
})

//example 9: DOM Content Loaded.
document.addEventListener ("DOMContentLoaded", function(){
    document.getElementById("domStatus").textContent = "DOM fully loaded!";
})

//example 10: CSS Classes Manipulation.
document.getElementById("toggleHighlight").addEventListener("click", function (){
    let descriptionText = document.getElementById("descriptionText");
    descriptionText.classList.toggle("highlight");
    descriptionText.style.color = "purple";
})