Parsing ?

Parsing is the process in which the browser reads HTML code and analyzes its structure to understand the content of the webpage.

Example:

<h1>Hello World</h1>

The browser reads this code and understands that there is an <h1> element that containing the text "Hello World".

tokenization ?

Tokenization is the process of breaking HTML code into small meaningful pieces called tokens.

Example:

<h1>Hello World</h1>

convert into tokens:

1. <h1>
2. Hello
3. </h1>

Dom Tree ?

The DOM (Document Object Model) Tree is a tree-like representation of all HTML elements created by the browser after parsing & tokenization.

Example:

<body>
  <h1>Hello</h1>
  <p>World</p>
</body>

body
|\_***h1
| |***hello
|
|\_***p
|***world

CSSOM Tree:

h1 {
color: red;
}

The browser stores information that every <h1> element should have a red color.

Render Tree:

The Render Tree is formed by combining the DOM Tree and the CSSOM Tree.

It contains only the elements that are visible on the screen.

Example:

<div>Hello</div>
<div style="display:none">Hidden</div>

The second <div> will not appear in the Render Tree because it is hidden.

Event Bubbling:

Event Bubbling is the process where an event starts from the target element and propagates upward through its ancestors.

Order:

Child
⬆
Parent
⬆
Grandparent

Example:

child.addEventListener("click", () => {
console.log("Child");
});

parent.addEventListener("click", () => {
console.log("Parent");
});

grandparent.addEventListener("click", () => {
console.log("Grandparent");
});

Output:

Child
Parent
Grandparent

Event Capturing:

Event Capturing is the opposite of bubbling. The event travels from the outermost element down to the target element.

Order:

Grandparent
⬇
Parent
⬇
Child

Example:

grandparent.addEventListener(
"click",
() => {
console.log("Grandparent Capturing");
},
true
);

Event Delegation:

Event Delegation is a technique where a single event listener is attached to a parent element to handle events from its child elements.

Instead of adding listeners to every button individually, one listener on the parent container handles all child interactions.

Example:

tasks.addEventListener("click", (e) => {
if (e.target.closest(".delete")) {
console.log("Delete Task");
}
});
Advantages
1.Better performance
2.Uses less memory
3.Works automatically for dynamically created elements
4.Reduces duplicate code
