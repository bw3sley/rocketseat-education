import dotenv from 'dotenv';

dotenv.config();

export const prompt = `
Identify if the image contains cats or dogs.
Return one of the following categories according to the content of the image:
'cat' if the image contains one or more cats or
'dog' if the image contains one or more dogs
`

export const outputConfig = {
    responseMimeType: "application/json",
    responseSchema: {
        type: "array",
        items: {
            type: "object",
            properties: {
                category: {
                    type: "string",
                    enum: ["dog", "cat"]
                }
            }
        }
    }
};