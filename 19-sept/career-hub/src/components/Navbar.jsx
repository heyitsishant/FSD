import{Link} from "react-router-dom";

 export function Navbar(){
    return(
        // plain UI
       <nav>         
        <Link to= "/">Home</Link>
        <Link to="/Jobs">Jobs</Link>
        <Link to="/Login">Login</Link>
        <Link to= "/About">About</Link>
    </nav>
    );
}