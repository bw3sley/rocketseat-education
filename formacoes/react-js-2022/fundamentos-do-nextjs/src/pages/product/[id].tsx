import { useState } from "react";

import { useRouter } from "next/router";

import Head from "next/head";

import Image from "next/image";

import type { GetStaticPaths, GetStaticProps } from "next";

import { ImageContainer, ProductContainer, ProductDetails } from "@/styles/pages/product";

import { stripe } from "@/lib/stripe";

import type Stripe from "stripe";

interface ProductProps {
    product: {
        id: string,
        name: string,
        imageUrl: string,
        price: string,
        description: string,
        defaultPriceId: string
    }
}

import axios from "axios";

export default function Product({ product }: ProductProps) {
    const { isFallback } = useRouter();

    if (isFallback) { 
      return <p>Loading...</p>;
    }

    const [isCreatingCheckoutSession, setIsCreatingCheckoutSession] = useState(false);

    async function handleBuyProduct() {
        try {
            setIsCreatingCheckoutSession(true);

            const response = await axios.post("/api/checkout", {
                priceId: product.defaultPriceId
            })

            const { checkoutUrl } = response.data;

            window.location.href = checkoutUrl;
        } 
        
        catch (error) {
            setIsCreatingCheckoutSession(false);

            alert("Falha ao redirecionar ao checkout!");   
        }
    }

    return (
        <>
            <Head>
                <title>{product.name} | Ignite Shop</title>
            </Head>

            <ProductContainer>
                <ImageContainer>
                    <Image src={product.imageUrl} width={520} height={480} alt="" />
                </ImageContainer>

                <ProductDetails>
                    <h1>{product.name}</h1>
                    <span>{product.price}</span>

                    <p>{product.description}</p>

                    <button type="button" disabled={isCreatingCheckoutSession} onClick={handleBuyProduct}>Comprar agora</button>
                </ProductDetails>
            </ProductContainer>
        </>
    )
}

export const getStaticPaths: GetStaticPaths = async () => {
    return {
        paths: [
            { params: { id: "prod_NBqy8M6sAaweNM" } }
        ],

        fallback: true
    }
}

export const getStaticProps: GetStaticProps<any, { id: string }> = async ({ params }) => {
    const productId = params!.id;

    const product = await stripe.products.retrieve(productId, {
        expand: ["default_price"]
    })

    const price = product.default_price as Stripe.Price;

    return {
        props: {
            product: {
                id: product.id,
                name: product.name,
                imageUrl: product.images[0],
                defaultPriceId: price.id,
                price: price.unit_amount && new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                }).format(price.unit_amount / 100),
                description: product.description
            }
        },

        revalidate: 60 * 60 * 1 // 1 hours
    }
}