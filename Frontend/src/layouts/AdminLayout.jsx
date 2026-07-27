import { Outlet } from "react-router-dom";


const AdminLayout = () => {


    return (

        <div className="admin-layout">


            <aside className="bg-dark text-white p-3">

                <h4>
                    Admin Panel
                </h4>


                <ul className="list-unstyled">

                    <li>
                        Dashboard
                    </li>


                    <li>
                        Users
                    </li>


                    <li>
                        Brands
                    </li>


                    <li>
                        Categories
                    </li>


                    <li>
                        Products
                    </li>


                    <li>
                        Orders
                    </li>


                    <li>
                        Reviews
                    </li>


                </ul>


            </aside>



            <section className="flex-grow-1 p-4">


                <Outlet />


            </section>



        </div>

    );


};


export default AdminLayout;