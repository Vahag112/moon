import './Section.scss'
import i1 from '../../images/1.png'
import i2 from '../../images/2.png'
import i3 from '../../images/3.png'
import i4 from '../../images/4.png'

type List = {
    id: string
    icon: string,
    num: number,
    name: string
}

export default function Section() {

    const list: List[] = [
        {id:'10' ,icon: i1, num: 1996923, name: 'Harvesta'},
        {id:'11' ,icon: i2, num: 8000,    name: 'Units of Cattle'},
        {id:'12' ,icon: i3, num: 60002,   name: 'Farm'},
        {id:'13' ,icon: i4, num: 1623,    name: 'Units of Technic'},
    ]

  return (
    <div className='section'>
      <div className="container">
        {
            list.map(elem => (
                <div className="item" key={elem.id}>
                    <img src={elem.icon} alt="" />
                    <span>{elem.num}</span>
                    <h3>{elem.name}</h3>
                </div>
            ))
        }
      </div>
    </div>
  )
}
