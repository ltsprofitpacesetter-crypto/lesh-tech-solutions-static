import { ArrowRight, Code2, Smartphone, Zap } from 'lucide-react'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-block mb-6 px-4 py-2 rounded-full glass-effect border border-cyan-500/50">
            <span className="text-cyan-400 text-sm font-semibold">Welcome to the Future of Technology</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Smart Digital Solutions</span>
            <br />
            <span className="text-white">for Modern Businesses</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            We build powerful websites, mobile applications, AI systems, and automation tools that help businesses grow faster and operate smarter.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="btn-primary flex items-center justify-center gap-2">
              Get a Free Quote <ArrowRight size={20} />
            </button>
            <a href="https://wa.me/27790719568" target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center justify-center gap-2">
              WhatsApp Us
            </a>
          </div>

          <p className="text-gray-400 text-sm">📞 Direct WhatsApp: +27 79 071 9568</p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            What We <span className="gradient-text">Offer</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-effect p-8 rounded-lg hover:border-cyan-400/50 transition">
              <Code2 className="text-cyan-400 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">Web Development</h3>
              <p className="text-gray-400">Modern, responsive websites that convert visitors into customers</p>
            </div>
            <div className="glass-effect p-8 rounded-lg hover:border-cyan-400/50 transition">
              <Smartphone className="text-cyan-400 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">Mobile Apps</h3>
              <p className="text-gray-400">Native and cross-platform apps that users love</p>
            </div>
            <div className="glass-effect p-8 rounded-lg hover:border-cyan-400/50 transition">
              <Zap className="text-cyan-400 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">AI & Automation</h3>
              <p className="text-gray-400">Intelligent systems that automate your business processes</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center glass-effect p-12 rounded-lg border border-cyan-500/50">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-gray-300 mb-8">Let's discuss how we can help you achieve your goals</p>
          <button className="btn-primary">
            Start Your Project Today
          </button>
        </div>
      </section>
    </div>
  )
}
