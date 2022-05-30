const Questions = [
    "O que aprendi hoje?",
    "O que me deixou aborrecido? E o que eu poderia fazer para melhorar?",
    "O que me deixou feliz hoje?",
    "Quantas pessoas ajudei hoje?"
]

function Ask(index = 0) {
    return process.stdout.write(`\n${Questions[index]}\n`)
}

Ask();

const Answers = [];

process.stdin.on("data", data => {
    Answers.push(data.toString().trim());

    if(Answers.length < Questions.length) return Ask(Answers.length)

    process.exit();
});

process.on("exit", () => {
    console.log(`
        Bacana Wesley!

        O que você aprendeu hoje?
        ${Answers[0]}

        O que te aborreceu e como você poderia melhorar foi:
        ${Answers[1]}
        
        O que te deixou feliz hoje:
        ${Answers[2]}

        Você ajudou ${Answers[3]} pessoas hoje!

        Volte amanhã para novas reflexões.
    `)
})