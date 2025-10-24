import Body from "./Body"
import SideBar, { useData } from "./SideBar"
import TopBar from "./TopBar"

const App = () => {
  return (
    <div className="min-h-screen">
      <TopBar />
      <Body />
      <SideBar />
    </div> 
  )
}

export default App