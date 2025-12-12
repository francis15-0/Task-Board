import type {RouteObject} from 'react-router'

import Login from './pages/Login';
import Register from './pages/Register';
import App from './App';

const route : RouteObject[] = [
    {
        path : "/",
        element : <App/> 
    }
    ,{
    path : "/Login",
    element : <Login/>
},{
    path : "/Register",
    element : <Register/>
}];


export default route