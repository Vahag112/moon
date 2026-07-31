import i1 from '../../images/tes.jpg'
import i2 from '../../icons/wfe4.png'
import i3 from '../../icons/1.png'
import i4 from '../../icons/2.png'
import './Testimonial.scss'

export default function Testimonial() {
    return (
        <div className='testimonial'>
            <div className="container">
                <h2>TESTIMONIAL</h2>

                <div className="content">
                    <div className="imgDiv">
                        <div className="img1">
                            <img src={i1} alt="" />
                        </div>
                        <img src={i2} alt="" className='img2' />
                    </div>

                    <div className="content2">
                        <div className="box"><h3>JOHNDUE</h3><span>Farm & CO</span></div>
                        <p><img src={i3} alt="" /> Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam ad enim, ab ipsum dignissimos, quisquam delectus reprehenderit aperiam, laudantium dolore repudiandae cupiditate minima ut dolor. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Distinctio provident velit recusandae doloremque dolorem nesciunt inventore quasi explicabo molestias et. <img src={i4} alt="" /></p>
                    </div>
                </div>
            </div>
        </div>
    )
}
