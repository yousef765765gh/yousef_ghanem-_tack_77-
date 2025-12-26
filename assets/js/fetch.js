
// get post by id
async function getPostDetails(postId) {
    let posts = await fetch(`https://dummyjson.com/posts/${postId}`)
    posts = await posts.json()
    return posts 
}


// get all usser
async function getUser() {
    let users = await fetch("https://dummyjson.com/users?limit=208")
    users = await users.json()
    return users
}