function fetchUserData(){
    return new Promise ((resolve, reject) => {
        setTimeout (() => {
            resolve ({user : "ABC", country: "India"})
        }, 3000);
    })
}

async function getUserData (){
    try {
        console.log ("Fetching User data...");
        const userData = await fetchUserData (); //awaits holds the program until a promise settles.
        console.log ("User Data fetched successfully");

        console.log ("User data: ", userData);
    } catch (error){
        console.log ("Error Fetching Data", error);
    }
}
getUserData();
//even if the fetching user data function fails, the code catches the error, throws it and then moves on to the next line of code.