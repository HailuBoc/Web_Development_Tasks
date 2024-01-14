// Task 23: Event Listeners and Button Click Logic

const output = document.getElementById("output");

// Click Event
document.getElementById("clickBtn").addEventListener("click", function() {
    output.innerHTML = "<p>Button clicked! ✓</p>";
    console.log("Click event triggered");
});

// Double Click Event
document.getElementById("doubleClickBtn").addEventListener("dblclick", function() {
    output.innerHTML = "<p>Button double-clicked! ✓✓</p>";
    console.log("Double click event triggered");
});

// Mouse Over Event
document.getElementById("hoverBtn").addEventListener("mouseover", function() {
    this.classList.add("highlight");
    output.innerHTML = "<p>Mouse is over the button</p>";
});

// Mouse Out Event
document.getElementById("hoverBtn").addEventListener("mouseout", function() {
    this.classList.remove("highlight");
    output.innerHTML = "<p>Mouse left the button</p>";
});

// Mouse Down Event
document.getElementById("mouseDownBtn").addEventListener("mousedown", function() {
    output.innerHTML = "<p>Mouse button pressed down</p>";
});

// Mouse Up Event
document.getElementById("mouseDownBtn").addEventListener("mouseup", function() {
    output.innerHTML = "<p>Mouse button released</p>";
});

// Keyboard Events
document.getElementById("keyInput").addEventListener("keydown", function(event) {
    output.innerHTML = "<p>Key pressed: " + event.key + "</p>";
});

document.getElementById("keyInput").addEventListener("keyup", function(event) {
    output.innerHTML = "<p>Key released: " + event.key + " | Input value: " + this.value + "</p>";
});

// Form Submit Event
document.getElementById("submitBtn").addEventListener("click", function() {
    const name = document.getElementById("nameInput").value;
    if (name) {
        output.innerHTML = "<p>Hello, " + name + "! Form submitted successfully.</p>";
    } else {
        output.innerHTML = "<p>Please enter your name first.</p>";
    }
});

// Input Change Event
document.getElementById("nameInput").addEventListener("change", function() {
    console.log("Input value changed to:", this.value);
});
