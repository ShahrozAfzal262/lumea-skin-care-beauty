import { createContext, useContext } from 'react'

export const ShopContext = createContext(null)

// useShop().openProduct(product) opens the right-side detail panel
export const useShop = () => useContext(ShopContext)
