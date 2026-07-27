import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";


const RoleBasedRoute = ({ allowedRoles }) => {


    const { user } = useSelector(
        state => state.auth
    );



    if(!user){

        return <Navigate to="/login" replace />;

    }



    if(
        !allowedRoles.includes(user.role)
    ){

        return <Navigate to="/" replace />;

    }



    return <Outlet />;


};


export default RoleBasedRoute;
