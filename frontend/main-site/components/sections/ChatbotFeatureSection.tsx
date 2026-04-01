import AnimateIn from '@/components/ui/AnimateIn';
import { MessageCircle, Zap, Globe, Clock } from 'lucide-react';

const FEATURES = [
  {
    icon: MessageCircle,
    title: 'Instant Answers',
    desc: 'Get immediate responses about courses, fees, SSW visa, and Japan career paths.',
  },
  {
    icon: Globe,
    title: 'Bilingual Support',
    desc: 'Communicates in English and Japanese so you always feel at home.',
  },
  {
    icon: Clock,
    title: '24/7 Available',
    desc: 'No waiting. Our AI assistant works around the clock for every time zone.',
  },
  {
    icon: Zap,
    title: 'Smart Routing',
    desc: 'Complex queries are escalated to a human consultant within 24 hours.',
  },
];

export default function ChatbotFeatureSection() {
  return (
    <section className="py-24 bg-brand-bg">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <AnimateIn direction="left">
            <div className="relative">
              <div className="bg-brand-dark border border-white/10 rounded-2xl p-6 shadow-2xl">
                {/* Chat preview */}
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                  <div className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">Mosaique Assistant</p>
                    <span className="flex items-center gap-1 text-xs text-green-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                      Online
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { bot: true, text: 'こんにちは！ Hi! How can I help you today?' },
                    { bot: false, text: 'What courses do you offer for JLPT N3?' },
                    {
                      bot: true,
                      text: 'We offer a 16-week N3 prep course at nihon-go.academy with live sessions, mock tests, and 1-on-1 mentoring. Would you like to enroll?',
                    },
                  ].map((msg, i) => (
                    <div key={i} className={`flex ${msg.bot ? 'justify-start' : 'justify-end'}`}>
                      <div
                        className={`max-w-[75%] rounded-xl px-3 py-2 text-sm ${
                          msg.bot
                            ? 'bg-white/10 text-white/90 rounded-tl-sm'
                            : 'bg-brand-red text-white rounded-tr-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {/* Typing indicator */}
                  <div className="flex justify-start">
                    <div className="bg-white/10 rounded-xl rounded-tl-sm px-3 py-3">
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce"
                            style={{ animationDelay: `${i * 0.15}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-brand-red text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                AI Powered
              </div>
            </div>
          </AnimateIn>

          {/* Right — text */}
          <div>
            <AnimateIn delay={0.1}>
              <span className="tag">Smart Assistant</span>
              <h2 className="section-heading mt-4">
                Your Japan Journey Starts with a Conversation
              </h2>
              <p className="section-subheading mt-4">
                Our intelligent chatbot answers your questions instantly — whether about JLPT prep,
                SSW visa requirements, or hiring Japanese talent.
              </p>
            </AnimateIn>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {FEATURES.map(({ icon: Icon, title, desc }, i) => (
                <AnimateIn key={title} delay={0.2 + i * 0.1}>
                  <div className="card">
                    <Icon className="w-5 h-5 text-brand-red mb-3" />
                    <h3 className="text-brand-text font-semibold text-sm mb-1">{title}</h3>
                    <p className="text-brand-muted text-xs leading-relaxed">{desc}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
