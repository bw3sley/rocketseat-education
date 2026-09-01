import { type ImageToTextPipeline, pipeline } from "@huggingface/transformers";

export class ImageCaptioner {
    static captioner: ImageToTextPipeline | null = null;

    static async getCaptioner() {
        if (this.captioner === null) {
            this.captioner = await pipeline(
                "image-to-text",
                "Xenova/vit-gpt2-image-captioning",
                {
                    device: "wasm" as const,
                    dtype: "fp32" as const,
                }
            );
        }

        return this.captioner;
    }

    static async generateCaption(imageUrl: string) {
        const captioner = await this.getCaptioner();

        const result = await captioner(imageUrl);
        
        return result;
    }
}
