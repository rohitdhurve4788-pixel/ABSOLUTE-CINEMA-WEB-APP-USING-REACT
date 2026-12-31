import React, { Children, createContext, useEffect, useState } from 'react'


export const Favouritecontext = createContext(null)

export function Favouriteprovider({ children }) {
    const [favouritedata, setfavouritedata] = useState(
        () => JSON.parse(localStorage.getItem("fav") || "[]")
    );

    const togglefavourite = (item) => {
        
        setfavouritedata((prev) => {
            const exists = prev.some((x) => x.id === item.id)
            if (exists) return prev.filter((x) => x.id !== item.id)
            return [...prev, item]
        })
    }

    useEffect(() => {
        localStorage.setItem("fav", JSON.stringify(favouritedata));
    }, [favouritedata])
    return (
        <Favouritecontext.Provider value={{ favouritedata, togglefavourite }}>
            {children}
        </Favouritecontext.Provider>
    )
}
export default Favouritecontext