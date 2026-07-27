import { Outlet } from "react-router-dom";


const VendorLayout = () => {


    return (

        <div className="vendor-layout">


            <aside className="bg-primary text-white p-3">


                <h4>
                    Vendor Panel
                </h4>



                <ul className="list-unstyled">


                    <li>
                        Dashboard
                    </li>


                    <li>
                        My Products
                    </li>


                    <li>
                        Add Product
                    </li>


                    <li>
                        Orders
                    </li>


                    <li>
                        Sales
                    </li>


                </ul>


            </aside>



            <section className="p-4 flex-grow-1">


                <Outlet />


            </section>


        </div>

    );


};


export default VendorLayout;