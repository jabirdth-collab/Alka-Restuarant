import { Phone, MessageSquare, MapPin, Clock, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-charcoal relative">
      
      {/* Ambient background blur */}
      <div className="absolute right-0 top-1/4 w-72 h-72 bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold font-mono uppercase tracking-[0.25em] text-xs font-semibold mb-2">
            Visit &amp; Consult
          </p>
          <h2 className="font-display text-3xl sm:text-4.5xl font-bold tracking-tight text-white uppercase">
            Contact &amp; Map Coordinates
          </h2>
          <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent w-36 mx-auto mt-4 mb-3" />
          <p className="text-white/60 text-sm font-sans">
            Find us easily at Station Road. Drop in for a hot dining feast or consult setup configurations in person.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Quick Metrics Cards left */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6 flex-grow">
              
              {/* Address card */}
              <div id="contact-addr-card" className="p-6 rounded-2xl border border-gold/15 bg-charcoal-light/45 backdrop-blur-sm">
                <div className="flex gap-4">
                  <span className="p-3 rounded-lg bg-gold/10 text-gold border border-gold/20 h-max"><MapPin className="w-5 h-5 animate-bounce" /></span>
                  <div>
                    <h3 className="font-display font-semibold text-white uppercase tracking-wider text-sm mb-1">Office Venue</h3>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                      LSKD Mall, Station Road, Dighwa Dubauli North, Bihar 841413, India
                    </p>
                    <p className="text-[10px] text-gold-light mt-1.5 font-mono uppercase tracking-widest font-semibold">
                      Opposite Railway Crossing
                    </p>
                  </div>
                </div>
              </div>

              {/* Call card */}
              <div id="contact-phone-card" className="p-6 rounded-2xl border border-gold/15 bg-charcoal-light/45 backdrop-blur-sm">
                <div className="flex gap-4">
                  <span className="p-3 rounded-lg bg-gold/10 text-gold border border-gold/20 h-max"><Phone className="w-5 h-5" /></span>
                  <div>
                    <h3 className="font-display font-semibold text-white uppercase tracking-wider text-sm mb-1">Reservations Hotline</h3>
                    <a href="tel:8252250914" className="text-sm sm:text-base text-gold hover:text-gold-light font-mono font-bold transition-all mt-0.5 block">
                      +91 82522 50914
                    </a>
                    <p className="text-[10px] text-white/40 mt-1 uppercase tracking-wider">
                      Available for bookings and takeaways
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours card */}
              <div id="contact-hours-card" className="p-6 rounded-2xl border border-gold/15 bg-charcoal-light/45 backdrop-blur-sm">
                <div className="flex gap-4">
                  <span className="p-3 rounded-lg bg-gold/10 text-gold border border-gold/20 h-max"><Clock className="w-5 h-5" /></span>
                  <div>
                    <h3 className="font-display font-semibold text-white uppercase tracking-wider text-sm mb-1">Operating Timing</h3>
                    <p className="text-xs sm:text-sm text-white/80 font-sans">
                      Open Daily: 10:00 AM to 10:30 PM
                    </p>
                    <p className="text-[10px] text-white/40 mt-1 uppercase tracking-wider">
                      Sundays &amp; National family holidays open!
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* CTA button bars */}
            <div className="flex flex-col sm:flex-row gap-4">
              
              <a
                id="contact-call-now"
                href="tel:8252250914"
                className="flex-1 flex items-center justify-center gap-2.5 bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark font-display font-extrabold text-xs tracking-wider uppercase py-4 px-6 rounded-full shadow-lg shadow-gold/20 hover:scale-[1.02] hover:shadow-gold/30 transition-transform text-center"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now Line</span>
              </a>

              <a
                id="contact-whatsapp-now"
                href="https://wa.me/918252250914?text=Hi%20Alka%20Restaurant!%20I%20would%20like%20to%20place%20an%20order%20or%20make%20a%20hall%20booking%20consultation."
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2.5 bg-green-600 hover:bg-green-700 text-white font-display font-extrabold text-xs tracking-wider uppercase py-4 px-6 rounded-full shadow-lg hover:scale-[1.02] transition-transform text-center"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Consult</span>
              </a>

            </div>

          </div>

          {/* Map Frame Right */}
          <div className="lg:col-span-8 relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-gold-dark to-gold rounded-3xl blur-md opacity-25 group-hover:opacity-40 transition duration-500" />
            <div className="relative h-[380px] lg:h-full rounded-2xl overflow-hidden border border-gold/35 shadow-2xl bg-charcoal-dark">
              
              {/* Premium dark-overlay styled map frame pointing to LSKD Mall */}
              <iframe
                title="Google Map location pointing to Alka Restaurant Dighwa Dubauli LSKD Mall"
                src="https://maps.google.com/maps?q=LSKD%20Mall,%20Station%20Road,%20Dighwa%20Dubauli%20North,%20Bihar&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating Link tag */}
              <a
                id="view-full-google-maps"
                href="https://maps.google.com/maps?q=LSKD%20Mall,%20Station%20Road,%20Dighwa%20Dubauli%20North,%20Bihar"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 right-4 bg-charcoal-dark/95 border border-gold/30 rounded-full py-2.5 px-5 text-[10px] text-white/90 shadow-xl backdrop-blur-sm flex items-center gap-2 font-mono uppercase tracking-widest hover:text-gold hover:border-gold transition-colors"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-3 h-3 text-gold" />
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
