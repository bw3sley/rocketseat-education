import { TextDecorator } from "./text-decorator.js";

export class Underline extends TextDecorator {
    render() {
        return `<u>${super.render()}</u>`;
    }
}
