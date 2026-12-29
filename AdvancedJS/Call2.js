const UserDetails = {
    name : "John",
    age : 19,
}

function PrintDetails (country){
        console.log (`Name of the User: ${this.name}, ${country}`);
    }

const UserDetails2 = {
    name : "Bob",
    age : 20,
}

//call can also be used for accessing the userdetails or userdetails2 in a function that is defined in neither of them:
PrintDetails.call(UserDetails, "India");
PrintDetails.call(UserDetails2, "USA");