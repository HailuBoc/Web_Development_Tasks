// Task 26: Async/Await Syntax

const output = document.getElementById("output");

// Simple async/await function
async function fetchUserData() {
    output.innerHTML = '<p class="loading">Loading user data...</p>';
    
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        
        if (!response.ok) {
            throw new Error("Failed to fetch user data");
        }
        
        const user = await response.json();
        
        console.log("User:", user);
        
        output.innerHTML = `
            <h3 class="success">✓ User Data Fetched Successfully</h3>
            <div class="data-item">
                <h3>${user.name}</h3>
                <p><strong>Username:</strong> ${user.username}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Website:</strong> ${user.website}</p>
                <p><strong>Company:</strong> ${user.company.name}</p>
            </div>
        `;
    } catch (error) {
        console.error("Error:", error);
        output.innerHTML = '<p class="error">✗ Error: ' + error.message + '</p>';
    }
}

// Fetch multiple resources with async/await
async function fetchMultipleResources() {
    output.innerHTML = '<p class="loading">Loading multiple resources...</p>';
    
    try {
        // Fetch user and posts concurrently
        const [userResponse, postsResponse] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users/1"),
            fetch("https://jsonplaceholder.typicode.com/posts?userId=1&_limit=3")
        ]);
        
        if (!userResponse.ok || !postsResponse.ok) {
            throw new Error("Failed to fetch resources");
        }
        
        const user = await userResponse.json();
        const posts = await postsResponse.json();
        
        console.log("User:", user);
        console.log("Posts:", posts);
        
        let html = `
            <h3 class="success">✓ Multiple Resources Fetched Successfully</h3>
            <div class="data-item">
                <h3>User: ${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
            </div>
            <h3>Posts by ${user.name}:</h3>
        `;
        
        posts.forEach(post => {
            html += `
                <div class="data-item">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            `;
        });
        
        output.innerHTML = html;
    } catch (error) {
        console.error("Error:", error);
        output.innerHTML = '<p class="error">✗ Error: ' + error.message + '</p>';
    }
}

// Error handling with async/await
async function handleError() {
    output.innerHTML = '<p class="loading">Demonstrating error handling...</p>';
    
    try {
        // This will fail because the URL is invalid
        const response = await fetch("https://jsonplaceholder.typicode.com/invalid-endpoint");
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const data = await response.json();
        output.innerHTML = '<p class="success">Data: ' + JSON.stringify(data) + '</p>';
    } catch (error) {
        console.error("Caught error:", error);
        output.innerHTML = `
            <h3 class="error">✓ Error Handled Successfully</h3>
            <div class="data-item">
                <p><strong>Error Type:</strong> ${error.name}</p>
                <p><strong>Error Message:</strong> ${error.message}</p>
                <p>This demonstrates proper error handling with async/await.</p>
            </div>
        `;
    }
}

// Clear Output
function clearOutput() {
    output.innerHTML = '<p>Output cleared. Click a button to run async/await examples.</p>';
}
