import React from "react";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";

const PaypalButton = ({ amount, onError, onSuccess }) => {
  const finalAmount = Number(amount || 0).toFixed(2);

  return (
    <PayPalScriptProvider
      options={{
        "client-id": import.meta.env.VITE_PAYPAL_CLIENT_ID,
      }}
    >
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  value: finalAmount,
                },
              },
            ],
          });
        }}
        onApprove={async (data, actions) => {
          try {
            const details = await actions.order.capture();
            console.log("PAYMENT SUCCESS:", details);

            onSuccess(details);
          } catch (err) {
            console.log("CAPTURE ERROR:", err);
          }
        }}
        onError={(err) => {
          console.log("PAYPAL ERROR:", err);

          if (onError) {
            onError(err);
          }
        }}
      />
    </PayPalScriptProvider>
  );
};

export default PaypalButton;
