import { greet } from "./modules/greeter.js";
import { displayMessage } from "./modules/display.js";
import { products } from "../data.js";
import Handlebars from "handlebars";

const app = document.getElementById("app");
const message = greet("World");
displayMessage(app, message);

// Test Handlebars import
console.log("Handlebars version:", Handlebars.VERSION);

// Test data.js import
console.log("Products:", products);
