
const editPost = document.querySelector('#edit_post')
const editTitle = document.getElementById('edit-title')
const editText = document.getElementById('edit-body')
const saveEdit = document.getElementById('save_edite')
const editUser = document.getElementById('editUserId')

const search = window.location.search;
const params =new URLSearchParams(search)
const postId = params.get('id');

// edit
async function fillterEditPost() {
    const post = await getPostDetails(postId);
    editTitle.value = post.title,
    editText.value = post.body
}

// edit post
editPost.addEventListener('submit' , (event) =>{
    event.preventDefault();
    let editPost={
        title: editTitle.value,
        body: editText.value,
    }
    fetch(`https://dummyjson.com/posts/${postId}` ,{
        method :"PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editPost)
    })
    .then(res => res.json())
    .then(res => {
            alert("Post Edite successfully!");
            window.location.href = `post.html?id=${postId}`;
        })
    .catch(erorr => console.log(erorr))
})
document.addEventListener('DOMContentLoaded', () =>{;
    fillterEditPost();
});