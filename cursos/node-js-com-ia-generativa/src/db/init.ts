import { cosineSimilarity } from "@/utils/cosine-similarity";

type Product = {
    name: string;
    price: number;
    description: string;
    units_in_stock: number;
    embedding?: number[];
};

const products: Product[] = [
    { name: "Ergonomic Keyboard", price: 89.90, description: "Teclado mecânico ergonômico com switches Cherry MX e iluminação RGB personalizável.", units_in_stock: 42 },
    { name: "Monitor Ultrawide 34\"", price: 2499.99, description: "Monitor curvado ultra-wide de 34 polegadas com resolução WQHD e taxa de atualização de 144Hz.", units_in_stock: 15 },
    { name: "Mouse Gamer Sem Fio", price: 199.90, description: "Mouse óptico sem fio com 16000 DPI, bateria de 70h e 8 botões programáveis.", units_in_stock: 78 },
    { name: "Webcam 4K Pro", price: 349.99, description: "Webcam com gravação 4K a 30fps, foco automático e microfone com cancelamento de ruído.", units_in_stock: 33 },
    { name: "Fone Headset Bluetooth", price: 159.90, description: "Headset Bluetooth 5.3 com cancelamento ativo de ruído e bateria de 40 horas.", units_in_stock: 0 },
    { name: "HUB USB-C 7 em 1", price: 119.90, description: "Hub USB-C com HDMI 4K, leitor de cartão SD, 3x USB-A e carregamento PD de 100W.", units_in_stock: 0 },
    { name: "Cadeira Ergonômica", price: 1899.00, description: "Cadeira de escritório com suporte lombar ajustável, encosto reclinável e braços 3D.", units_in_stock: 8 },
    { name: "SSD NVMe 1TB", price: 449.99, description: "SSD NVMe M.2 de 1TB com leitura de 7000MB/s e dissipador de calor integrado.", units_in_stock: 54 },
    { name: "Caixa de Som Portátil", price: 89.90, description: "Caixa de som Bluetooth à prova d'água IP67 com 12h de bateria e som estéreo 360°.", units_in_stock: 120 },
    { name: "Carregador Rápido GaN 65W", price: 129.90, description: "Carregador GaN de 65W com 2 portas USB-C e 1 USB-A, compatível com notebooks e smartphones.", units_in_stock: 65 },
    { name: "Tablet para Desenho", price: 399.90, description: "Tablet gráfico com 8192 níveis de pressão, área ativa de 10x6 polegadas e suporte a lápis sem bateria.", units_in_stock: 22 },
    { name: "Microfone Condensador", price: 249.99, description: "Microfone condensador USB com padrão cardióide, gancho articulado e filtro pop incluso.", units_in_stock: 37 },
    { name: "Suporte Ajustável para Notebook", price: 149.90, description: "Suporte articulado de alumínio com ajuste de altura e ângulo, compatível com notebooks de 10 a 17 polegadas.", units_in_stock: 91 },
    { name: "Teclado Numerico Bluetooth", price: 59.90, description: "Teclado numérico sem fio Bluetooth com teclas silenciosas e bateria recarregável.", units_in_stock: 0 },
    { name: "Luminária LED USB", price: 39.90, description: "Luminária LED flexível com base clip-on, 3 níveis de brilho e temperatura de cor ajustável.", units_in_stock: 200 },
];

export const productsInStock = () => {
    return products.filter(product => product.units_in_stock > 0).map(product => product.name);
};

export const productsOutOfStock = () => {
    return products.filter(product => product.units_in_stock === 0).map(product => product.name);
}

export const allProducts = () => [...products];

export const startEmbedding = (index: number, embedding: number[]) => (products[index].embedding = embedding);

export const similaritySearch = (embedding: number[], topK: number = 5) => {
    return products.filter(product => product.embedding).map(product => ({
        ...product,
        similarity: cosineSimilarity(product.embedding!, embedding)
    })).sort((a, b) => b.similarity - a.similarity)
    .slice(0, topK);
}