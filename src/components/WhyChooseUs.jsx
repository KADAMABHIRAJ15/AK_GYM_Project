import "../styles/WhyChooseUs.css"
import  {Dumbbell,Users,HeartPulse,Target}  from "lucide-react"
function WhyChooseUs(){
    return(
        <>
        <section className="why-choose" id="why-choose">
            <div className="why-container">

                <div className="why-heading">
                    <p>WHY CHOOSE US</p>
                    <h2>
                        YOUR FITNESS.
                        <span> OUR PRIORITY.</span>
                    </h2>
                    <p className="why-subtitle">
                        Take your fitness journey to the next level
                        with the right environment and motivation.
                    </p>
                </div>

                <div className="why-cards">
                    <div className="why-card">
                        <Dumbbell size={40} />
                        <h3>Strength Training</h3>
                        <p>
                            Work towards building strength and improving
                            your overall fitness.
                        </p>
                    </div>

                    <div className="why-card">
                        <Users size={40} />
                        <h3>Supportive Environment</h3>
                        <p>
                            Stay motivated and enjoy your fitness journey
                            in a positive environment.
                        </p>
                    </div>

                    <div className="why-card">
                        <HeartPulse size={40} />
                        <h3>Healthy Lifestyle</h3>
                        <p>
                            Focus on fitness, consistency and healthy
                            lifestyle habits.
                        </p>
                    </div>

                    <div className="why-card">
                        <Target size={40} />
                        <h3>Goal Oriented</h3>
                        <p>
                            Set your fitness goals and work towards
                            achieving them step by step.
                        </p>
                    </div>
                </div>

            </div>
        </section>
        </>
    )
}

export default WhyChooseUs