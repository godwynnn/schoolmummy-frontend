import React, { useEffect, useState } from "react";
import Button from "../../components/Button";
import { useNavigate, useParams } from "react-router-dom";
import { GET, POST } from "../../utils/request";
import toastMessage from "../../utils/toast";
import { UseLoadingContext } from "../../contexts/LoadingContext";
import { CircularProgress } from "@mui/material";
import Error from "../../components/Error";
import { usePaystackPayment } from "react-paystack";
import { UseUserContext } from "../../contexts/UserContext";
const PAYSTACK_PUBLIC_KEY = import.meta.env.VITE_APP_PAYSTACK_PUBLIC_KEY;

function MakePayment() {
  const params = useParams();
  const paymentId = params.id;
  const [payment, setPayment] = useState({});
  const { isLoading, setIsLoading } = UseLoadingContext();
  const {user} = UseUserContext()
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoading(() => true);
    GET({ url: `/pay/payment?payment_id=${paymentId}` })
      .then((response) => {
        if (response.status == "success") {
          if (response.payment) {
            setPayment(() => response.payment);
          }
        } else if (response.not_found) {
          setPayment(() => "not found");
        }
        setIsLoading(() => false);
      })
      .catch((error) => {
        toastMessage("error", error);
        setPayment(() => false);
        setIsLoading(() => false);
      });
  }, []);
  const config = {
    reference: payment.reference,
    email: user.email,
    amount: payment.amount*100, //Amount is in the country's lowest currency. E.g Kobo, so 20000 kobo = N200
    publicKey: PAYSTACK_PUBLIC_KEY,
  };
  const onSuccess = (reference) => {
    setIsLoading(()=>true)
    POST({url:'/pay/confirm-payment',body:reference}).then((response)=>{
      if (response.status == 'success'){
        toastMessage('success','Your payment was successful')
        navigate('/')
      }
      else if (response.error){
        toastMessage('error',response.error)
      }
      setIsLoading(()=>false)

    })
  };

  // you can call this function anything
  const onClose = () => {
    // implementation for  whatever you want to do when the Paystack dialog closed.
    console.log("closed");
  };

  const PaystackHookExample = () => {
    const initializePayment = usePaystackPayment(config);
    return (
      <div>
        <Button
          onClick={() => {
            initializePayment({onSuccess:onSuccess,onClose:onClose});
          }}
          text={"Pay now"}
          type="submit"
          className="w-full mt-10"
        />
      </div>
    );
  };

  return (
    <section class="bg-white py-8 antialiased dark:bg-gray-900 md:py-16 p-10">
      <div className="container border-b border-b-gray-200 pb-3 mb-10">
        <p className="text-xl">Make Payment</p>
      </div>
      <div class="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <div class="flex flex-col items-center">
          {isLoading ? (
            <CircularProgress />
          ) : !payment ? (
            <Error />
          ) : payment == "not found" ? (
            <div>Payment record not found</div>
          ) : (
            <div class="mx-auto max-w-2xl">
              <h2 class="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
                {payment.purpose}
              </h2>

              <div class="mt-6 sm:mt-8 lg:flex lg:items-start lg:gap-12">
                <div class="mt-6 grow sm:mt-8 lg:mt-0">
                  <div class="space-y-4 rounded-lg border border-gray-100 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-800">
                    <div class="space-y-2">
                      <dl class="flex items-center justify-between gap-4">
                        <dt class="text-base font-normal text-gray-500 dark:text-gray-400">
                          Amount
                        </dt>
                        <dd class="text-base font-medium text-gray-900 dark:text-white">
                          ₦{payment.amount}
                        </dd>
                      </dl>
                    </div>
                    {/* 
                    <dl class="flex items-center justify-between gap-4 border-t border-gray-200 pt-2 dark:border-gray-700">
                      <dt class="text-base font-bold text-gray-900 dark:text-white">
                        Total
                      </dt>
                      <dd class="text-base font-bold text-gray-900 dark:text-white">
                      ₦{payment.total}
                      </dd>
                    </dl> */}
                  </div>

                  <PaystackHookExample />

                  <div class="mt-6 flex items-center justify-center gap-8">
                    <img
                      class="h-8 w-auto dark:hidden"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/paypal.svg"
                      alt=""
                    />
                    <img
                      class="hidden h-8 w-auto dark:flex"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/paypal-dark.svg"
                      alt=""
                    />
                    <img
                      class="h-8 w-auto dark:hidden"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/visa.svg"
                      alt=""
                    />
                    <img
                      class="hidden h-8 w-auto dark:flex"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/visa-dark.svg"
                      alt=""
                    />
                    <img
                      class="h-8 w-auto dark:hidden"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/mastercard.svg"
                      alt=""
                    />
                    <img
                      class="hidden h-8 w-auto dark:flex"
                      src="https://flowbite.s3.amazonaws.com/blocks/e-commerce/brand-logos/mastercard-dark.svg"
                      alt=""
                    />
                  </div>
                </div>
              </div>

              <p class="mt-6 text-center text-gray-500 dark:text-gray-400 sm:mt-8 lg:text-left">
                Payment processed by{" "}
                <a
                  href="#"
                  title=""
                  class="font-medium text-primary-700 underline hover:no-underline dark:text-primary-500"
                >
                  Paddle
                </a>{" "}
                for{" "}
                <a
                  href="#"
                  title=""
                  class="font-medium text-primary-700 underline hover:no-underline dark:text-primary-500"
                >
                  Flowbite LLC
                </a>
                - United States Of America
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default MakePayment;
