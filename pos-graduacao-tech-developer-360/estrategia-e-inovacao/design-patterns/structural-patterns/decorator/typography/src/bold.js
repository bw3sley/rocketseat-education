import { TextDecorator } from "./text-decorator.js";

export class Bold extends TextDecorator {
    render() {
        return `<strong>${super.render()}</strong>`;
    }
}
