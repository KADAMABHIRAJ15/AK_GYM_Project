import ReviewCard from "../components/ReviewsCard";
import "../styles/ClientReviews.css"

function ClientReviews() {

  return (
    <section className="client-reviews" id="reviews">
      <div className="reviews-container">

        <div className="reviews-heading">
          <span>MEMBER EXPERIENCES</span>
          <h2>WHAT OUR <strong>CLIENTS SAY</strong></h2>
          <p>Real experiences from people on their fitness journey.</p>
        </div>

        <div className="reviews-grid">

          <ReviewCard
            name="Abhiraj Kadam"
            category="Strength Training"
            message="The gym has a great workout environment. I enjoy my daily strength training sessions."
            rating={5}
          />

          <ReviewCard
            name="Dipraj Kadam"
            category="General Fitness"
            message="I love the positive atmosphere. Working out here motivates me to stay consistent."
            rating={4}
          />

          <ReviewCard
            name="Join"
            category="Fitness Training"
            message="A good place to focus on fitness and build a healthy daily routine."
            rating={5}
          />

        </div>
      </div>
    </section>
  );
}

export default ClientReviews;