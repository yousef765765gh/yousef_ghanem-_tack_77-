const postContent = document.getElementById('post-detail-container')
const commentsContainer = document.getElementById('comments')
const editBtn =document.getElementById('edit-btn') 
let allUsers = [];


// get comment
async function getComment(postId) {
    let comments = await fetch(`https://dummyjson.com/posts/${postId}/comments`)
    comments=await comments.json()
    return comments
}


// show post and btn edit and delete
async function showPostDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    if (!postId) {
        return console.log("erorr");
    }
    const [post, usersData, commentsData] = await Promise.all([
            getPostDetails(postId),
            getUser(),
            getComment(postId)
    ]);


    const users = usersData.users
    const user = users.find(u => u.id === post.userId);
    const userName = user ? `${user.firstName} ${user.lastName}` : 'None';

    postContent.innerHTML =`
        <div id="post-content" class="post-content">
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <p class="like">&hearts; ${post.reactions.likes}</p>
            <p>${(post.tags ?? []).map(tag => `<span class="tag">${tag}</span>`).join('')}</p>
            <p>Name: ${userName}</p>
        </div>
        <button id="edit-btn" class="btn btn-edit" onclick="goToedit(${post.id})">Edit Post</button>
        <button id="delete-btn" class="btn btn-delete" onclick="deletePost(${post.id})">Delete Post</button>
    `

    const commentsArr= commentsData.comments;
    commentsArr.forEach(comment => {
        commentsContainer.innerHTML +=  `
            <div class="commentElement">
                    <h3>${comment.user.username}</h3>
                    <p>${comment.body}</p>
            </div>
        ` 
    });
}


// go to edit
function goToedit(postId) {
    window.location.href = `edit.html?id=${postId}`;
}


// delete post
async function deletePost(postId) {
    fetch(`https://dummyjson.com/posts/${postId}` , {
        method : "DELETE"
    })
    .then(res => res.json())
    .then(res => {
        alert("Post Delete successfully!");
        window.location.href = "index.html"
    })
}

document.addEventListener('DOMContentLoaded', showPostDetail);
