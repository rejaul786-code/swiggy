import RestHeader from "./RestHeader"
import { Outlet } from "react-router"

export default function SecondaryHome(){

    return(
        <>
        <RestHeader></RestHeader>
        <Outlet></Outlet>
        </>
    )
}

//  <Outlet></Outlet> j path ta select kor6i tar tar element ta ekhane chole asbe
// eg: <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route> ei path ta select korle
// er element r moddhe j component ta rakha a6e seta outlet r jaygay chole asbe 