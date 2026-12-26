import "../styles/Gallery.css";

function Gallery() {
    return (
        <section className="gallery" id="gallery">
            <div className="gallery-container">

                <div className="gallery-heading">
                    <p>OUR GALLERY</p>

                    <h2>
                        OUR GYM <span>IN ACTION</span>
                    </h2>

                    <p>
                        Explore the fitness environment and workout moments.
                    </p>
                </div>

                <div className="gallery-grid">
                    <div className="gallery-item">
                        <img
                            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600"
                            alt="Gym interior"
                        />
                    </div>

                    <div className="gallery-item">
                        <img
                            src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600"
                            alt="Strength training"
                        />
                    </div>

                    <div className="gallery-item">
                        <img
                            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600"
                            alt="Fitness workout"
                        />
                    </div>

                    <div className="gallery-item">
                        <img
                            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600"
                            alt="Weight training"
                        />
                    </div>

                    <div className="gallery-item">
                        <img
                            src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600"
                            alt="Fitness training"
                        />
                    </div>

                    <div className="gallery-item">
                        <img
                            src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=600"
                            alt="Gym exercise"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Gallery;