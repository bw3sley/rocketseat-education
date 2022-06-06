class Stack {
    constructor() {
        this.data = [];
        this.top = -1;
    }

    push(item) {
        this.top++;
        this.data[this.top] = item;

        return this.data;
    }

    pop() {
        if(this.top < 0) return undefined

        const poppedTop = this.data[this.top];
        delete this.data[this.top]
        this.tpo--

        return poppedTop;
    }

    peek() {
        return this.top >= 0 ? this.data[this.top] : undefined;
    }
}

const stack = new Stack();

stack.push("Learning");
stack.push("Data");
stack.push("Structures");

stack.pop();
stack.pop();

console.log(stack.peek());