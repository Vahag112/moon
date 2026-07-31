import './InTouch.scss'

export default function InTouch() {
    return (
        <div className='inTouch'>
            <h2>GET IN<span>TOUCH</span></h2>
            <div className="box">
                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d24351.898050347398!2d44.26010683476563!3d40.276033299999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sam!4v1785354911142!5m2!1sen!2sam" width="600" frameBorder='0' height="450" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
                <div className="container">
                    <form >
                        <input type="text" placeholder='Name' />
                        <input type="email" placeholder='Email' />
                        <input type="tel" placeholder='Phone' />
                        <textarea placeholder='Message'></textarea>
                        <button>Send</button>
                    </form>
                </div>
            </div>
        </div>
    )
}
