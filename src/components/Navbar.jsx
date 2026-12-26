import {Menu, Dumbbell,X} from 'lucide-react'
import "../styles/Navbar.css"
import { useState } from 'react'
function Navbar(){

    const [menuopen,setMenuOpen] = useState(false)

    return(
        <>
        <header className="navbar">
            <div className="nav-container">

                <a className="logo" href="#home">
                    <Dumbbell size={32}></Dumbbell>
                    <div className='logo-text'>
                        <h2>AK <span>FITNESS</span></h2>
                        <small>FITNESS CLUB</small>
                    </div>
                </a>

                <button className='menu-toggle' onClick={()=>setMenuOpen(!menuopen)}>
                    {menuopen ? <X></X>:<Menu></Menu>}
                </button>

                <nav className={menuopen ? "nav-links active":"nav-links"}>
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#services">Services</a>
                    <a href="#membership">Membership</a>
                    <a href="#gallery">Gallery</a>
                    <a href="#contact">Contact</a>
                    <a href='#reviews'>Reviews</a>
                    <a href='#contact' className='nav-join'>
                        JOIN NOW
                    </a>
                </nav>
            </div>
        </header>
        </>
    )
}
export default Navbar