import { greet } from "./modules/greeter.js";
import { displayMessage } from "./modules/display.js";

const app = document.getElementById("app");
const message = greet("World");
displayMessage(app, message);
