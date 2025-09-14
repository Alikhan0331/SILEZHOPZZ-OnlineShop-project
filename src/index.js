import React from "react"
import * as ReactDOMclient from 'react-dom/client'
import App from "./App"
import Product from "./products"
import './index.css'

const app =ReactDOMclient.createRoot(document.getElementById("root")) 
const product =ReactDOMclient.createRoot(document.getElementById("products")) 

app.render(<App />) // создание обьектов в HTML и в Input при навидений и нажатий выполнять функцию
product.render(<Product />)