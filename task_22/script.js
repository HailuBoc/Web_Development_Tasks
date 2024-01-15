// Task 22: DOM Selection and Manipulation

function selectById() {
    const element = document.querySelector("h1");
    console.log("Selected by ID:", element);
    document.getElementById("output").innerHTML = "Selected element: " + element.textContent;
}

function selectByClass() {
    const elements = document.querySelectorAll(".box");
    console.log("Selected by class:", elements);
    document.getElementById("output").innerHTML = "Found " + elements.length + " elements with class 'box'";
}

function selectByTag() {
    const elements = document.querySelectorAll("p");
    console.log("Selected by tag:", elements);
    document.getElementById("output").innerHTML = "Found " + elements.length + " paragraph elements";
}

function changeContent() {
    const title = document.getElementById("title");
    title.textContent = "Content Changed!";
    document.getElementById("output").innerHTML = "Title content has been changed";
}

function changeStyle() {
    const boxes = document.querySelectorAll(".box");
    boxes.forEach(box => {
        box.style.backgroundColor = "#e74c3c";
        box.style.borderRadius = "10px";
    });
    document.getElementById("output").innerHTML = "Styles have been changed";
}

function addElement() {
    const newDiv = document.createElement("div");
    newDiv.className = "box";
    newDiv.textContent = "This is a newly created element!";
    document.body.appendChild(newDiv);
    document.getElementById("output").innerHTML = "New element added to the page";
}
