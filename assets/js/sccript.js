const allpost = document.getElementById('contener_post')


// get post
async function getPost() {
    let posts = await fetch("https://dummyjson.com/posts")
    posts = await posts.json()
    return posts 
}

// read all post
async function read() {
    let postsData= await getPost()
    let usersData= await getUser()

    let posts = postsData.posts;
    let users = usersData.users;
    posts.forEach( post => {

        const user = users.find(u => u.id === post.userId);
        const userName = user ? `${user.firstName} ${user.lastName}`:'None';

        const shortBody = post.body.length > 150 ? 
            post.body.substring(0, 100) + '...' : post.body;

        allpost.innerHTML +=`
        <div class="card_Post" id="card_Post">
                    <h3>${post.title}</h3>
                    <p>${shortBody}</p>
                    <p class="like">&hearts; ${post.reactions.likes}</p>
                    <p>${userName}</p>
                    <button onclick="goToPostDetail(${post.id})">Read More</button>
                </div>
        `
    });
}


// go to post
function goToPostDetail(postId) {
    window.location.href = `post.html?id=${postId}`;
}
read()