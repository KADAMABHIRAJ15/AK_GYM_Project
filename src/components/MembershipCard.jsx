import { Check } from "lucide-react"
function MembershipCard({title,price,duration,features,popular}){
    return(
        <>
        <div className={popular ? "membership-card popular" : "membership-card"}>
            {popular && (
                <div className="popular-label">
                    POPULAR PLAN
                </div>
            )}

            <h3>{title}</h3>
            <h2>₹ {price}</h2>
            <p className="plan-duration">{duration}</p>
            <div className="plan-features">
                <p><Check size={18} /> {features[0]}</p>
                <p><Check size={18} /> {features[1]}</p>
                <p><Check size={18} /> {features[2]}</p>
            </div>

            <a href="#contact" className="plan-button">
                ENQUIRE NOW
            </a>
        </div>
        </>
    )
}
export default MembershipCard