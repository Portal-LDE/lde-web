const FeaturedNews = () => {
    const news = [
        {
            img: "aobaimagem",
            title: "Noticia 1",
            desc: "Descrição do noticia 1"
        },
        {
            img: "aobaimagem",
            title: "Noticia 1",
            desc: "Descrição do noticia 1"
        },
        {
            img: "aobaimagem",
            title: "Noticia 1",
            desc: "Descrição do noticia 1"
        }
    ]

    return (
        <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-8 py-16 px-4">
            <h2 className="text-center text-blue-950">Novidades em destaque</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {news.map((news, index) => (
                    <div key={index} className="flex flex-col gap-2 p-4 border rounded-lg shadow-md">
                        <img src={news.img} alt={news.title} className="w-full h-48 object-cover rounded-lg" />
                        <h3 className="text-blue-950">{news.title}</h3>
                        <p>{news.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    )
};

export default FeaturedNews;