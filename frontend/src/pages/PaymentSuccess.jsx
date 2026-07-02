function PaymentSuccess() {

    return (

        <div className="min-h-screen flex justify-center items-center bg-red-100">

            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-red-500 text-center">

                <h1 className="text-3xl font-bold text-red-600">
                    Payment Successful
                </h1>

                <p className="mt-4">
                    Your payment has been completed successfully.
                </p>

            </div>

        </div>

    );

}

export default PaymentSuccess;