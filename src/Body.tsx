import { data } from "./db/data"
import "./index.css"

const Body = () => {
    return (
        <div
            className=" bg-blac absolute top-[130px] left-[50px] w-[93%]"
        >  
            {data.map((item) => (
                <div key={item.id} className="flex justify-around mb-[200px] w-[100%]">
                    {Object.entries(item.img).map(([key, value]) => (
                        <div key={key} className="w-[150px] h-[100px] flex flex-col cursor-pointer shadow-lg"> 
                            <img src={value} alt="" width={100}/> 
                            <div>{item.title}</div>
                            <div>Price: ${item.price}</div>
                        </div>
                    ))}
                </div>
            ))}
            <br />
        </div>
    )
}

export default Body