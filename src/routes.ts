import { createBrowserRouter } from 'react-router'
import Root from './layouts/Root'
import Home from './pages/Home'
import Destinations from './pages/Destinations'
import DestinationDetail from './pages/DestinationDetail'
import Experiences from './pages/Experiences'
import Packages from './pages/Packages'
import Gallery from './pages/Gallery'
import PlanMyTrip from './pages/PlanMyTrip'
import NotFound from './pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'destinations', Component: Destinations },
      { path: 'destinations/:slug', Component: DestinationDetail },
      { path: 'experiences', Component: Experiences },
      { path: 'packages', Component: Packages },
      { path: 'gallery', Component: Gallery },
      { path: 'plan-my-trip', Component: PlanMyTrip },
      { path: '*', Component: NotFound },
    ],
  },
])
