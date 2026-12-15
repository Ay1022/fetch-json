// Task 7: queryParams (Medium)
// Use query parameters to get only the data you need.
//
// - Fetch API + "/posts?userId=2&_limit=3".
// - Log the number of posts.
// - Log true or false: does every post have userId equal to 2? Use every.
//
// Expected result:
// 3
// true

const API = "https://jsonplaceholder.typicode.com";

// your code
fetch(API + "/posts?userId=2&_limit=3")
    .then(response => response.json())
    .then(posts => {
        console.log(posts.length);

        const allUser2 = posts.every(post => post.userId === 2);

        console.log(allUser2);
    });