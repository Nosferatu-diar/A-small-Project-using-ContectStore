import { useEffect, useState } from 'react'

export const useFetch = url => {
	const [data, setData] = useState(null)
	const [loader, setLoader] = useState(false)
	const [error, setError] = useState(null)
	useEffect(() => {
		const fetchData = async () => {
			setLoader(true)
			try {
				const req = await fetch(url)
				if (!req.ok) {
					throw new Error(req.statusText)
				}
				const data = await req.json()
				setData(data)
				setLoader(false)
			} catch (err) {
				console.error(err.message)
				setLoader(false)
				setError(err.message)
			}
		}
		fetchData()
	}, [url])
	return { data, loader, error }
}
