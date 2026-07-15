import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Hello, I'm <span className="text-primary">Akash Biswas</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Building distributed systems, cloud-native applications, and agentic AI systems.
              Currently exploring LangChain and LangGraph for intelligent agents.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <a
                href="/projects"
                className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                View Projects
              </a>
              <a
                href="/about"
                className="rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                About Me
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}