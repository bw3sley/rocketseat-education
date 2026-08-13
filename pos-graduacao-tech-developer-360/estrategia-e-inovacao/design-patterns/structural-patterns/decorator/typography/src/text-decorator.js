import { Text } from "./text.js";

export class TextDecorator extends Text {
    constructor(text) {
        super();

        this.text = text;
    }

    render() {
        return this.text.render();
    }
}
