"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";

export function CheckoutForm({ onSuccess, onBack }: { onSuccess: () => void, onBack: () => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      redirect: "if_required", // Prevent automatic redirect if we want custom UI
    });

    if (error) {
      setErrorMessage(error.message || "An unexpected error occurred.");
      setIsProcessing(false);
    } else {
      // Success!
      setIsProcessing(false);
      onSuccess();
    }
  };

  return (
    <form onSubmit={handlePaymentSubmit} className="space-y-6">
      <div className="bg-surface border border-border p-6 rounded-sm">
        <PaymentElement 
          options={{
            layout: "tabs",
          }}
        />
      </div>

      {errorMessage && (
        <div className="text-red-500 text-sm tracking-wide bg-red-500/10 border border-red-500/20 p-4">
          {errorMessage}
        </div>
      )}

      <div className="flex gap-4">
        <button 
          type="button"
          onClick={onBack}
          className="w-1/3 bg-surface text-foreground py-4 tracking-widest uppercase text-sm hover:text-gold transition-colors border border-border"
        >
          Back
        </button>
        <button 
          type="submit"
          disabled={!stripe || isProcessing}
          className="w-2/3 bg-foreground text-background py-4 tracking-widest uppercase text-sm hover:bg-gold transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <>
              <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-4 h-4 border-2 border-background border-t-transparent rounded-full"
              />
              Processing...
            </>
          ) : (
            <>
              Pay $2,450 <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
