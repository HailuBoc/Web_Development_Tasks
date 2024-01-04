// Task 27: Build a small API-driven project

const postsContainer = document.getElementById("postsContainer");
const messageDiv = document.getElementById("message");
const statsDiv = document.getElementById("stats");

// Fetch user posts
async function fetchUserPosts() {
    const userId = document.getElementById("userIdInput").value;
    
    if (!userId || userId < 1 || userId > 10) {
        messageDiv.innerHTML = '<div class="error">Please enter a valid User ID (1-10)</div>';
        return;
    }
    
    postsContainer.innerHTML = '<div class="loading">Loading posts...</div>';
    messageDiv.innerHTML = '';
    
    try {
        // Fetch user data and posts concurrently
        const [userResponse, postsResponse] = await Promise.all([
            fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
            fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
        ]);
        
        if (!userResponse.ok || !postsResponse.ok) {
            throw new Error("Failed to fetch data");
        }
        
        const user = await userResponse.json();
        const posts = await postsResponse.json();
        
        console.log("User:", user);
        console.log("Posts:", posts);
        
        // Display stats
        document.getElementById("postCount").textContent = posts.length;
        document.getElementById("userName").textContent = user.name;
        statsDiv.style.display = "grid";
        
        // Display success message
        messageDiv.innerHTML = `<div class="success">✓ Successfully loaded ${posts.length} posts by ${user.name}</div>`;
        
        // Display posts
        displayPosts(posts);
    } catch (error) {
        console.error("Error:", error);
        messageDiv.innerHTML = '<div class="error">✗ Error: ' + error.message + '</div>';
        postsContainer.innerHTML = '';
        statsDiv.style.display = "none";
    }
}

// Display posts in grid
function displayPosts(posts) {
    postsContainer.innerHTML = '';
    
    posts.forEach(post => {
        const postCard = document.createElement("div");
        postCard.className = "post-card";
        postCard.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <div class="post-meta">
                <span>Post ID: ${post.id}</span>
                <span>User ID: ${post.userId}</span>
            </div>
        `;
        postsContainer.appendChild(postCard);
    });
}

// Clear posts
function clearPosts() {
    postsContainer.innerHTML = '';
    messageDiv.innerHTML = '';
    statsDiv.style.display = "none";
    document.getElementById("userIdInput").value = "1";
}

// Load default posts on page load
window.addEventListener("load", function() {
    fetchUserPosts();
});
