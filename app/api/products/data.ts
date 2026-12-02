export
    interface products {
    id: number,
    name: string,
    description: string,
    brand: string,
    images: string[],
    cover: string,
    price: number,
    currency: string,
    stock: number,
    rating: number,
}

export
    const products: products[] = [
        {
            id: 1,
            name: "Haylou S40 Gamer Inalámbrico ANC -50DB Blanco Con Micrófono - Blanco",
            description: "Audífonos de alta calidad con cancelación de ruido.",
            brand: "Gear",
            images: ["/headphone-1.jpg"],
            cover: "https://imgs.search.brave.com/hfbLTJIWW8nYKppZLIs9P4MStnX80VJQg3hQGVRPruI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9OUV9OUF85/NDcxMDgtTUxNOTAw/NDc0MjE2MTdfMDgy/MDI1LU8ud2VicA", // Usé una imagen de prueba de HeroUI
            price: 666,
            currency: "MXN",
            stock: 15,
            rating: 4.8,
        },
        {
            id: 2,
            name: "Control Inalámbrico DualSense Edge – Midnight Black",
            description: "Control inalámbrico ergonómico para largas horas de juego.",
            brand: "GT2EP",
            images: ["/controller-1.jpg"],
            cover: "https://imgs.search.brave.com/KhCPxhy2NnGuAONhDfxOQbFxCH7XQzIZO5v3tHv3CIk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9RX05QXzJY/Xzk5ODIwMS1DQlQ4/MjY1OTM3NjIxNF8w/MzIwMjUtVi1jb250/cm9sLWluYWxhbWJy/aWNvcy1jb21wYXRp/YmxlLWNvbi1wbGF5/LXN0YXRpb24tNC1u/ZWdyby53ZWJw", // Otra imagen de prueba
            price: 4299,
            currency: "MXN",
            stock: 25,
            rating: 4.5,
        }
    ];
