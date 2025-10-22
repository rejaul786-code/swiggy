
// ei code ta pore bujte hobe


// rest data takei modify kore show korbo


// import { useState, useEffect } from "react";
// import { useParams } from "react-router"



// export default function SearchFood(){
    
//     const {id} = useParams();
    
//     const [food,setFood] = useState("")
//     const [RestData, setRestData] = useState([]);


//     useEffect(()=>{
        
//             async function fetchData() {
               
//                const proxyServer = "https://cors-anywhere.herokuapp.com/"
//                const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
//                const response = await fetch(proxyServer+swiggyAPI);
//                const data = await response.json();
//                const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
//                const filterData = tempData.filter((items)=> 'title' in items?.card?.card)
//                console.log(filterData);
//                setRestData(filterData);
//             }


           
//             fetchData();
//         },[])




//     return(
//         <div className="w-[80%] mx-auto mt-20">
//             <input className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"  placeholder="Search here" onChange={(e)=>setFood(e.target.value)}></input>
//         </div>
//     )
// }











import { useState, useEffect } from "react";
import { useParams } from "react-router";

export default function SearchFood() {

    const { id } = useParams();

    const [food, setFood] = useState("");
    const [items, setItems] = useState([]);
    const [restName, setRestName] = useState("");

    useEffect(() => {

        async function fetchData() {
            const proxyServer = "https://cors-anywhere.herokuapp.com/";
            const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
            
            const response = await fetch(proxyServer + swiggyAPI);
            const data = await response.json();

            // Restaurant Name
            const name = data?.data?.cards[2]?.card?.card?.info?.name || "Restaurant";
            setRestName(name);

            // All menu cards
            const menuCards = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

            // Extract all item names from all categories
            let allItems = [];
            menuCards.forEach((menu) => {
                const itemCards = menu?.card?.card?.itemCards;
                if (itemCards) {
                    itemCards.forEach((dish) => {
                        const dishName = dish?.card?.info?.name;
                        if (dishName) {
                            allItems.push(dishName);
                        }
                    });
                }
            });

            setItems(allItems);
        }

        fetchData();

    }, [id]);

    // Filter items according to search input
    const filteredItems = items.filter((name) =>
        name.toLowerCase().includes(food.toLowerCase())
    );

    return (
        <div className="w-[80%] mx-auto mt-20">

            {/* Restaurant Name */}
            <h1 className="text-3xl font-bold mb-5">{restName}</h1>

            {/* Search Bar */}
            <input 
                className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"
                placeholder="Search for a dish..."
                onChange={(e) => setFood(e.target.value)}
            />

            {/* Results */}
            <div className="mt-6">
                {filteredItems.map((name, index) => (
                    <div key={index} className="p-4 mb-3 bg-white rounded-xl shadow">
                        <h2 className="text-lg">{name}</h2>
                    </div>
                ))}
            </div>

        </div>
    )
}




