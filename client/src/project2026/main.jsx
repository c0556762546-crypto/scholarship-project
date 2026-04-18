import { Provider } from "react-redux"
import { Nav } from "./routing/nav"
import { Routing } from "./routing/routing"
import store from './redux/store'
import { AppInitializer } from "./providers/AppInitializer"
import { ToastProvider } from "./features/request/ToastProvider"

export const Main=()=>{
   return<> 
   <ToastProvider /> 
    <Provider store={store}>  
      <AppInitializer>
      <Routing></Routing>
      </AppInitializer>
       </Provider>
   </>

}
