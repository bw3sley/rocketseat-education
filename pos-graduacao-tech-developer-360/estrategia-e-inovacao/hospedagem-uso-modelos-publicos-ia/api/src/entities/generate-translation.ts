import { Translator } from "./translator";

export async function generateTranslation(caption: string) {
    return Translator.generateTranslation(caption);
}