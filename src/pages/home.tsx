import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { Card } from "@/components/ui/card";

export default function HomePage() {
    return (
        <>
            <Header /> 
             <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          <Card title="My first react app" description="This is the description for my first React app." buttonLabel="Click Me" />
         </section>
         </main>
         <Footer />
          
        </> 
    )
}