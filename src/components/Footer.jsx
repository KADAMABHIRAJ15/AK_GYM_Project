import "../styles/Footer.css";
import  {Dumbbell,MapPin,Phone,Mail}  from "lucide-react"
function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-about">

                    <a href="/" className="footer-logo">
                        <Dumbbell size={32} />

                        <div>
                            <h2>AK <span>FITNESS</span></h2>
                            <small>FITNESS CLUB</small>
                        </div>
                    </a>

                    <p>
                        Build your strength, improve your fitness
                        and create a healthier lifestyle with
                        AK Fitness Club.
                    </p>

                    <div className="footer-social">
                        <a href="#" aria-label="Instagram">
                            Instagram
                        </a>

                        <a href="#" aria-label="Facebook">
                            Facebook
                        </a>
                    </div>

                </div>

                <div className="footer-links">

                    <h3>QUICK LINKS</h3>

                    <a href="#home">Home</a>
                    <a href="#about">About Us</a>
                    <a href="#services">Services</a>
                    <a href="#membership">Membership</a>
                    <a href="#gallery">Gallery</a>
                    <a href="#contact">Contact</a>

                </div>

                <div className="footer-contact">

                    <h3>CONTACT US</h3>

                    <p>
                        <MapPin size={18} />
                        <span>Satara Road, Dahiwadi, Maharashtra 415508</span>
                    </p>

                    <p>
                        <Phone size={18} />
                        <a href="tel:+917057701697">
                            070577 01697
                        </a>
                    </p>

                    <p>
                        <Mail size={18} />
                        <span>Email: Contact us by phone</span>
                    </p>

                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © 2026 AK Fitness Club. All Rights Reserved.
                </p>

                <p>
                    Designed with <span>♥</span> for Fitness.
                </p>
            </div>
        </footer>
    );
}

export default Footer;