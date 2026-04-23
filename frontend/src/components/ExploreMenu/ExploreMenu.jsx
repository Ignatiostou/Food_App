import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'
const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className="explore-menu" id="explore-menu">
        <h1>Explore our menu</h1>
        <p className="explore-menu-para">Discover a variety of delicious dishes crafted to satisfy every palate. From savory appetizers to mouth-watering desserts, our menu offers something for everyone.</p>
        <div className="explore-menu-list">
            {menu_list.map((menuItem, index) => (
                <div onClick={()=>setCategory(prev=>prev===menuItem.menu_name?"All":menuItem.menu_name)} className="explore-menu-item" key={index}>
                    <img className={category===menuItem.menu_name?"active":""} src={menuItem.menu_image} alt={menuItem.name} />
                    <h3>{menuItem.menu_name}</h3>
                    
                </div>
            ))}
        </div>
        <hr></hr>
    </div>
  )
}

export default ExploreMenu