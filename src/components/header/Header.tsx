import './Header.scss'
import i1 from '../../icons/loc1.png'
import i2 from '../../icons/email1.png'
import i3 from '../../icons/call1.png'
import logo from '../../images/logo.png'
import i4 from '../../icons/wfe4.png'
import search from '../../images/search_icon.png'

type List = {
    name: string
    svg: string
}
export default function Header() {


    const list: List[] = [
        { name: 'Location', svg: i1 },
        { name: 'demo@gmail.com', svg: i2 },
        { name: '(+71)9876543109', svg: i3 }

    ]

    const list2: string[] = ['Home', 'About', 'Products', 'Testimonial', 'Contact Us']

    return (
        <header>
            <div className="container">
                <a href="/"><img src={logo} alt="" /></a>

                <ul>
                    {
                        list.map((elem, index) => (
                            <li key={index}>{elem.name} <img src={elem.svg} alt="" /> </li>
                        ))
                    }
                </ul>
            </div>
            <div className=" container">
                <img src={i4} alt="" />
                <div className="content">
                    <ul>
                        {
                            list2.map((elem, index) => (
                                <li key={index}><a href="/">{elem}</a></li>
                            ))
                        }
                    </ul>
                    <div className="searchDiv">
                        <input type="text" placeholder='Search' />
                        <button><img src={search} alt="" /></button>
                    </div>
                </div>
            </div>
        </header>
    )
}
