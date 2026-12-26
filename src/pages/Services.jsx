import {
  Dumbbell,
  HeartPulse,
  Users,
  Flame,
  Target,
  Activity
} from "lucide-react";

import "../styles/Services.css";

function Services() {
  return (
    <section className="services" id="services">
      <div className="services-container">

        <div className="services-heading">
          <span>WHAT WE OFFER</span>
          <h2>OUR <strong>SERVICES</strong></h2>
          <p>
            Everything you need to build strength, improve fitness,
            and achieve your fitness goals.
          </p>
        </div>

        <div className="services-grid">

          <div className="service-card">
            <Dumbbell size={40} />
            <h3>Strength Training</h3>
            <p>
              Improve your strength and build muscle with
              structured weight training.
            </p>
          </div>

          <div className="service-card">
            <HeartPulse size={40} />
            <h3>Cardio Training</h3>
            <p>
              Improve your stamina and cardiovascular fitness
              through cardio exercises.
            </p>
          </div>

          <div className="service-card">
            <Users size={40} />
            <h3>Personal Training</h3>
            <p>
              Get individual fitness guidance based on your
              personal fitness goals.
            </p>
          </div>

          <div className="service-card">
            <Flame size={40} />
            <h3>Weight Loss</h3>
            <p>
              Work towards your weight management goals with
              regular exercise and guidance.
            </p>
          </div>

          <div className="service-card">
            <Target size={40} />
            <h3>Fitness Programs</h3>
            <p>
              Follow structured workout routines to improve
              your overall fitness.
            </p>
          </div>

          <div className="service-card">
            <Activity size={40} />
            <h3>General Fitness</h3>
            <p>
              Stay active, improve flexibility, and maintain
              a healthy fitness routine.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Services;