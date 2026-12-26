import MembershipCard from "../components/MembershipCard";
import "../styles/Membership.css";

function Membership() {

    return (
        <section className="membership" id="membership">
            <div className="membership-container">

                <div className="membership-heading">
                    <p>OUR MEMBERSHIP</p>
                    <h2>
                        CHOOSE YOUR <span>PLAN</span>
                    </h2>
                    <p className="membership-subtitle">
                        Choose a membership plan that suits your fitness goals.
                    </p>
                </div>

                <div className="membership-cards">
                    <MembershipCard
                        title="MONTHLY"
                        price="999"
                        duration="1 Month"
                        features={[
                            "Gym Access",
                            "Fitness Training",
                            "Workout Guidance"
                        ]}
                    />

                    <MembershipCard
                        title="QUARTERLY"
                        price="2449"
                        duration="3 Months"
                        features={[
                            "Gym Access",
                            "Fitness Training",
                            "Workout Guidance"
                        ]}
                        popular={true}
                    />

                    <MembershipCard
                        title="YEARLY"
                        price="9449"
                        duration="12 Months"
                        features={[
                            "Gym Access",
                            "Fitness Training",
                            "Workout Guidance"
                        ]}
                    />

                </div>
            </div>
        </section>
    );
}

export default Membership;