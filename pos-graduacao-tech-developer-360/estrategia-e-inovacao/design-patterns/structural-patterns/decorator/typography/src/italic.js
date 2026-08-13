import { TextDecorator } from "./text-decorator.js";

export class Italic extends TextDecorator {
    render() {
        return `<em>${super.render()}</em>`;
    }
}
