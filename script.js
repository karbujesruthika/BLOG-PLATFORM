let posts = JSON.parse(localStorage.getItem("blogPosts")) || [];

function savePosts(){
localStorage.setItem("blogPosts", JSON.stringify(posts));
}

function addPost(){

const title = document.getElementById("title").value;
const content = document.getElementById("content").value;

if(title === "" || content === ""){
alert("Fill all fields");
return;
}

const post = {
id: Date.now(),
title,
content,
comments:[]
};

posts.unshift(post);

savePosts();

document.getElementById("title").value="";
document.getElementById("content").value="";

displayPosts();
}

function deletePost(id){

posts = posts.filter(post => post.id !== id);

savePosts();

displayPosts();
}

function addComment(id){

const input = document.getElementById(`comment-${id}`);

const text = input.value;

if(text === "") return;

const post = posts.find(post => post.id === id);

post.comments.push(text);

savePosts();

displayPosts();
}

function displayPosts(){

const postsContainer = document.getElementById("posts");

postsContainer.innerHTML="";

posts.forEach(post=>{

postsContainer.innerHTML += `

<div class="post-card">

<div class="post-title">${post.title}</div>

<p>${post.content}</p>

<button class="delete-btn" onclick="deletePost(${post.id})">
Delete
</button>

<h3>Comments</h3>

${post.comments.map(comment => `
<div class="comment">${comment}</div>
`).join("")}

<input type="text" id="comment-${post.id}" placeholder="Write comment">

<button class="comment-btn" onclick="addComment(${post.id})">
Add Comment
</button>

</div>

`;

});

}

displayPosts();