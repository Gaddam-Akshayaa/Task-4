const postsContainer = document.getElementById("posts");

function addPost(){

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if(title === "" || content === ""){
        alert("Please fill all fields");
        return;
    }

    const postDiv = document.createElement("div");
    postDiv.classList.add("post");

    postDiv.innerHTML = `
        <h2>${title}</h2>
        <p>${content}</p>

        <button class="delete-btn">
            Delete Post
        </button>

        <div class="comment-box">
            <input type="text" placeholder="Write comment">
            <button>Add Comment</button>

            <div class="comments"></div>
        </div>
    `;

    // Delete Post
    postDiv.querySelector(".delete-btn").addEventListener("click", function(){
        postDiv.remove();
    });

    // Add Comment
    const commentBtn = postDiv.querySelector(".comment-box button");

    commentBtn.addEventListener("click", function(){

        const commentInput = postDiv.querySelector(".comment-box input");

        if(commentInput.value === ""){
            alert("Enter comment");
            return;
        }

        const commentDiv = document.createElement("div");
        commentDiv.classList.add("comment");

        commentDiv.innerText = commentInput.value;

        postDiv.querySelector(".comments").appendChild(commentDiv);

        commentInput.value = "";
    });

    postsContainer.appendChild(postDiv);

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}