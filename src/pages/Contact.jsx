import { MapPin, Phone, Clock } from "lucide-react";
import "../styles/Contact.css";

function Contact() {
    return (
        <section className="contact" id="contact">
            <div className="contact-container">
                <div className="contact-heading">
                    <p>GET IN TOUCH</p>

                    <h2>
                        CONTACT <span>US</span>
                    </h2>

                    <p>
                        Have questions? Contact AK Fitness Club today.
                    </p>
                </div>

                <div className="contact-content">
                    <div className="contact-info">

                        <h3>LET'S CONNECT</h3>
                        <div className="contact-info-item">
                            <MapPin size={25} />
                            <div>
                                <h4>Our Location</h4>
                                <p>
                                    Satara Road, Dahiwadi,
                                    Maharashtra 415508
                                </p>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <Phone size={25} />
                            <div>
                                <h4>Phone Number</h4>
                                <a href="tel:+917057701697">
                                    070577 01697
                                </a>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <Clock size={25} />
                            <div>
                                <h4>Opening Hours</h4>
                                <p>Contact us for gym timings.</p>
                            </div>
                        </div>

                    </div>

                    <div className="contact-form">
                        <h3>SEND AN ENQUIRY</h3>
                        <form>

                            <input
                                type="text"
                                placeholder="Your Name"
                                required
                            />

                            <input
                                type="tel"
                                placeholder="Your Phone Number"
                                required
                            />

                            <input
                                type="email"
                                placeholder="Your Email Address"
                            />

                            <textarea
                                placeholder="Your Message"
                                rows="5"
                                required
                            ></textarea>

                            <button type="submit">
                                SEND MESSAGE
                            </button>
                        </form>

                    </div>
                </div>

                <div className="contact-map">
                    <iframe
                        src="https://www.google.com/maps?q=VS%20Fitness%20Club%20Dahiwadi%20Maharashtra&output=embed"
                        title="AK Fitness Club Location"
                        loading="lazy"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </section>
    );
}

export default Contact;