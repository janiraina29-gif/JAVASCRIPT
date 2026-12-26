function fetchPostData (){
    return new Promise ((resolve) => {
        setTimeout(() => {
            resolve ("Post Data Fetched!");
        }, 1000);
    });
}

function fetchCommentData (){
    return new Promise ((resolve) => {
        setTimeout(() => {
            resolve ("Comment Data Fetched!");
        }, 2000);
    })
}

async function getBlogData (){
    try {
        console.log ("Fetching Blog Data...");
        //const PostData = await fetchPostData ();
        //const commentData = await fetchCommentData();
        //another method of doing this is using the "promise.all" method to await these functions.
        const [PostData, commentData] = await Promise.all([
            fetchPostData(), 
            fetchCommentData(),

        ]);
        console.log (PostData);
        console.log (commentData);
        console.log ("Blog Data Fetched succesfully!");
    } catch (error) {
        console.error ("Error fetching data!", error);
    }
}

getBlogData();