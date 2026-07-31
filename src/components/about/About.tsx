import i1 from '../../images/about.png'
import './About.scss'

export default function About() {
  return (
    <div className='about'>
      <div className="container">
        <div className="content">
            <h2>ABOUT MOON<span>FARM AND COMPANY</span></h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque temporibus ratione quas doloremque neque accusamus, provident molestias impedit placeat, eveniet sunt suscipit, in corporis dignissimos magni consequatur adipisci aliquam quos explicabo vel nostrum error quaerat? Dolorum consectetur numquam provident possimus! Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis facere, itaque laudantium qui quia obcaecati officiis perferendis repellat eum nam. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste, dolorum?</p>
            <button>Read More</button>
        </div>
        <img src={i1} alt="" />
      </div>
    </div>
  )
}
