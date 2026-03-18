import { Link } from 'react-router-dom';

/**
 * Landing page - Hero, Features, Testimonials, Footer
 */
export function Landing() {
  const features = [
    { icon: '📊', title: 'Real-time Stock Tracking', desc: 'Monitor inventory levels instantly with live updates across your dashboard' },
    { icon: '⚠️', title: 'Low Stock Alerts', desc: 'Get notified when products run low so you never miss a restock' },
    { icon: '💰', title: 'Simple Sales Monitoring', desc: 'Track sales and revenue with an intuitive overview' },
  ];

  const testimonials = [
    { quote: 'StockWise cut our inventory errors by 90%. Game changer!', name: 'Sarah Chen', role: 'Owner, TechGear Store' },
    { quote: 'Finally an inventory tool that actually makes sense. Love it.', name: 'Marcus Johnson', role: 'Operations Manager' },
    { quote: 'The low stock alerts alone are worth it. Highly recommend.', name: 'Elena Rodriguez', role: 'Small Business Owner' },
  ];

  return (
    <div className="min-h-screen bg-white scroll-smooth">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-blue-600">StockWise</Link>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors hidden sm:inline">Features</a>
            <a href="#testimonials" className="text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors hidden sm:inline">Testimonials</a>
            <Link to="/login" className="text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors">Log in</Link>
            <Link to="/signup" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
              Smart Inventory Management for{' '}
              <span className="text-blue-600">Growing Businesses</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
              Take control of your inventory with an intuitive dashboard. Track products,
              monitor stock levels, and make data-driven decisions—all in one place.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-blue-600 text-white font-semibold text-base hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5"
              >
                Get Started
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link to="/login" className="inline-flex items-center px-8 py-4 rounded-lg border border-slate-200 text-slate-700 font-medium text-base hover:bg-slate-50 hover:border-slate-300 transition-all duration-200">
                Sign in
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square max-w-lg mx-auto rounded-3xl bg-gradient-to-br from-blue-50 to-slate-100 border border-slate-100 shadow-xl flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <div className="w-40 h-40 mx-auto mb-6 rounded-2xl bg-white shadow-lg flex items-center justify-center border border-slate-100 hover:shadow-xl transition-shadow duration-300">
                  <span className="text-7xl">📦</span>
                </div>
                <p className="text-slate-600 font-semibold text-base">Dashboard Preview</p>
                <p className="text-slate-400 text-sm mt-1">Modern inventory at a glance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-slate-50/80 border-t border-slate-100 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">Everything you need</h2>
          <p className="text-slate-500 text-center max-w-2xl mx-auto mb-16">Powerful features to manage your inventory efficiently</p>
          <div className="grid sm:grid-cols-3 gap-8">
            {features.map((item, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <span className="text-4xl">{item.icon}</span>
                <h3 className="mt-6 text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">Loved by businesses</h2>
          <p className="text-slate-500 text-center max-w-2xl mx-auto mb-16">See what our customers have to say</p>
          <div className="grid sm:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <p className="text-slate-600 italic">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6">
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-slate-900 text-slate-300">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-4 gap-12">
          <div className="sm:col-span-2">
            <span className="text-xl font-bold text-white">StockWise</span>
            <p className="mt-4 text-slate-400 max-w-md">Smart inventory management for growing businesses. Track, alert, and grow with confidence.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">About</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="mailto:hello@stockwise.app" className="hover:text-white transition-colors">hello@stockwise.app</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
            </ul>
            <div className="mt-4 flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors" aria-label="Twitter">𝕏</a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors" aria-label="LinkedIn">in</a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors" aria-label="GitHub">GH</a>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} StockWise. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
