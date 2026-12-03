import { createBrowserRouter } from 'react-router'
import RootLayout from '../components/RootLayout/RootLayout'
import Home from '../pages/Home/Home'
import Services from '../pages/Services/Services'
import Doctors from '../pages/Doctors/Doctors'
import Tips from '../pages/Tips/Tips'
import Contacts from '../pages/Contacts/Contacts'
import NotFound from '../pages/NotFound/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <Services /> },
      { path: 'doctors', element: <Doctors /> },
      { path: 'tips', element: <Tips /> },
      { path: 'contacts', element: <Contacts /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
