import { allProducts, startEmbedding } from "@/db/init";
import { client } from "@/lib/openai";

export const generateEmbeddings = async (input: string) => {
    try {
        const response = await client.embeddings.create({
            model: 'text-embedding-3-small',
            input,
            encoding_format: "float"
        });
    
        return response.data[0].embedding;
    }

    catch (error) {
        console.error("Error generating embeddings:", error);
    }
}

export const embedProducts = async () => {
  const products = allProducts();

  await Promise.allSettled(products.map(async (product, index) => {
    const embedding = await generateEmbeddings(`${product.name}: ${product.description}`);

    if (!embedding) {
        return
    }

    startEmbedding(index, embedding);
  }));
}
