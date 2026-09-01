export async function generateTranslation(caption: string) {
    const response = await fetch("http://localhost:3000/translate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ caption }),
    })

    const result = await response.json();

    return result;
}