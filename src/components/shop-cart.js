import React, {useState} from 'react'
import { FaShoppingCart } from "react-icons/fa"
import Order from './Order'

const showOrders = (props) => {
  let sum  = 0;
  props.orders.forEach(el => sum += Number.parseFloat(el.price))
  return(
        <div>
            {props.orders.map(el => (
                    <Order onDelete = {props.onDelete} key={el.id} item={el}/>
            ))}
            <p className='sum'>Сумма: {new Intl.NumberFormat().format(sum)}тг</p>
        </div>
    )
}

const showNothing = () => {
    return(<div className='empty'>
        <h2>Вы еще не добавили товары</h2>
    </div>)
}

export default function Shop_cart(props) {

  let [cartOpen, SetCartOpen] = useState(false)

  return (
    <div>
      <div className='shop-cart' onClick={() => SetCartOpen(cartOpen = ! cartOpen)} >
            <FaShoppingCart className='shop-cart-icon'/>
      </div>
      {cartOpen && (
              <div className='shop-cart-area'>
                {props.orders.length > 0 ?
                    showOrders(props) : showNothing()}
              </div>
            )}
    </div>
  )
}

