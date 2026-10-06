export type ClassifyImageRequest = {
  method: 'knn' | 'llm'
  imageUrl: string
}

export type ClassifyImageResponse = {
  classification: 'cat' | 'dog'
}

export async function classifyImage({ method, imageUrl }: ClassifyImageRequest): Promise<ClassifyImageResponse> {
  const response = await fetch('http://localhost:3000/classify', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ method, imageUrl }),
  })

  if (!response.ok) {
    throw new Error(`Classification failed (${response.status})`)
  }

  return response.json() as Promise<ClassifyImageResponse>
}
