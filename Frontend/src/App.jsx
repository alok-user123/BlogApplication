import Home from "./pages/Home"
import { BrowserRouter,Routes,Route } from "react-router-dom";
import CreatePost from "./component/CreatePost";
import EditPost from "./component/EditPost"

function App(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="/create" element={<CreatePost/>}></Route>
            <Route path="/edit/:id" element={<EditPost/>}></Route>
        </Routes>
        </BrowserRouter>
    )
}

export default App;