"use client";
import React from 'react';

export default function Page() {
  const [showCookieConsent, setShowCookieConsent] = React.useState(true);
  
  React.useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (consent) {
      setShowCookieConsent(false);
    }
  }, []);
  
  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowCookieConsent(false);
  };
  
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b" style={{borderColor: '#334155', background: '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">hackkora</h1>
          <div className="flex gap-4 items-center">
            <a href="#features" className="hover:opacity-70 transition">Features</a>
            <a href="#products" className="hover:opacity-70 transition">Products</a>
            <a href="#faq" className="hover:opacity-70 transition">FAQ</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:opacity-90 transition" style={{background: '#3b82f6'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{background: 'radial-gradient(circle at 50% 50%, #3b82f6 0%, transparent 70%)'}}></div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">Revolutionize Your Hackathon Experience with Hackkora</h1>
            <p className="text-2xl md:text-3xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed">Collaborate, innovate, and deploy cutting-edge web applications seamlessly during hackathons.</p>
            <div className="flex gap-6 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-xl hover:scale-105 transition" style={{background: '#3b82f6'}}>
                Get Started
              </button>
              <button className="rounded-xl border-2 px-10 py-5 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6">
          <div className="rounded-2xl p-12" style={{background: 'linear-gradient(135deg, #3b82f6 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#3b82f6'}}>
              10K+
            </div>
            <div className="text-xl opacity-80">Users</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#3b82f6'}}>
              500+
            </div>
            <div className="text-xl opacity-80">Completed Projects</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#3b82f6'}}>
              100+
            </div>
            <div className="text-xl opacity-80">Hackathon Wins</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#3b82f6'}}>
              24/7
            </div>
            <div className="text-xl opacity-80">Technical Support</div>
          </div>
            </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">About Us</h2>
              <p className="text-lg opacity-90 leading-relaxed mb-6">Hackkora is designed to empower developers, students, and tech enthusiasts to excel during hackathons. With the rising trend of Progressive Web Apps and innovative development technologies, we aim to simplify the process of coding, building, and deploying web applications. Hackkora builds on proven hackathon practices and integrates global insights into one platform.</p>
              <div className="rounded-xl p-6 mb-4" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Mission</div><p className="opacity-80">To simplify web application development at hackathons by providing tools that enhance collaboration and innovation.</p></div>
              <div className="rounded-xl p-6" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Vision</div><p className="opacity-80">To become the leading platform for hackathon participants, transforming ideas into impactful digital solutions.</p></div>
            </div>
            <div className="rounded-xl p-12 text-center" style={{background: '#1e293b'}}>
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">👥</div>
            <h3 className="text-2xl font-bold mb-3">Collaborative Workspace</h3>
            <p className="opacity-80 leading-relaxed">Streamline teamwork with real-time coding environments and project management tools.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-3">Quick Deployment</h3>
            <p className="opacity-80 leading-relaxed">Deploy your web applications instantly with our integrated cloud solutions.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-2xl font-bold mb-3">Template Library</h3>
            <p className="opacity-80 leading-relaxed">Access a variety of pre-built templates tailored for hackathon projects.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🌐</div>
            <h3 className="text-2xl font-bold mb-3">Progressive Web App Builder</h3>
            <p className="opacity-80 leading-relaxed">Easily create PWAs that bring the best of web and app-like functionality.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🛠️</div>
            <h3 className="text-2xl font-bold mb-3">Technical Support</h3>
            <p className="opacity-80 leading-relaxed">Get expert guidance with our 24/7 technical help and mentorship features.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3">Analytics Dashboard</h3>
            <p className="opacity-80 leading-relaxed">Track and analyze your project's performance during the hackathon.</p>
          </div>
          </div>
        </section>

        
        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Our Products</h2>
          <p className="text-xl text-center opacity-80 mb-12">Choose the perfect plan for your needs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #3b82f6'}}>
            <h3 className="text-2xl font-bold mb-2">Hackkora Starter</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#3b82f6'}}>
              $49
            </div>
            <p className="opacity-80 mb-6">Perfect for beginners, this package includes essential tools for coding and building.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Basic collaboration tools</span></li><li className="flex items-center gap-2"><span>✓</span><span>Starter template library</span></li><li className="flex items-center gap-2"><span>✓</span><span>Cloud deployment access</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#3b82f6'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #3b82f6'}}>
            <h3 className="text-2xl font-bold mb-2">Hackkora Pro</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#3b82f6'}}>
              $99
            </div>
            <p className="opacity-80 mb-6">Advanced features for serious developers, helping you build robust web applications.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Advanced coding workspace</span></li><li className="flex items-center gap-2"><span>✓</span><span>Analytics dashboard</span></li><li className="flex items-center gap-2"><span>✓</span><span>24/7 tech support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#3b82f6'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #3b82f6'}}>
            <h3 className="text-2xl font-bold mb-2">Hackkora Enterprise</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#3b82f6'}}>
              $199
            </div>
            <p className="opacity-80 mb-6">Ideal for teams, this package supports larger-scale projects with comprehensive resources.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Team collaboration tools</span></li><li className="flex items-center gap-2"><span>✓</span><span>Premium template library</span></li><li className="flex items-center gap-2"><span>✓</span><span>Enterprise-level analytics</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#3b82f6'}}>
              Get Started
            </button>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-xl text-center opacity-80 mb-12">Don't just take our word for it</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Hackkora made our hackathon experience seamless and efficient. The PWA builder is a game-changer!"</p>
            <div className="font-bold text-lg">Alice Johnson</div>
            <div className="opacity-70">Software Engineer</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"The collaborative workspace is amazing. We created and deployed our app in record time."</p>
            <div className="font-bold text-lg">Rajesh Kumar</div>
            <div className="opacity-70">Tech Enthusiast</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Hackkora's technical support and templates helped us win the top prize at our hackathon."</p>
            <div className="font-bold text-lg">Megan Lee</div>
            <div className="opacity-70">Student Developer</div>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to know</p>
          <div>
            
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              What is Hackkora?
            </h3>
            <p className="opacity-80 leading-relaxed">Hackkora is a web application platform designed to simplify coding, building, and deploying web apps during hackathons.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              Who can use Hackkora?
            </h3>
            <p className="opacity-80 leading-relaxed">Hackkora is ideal for developers, students, and tech enthusiasts participating in hackathons or collaborative coding projects.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              Does Hackkora support Progressive Web Apps?
            </h3>
            <p className="opacity-80 leading-relaxed">Yes, Hackkora offers tools specifically designed for creating and deploying PWAs easily and effectively.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              Is there technical support available?
            </h3>
            <p className="opacity-80 leading-relaxed">Absolutely. Hackkora provides 24/7 technical support to ensure your projects run smoothly.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#3b82f6'}}>
              Are there team collaboration tools?
            </h3>
            <p className="opacity-80 leading-relaxed">Yes, Hackkora includes features like real-time coding environments and team management tools for better collaboration.</p>
          </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12" style={{background: '#1e293b'}}>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold">Name</label>
                  <input type="text" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your name" />
                </div>
                <div>
                  <label className="block mb-2 font-semibold">Email</label>
                  <input type="email" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block mb-2 font-semibold">Message</label>
                <textarea rows="5" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="w-full rounded-lg px-8 py-4 text-lg font-bold shadow-lg hover:opacity-90 transition" style={{background: '#3b82f6'}}>
                Send Message
              </button>
            </form>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center" style={{background: 'linear-gradient(135deg, #3b82f6 0%, #ec4899 100%)'}}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <button className="rounded-xl px-10 py-4 text-lg font-bold shadow-2xl hover:scale-105 transition" style={{background: 'white', color: '#3b82f6'}}>
              Get Started
            </button>
          </div>
        </section>
      </main>
      
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-6" style={{background: '#1e293b', borderTop: '1px solid #334155'}}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-90">
              🍪 We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold hover:opacity-90 transition" style={{background: '#3b82f6'}}>
                Accept
              </button>
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold border hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">hackkora</h3>
              <p className="opacity-70">code,build,deploy</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="opacity-70">None</p>
              <p className="opacity-70">+1 (555) 123-4567</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition">Twitter</a>
                <a href="#" className="hover:opacity-70 transition">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p>© 2024 hackkora • Built with AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}