const UserDetails = {
    name : "John",
    age : 19,
    PrintDetails (){
        console.log (`Name of the User: ${this.name}`);
    },
}

UserDetails.PrintDetails();

const UserDetails2 = {
    name : "Bob",
    age : 20,
}

//accessing the printdetails function in the user details 2 can be done using call:
UserDetails.PrintDetails.call(UserDetails2);