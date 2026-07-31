import i1 from '../../images/product_img1.jpg'
import i2 from '../../images/product_img2.jpg'
import i3 from '../../images/product_img3.jpg'
import i4 from '../../images/product_img4.jpg'
import i5 from '../../images/product_img5.jpg'
import './Products.scss'

type List = {
  id: string
  name: string
  img: string
}

export default function Products() {

  const list: List[] = [
    {id: '30', name: 'Fresh Apple', img: i1},
    {id: '31', name: 'Fresh Aalu', img: i2},
    {id: '32', name: 'Vegatables', img: i3},
    {id: '33', name: 'Rice Field', img: i4},
    {id: '34', name: 'Field Wheat', img: i5},
  ]

  return (
    <div className='products'>
      <div className="container">
          <h2>MOON <span>PRODUCTS</span></h2>

          <div className="content">
            {
              list.map(elem => (
                <div className="item" key={elem.id}>
                  <img src={elem.img} alt="" />
                  <h3>{elem.name}</h3>
                </div>
              ))
            }
          </div>
      </div>
    </div>
  )
}
