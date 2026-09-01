export async function convertToAudio(text: string) {
    const response = await fetch("http://localhost:5000/text-to-audio", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
    })

    const result = await response.json();

    return result;
}
