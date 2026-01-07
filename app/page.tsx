import { ProductCatalog } from "@/components/product-catalog"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ProductCatalog />
    </main>
  )
}
