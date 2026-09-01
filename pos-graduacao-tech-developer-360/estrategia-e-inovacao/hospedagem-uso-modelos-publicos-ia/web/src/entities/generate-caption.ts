import { ImageCaptioner } from "./image-captioner";

export async function generateCaption(imageUrl: string) {
    ImageCaptioner.getCaptioner();

    return ImageCaptioner.generateCaption(imageUrl);
}