import { click } from '@testing-library/user-event/dist/click'
import React, { Component } from 'react'

export class Item extends Component {
  render() {
    return (
      <div className='item'>
        <img src={"./photo/" + this.props.item.img} alt="keycap" onClick={() => this.props.onShowItem(this.props.item)}/>
        <div className='item-text'>
            <h2>{this.props.item.title}</h2>
            <p>{this.props.item.desc}</p>
            <b>{this.props.item.price}тг</b>
            <div className='Add-to-cart' onClick={() => {
              this.props.onAdd(this.props.item)}} >+</div>
            <div className='animation-add-to-cart'></div>
        </div>
    </div>
    )
  }

}

export default Item