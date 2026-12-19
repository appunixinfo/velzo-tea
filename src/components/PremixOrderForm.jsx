import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    CheckCircle2,
    Filter,
    Globe,
    Loader2,
    LogOut,
    MapPin,
    MessageCircle,
    Minus,
    Package,
    Phone,
    Plus,
    RotateCcw,
    Search,
    Send,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
    Store,
    Trash2,
    User,
    UserPlus,
} from "lucide-react";
import {
    lookupPremixCustomer,
    registerPremixCustomer,
    submitPremixOrder,
} from "../services/api";

const LANG_STORAGE_KEY = "velzo_business_lang";
const LAST_MOBILE_KEY = "velzo_premix_last_mobile";

const LANG_OPTIONS = [
    { code: "en", label: "English" },
    { code: "mr", label: "मराठी" },
    { code: "hi", label: "हिंदी" },
];

const WHATSAPP_NUMBER = (
    import.meta.env.VITE_WHATSAPP_NUMBER || "918951782307"
).replace(/\D/g, "");

const PREMIX_VARIANTS = [
    { id: "jaggery_velachi", sweetener: "Jaggery", flavour: "Velachi" },
    { id: "jaggery_ginger", sweetener: "Jaggery", flavour: "Ginger" },
    { id: "jaggery_masala", sweetener: "Jaggery", flavour: "Masala" },
    { id: "jaggery_lemongrass", sweetener: "Jaggery", flavour: "Lemongrass" },
    { id: "jaggery_basundi", sweetener: "Jaggery", flavour: "Basundi" },
    { id: "sugar_basundi", sweetener: "Sugar", flavour: "Basundi" },
    { id: "sugar_velachi", sweetener: "Sugar", flavour: "Velachi" },
];

const SWEETENER_OPTIONS = ["All", "Jaggery", "Sugar"];
const FLAVOUR_OPTIONS = [
    "All",
    "Velachi",
    "Ginger",
    "Masala",
    "Lemongrass",
    "Basundi",
];
const WEIGHT_OPTIONS = ["150gm", "250gm", "1kg"];
const WEIGHT_FILTER_OPTIONS = ["All", ...WEIGHT_OPTIONS];

const WEIGHT_GRAMS = {
    "150gm": 150,
    "250gm": 250,
    "1kg": 1000,
};

const COPY = {
    en: {
        eyebrow: "B2B Premix Desk · Velzo",
        heading: "Order Tea Premixes at Your Custom Rates",
        sub: "Register once with your business details to unlock personalized pricing across Jaggery and Sugar premixes in 150gm, 250gm, and 1kg packs.",
        tabs: {
            lookup: "Already Registered",
            register: "New Registration",
        },
        lookup: {
            title: "Unlock Your Business Rates",
            sub: "Enter your registered 10-digit mobile number or exact business name.",
            label: "Mobile Number or Business Name *",
            placeholder: "e.g. 9844854591 or Cafe Brown",
            btnIdle: "View My Rates",
            btnLoading: "Checking Account...",
            switchHint: "First time ordering premixes?",
            switchLink: "Register your business",
        },
        register: {
            title: "Register Your Business First",
            sub: "Takes 20 seconds. Once registered, our desk assigns your custom rates by business name and mobile number.",
            nameLabel: "Full Name *",
            namePlaceholder: "e.g. Rajesh Patil",
            businessLabel: "Business / Cafe / Shop Name *",
            businessPlaceholder: "e.g. Cafe Brown",
            mobileLabel: "Mobile / WhatsApp Number *",
            mobilePlaceholder: "10-digit mobile number",
            addressLabel: "Delivery Address (Optional for now)",
            addressPlaceholder: "Shop address, city & pincode",
            btnIdle: "Register & Open Order Form",
            btnLoading: "Registering...",
            switchHint: "Already registered with Velzo?",
            switchLink: "Check your rates",
        },
        customerBar: {
            welcome: "Signed in as",
            ratesReady: "Custom rates active",
            ratesPending: "Rates pending — you can submit a quote order",
            switchBtn: "Switch Account",
        },
        filters: {
            title: "Filter Premixes",
            baseLabel: "Base",
            flavourLabel: "Flavour",
            weightLabel: "Pack Size",
            all: "All",
            reset: "Reset Filters",
            emptyTitle: "No premixes match this combination",
            emptySub:
                "Note: Sugar premixes are available in Basundi and Velachi. Reset filters to view all 7 blends.",
        },
        sweeteners: {
            Jaggery: "Jaggery",
            Sugar: "Sugar",
        },
        flavours: {
            Velachi: "Velachi",
            Ginger: "Ginger",
            Masala: "Masala",
            Lemongrass: "Lemongrass",
            Basundi: "Basundi",
        },
        card: {
            perPack: "/ pack",
            ratePending: "Rate on confirmation",
            add: "Add",
        },
        summary: {
            title: "Your Premix Order",
            empty: "Use + on any flavour & weight pack to build your order.",
            itemsLabel: "Packs",
            weightLabel: "Net Weight",
            totalLabel: "Estimated Total",
            quoteNote:
                "One or more selected packs are awaiting custom rates. Submit now to receive final pricing on WhatsApp/call.",
            deliveryTitle: "Delivery Details",
            nameLabel: "Contact Name *",
            mobileLabel: "Mobile Number *",
            addressLabel: "Full Delivery Address & Pincode *",
            addressPlaceholder: "Shop / building, street, area, city, pincode",
            notesLabel: "Order Notes (Optional)",
            notesPlaceholder: "Preferred dispatch date, transport, or billing note",
            submitOrder: "Place Premix Order",
            submitQuote: "Request Quote & Submit Order",
            submitting: "Placing Order...",
            whatsappBtn: "Send Order on WhatsApp",
            securityNote:
                "Final rates and dispatch timelines are verified by the Velzo desk using your registered account.",
        },
        validation: {
            lookupEmpty: "Please enter your mobile number or business name.",
            nameRequired: "Please enter your full name.",
            businessRequired: "Please enter your business name.",
            mobileInvalid: "Please enter a valid 10-digit mobile number.",
            addressRequired: "Please enter your full delivery address & pincode.",
            cartEmpty: "Please add at least one premix pack before placing the order.",
            genericError: "Something went wrong. Please try again or use WhatsApp.",
        },
        success: {
            orderTitle: "Premix Order Placed",
            quoteTitle: "Quote Request Logged",
            orderSub:
                "Your order has been recorded under your business account. Reference ID:",
            quoteSub:
                "Your request is saved. Our desk will confirm your custom rates shortly. Reference ID:",
            totalLabel: "Total Amount",
            pendingValue: "Rate Confirmation Pending",
            weightLabel: "Total Net Weight",
            addressLabel: "Delivery Address",
            whatsappBtn: "Send Brief on WhatsApp",
            newOrderBtn: "Place Another Order",
        },
        whatsapp: {
            header: "Hello Velzo Premix Team!",
            ref: "Ref ID",
            business: "Business",
            name: "Name",
            mobile: "Mobile",
            address: "Address",
            items: "Order Items",
            totalWeight: "Total Weight",
            total: "Total",
            pending: "Rate confirmation pending",
            notes: "Notes",
            closing: "Please confirm rates and dispatch timeline.",
            pendingRatePing:
                "I have just registered for Premix ordering. Please assign my custom business rates.",
        },
    },

    mr: {
        eyebrow: "B2B प्रीमिक्स डेस्क · Velzo",
        heading: "तुमच्या खास व्यावसायिक दरांत चहा प्रीमिक्स ऑर्डर करा",
        sub: "गूळ आणि साखर प्रीमिक्स (150gm, 250gm, 1kg) मधील तुमचे वैयक्तिक दर पाहण्यासाठी एकदा नोंदणी करा.",
        tabs: {
            lookup: "आधी नोंदणी झाली आहे",
            register: "नवीन नोंदणी",
        },
        lookup: {
            title: "तुमचे खास दर पाहा",
            sub: "तुमचा नोंदणीकृत १० अंकी मोबाईल नंबर किंवा व्यवसायाचे नाव टाका.",
            label: "मोबाईल नंबर किंवा व्यवसायाचे नाव *",
            placeholder: "उदा. 9844854591 किंवा Cafe Brown",
            btnIdle: "माझे दर पाहा",
            btnLoading: "तपासत आहोत...",
            switchHint: "पहिल्यांदाच प्रीमिक्स ऑर्डर करत आहात?",
            switchLink: "तुमच्या व्यवसायाची नोंदणी करा",
        },
        register: {
            title: "आधी तुमच्या व्यवसायाची नोंदणी करा",
            sub: "फक्त २० सेकंद लागतात. नोंदणीनंतर आमची टीम तुमच्या व्यवसाय व मोबाईल नंबरनुसार खास दर सेट करते.",
            nameLabel: "पूर्ण नाव *",
            namePlaceholder: "उदा. राजेश पाटील",
            businessLabel: "व्यवसाय / कॅफे / दुकानाचे नाव *",
            businessPlaceholder: "उदा. Cafe Brown",
            mobileLabel: "मोबाईल / व्हॉट्सॲप नंबर *",
            mobilePlaceholder: "१० अंकी मोबाईल नंबर",
            addressLabel: "डिलिव्हरी पत्ता (ऐच्छिक)",
            addressPlaceholder: "दुकानाचा पत्ता, शहर व पिनकोड",
            btnIdle: "नोंदणी करा व ऑर्डर फॉर्म उघडा",
            btnLoading: "नोंदणी होत आहे...",
            switchHint: "आधीच नोंदणी झाली आहे का?",
            switchLink: "तुमचे दर तपासा",
        },
        customerBar: {
            welcome: "नोंदणीकृत खाते",
            ratesReady: "तुमचे खास दर लागू आहेत",
            ratesPending: "दर प्रलंबित आहेत — तुम्ही कोटेशन ऑर्डर पाठवू शकता",
            switchBtn: "खाते बदला",
        },
        filters: {
            title: "प्रीमिक्स फिल्टर करा",
            baseLabel: "प्रकार",
            flavourLabel: "फ्लेवर",
            weightLabel: "वजन",
            all: "सर्व",
            reset: "फिल्टर रिसेट करा",
            emptyTitle: "या फिल्टरनुसार कोणतेही प्रीमिक्स नाही",
            emptySub:
                "टीप: साखर प्रीमिक्स फक्त बासुंदी आणि वेलची मध्ये उपलब्ध आहे. सर्व ७ प्रकार पाहण्यासाठी फिल्टर रिसेट करा.",
        },
        sweeteners: {
            Jaggery: "गूळ (Jaggery)",
            Sugar: "साखर (Sugar)",
        },
        flavours: {
            Velachi: "वेलची",
            Ginger: "आले (जिंजर)",
            Masala: "मसाला",
            Lemongrass: "लेमनग्रास (गवती चहा)",
            Basundi: "बासुंदी",
        },
        card: {
            perPack: "/ पॅक",
            ratePending: "दर निश्चित होणे बाकी",
            add: "ऑर्डर करा",
        },
        summary: {
            title: "तुमची प्रीमिक्स ऑर्डर",
            empty: "ऑर्डर तयार करण्यासाठी कोणत्याही फ्लेवर व वजनापुढील + बटण दाबा.",
            itemsLabel: "एकूण पॅक्स",
            weightLabel: "एकूण वजन",
            totalLabel: "अंदाजित एकूण रक्कम",
            quoteNote:
                "निवडलेल्या काही पॅक्सचे खास दर सेट होणे बाकी आहे. ऑर्डर पाठवा—आमची टीम व्हॉट्सॲप/कॉलवर अंतिम दर कळवेल.",
            deliveryTitle: "डिलिव्हरी तपशील",
            nameLabel: "संपर्क नाव *",
            mobileLabel: "मोबाईल नंबर *",
            addressLabel: "पूर्ण डिलिव्हरी पत्ता व पिनकोड *",
            addressPlaceholder: "दुकान, रस्ता, परिसर, शहर, पिनकोड",
            notesLabel: "ऑर्डर टीप (ऐच्छिक)",
            notesPlaceholder: "डिस्पॅच तारीख, ट्रान्सपोर्ट किंवा बिलिंग टीप",
            submitOrder: "प्रीमिक्स ऑर्डर नोंदवा",
            submitQuote: "कोटेशन व ऑर्डर पाठवा",
            submitting: "ऑर्डर नोंदवत आहोत...",
            whatsappBtn: "व्हॉट्सॲपवर ऑर्डर पाठवा",
            securityNote:
                "तुमच्या नोंदणीकृत खात्यानुसार अंतिम दर आणि डिस्पॅच वेळ Velzo डेस्कद्वारे कन्फर्म केली जाते.",
        },
        validation: {
            lookupEmpty: "कृपया मोबाईल नंबर किंवा व्यवसायाचे नाव टाका.",
            nameRequired: "कृपया तुमचे पूर्ण नाव टाका.",
            businessRequired: "कृपया तुमच्या व्यवसायाचे नाव टाका.",
            mobileInvalid: "कृपया वैध १० अंकी मोबाईल नंबर टाका.",
            addressRequired: "कृपया पूर्ण डिलिव्हरी पत्ता व पिनकोड टाका.",
            cartEmpty: "कृपया किमान एक प्रीमिक्स पॅक निवडा.",
            genericError: "काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा किंवा व्हॉट्सॲप वापरा.",
        },
        success: {
            orderTitle: "प्रीमिक्स ऑर्डर नोंदवली गेली!",
            quoteTitle: "कोटेशन विनंती नोंदवली गेली!",
            orderSub: "तुमची ऑर्डर तुमच्या व्यवसाय खात्याखाली जतन झाली आहे. रेफरन्स ID:",
            quoteSub:
                "तुमची विनंती जतन झाली आहे. आमची टीम लवकरच खास दर कळवेल. रेफरन्स ID:",
            totalLabel: "एकूण रक्कम",
            pendingValue: "दर कन्फर्मेशन बाकी",
            weightLabel: "एकूण वजन",
            addressLabel: "डिलिव्हरी पत्ता",
            whatsappBtn: "व्हॉट्सॲपवर तपशील पाठवा",
            newOrderBtn: "दुसरी ऑर्डर करा",
        },
        whatsapp: {
            header: "नमस्कार Velzo प्रीमिक्स टीम!",
            ref: "रेफरन्स ID",
            business: "व्यवसाय",
            name: "नाव",
            mobile: "मोबाईल",
            address: "पत्ता",
            items: "ऑर्डर आयटम्स",
            totalWeight: "एकूण वजन",
            total: "एकूण रक्कम",
            pending: "दर कन्फर्मेशन बाकी",
            notes: "टीप",
            closing: "कृपया दर आणि डिस्पॅच वेळ कन्फर्म करा.",
            pendingRatePing:
                "मी नुकतीच प्रीमिक्स ऑर्डरिंगसाठी नोंदणी केली आहे. कृपया माझे खास व्यावसायिक दर सेट करा.",
        },
    },

    hi: {
        eyebrow: "B2B प्रीमिक्स डेस्क · Velzo",
        heading: "अपने कस्टम बिज़नेस रेट्स पर चाय प्रीमिक्स ऑर्डर करें",
        sub: "गुड़ और चीनी प्रीमिक्स (150gm, 250gm, 1kg) के अपने पर्सनल रेट्स देखने के लिए एक बार रजिस्टर करें।",
        tabs: {
            lookup: "पहले से रजिस्टर्ड",
            register: "नया रजिस्ट्रेशन",
        },
        lookup: {
            title: "अपने कस्टम रेट्स खोलें",
            sub: "अपना रजिस्टर्ड 10 अंकों का मोबाइल नंबर या बिज़नेस नाम दर्ज करें।",
            label: "मोबाइल नंबर या बिज़नेस नाम *",
            placeholder: "जैसे: 9844854591 या Cafe Brown",
            btnIdle: "मेरे रेट्स देखें",
            btnLoading: "अकाउंट जांच रहे हैं...",
            switchHint: "पहली बार प्रीमिक्स ऑर्डर कर रहे हैं?",
            switchLink: "अपना बिज़नेस रजिस्टर करें",
        },
        register: {
            title: "पहले अपना बिज़नेस रजिस्टर करें",
            sub: "20 सेकंड लगते हैं। रजिस्ट्रेशन के बाद हमारी टीम आपके बिज़नेस नाम और मोबाइल नंबर के हिसाब से कस्टम रेट्स सेट करती है।",
            nameLabel: "पूरा नाम *",
            namePlaceholder: "जैसे: राजेश पाटिल",
            businessLabel: "बिज़नेस / कैफे / दुकान का नाम *",
            businessPlaceholder: "जैसे: Cafe Brown",
            mobileLabel: "मोबाइल / व्हाट्सएप नंबर *",
            mobilePlaceholder: "10 अंकों का मोबाइल नंबर",
            addressLabel: "डिलीवरी पता (वैकल्पिक)",
            addressPlaceholder: "दुकान का पता, शहर और पिनकोड",
            btnIdle: "रजिस्टर करें और ऑर्डर फॉर्म खोलें",
            btnLoading: "रजिस्टर हो रहा है...",
            switchHint: "पहले से रजिस्टर्ड हैं?",
            switchLink: "अपने रेट्स देखें",
        },
        customerBar: {
            welcome: "रजिस्टर्ड अकाउंट",
            ratesReady: "आपके कस्टम रेट्स सक्रिय हैं",
            ratesPending: "रेट्स लंबित हैं — आप कोटेशन ऑर्डर भेज सकते हैं",
            switchBtn: "अकाउंट बदलें",
        },
        filters: {
            title: "प्रीमिक्स फ़िल्टर करें",
            baseLabel: "प्रकार",
            flavourLabel: "फ्लेवर",
            weightLabel: "वज़न",
            all: "सभी",
            reset: "फ़िल्टर रीसेट करें",
            emptyTitle: "इस फ़िल्टर के अनुसार कोई प्रीमिक्स नहीं है",
            emptySub:
                "नोट: शुगर प्रीमिक्स केवल बासुंदी और वेलची (इलायची) में उपलब्ध है। सभी 7 विकल्प देखने के लिए फ़िल्टर रीसेट करें।",
        },
        sweeteners: {
            Jaggery: "गुड़ प्रीमिक्स (Jaggery)",
            Sugar: "शुगर प्रीमिक्स (Sugar)",
        },
        flavours: {
            Velachi: "वेलची (इलायची)",
            Ginger: "अदरक (जिंजर)",
            Masala: "मसाला",
            Lemongrass: "लेमनग्रास",
            Basundi: "बासुंदी",
        },
        card: {
            perPack: "/ पैक",
            ratePending: "रेट कन्फर्मेशन बाकी",
            add: "जोड़ें",
        },
        summary: {
            title: "आपका प्रीमिक्स ऑर्डर",
            empty: "ऑर्डर बनाने के लिए किसी भी फ्लेवर व वज़न के आगे + बटन दबाएं।",
            itemsLabel: "कुल पैक्स",
            weightLabel: "कुल वज़न",
            totalLabel: "अनुमानित कुल राशि",
            quoteNote:
                "चुने गए कुछ पैक्स के कस्टम रेट्स सेट होने बाकी हैं। अभी सबमिट करें—हमारी टीम व्हाट्सएप/कॉल पर अंतिम रेट बताएगी।",
            deliveryTitle: "डिलीवरी जानकारी",
            nameLabel: "संपर्क नाम *",
            mobileLabel: "मोबाइल नंबर *",
            addressLabel: "पूरा डिलीवरी पता और पिनकोड *",
            addressPlaceholder: "दुकान, गली, इलाका, शहर, पिनकोड",
            notesLabel: "ऑर्डर नोट्स (वैकल्पिक)",
            notesPlaceholder: "डिस्पैच तारीख, ट्रांसपोर्ट या बिलिंग नोट",
            submitOrder: "प्रीमिक्स ऑर्डर दर्ज करें",
            submitQuote: "कोटेशन और ऑर्डर भेजें",
            submitting: "ऑर्डर दर्ज हो रहा है...",
            whatsappBtn: "व्हाट्सएप पर ऑर्डर भेजें",
            securityNote:
                "अंतिम रेट्स और डिस्पैच समय आपके रजिस्टर्ड अकाउंट के आधार पर Velzo डेस्क द्वारा वेरिफाई किया जाता है।",
        },
        validation: {
            lookupEmpty: "कृपया मोबाइल नंबर या बिज़नेस नाम लिखें।",
            nameRequired: "कृपया अपना पूरा नाम लिखें।",
            businessRequired: "कृपया अपने बिज़नेस का नाम लिखें।",
            mobileInvalid: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।",
            addressRequired: "कृपया पूरा डिलीवरी पता और पिनकोड लिखें।",
            cartEmpty: "कृपया कम से कम एक प्रीमिक्स पैक चुनें।",
            genericError: "कुछ गड़बड़ हुई। कृपया दोबारा कोशिश करें या व्हाट्सएप का उपयोग करें।",
        },
        success: {
            orderTitle: "प्रीमिक्स ऑर्डर दर्ज हो गया!",
            quoteTitle: "कोटेशन अनुरोध दर्ज हो गया!",
            orderSub: "आपका ऑर्डर आपके बिज़नेस अकाउंट में सेव हो गया है। रेफरेंस ID:",
            quoteSub:
                "आपका अनुरोध सेव हो गया है। हमारी टीम जल्द ही कस्टम रेट्स कन्फर्म करेगी। रेफरेंस ID:",
            totalLabel: "कुल राशि",
            pendingValue: "रेट कन्फर्मेशन बाकी",
            weightLabel: "कुल वज़न",
            addressLabel: "डिलीवरी पता",
            whatsappBtn: "व्हाट्सएप पर जानकारी भेजें",
            newOrderBtn: "नया ऑर्डर करें",
        },
        whatsapp: {
            header: "नमस्ते Velzo प्रीमिक्स टीम!",
            ref: "रेफरेंस ID",
            business: "बिज़नेस",
            name: "नाम",
            mobile: "मोबाइल",
            address: "पता",
            items: "ऑर्डर आइटम्स",
            totalWeight: "कुल वज़न",
            total: "कुल राशि",
            pending: "रेट कन्फर्मेशन बाकी",
            notes: "नोट्स",
            closing: "कृपया रेट्स और डिस्पैच समय कन्फर्म करें।",
            pendingRatePing:
                "मैंने अभी प्रीमिक्स ऑर्डरिंग के लिए रजिस्टर किया है। कृपया मेरे कस्टम बिज़नेस रेट्स सेट करें।",
        },
    },
};

function normalizeMobile(raw) {
    const digits = String(raw || "").replace(/\D/g, "");
    return digits.length >= 10 ? digits.slice(-10) : digits;
}

function getRateKey(variantId, weight) {
    return `${variantId}__${weight}`;
}

function formatWeight(totalGrams) {
    if (!totalGrams) return "0 gm";
    if (totalGrams >= 1000) {
        const kg = totalGrams / 1000;
        return `${kg % 1 === 0 ? kg.toFixed(0) : kg.toFixed(2)} kg`;
    }
    return `${totalGrams} gm`;
}

function LanguageToggle({ lang, onChange }) {
    return (
        <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center gap-1 rounded-full bg-[#0B241B] border border-[#D4AF37]/35 p-1"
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

export default function PremixOrderForm({ embedded = false }) {
    const [lang, setLang] = useState(() => {
        try {
            const saved = localStorage.getItem(LANG_STORAGE_KEY);
            return saved && COPY[saved] ? saved : "en";
        } catch {
            return "en";
        }
    });

    // Auth / customer state
    const [authTab, setAuthTab] = useState("lookup"); // "lookup" | "register"
    const [lookupInput, setLookupInput] = useState("");
    const [regForm, setRegForm] = useState({
        name: "",
        businessName: "",
        mobile: "",
        address: "",
    });
    const [authLoading, setAuthLoading] = useState(false);
    const [authError, setAuthError] = useState("");
    const [customer, setCustomer] = useState(null);

    // Filters & quantities (cart kept separately so filtering never wipes picks)
    const [sweetenerFilter, setSweetenerFilter] = useState("All");
    const [flavourFilter, setFlavourFilter] = useState("All");
    const [weightFilter, setWeightFilter] = useState("All");
    const [quantities, setQuantities] = useState({});
    const [qtyDrafts, setQtyDrafts] = useState({});

    // Order form state
    const [delivery, setDelivery] = useState({
        name: "",
        mobile: "",
        address: "",
        notes: "",
    });
    const [placing, setPlacing] = useState(false);
    const [orderError, setOrderError] = useState("");
    const [orderResult, setOrderResult] = useState(null);

    const t = COPY[lang];
    const isEn = lang === "en";
    const labelCaps = isEn ? "uppercase tracking-[0.14em]" : "tracking-wide";
    const btnCaps = isEn ? "uppercase tracking-[0.14em]" : "tracking-wide";

    useEffect(() => {
        try {
            localStorage.setItem(LANG_STORAGE_KEY, lang);
        } catch {
            // Ignore restricted storage
        }
    }, [lang]);

    // Silently re-fetch saved mobile on mount to always show fresh sheet rates
    useEffect(() => {
        let savedMobile = "";
        try {
            savedMobile = localStorage.getItem(LAST_MOBILE_KEY) || "";
        } catch {
            return;
        }
        if (!savedMobile || savedMobile.length !== 10) return;

        let cancelled = false;
        (async () => {
            try {
                const res = await lookupPremixCustomer(savedMobile);
                if (!cancelled && res.status === "success" && res.customer) {
                    applyCustomer(res.customer);
                }
            } catch {
                // Silently stay on lookup screen if offline/unreachable
            }
        })();

        return () => {
            cancelled = true;
        };
    }, []);

    function applyCustomer(cust) {
        setCustomer(cust);
        setDelivery({
            name: cust.name || "",
            mobile: cust.mobile || "",
            address: cust.address || "",
            notes: "",
        });
        setAuthError("");
        setOrderError("");
        setOrderResult(null);
        try {
            if (cust.mobile) {
                localStorage.setItem(LAST_MOBILE_KEY, normalizeMobile(cust.mobile));
            }
        } catch {
            // Ignore storage errors
        }
    }

    const handleSwitchAccount = () => {
        setCustomer(null);
        setQuantities({});
        setQtyDrafts({});
        setOrderResult(null);
        setOrderError("");
        setAuthError("");
        setLookupInput("");
        try {
            localStorage.removeItem(LAST_MOBILE_KEY);
        } catch {
            // Ignore
        }
    };

    const handleLookup = async (e) => {
        e.preventDefault();
        if (authLoading) return;
        const query = lookupInput.trim();
        if (!query) {
            setAuthError(t.validation.lookupEmpty);
            return;
        }
        setAuthError("");
        setAuthLoading(true);
        try {
            const res = await lookupPremixCustomer(query);
            if (res.status === "success" && res.customer) {
                applyCustomer(res.customer);
            } else {
                setAuthError(res.error || t.validation.genericError);
            }
        } catch (err) {
            setAuthError(err?.message || t.validation.genericError);
        } finally {
            setAuthLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (authLoading) return;

        const cleanName = regForm.name.trim();
        const cleanBusiness = regForm.businessName.trim();
        const cleanMobile = normalizeMobile(regForm.mobile);

        if (!cleanName) {
            setAuthError(t.validation.nameRequired);
            return;
        }
        if (!cleanBusiness) {
            setAuthError(t.validation.businessRequired);
            return;
        }
        if (cleanMobile.length !== 10) {
            setAuthError(t.validation.mobileInvalid);
            return;
        }

        setAuthError("");
        setAuthLoading(true);
        try {
            const res = await registerPremixCustomer({
                name: cleanName,
                businessName: cleanBusiness,
                mobile: cleanMobile,
                address: regForm.address.trim(),
            });
            if ((res.status === "success" || res.status === "exists") && res.customer) {
                applyCustomer(res.customer);
            } else {
                setAuthError(res.error || t.validation.genericError);
            }
        } catch (err) {
            setAuthError(err?.message || t.validation.genericError);
        } finally {
            setAuthLoading(false);
        }
    };

    const getPackRate = (variantId, weight) => {
        const val = customer?.rates?.[getRateKey(variantId, weight)];
        const num = Number(val);
        return Number.isFinite(num) && num > 0 ? num : null;
    };

    const clearQtyDraft = (key) => {
        setQtyDrafts((prev) => {
            if (!(key in prev)) return prev;
            const copy = { ...prev };
            delete copy[key];
            return copy;
        });
    };


    const updatePackQty = (key, nextQty, keepDraft = false) => {
        const clamped = Math.max(0, Math.min(9999, Math.floor(Number(nextQty) || 0)));
        if (!keepDraft) clearQtyDraft(key);
        setQuantities((prev) => {
            if (clamped === 0) {
                const copy = { ...prev };
                delete copy[key];
                return copy;
            }
            return { ...prev, [key]: clamped };
        });
    };

    const handleQtyInputChange = (key, rawValue) => {
        const digits = String(rawValue || "").replace(/\D/g, "").slice(0, 4);
        if (digits === "" || Number(digits) === 0) {
            setQtyDrafts((prev) => ({ ...prev, [key]: digits }));
            updatePackQty(key, 0, true);
            return;
        }
        updatePackQty(key, Number(digits));
    };

    const filteredVariants = useMemo(() => {
        return PREMIX_VARIANTS.filter((v) => {
            if (sweetenerFilter !== "All" && v.sweetener !== sweetenerFilter) {
                return false;
            }
            if (flavourFilter !== "All" && v.flavour !== flavourFilter) {
                return false;
            }
            return true;
        });
    }, [sweetenerFilter, flavourFilter]);

    const visibleWeights = useMemo(() => {
        return weightFilter === "All" ? WEIGHT_OPTIONS : [weightFilter];
    }, [weightFilter]);

    const orderItems = useMemo(() => {
        const items = [];
        for (const v of PREMIX_VARIANTS) {
            for (const w of WEIGHT_OPTIONS) {
                const key = getRateKey(v.id, w);
                const qty = quantities[key] || 0;
                if (qty > 0) {
                    const rate = getPackRate(v.id, w);
                    items.push({
                        key,
                        variantId: v.id,
                        sweetener: v.sweetener,
                        flavour: v.flavour,
                        weight: w,
                        qty,
                        rate,
                        lineTotal: rate !== null ? rate * qty : null,
                        grams: WEIGHT_GRAMS[w] * qty,
                    });
                }
            }
        }
        return items;
    }, [quantities, customer]);

    const totals = useMemo(() => {
        const packCount = orderItems.reduce((sum, i) => sum + i.qty, 0);
        const totalGrams = orderItems.reduce((sum, i) => sum + i.grams, 0);
        const hasPendingRate = orderItems.some((i) => i.rate === null);
        const pricedAmount = orderItems.reduce(
            (sum, i) => sum + (i.lineTotal !== null ? i.lineTotal : 0),
            0
        );
        return { packCount, totalGrams, hasPendingRate, pricedAmount };
    }, [orderItems]);

    const openWhatsApp = (message) => {
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    const buildOrderWhatsApp = (refId, itemsList, summaryInfo, addressText) => {
        const w = t.whatsapp;
        const formattedItems = itemsList
            .map((i) => {
                const sweet = t.sweeteners[i.sweetener] || i.sweetener;
                const flav = t.flavours[i.flavour] || i.flavour;
                const pricePart =
                    i.rate !== null
                        ? `₹${i.rate.toLocaleString("en-IN")} × ${i.qty} = ₹${(
                            i.rate * i.qty
                        ).toLocaleString("en-IN")}`
                        : `× ${i.qty} (${w.pending})`;
                return `• ${flav} (${sweet}) - ${i.weight}: ${pricePart}`;
            })
            .join("\n");

        return [
            w.header,
            refId ? `${w.ref}: ${refId}` : null,
            `${w.business}: ${customer?.businessName || ""}`,
            `${w.name}: ${delivery.name.trim()}`,
            `${w.mobile}: ${delivery.mobile.trim()}`,
            `${w.address}: ${addressText}`,
            "",
            `${w.items}:`,
            formattedItems,
            "",
            `${w.totalWeight}: ${formatWeight(summaryInfo.totalGrams)}`,
            summaryInfo.hasPendingRate
                ? `${w.total}: ${w.pending}`
                : `${w.total}: ₹${summaryInfo.pricedAmount.toLocaleString("en-IN")}`,
            delivery.notes.trim() ? `${w.notes}: ${delivery.notes.trim()}` : null,
            w.closing,
        ]
            .filter((line) => line !== null)
            .join("\n");
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        if (placing) return;

        const cleanName = delivery.name.trim();
        const cleanMobile = normalizeMobile(delivery.mobile);
        const cleanAddress = delivery.address.trim();

        if (!orderItems.length) {
            setOrderError(t.validation.cartEmpty);
            return;
        }
        if (!cleanName) {
            setOrderError(t.validation.nameRequired);
            return;
        }
        if (cleanMobile.length !== 10) {
            setOrderError(t.validation.mobileInvalid);
            return;
        }
        if (!cleanAddress) {
            setOrderError(t.validation.addressRequired);
            return;
        }

        setOrderError("");
        setPlacing(true);
        try {
            const res = await submitPremixOrder({
                customerMobile: customer.mobile,
                businessName: customer.businessName,
                name: cleanName,
                mobile: cleanMobile,
                address: cleanAddress,
                notes: delivery.notes.trim(),
                items: orderItems.map((i) => ({
                    sweetener: i.sweetener,
                    flavour: i.flavour,
                    weight: i.weight,
                    qty: i.qty,
                })),
            });

            if (res.status !== "success") {
                throw new Error(res.error || t.validation.genericError);
            }

            setOrderResult({
                orderId: res.orderId,
                orderStatus: res.orderStatus, // "CONFIRMED" | "QUOTE_REQUESTED"
                totalAmount: res.totalAmount,
                totalGrams: totals.totalGrams,
                hasPendingRate: res.orderStatus === "QUOTE_REQUESTED",
                address: cleanAddress,
                items: orderItems,
            });
            setQuantities({});
            setQtyDrafts({});
        } catch (err) {
            setOrderError(err?.message || t.validation.genericError);
        } finally {
            setPlacing(false);
        }
    };

    const resetFilters = () => {
        setSweetenerFilter("All");
        setFlavourFilter("All");
        setWeightFilter("All");
    };

    const wrapperClass = embedded
        ? "w-full py-6 px-4 sm:px-6 text-[#FAF7F0]"
        : "min-h-screen bg-[#071A13] pt-24 pb-20 px-4 sm:px-8 text-[#FAF7F0]";

    return (
        <section lang={lang} className={wrapperClass}>
            <div className="max-w-6xl mx-auto">
                {/* HEADER + LANGUAGE SWITCHER */}
                <div className="flex flex-col items-center text-center mb-10">
                    <div className="mb-5">
                        <LanguageToggle lang={lang} onChange={setLang} />
                    </div>

                    <h2
                        className={`font-serif text-[#F3D688] max-w-4xl ${isEn
                                ? embedded
                                    ? "text-2xl sm:text-4xl leading-tight"
                                    : "text-3xl sm:text-5xl leading-tight"
                                : "text-2xl sm:text-4xl leading-[1.35]"
                            }`}
                    >
                        {t.heading}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-[#FAF7F0]/75 max-w-2xl leading-relaxed">
                        {t.sub}
                    </p>
                </div>

                {/* STEP 1: REGISTRATION / LOGIN GATE */}
                {!customer ? (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#0B241B] border border-[#D4AF37]/30 shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
                    >
                        <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#071A13] border border-[#D4AF37]/20 mb-6">
                            {[
                                { id: "lookup", label: t.tabs.lookup, icon: Search },
                                { id: "register", label: t.tabs.register, icon: UserPlus },
                            ].map((tab) => {
                                const Icon = tab.icon;
                                const active = authTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => {
                                            setAuthTab(tab.id);
                                            setAuthError("");
                                        }}
                                        className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-xs font-bold transition cursor-pointer ${active
                                                ? "bg-[#D4AF37] text-[#071A13]"
                                                : "text-[#FAF7F0]/75 hover:text-[#F3D688]"
                                            }`}
                                    >
                                        <Icon className="w-3.5 h-3.5 shrink-0" />
                                        <span className="truncate">{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <AnimatePresence mode="wait">
                            {authTab === "lookup" ? (
                                <motion.form
                                    key="lookup-form"
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 8 }}
                                    onSubmit={handleLookup}
                                    className="space-y-4"
                                >
                                    <div>
                                        <h3 className="font-serif text-2xl text-[#F3D688]">
                                            {t.lookup.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-[#FAF7F0]/70 mt-1">
                                            {t.lookup.sub}
                                        </p>
                                    </div>

                                    <div>
                                        <label
                                            className={`block text-[11px] font-semibold text-[#D4AF37] mb-1.5 ${labelCaps}`}
                                        >
                                            {t.lookup.label}
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            value={lookupInput}
                                            onChange={(e) => setLookupInput(e.target.value)}
                                            placeholder={t.lookup.placeholder}
                                            className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/30 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                        />
                                    </div>

                                    {authError && (
                                        <p className="text-xs text-red-300 bg-red-950/50 border border-red-400/30 rounded-xl px-3.5 py-2.5">
                                            {authError}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={authLoading}
                                        className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] text-xs font-bold hover:opacity-95 transition cursor-pointer disabled:opacity-60 ${btnCaps}`}
                                    >
                                        {authLoading ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <Search className="w-4 h-4" />
                                        )}
                                        {authLoading ? t.lookup.btnLoading : t.lookup.btnIdle}
                                    </button>

                                    <p className="text-center text-xs text-[#FAF7F0]/65 pt-2">
                                        {t.lookup.switchHint}{" "}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setAuthTab("register");
                                                setAuthError("");
                                            }}
                                            className="text-[#F3D688] underline underline-offset-4 cursor-pointer"
                                        >
                                            {t.lookup.switchLink}
                                        </button>
                                    </p>
                                </motion.form>
                            ) : (
                                <motion.form
                                    key="register-form"
                                    initial={{ opacity: 0, x: 8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -8 }}
                                    onSubmit={handleRegister}
                                    className="space-y-4"
                                >
                                    <div>
                                        <h3 className="font-serif text-2xl text-[#F3D688]">
                                            {t.register.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-[#FAF7F0]/70 mt-1">
                                            {t.register.sub}
                                        </p>
                                    </div>

                                    <div>
                                        <label
                                            className={`block text-[11px] font-semibold text-[#FAF7F0]/75 mb-1.5 ${labelCaps}`}
                                        >
                                            {t.register.nameLabel}
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            value={regForm.name}
                                            onChange={(e) =>
                                                setRegForm({ ...regForm, name: e.target.value })
                                            }
                                            placeholder={t.register.namePlaceholder}
                                            className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            className={`block text-[11px] font-semibold text-[#FAF7F0]/75 mb-1.5 ${labelCaps}`}
                                        >
                                            {t.register.businessLabel}
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            value={regForm.businessName}
                                            onChange={(e) =>
                                                setRegForm({ ...regForm, businessName: e.target.value })
                                            }
                                            placeholder={t.register.businessPlaceholder}
                                            className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            className={`block text-[11px] font-semibold text-[#FAF7F0]/75 mb-1.5 ${labelCaps}`}
                                        >
                                            {t.register.mobileLabel}
                                        </label>
                                        <input
                                            required
                                            type="tel"
                                            value={regForm.mobile}
                                            onChange={(e) =>
                                                setRegForm({ ...regForm, mobile: e.target.value })
                                            }
                                            placeholder={t.register.mobilePlaceholder}
                                            className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            className={`block text-[11px] font-semibold text-[#FAF7F0]/75 mb-1.5 ${labelCaps}`}
                                        >
                                            {t.register.addressLabel}
                                        </label>
                                        <textarea
                                            rows={2}
                                            value={regForm.address}
                                            onChange={(e) =>
                                                setRegForm({ ...regForm, address: e.target.value })
                                            }
                                            placeholder={t.register.addressPlaceholder}
                                            className="w-full px-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                        />
                                    </div>

                                    {authError && (
                                        <p className="text-xs text-red-300 bg-red-950/50 border border-red-400/30 rounded-xl px-3.5 py-2.5">
                                            {authError}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={authLoading}
                                        className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] text-xs font-bold hover:opacity-95 transition cursor-pointer disabled:opacity-60 ${btnCaps}`}
                                    >
                                        {authLoading ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <UserPlus className="w-4 h-4" />
                                        )}
                                        {authLoading ? t.register.btnLoading : t.register.btnIdle}
                                    </button>

                                    <p className="text-center text-xs text-[#FAF7F0]/65 pt-2">
                                        {t.register.switchHint}{" "}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setAuthTab("lookup");
                                                setAuthError("");
                                            }}
                                            className="text-[#F3D688] underline underline-offset-4 cursor-pointer"
                                        >
                                            {t.register.switchLink}
                                        </button>
                                    </p>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ) : orderResult ? (
                    /* STEP 3: ORDER CONFIRMATION */
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-2xl mx-auto p-7 sm:p-10 rounded-3xl bg-[#0B241B] border border-[#D4AF37]/35 text-center shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
                    >
                        <CheckCircle2 className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
                        <h3 className="font-serif text-3xl text-[#F3D688]">
                            {orderResult.hasPendingRate
                                ? t.success.quoteTitle
                                : t.success.orderTitle}
                        </h3>
                        <p className="mt-2 text-sm text-[#FAF7F0]/80">
                            {orderResult.hasPendingRate ? t.success.quoteSub : t.success.orderSub}
                        </p>
                        <div className="inline-block mt-4 px-5 py-2.5 rounded-xl bg-[#071A13] border border-[#D4AF37]/50 font-mono text-lg text-[#F3D688]">
                            {orderResult.orderId}
                        </div>

                        <div className="mt-6 text-left rounded-2xl bg-[#071A13] border border-[#D4AF37]/20 p-5 space-y-2.5 text-sm">
                            <div className="flex justify-between gap-4">
                                <span className="text-[#FAF7F0]/60">{t.success.totalLabel}</span>
                                <span className="font-serif text-lg text-[#F3D688] tabular-nums">
                                    {orderResult.hasPendingRate
                                        ? t.success.pendingValue
                                        : `₹${Number(orderResult.totalAmount).toLocaleString("en-IN")}`}
                                </span>
                            </div>
                            <div className="flex justify-between gap-4">
                                <span className="text-[#FAF7F0]/60">{t.success.weightLabel}</span>
                                <span className="text-[#FAF7F0] tabular-nums">
                                    {formatWeight(orderResult.totalGrams)}
                                </span>
                            </div>
                            <div className="pt-2 border-t border-[#D4AF37]/15">
                                <p className="text-xs text-[#FAF7F0]/55 mb-1">
                                    {t.success.addressLabel}
                                </p>
                                <p className="text-xs sm:text-sm text-[#FAF7F0]/85">
                                    {orderResult.address}
                                </p>
                            </div>
                        </div>

                        <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
                            <button
                                type="button"
                                onClick={() =>
                                    openWhatsApp(
                                        buildOrderWhatsApp(
                                            orderResult.orderId,
                                            orderResult.items,
                                            {
                                                totalGrams: orderResult.totalGrams,
                                                hasPendingRate: orderResult.hasPendingRate,
                                                pricedAmount: Number(orderResult.totalAmount) || 0,
                                            },
                                            orderResult.address
                                        )
                                    )
                                }
                                className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1B8E00] border border-[#D4AF37]/60 text-white text-xs font-bold hover:bg-[#167600] transition cursor-pointer ${btnCaps}`}
                            >
                                <MessageCircle className="w-4 h-4" />
                                {t.success.whatsappBtn}
                            </button>

                            <button
                                type="button"
                                onClick={() => setOrderResult(null)}
                                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#071A13] border border-[#D4AF37]/35 text-[#F3D688] text-xs font-bold hover:border-[#D4AF37] transition cursor-pointer ${btnCaps}`}
                            >
                                {t.success.newOrderBtn}
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    /* STEP 2: REGISTERED CUSTOMER — FILTERS + CATALOG + ORDER FORM */
                    <div className="space-y-6">
                        {/* CUSTOMER BANNER */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/35">
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-10 h-10 rounded-xl bg-[#071A13] border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                                        <Store className="w-5 h-5 text-[#F3D688]" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-[#FAF7F0]/55 uppercase tracking-wider">
                                            {t.customerBar.welcome}
                                        </p>
                                        <p className="font-serif text-lg text-[#F3D688] leading-tight">
                                            {customer.businessName}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-xs text-[#FAF7F0]/80 flex flex-wrap items-center gap-x-4 gap-y-1">
                                    <span className="inline-flex items-center gap-1.5">
                                        <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                                        {customer.name}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                                        {customer.mobile}
                                    </span>
                                </div>

                                <span
                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${customer.hasAnyRate
                                            ? "bg-[#1B8E00]/20 border-[#1B8E00]/60 text-[#B8F5A6]"
                                            : "bg-[#D4AF37]/15 border-[#D4AF37]/50 text-[#F3D688]"
                                        }`}
                                >
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                    {customer.hasAnyRate
                                        ? t.customerBar.ratesReady
                                        : t.customerBar.ratesPending}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                {!customer.hasAnyRate && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            openWhatsApp(
                                                `${t.whatsapp.header}\n${t.whatsapp.business}: ${customer.businessName}\n${t.whatsapp.name}: ${customer.name}\n${t.whatsapp.mobile}: ${customer.mobile}\n${t.whatsapp.pendingRatePing}`
                                            )
                                        }
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1B8E00] text-white text-xs font-bold hover:bg-[#167600] transition cursor-pointer"
                                    >
                                        <MessageCircle className="w-3.5 h-3.5" />
                                        WhatsApp
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={handleSwitchAccount}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#071A13] border border-[#D4AF37]/30 text-[#FAF7F0]/80 hover:text-[#F3D688] text-xs font-medium cursor-pointer"
                                >
                                    <LogOut className="w-3.5 h-3.5" />
                                    {t.customerBar.switchBtn}
                                </button>
                            </div>
                        </div>

                        {/* FILTER BAR */}
                        <div className="p-5 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/20 space-y-4">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2 text-sm font-serif text-[#F3D688]">
                                    <Filter className="w-4 h-4 text-[#D4AF37]" />
                                    <span>{t.filters.title}</span>
                                </div>
                                {(sweetenerFilter !== "All" ||
                                    flavourFilter !== "All" ||
                                    weightFilter !== "All") && (
                                        <button
                                            type="button"
                                            onClick={resetFilters}
                                            className="inline-flex items-center gap-1 text-xs text-[#F3D688] hover:underline cursor-pointer"
                                        >
                                            <RotateCcw className="w-3.5 h-3.5" />
                                            {t.filters.reset}
                                        </button>
                                    )}
                            </div>

                            <div className="grid md:grid-cols-3 gap-4">
                                {/* Base / Sweetener */}
                                <div>
                                    <p className={`text-[10px] font-semibold text-[#FAF7F0]/55 mb-2 ${labelCaps}`}>
                                        {t.filters.baseLabel}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {SWEETENER_OPTIONS.map((opt) => {
                                            const active = sweetenerFilter === opt;
                                            return (
                                                <button
                                                    key={opt}
                                                    type="button"
                                                    aria-pressed={active}
                                                    onClick={() => setSweetenerFilter(opt)}
                                                    className={`px-3 py-1.5 rounded-full text-xs border transition cursor-pointer ${active
                                                            ? "bg-[#D4AF37] border-[#D4AF37] text-[#071A13] font-bold"
                                                            : "bg-[#071A13] border-[#D4AF37]/20 text-[#FAF7F0]/80 hover:border-[#D4AF37]/50"
                                                        }`}
                                                >
                                                    {opt === "All" ? t.filters.all : t.sweeteners[opt]}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Flavour */}
                                <div>
                                    <p className={`text-[10px] font-semibold text-[#FAF7F0]/55 mb-2 ${labelCaps}`}>
                                        {t.filters.flavourLabel}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {FLAVOUR_OPTIONS.map((opt) => {
                                            const active = flavourFilter === opt;
                                            return (
                                                <button
                                                    key={opt}
                                                    type="button"
                                                    aria-pressed={active}
                                                    onClick={() => setFlavourFilter(opt)}
                                                    className={`px-3 py-1.5 rounded-full text-xs border transition cursor-pointer ${active
                                                            ? "bg-[#D4AF37] border-[#D4AF37] text-[#071A13] font-bold"
                                                            : "bg-[#071A13] border-[#D4AF37]/20 text-[#FAF7F0]/80 hover:border-[#D4AF37]/50"
                                                        }`}
                                                >
                                                    {opt === "All" ? t.filters.all : t.flavours[opt]}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Weight */}
                                <div>
                                    <p className={`text-[10px] font-semibold text-[#FAF7F0]/55 mb-2 ${labelCaps}`}>
                                        {t.filters.weightLabel}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {WEIGHT_FILTER_OPTIONS.map((opt) => {
                                            const active = weightFilter === opt;
                                            return (
                                                <button
                                                    key={opt}
                                                    type="button"
                                                    aria-pressed={active}
                                                    onClick={() => setWeightFilter(opt)}
                                                    className={`px-3 py-1.5 rounded-full text-xs border transition cursor-pointer ${active
                                                            ? "bg-[#D4AF37] border-[#D4AF37] text-[#071A13] font-bold"
                                                            : "bg-[#071A13] border-[#D4AF37]/20 text-[#FAF7F0]/80 hover:border-[#D4AF37]/50"
                                                        }`}
                                                >
                                                    {opt === "All" ? t.filters.all : opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* PRODUCT GRID + ORDER SUMMARY */}
                        <div className="grid lg:grid-cols-3 gap-6 items-start">
                            {/* LEFT 2 COLS: PREMIX CARDS */}
                            <div className="lg:col-span-2">
                                {filteredVariants.length === 0 ? (
                                    <div className="p-10 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/20 text-center">
                                        <Package className="w-10 h-10 text-[#D4AF37]/60 mx-auto mb-3" />
                                        <h3 className="font-serif text-xl text-[#F3D688]">
                                            {t.filters.emptyTitle}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-[#FAF7F0]/70 mt-2 max-w-md mx-auto">
                                            {t.filters.emptySub}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={resetFilters}
                                            className="mt-5 px-5 py-2.5 rounded-full bg-[#D4AF37] text-[#071A13] text-xs font-bold cursor-pointer"
                                        >
                                            {t.filters.reset}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {filteredVariants.map((variant) => {
                                            const isJaggery = variant.sweetener === "Jaggery";
                                            return (
                                                <article
                                                    key={variant.id}
                                                    className="p-5 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/25 flex flex-col justify-between gap-4"
                                                >
                                                    <div>
                                                        <span
                                                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border mb-2 ${isJaggery
                                                                    ? "bg-[#D4AF37]/15 border-[#D4AF37]/45 text-[#F3D688]"
                                                                    : "bg-[#FAF7F0]/10 border-[#FAF7F0]/25 text-[#FAF7F0]"
                                                                }`}
                                                        >
                                                            {t.sweeteners[variant.sweetener]}
                                                        </span>
                                                        <h3 className="font-serif text-xl text-[#F3D688]">
                                                            {t.flavours[variant.flavour]}
                                                        </h3>
                                                    </div>

                                                    <div className="space-y-2.5">
                                                        {visibleWeights.map((w) => {
                                                            const key = getRateKey(variant.id, w);
                                                            const rate = getPackRate(variant.id, w);
                                                            const qty = quantities[key] || 0;
                                                            const isEditingQty = key in qtyDrafts;

                                                            return (
                                                                <div
                                                                    key={key}
                                                                    className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition ${qty > 0
                                                                            ? "bg-[#071A13] border-[#D4AF37]/60"
                                                                            : "bg-[#071A13]/70 border-[#D4AF37]/15"
                                                                        }`}
                                                                >
                                                                    <div className="min-w-0">
                                                                        <p className="text-xs font-bold text-[#FAF7F0]">
                                                                            {w}
                                                                        </p>
                                                                        <p className="text-[11px] text-[#F3D688] tabular-nums">
                                                                            {rate !== null
                                                                                ? `₹${rate.toLocaleString("en-IN")} ${t.card.perPack}`
                                                                                : t.card.ratePending}
                                                                        </p>
                                                                    </div>

                                                                    {qty === 0 ? (
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => updatePackQty(key, 1)}
                                                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 text-[#F3D688] text-xs font-semibold hover:bg-[#D4AF37] hover:text-[#071A13] transition cursor-pointer"
                                                                        >
                                                                            <Plus className="w-3.5 h-3.5" />
                                                                            {t.card.add}
                                                                        </button>
                                                                    ) : (
                                                                        <div className="inline-flex items-center rounded-full bg-[#0B241B] border border-[#D4AF37]/50 overflow-hidden">
                                                                            <button
                                                                                type="button"
                                                                                aria-label="Decrease quantity"
                                                                                onClick={() => updatePackQty(key, qty - 1)}
                                                                                className="p-1.5 text-[#F3D688] hover:bg-[#D4AF37]/15 cursor-pointer"
                                                                            >
                                                                                <Minus className="w-3.5 h-3.5" />
                                                                            </button>
                                                                            <input
                                                                                type="text"
                                                                                inputMode="numeric"
                                                                                pattern="[0-9]*"
                                                                                aria-label={`${t.flavours[variant.flavour]} ${w} quantity`}
                                                                                value={isEditingQty ? qtyDrafts[key] : String(qty)}
                                                                                onFocus={(e) => e.target.select()}
                                                                                onChange={(e) => handleQtyInputChange(key, e.target.value)}
                                                                                onBlur={() => clearQtyDraft(key)}
                                                                                onKeyDown={(e) => {
                                                                                    if (e.key === "Enter") {
                                                                                        e.preventDefault();
                                                                                        e.currentTarget.blur();
                                                                                    }
                                                                                }}
                                                                                className="w-11 bg-transparent text-center text-xs font-bold text-[#FAF7F0] tabular-nums focus:outline-none focus:bg-[#D4AF37]/15 py-1"
                                                                            />
                                                                            <button
                                                                                type="button"
                                                                                aria-label="Increase quantity"
                                                                                onClick={() => updatePackQty(key, qty + 1)}
                                                                                className="p-1.5 text-[#F3D688] hover:bg-[#D4AF37]/15 cursor-pointer"
                                                                            >
                                                                                <Plus className="w-3.5 h-3.5" />
                                                                            </button>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </article>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {/* RIGHT COL: STICKY ORDER SUMMARY & DELIVERY FORM */}
                            <form
                                onSubmit={handlePlaceOrder}
                                className="lg:sticky lg:top-24 p-5 sm:p-6 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/30 space-y-5 shadow-[0_16px_45px_rgba(0,0,0,0.35)]"
                            >
                                <div className="flex items-center justify-between pb-3 border-b border-[#D4AF37]/20">
                                    <h3 className="font-serif text-xl text-[#F3D688] flex items-center gap-2">
                                        <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                                        {t.summary.title}
                                    </h3>
                                    {totals.packCount > 0 && (
                                        <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#071A13] text-xs font-bold tabular-nums">
                                            {totals.packCount}
                                        </span>
                                    )}
                                </div>

                                {/* SELECTED ITEMS */}
                                {orderItems.length === 0 ? (
                                    <p className="text-xs text-[#FAF7F0]/55 py-4 text-center">
                                        {t.summary.empty}
                                    </p>
                                ) : (
                                    <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                                        {orderItems.map((item) => (
                                            <div
                                                key={item.key}
                                                className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-[#071A13] border border-[#D4AF37]/15 text-xs"
                                            >
                                                <div className="min-w-0">
                                                    <p className="text-[#F3D688] font-medium truncate">
                                                        {t.flavours[item.flavour]} · {item.weight}
                                                    </p>
                                                    <p className="text-[#FAF7F0]/60 text-[11px]">
                                                        {item.sweetener} · {item.qty} ×{" "}
                                                        {item.rate !== null
                                                            ? `₹${item.rate.toLocaleString("en-IN")}`
                                                            : "Pending"}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-2 shrink-0">
                                                    <span className="font-semibold text-[#FAF7F0] tabular-nums">
                                                        {item.lineTotal !== null
                                                            ? `₹${item.lineTotal.toLocaleString("en-IN")}`
                                                            : "—"}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        aria-label="Remove item"
                                                        onClick={() => updatePackQty(item.key, 0)}
                                                        className="text-red-400/80 hover:text-red-300 cursor-pointer"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* TOTALS */}
                                <div className="pt-3 border-t border-[#D4AF37]/20 space-y-1.5 text-xs">
                                    <div className="flex justify-between">
                                        <span className="text-[#FAF7F0]/65">{t.summary.itemsLabel}</span>
                                        <span className="text-[#FAF7F0] tabular-nums">
                                            {totals.packCount}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#FAF7F0]/65">{t.summary.weightLabel}</span>
                                        <span className="text-[#FAF7F0] tabular-nums">
                                            {formatWeight(totals.totalGrams)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center pt-2 text-sm">
                                        <span className="text-[#FAF7F0]/80">{t.summary.totalLabel}</span>
                                        <span className="font-serif text-xl text-[#F3D688] tabular-nums">
                                            {orderItems.length === 0
                                                ? "₹0"
                                                : totals.hasPendingRate
                                                    ? `${totals.pricedAmount > 0
                                                        ? `₹${totals.pricedAmount.toLocaleString("en-IN")}+`
                                                        : "Quote"
                                                    }`
                                                    : `₹${totals.pricedAmount.toLocaleString("en-IN")}`}
                                        </span>
                                    </div>
                                    {totals.hasPendingRate && orderItems.length > 0 && (
                                        <p className="text-[11px] text-[#F3D688]/85 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-lg px-2.5 py-2 mt-2">
                                            {t.summary.quoteNote}
                                        </p>
                                    )}
                                </div>

                                {/* DELIVERY FIELDS */}
                                <div className="pt-3 border-t border-[#D4AF37]/20 space-y-3">
                                    <p className={`text-[11px] font-semibold text-[#D4AF37] flex items-center gap-1.5 ${labelCaps}`}>
                                        <MapPin className="w-3.5 h-3.5" />
                                        {t.summary.deliveryTitle}
                                    </p>

                                    <input
                                        required
                                        type="text"
                                        placeholder={t.summary.nameLabel}
                                        value={delivery.name}
                                        onChange={(e) =>
                                            setDelivery({ ...delivery, name: e.target.value })
                                        }
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                    />

                                    <input
                                        required
                                        type="tel"
                                        placeholder={t.summary.mobileLabel}
                                        value={delivery.mobile}
                                        onChange={(e) =>
                                            setDelivery({ ...delivery, mobile: e.target.value })
                                        }
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                    />

                                    <textarea
                                        required
                                        rows={3}
                                        placeholder={t.summary.addressPlaceholder}
                                        value={delivery.address}
                                        onChange={(e) =>
                                            setDelivery({ ...delivery, address: e.target.value })
                                        }
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                    />

                                    <input
                                        type="text"
                                        placeholder={t.summary.notesPlaceholder}
                                        value={delivery.notes}
                                        onChange={(e) =>
                                            setDelivery({ ...delivery, notes: e.target.value })
                                        }
                                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#071A13] border border-[#D4AF37]/20 text-xs text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                                    />
                                </div>

                                {orderError && (
                                    <p className="text-xs text-red-300 bg-red-950/50 border border-red-400/30 rounded-xl px-3 py-2">
                                        {orderError}
                                    </p>
                                )}

                                <div className="space-y-2.5">
                                    <button
                                        type="submit"
                                        disabled={placing || orderItems.length === 0}
                                        className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] text-xs font-bold hover:opacity-95 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${btnCaps}`}
                                    >
                                        {placing ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <Send className="w-4 h-4" />
                                        )}
                                        {placing
                                            ? t.summary.submitting
                                            : totals.hasPendingRate
                                                ? t.summary.submitQuote
                                                : t.summary.submitOrder}
                                    </button>

                                    {orderItems.length > 0 && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                openWhatsApp(
                                                    buildOrderWhatsApp(
                                                        null,
                                                        orderItems,
                                                        totals,
                                                        delivery.address.trim()
                                                    )
                                                )
                                            }
                                            className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#071A13] border border-[#1B8E00] text-[#FAF7F0] text-xs font-bold hover:bg-[#1B8E00] transition cursor-pointer ${btnCaps}`}
                                        >
                                            <MessageCircle className="w-4 h-4" />
                                            {t.summary.whatsappBtn}
                                        </button>
                                    )}
                                </div>

                                <p className="flex items-start gap-1.5 text-[10px] text-[#FAF7F0]/55 leading-snug">
                                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                                    {t.summary.securityNote}
                                </p>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
