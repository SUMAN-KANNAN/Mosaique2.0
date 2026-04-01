from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status


RESPONSES = {
    'greeting': {
        'keywords': ['hi', 'hello', 'hey', 'konnichiwa', 'namaste', 'こんにちは'],
        'reply': (
            "こんにちは！ Hello! Welcome to Mosaique 🎌\n\n"
            "I'm your 24/7 assistant. I can help you with:\n"
            "1️⃣ Japanese language courses (JLPT N5–N3)\n"
            "2️⃣ Japan job placement & SSW visa\n"
            "3️⃣ Enrollment & fees\n"
            "4️⃣ Our location & contact\n\n"
            "What would you like to know?"
        ),
    },
    'course': {
        'keywords': ['course', 'jlpt', 'japanese', 'language', 'n5', 'n4', 'n3', 'training', 'learn', 'class'],
        'reply': (
            "We offer structured Japanese language courses:\n\n"
            "📚 **JLPT N5** — Beginner (3 months)\n"
            "📚 **JLPT N4** — Elementary (3 months)\n"
            "📚 **JLPT N3** — Intermediate (6 months)\n\n"
            "All courses include grammar, speaking, listening & exam prep.\n"
            "Taught by certified Japanese language trainers.\n\n"
            "🎓 Visit **nihon-go.academy** for full details & enrollment.\n"
            "Would you like to enroll? Share your name & number!"
        ),
    },
    'job': {
        'keywords': ['job', 'work', 'japan', 'placement', 'opportunity', 'career', 'recruit', 'hire', 'employed'],
        'reply': (
            "We specialize in Japan job placement via the **SSW Visa** program.\n\n"
            "🏭 Industries: Nursing, Manufacturing, Agriculture, IT\n"
            "🗾 Locations: Tokyo, Osaka, Nagoya, Hokkaido & more\n"
            "✅ 100+ candidates successfully placed\n\n"
            "Our process: Train → Certify (JLPT) → Match → Place → Support\n\n"
            "To apply, visit our **Career** page or fill the enquiry form.\n"
            "Want us to contact you? Share your name & phone number!"
        ),
    },
    'ssw': {
        'keywords': ['ssw', 'visa', 'specified skilled worker', 'worker visa', 'work permit'],
        'reply': (
            "The **SSW (Specified Skilled Worker) Visa** is Japan's program to address workforce shortages.\n\n"
            "📋 Requirements:\n"
            "• JLPT N4 or N3 certification\n"
            "• Industry-specific skill test\n"
            "• Valid job offer from Japan company\n\n"
            "340,000+ SSW slots open across 16 sectors.\n"
            "Mosaique handles the full process — from training to pre-departure.\n\n"
            "📩 Want to start your Japan journey? Contact us now!"
        ),
    },
    'fee': {
        'keywords': ['fee', 'cost', 'price', 'fees', 'charge', 'how much', 'pricing', 'rupees', '₹'],
        'reply': (
            "Course fees vary by level and duration.\n\n"
            "For accurate and up-to-date pricing, please:\n"
            "📞 Call/WhatsApp us directly\n"
            "📧 Email: suman@mosaique.link\n"
            "🌐 Visit: nihon-go.academy/courses\n\n"
            "Our counsellor will share the full fee structure and any current offers.\n"
            "Share your name & number and we'll reach out today! 😊"
        ),
    },
    'location': {
        'keywords': ['location', 'address', 'where', 'office', 'bangalore', 'bengaluru', 'malleshwaram', 'directions'],
        'reply': (
            "📍 **Mosaique Private Limited**\n"
            "1st Floor, No. 116/6, 11th Cross Rd\n"
            "Behind Union Bank of India\n"
            "Malleshwaram, Bengaluru 560003\n\n"
            "🕐 Office Hours: Mon–Sat, 10:00 AM – 6:00 PM\n"
            "📞 WhatsApp: Available 24/7\n"
            "🌐 mosaique.link\n\n"
            "We're happy to schedule a visit or an online call!"
        ),
    },
    'contact': {
        'keywords': ['contact', 'call', 'phone', 'email', 'whatsapp', 'reach', 'speak', 'talk', 'counsellor'],
        'reply': (
            "You can reach us through:\n\n"
            "📧 **Email:** suman@mosaique.link\n"
            "💬 **WhatsApp:** Available 24/7 (auto-reply + team follow-up)\n"
            "🌐 **Website:** mosaique.link/contact\n\n"
            "Or fill our contact form and we'll respond within 24 hours.\n"
            "Share your name & number below and a counsellor will call you today! 📞"
        ),
    },
    'default': {
        'reply': (
            "Thanks for reaching out to Mosaique! 🙏\n\n"
            "I'll connect you with our team right away.\n"
            "Please share your **name and phone number** so a counsellor can call you shortly.\n\n"
            "Or reach us directly:\n"
            "📧 suman@mosaique.link\n"
            "🌐 mosaique.link"
        ),
    },
}


def classify_intent(message: str) -> str:
    message_lower = message.lower()
    for intent, data in RESPONSES.items():
        if intent == 'default':
            continue
        if any(kw in message_lower for kw in data['keywords']):
            return intent
    return 'default'


class ChatbotView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        message = request.data.get('message', '').strip()
        if not message:
            return Response({'error': 'Message is required.'}, status=status.HTTP_400_BAD_REQUEST)

        if len(message) > 500:
            return Response({'error': 'Message too long.'}, status=status.HTTP_400_BAD_REQUEST)

        intent = classify_intent(message)
        reply = RESPONSES[intent]['reply']

        return Response({
            'intent': intent,
            'reply': reply,
        })
