import ProductList from '../../components/products/ProductList'
import { useFetch } from '../../hooks/useFetch'

const Home = () => {
	const { data, error, isPending } = useFetch(import.meta.env.VITE_BASE_URL)
	return (
		<section>
			<div className='container'>
				{error && <h2 className='error'>{error}</h2>}
				{isPending && <h2 className='loader'>Loading...</h2>}
				{data && <ProductList products={data.data} />}
			</div>
		</section>
	)
}

export default Home
