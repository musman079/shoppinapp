import { Suspense } from "react"
import { Header } from "@/components/header"
import { OrderConfirmationContent } from "@/components/order-confirmation-content"

function OrderConfirmationLoading() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center">
        <p className="text-gray-500">Loading order confirmation...</p>
      </div>
    </div>
  )
}

export default function OrderConfirmationPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Suspense fallback={<OrderConfirmationLoading />}>
        <OrderConfirmationContent />
      </Suspense>
    </main>
  )
}
