import { createContext, useEffect, useReducer } from 'react'
const GlobalContext = createContext()

const GlobalContextProvider = ({ children }) => {
	const initialState = () => {
		try {
			return localStorage.getItem('cart')
				? JSON.parse(localStorage.getItem('cart'))
				: { cart: [], totalPrice: 0, totalAmount: 0 }
		} catch (error) {
			console.error('Invalid JSON in localStorage:', error)
			return { cart: [], totalPrice: 0, totalAmount: 0 }
		}
	}

	const reducer = (state, action) => {
		const { type, payload } = action

		switch (type) {
			case 'ADD_TO_CART':
				return { ...state, cart: [...state.cart, payload] }
			case 'DELETE':
				return {
					...state,
					cart: state.cart.filter(item => item.id !== payload),
				}
			case 'INCREMENT':
				return {
					...state,
					cart: state.cart.map(item => {
						if (item.id == payload) {
							return { ...item, amount: item.amount + 1 }
						} else {
							return item
						}
					}),
				}
			case 'DECREMENT':
				return {
					...state,
					cart: state.cart.map(item => {
						if (item.id == payload) {
							return { ...item, amount: item.amount - 1 }
						} else {
							return item
						}
					}),
				}
			case 'CALCULATE_TOTAL': {
				const { totalAmount, totalPrice } = state.cart.reduce(
					(acc, curVal) => {
						const { amount, price } = curVal
						const itemTotal = amount * price

						acc.totalPrice += itemTotal
						acc.totalAmount += amount
						return acc
					},
					{
						totalAmount: 0,
						totalPrice: 0,
					}
				)
				return { ...state, totalAmount, totalPrice }
			}
			case 'CLEAR':
				return {
					cart: [],
					totalPrice: 0,
					totalAmount: 0,
				}
			default:
				return state
		}
	}
	const [state, dispatch] = useReducer(reducer, initialState())

	useEffect(() => {
		dispatch({ type: 'CALCULATE_TOTAL' })
		localStorage.setItem('cart', JSON.stringify(state))
	}, [state])

	return (
		<GlobalContext.Provider value={{ ...state, dispatch }}>
			{children}
		</GlobalContext.Provider>
	)
}

export { GlobalContext, GlobalContextProvider }
