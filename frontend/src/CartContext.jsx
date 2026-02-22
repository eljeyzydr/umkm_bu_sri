import { createContext, useContext, useState } from 'react'

const CartCtx = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const add = (menu) => {
    setItems(prev => {
      const exists = prev.find(i => i.id === menu.id)
      if (exists) return prev.map(i => i.id === menu.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { id: menu.id, nama: menu.nama, harga: menu.harga, gambar: menu.gambar, qty: 1 }]
    })
  }

  const remove = (id) => setItems(prev => prev.filter(i => i.id !== id))

  const changeQty = (id, delta) => {
    setItems(prev =>
      prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    )
  }

  const clear = () => setItems([])

  const total = items.reduce((s, i) => s + i.harga * i.qty, 0)
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <CartCtx.Provider value={{ items, add, remove, changeQty, clear, total, count }}>
      {children}
    </CartCtx.Provider>
  )
}

export const useCart = () => useContext(CartCtx)
