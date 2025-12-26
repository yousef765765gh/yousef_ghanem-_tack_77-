const Add_posts = document.getElementById('add-post')
const add_title = document.getElementById('title')
const add_text = document.getElementById('addBody')
const add_user = document.getElementById('userId')
const save_form = document.querySelector('#to-add')

// select user
async function fillterUserSelect() {
    let usersData = await getUser()
    let users = usersData.users
    users.forEach(user => {
        add_user.innerHTML += `
        <option value="${user.id}">${user.firstName} ${user.lastName}</option>
        `
    });
}
// add new post
document.addEventListener('DOMContentLoaded', () => {
    fillterUserSelect();

    Add_posts.addEventListener('submit', (event) => {
        event.preventDefault();

        let newPost = {
            title: add_title.value,
            body: add_text.value,
            userId: add_user.value
        };

        fetch("https://dummyjson.com/posts/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newPost)
        })
        .then(response => response.json())
        .then(res => {
            alert("Post added successfully!");
            window.location.href = "index.html";
        })
        .catch(error => console.log(error));
    });
});



