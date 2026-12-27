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
                                    Mumbai Road, Pune,
                                    Maharashtra 415508
                                </p>
                            </div>
                        </div>

                        <div className="contact-info-item">
                            <Phone size={25} />
                            <div>
                                <h4>Phone Number</h4>
                                <a href="tel:+917705779769">
                                    770577 97697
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
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242147.47914652922!2d73.70980610149795!3d18.503834374177586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1798352857985!5m2!1sen!2sin"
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