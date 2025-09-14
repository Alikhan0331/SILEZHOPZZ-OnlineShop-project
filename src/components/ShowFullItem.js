import React, { Component } from 'react'

export class ShowFullItem extends Component {
  render() {
    return (
        <div className='full-item'>
            <div>
                <img src={"./photo/" + this.props.item.img} onClick={() => this.props.onShowItem(this.props.item)}/>
                <div className='item-text'>
                    <h2>{this.props.item.title}</h2>
                    <p>{this.props.item.desc}</p>
                    <b>{this.props.item.price}тг</b>
                    <div className='Add-to-cart' onClick={() => this.props.onAdd(this.props.item)}>+</div>
                </div>
            </div>
        </div>
    )
  }
}

export default ShowFullItem