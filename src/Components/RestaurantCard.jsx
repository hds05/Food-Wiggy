import React from 'react'
import { FcRating } from "react-icons/fc";

function RestaurantCard() {
    return (
        <div className='shadow-[0px_2px_5px_black] w-fit m-5 p-2 rounded-2xl'>
            <div>
                <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/2/12/fe274674-1505-4fe4-8aa8-46582670a0ef_47595.JPG" width={'150px'} alt="" />
            </div>
            <h2>Restaurant name</h2>
            <span><FcRating /> Rating</span>
            <p>Address</p>
        </div>
    )
}

export default RestaurantCard