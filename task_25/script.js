// Task 25: Fetch API

const output = document.getElementById("output");

// Fetch Posts
function fetchPosts() {
    output.innerHTML = '<p class="loading">Loading posts...</p>';
    
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(data => {
            console.log("Posts:", data);
            let html = '<h3 class="success">✓ Posts Fetched Successfully</h3>';
            data.forEach(post => {
                html += `
                    <div class="post">
                        <h3>${post.title}</h3>
                        <p>${post.body}</p>
                        <small>Post ID: ${post.id} | User ID: ${post.userId}</small>
                    </div>
                `;
            });
            output.innerHTML = html;
        })
        .catch(error => {
            console.error("Error:", error);
            output.innerHTML = '<p class="error">✗ Error fetching posts: ' + error.message + '</p>';
        });
}

// Fetch Users
function fetchUsers() {
    output.innerHTML = '<p class="loading">Loading users...</p>';
    
    fetch("https://jsonplaceholder.typicode.com/users?_limit=5")
        .then(response => response.json())
        .then(data => {
            console.log("Users:", data);
            let html = '<h3 class="success">✓ Users Fetched Successfully</h3>';
            data.forEach(user => {
                html += `
                    <div class="post">
                        <h3>${user.name}</h3>
                        <p><strong>Email:</strong> ${user.email}</p>
                        <p><strong>Phone:</strong> ${user.phone}</p>
                        <p><strong>Website:</strong> ${user.website}</p>
                    </div>
                `;
            });
            output.innerHTML = html;
        })
        .catch(error => {
            output.innerHTML = '<p class="error">✗ Error fetching users: ' + error.message + '</p>';
        });
}

// Fetch Comments
function fetchComments() {
    output.innerHTML = '<p class="loading">Loading comments...</p>';
    
    fetch("https://jsonplaceholder.typicode.com/comments?_limit=5")
        .then(response => response.json())
        .then(data => {
            console.log("Comments:", data);
            let html = '<h3 class="success">✓ Comments Fetched Successfully</h3>';
            data.forEach(comment => {
                html += `
                    <div class="post">
                        <h3>${comment.name}</h3>
                        <p>${comment.body}</p>
                        <small>By: ${comment.email} | Post ID: ${comment.postId}</small>
                    </div>
                `;
            });
            output.innerHTML = html;
        })
        .catch(error => {
            output.innerHTML = '<p class="error">✗ Error fetching comments: ' + error.message + '</p>';
        });
}

// Fetch Todos
function fetchTodos() {
    output.innerHTML = '<p class="loading">Loading todos...</p>';
    
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
        .then(response => response.json())
        .then(data => {
            console.log("Todos:", data);
            let html = '<h3 class="success">✓ Todos Fetched Successfully</h3>';
            data.forEach(todo => {
                const status = todo.completed ? "✓ Completed" : "○ Pending";
                html += `
                    <div class="post">
                        <h3>${todo.title}</h3>
                        <p><strong>Status:</strong> ${status}</p>
                        <small>User ID: ${todo.userId}</small>
                    </div>
                `;
            });
            output.innerHTML = html;
        })
        .catch(error => {
            output.innerHTML = '<p class="error">✗ Error fetching todos: ' + error.message + '</p>';
        });
}

// Clear Output
function clearOutput() {
    output.innerHTML = '<p>Output cleared. Click a button to fetch data.</p>';
}
