import React from 'react'
import Items from './components/items'
import Shop_cart from './components/shop-cart'
import Categories from './components/categories'
import ShowFullItem from './components/ShowFullItem'

class Product extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      orders: [],
      current: [],
      items: [
        {
          id: 1,
          title: 'lorem ipsum',
          img: 'keycaps/kc/key caps main.jpg',
          desc: 'lorem ipsum dolor set amet yes skibididopdodpdodpd',
          category: 'keycaps',
          price: '5000'
        },
        {
          id: 2,
          title: 'lorem kc2',
          img: 'charger/charger1/charger1.jpg',
          desc: 'lorem ipsum dolor set amet yes skibididopdodpdodpd',
          category: 'charger',
          price: '5000'
        },
        {
          id: 3,
          title: 'lorem kc3',
          img: 'charger/charger5/charger 5.jpg',
          desc: 'lorem ipsum dolor set amet yes skibididopdodpdodpd',
          category: 'charger',
          price: '5000'
        },
        {
          id: 4,
          title: 'lorem kc4',
          img: 'stuff/hp1/headphones.jpg',
          desc: 'lorem ipsum dolor set amet yes skibididopdodpdodpd',
          category: 'stuff',
          price: '5000'
        },
        {
          id: 5,
          title: 'lorem kc5',
          img: 'keycaps/kc4/key caps 4.jpg',
          desc: 'lorem ipsum dolor set amet yes skibididopdodpdodpd',
          category: 'keycaps',
          price: '6000'
          },
        {
          id: 6,
          title: 'lorem kc6',
          img: 'stuff/s10/stuff 10.jpg',
          desc: 'lorem ipsum dolor set amet yes skibididopdodpdodpd',
          category: 'stuff',
          price: '2000'
          },
          {
            id: 7,
            title: 'lorem ipsum',
            img: 'keycaps/kc3/key caps3.jpg',
            desc: 'lorem ipsum dolor set amet yes skibididopdodpdodpd',
            category: 'keycaps',
            price: '5000'
          }
      ],
      showFullItem: false,
      fullItem: []
    }
    this.state.current = this.state.items
    this.addToOrder = this.addToOrder.bind(this)
    this.deleteOrder = this.deleteOrder.bind(this)
    this.chooseCategory = this.chooseCategory.bind(this)
    this.onShowItem = this.onShowItem.bind(this)
  }

  

  render(){
    return (
      <div className='wrapper'>
          <Shop_cart orders={this.state.orders} onDelete={this.deleteOrder} anim/>
          <Categories chooseCategory={this.chooseCategory}/>
          <Items onShowItem={this.onShowItem} items = {this.state.current} onAdd={this.addToOrder}/>

          {this.state.showFullItem && <ShowFullItem  item={this.state.fullItem} onShowItem={this.onShowItem}  onAdd={this.addToOrder}/>}
      </div>
      
    )
  }

  onShowItem(item){
    this.setState({fullItem: item})
    this.setState({showFullItem: !this.state.showFullItem})
  }

  chooseCategory(category) {
    if(category === 'all'){
      this.setState({current: this.state.items})
      return
    }
    this.setState({current: this.state.items.filter(el => el.category === category)})
  }

  deleteOrder(id){
    this.setState({orders: this.state.orders.filter(el => el.id !== id)})
  }

  addToOrder(item) {
    let isInArray = false
    this.state.orders.forEach(el => {
        if(el.id === item.id)
            isInArray = true
    })
    if(!isInArray)
        this.setState({orders: [...this.state.orders, item]})
  }
  
}

export default Product
