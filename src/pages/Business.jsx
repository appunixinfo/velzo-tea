import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    Award,
    Building2,
    CheckCircle2,
    ChevronDown,
    Coffee,
    Globe,
    MapPin,
    MessageCircle,
    Package,
    Phone,
    Rocket,
    Send,
    ShieldCheck,
    Sparkles,
    Store,
    TrendingUp,
    Truck,
    Users,
} from "lucide-react";
import { submitBusinessEnquiry } from "../services/api";

const LANG_STORAGE_KEY = "velzo_business_lang";

const LANG_OPTIONS = [
    { code: "en", label: "English" },
    //   { code: "mr", label: "मराठी" },
    { code: "hi", label: "हिंदी" },
];

const WHATSAPP_NUMBER = (
    import.meta.env.VITE_WHATSAPP_NUMBER || "918951782307"
).replace(/\D/g, "");

const DISPLAY_PHONE =
    WHATSAPP_NUMBER.length === 12 && WHATSAPP_NUMBER.startsWith("91")
        ? `+91 ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`
        : `+${WHATSAPP_NUMBER}`;

// Canonical English keys sent to Google Sheets regardless of UI language
const PARTNER_IDS = [
    "Retailer / Kirana Store",
    "Dealer / Distributor",
    "Cafe / Hotel / Caterer",
    "New Entrepreneur",
];

const PRODUCT_IDS = [
    "Estate & CTC Tea",
    "Amruttulya Tea Powder",
    "Herbal Green Teas",
    "Tea & Coffee Premixes",
    "Dip & Sachet Packs",
    "Bulk / White-Label Enquiry",
];

const VOLUME_IDS = [
    "Exploring / Sample Kit",
    "Starter Batch (Under ₹15,000)",
    "Retail Regular (₹15,000 – ₹50,000)",
    "Dealer / Bulk (₹50,000 – ₹2,00,000)",
    "High-Volume / District (₹2,00,000+)",
];

const PARTNER_ICONS = {
    "Retailer / Kirana Store": Store,
    "Dealer / Distributor": Truck,
    "Cafe / Hotel / Caterer": Coffee,
    "New Entrepreneur": Rocket,
};

const TRUST_ICONS = [TrendingUp, ShieldCheck, Package, Users];
const PILLAR_ICONS = [Award, TrendingUp, ShieldCheck];

const COPY = {
    en: {
        hero: {
            badge: "Partnership Desk · Velzo by Ultratrade Ventures",
            titleLine1: "India Never Skips Its Morning Cup.",
            titleHighlight: "Own the Brand They Reach For.",
            subtitleBefore:
                "Retailers, dealers, cafes, caterers, and driven entrepreneurs—stop chasing one-time trends. Build steady, repeat-driven income with ",
            brandName: "Velzo Brews & Blends",
            subtitleAfter:
                ": rich blends, shelf-stopping packaging, and direct partnership access without middle-layer friction.",
            ctaPrimary: "Claim Partner Rates",
            ctaWhatsapp: "Chat Directly on WhatsApp",
            trust: [
                {
                    title: "Daily Repeat Demand",
                    sub: "Homes, stalls & offices refill every week",
                },
                {
                    title: "Direct From Source",
                    sub: "Deal straight with Ultratrade Ventures",
                },
                {
                    title: "Retail & Bulk Range",
                    sub: "Estate, herbal, Amruttulya & premixes",
                },
                {
                    title: "4-Language Desk",
                    sub: "EN · मराठी · ಕನ್ನಡ · हिंदी",
                },
            ],
        },
        tracksSection: {
            eyebrow: "Choose Your Path",
            heading: "One Powerhouse Brand. Four Ways to Win.",
            sub: "Select how you want to grow—your enquiry form below adapts automatically so our team comes prepared with the right numbers.",
            items: {
                "Retailer / Kirana Store": {
                    badge: "Fast-Moving Shelves",
                    title: "Retailers & Supermarkets",
                    pitch:
                        "Put a bold, shelf-commanding tea pack where everyday shoppers actually stop. Designed for strong eye-appeal, trial pickup, and steady repeat refills week after week.",
                    perks: [
                        "Eye-catching luxury emerald & gold packaging",
                        "Starter assortments tailored to store footfall",
                        "Consistent reorder support without dead stock",
                    ],
                    cta: "Stock Velzo on My Shelf",
                },
                "Dealer / Distributor": {
                    badge: "Territory Scale",
                    title: "Dealers & Area Distributors",
                    pitch:
                        "Build a high-frequency beverage line across your town, taluka, or district. Partner early while territories are open and scale with volume-based commercial pricing.",
                    perks: [
                        "Direct supply from Ultratrade Ventures",
                        "Scalable rate tiers matched to monthly tonnage",
                        "Priority access to new tea, coffee & premix launches",
                    ],
                    cta: "Enquire for Dealership",
                },
                "Cafe / Hotel / Caterer": {
                    badge: "Consistent Cup Quality",
                    title: "Cafes, Hotels & Caterers",
                    pitch:
                        "A memorable cup brings guests back faster than any ad. Lock in reliable bulk tea powder, Amruttulya blends, and instant premixes built for speed, aroma, and repeat pours.",
                    perks: [
                        "Batch-consistent taste for high-volume counters",
                        "Bulk tea powder, dip packs & vending premixes",
                        "Direct trial discussions matched to your current grade",
                    ],
                    cta: "Request Bulk & Trial Rates",
                },
                "New Entrepreneur": {
                    badge: "Start Lean & Grow",
                    title: "Aspiring Entrepreneurs",
                    pitch:
                        "You don't need a massive showroom to enter India's evergreen tea economy. Start with ready-to-sell branded products, learn fast in your local market, and expand step by step.",
                    perks: [
                        "Begin with practical starter quantities",
                        "Ready brand identity—skip months of packaging setup",
                        "Direct guidance in English, Marathi, Kannada & Hindi",
                    ],
                    cta: "Launch With Velzo",
                },
            },
        },
        manifesto: {
            eyebrow: "Why Move Now",
            quote:
                "“Most businesses fight to win a customer once a year. A great tea brand earns a seat at their table every single morning.”",
            bodyBefore:
                "Every town already has thousands of daily tea drinkers. The only question is whether they keep buying someone else’s generic pouch—or whether they come back to ",
            bodyStrong: "your shelf, your route, and your counter",
            bodyAfter: " for Velzo.",
            pillars: [
                {
                    title: "Built to Command Attention",
                    body: "Premium emerald-and-gold presentation lifts perceived value immediately—helping you pitch retailers, cafes, and offices with real confidence.",
                },
                {
                    title: "Momentum Over Guesswork",
                    body: "Start smart with fast-moving blends your market already drinks daily, then expand into herbal greens, sachets, and bulk premixes as demand compounds.",
                },
                {
                    title: "Partners, Not Ticket Numbers",
                    body: "When you contact Velzo, you connect directly with our core operations desk—clear answers, honest timelines, and long-term focus on your growth.",
                },
            ],
        },
        stepsSection: {
            eyebrow: "Simple Onboarding",
            heading: "From First Message to First Dispatch",
            steps: [
                {
                    step: "01",
                    title: "Claim the Conversation",
                    text: "Tell us your city, business model, and target volume through the form below or directly on WhatsApp.",
                },
                {
                    step: "02",
                    title: "Get Your Tailored Rate Sheet",
                    text: "Receive our current catalogue, grade matching details, MOQ tiers, and sample options aligned with your market.",
                },
                {
                    step: "03",
                    title: "Stock, Pour & Scale",
                    text: "Roll out your first batch, prove repeat demand fast, and lock in smoother restocks as your volume grows.",
                },
            ],
        },
        formSection: {
            eyebrow: "Direct Business Desk",
            heading: "Strong Shelves & Open Routes Go to Early Movers.",
            body: "Waiting six months only hands your neighborhood’s morning cup to someone else. Send your details right now—one honest conversation can launch your next serious revenue line.",
            regLabel: "Registered Business",
            regValue: "Ultratrade Ventures · Velzo Brews & Blends",
            coverageLabel: "Dispatch & Coverage",
            coverageValue:
                "Serving Regional & Pan-India Enquiries",
            phoneLabel: "Direct Call / WhatsApp",
            deskLangs: "EN · मराठी · ಕನ್ನಡ · हिंदी",
            whatsappInstant: "Instant WhatsApp Connect",
            formTitle: "Request Dealership & Business Rates",
            formSub: "Takes under 60 seconds. Direct desk review with zero spam.",
            labels: {
                partnerType: "I Am Applying As *",
                name: "Full Name *",
                businessName: "Shop / Firm Name (Optional)",
                phone: "Phone / WhatsApp *",
                cityState: "City / District & State *",
                monthlyVolume: "Estimated Monthly Requirement",
                products: "Products of Interest",
                notes: "Tell Us About Your Market or Goal (Optional)",
            },
            placeholders: {
                name: "e.g. Rajesh Patil",
                businessName: "e.g. Patil Distributors",
                phone: "10-digit mobile number",
                cityState: "e.g. Pune, Maharashtra",
                notes: "Current brands stocked, route size, grade preference, or sample request...",
            },
            submitIdle: "Send Business Enquiry",
            submitLoading: "Submitting Enquiry...",
            whatsappSecondary: "Send on WhatsApp",
            privacyNote: "Your details go directly to the Velzo Business Desk.",
        },
        partnerLabels: {
            "Retailer / Kirana Store": "Retailer / Kirana Store",
            "Dealer / Distributor": "Dealer / Distributor",
            "Cafe / Hotel / Caterer": "Cafe / Hotel / Caterer",
            "New Entrepreneur": "New Entrepreneur",
        },
        volumeLabels: {
            "Exploring / Sample Kit": "Exploring / Sample Kit",
            "Starter Batch (Under ₹15,000)": "Starter Batch (Under ₹15,000)",
            "Retail Regular (₹15,000 – ₹50,000)": "Retail Regular (₹15,000 – ₹50,000)",
            "Dealer / Bulk (₹50,000 – ₹2,00,000)": "Dealer / Bulk (₹50,000 – ₹2,00,000)",
            "High-Volume / District (₹2,00,000+)": "High-Volume / District (₹2,00,000+)",
        },
        productLabels: {
            "Estate & CTC Tea": "Estate & CTC Tea",
            "Amruttulya Tea Powder": "Amruttulya Tea Powder",
            "Herbal Green Teas": "Herbal Green Teas",
            "Tea & Coffee Premixes": "Tea & Coffee Premixes",
            "Dip & Sachet Packs": "Dip & Sachet Packs",
            "Bulk / White-Label Enquiry": "Bulk / White-Label Enquiry",
        },
        validation: {
            nameRequired: "Please enter your full name.",
            phoneInvalid: "Please enter a valid 10-digit phone / WhatsApp number.",
            cityRequired: "Please enter your city/district and state.",
            submitFallback:
                "Could not submit the form right now. Please tap 'Send on WhatsApp' below so we can respond immediately.",
        },
        success: {
            heading: "Your Business Enquiry Is Live",
            bodyBefore: "Thank you, ",
            bodyMid: ". We have logged your ",
            bodyAfter: " request. Keep your reference ID handy:",
            refNote:
                "Want the fastest reply? Tap below to send this brief straight to our WhatsApp desk.",
            ctaWhatsapp: "Fast-Track on WhatsApp",
            ctaAgain: "Submit Another Enquiry",
        },
        faqSection: {
            eyebrow: "Clear Answers",
            heading: "Before You Reach Out",
            items: [
                {
                    q: "Do I need a big shop or massive investment to partner with Velzo?",
                    a: "Not at all. We work across practical entry levels—from neighborhood retailers and independent entrepreneurs starting lean to established dealers moving bulk monthly volumes. Share your goal and we will match a realistic starter plan.",
                },
                {
                    q: "Can I evaluate product samples before placing a bulk order?",
                    a: "Yes. Taste and aroma close the sale in tea. Mention the blends or grades you currently move in the enquiry form or on WhatsApp, and our desk will share sample availability and pricing details.",
                },
                {
                    q: "Which regions do you supply?",
                    a: "Operating from Kolhapur, Maharashtra through Ultratrade Ventures, we actively support enquiries across Maharashtra, Karnataka, and pan-India distribution corridors based on order volume and logistics.",
                },
                {
                    q: "Why partner directly with Velzo instead of chasing random loose suppliers?",
                    a: "Loose unbranded tea competes only on cutting a few rupees per kilo. Velzo gives you consistent blends backed by standout luxury packaging and direct decision-maker access—so customers remember your name and reorder with confidence.",
                },
            ],
        },
        whatsapp: {
            defaultIntro:
                "Hello Velzo Team! I am interested in a business / dealership / retail partnership. Please share your catalogue and partner rates.",
            briefHeader: "Hello Velzo Business Team!",
            refLabel: "Ref ID",
            partnerLabel: "Partner Type",
            nameLabel: "Name",
            businessLabel: "Business",
            phoneLabel: "Phone",
            locationLabel: "Location",
            volumeLabel: "Monthly Volume",
            productsLabel: "Products",
            notesLabel: "Notes",
            closing: "Please share your catalogue, sample options, and partner rate sheet.",
        },
    },

    //   mr: {
    //     hero: {
    //       badge: "पार्टनरशिप डेस्क · Velzo (Ultratrade Ventures)",
    //       titleLine1: "भारतात सकाळचा पहिला कप कधीच चुकत नाही.",
    //       titleHighlight: "लोक ज्याच्यावर विश्वास ठेवतात, तो ब्रँड तुमचा बनवा.",
    //       subtitleBefore:
    //         "किरकोळ दुकानदार, डीलर्स, कॅफे, केटरर्स आणि जिद्दी उद्योजकांनो—फक्त एका दिवसापुरत्या ट्रेंडच्या मागे धावू नका. ",
    //       brandName: "Velzo Brews & Blends",
    //       subtitleAfter:
    //         " सोबत दररोजच्या रिपीट ऑर्डर्सवर टिकणारे, भक्कम उत्पन्न उभारा—दमदार चव, लक्षवेधी पॅकेजिंग आणि थेट कंपनीशी व्यवहार.",
    //       ctaPrimary: "पार्टनर दर जाणून घ्या",
    //       ctaWhatsapp: "थेट व्हॉट्सॲपवर बोला",
    //       trust: [
    //         {
    //           title: "दररोजची रिपीट मागणी",
    //           sub: "घरे, स्टॉल्स व ऑफिसेसकडून दर आठवड्याला रिऑर्डर",
    //         },
    //         {
    //           title: "थेट कंपनीकडून पुरवठा",
    //           sub: "Ultratrade Ventures सोबत थेट व पारदर्शक व्यवहार",
    //         },
    //         {
    //           title: "रिटेल व बल्क रेंज",
    //           sub: "इस्टेट, हर्बल, अमृततुल्य चहा पावडर व प्रीमिक्स",
    //         },
    //         {
    //           title: "४ भाषांमध्ये सपोर्ट",
    //           sub: "EN · मराठी · ಕನ್ನಡ · हिंदी",
    //         },
    //       ],
    //     },
    //     tracksSection: {
    //       eyebrow: "तुमचा मार्ग निवडा",
    //       heading: "एक दमदार ब्रँड. पुढे जाण्याचे चार मार्ग.",
    //       sub: "तुम्हाला कसा व्यवसाय वाढवायचा आहे ते निवडा—खालील फॉर्म आपोआप त्यानुसार तयार होईल जेणेकरून आमची टीम अचूक दरांसह संवाद साधेल.",
    //       items: {
    //         "Retailer / Kirana Store": {
    //           badge: "वेगाने विकणारा माल",
    //           title: "किरकोळ दुकानदार आणि सुपरमार्केट",
    //           pitch:
    //             "ग्राहकांच्या नजरेस पटकन पडणारा आकर्षक चहाचा पॅक तुमच्या शेल्फवर ठेवा. पहिल्याच नजरेत लक्ष वेधून घेणारे पॅकेजिंग आणि दर आठवड्याला रिपीट विक्रीसाठी खास तयार.",
    //           perks: [
    //             "लक्झरी एमराल्ड आणि गोल्ड पॅकेजिंग",
    //             "दुकानातील गर्दीनुसार योग्य स्टार्टर कॉम्बो",
    //             "माल अडकून न राहता वेळेवर रिऑर्डर सपोर्ट",
    //           ],
    //           cta: "माझ्या दुकानात Velzo ठेवा",
    //         },
    //         "Dealer / Distributor": {
    //           badge: "परिसर विस्तार",
    //           title: "डीलर्स आणि एरिया डिस्ट्रिब्यूटर्स",
    //           pitch:
    //             "तुमच्या शहरात, तालुक्यात किंवा जिल्ह्यात वेगाने वाढणारा चहाचा व्यवसाय उभारा. परिसर मोकळा असतानाच सुरुवात करा आणि मासिक मागणीनुसार खास व्यावसायिक दरांचा लाभ घ्या.",
    //           perks: [
    //             "Ultratrade Ventures कडून थेट सप्लाय",
    //             "मासिक व्हॉल्यूमनुसार वाढते आकर्षक दर टियर",
    //             "नवीन चहा, कॉफी व प्रीमिक्स लाँचला प्राधान्य",
    //           ],
    //           cta: "डीलरशिपसाठी चौकशी करा",
    //         },
    //         "Cafe / Hotel / Caterer": {
    //           badge: "एकसारखी दमदार चव",
    //           title: "कॅफे, हॉटेल्स आणि केटरर्स",
    //           pitch:
    //             "एक अप्रतिम कप कोणत्याही जाहिरातीपेक्षा वेगाने ग्राहकांना परत आणतो. गती, सुगंध आणि सातत्यासाठी बनवलेली बल्क चहा पावडर, अमृततुल्य ब्लेंड्स आणि इन्स्टंट प्रीमिक्स निवडा.",
    //           perks: [
    //             "मोठ्या प्रमाणातही प्रत्येक बॅचमध्ये एकसारखी चव",
    //             "बल्क चहा पावडर, डिप पॅक्स आणि व्हेंडिंग प्रीमिक्स",
    //             "तुमच्या सध्याच्या ग्रेडनुसार थेट ट्रायल व दरांची चर्चा",
    //           ],
    //           cta: "बल्क व ट्रायल दर मागवा",
    //         },
    //         "New Entrepreneur": {
    //           badge: "कमी गुंतवणुकीत सुरुवात",
    //           title: "नवीन उद्योजक",
    //           pitch:
    //             "चहाच्या सदाबहार व्यवसायात उतरण्यासाठी मोठ्या शोरूमची गरज नाही. विक्रीसाठी तयार असलेल्या ब्रँडेड प्रॉडक्ट्ससह लहान सुरुवात करा, स्थानिक बाजारपेठ समजून घ्या आणि टप्प्याटप्प्याने वाढा.",
    //           perks: [
    //             "व्यावहारिक स्टार्टर प्रमाणासह सुरुवात करा",
    //             "तयार ब्रँड ओळख—पॅकेजिंगची महिनोनमहिने झंझट नाही",
    //             "मराठी, हिंदी, कन्नड व इंग्रजीतून थेट मार्गदर्शन",
    //           ],
    //           cta: "Velzo सोबत सुरुवात करा",
    //         },
    //       },
    //     },
    //     manifesto: {
    //       eyebrow: "आत्ताच पाऊल का उचलायचे?",
    //       quote:
    //         "“बहुतेक व्यवसाय एका ग्राहकाला वर्षातून एकदा जिंकण्यासाठी लढतात. पण एक दमदार चहा ब्रँड दररोज सकाळी त्यांच्या टेबलावर हक्काची जागा मिळवतो.”",
    //       bodyBefore:
    //         "प्रत्येक गावात आणि शहरात हजारो नियमित चहाप्रेमी आहेत. प्रश्न फक्त एवढाच आहे—ते कोणाचा तरी सामान्य पुडा घेत राहणार, की ",
    //       bodyStrong: "तुमच्या शेल्फवर, तुमच्या रूटवर आणि तुमच्या काऊंटरवर",
    //       bodyAfter: " Velzo मागण्यासाठी परत येणार?",
    //       pillars: [
    //         {
    //           title: "लक्ष वेधून घेणारा लूक",
    //           body: "प्रीमियम एमराल्ड-गोल्ड डिझाइनमुळे पहिल्याच भेटीत ब्रँडचा दर्जा जाणवतो—त्यामुळे दुकानदार, कॅफे आणि ऑफिसेससमोर आत्मविश्वासाने पिच करता येते.",
    //         },
    //         {
    //           title: "अंदाजापेक्षा ठोस वेग",
    //           body: "तुमच्या परिसरात रोज चालणाऱ्या ब्लेंड्सनी हुशारीने सुरुवात करा आणि मागणी वाढेल तसा हर्बल ग्रीन टी, सॅशे व बल्क प्रीमिक्समध्ये विस्तार करा.",
    //         },
    //         {
    //           title: "ग्राहक सेवा नाही, थेट पार्टनरशिप",
    //           body: "Velzo शी संपर्क साधल्यावर तुम्ही थेट आमच्या मुख्य टीमशी बोलता—स्पष्ट उत्तरे, प्रामाणिक वेळ आणि तुमच्या वाढीवर पूर्ण लक्ष.",
    //         },
    //       ],
    //     },
    //     stepsSection: {
    //       eyebrow: "सोपी प्रक्रिया",
    //       heading: "पहिल्या मेसेजपासून पहिल्या डिस्पॅचपर्यंत",
    //       steps: [
    //         {
    //           step: "01",
    //           title: "संपर्क साधा",
    //           text: "खालील फॉर्म किंवा थेट व्हॉट्सॲपद्वारे तुमचे शहर, व्यवसायाचा प्रकार आणि अपेक्षित प्रमाण आम्हाला कळवा.",
    //         },
    //         {
    //           step: "02",
    //           title: "खास रेट शीट मिळवा",
    //           text: "तुमच्या बाजारपेठेनुसार आमचे ताजे कॅटलॉग, ग्रेड मॅचिंग, MOQ आणि सॅम्पल पर्यायांची माहिती मिळवा.",
    //         },
    //         {
    //           step: "03",
    //           title: "विक्री सुरू करा व वाढवा",
    //           text: "पहिली बॅच घ्या, रिपीट मागणी स्वतः अनुभवा आणि ऑर्डर वाढल्यावर आणखी सुरळीत रिस्टॉकचा फायदा घ्या.",
    //         },
    //       ],
    //     },
    //     formSection: {
    //       eyebrow: "थेट बिझनेस डेस्क",
    //       heading: "चांगले शेल्फ आणि मोकळे रूट्स आधी पुढाकार घेणाऱ्यांचेच होतात.",
    //       body: "सहा महिने वाट पाहिल्यास तुमच्या परिसरातील सकाळचा चहा दुसऱ्या कोणाकडे तरी जाईल. आत्ताच तुमची माहिती पाठवा—एका प्रामाणिक चर्चेतून तुमच्या उत्पन्नाचा पुढचा भक्कम मार्ग सुरू होऊ शकतो.",
    //       regLabel: "नोंदणीकृत व्यवसाय",
    //       regValue: "Ultratrade Ventures · Velzo Brews & Blends",
    //       coverageLabel: "डिस्पॅच व पुरवठा क्षेत्र",
    //       coverageValue: "कोल्हापूर, महाराष्ट्र · महाराष्ट्र, कर्नाटक आणि भारतभरात चौकशी",
    //       phoneLabel: "थेट कॉल / व्हॉट्सॲप",
    //       deskLangs: "EN · मराठी · ಕನ್ನಡ · हिंदी",
    //       whatsappInstant: "तत्काळ व्हॉट्सॲप संपर्क",
    //       formTitle: "डीलरशिप आणि व्यावसायिक दर मागवा",
    //       formSub: "१ मिनिटापेक्षा कमी वेळ लागतो. थेट टीमकडून तपासणी, कोणताही स्पॅम नाही.",
    //       labels: {
    //         partnerType: "मी या रूपात अर्ज करत आहे *",
    //         name: "पूर्ण नाव *",
    //         businessName: "दुकान / फर्मचे नाव (ऐच्छिक)",
    //         phone: "फोन / व्हॉट्सॲप नंबर *",
    //         cityState: "शहर / जिल्हा आणि राज्य *",
    //         monthlyVolume: "अपेक्षित मासिक गरज",
    //         products: "आवडीचे प्रॉडक्ट्स",
    //         notes: "तुमची बाजारपेठ किंवा उद्दिष्टाबद्दल सांगा (ऐच्छिक)",
    //       },
    //       placeholders: {
    //         name: "उदा. राजेश पाटील",
    //         businessName: "उदा. पाटील डिस्ट्रिब्यूटर्स",
    //         phone: "१० अंकी मोबाईल नंबर",
    //         cityState: "उदा. कोल्हापूर / पुणे, महाराष्ट्र",
    //         notes: "सध्याचे ब्रँड्स, रूट साईझ, ग्रेडची आवड किंवा सॅम्पलची मागणी...",
    //       },
    //       submitIdle: "बिझनेस चौकशी पाठवा",
    //       submitLoading: "चौकशी पाठवत आहोत...",
    //       whatsappSecondary: "व्हॉट्सॲपवर पाठवा",
    //       privacyNote: "तुमची माहिती थेट Velzo बिझनेस डेस्ककडे सुरक्षित पोहोचते.",
    //     },
    //     partnerLabels: {
    //       "Retailer / Kirana Store": "किरकोळ दुकानदार",
    //       "Dealer / Distributor": "डीलर / डिस्ट्रिब्यूटर",
    //       "Cafe / Hotel / Caterer": "कॅफे / हॉटेल / केटरर",
    //       "New Entrepreneur": "नवीन उद्योजक",
    //     },
    //     volumeLabels: {
    //       "Exploring / Sample Kit": "फक्त चौकशी / सॅम्पल किट",
    //       "Starter Batch (Under ₹15,000)": "स्टार्टर बॅच (₹15,000 च्या आत)",
    //       "Retail Regular (₹15,000 – ₹50,000)": "रिटेल नियमित (₹15,000 – ₹50,000)",
    //       "Dealer / Bulk (₹50,000 – ₹2,00,000)": "डीलर / बल्क (₹50,000 – ₹2,00,000)",
    //       "High-Volume / District (₹2,00,000+)": "मोठा व्हॉल्यूम / जिल्हा (₹2,00,000+)",
    //     },
    //     productLabels: {
    //       "Estate & CTC Tea": "इस्टेट आणि CTC चहा",
    //       "Amruttulya Tea Powder": "अमृततुल्य चहा पावडर",
    //       "Herbal Green Teas": "हर्बल ग्रीन टी",
    //       "Tea & Coffee Premixes": "चहा व कॉफी प्रीमिक्स",
    //       "Dip & Sachet Packs": "डिप आणि सॅशे पॅक्स",
    //       "Bulk / White-Label Enquiry": "बल्क / व्हाईट-लेबल चौकशी",
    //     },
    //     validation: {
    //       nameRequired: "कृपया तुमचे पूर्ण नाव टाका.",
    //       phoneInvalid: "कृपया वैध १० अंकी फोन / व्हॉट्सॲप नंबर टाका.",
    //       cityRequired: "कृपया तुमचे शहर/जिल्हा आणि राज्य टाका.",
    //       submitFallback:
    //         "सध्या फॉर्म सबमिट होऊ शकला नाही. कृपया खालील 'व्हॉट्सॲपवर पाठवा' बटणावर टॅप करा—आम्ही लगेच प्रतिसाद देऊ.",
    //     },
    //     success: {
    //       heading: "तुमची बिझनेस चौकशी नोंदवली गेली!",
    //       bodyBefore: "धन्यवाद, ",
    //       bodyMid: ". तुमची ",
    //       bodyAfter: " साठीची विनंती जतन झाली आहे. तुमचा संदर्भ क्रमांक:",
    //       refNote:
    //         "सर्वात जलद उत्तरासाठी खालील बटणावर टॅप करून हा तपशील थेट आमच्या व्हॉट्सॲप डेस्कवर पाठवा.",
    //       ctaWhatsapp: "व्हॉट्सॲपवर जलद संपर्क",
    //       ctaAgain: "दुसरी चौकशी पाठवा",
    //     },
    //     faqSection: {
    //       eyebrow: "स्पष्ट उत्तरे",
    //       heading: "संपर्क करण्यापूर्वी महत्त्वाचे प्रश्न",
    //       items: [
    //         {
    //           q: "Velzo सोबत जोडले जाण्यासाठी मोठे दुकान किंवा मोठी गुंतवणूक लागते का?",
    //           a: "अजिबात नाही. आम्ही वेगवेगळ्या पातळ्यांवर काम करतो—लहान सुरुवात करणाऱ्या किरकोळ दुकानदार व नवीन उद्योजकांपासून ते मोठ्या मासिक ऑर्डर्स घेणाऱ्या डीलर्सपर्यंत. तुमचे उद्दिष्ट सांगा, आम्ही योग्य स्टार्टर प्लॅन सुचवू.",
    //         },
    //         {
    //           q: "मोठी ऑर्डर देण्यापूर्वी सॅम्पल तपासून पाहता येतील का?",
    //           a: "होय. चहाच्या व्यवसायात चव आणि सुगंध हाच खरा विक्रेता असतो. तुम्ही सध्या वापरत असलेले ब्लेंड्स किंवा ग्रेड्स फॉर्ममध्ये किंवा व्हॉट्सॲपवर कळवा; आमची टीम सॅम्पल उपलब्धता आणि दर सांगेल.",
    //         },
    //         {
    //           q: "तुम्ही कोणत्या भागात पुरवठा करता?",
    //           a: "Ultratrade Ventures अंतर्गत कोल्हापूर, महाराष्ट्रातून कार्यरत राहून आम्ही महाराष्ट्र, कर्नाटक आणि ऑर्डर प्रमाणानुसार संपूर्ण भारतातील व्यावसायिक चौकशींना पुरवठा करतो.",
    //         },
    //         {
    //           q: "सुट्या चहापेक्षा थेट Velzo सोबत पार्टनरशिप का करावी?",
    //           a: "सुटा, अनब्रँडेड चहा फक्त किलोमागे काही रुपये कमी करण्यात अडकतो. Velzo तुम्हाला सातत्यपूर्ण चव, प्रीमियम पॅकेजिंग आणि थेट कंपनीशी संपर्क देते—त्यामुळे ग्राहक तुमचे नाव लक्षात ठेवतात आणि पुन्हा ऑर्डर देतात.",
    //         },
    //       ],
    //     },
    //     whatsapp: {
    //       defaultIntro:
    //         "नमस्कार Velzo टीम! मला बिझनेस / डीलरशिप / रिटेल पार्टनरशिपमध्ये रस आहे. कृपया कॅटलॉग आणि पार्टनर दर पाठवा.",
    //       briefHeader: "नमस्कार Velzo बिझनेस टीम!",
    //       refLabel: "रेफरन्स ID",
    //       partnerLabel: "पार्टनर प्रकार",
    //       nameLabel: "नाव",
    //       businessLabel: "व्यवसाय",
    //       phoneLabel: "फोन",
    //       locationLabel: "ठिकाण",
    //       volumeLabel: "मासिक गरज",
    //       productsLabel: "प्रॉडक्ट्स",
    //       notesLabel: "टीप",
    //       closing: "कृपया कॅटलॉग, सॅम्पल पर्याय आणि पार्टनर रेट शीट पाठवा.",
    //     },
    //   },

    hi: {
        hero: {
            badge: "पार्टनरशिप डेस्क · Velzo (Ultratrade Ventures)",
            titleLine1: "भारत में सुबह की पहली चाय कभी नहीं छूटती.",
            titleHighlight: "जिस ब्रांड पर सब भरोसा करें, उसे अपना बनाइए.",
            subtitleBefore:
                "रिटेलर्स, डीलर्स, कैफे, केटरर्स और मेहनती उद्यमियों—अस्थायी ट्रेंड के पीछे भागना बंद करें। ",
            brandName: "Velzo Brews & Blends",
            subtitleAfter:
                " के साथ रोज़ाना की रिपीट डिमांड पर टिकी मज़बूत कमाई बनाएं—शानदार स्वाद, प्रीमियम पैकेजिंग और सीधे कंपनी से डील।",
            ctaPrimary: "पार्टनर रेट्स जानें",
            ctaWhatsapp: "सीधे व्हाट्सएप पर बात करें",
            trust: [
                {
                    title: "रोज़ाना की रिपीट डिमांड",
                    sub: "घर, टी-स्टॉल और ऑफिस से हर हफ्ते री-ऑर्डर",
                },
                {
                    title: "सीधे कंपनी से सप्लाई",
                    sub: "Ultratrade Ventures के साथ सीधा व साफ व्यवहार",
                },
                {
                    title: "रिटेल व बल्क रेंज",
                    sub: "एस्टेट, हर्बल, अमृततुल्य चाय पत्ती व प्रीमिक्स",
                },
                {
                    title: "4 भाषाओं में सपोर्ट",
                    sub: "EN · मराठी · ಕನ್ನಡ · हिंदी",
                },
            ],
        },
        tracksSection: {
            eyebrow: "अपना रास्ता चुनें",
            heading: "एक दमदार ब्रांड. आगे बढ़ने के चार तरीके.",
            sub: "चुनिए आप कैसे बढ़ना चाहते हैं—नीचे का फॉर्म उसी हिसाब से सेट हो जाएगा ताकि हमारी टीम सही रेट्स के साथ आपसे जुड़े।",
            items: {
                "Retailer / Kirana Store": {
                    badge: "तेज़ी से बिकने वाला स्टॉक",
                    title: "रिटेलर्स और सुपरमार्केट",
                    pitch:
                        "ग्राहकों की नज़र तुरंत खींचने वाला प्रीमियम चाय पैक अपने शेल्फ पर रखें। दमदार विज़ुअल अपील, पहली पसंद और हर हफ्ते रिपीट बिक्री के लिए खास तैयार।",
                    perks: [
                        "लग्ज़री एमराल्ड और गोल्ड पैकेजिंग",
                        "दुकान के फुटफॉल के हिसाब से स्टार्टर कॉम्बो",
                        "डेड स्टॉक से बचते हुए समय पर री-ऑर्डर सपोर्ट",
                    ],
                    cta: "अपनी दुकान में Velzo रखें",
                },
                "Dealer / Distributor": {
                    badge: "इलाके में विस्तार",
                    title: "डीलर्स और एरिया डिस्ट्रीब्यूटर्स",
                    pitch:
                        "अपने शहर, तहसील या ज़िले में रोज़ाना बिकने वाला मज़बूत पेय व्यवसाय खड़ा करें। इलाका खुला रहते शुरुआत करें और मासिक वॉल्यूम के हिसाब से कमर्शियल रेट्स पाएं।",
                    perks: [
                        "Ultratrade Ventures से सीधी सप्लाई",
                        "मासिक मात्रा के अनुसार बेहतर रेट टियर",
                        "नए चाय, कॉफी और प्रीमिक्स लॉन्च पर प्राथमिकता",
                    ],
                    cta: "डीलरशिप के लिए पूछें",
                },
                "Cafe / Hotel / Caterer": {
                    badge: "हर कप में एक जैसा स्वाद",
                    title: "कैफे, होटल और केटरर्स",
                    pitch:
                        "एक यादगार कप किसी भी विज्ञापन से तेज़ ग्राहकों को वापस लाता है। रफ़्तार, खुशबू और लगातार स्वाद के लिए तैयार बल्क चाय पत्ती, अमृततुल्य ब्लेंड्स और इंस्टेंट प्रीमिक्स चुनें।",
                    perks: [
                        "हाई-वॉल्यूम काउंटर पर भी एक जैसा बैच स्वाद",
                        "बल्क चाय पत्ती, डिप पैक्स और वेंडिंग प्रीमिक्स",
                        "आपके मौजूदा ग्रेड के अनुसार ट्रायल व रेट चर्चा",
                    ],
                    cta: "बल्क और ट्रायल रेट्स मांगें",
                },
                "New Entrepreneur": {
                    badge: "कम निवेश से शुरुआत",
                    title: "नए उद्यमी",
                    pitch:
                        "चाय के सदाबहार बाज़ार में उतरने के लिए बड़े शोरूम की ज़रूरत नहीं। तैयार ब्रांडेड प्रोडक्ट्स के साथ हल्के स्तर से शुरू करें, अपने स्थानीय बाज़ार को समझें और कदम-दर-कदम बढ़ें।",
                    perks: [
                        "व्यावहारिक स्टार्टर मात्रा के साथ शुरुआत",
                        "तैयार ब्रांड पहचान—पैकेजिंग की लंबी झंझट नहीं",
                        "हिंदी, मराठी, कन्नड़ और अंग्रेज़ी में सीधा मार्गदर्शन",
                    ],
                    cta: "Velzo के साथ शुरू करें",
                },
            },
        },
        manifesto: {
            eyebrow: "अभी शुरुआत क्यों करें?",
            quote:
                "“ज़्यादातर बिज़नेस साल में एक बार ग्राहक जीतने के लिए लड़ते हैं। एक बेहतरीन चाय ब्रांड हर सुबह उनकी मेज़ पर अपनी जगह बनाता है।”",
            bodyBefore:
                "हर शहर में हज़ारों रोज़ाना चाय पीने वाले लोग पहले से मौजूद हैं। सवाल बस इतना है—क्या वे किसी और का साधारण पैकेट लेते रहेंगे, या ",
            bodyStrong: "आपकी शेल्फ, आपके रूट और आपके काउंटर",
            bodyAfter: " पर Velzo लेने वापस आएंगे?",
            pillars: [
                {
                    title: "पहली नज़र में असरदार",
                    body: "प्रीमियम एमराल्ड-गोल्ड डिज़ाइन तुरंत ब्रांड की वैल्यू बढ़ाता है—जिससे दुकानदारों, कैफे और ऑफिसों में पूरे आत्मविश्वास से पिच करना आसान होता है।",
                },
                {
                    title: "अंदाज़े से नहीं, रफ़्तार से बढ़ें",
                    body: "अपने इलाके में रोज़ बिकने वाले ब्लेंड्स से समझदारी से शुरू करें, फिर डिमांड बढ़ने पर हर्बल ग्रीन टी, सॅशे और बल्क प्रीमिक्स जोड़ते जाएं।",
                },
                {
                    title: "टिकट नंबर नहीं, सीधी पार्टनरशिप",
                    body: "Velzo से जुड़ने पर आप सीधे हमारी मुख्य टीम से बात करते हैं—साफ जवाब, ईमानदार समयसीमा और आपकी ग्रोथ पर पूरा फोकस।",
                },
            ],
        },
        stepsSection: {
            eyebrow: "आसान शुरुआत",
            heading: "पहले मैसेज से पहले डिस्पैच तक",
            steps: [
                {
                    step: "01",
                    title: "बातचीत शुरू करें",
                    text: "नीचे दिए फॉर्म या सीधे व्हाट्सएप के ज़रिए अपना शहर, बिज़नेस मॉडल और अनुमानित मात्रा बताएं।",
                },
                {
                    step: "02",
                    title: "कस्टमाइज़्ड रेट शीट पाएं",
                    text: "अपने बाज़ार के हिसाब से ताज़ा कैटलॉग, ग्रेड मैचिंग, MOQ टियर और सैंपल विकल्पों की जानकारी पाएं।",
                },
                {
                    step: "03",
                    title: "बेचें, परोसें और बढ़ाएं",
                    text: "पहला बैच मंगवाएं, रिपीट डिमांड खुद देखें और वॉल्यूम बढ़ने के साथ तेज़ री-स्टॉक का लाभ उठाएं।",
                },
            ],
        },
        formSection: {
            eyebrow: "डायरेक्ट बिज़नेस डेस्क",
            heading: "अच्छे शेल्फ और खुले रूट्स पहले कदम उठाने वालों को मिलते हैं.",
            body: "छह महीने इंतज़ार करने का मतलब है अपने इलाके की सुबह की चाय किसी और के हाथ सौंपना। अभी अपनी जानकारी भेजें—एक सीधी बातचीत आपकी कमाई का अगला बड़ा रास्ता खोल सकती है।",
            regLabel: "रजिस्टर्ड व्यवसाय",
            regValue: "Ultratrade Ventures · Velzo Brews & Blends",
            coverageLabel: "डिस्पैच और कवरेज",
            coverageValue: "भारत भर से पूछताछ",
            phoneLabel: "डायरेक्ट कॉल / व्हाट्सएप",
            deskLangs: "EN · मराठी · ಕನ್ನಡ · हिंदी",
            whatsappInstant: "तुरंत व्हाट्सएप पर जुड़ें",
            formTitle: "डीलरशिप और बिज़नेस रेट्स मांगें",
            formSub: "60 सेकंड से भी कम समय लगता है। सीधी टीम समीक्षा, कोई स्पैम नहीं।",
            labels: {
                partnerType: "मैं इस रूप में जुड़ना चाहता हूँ *",
                name: "पूरा नाम *",
                businessName: "दुकान / फर्म का नाम (वैकल्पिक)",
                phone: "फोन / व्हाट्सएप नंबर *",
                cityState: "शहर / ज़िला और राज्य *",
                monthlyVolume: "अनुमानित मासिक आवश्यकता",
                products: "पसंदीदा प्रोडक्ट्स",
                notes: "अपने बाज़ार या लक्ष्य के बारे में बताएं (वैकल्पिक)",
            },
            placeholders: {
                name: "जैसे: राजेश पाटिल",
                businessName: "जैसे: पाटिल डिस्ट्रीब्यूटर्स",
                phone: "10 अंकों का मोबाइल नंबर",
                cityState: "जैसे: पुणे, महाराष्ट्र",
                notes: "अभी कौन-से ब्रांड रखते हैं, रूट साइज़, ग्रेड पसंद या सैंपल की मांग...",
            },
            submitIdle: "बिज़नेस पूछताछ भेजें",
            submitLoading: "जानकारी भेज रहे हैं...",
            whatsappSecondary: "व्हाट्सएप पर भेजें",
            privacyNote: "आपकी जानकारी सीधे Velzo बिज़नेस डेस्क तक सुरक्षित पहुँचती है।",
        },
        partnerLabels: {
            "Retailer / Kirana Store": "रिटेलर / किराना दुकान",
            "Dealer / Distributor": "डीलर / डिस्ट्रीब्यूटर",
            "Cafe / Hotel / Caterer": "कैफे / होटल / केटरर",
            "New Entrepreneur": "नए उद्यमी",
        },
        volumeLabels: {
            "Exploring / Sample Kit": "जानकारी / सैंपल किट",
            "Starter Batch (Under ₹15,000)": "स्टार्टर बैच (₹15,000 से कम)",
            "Retail Regular (₹15,000 – ₹50,000)": "रिटेल नियमित (₹15,000 – ₹50,000)",
            "Dealer / Bulk (₹50,000 – ₹2,00,000)": "डीलर / बल्क (₹50,000 – ₹2,00,000)",
            "High-Volume / District (₹2,00,000+)": "हाई-वॉल्यूम / ज़िला (₹2,00,000+)",
        },
        productLabels: {
            "Estate & CTC Tea": "एस्टेट और CTC चाय",
            "Amruttulya Tea Powder": "अमृततुल्य चाय पत्ती",
            "Herbal Green Teas": "हर्बल ग्रीन टी",
            "Tea & Coffee Premixes": "चाय व कॉफी प्रीमिक्स",
            "Dip & Sachet Packs": "डिप और सैशे पैक्स",
            "Bulk / White-Label Enquiry": "बल्क / व्हाइट-लेबल पूछताछ",
        },
        validation: {
            nameRequired: "कृपया अपना पूरा नाम लिखें।",
            phoneInvalid: "कृपया सही 10 अंकों का फोन / व्हाट्सएप नंबर लिखें।",
            cityRequired: "कृपया अपना शहर/ज़िला और राज्य लिखें।",
            submitFallback:
                "अभी फॉर्म सबमिट नहीं हो सका। कृपया नीचे 'व्हाट्सएप पर भेजें' बटन दबाएं—हम तुरंत जवाब देंगे।",
        },
        success: {
            heading: "आपकी बिज़नेस पूछताछ दर्ज हो गई!",
            bodyBefore: "धन्यवाद, ",
            bodyMid: "। आपकी ",
            bodyAfter: " की जानकारी सुरक्षित दर्ज कर ली गई है। आपका रेफरेंस नंबर:",
            refNote:
                "सबसे तेज़ जवाब के लिए नीचे टैप करके यह जानकारी सीधे हमारे व्हाट्सएप डेस्क पर भेजें।",
            ctaWhatsapp: "व्हाट्सएप पर तुरंत जुड़ें",
            ctaAgain: "एक और पूछताछ भेजें",
        },
        faqSection: {
            eyebrow: "साफ जवाब",
            heading: "संपर्क करने से पहले मुख्य सवाल",
            items: [
                {
                    q: "क्या Velzo से जुड़ने के लिए बड़ी दुकान या बहुत बड़े निवेश की ज़रूरत है?",
                    a: "बिल्कुल नहीं। हम छोटे स्तर पर शुरू करने वाले रिटेलर्स और नए उद्यमियों से लेकर बड़े मासिक वॉल्यूम वाले डीलर्स तक सभी के साथ काम करते हैं। अपना लक्ष्य बताएं, हम सही स्टार्टर प्लान सुझाएंगे।",
                },
                {
                    q: "क्या बल्क ऑर्डर से पहले सैंपल टेस्ट कर सकते हैं?",
                    a: "हाँ। चाय में स्वाद और खुशबू ही असली बिक्री कराते हैं। आप अभी कौन-से ब्लेंड या ग्रेड बेच रहे हैं, यह फॉर्म या व्हाट्सएप पर बताएं—हमारी टीम सैंपल उपलब्धता और रेट्स साझा करेगी।",
                },
                {
                    q: "आप किन क्षेत्रों में सप्लाई करते हैं?",
                    a: "Ultratrade Ventures के ज़रिए कोल्हापुर, महाराष्ट्र से काम करते हुए हम महाराष्ट्र, कर्नाटक और ऑर्डर वॉल्यूम के अनुसार पूरे भारत से आने वाली व्यावसायिक पूछताछ में सप्लाई देते हैं।",
                },
                {
                    q: "खुली चाय बेचने के बजाय सीधे Velzo से जुड़ना क्यों बेहतर है?",
                    a: "खुली अनब्रांडेड चाय सिर्फ किलो पर कुछ रुपये कम करने तक सीमित रहती है। Velzo आपको लगातार एक जैसा स्वाद, प्रीमियम पैकेजिंग और सीधे कंपनी से जुड़ने का भरोसा देता है—ताकि ग्राहक आपका नाम याद रखें और बार-बार ऑर्डर करें।",
                },
            ],
        },
        whatsapp: {
            defaultIntro:
                "नमस्ते Velzo टीम! मुझे बिज़नेस / डीलरशिप / रिटेल पार्टनरशिप में रुचि है। कृपया कैटलॉग और पार्टनर रेट्स भेजें।",
            briefHeader: "नमस्ते Velzo बिज़नेस टीम!",
            refLabel: "रेफरेंस ID",
            partnerLabel: "पार्टनर प्रकार",
            nameLabel: "नाम",
            businessLabel: "व्यवसाय",
            phoneLabel: "फोन",
            locationLabel: "शहर / राज्य",
            volumeLabel: "मासिक आवश्यकता",
            productsLabel: "प्रोडक्ट्स",
            notesLabel: "नोट्स",
            closing: "कृपया कैटलॉग, सैंपल विकल्प और पार्टनर रेट शीट भेजें।",
        },
    },
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, delay: i * 0.08, ease: "easeOut" },
    }),
};

function LanguageToggle({ lang, onChange, compact = false }) {
    return (
        <div
            role="group"
            aria-label="Language switcher"
            className={`inline-flex items-center gap-1 rounded-full bg-[#0B241B] border border-[#D4AF37]/35 p-1 ${compact ? "shadow-sm" : "shadow-[0_6px_24px_rgba(0,0,0,0.3)]"
                }`}
        >
            <Globe className="w-3.5 h-3.5 text-[#D4AF37] ml-2 mr-0.5 shrink-0" />
            {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                    <button
                        key={opt.code}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChange(opt.code)}
                        className={`px-3 py-1 rounded-full text-xs transition cursor-pointer whitespace-nowrap ${active
                                ? "bg-[#D4AF37] text-[#071A13] font-bold"
                                : "text-[#FAF7F0]/80 hover:text-[#F3D688] font-medium"
                            }`}
                    >
                        {opt.label}
                    </button>
                );
            })}
        </div>
    );
}

export default function Business() {
    const [lang, setLang] = useState(() => {
        try {
            const saved = localStorage.getItem(LANG_STORAGE_KEY);
            return saved && COPY[saved] ? saved : "en";
        } catch {
            return "en";
        }
    });

    const [form, setForm] = useState({
        partnerType: "Dealer / Distributor",
        name: "",
        businessName: "",
        phone: "",
        cityState: "",
        monthlyVolume: VOLUME_IDS[2],
        products: ["Estate & CTC Tea", "Amruttulya Tea Powder"],
        notes: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [submittedRef, setSubmittedRef] = useState(null);
    const [openFaq, setOpenFaq] = useState(0);

    useEffect(() => {
        try {
            localStorage.setItem(LANG_STORAGE_KEY, lang);
        } catch {
            // Ignore storage errors in restricted browsing modes
        }
    }, [lang]);

    const t = COPY[lang];
    const isEn = lang === "en";
    const labelCaps = isEn ? "uppercase tracking-[0.16em]" : "tracking-wide";
    const eyebrowCaps = isEn ? "uppercase tracking-[0.22em]" : "tracking-wide";
    const btnCaps = isEn ? "uppercase tracking-[0.15em]" : "tracking-wide";

    const handleLanguageChange = (code) => {
        setLang(code);
        setErrorMsg("");
    };

    const openWhatsApp = (message) => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank", "noopener,noreferrer");
    };

    const buildBriefMessage = (refId) => {
        const w = t.whatsapp;
        const lines = [
            w.briefHeader,
            refId ? `${w.refLabel}: ${refId}` : null,
            `${w.partnerLabel}: ${t.partnerLabels[form.partnerType] || form.partnerType}`,
            form.name ? `${w.nameLabel}: ${form.name.trim()}` : null,
            form.businessName ? `${w.businessLabel}: ${form.businessName.trim()}` : null,
            form.phone ? `${w.phoneLabel}: ${form.phone.trim()}` : null,
            form.cityState ? `${w.locationLabel}: ${form.cityState.trim()}` : null,
            `${w.volumeLabel}: ${t.volumeLabels[form.monthlyVolume] || form.monthlyVolume}`,
            form.products.length
                ? `${w.productsLabel}: ${form.products.map((p) => t.productLabels[p] || p).join(", ")}`
                : null,
            form.notes ? `${w.notesLabel}: ${form.notes.trim()}` : null,
            w.closing,
        ].filter(Boolean);
        return lines.join("\n");
    };

    const handleSelectTrack = (trackId) => {
        setForm((prev) => ({ ...prev, partnerType: trackId }));
        setSubmittedRef(null);
        setErrorMsg("");
        document.getElementById("partner-form")?.scrollIntoView({ behavior: "smooth" });
    };

    const toggleProduct = (productId) => {
        setForm((prev) => {
            const exists = prev.products.includes(productId);
            return {
                ...prev,
                products: exists
                    ? prev.products.filter((item) => item !== productId)
                    : [...prev.products, productId],
            };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting) return;

        const cleanPhone = form.phone.replace(/\D/g, "");
        if (!form.name.trim()) {
            setErrorMsg(t.validation.nameRequired);
            return;
        }
        if (cleanPhone.length < 10) {
            setErrorMsg(t.validation.phoneInvalid);
            return;
        }
        if (!form.cityState.trim()) {
            setErrorMsg(t.validation.cityRequired);
            return;
        }

        setErrorMsg("");
        setSubmitting(true);

        try {
            const res = await submitBusinessEnquiry({
                partnerType: form.partnerType,
                name: form.name.trim(),
                businessName: form.businessName.trim(),
                phone: form.phone.trim(),
                cityState: form.cityState.trim(),
                monthlyVolume: form.monthlyVolume,
                products: form.products.join(", "),
                notes: form.notes.trim(),
            });
            setSubmittedRef(res?.enquiryId || "RECEIVED");
        } catch (err) {
            console.error("Business enquiry error:", err);
            setErrorMsg(err?.message || t.validation.submitFallback);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main
            lang={lang}
            className="min-h-screen bg-[#071A13] text-[#FAF7F0] overflow-x-hidden"
        >
            {/* HERO SECTION */}
            <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-24 px-5 sm:px-8 border-b border-[#D4AF37]/15">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(27,142,0,0.14),_transparent_50%)]"
                />

                <div className="relative max-w-6xl mx-auto text-center">
                    {/* LANGUAGE TOGGLE */}
                    <div className="flex justify-center mb-6">
                        <LanguageToggle lang={lang} onChange={handleLanguageChange} />
                    </div>

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B241B] border border-[#D4AF37]/40 text-[#F3D688] text-[11px] font-semibold mb-6 ${isEn ? "tracking-[0.2em] uppercase" : "tracking-wide"
                            }`}
                    >
                        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{t.hero.badge}</span>
                    </motion.div>

                    <motion.h1
                        key={`h1-${lang}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className={`font-serif font-normal tracking-tight max-w-6xl mx-auto ${isEn
                                ? "text-4xl sm:text-5xl lg:text-6xl leading-[1.12]"
                                : "text-3xl sm:text-4xl lg:text-5xl leading-[1.3]"
                            }`}
                    >
                        {t.hero.titleLine1}{" "}
                        <span className="bg-gradient-to-r from-[#D4AF37] via-[#F3D688] to-[#D4AF37] bg-clip-text text-transparent">
                            {t.hero.titleHighlight}
                        </span>
                    </motion.h1>

                    <motion.p
                        initial="hidden"
                        animate="visible"
                        custom={2}
                        variants={fadeUp}
                        className="mt-6 text-base sm:text-lg text-[#FAF7F0]/80 max-w-4xl mx-auto leading-relaxed"
                    >
                        {t.hero.subtitleBefore}
                        <span className="text-[#F3D688] font-medium">{t.hero.brandName}</span>
                        {t.hero.subtitleAfter}
                    </motion.p>

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        custom={3}
                        variants={fadeUp}
                        className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <button
                            type="button"
                            onClick={() =>
                                document
                                    .getElementById("partner-form")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] font-bold text-xs shadow-[0_10px_35px_rgba(212,175,55,0.28)] hover:opacity-95 transition cursor-pointer ${btnCaps}`}
                        >
                            {t.hero.ctaPrimary}
                            <ArrowRight className="w-4 h-4" />
                        </button>

                        <button
                            type="button"
                            onClick={() => openWhatsApp(t.whatsapp.defaultIntro)}
                            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#1B8E00] border border-[#D4AF37]/60 text-white font-bold text-xs hover:bg-[#167600] transition cursor-pointer ${btnCaps}`}
                        >
                            <MessageCircle className="w-4 h-4" />
                            {t.hero.ctaWhatsapp}
                        </button>
                    </motion.div>

                    {/* TRUST ANCHOR STRIP */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        custom={4}
                        variants={fadeUp}
                        className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto"
                    >
                        {t.hero.trust.map((item, idx) => {
                            const Icon = TRUST_ICONS[idx];
                            return (
                                <div
                                    key={item.title}
                                    className="p-4 sm:p-5 rounded-2xl bg-[#0B241B]/80 border border-[#D4AF37]/20 text-left"
                                >
                                    <Icon className="w-5 h-5 text-[#D4AF37] mb-2.5" />
                                    <p className="font-serif text-sm sm:text-base text-[#F3D688]">
                                        {item.title}
                                    </p>
                                    <p className="text-xs text-[#FAF7F0]/65 mt-1 leading-snug">
                                        {item.sub}
                                    </p>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* PARTNERSHIP TRACKS */}
            <section className="py-20 px-5 sm:px-8 max-w-6xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className={`text-[11px] font-semibold text-[#D4AF37] mb-3 ${eyebrowCaps}`}>
                        {t.tracksSection.eyebrow}
                    </p>
                    {/* <h2 className="font-serif text-3xl sm:text-4xl text-[#F3D688] leading-snug">
            {t.tracksSection.heading}
          </h2> */}
                    <p className="mt-3 text-sm sm:text-base text-[#FAF7F0]/75">
                        {t.tracksSection.sub}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {PARTNER_IDS.map((trackId, idx) => {
                        const Icon = PARTNER_ICONS[trackId];
                        const track = t.tracksSection.items[trackId];
                        const isSelected = form.partnerType === trackId;

                        return (
                            <motion.article
                                key={trackId}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                custom={idx}
                                variants={fadeUp}
                                className={`group flex flex-col p-7 rounded-2xl bg-[#0B241B] border transition-colors duration-300 ${isSelected
                                        ? "border-[#D4AF37] shadow-[0_0_40px_rgba(212,175,55,0.14)]"
                                        : "border-[#D4AF37]/20 hover:border-[#D4AF37]/60"
                                    }`}
                            >
                                <div className="flex items-start justify-between gap-4 mb-5">
                                    <div className="w-12 h-12 rounded-xl bg-[#071A13] border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                                        <Icon className="w-6 h-6 text-[#F3D688]" />
                                    </div>
                                    <span
                                        className={`px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[10px] font-bold text-[#F3D688] ${isEn ? "tracking-[0.16em] uppercase" : "tracking-wide"
                                            }`}
                                    >
                                        {track.badge}
                                    </span>
                                </div>

                                <h3 className="font-serif text-2xl text-[#F3D688]">
                                    {track.title}
                                </h3>
                                <p className="mt-3 text-sm text-[#FAF7F0]/75 leading-relaxed">
                                    {track.pitch}
                                </p>

                                <ul className="mt-5 space-y-2.5 flex-1">
                                    {track.perks.map((perk) => (
                                        <li
                                            key={perk}
                                            className="flex items-start gap-2.5 text-sm text-[#FAF7F0]/85"
                                        >
                                            <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                                            <span>{perk}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    type="button"
                                    onClick={() => handleSelectTrack(trackId)}
                                    className={`mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#071A13] border border-[#D4AF37]/45 text-[#F3D688] text-xs font-bold group-hover:bg-[#D4AF37] group-hover:text-[#071A13] transition-colors cursor-pointer ${btnCaps}`}
                                >
                                    {track.cta}
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </motion.article>
                        );
                    })}
                </div>
            </section>

            {/* MOTIVATIONAL MANIFESTO */}
            <section className="py-20 px-5 sm:px-8 bg-[#0B241B]/70 border-y border-[#D4AF37]/15">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <p className={`text-[11px] font-semibold text-[#D4AF37] mb-4 ${eyebrowCaps}`}>
                            {t.manifesto.eyebrow}
                        </p>
                        {/* <blockquote
              className={`font-serif text-[#F3D688] ${
                isEn
                  ? "text-2xl sm:text-4xl leading-snug"
                  : "text-xl sm:text-3xl leading-[1.45]"
              }`}
            >
              {t.manifesto.quote}
            </blockquote> */}
                        <p className="mt-5 text-sm sm:text-base text-[#FAF7F0]/75 leading-relaxed">
                            {t.manifesto.bodyBefore}
                            <strong className="text-[#FAF7F0]">{t.manifesto.bodyStrong}</strong>
                            {t.manifesto.bodyAfter}
                        </p>
                    </div>

                    <div className="mt-12 grid md:grid-cols-3 gap-6">
                        {t.manifesto.pillars.map((item, idx) => {
                            const Icon = PILLAR_ICONS[idx];
                            return (
                                <div
                                    key={item.title}
                                    className="p-6 rounded-2xl bg-[#071A13] border border-[#D4AF37]/20"
                                >
                                    <Icon className="w-6 h-6 text-[#D4AF37] mb-4" />
                                    <h3 className="font-serif text-xl text-[#F3D688] mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-[#FAF7F0]/75 leading-relaxed">
                                        {item.body}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 3-STEP LAUNCH FLOW */}
            <section className="py-20 px-5 sm:px-8 max-w-6xl mx-auto">
                <div className="text-center max-w-xl mx-auto mb-12">
                    <p className={`text-[11px] font-semibold text-[#D4AF37] mb-3 ${eyebrowCaps}`}>
                        {t.stepsSection.eyebrow}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#F3D688] leading-snug">
                        {t.stepsSection.heading}
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {t.stepsSection.steps.map((item) => (
                        <div
                            key={item.step}
                            className="relative p-7 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/20"
                        >
                            <span className="font-serif text-4xl text-[#D4AF37]/35 leading-none block mb-4">
                                {item.step}
                            </span>
                            <h3 className="font-serif text-xl text-[#F3D688] mb-2">
                                {item.title}
                            </h3>
                            <p className="text-sm text-[#FAF7F0]/75 leading-relaxed">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* HIGH-CONVERTING PARTNER ENQUIRY FORM */}
            <section
                id="partner-form"
                className="scroll-mt-24 py-20 px-5 sm:px-8 border-t border-[#D4AF37]/15 bg-[radial-gradient(ellipse_at_bottom,_rgba(212,175,55,0.10),_transparent_60%)]"
            >
                <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 items-start">
                    {/* LEFT CONVICTION COLUMN */}
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <p className={`text-[11px] font-semibold text-[#D4AF37] mb-3 ${eyebrowCaps}`}>
                                {t.formSection.eyebrow}
                            </p>

                            <div className="relative mt-4 flex justify-center lg:justify-start">
                                {/* Soft warm gold glow behind the cup */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 m-auto h-56 w-56 rounded-full bg-[#D4AF37]/15 blur-3xl"
                                />
                                <img
                                    src="https://pub-55fabb18e49c478184f58021f0a54bf4.r2.dev/products/Man-in-tea-cup.png"
                                    alt="Velzo Business Partner enjoying a cup of tea"
                                    loading="lazy"
                                    className="relative w-full max-w-[340px] sm:max-w-[380px] h-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.55)] select-none"
                                />
                            </div>
                        </div>


                        <div className="p-6 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/25 space-y-4">
                            <div className="flex items-start gap-3">
                                <Building2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                                <div>
                                    <p className={`text-xs text-[#FAF7F0]/55 ${isEn ? "uppercase tracking-widest" : ""}`}>
                                        {t.formSection.regLabel}
                                    </p>
                                    <p className="font-serif text-base text-[#F3D688]">
                                        {t.formSection.regValue}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                                <div>
                                    <p className={`text-xs text-[#FAF7F0]/55 ${isEn ? "uppercase tracking-widest" : ""}`}>
                                        {t.formSection.coverageLabel}
                                    </p>
                                    <p className="text-sm text-[#FAF7F0]/85">
                                        {t.formSection.coverageValue}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                                <div>
                                    <p className={`text-xs text-[#FAF7F0]/55 ${isEn ? "uppercase tracking-widest" : ""}`}>
                                        {t.formSection.phoneLabel}
                                    </p>
                                    <a
                                        href={`tel:+${WHATSAPP_NUMBER}`}
                                        className="text-sm text-[#F3D688] hover:underline font-medium"
                                    >
                                        {DISPLAY_PHONE}
                                    </a>
                                    <p className="text-[11px] text-[#FAF7F0]/60 mt-0.5">
                                        {t.formSection.deskLangs}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => openWhatsApp(buildBriefMessage(submittedRef))}
                                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#1B8E00] border border-[#D4AF37]/60 text-white text-xs font-bold hover:bg-[#167600] transition cursor-pointer ${btnCaps}`}
                            >
                                <MessageCircle className="w-4 h-4" />
                                {t.formSection.whatsappInstant}
                            </button>
                        </div>
                    </div>

                    {/* RIGHT FORM COLUMN */}
                    <div className="lg:col-span-3 p-6 sm:p-8 rounded-3xl bg-[#0B241B] border border-[#D4AF37]/30 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
                        <AnimatePresence mode="wait">
                            {submittedRef ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="text-center py-10 px-4"
                                >
                                    <CheckCircle2 className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
                                    <h3 className="font-serif text-3xl text-[#F3D688]">
                                        {t.success.heading}
                                    </h3>
                                    <p className="mt-3 text-sm text-[#FAF7F0]/80 max-w-md mx-auto leading-relaxed">
                                        {t.success.bodyBefore}
                                        <span className="text-[#F3D688] font-medium">{form.name}</span>
                                        {t.success.bodyMid}
                                        <span className="text-[#F3D688]">
                                            {t.partnerLabels[form.partnerType] || form.partnerType}
                                        </span>
                                        {t.success.bodyAfter}
                                    </p>

                                    <div className="inline-block mt-5 px-5 py-2.5 rounded-xl bg-[#071A13] border border-[#D4AF37]/50 font-mono text-lg text-[#F3D688]">
                                        {submittedRef}
                                    </div>

                                    <p className="mt-5 text-xs text-[#FAF7F0]/65">
                                        {t.success.refNote}
                                    </p>

                                    <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                                        <button
                                            type="button"
                                            onClick={() => openWhatsApp(buildBriefMessage(submittedRef))}
                                            className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1B8E00] border border-[#D4AF37]/60 text-white text-xs font-bold hover:bg-[#167600] transition cursor-pointer ${btnCaps}`}
                                        >
                                            <MessageCircle className="w-4 h-4" />
                                            {t.success.ctaWhatsapp}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setSubmittedRef(null)}
                                            className={`inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#071A13] border border-[#D4AF37]/35 text-[#F3D688] text-xs font-bold hover:border-[#D4AF37] transition cursor-pointer ${btnCaps}`}
                                        >
                                            {t.success.ctaAgain}
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-5"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                                        <div>
                                            <h3 className="font-serif text-2xl text-[#F3D688]">
                                                {t.formSection.formTitle}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-[#FAF7F0]/65 mt-1">
                                                {t.formSection.formSub}
                                            </p>
                                        </div>
                                        <LanguageToggle
                                            lang={lang}
                                            onChange={handleLanguageChange}
                                            compact
                                        />
                                    </div>

                                    {/* Partner Type Pills */}
                                    <div>
                                        <label className={`block text-[11px] font-semibold text-[#D4AF37] mb-2 ${labelCaps}`}>
                                            {t.formSection.labels.partnerType}
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {PARTNER_IDS.map((roleId) => {
                                                const active = form.partnerType === roleId;
                                                return (
                                                    <button
                                                        key={roleId}
                                                        type="button"
                                                        onClick={() =>
                                                            setForm((prev) => ({ ...prev, partnerType: roleId }))
                                                        }
                                                        className={`px-3.5 py-2 rounded-full text-xs font-medium border transition cursor-pointer ${active
                                                                ? "bg-[#D4AF37] text-[#071A13] border-[#D4AF37] font-bold"
                                                                : "bg-[#071A13] text-[#FAF7F0]/80 border-[#D4AF37]/25 hover:border-[#D4AF37]/60"
                                                            }`}
                                                    >
                                                        {t.partnerLabels[roleId]}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Name & Business */}
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className={`block text-[11px] font-semibold text-[#FAF7F0]/70 mb-1.5 ${labelCaps}`}>
                                                {t.formSection.labels.name}
                                            </label>
                                            <input
                                                required
                                                type="text"
                                                placeholder={t.formSection.placeholders.name}
                                                value={form.name}
                                                onChange={(e) =>
                                                    setForm({ ...form, name: e.target.value })
                                                }
                                                className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                            />
                                        </div>
                                        <div>
                                            <label className={`block text-[11px] font-semibold text-[#FAF7F0]/70 mb-1.5 ${labelCaps}`}>
                                                {t.formSection.labels.businessName}
                                            </label>
                                            <input
                                                type="text"
                                                placeholder={t.formSection.placeholders.businessName}
                                                value={form.businessName}
                                                onChange={(e) =>
                                                    setForm({ ...form, businessName: e.target.value })
                                                }
                                                className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                            />
                                        </div>
                                    </div>

                                    {/* Phone & Location */}
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className={`block text-[11px] font-semibold text-[#FAF7F0]/70 mb-1.5 ${labelCaps}`}>
                                                {t.formSection.labels.phone}
                                            </label>
                                            <input
                                                required
                                                type="tel"
                                                placeholder={t.formSection.placeholders.phone}
                                                value={form.phone}
                                                onChange={(e) =>
                                                    setForm({ ...form, phone: e.target.value })
                                                }
                                                className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                            />
                                        </div>
                                        <div>
                                            <label className={`block text-[11px] font-semibold text-[#FAF7F0]/70 mb-1.5 ${labelCaps}`}>
                                                {t.formSection.labels.cityState}
                                            </label>
                                            <input
                                                required
                                                type="text"
                                                placeholder={t.formSection.placeholders.cityState}
                                                value={form.cityState}
                                                onChange={(e) =>
                                                    setForm({ ...form, cityState: e.target.value })
                                                }
                                                className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                            />
                                        </div>
                                    </div>

                                    {/* Monthly Volume */}
                                    <div>
                                        <label className={`block text-[11px] font-semibold text-[#FAF7F0]/70 mb-1.5 ${labelCaps}`}>
                                            {t.formSection.labels.monthlyVolume}
                                        </label>
                                        <select
                                            value={form.monthlyVolume}
                                            onChange={(e) =>
                                                setForm({ ...form, monthlyVolume: e.target.value })
                                            }
                                            className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D4AF37]"
                                        >
                                            {VOLUME_IDS.map((volId) => (
                                                <option
                                                    key={volId}
                                                    value={volId}
                                                    className="bg-[#071A13] text-[#FAF7F0]"
                                                >
                                                    {t.volumeLabels[volId]}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Products of Interest */}
                                    <div>
                                        <label className={`block text-[11px] font-semibold text-[#FAF7F0]/70 mb-2 ${labelCaps}`}>
                                            {t.formSection.labels.products}
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {PRODUCT_IDS.map((prodId) => {
                                                const checked = form.products.includes(prodId);
                                                return (
                                                    <button
                                                        key={prodId}
                                                        type="button"
                                                        aria-pressed={checked}
                                                        onClick={() => toggleProduct(prodId)}
                                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition cursor-pointer ${checked
                                                                ? "bg-[#D4AF37]/15 border-[#D4AF37] text-[#F3D688]"
                                                                : "bg-[#071A13] border-[#D4AF37]/20 text-[#FAF7F0]/70 hover:border-[#D4AF37]/50"
                                                            }`}
                                                    >
                                                        {checked && (
                                                            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                                                        )}
                                                        {t.productLabels[prodId]}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Notes */}
                                    <div>
                                        <label className={`block text-[11px] font-semibold text-[#FAF7F0]/70 mb-1.5 ${labelCaps}`}>
                                            {t.formSection.labels.notes}
                                        </label>
                                        <textarea
                                            rows={3}
                                            placeholder={t.formSection.placeholders.notes}
                                            value={form.notes}
                                            onChange={(e) =>
                                                setForm({ ...form, notes: e.target.value })
                                            }
                                            className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                        />
                                    </div>

                                    {errorMsg && (
                                        <p className="text-xs text-red-300 bg-red-950/50 border border-red-400/30 rounded-xl px-4 py-3">
                                            {errorMsg}
                                        </p>
                                    )}

                                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className={`flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] font-bold text-xs hover:opacity-95 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${btnCaps}`}
                                        >
                                            <Send className="w-4 h-4" />
                                            {submitting
                                                ? t.formSection.submitLoading
                                                : t.formSection.submitIdle}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => openWhatsApp(buildBriefMessage(null))}
                                            className={`inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#071A13] border border-[#1B8E00] text-[#FAF7F0] text-xs font-bold hover:bg-[#1B8E00] transition cursor-pointer ${btnCaps}`}
                                        >
                                            <MessageCircle className="w-4 h-4" />
                                            {t.formSection.whatsappSecondary}
                                        </button>
                                    </div>

                                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#FAF7F0]/55 pt-1">
                                        <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                                        {t.formSection.privacyNote}
                                    </p>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* FAQ SECTION */}
            <section className="py-20 px-5 sm:px-8 max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <p className={`text-[11px] font-semibold text-[#D4AF37] mb-3 ${eyebrowCaps}`}>
                        {t.faqSection.eyebrow}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#F3D688] leading-snug">
                        {t.faqSection.heading}
                    </h2>
                </div>

                <div className="space-y-3">
                    {t.faqSection.items.map((faq, idx) => {
                        const isOpen = openFaq === idx;
                        return (
                            <div
                                key={faq.q}
                                className="rounded-2xl bg-[#0B241B] border border-[#D4AF37]/20 overflow-hidden"
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                                    aria-expanded={isOpen}
                                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                                >
                                    <span className="font-serif text-base sm:text-lg text-[#F3D688] leading-snug">
                                        {faq.q}
                                    </span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-6 pb-5 text-sm text-[#FAF7F0]/75 leading-relaxed">
                                                {faq.a}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}
