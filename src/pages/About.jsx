import "../styles/About.css"
import WhyChooseUs from "../components/WhyChooseUs"
function About(){
    return(
        <>
        <section className="about" id="about">
            <div className="about-container">

                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800"
                        alt="Fitness training"
                    />

                    <div className="about-experience">
                        <h2>AK</h2>
                        <p>FITNESS CLUB</p>
                    </div>
                </div>

                <div className="about-content">

                    <p className="about-heading">
                        ABOUT OUR GYM
                    </p>

                    <h2>
                        MORE THAN A GYM.
                        <br />
                        <span>A BETTER YOU.</span>
                    </h2>

                    <p className="about-description">
                        Welcome to AK Fitness Club, your fitness destination
                        in Dahiwadi. We believe that fitness is not just
                        about building muscles, but also about developing
                        strength, confidence and a healthy lifestyle.
                    </p>

                    <p className="about-description">
                        Whether you are starting your fitness journey or
                        working towards a new goal, take the next step
                        towards a stronger and healthier you.
                    </p>

                    <a href="#contact" className="about-button">
                        JOIN OUR GYM
                    </a>

                </div>

            </div>
        </section>
        <WhyChooseUs></WhyChooseUs>
        </>
    )
}
export default About