class Text {
    constructor(content) {
        this.content = content;
    }

    render() {
        return this.content;
    }
}

class Bold extends Text {
    render() {
        return `<strong>${super.render()}</strong>`
    }
}

class Italic extends Text {
    render() {
        return `<em>${super.render()}</em>`
    }
}

class Underline extends Text {
    render() {
        return `<u>${super.render()}</u>`
    }
}

class ItalicAndBold extends Text {
    render() {
        return `<em><strong>${super.render()}</strong></em>`
    }
}

let text = new ItalicAndBold("Hello World!");

text = new Bold(text);

console.log(text);
