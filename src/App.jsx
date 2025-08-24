// rrd
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// pages
import MainLayout from './layouts/MainLayout'
import Contact from './pages/contact'
import Home from './pages/home'

const App = () => {
	const routes = createBrowserRouter([
		{
			path: '/',
			element: <MainLayout />,
			children: [
				{
					index: true,
					element: <Home />,
				},
				{
					path: '/contact',
					element: <Contact />,
				},
			],
		},
	])

	return <RouterProvider router={routes} />
}

export default App
