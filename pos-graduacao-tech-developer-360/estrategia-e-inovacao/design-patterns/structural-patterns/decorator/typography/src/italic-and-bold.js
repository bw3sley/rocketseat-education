import { TextDecorator } from "./text-decorator.js";

export class ItalicAndBold extends TextDecorator {
    render() {
        return `<em><strong>${super.render()}</strong></em>`;
    }
}
