import React from 'react'
import './Sidebar.css'
import { Link } from 'react-router-dom'
import add_p_i from "../../assets/product_cart.svg"
import list_p_i from "../../assets/Product_list_icon.svg"





const Sidebar = () => {
  return (
    <div className='sidebar'>
      <Link to={'/addproduct'} style={{textDecoration:"none"}}>
      <div className="sidebar-item">
        <img src={add_p_i} alt="" />
        <p>Add Product</p>
      </div>
      </Link>    



      <Link to={'/listproduct'} style={{textDecoration:"none"}}>
      <div className="sidebar-item">
        <img src={list_p_i} alt="" />
        <p>Product List</p>
      </div>
      </Link>    
      </div>
  )
}

export default Sidebar
