import { pipeline, type TranslationPipeline } from "@huggingface/transformers"

export class Translator {
    static translator: TranslationPipeline | null = null;

    static async getTranslator() {
        if (this.translator === null) {
            this.translator = await pipeline(
                "translation",
                "Xenova/nllb-200-distilled-600M",
                {
                    dtype: "fp32" as const,
                }
            )
        }

        return this.translator;
    }
    
    static async generateTranslation(caption: string) {
        const translator = await this.getTranslator();

        const result = await translator(caption, {
            src_lang: "eng_Latn",
            tgt_lang: "por_Latn"
        });

        return result;
    }
}
