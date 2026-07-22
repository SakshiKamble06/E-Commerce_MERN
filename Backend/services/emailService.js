const nodemailer=require("nodemailer");


// Create Transporter

const transporter=nodemailer.createTransport({

    service:"gmail",

    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }

});



// Common Send Email Function

const sendEmail=async(to,subject,html)=>{
    try{

        await transporter.sendMail({

            from:`"E-Commerce Website" <${process.env.EMAIL_USER}>`,

            to,

            subject,

            html

        });


        console.log("Email Sent Successfully");


    }catch(error){

        console.log(error.message);

    }
};



// ==============================
// Registration Welcome Email
// ==============================

const sendWelcomeEmail=async(user)=>{

    const html=`

    <h2>Welcome ${user.name} 🎉</h2>

    <p>Your account has been created successfully.</p>

    <p>
    Thank you for joining our E-Commerce Website.
    </p>

    <p>
    Happy Shopping 😊
    </p>

    `;


    await sendEmail(

        user.email,

        "Welcome To E-Commerce Website",

        html

    );

};



// ==============================
// Password Reset Email
// ==============================

const sendPasswordResetEmail=async(user,otp)=>{


    const html=`

    <h2>Password Reset Request</h2>

    <p>Hello ${user.name},</p>

    <p>Your password reset OTP is:</p>


    <h1>${otp}</h1>


    <p>
    This OTP is valid for 10 minutes.
    </p>

    `;


    await sendEmail(

        user.email,

        "Password Reset OTP",

        html

    );

};



// ==============================
// Order Confirmation Email
// ==============================

const sendOrderConfirmationEmail=async(user,order)=>{


    let productList="";


    order.products.forEach(product=>{

        productList+=`

        <p>
        Product:
        ${product.productName}
        <br>

        Quantity:
        ${product.quantity}

        <br>

        Price:
        ₹${product.finalPrice}

        </p>

        `;

    });



    const html=`

    <h2>Order Confirmed Successfully 🎉</h2>


    <p>
    Hello ${user.name}
    </p>


    <p>
    Your order has been placed successfully.
    </p>


    <h3>Order Details</h3>


    ${productList}


    <h3>
    Total Amount:
    ₹${order.totalAmount}
    </h3>


    <p>
    Payment Method:
    ${order.paymentMethod}
    </p>


    <p>
    Thank you for shopping with us.
    </p>

    `;


    await sendEmail(

        user.email,

        "Order Confirmation",

        html

    );

};



// ==============================
// Order Status Email
// ==============================

const sendOrderStatusEmail=async(user,order)=>{


    const html=`

    <h2>
    Order Status Updated
    </h2>


    <p>
    Hello ${user.name}
    </p>


    <p>
    Your order status has been changed.
    </p>


    <h3>
    Current Status:
    ${order.orderStatus}
    </h3>


    <p>
    Order ID:
    ${order._id}
    </p>


    <p>
    Thank you for shopping with us.
    </p>


    `;


    await sendEmail(

        user.email,

        `Order ${order.orderStatus}`,

        html

    );

};



module.exports={

    sendEmail,

    sendWelcomeEmail,

    sendPasswordResetEmail,

    sendOrderConfirmationEmail,

    sendOrderStatusEmail

};