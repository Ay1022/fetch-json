// Task 4: loadOrNull (Medium)
// Write a function that never throws.
//
// - Write an async function load(url). It returns the data of the response. If anything goes wrong, return null: a network error or an HTTP error (response.ok is false). Use try / catch.
// - In main: go through the urls. For every url log "Loaded" when load returns data, or "Failed" when it returns null.
//
// Expected result:
// Loaded
// Failed
// Failed

const urls = [
  "https://jsonplaceholder.typicode.com/posts/1",
  "https://jsonplaceholder.typicode.com/posts",
  "https://no-such-host.invalid/posts/1",
];

// your code
async function load(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data;

  } catch (error) {
    return null;
  }
}

async function main() {
  for (const url of urls) {
    const result = await load(url);

    if (result !== null) {
      console.log("Loaded");
    } else {
      console.log("Failed");
    }
  }
}

main();