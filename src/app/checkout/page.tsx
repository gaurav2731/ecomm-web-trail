"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, Lock } from "lucide-react";
import Link from "next/link";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { CheckoutForm } from "./CheckoutForm";

// Make sure to call loadStripe outside of a component's render to avoid
// recreating the Stripe object on every render.
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_test_placeholder");

type CheckoutStep = "details" | "payment" | "success";

export default function CheckoutPage() {
  const [step, setStep] = useState<CheckoutStep>("details");
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    // Fetch the client secret for the payment intent
    fetch("/api/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [{ id: "coat-1" }] }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
        }
      });
  }, []);

  const appearance = {
    theme: 'night' as const,
    variables: {
      colorPrimary: '#d4af77',
      colorBackground: '#111111',
      colorText: '#ededed',
      colorDanger: '#df1b41',
      fontFamily: 'Inter, system-ui, sans-serif',
      spacingUnit: '4px',
      borderRadius: '2px',
    },
    rules: {
      '.Input': {
        borderColor: '#222222',
        backgroundColor: '#0a0a0a',
        padding: '12px',
      },
      '.Input:focus': {
        borderColor: '#d4af77',
      },
    }
  };

  const options = {
    clientSecret,
    appearance,
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background min-h-screen pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          
          {step !== "success" && (
            <div className="flex items-center justify-center mb-16">
              <div className="flex items-center gap-4">
                <div className={`text-sm tracking-widest uppercase ${step === "details" ? "text-gold" : "text-muted-foreground"}`}>
                  1. Details
                </div>
                <div className="w-12 h-[1px] bg-border" />
                <div className={`text-sm tracking-widest uppercase ${step === "payment" ? "text-gold" : "text-muted-foreground"}`}>
                  2. Payment
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                
                {step === "details" && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <h2 className="text-3xl font-serif text-foreground mb-8">Shipping Information</h2>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs tracking-widest uppercase text-muted-foreground">First Name</label>
                        <input type="text" className="w-full bg-surface border border-border px-4 py-3 text-foreground focus:border-gold outline-none transition-colors" defaultValue="Bruce" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs tracking-widest uppercase text-muted-foreground">Last Name</label>
                        <input type="text" className="w-full bg-surface border border-border px-4 py-3 text-foreground focus:border-gold outline-none transition-colors" defaultValue="Wayne" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs tracking-widest uppercase text-muted-foreground">Address</label>
                      <input type="text" className="w-full bg-surface border border-border px-4 py-3 text-foreground focus:border-gold outline-none transition-colors" defaultValue="1007 Mountain Drive" />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs tracking-widest uppercase text-muted-foreground">City</label>
                        <input type="text" className="w-full bg-surface border border-border px-4 py-3 text-foreground focus:border-gold outline-none transition-colors" defaultValue="Gotham" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs tracking-widest uppercase text-muted-foreground">Postal Code</label>
                        <input type="text" className="w-full bg-surface border border-border px-4 py-3 text-foreground focus:border-gold outline-none transition-colors" defaultValue="10012" />
                      </div>
                    </div>

                    <button 
                      onClick={() => setStep("payment")}
                      className="w-full bg-foreground text-background py-4 tracking-widest uppercase text-sm hover:bg-gold transition-colors mt-8"
                    >
                      Continue to Payment
                    </button>
                  </motion.div>
                )}

                {step === "payment" && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="flex justify-between items-center mb-8">
                      <h2 className="text-3xl font-serif text-foreground">Secure Payment</h2>
                      <div className="flex items-center gap-2 text-muted-foreground text-xs uppercase tracking-widest">
                        <Lock className="w-3 h-3" /> Stripe Secure
                      </div>
                    </div>

                    {clientSecret ? (
                      <Elements options={options} stripe={stripePromise}>
                        <CheckoutForm 
                          onSuccess={() => setStep("success")} 
                          onBack={() => setStep("details")} 
                        />
                      </Elements>
                    ) : (
                      <div className="p-12 flex justify-center text-gold">
                        <motion.div 
                          animate={{ rotate: 360 }} 
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full"
                        />
                      </div>
                    )}
                  </motion.div>
                )}

                {step === "success" && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 text-gold border border-gold/30 shadow-[0_0_50px_rgba(212,175,119,0.15)]">
                      <Check className="w-8 h-8" />
                    </div>
                    <h2 className="text-4xl font-serif text-foreground mb-4">Order Confirmed</h2>
                    <p className="text-muted-foreground mb-8">
                      Your payment has been securely processed by Stripe. 
                      <br/> Order #VL-84920 will be prepared by our atelier.
                    </p>
                    <Link href="/shop" className="inline-block border border-gold text-gold px-8 py-4 uppercase tracking-widest text-sm hover:bg-gold hover:text-background transition-all duration-300">
                      Return to Collection
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {step !== "success" && (
              <div className="lg:col-span-1">
                <div className="bg-surface border border-border p-8 sticky top-32">
                  <h3 className="font-serif text-xl mb-6">Order Summary</h3>
                  
                  <div className="flex gap-4 mb-6 pb-6 border-b border-border/50">
                    <div className="w-16 h-20 bg-background relative overflow-hidden shrink-0">
                      <div className="absolute inset-0 bg-[url('/images/coat.png')] bg-cover bg-center opacity-80" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="text-sm text-foreground">The Cashmere Wrap Coat</p>
                      <p className="text-xs text-muted-foreground mt-1">Size: M | Qty: 1</p>
                      <p className="text-sm text-gold mt-2">$2,450</p>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm mb-6 pb-6 border-b border-border/50">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span>$2,450</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Complimentary Shipping</span>
                      <span>$0</span>
                    </div>
                  </div>

                  <div className="flex justify-between text-lg font-serif">
                    <span>Total</span>
                    <span className="text-gold">$2,450</span>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
