
function Gallery() {
    const images = [
        {
            src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700',
            title: 'Classroom Learning'
        },
        {
            src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=700',
            title: 'Collaborative Learning'
        },
        {
            src: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=700',
            title: 'Sports Activities'
        },
        {
            src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=700',
            title: 'Student Activities'
        },
        {
            src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700',
            title: 'Creative Learning'
        },
        {
            image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=700&q=85",
            title: "School Community"
        }
    ]

    return (
        <div className="simple-page">
            <section className="simple-hero">
                <span>MOMENTS THAT MATTER</span>
                <h1>Our Gallery</h1>
                <p>Memories, Achievements and Moments of Joy.</p>
            </section>

            <section className="simple-content">
                <h2>Life at Raynott</h2>
                <p>
                    Explore memorable moments from classroom learning,
                    student activities, celebrations and school life.
                </p>

                <div className="gallery-grid">
                    {images.map((image, index) => (
                        <div className="gallery-card" key={index}>
                            <img src={image.src} alt={image.title} loading="lazy" />
                            <div className="gallery-caption">
                                {image.title}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default Gallery
