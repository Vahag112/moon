import './Footer.scss'
import logo from '../../images/logo.png'
import i1 from '../../icons/loc.png'
import i2 from '../../icons/email.png'
import i3 from '../../icons/call.png'
import i4 from '../../icons/3.png'



export default function Footer() {

    const links = ['Join Us', 'Maintenance', 'Language Packs', 'LearnPress', 'Release Status']
    const contact: { icon: string, text: string }[] = [
        { icon: i1, text: 'London 145 United Kingdom' },
        { icon: i2, text: 'demo@gmail.com' },
        { icon: i3, text: '+12586954775' }
    ]

    return (
        <footer>
            <div className="container">
                <div className="box">
                    <img src={logo} alt="" />
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sapiente doloribus dolorum velit consequatur expedita magnam obcaecati aut sit quae magni. Lorem ipsum dolor sit amet consectetur.</p>
                </div>

                <ul>
                    <li><h3>Quick links</h3></li>
                    {
                        links.map((elem, index) => (
                            <li key={index}><a href=""><img src={i4} alt="" />{elem}</a></li>
                        ))
                    }
                </ul>

                <form>
                    <h3>Subscribe email</h3>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam</p>
                    <input type="email" placeholder='Your Email' />
                    <button>Submit</button>
                </form>
                <ul>
                    <li><h3>Contact Us</h3></li>
                    {
                        contact.map((elem,index) => (
                            <li key={index}><img src={elem.icon} alt="" />{elem.text}</li>
                        ))
                    }

                </ul>


            </div>
            <div className="content">
                <p>© 2019 All Rights Reserved. Design By Free Html Templates</p>
            </div>
        </footer>
    )
}
