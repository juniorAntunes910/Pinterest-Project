import Image from "next/image";

export default async function Home() {
  try {
    const response = await fetch(
      "https://api.unsplash.com/search/photos?query=cats&page=1&per_page=20",
      {
        headers: {
          Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
        },
      }
    );

    const data = await response.json();

    return (
      <>
        {data.results.map((image) => (
          <Image
            key={image.id}
            src={image.urls.small}
            alt={image.description ?? "Imagem"}
            width={image.width}
            height={image.height}
          />
        ))}
      </>
    );
  } catch (error) {
    console.log(error);

    return <p>Erro ao carregar imagens.</p>;
  }
}
