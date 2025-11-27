import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext.jsx'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({ category }) => {
    const { food_list } = useContext(StoreContext)

    return (
        <div className='food-display' id='food-display' >
            <h2>Görebileceğiniz en iyi tatlı ve kahveler </h2>
            <div className="food-display-list">
                {food_list.length === 0 ? ( // Eğer food_list boşsa Loading göstercek
                    <div>Loading...</div>
                ) : (
                    food_list.map((item) => {
                        if (category === "All" || category === item.category) {
                            return (
                                <FoodItem
                                    key={item._id}
                                    id={item._id}
                                    name={item.name}
                                    description={item.description}
                                    price={item.price}
                                    image={item.image}
                                />
                            )
                        }
                        return null; // category eşleşmiyorsa hiçbir şey döndürme
                    })
                )}
            </div>
        </div>
    )
}

export default FoodDisplay
