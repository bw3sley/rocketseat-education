import { pipeline } from "@huggingface/transformers"

export class ImageEmbedder {
  private static instance: Awaited<ReturnType<typeof pipeline<"image-feature-extraction">>> | null = null

  static async loadInstance() {
    this.instance ??= await pipeline("image-feature-extraction", "Xenova/clip-vit-base-patch32", { dtype: "fp32" })
    return this.instance
  }

  static async embedImg(imageUrl: string): Promise<number[]> {
    const embedder = await this.loadInstance()
    const tensor = await embedder(imageUrl, { pool: true })
    return tensor.tolist()[0] as number[]
  }
}
