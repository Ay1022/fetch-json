// Task 3: shortestTitle (Medium)
// Find the post with the shortest title.
//
// - Fetch API + "/posts?_limit=10".
// - Use reduce to find the post with the shortest title. Compare title.length.
// - Log the title and then its length.
//
// Expected result:
// qui est esse
// 12

const API = "https://jsonplaceholder.typicode.com";

// your code
fetch(API + "/posts?_limit=10")
    .then(response => response.json())
    .then(posts =>{
        const shortestPosts = posts.reduce((shortests , current)=>{
            if (current.title.length < shortests.title.length){
                return current;
            }else{
                return shortests;
            }
        });
        console.log(shortestPosts.title)
        console.log(shortestPosts.title.length)
    })