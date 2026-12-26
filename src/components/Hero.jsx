import "../styles/Hero.css"
function Hero(){
    return(
        <>
        <section className="hero" id="home">
            <div className="hero-content">

                <p className="hero-welcome">
                    WELCOME TO AK FITNESS CLUB
                </p>
                <h1>
                    BUILD YOUR
                    <br />
                    <span>STRONGER</span>
                    <br />
                    FUTURE.
                </h1>
                <p className="hero-description">
                    Transform your body and strengthen your mind.
                    Start your fitness journey with AK Fitness Club
                    in Dahiwadi.
                </p>
                
                <div className="hero-buttons">
                    <a href="#membership" className="explore-btn">
                        EXPLORE MEMBERSHIP
                    </a>
                    <a href="tel:+917057701697" className="call-btn">
                        CALL NOW
                    </a>
                </div>

                <div className="hero-rating">
                    <p className="stars">★★★★★</p>
                    <p>5.0 Rating | 31 Reviews</p>
                </div>

            </div>
        </section>
        </>
    )
}
export default Hero