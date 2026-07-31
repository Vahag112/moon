import i1 from '../../images/offer1.png';
import i2 from '../../images/offer2.png';
import i3 from '../../images/offer3.png';
import './Offers.scss'

type List = {
    id: string
    title: string
    img: string
    text: string
}

export default function Offers() {

    const list: List[] = [
        {id: '20', img: i1, title:'Agriculture Products' , text:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi quos qui temporibus cumque consequuntur expedita'},
        {id: '21', img: i2, title:'Fresh Vegarables' , text:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi quos qui temporibus cumque consequuntur expedita'},
        {id: '22', img: i3, title:'Farm Factory' , text:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi quos qui temporibus cumque consequuntur expedita'},
    ]

  return (
    <div className='offers'>
      <h2>SPECIAL<span>OFFERS</span></h2>
      <section>
        <div className="container">
            {
                list.map(elem => (
                    <div className="item" key={elem.id}>
                        <h3>{elem.title}</h3>
                        <img src={elem.img} alt="" />
                        <p>{elem.text}</p>
                    </div>
                ))
            }

            <button>See More</button>
        </div>
        
      </section>
    </div>
  )
}
