import React, { Component } from 'react'
import { FaTrash } from 'react-icons/fa'

export class Order extends Component {
  render() {
    return (
      <div className='itemOrder'>
        <img src={"./photo/" + this.props.item.img} alt="keycap"/>
        <h2>{this.props.item.title}</h2>
        <p>{this.props.item.price}тг</p>
        <FaTrash className='deleteIcon' onClick={() => this.props.onDelete(this.props.item.id)}/>
    </div>
    )
  }
}

export default Order