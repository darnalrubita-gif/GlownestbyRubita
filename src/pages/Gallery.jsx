const galleryImages = [
  {
    title: "Pink Glam",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371"
  },
  {
    title: "Elegant Nails",
    image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc"
  },
  {
    title: "French Tips",
    image: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66"
  },
  {
    title: "Creative Nail Art",
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53"
  }
];

function Gallery() {
  return (
    <div className="page">

      <h1>Nail Gallery</h1>

      <p className="page-intro">
        Explore some of our favourite nail designs.
      </p>

      <div className="gallery-grid">

        {galleryImages.map((item, index) => (

          <div className="gallery-card" key={index}>

            <img
              src={item.image}
              alt={item.title}
            />

            <h3>{item.title}</h3>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Gallery;