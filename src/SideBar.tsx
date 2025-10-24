import { useState } from "react"
import { motion, useSpring, useTransform } from "framer-motion";
import { create } from "zustand";

type dataStore = {
    arrow: string;
    country: string[];
    setArrow: (st: string) => void;
};

export const useData = create <dataStore> ((set) => ({
    arrow: ">",
    country: ["Japan", "USA", "China", "India"], 
    setArrow: (st: string) => set(() => ({arrow: st})),
}));

const SideBar = () => {
    const { arrow, setArrow } = useData((state) => state);
    const [c, setC] = useState <string> ('black');
    const x = useSpring(0, {
        stiffness: 200,
        damping: 40,
    });
    const background = useTransform(x, [5, 200], ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.6)'])

    const handle = () => {
        setArrow(arrow == "<" ? ">" : "<");

        if (arrow == "<") {
            x.set(0);
            setC('black');
        } else {
            x.set(210); 
            setC('white');
        }
    };

    return (
        <motion.div 
            className="z-[999] h-screen fixed top-0 left-[-210px] w-[100%] flex items-center"
            style={{ x, background }} 
        >
            <div className="bg-black top-0 left-0 h-[100%] w-[200px] mr-[10px] text-white p-[20px_20px]">
                <form action="">
                    Country: <br />
                    <input type="checkbox" name="" id="Japan" /> <label htmlFor="Japan">Japan</label> <br />
                    <input type="checkbox" name="" id="USA" /> <label htmlFor="USA">USA</label> <br />
                    <input type="checkbox" name="" id="China" /> <label htmlFor="China">China</label> <br />
                    <input type="checkbox" name="" id="India" /> <label htmlFor="India">India</label> <br />
                </form>
            </div>

            <div 
                className="text-[2rem] font-bold cursor-pointer"
                style={{ color: c }}
                onClick={handle}
            >{arrow}</div>
        </motion.div>
    )
}

export default SideBar