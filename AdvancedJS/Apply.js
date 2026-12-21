//the only difference between call and apply is that you can pass multiple arguments in the function using an array list using apply instead of writing individual arguments using call.
const UserDetails = {
    name : "John",
    age : 19,
}

function PrintDetails (country, state){
        console.log (`Name of the User: ${this.name}, ${state}, ${country}`);
    }

const UserDetails2 = {
    name : "Bob",
    age : 20,
}

//call can also be used for accessing the userdetails or userdetails2 in a function that is defined in neither of them:
PrintDetails.apply(UserDetails,["Gujarat", "India"]);
PrintDetails.apply(UserDetails2,["Georgia", "USA"]);