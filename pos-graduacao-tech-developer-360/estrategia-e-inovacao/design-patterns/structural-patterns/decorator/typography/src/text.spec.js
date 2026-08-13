import { Text } from "./text.js";
import { Bold } from "./bold.js";
import { Italic } from "./italic.js";
import { Underline } from "./underline.js";

let text = new Text("Hello, Rocket!");

text = new Bold(new Italic(text));

text = new Underline(text);

console.log(text.render());
