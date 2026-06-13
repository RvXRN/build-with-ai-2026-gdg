import React, { useState, useEffect, useRef, useMemo } from "react";
import { 
  Search, 
  Phone, 
  MapPin, 
  Clock, 
  CreditCard, 
  Sparkles, 
  Send, 
  ChevronDown, 
  ChevronUp, 
  ShoppingBag, 
  Truck, 
  CheckCircle2, 
  MessageSquare, 
  HelpCircle,
  RefreshCw,
  Award,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  FileText,
  Landmark,
  ShieldCheck,
  Ticket
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQCategory, FAQItem, Message, Product, CartItem, CheckoutDetails } from "./types";

// 15 FAQ data lists grouped into categories
const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "umum-operasional",
    title: "Informasi Umum & Operasional",
    description: "Lokasi fisik, jam operasional, pendaftaran kelas edukasi, dan kontak WhatsApp toko.",
    items: [
      {
        id: 1,
        question: "Di mana lokasi Toko Bakpia Pak Rahmat?",
        answer: "Kami berlokasi di Semarang. Silakan cari \"Bakpia Pak Rahmat\" di Google Maps untuk navigasi yang akurat."
      },
      {
        id: 2,
        question: "Kapan jam operasional toko?",
        answer: "Toko kami buka setiap hari Senin – Sabtu, pukul 09.00 – 18.00 WIB. Hari Minggu tutup."
      },
      {
        id: 3,
        question: "Apakah bisa pesan bakpia melalui WhatsApp?",
        answer: "Bisa. Anda bisa melakukan pemesanan atau reservasi produk dengan menghubungi nomor WhatsApp resmi kami di +62 812-3456-7890."
      },
      {
        id: 4,
        question: "Apakah ada fasilitas untuk anak-anak atau kegiatan edukasi?",
        answer: "Ya, kami menyediakan fasilitas playground dan layanan edukasi bimbingan membuat bakpia bagi pelanggan yang ingin mencoba pengalaman membuat bakpia secara langsung di toko kami."
      }
    ]
  },
  {
    id: "pembayaran-promo",
    title: "Pembayaran & Promo",
    description: "Pilihan transaksi, potongan khusus, mesin EDC bank, dan kesesuaian harga beli.",
    items: [
      {
        id: 5,
        question: "Metode pembayaran apa saja yang tersedia?",
        answer: "Kami menerima pembayaran tunai (cash), kartu debit/kredit via mesin EDC, QRIS, serta transfer via Virtual Account bank terkemuka."
      },
      {
        id: 6,
        question: "Apakah ada diskon khusus jika menggunakan metode pembayaran tertentu?",
        answer: "Kami sering mengadakan promo diskon untuk metode pembayaran tertentu (seperti QRIS atau kartu bank mitra). Silakan tanyakan kepada kasir atau cek media sosial Instagram kami @bakpiapakrahamat untuk promo aktif."
      },
      {
        id: 7,
        question: "Apakah bisa membayar menggunakan semua jenis kartu bank di mesin EDC?",
        answer: "Kami menerima sebagian besar kartu debit dan kredit berlogo Visa/Mastercard. Mohon tanyakan kepada kasir kami untuk kepastian penerimaan bank spesifik Anda."
      },
      {
        id: 8,
        question: "Apakah harga di toko sama dengan harga pemesanan via WhatsApp?",
        answer: "Ya, harga produk di toko offline dan pemesanan via WhatsApp adalah sama. Namun, untuk pemesanan melalui WhatsApp belum termasuk biaya pengiriman ke lokasi Anda."
      }
    ]
  },
  {
    id: "produk-ketahanan",
    title: "Produk Best Seller & Ketahanan",
    description: "Varian rasa terlaris, status halal murni, daya tahan simpan, dan pesanan parsel besar.",
    items: [
      {
        id: 9,
        question: "Apa saja produk best seller di Bakpia Pak Rahmat?",
        answer: "Produk terlaris kami adalah Bakpia Rasa Kacang Hijau Original, Keju Spesial yang gurih, dan Cokelat Premium yang lumer."
      },
      {
        id: 10,
        question: "Berapa lama ketahanan bakpia ini?",
        answer: "Karena kami tidak menggunakan bahan pengawet buatan berlebih, bakpia kami umumnya tahan 5-7 hari di suhu ruang, dan bisa bertahan hingga 2 minggu jika disimpan di lemari pendingin (kulkas)."
      },
      {
        id: 11,
        question: "Apakah produk bakpia di sini halal?",
        answer: "Ya, seluruh produk bakpia kami diproses dengan bahan-bahan yang dijamin 100% halal, higienis, dan diolah secara aman dan bersih."
      },
      {
        id: 12,
        question: "Apakah bisa memesan bakpia dalam jumlah besar untuk oleh-oleh atau acara?",
        answer: "Tentu bisa. Kami sangat menyarankan untuk melakukan reservasi atau pre-order melalui WhatsApp minimal H-2 untuk pesanan berskala besar agar kami bisa menyiapkan kualitas tersigar terbaik untuk Anda."
      }
    ]
  },
  {
    id: "pengiriman-lainnya",
    title: "Pengiriman & Layanan Lainnya",
    description: "Layanan ojol kota Semarang, ekspedisi luar pulau, serta paket kotak isi campur.",
    items: [
      {
        id: 13,
        question: "Apakah melayani pengiriman ke luar kota?",
        answer: "Ya, kami melayani pengiriman ke luar kota menggunakan jasa ekspedisi kilat (sehari sampai) terpercaya agar kelezatan bakpia tetap terjaga utuh sampai di rumah Anda."
      },
      {
        id: 14,
        question: "Apakah tersedia layanan pesan-antar (delivery) di dalam kota Semarang?",
        answer: "Ya, kami bisa membantu pengiriman cepat dalam kota Semarang menggunakan layanan ojek online (Grab/Gojek). Detail pengantaran bisa dibahas saat chat di WhatsApp admin kami."
      },
      {
        id: 15,
        question: "Apakah ada paket bundling atau kotak isi campur (mix)?",
        answer: "Tersedia! Anda bisa memilih paket isi campur (mix) untuk menikmati berbagai varian rasa bakpia premium dalam satu kotak kemasan. Sangat cocok sebagai hantaran atau oleh-oleh khas Semarang."
      }
    ]
  }
];

// Offline chatbot question keyword mapping for precise rule-based matches in Indonesian
const KEYWORDS_MAPPING = [
  { id: 1, keys: ["lokasi", "alamat", "dimana", "di mana", "semarang", "maps", "navigasi", "toko", "offline", "jalan"] },
  { id: 2, keys: ["jam", "operasional", "buka", "tutup", "hari", "pukul", "wib", "senin", "sabtu", "minggu", "libur"] },
  { id: 3, keys: ["whatsapp", "wa", "pesan", "nomor wa", "no wa", "reservasi", "kontak", "admin", "order", "chat"] },
  { id: 4, keys: ["anak", "playground", "edukasi", "workshop", "buat", "membuat", "belajar", "kegiatan", "praktik", "kelas"] },
  { id: 5, keys: ["metode", "bayar", "pembayaran", "tunai", "cash", "debit", "kredit", "edc", "qris", "transfer", "va", "virtual account"] },
  { id: 6, keys: ["diskon", "promo", "potongan", "murah", "event", "mitra", "instagram", "medsos"] },
  { id: 7, keys: ["edc", "visa", "mastercard", "kartu", "debit", "kredit", "gesek", "mesin bank"] },
  { id: 8, keys: ["harga wa", "harga toko", "ongkir", "biaya pengiriman", "biaya kirim", "sama", "ongkos"] },
  { id: 9, keys: ["best seller", "terlaris", "favorit", "rasa", "varian", "kacang hijau", "keju", "cokelat", "paling enak", "lumpia"] },
  { id: 10, keys: ["tahan", "awet", "basi", "kadaluarsa", "expired", "kulkas", "pendingin", "lama", "hari", "pengawet", "suhu ruang"] },
  { id: 11, keys: ["halal", "higienis", "bersih", "muslim", "aman", "sehat"] },
  { id: 12, keys: ["jumlah besar", "banyak", "parsel", "grosir", "acara", "hajatan", "oleh-oleh", "h-2", "stok", "kotak"] },
  { id: 13, keys: ["luar kota", "ekspedisi", "jne", "tiki", "pos", "kirim", "luar semarang", "paket"] },
  { id: 14, keys: ["dalam kota", "ojol", "ojek online", "grab", "gojek", "delivery", "antar", "layanan"] },
  { id: 15, keys: ["bundling", "mix", "campur", "paket", "isi campur", "aneka rasa", "kotak campur"] }
];

export const BAKPIA_PRODUCTS: Product[] = [
  {
    id: "bakpia-kh",
    name: "Bakpia Kacang Hijau Original",
    price: 45000,
    description: "Varian rasa kacang hijau asli legendaris yang manis, gurih, dan dipanggang segar setiap hari.",
    badge: "Legendaris"
  },
  {
    id: "bakpia-keju",
    name: "Bakpia Keju Spesial",
    price: 50000,
    description: "Nikmati lumeran parutan keju cheddar premium dengan sensasi gurih asin manis yang seimbang.",
    badge: "Terlaris"
  },
  {
    id: "bakpia-cokelat",
    name: "Bakpia Cokelat Premium",
    price: 50000,
    description: "Isian Belgian chocolate lumer yang melimpah. Favorit anak muda.",
    badge: "Premium"
  },
  {
    id: "bakpia-mix",
    name: "Bakpia Paket Mix / Campur",
    price: 55000,
    description: "Satu kotak isi campur (Kacang Hijau, Keju, Cokelat) untuk mencoba aneka kelezatan khas.",
    badge: "Rekomendasi"
  }
];

export default function App() {
  // Navigation, search, & accordion states
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedFAQId, setExpandedFAQId] = useState<number | null>(null);

  // Master View Mode Switcher
  const [appMode, setAppMode] = useState<"faq" | "checkout">("faq");

  // Shopping Cart & Order Checkout States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3 | 4>(1); 
  const [checkoutForm, setCheckoutForm] = useState<CheckoutDetails>({
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    shippingOption: "ojol",
    paymentMethod: "va",
    bankCode: "bca",
    ccNumber: "",
    ccHolder: "",
    ccExpiry: "",
    ccCvv: ""
  });

  const [paymentProgress, setPaymentProgress] = useState(0);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [orderReceipt, setOrderReceipt] = useState<{
    id: string;
    items: CartItem[];
    total: number;
    shippingFee: number;
    invoiceNumber: string;
    paymentCode: string; // VA number or CC auth code
    date: Date;
    details: CheckoutDetails;
  } | null>(null);

  // Chatbot states
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Halo Kak! Selamat datang di Toko Bakpia Pak Rahmat Semarang. 🌸\n\nSaya asisten virtual resmi Pak Rahmat. Saya bisa bantu menjawab aneka pertanyaan Anda mengenai lokasi, produk best seller, jam buka, metode pembayaran, hingga pesanan khusus.\n\nSilakan ajukan pertanyaan Anda langsung di bawah, atau klik daftar FAQ di sebelah kiri!",
      timestamp: new Date()
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Dynamic WIB Clock & Store Status States
  const [storeStatus, setStoreStatus] = useState({ isOpen: true, timeString: "" });

  // Sync scrolling in chat panel
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping]);

  // Live Semarang (WIB / UTC+7) Clock & Store Status
  useEffect(() => {
    const updateTime = () => {
      // Calculate UTC + 7 hours for WIB
      const utc = new Date().getTime() + (new Date().getTimezoneOffset() * 60000);
      const wibTime = new Date(utc + (3600000 * 7));

      const hours = wibTime.getHours();
      const minutes = wibTime.getMinutes();
      const day = wibTime.getDay(); // 0: Sunday, 1: Mon, ..., 6: Sat

      // Senin - Sabtu, 09.00 - 18.00 WIB
      const isOpenDay = day >= 1 && day <= 6;
      const isOpenTime = hours >= 9 && hours < 18;
      const isOpen = isOpenDay && isOpenTime;

      const formatNum = (n: number) => n.toString().padStart(2, '0');
      const timeString = `${formatNum(hours)}:${formatNum(minutes)} WIB`;

      setStoreStatus({ isOpen, timeString });
    };

    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  // Filter FAQs based on search input and active category
  const filteredFAQs = useMemo(() => {
    return FAQ_CATEGORIES.map(category => {
      // Filter items within category
      const matchedItems = category.items.filter(item => {
        const matchesSearch = 
          item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
      });

      return {
        ...category,
        items: matchedItems
      };
    }).filter(category => {
      // Filter empty categories out if search query is active
      const hasMatchedItems = category.items.length > 0;
      const matchesCategoryTab = activeCategory === "all" || category.id === activeCategory;
      return hasMatchedItems && matchesCategoryTab;
    });
  }, [searchQuery, activeCategory]);

  // Highlight helper for keyword matching
  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);
    return (
      <span>
        {parts.map((part, index) => 
          regex.test(part) ? (
            <mark key={index} className="bg-yellow-100 text-[#5A5A40] px-0.5 rounded font-bold">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  // Smart Offline Answer Parser & Trigger Matches
  const handleOfflineQueryMatch = (query: string): string | null => {
    const normalized = query.toLowerCase().replace(/[^\w\s]/g, " ");
    const words = normalized.split(/\s+/).filter(w => w.length > 2);
    
    if (words.length === 0) return null;

    let bestMatchId: number | null = null;
    let maxMatchScore = 0;

    KEYWORDS_MAPPING.forEach(mapping => {
      let score = 0;
      
      // Weight 1: Exact keyword matches
      mapping.keys.forEach(key => {
        if (normalized.includes(key)) {
          score += 4;
        }
      });

      // Weight 2: Query words overlap
      words.forEach(word => {
        mapping.keys.forEach(key => {
          if (key === word || key.includes(word)) {
            score += 2;
          }
        });
      });

      if (score > maxMatchScore) {
        maxMatchScore = score;
        bestMatchId = mapping.id;
      }
    });

    // Score threshold check to prevent false highlights
    if (bestMatchId !== null && maxMatchScore >= 3) {
      // Find the answer text
      for (const cat of FAQ_CATEGORIES) {
        const found = cat.items.find(item => item.id === bestMatchId);
        if (found) return found.answer;
      }
    }

    return null;
  };

  // Trigger Chat response workflow
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMsg]);
    setUserInput("");
    setIsTyping(true);

    // 1-second dynamic typing simulation
    setTimeout(async () => {
      // Step A: Parse and check if an offline FAQ answer is already in the dictionary
      const offlineAnswer = handleOfflineQueryMatch(textToSend);

      if (offlineAnswer) {
        const systemReply: Message = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: `Berikut adalah rujukan resmi dari kami:\n\n👉 "${offlineAnswer}"\n\nAda hal operasional atau pesanan lain yang bisa saya bantu, Kak?`,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, systemReply]);
        setIsTyping(false);
      } else {
        // Step B: Offline match failed. Try to fetch from server-side Gemini wrapper
        try {
          const apiHistory = chatMessages.concat(userMsg).map(m => ({
            role: m.role,
            text: m.text
          })).slice(-10); // limited payload size

          const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              message: textToSend,
              history: apiHistory
            })
          });

          if (response.ok) {
            const data = await response.json();
            
            // Check if server returned a normal response or had missing key fallback
            if (data.reply) {
              const assistantMsg: Message = {
                id: `assistant-${Date.now()}`,
                role: "assistant",
                text: data.reply,
                timestamp: new Date()
              };
              setChatMessages(prev => [...prev, assistantMsg]);
            } else {
              // Standard prompt fallback in case API returned empty
              throw new Error("Empty response");
            }
          } else {
            throw new Error("Server error");
          }
        } catch (error) {
          // STEP C: Strict requested fallback trigger!
          // "Maaf, saya belum mengerti pertanyaan Anda. Silakan coba lagi atau hubungi layanan pelanggan."
          const fallbackMsg: Message = {
            id: `fallback-${Date.now()}`,
            role: "assistant",
            text: "Maaf, saya belum mengerti pertanyaan Anda. Silakan coba lagi dengan kata kunci lain (seperti: lokasi, jam buka, best seller, harga) atau hubungi layanan pelanggan kami via WhatsApp secara langsung dengan menekan tombol hijau di bawah ini! 😊",
            timestamp: new Date()
          };
          setChatMessages(prev => [...prev, fallbackMsg]);
        } finally {
          setIsTyping(false);
        }
      }
    }, 1000);
  };

  // Pre-configured WhatsApp redirection link
  const openWhatsApp = () => {
    const textMsg = encodeURIComponent("Halo Admin Bakpia Pak Rahmat, saya ingin bertanya lebih lanjut mengenai menu varian hari ini.");
    window.open(`https://wa.me/6281234567890?text=${textMsg}`, "_blank");
  };

  const handleSuggestionClick = (question: string) => {
    handleSendMessage(question);
  };

  // Toast Trigger Helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Cart Management Functions
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        triggerToast(`Jumlah ${product.name} berhasil ditambahkan!`);
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      triggerToast(`${product.name} berhasil masuk keranjang!`);
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleDecreaseQty = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item => 
          item.product.id === productId 
            ? { ...item, quantity: item.quantity - 1 } 
            : item
        );
      }
      return prev.filter(item => item.product.id !== productId);
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    triggerToast("Item berhasil dihapus dari keranjang.");
  };

  const handleClearCart = () => {
    setCart([]);
    triggerToast("Keranjang belanja dikosongkan.");
  };

  // Dynamic calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }, [cart]);

  const shippingFee = useMemo(() => {
    if (cart.length === 0) return 0;
    return checkoutForm.shippingOption === "ojol" ? 15000 : 25000;
  }, [cart, checkoutForm.shippingOption]);

  const cartTotal = useMemo(() => {
    return cartSubtotal + shippingFee;
  }, [cartSubtotal, shippingFee]);

  // Format CC Number helper
  const handleCcNumberChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "").substring(0, 16);
    const parts = cleaned.match(/.{1,4}/g);
    const formatted = parts ? parts.join(" ") : cleaned;
    setCheckoutForm(prev => ({ ...prev, ccNumber: formatted }));
  };

  // Format Expiry MM/YY helper
  const handleCcExpiryChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "").substring(0, 4);
    if (cleaned.length >= 2) {
      setCheckoutForm(prev => ({ ...prev, ccExpiry: `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}` }));
    } else {
      setCheckoutForm(prev => ({ ...prev, ccExpiry: cleaned }));
    }
  };

  // Simulated virtual account and credit card validation + runner
  const handleStartPayment = (e: React.FormEvent) => {
    e.preventDefault();

    // Form validations
    if (!checkoutForm.customerName.trim()) {
      triggerToast("Mohon masukkan nama penerima!");
      return;
    }
    if (!checkoutForm.customerPhone.trim()) {
      triggerToast("Mohon masukkan nomor telepon/WA!");
      return;
    }
    if (!checkoutForm.customerAddress.trim()) {
      triggerToast("Mohon masukkan alamat lengkap pengiriman!");
      return;
    }

    if (checkoutForm.paymentMethod === "cc") {
      const cleanedCc = (checkoutForm.ccNumber || "").replace(/\s/g, "");
      if (cleanedCc.length < 16) {
        triggerToast("Nomor Kartu Kredit harus 16 digit!");
        return;
      }
      if (!(checkoutForm.ccExpiry || "").includes("/")) {
        triggerToast("Mohon masukkan format tanggal kedaluwarsa kartu yang benar (MM/YY)!");
        return;
      }
      if ((checkoutForm.ccCvv || "").length < 3) {
        triggerToast("CVV harus minimal 3 digit!");
        return;
      }
    }

    // Pass all validations! Now run the secure payment gateway simulations
    setIsProcessingPayment(true);
    setCheckoutStep(3);
    setPaymentProgress(0);

    const interval = setInterval(() => {
      setPaymentProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          
          // Generate simulated receipt
          const randomInvoice = `INV-${new Date().getFullYear()}${(new Date().getMonth()+1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
          let generatedCode = "";

          if (checkoutForm.paymentMethod === "va") {
            const prefix = checkoutForm.bankCode === "bca" ? "80012" : checkoutForm.bankCode === "mandiri" ? "88012" : checkoutForm.bankCode === "bni" ? "88521" : "80777";
            generatedCode = `${prefix}${checkoutForm.customerPhone.replace(/\D/g, "").slice(-8).padStart(8, "0")}${Math.floor(10 + Math.random() * 90)}`;
          } else {
            generatedCode = `CC-AUTH-${Math.floor(100000 + Math.random() * 900000)}`;
          }

          setOrderReceipt({
            id: `ord-${Date.now()}`,
            items: [...cart],
            total: cartTotal,
            shippingFee,
            invoiceNumber: randomInvoice,
            paymentCode: generatedCode,
            date: new Date(),
            details: { ...checkoutForm }
          });

          // Also inject a sweet companion message in the chatbot regarding this payment!
          setChatMessages(prev => [
            ...prev,
            {
              id: `chatbot-order-${Date.now()}`,
              role: "assistant",
              text: `🎉 Sobat Rahmat, terima kasih banyak! Simulasi pesanan Anda untuk *${checkoutForm.customerName}* telah berhasil diproses melalui pembayaran ${checkoutForm.paymentMethod === "va" ? `Virtual Account ${checkoutForm.bankCode?.toUpperCase()}` : "Kartu Kredit"}.\n\nNomor invoice Anda adalah *${randomInvoice}* dengan total tagihan *Rp ${cartTotal.toLocaleString("id-ID")}*.\n\nJika ini adalah pesanan riil, silakan koordinasikan dengan admin via WhatsApp di sebelah kanan untuk mempercepat verifikasi ya! 😊`,
              timestamp: new Date()
            }
          ]);

          setIsProcessingPayment(false);
          setCheckoutStep(4);
          return 100;
        }
        return prev + 10;
      });
    }, 250);
  };

  const handleResetCheckoutFlow = () => {
    setCart([]);
    setCheckoutStep(1);
    setCheckoutForm({
      customerName: "",
      customerPhone: "",
      customerAddress: "",
      shippingOption: "ojol",
      paymentMethod: "va",
      bankCode: "bca",
      ccNumber: "",
      ccHolder: "",
      ccExpiry: "",
      ccCvv: ""
    });
    setOrderReceipt(null);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    triggerToast("Disalin ke papan klip!");
  };

  const openReceiptWhatsApp = () => {
    if (!orderReceipt) return;
    const itemsList = orderReceipt.items.map(item => `- ${item.product.name} (x${item.quantity})`).join("\n");
    const testMsg = `Halo Admin Bakpia Pak Rahmat Semarang! Saya ingin mengonfirmasi pesanan simulasi saya:\n\n*Invoice:* ${orderReceipt.invoiceNumber}\n*Penerima:* ${orderReceipt.details.customerName}\n*Telepon:* ${orderReceipt.details.customerPhone}\n*Alamat:* ${orderReceipt.details.customerAddress}\n*Metode:* ${orderReceipt.details.paymentMethod === "va" ? `Virtual Account Bank ${orderReceipt.details.bankCode?.toUpperCase()}` : "Kartu Kredit (CC)"}\n*Item:*\n${itemsList}\n\n*Total Tagihan:* Rp ${orderReceipt.total.toLocaleString("id-ID")}\n*Status:* Lunas / Terbayar via aplikasi simulasi. Mohon diproses segera ya!`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(testMsg)}`, "_blank");
  };

  return (
    <div id="faq-app-container" className="min-h-screen bg-[#F8F5F1] text-[#3E3C38] font-sans antialiased flex flex-col">
      
      {/* Decorative top header accent */}
      <div className="bg-[#5A5A40] h-1.5 w-full" />

      {/* Main Container */}
      <div className="max-w-[1366px] mx-auto w-full px-4 sm:px-6 py-6 md:py-10 flex-grow flex flex-col gap-6 md:gap-8">
        
        {/* BRAND HEADER & SEARCH BAR */}
        <header className="flex flex-col md:flex-row md:items-end md:justify-between pb-6 border-b border-[#DCD7D0] gap-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-serif italic text-[#5A5A40]">Bakpia Pak Rahmat</span>
              <span className="bg-[#5A5A40]/10 text-[#5A5A40] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Semarang
              </span>
            </div>
            <p className="text-xs uppercase tracking-widest text-[#8C867E] font-semibold mt-1">
              Digital FAQ Assistant & Interactive Bento Panel
            </p>
          </div>

          {/* Quick Header Search Box & CTA */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <input
                id="search-faq-input"
                type="text"
                placeholder="Cari jawaban Anda..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white rounded-full pl-11 pr-4 py-3 border border-[#DCD7D0] focus:border-[#5A5A40] focus:outline-none text-sm text-[#3E3C38] font-medium shadow-sm"
              />
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-[#8C867E] opacity-60" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-3 text-[10px] uppercase tracking-wider font-bold text-[#8C867E] hover:text-[#5A5A40]"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              id="whatsapp-header-cta"
              onClick={openWhatsApp}
              className="bg-[#5A5A40] hover:bg-[#4A4A34] text-white rounded-full px-6 py-3 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              WhatsApp Admin
            </button>
          </div>
        </header>

        {/* VIEW MODE MASTER SWITCHER */}
        <div className="bg-[#EBE7E0] p-1.5 rounded-2xl flex flex-col sm:flex-row max-w-lg w-full mx-auto md:mx-0 border border-[#DCD7D0] gap-1">
          <button
            onClick={() => setAppMode("faq")}
            className={`flex-1 py-3 px-5 rounded-xl text-xs uppercase tracking-wider font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              appMode === "faq"
                ? "bg-[#5A5A40] text-white shadow-md"
                : "text-[#8C867E] hover:text-[#5A5A40] bg-transparent"
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            Panduan FAQ & Chat
          </button>
          <button
            onClick={() => {
              setAppMode("checkout");
              // Auto pre-populate cart with 2 original boxes if empty for immediate sandbox utility
              if (cart.length === 0) {
                setCart([{ product: BAKPIA_PRODUCTS[0], quantity: 2 }]);
              }
            }}
            className={`flex-1 py-3 px-5 rounded-xl text-xs uppercase tracking-wider font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              appMode === "checkout"
                ? "bg-[#5A5A40] text-white shadow-md"
                : "text-[#8C867E] hover:text-[#5A5A40] bg-transparent"
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            Simulasi Pesan & Checkout
          </button>
        </div>

        {/* Global Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 16 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-[#3E3C38] text-[#F8F5F1] text-xs font-bold px-6 py-3 rounded-full shadow-lg border border-white/10 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-grow">
          
          {/* LEFT PANEL: BENTO EXPLORER OR CHECKOUT FORMS */}
          <section className="col-span-1 lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
            
            {appMode === "faq" ? (
              <>
                {/* Category Filter Tabs */}
                <div className="flex flex-wrap gap-2 pb-1 overflow-x-auto scrollbar-none">
                  <button
                    onClick={() => setActiveCategory("all")}
                    className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                      activeCategory === "all"
                        ? "bg-[#5A5A40] text-white shadow-sm"
                        : "bg-white text-[#8C867E] border border-[#EBE7E0] hover:border-[#DCD7D0]"
                    }`}
                  >
                    Semua Kategori (15)
                  </button>
                  {FAQ_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold transition-all whitespace-nowrap cursor-pointer ${
                        activeCategory === cat.id
                          ? "bg-[#5A5A40] text-white shadow-sm"
                          : "bg-white text-[#8C867E] border border-[#EBE7E0] hover:border-[#DCD7D0]"
                      }`}
                    >
                      {cat.title}
                    </button>
                  ))}
                </div>

                {/* Empty Search States */}
                {filteredFAQs.length === 0 && (
                  <div className="bg-white rounded-[24px] border border-[#EBE7E0] p-12 text-center shadow-sm">
                    <HelpCircle className="w-12 h-12 text-[#8C867E] opacity-40 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-[#2D2A26] mb-1">Hasil pencarian kosong</h3>
                    <p className="text-sm text-[#8C867E] max-w-md mx-auto mb-6">
                      Tidak ditemukan jawaban untuk kata kunci "{searchQuery}". Silakan coba kata kunci lain atau kirimkan pertanyaan pada asisten chatbot di sebelah kanan.
                    </p>
                    <button
                      onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                      className="px-5 py-2.5 bg-[#F5F5F0] text-[#5A5A40] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#EAE7E0] transition-colors"
                    >
                      Reset Filter & Cari Ulang
                    </button>
                  </div>
                )}

                {/* Bento Grid Clusters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                  
                  {/* Category: Informasi Umum */}
                  {filteredFAQs.some(c => c.id === "umum-operasional") && (
                    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-[#EBE7E0] flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 bg-[#F5F5F0] rounded-xl flex items-center justify-center text-[#5A5A40]">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-base font-bold text-[#2D2A26]">Operasional & Lokasi</h2>
                          <p className="text-[10px] text-[#8C867E]">Kategori 1 — Informasi Umum</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4 flex-grow">
                        {filteredFAQs.find(c => c.id === "umum-operasional")?.items.map(faq => (
                          <div 
                            key={faq.id} 
                            className={`p-4 rounded-xl border transition-all ${
                              expandedFAQId === faq.id 
                                ? "bg-[#FDFCFB] border-[#5A5A40]/30 shadow-xs" 
                                : "bg-white border-[#F2EDE7] hover:border-[#DCD7D0]"
                            }`}
                          >
                            <button
                              onClick={() => setExpandedFAQId(expandedFAQId === faq.id ? null : faq.id)}
                              className="w-full flex items-start text-left justify-between gap-3 font-bold text-xs text-[#5A5A40] focus:outline-none"
                            >
                              <span>{highlightText(faq.question, searchQuery)}</span>
                              {expandedFAQId === faq.id ? (
                                <ChevronUp className="w-4 h-4 shrink-0 text-[#8C867E]" />
                              ) : (
                                <ChevronDown className="w-4 h-4 shrink-0 text-[#8C867E]" />
                              )}
                            </button>
                            <AnimatePresence initial={false}>
                              {expandedFAQId === faq.id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden mt-2"
                                >
                                  <p className="text-[11px] leading-relaxed text-[#6B665E] border-t border-[#F2EDE7] pt-2">
                                    {highlightText(faq.answer, searchQuery)}
                                  </p>
                                  <div className="flex justify-end mt-2 pt-1">
                                    <button
                                      onClick={() => handleSuggestionClick(`Tanya ${faq.question.toLowerCase()}`)}
                                      className="text-[9px] uppercase tracking-wider font-bold text-[#5A5A40] hover:underline flex items-center gap-1"
                                    >
                                      Tanyakan ke Chatbot →
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Category: Produk & Ketahanan */}
                  {filteredFAQs.some(c => c.id === "produk-ketahanan") && (
                    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-[#EBE7E0] flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 bg-[#F5F5F0] rounded-xl flex items-center justify-center text-[#5A5A40]">
                          <ShoppingBag className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-base font-bold text-[#2D2A26]">Menu & Ketahanan</h2>
                          <p className="text-[10px] text-[#8C867E]">Kategori 3 — Produk Best Seller</p>
                        </div>
                      </div>

                      <div className="bg-[#FDFCFB] border border-[#F2EDE7] p-3 rounded-xl mb-4">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Award className="w-3.5 h-3.5 text-amber-500" />
                          <span className="text-[10px] font-bold text-[#2D2A26] uppercase tracking-wider">Best Seller Resmi</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="px-2 py-0.5 bg-[#5A5A40]/10 text-[#5A5A40] text-[9px] font-bold rounded">Kacang Hijau</span>
                          <span className="px-2 py-0.5 bg-[#5A5A40]/10 text-[#5A5A40] text-[9px] font-bold rounded">Keju Spesial</span>
                          <span className="px-2 py-0.5 bg-[#5A5A40]/10 text-[#5A5A40] text-[9px] font-bold rounded">Cokelat Premium</span>
                        </div>
                      </div>
                      
                      <div className="space-y-4 flex-grow">
                        {filteredFAQs.find(c => c.id === "produk-ketahanan")?.items.map(faq => (
                          <div 
                            key={faq.id} 
                            className={`p-4 rounded-xl border transition-all ${
                              expandedFAQId === faq.id 
                                ? "bg-[#FDFCFB] border-[#5A5A40]/30 shadow-xs" 
                                : "bg-white border-[#F2EDE7] hover:border-[#DCD7D0]"
                            }`}
                          >
                            <button
                              onClick={() => setExpandedFAQId(expandedFAQId === faq.id ? null : faq.id)}
                              className="w-full flex items-start text-left justify-between gap-3 font-bold text-xs text-[#5A5A40] focus:outline-none"
                            >
                              <span>{highlightText(faq.question, searchQuery)}</span>
                              {expandedFAQId === faq.id ? (
                                <ChevronUp className="w-4 h-4 shrink-0 text-[#8C867E]" />
                              ) : (
                                <ChevronDown className="w-4 h-4 shrink-0 text-[#8C867E]" />
                              )}
                            </button>
                            <AnimatePresence initial={false}>
                              {expandedFAQId === faq.id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden mt-2"
                                >
                                  <p className="text-[11px] leading-relaxed text-[#6B665E] border-t border-[#F2EDE7] pt-2">
                                    {highlightText(faq.answer, searchQuery)}
                                  </p>
                                  <div className="flex justify-end mt-2 pt-1">
                                    <button
                                      onClick={() => handleSuggestionClick(faq.question)}
                                      className="text-[9px] uppercase tracking-wider font-bold text-[#5A5A40] hover:underline flex items-center gap-1"
                                    >
                                      Tanyakan ke Chatbot →
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Category: Pembayaran */}
                  {filteredFAQs.some(c => c.id === "pembayaran-promo") && (
                    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-[#EBE7E0] flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 bg-[#F5F5F0] rounded-xl flex items-center justify-center text-[#5A5A40]">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-base font-bold text-[#2D2A26]">Pembayaran & Diskon</h2>
                          <p className="text-[10px] text-[#8C867E]">Kategori 2 — Transaksi Aman</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4 flex-grow">
                        {filteredFAQs.find(c => c.id === "pembayaran-promo")?.items.map(faq => (
                          <div 
                            key={faq.id} 
                            className={`p-4 rounded-xl border transition-all ${
                              expandedFAQId === faq.id 
                                ? "bg-[#FDFCFB] border-[#5A5A40]/30 shadow-xs" 
                                : "bg-white border-[#F2EDE7] hover:border-[#DCD7D0]"
                            }`}
                          >
                            <button
                              onClick={() => setExpandedFAQId(expandedFAQId === faq.id ? null : faq.id)}
                              className="w-full flex items-start text-left justify-between gap-3 font-bold text-xs text-[#5A5A40] focus:outline-none"
                            >
                              <span>{highlightText(faq.question, searchQuery)}</span>
                              {expandedFAQId === faq.id ? (
                                <ChevronUp className="w-4 h-4 shrink-0 text-[#8C867E]" />
                              ) : (
                                <ChevronDown className="w-4 h-4 shrink-0 text-[#8C867E]" />
                              )}
                            </button>
                            <AnimatePresence initial={false}>
                              {expandedFAQId === faq.id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden mt-2"
                                >
                                  <p className="text-[11px] leading-relaxed text-[#6B665E] border-t border-[#F2EDE7] pt-2">
                                    {highlightText(faq.answer, searchQuery)}
                                  </p>
                                  <div className="flex justify-end mt-2 pt-1">
                                    <button
                                      onClick={() => handleSuggestionClick(faq.question)}
                                      className="text-[9px] uppercase tracking-wider font-bold text-[#5A5A40] hover:underline flex items-center gap-1"
                                    >
                                      Tanyakan ke Chatbot →
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Category: Pengiriman */}
                  {filteredFAQs.some(c => c.id === "pengiriman-lainnya") && (
                    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-[#EBE7E0] flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 bg-[#F5F5F0] rounded-xl flex items-center justify-center text-[#5A5A40]">
                          <Truck className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-base font-bold text-[#2D2A26]">Layanan Pengiriman</h2>
                          <p className="text-[10px] text-[#8C867E]">Kategori 4 — Ekspres Kota & Nasional</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4 flex-grow">
                        {filteredFAQs.find(c => c.id === "pengiriman-lainnya")?.items.map(faq => (
                          <div 
                            key={faq.id} 
                            className={`p-4 rounded-xl border transition-all ${
                              expandedFAQId === faq.id 
                                ? "bg-[#FDFCFB] border-[#5A5A40]/30 shadow-xs" 
                                : "bg-white border-[#F2EDE7] hover:border-[#DCD7D0]"
                            }`}
                          >
                            <button
                              onClick={() => setExpandedFAQId(expandedFAQId === faq.id ? null : faq.id)}
                              className="w-full flex items-start text-left justify-between gap-3 font-bold text-xs text-[#5A5A40] focus:outline-none"
                            >
                              <span>{highlightText(faq.question, searchQuery)}</span>
                              {expandedFAQId === faq.id ? (
                                <ChevronUp className="w-4 h-4 shrink-0 text-[#8C867E]" />
                              ) : (
                                <ChevronDown className="w-4 h-4 shrink-0 text-[#8C867E]" />
                              )}
                            </button>
                            <AnimatePresence initial={false}>
                              {expandedFAQId === faq.id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden mt-2"
                                >
                                  <p className="text-[11px] leading-relaxed text-[#6B665E] border-t border-[#F2EDE7] pt-2">
                                    {highlightText(faq.answer, searchQuery)}
                                  </p>
                                  <div className="flex justify-end mt-2 pt-1">
                                    <button
                                      onClick={() => handleSuggestionClick(faq.question)}
                                      className="text-[9px] uppercase tracking-wider font-bold text-[#5A5A40] hover:underline flex items-center gap-1"
                                    >
                                      Tanyakan ke Chatbot →
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sticky Real-Time Store Status Info Block (Aesthetic Solid Bento Card) */}
                  <div className="bg-[#5A5A40] text-white rounded-[24px] p-6 shadow-sm flex flex-col justify-between md:col-span-2">
                    <div className="flex items-center justify-between gap-6">
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-yellow-100" />
                        <span className="text-[11px] uppercase tracking-widest font-extrabold text-yellow-100">Status Toko Hari Ini</span>
                      </div>
                      <div className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider">
                        {storeStatus.timeString || "09:00 WIB"}
                      </div>
                    </div>

                    <div className="my-6">
                      {storeStatus.isOpen ? (
                        <div>
                          <p className="text-3xl font-serif italic mb-1 text-[#F8F5F1]">Sobat Rahmat, Kami Buka Sekarang!</p>
                          <p className="text-[11px] text-yellow-500 font-extrabold flex items-center gap-1.5 uppercase tracking-wide">
                            <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block animate-pulse" />
                            Freshly Baked Ready — Silakan berkunjung sd jam 18:00 WIB
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-3xl font-serif italic mb-1 text-[#F8F5F1]">Toko Sedang Tutup</p>
                          <p className="text-[11px] text-[#DCD7D0]">
                            Jam Operasional: Senin – Sabtu, pukul 09.00 – 18.00 WIB. Hari Minggu Tutup.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-white/20 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-widest text-white/70">
                      <span className="flex items-center gap-1">
                        📍 Semarang, Jawa Tengah
                      </span>
                      <span>WhatsApp CS standby 09:00 - 18:00 WIB</span>
                    </div>
                  </div>

                </div>
              </>
            ) : (
              <div className="flex flex-col gap-6">
                
                {/* STEP TRACKER BAR */}
                <div className="bg-white rounded-2xl p-4 border border-[#EBE7E0] shadow-sm flex items-center justify-between px-6">
                  {[
                    { step: 1, label: "Menu & Kirim" },
                    { step: 2, label: "Pembayaran" },
                    { step: 3, label: "Proses VA/CC" },
                    { step: 4, label: "Struk Sukses" }
                  ].map(s => (
                    <div key={s.step} className="flex items-center gap-1.5">
                      <div 
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold transition-all ${
                          checkoutStep === s.step
                            ? "bg-[#5A5A40] text-white ring-4 ring-[#5A5A40]/15"
                            : checkoutStep > s.step
                            ? "bg-emerald-600 text-white"
                            : "bg-[#F5F5F0] text-[#8C867E]"
                        }`}
                      >
                        {checkoutStep > s.step ? "✓" : s.step}
                      </div>
                      <span 
                        className={`text-[10px] uppercase tracking-wider font-extrabold hidden md:inline transition-all ${
                          checkoutStep === s.step ? "text-[#3E3C38]" : "text-[#8C867E]"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* STEP 1: SELECT PRODUCT CART AND DELIVERY INFO */}
                {checkoutStep === 1 && (
                  <div className="flex flex-col gap-6">
                    <div className="bg-white rounded-3xl p-6 border border-[#EBE7E0] shadow-sm space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-[#F2EDE7]">
                        <div>
                          <h3 className="text-base font-bold text-[#2D2A26] flex items-center gap-2">
                            <ShoppingCart className="w-5 h-5 text-[#5A5A40]" />
                            Pilih Varian Bakpia Terbaik
                          </h3>
                          <p className="text-[10.5px] text-[#8C867E] italic">Sesuaikan isi paket oleh-oleh Anda sesuka hati!</p>
                        </div>
                        {cart.length > 0 && (
                          <button
                            type="button"
                            onClick={handleClearCart}
                            className="text-[10px] font-bold text-red-500 uppercase tracking-wider hover:underline"
                          >
                            Hapus Semua
                          </button>
                        )}
                      </div>

                      {/* Product catalog grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {BAKPIA_PRODUCTS.map(product => {
                          const cartItem = cart.find(item => item.product.id === product.id);
                          const quantity = cartItem?.quantity || 0;
                          return (
                            <div 
                              key={product.id} 
                              className={`bg-white rounded-2xl p-4 border transition-all flex flex-col justify-between hover:scale-[1.01] ${
                                quantity > 0 
                                  ? "border-[#5A5A40] ring-1 ring-[#5A5A40] shadow-md"
                                  : "border-[#EBE7E0] hover:border-[#DCD7D0] shadow-xs"
                              }`}
                            >
                              <div>
                                <div className="flex justify-between items-center mb-1 bg-[#FDFCFB] p-1 px-2 rounded-lg">
                                  <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#5A5A40] bg-[#5A5A40]/10 px-1.5 py-0.5 rounded">
                                    {product.badge}
                                  </span>
                                  <span className="text-xs font-bold text-[#5A5A40]">
                                    Rp {product.price.toLocaleString("id-ID")}
                                  </span>
                                </div>
                                <h4 className="text-sm font-bold text-[#2D2A26] mt-1">{product.name}</h4>
                                <p className="text-[10.5px] leading-relaxed text-[#8C867E] line-clamp-2 mt-1">
                                  {product.description}
                                </p>
                              </div>

                              <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#F2EDE7] gap-2">
                                <span className="text-[10px] text-[#8C867E] uppercase font-bold tracking-wider">Kuantitas</span>
                                {quantity === 0 ? (
                                  <button
                                    type="button"
                                    onClick={() => handleAddToCart(product)}
                                    className="bg-[#5A5A40] hover:bg-[#4A4A34] text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 cursor-pointer transition-all active:scale-95 shadow-sm"
                                  >
                                    <Plus className="w-3 h-3" /> Tambah
                                  </button>
                                ) : (
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handleDecreaseQty(product.id)}
                                      className="bg-[#F5F5F0] hover:bg-[#EAE7E0] text-[#5A5A40] p-1 rounded-full cursor-pointer transition-all active:scale-90"
                                    >
                                      <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="text-xs font-extrabold text-[#2D2A26] w-5 text-center">
                                      {quantity}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => handleAddToCart(product)}
                                      className="bg-[#F5F5F0] hover:bg-[#EAE7E0] text-[#5A5A40] p-1 rounded-full cursor-pointer transition-all active:scale-90"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveFromCart(product.id)}
                                      className="text-red-500 hover:text-red-600 p-1 transition-colors"
                                      title="Buang"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* RECEIVER ADDRESS & COURIER COMPONENT */}
                    <div className="bg-white rounded-3xl p-6 border border-[#EBE7E0] shadow-sm space-y-4">
                      <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#3E3C38] flex items-center gap-2 pb-1.5 border-b border-[#F2EDE7]">
                        <Truck className="w-4.5 h-4.5 text-[#5A5A40]" />
                        Informasi Penerima & Delivery Pengiriman
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-extrabold text-[#8C867E] uppercase tracking-wider mb-1">
                            Nama Lengkap Penerima
                          </label>
                          <input
                            type="text"
                            required
                            value={checkoutForm.customerName}
                            onChange={(e) => setCheckoutForm(prev => ({ ...prev, customerName: e.target.value }))}
                            placeholder="Contoh: Budi Santoso"
                            className="w-full bg-[#F5F5F0] border border-[#EBE7E0] focus:border-[#5A5A40] rounded-xl px-3 py-2 text-xs focus:bg-white text-[#3E3C38] font-medium outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-extrabold text-[#8C867E] uppercase tracking-wider mb-1">
                            No. Telepon / WhatsApp (Aktif WA)
                          </label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-2 text-xs font-bold text-[#8C867E]">+62</span>
                            <input
                              type="tel"
                              required
                              value={checkoutForm.customerPhone}
                              onChange={(e) => setCheckoutForm(prev => ({ ...prev, customerPhone: e.target.value.replace(/\D/g, "") }))}
                              placeholder="812345678"
                              className="w-full bg-[#F5F5F0] border border-[#EBE7E0] focus:border-[#5A5A40] rounded-xl pl-12 pr-3 py-2 text-xs focus:bg-white text-[#3E3C38] font-mono outline-none transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-extrabold text-[#8C867E] uppercase tracking-wider mb-1.5">
                          Metode Kurir / Delivery
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setCheckoutForm(prev => ({ ...prev, shippingOption: "ojol" }))}
                            className={`p-3.5 rounded-2xl border flex flex-col items-start gap-1 text-left cursor-pointer transition-all ${
                              checkoutForm.shippingOption === "ojol"
                                ? "bg-[#5A5A40]/10 border-[#5A5A40] text-[#5A5A40] shadow-xs"
                                : "bg-[#FDFCFB] border-[#EBE7E0] text-[#8C867E] hover:border-[#DCD7D0]"
                            }`}
                          >
                            <span className="text-xs font-bold text-[#2D2A26] flex items-center gap-1.5 font-serif italic">
                              🛵 Ojek Online (Grab/Gojek)
                            </span>
                            <span className="text-[10px] mt-0.5 text-[#5A5A40] font-extrabold">Biaya flat: Rp 15.000</span>
                            <span className="text-[9px] text-[#8C867E]">Khusus dalam kota Semarang (Langsung Panas)</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setCheckoutForm(prev => ({ ...prev, shippingOption: "ekspedisi" }))}
                            className={`p-3.5 rounded-2xl border flex flex-col items-start gap-1 text-left cursor-pointer transition-all ${
                              checkoutForm.shippingOption === "ekspedisi"
                                ? "bg-[#5A5A40]/10 border-[#5A5A40] text-[#5A5A40] shadow-xs"
                                : "bg-[#FDFCFB] border-[#EBE7E0] text-[#8C867E] hover:border-[#DCD7D0]"
                            }`}
                          >
                            <span className="text-xs font-bold text-[#2D2A26] flex items-center gap-1.5 font-serif italic">
                              📦 JNE Yes / TIKI Kilat (Sehari Sampai)
                            </span>
                            <span className="text-[10px] mt-0.5 text-[#5A5A40] font-extrabold">Biaya estimasi: Rp 25.000</span>
                            <span className="text-[9px] text-[#8C867E]">Khusus luar kota / nasional expres agar awet</span>
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-extrabold text-[#8C867E] uppercase tracking-wider mb-1">
                          Alamat Lengkap Pengiriman
                        </label>
                        <textarea
                          rows={2}
                          required
                          value={checkoutForm.customerAddress}
                          onChange={(e) => setCheckoutForm(prev => ({ ...prev, customerAddress: e.target.value }))}
                          placeholder="Jalan, RT/RW, Komplek, Kelurahan, Kecamatan, Kota & Kode Pos..."
                          className="w-full bg-[#F5F5F0] border border-[#EBE7E0] focus:border-[#5A5A40] rounded-xl px-3 py-2 text-xs focus:bg-white text-[#3E3C38] font-medium outline-none transition-all resize-none"
                        />
                      </div>
                    </div>

                    {/* INVOICE TOTALING PANEL */}
                    <div className="bg-[#EBE7E0] rounded-[24px] p-6 border border-[#DCD7D0] flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#8C867E]">Ringkasan Total Simulasi Belanja</span>
                        <h4 className="text-2xl font-serif italic text-[#5A5A40] font-extrabold mt-0.5">
                          Rp {cartTotal.toLocaleString("id-ID")}
                        </h4>
                        <p className="text-[10px] text-[#6B665E] leading-normal font-medium mt-1">
                          Subtotal menu: Rp {cartSubtotal.toLocaleString("id-ID")} • Pengiriman: Rp {shippingFee.toLocaleString("id-ID")}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={cart.length === 0}
                        onClick={() => {
                          if (!checkoutForm.customerName.trim() || !checkoutForm.customerPhone.trim() || !checkoutForm.customerAddress.trim()) {
                            triggerToast("Harap isi Nama Lengkap, No. HP, dan Alamat Pengiriman!");
                            return;
                          }
                          setCheckoutStep(2);
                        }}
                        className="w-full sm:w-auto bg-[#5A5A40] hover:bg-[#4A4A34] disabled:opacity-45 text-white rounded-full px-8 py-3.5 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold shadow-md transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
                      >
                        Lanjut ke Pembayaran
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                )}

                {/* STEP 2: PAYMENT METHOD CONFIGURATOR */}
                {checkoutStep === 2 && (
                  <form onSubmit={handleStartPayment} className="flex flex-col gap-6">
                    <div className="bg-white rounded-3xl p-6 border border-[#EBE7E0] shadow-sm space-y-4">
                      
                      {/* Step Header */}
                      <div className="flex items-center gap-3.5 pb-3 border-b border-[#F2EDE7]">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep(1)}
                          className="w-8 h-8 rounded-full bg-white hover:bg-[#F5F5F0] border border-[#DCD7D0] flex items-center justify-center cursor-pointer text-[#5A5A40]"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                        <div>
                          <h3 className="text-base font-bold text-[#2D2A26]">Pilih Kanal Transaksi</h3>
                          <p className="text-[10px] text-[#8C867E] italic">Silakan pilih simulasi Virtual Account atau Kartu Kredit</p>
                        </div>
                      </div>

                      {/* Payment switch */}
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => setCheckoutForm(prev => ({ ...prev, paymentMethod: "va" }))}
                          className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-center gap-2 cursor-pointer transition-all ${
                            checkoutForm.paymentMethod === "va"
                              ? "bg-[#5A5A40] text-white border-transparent shadow-md"
                              : "bg-[#FDFCFB] text-[#8C867E] border-[#EBE7E0] hover:border-[#DCD7D0]"
                          }`}
                        >
                          <Landmark className="w-4.5 h-4.5" />
                          <span className="text-[11px] uppercase tracking-wider font-extrabold text-center">Transfer Virtual Account</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setCheckoutForm(prev => ({ ...prev, paymentMethod: "cc" }))}
                          className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-center gap-2 cursor-pointer transition-all ${
                            checkoutForm.paymentMethod === "cc"
                              ? "bg-[#5A5A40] text-white border-transparent shadow-md"
                              : "bg-[#FDFCFB] text-[#8C867E] border-[#EBE7E0] hover:border-[#DCD7D0]"
                          }`}
                        >
                          <CreditCard className="w-4.5 h-4.5" />
                          <span className="text-[11px] uppercase tracking-wider font-extrabold text-center">Kartu Kredit / CC</span>
                        </button>
                      </div>

                      {/* PAYMENT OPTION A: VIRTUAL ACCOUNT TRANSFER */}
                      {checkoutForm.paymentMethod === "va" && (
                        <div className="space-y-4 pt-2">
                          <div>
                            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#8C867E] block mb-2">
                              Pilih Layanan Bank Rekanan
                            </span>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {[
                                { code: "bca", name: "BCA Virtual Account", label: "Bank BCA" },
                                { code: "mandiri", name: "Mandiri Virtual Account", label: "Bank Mandiri" },
                                { code: "bni", name: "BNI Virtual Account", label: "Bank BNI" },
                                { code: "bri", name: "BRI Virtual Account", label: "Bank BRI" }
                              ].map(bank => (
                                <button
                                  key={bank.code}
                                  type="button"
                                  onClick={() => setCheckoutForm(prev => ({ ...prev, bankCode: bank.code }))}
                                  className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-all text-center ${
                                    checkoutForm.bankCode === bank.code
                                      ? "bg-[#5A5A40]/10 border-[#5A5A40] text-[#5A5A40] font-extrabold scale-102 shadow-xs"
                                      : "bg-[#FDFCFB] border-[#EBE7E0] text-[#8C867E] hover:border-[#DCD7D0]"
                                  }`}
                                >
                                  <Landmark className="w-5 h-5 text-[#5A5A40]" />
                                  <span className="text-xs font-extrabold uppercase tracking-wide">{bank.label}</span>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-[#F5F5F0] rounded-2xl border border-[#EBE7E0] flex items-start gap-2.5 text-[11px] leading-relaxed text-[#6B665E]">
                            <ShieldCheck className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                            <p>Sistem Simulasi Gateway akan otomatis menerbitkan **Kode Pembayaran VA Unik** yang tersinkron otomatis untuk nomor handphone penerima Anda. Tidak perlu upload bukti transfer fisik.</p>
                          </div>
                        </div>
                      )}

                      {/* PAYMENT OPTION B: CREDIT CARD SIMULATOR COMPONENT */}
                      {checkoutForm.paymentMethod === "cc" && (
                        <div className="space-y-5 pt-2">
                          
                          {/* Aesthetic physical card mockup */}
                          <div className="relative w-full max-w-[340px] h-48 mx-auto bg-gradient-to-br from-[#3E3C38] to-[#201F1D] rounded-3xl p-5 shadow-lg text-white flex flex-col justify-between overflow-hidden border border-white/10">
                            
                            {/* Accent graphics elements */}
                            <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/5 skew-x-12 -translate-y-6" />
                            <div className="absolute left-6 top-8 w-11 h-8 bg-amber-400/20 border border-amber-300/30 rounded" /> {/* Simulated core gold chip */}

                            <div className="flex justify-between items-start z-10">
                              <span className="font-serif italic text-sm tracking-wider text-yellow-100 font-bold">Rahmat Exclusive Card</span>
                              <span className="text-[9px] font-mono border border-white/20 rounded px-1.5 py-0.5 bg-white/10">PREMIUM CREDIT</span>
                            </div>

                            <div className="my-3 z-10">
                              <p className="font-mono text-base tracking-widest text-center text-white/95">
                                {checkoutForm.ccNumber || "•••• •••• •••• ••••"}
                              </p>
                            </div>

                            <div className="flex justify-between items-end z-10">
                              <div>
                                <p className="text-[8px] uppercase tracking-widest text-white/50">Cardholder Name</p>
                                <p className="font-mono text-xs uppercase tracking-wide truncate max-w-[140px]">
                                  {checkoutForm.ccHolder || "NAMA PEMEGANG"}
                                </p>
                              </div>
                              <div>
                                <p className="text-[8px] uppercase tracking-widest text-white/50">Expires</p>
                                <p className="font-mono text-xs tracking-wider">
                                  {checkoutForm.ccExpiry || "MM/YY"}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Inputs fields */}
                          <div className="space-y-4 max-w-md mx-auto">
                            <div>
                              <label className="block text-[10px] font-bold text-[#8C867E] uppercase tracking-wider mb-1">
                                Nomor Kartu Kredit (16 Digit)
                              </label>
                              <div className="relative">
                                <input
                                  type="text"
                                  required
                                  value={checkoutForm.ccNumber}
                                  onChange={(e) => handleCcNumberChange(e.target.value)}
                                  placeholder="4123 4567 8901 2345"
                                  className="w-full bg-[#F5F5F0] border border-[#EBE7E0] focus:border-[#5A5A40] rounded-xl px-3 py-2 text-xs focus:bg-white text-[#3E3C38] font-mono outline-none transition-all"
                                />
                                <CreditCard className="absolute right-3.5 top-2.5 w-4 h-4 text-[#8C867E]" />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold text-[#8C867E] uppercase tracking-wider mb-1">
                                Nama Pemegang Kartu (Sesuai Kartu)
                              </label>
                              <input
                                type="text"
                                required
                                value={checkoutForm.ccHolder}
                                onChange={(e) => setCheckoutForm(prev => ({ ...prev, ccHolder: e.target.value }))}
                                placeholder="CONTOH: BUDI SANTOSO"
                                className="w-full bg-[#F5F5F0] border border-[#EBE7E0] focus:border-[#5A5A40] rounded-xl px-3 py-2 text-xs focus:bg-white text-[#3E3C38] font-medium outline-none transition-all uppercase"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-[10px] font-bold text-[#8C867E] uppercase tracking-wider mb-1">
                                  Masa Berlaku (MM/YY)
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={checkoutForm.ccExpiry}
                                  onChange={(e) => handleCcExpiryChange(e.target.value)}
                                  placeholder="12/28"
                                  className="w-full bg-[#F5F5F0] border border-[#EBE7E0] focus:border-[#5A5A40] rounded-xl px-3 py-2 text-xs focus:bg-white text-[#3E3C38] font-mono outline-none transition-all"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-[#8C867E] uppercase tracking-wider mb-1">
                                  Kode CVV (3 Angka)
                                </label>
                                <input
                                  type="password"
                                  required
                                  maxLength={3}
                                  value={checkoutForm.ccCvv}
                                  onChange={(e) => setCheckoutForm(prev => ({ ...prev, ccCvv: e.target.value.replace(/\D/g, "").substring(0, 3) }))}
                                  placeholder="•••"
                                  className="w-full bg-[#F5F5F0] border border-[#EBE7E0] focus:border-[#5A5A40] rounded-xl px-3 py-2 text-xs focus:bg-white text-[#3E3C38] font-mono outline-none transition-all"
                                />
                              </div>
                            </div>

                            <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-[10px] leading-relaxed text-[#5A5A40] flex items-center gap-2">
                              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                              <span>Keamanan data dijamin standar PCI-DSS. Kode CC disimulasikan secara luring lunas.</span>
                            </div>

                          </div>
                        </div>
                      )}

                    </div>

                    {/* Step 2 CTA bottom bar */}
                    <div className="bg-[#EBE7E0] rounded-[24px] p-6 border border-[#DCD7D0] flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#8C867E]">Total Tagihan Transaksi</span>
                        <h4 className="text-xl font-serif italic text-[#5A5A40] font-extrabold">
                          Rp {cartTotal.toLocaleString("id-ID")}
                        </h4>
                      </div>
                      <div className="flex gap-2.5 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep(1)}
                          className="flex-1 sm:flex-none py-3 px-6 rounded-full text-xs uppercase tracking-widest font-extrabold bg-white hover:bg-[#F2EDE7] border border-[#DCD7D0] text-[#5A5A40] cursor-pointer"
                        >
                          Sebelumnya
                        </button>
                        <button
                          type="submit"
                          className="flex-1 sm:flex-none py-3 px-8 rounded-full text-xs uppercase tracking-widest font-extrabold bg-[#5A5A40] hover:bg-[#4A4A34] text-white shadow-md active:scale-95 cursor-pointer"
                        >
                          Bayar Lunas (Simulasi)
                        </button>
                      </div>
                    </div>

                  </form>
                )}

                {/* STEP 3: PAYMENT GATEWAY INTERACTIVE PROGRESS */}
                {checkoutStep === 3 && (
                  <div className="bg-white rounded-3xl p-8 border border-[#EBE7E0] shadow-md text-center space-y-6">
                    <div className="w-16 h-16 bg-[#5A5A40]/10 rounded-full flex items-center justify-center mx-auto text-[#5A5A40] animate-pulse">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold uppercase text-[#2D2A26] tracking-wide">Memproses Transaksi Secure Sandbox</h3>
                      <p className="text-xs text-[#8C867E] max-w-sm mx-auto mt-1 leading-relaxed">
                        Sistem kami tengah mensimulasikan negosiasi data dengan gerbang clearing {checkoutForm.paymentMethod === "va" ? `Virtual Account Bank ${checkoutForm.bankCode?.toUpperCase()}` : "Credit Card Gateway"}.
                      </p>
                    </div>

                    {/* Progress slider bar */}
                    <div className="max-w-md mx-auto space-y-2 pt-2">
                      <div className="w-full bg-[#F5F5F0] rounded-full h-2.5 overflow-hidden border border-[#EBE7E0]">
                        <div 
                          className="bg-emerald-600 h-full rounded-full transition-all duration-300" 
                          style={{ width: `${paymentProgress}%` }}
                        />
                      </div>
                      <div className="flex justify-between items-center text-[9px] font-extrabold text-[#8C867E] tracking-widest">
                        <span>SANDBOX CERTIFIED CONNECTION</span>
                        <span>{paymentProgress}%</span>
                      </div>
                    </div>

                    {/* Simulation detail log outputs */}
                    <div className="p-4 bg-[#FDFCFB] border border-[#F2EDE7] rounded-2xl max-w-sm mx-auto font-mono text-[10px] text-[#6B665E] space-y-1.5 text-left">
                      <p className="text-emerald-600">✓ [SUCCESS] Handshake SSL aman diselesaikan</p>
                      {paymentProgress >= 20 && (
                        <p className="text-emerald-600">
                          ✓ [SUCCESS] Deteksi routing {checkoutForm.paymentMethod === "va" ? `bank ${checkoutForm.bankCode?.toUpperCase()}` : "jaringan CC"} selesai
                        </p>
                      )}
                      {paymentProgress >= 50 && (
                        <p className="text-emerald-600">✓ [SUCCESS] Payload data terenkripsi AES-256 selesai</p>
                      )}
                      {paymentProgress >= 80 && (
                        <p className="text-emerald-600">✓ [SUCCESS] Otorisasi transfer dana sandbox disetujui</p>
                      )}
                      {paymentProgress >= 100 && (
                        <p className="text-amber-600 animate-pulse">⚡ [RUNNING] Mencetak struk bukti lunas...</p>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 4: RETRO CLASSIC STORE RECEIPT SUCCESS */}
                {checkoutStep === 4 && (
                  <div className="bg-white rounded-3xl p-6 border border-[#EBE7E0] shadow-md space-y-6">
                    
                    {/* Stamp */}
                    <div className="text-center space-y-1">
                      <div className="w-12 h-12 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold font-serif italic text-[#2D2A26] tracking-wide">Transaksi Lunas!</h3>
                      <p className="text-[10px] text-emerald-600 font-extrabold uppercase tracking-widest">
                        Bukti Pembayaran Sukses Diterbitkan
                      </p>
                    </div>

                    {/* Receipt Sheet component with vintage dashed border styles */}
                    <div className="border-t-2 border-b-2 border-dashed border-[#DCD7D0] py-5 px-1 space-y-4">
                      
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#8C867E] font-bold uppercase tracking-wider text-[9px]">Nomor Invoice</span>
                        <span className="font-mono font-extrabold text-[#3E3C38]">{orderReceipt?.invoiceNumber}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#8C867E] font-bold uppercase tracking-wider text-[9px]">Waktu Transaksi</span>
                        <span className="font-bold text-[#3E3C38]">{orderReceipt?.date.toLocaleString("id-ID")}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#8C867E] font-bold uppercase tracking-wider text-[9px]">Kanal Pembayaran</span>
                        <span className="font-bold text-[#3E3C38] uppercase">
                          {orderReceipt?.details.paymentMethod === "va" 
                            ? `Virtual Account ${orderReceipt.details.bankCode?.toUpperCase()}` 
                            : "Kartu Kredit CC"}
                        </span>
                      </div>

                      {/* Purchased products block */}
                      <div className="pt-4 border-t border-[#F2EDE7] space-y-2.5">
                        <span className="text-[9px] font-extrabold text-[#8C867E] uppercase tracking-wider block">Rincian Paket Oleh-Oleh</span>
                        {orderReceipt?.items.map(cartItem => (
                          <div key={cartItem.product.id} className="flex justify-between text-xs">
                            <span className="text-[#3E3C38] font-semibold">
                              {cartItem.product.name} <span className="text-[#8C867E] font-mono text-[10px] bg-[#F5F5F0] px-1 rounded">x{cartItem.quantity}</span>
                            </span>
                            <span className="font-bold text-[#3E3C38]">
                              Rp {(cartItem.product.price * cartItem.quantity).toLocaleString("id-ID")}
                            </span>
                          </div>
                        ))}
                        
                        <div className="flex justify-between text-xs pt-1.5 border-t border-[#F2EDE7]/60">
                          <span className="text-[#8C867E]">Ongkos Kirim ({orderReceipt?.details.shippingOption === "ojol" ? "Ojol Semarang" : "Nasional Kilat"})</span>
                          <span className="font-bold text-[#3E3C38]">
                            Rp {orderReceipt?.shippingFee.toLocaleString("id-ID")}
                          </span>
                        </div>
                      </div>

                      {/* Big total */}
                      <div className="pt-4 border-t-2 border-dashed border-[#DCD7D0] flex justify-between items-center">
                        <span className="font-serif italic text-base text-[#5A5A40] font-bold">Total Pembayaran (Lunas)</span>
                        <span className="font-serif text-lg font-extrabold text-[#5A5A40]">
                          Rp {orderReceipt?.total.toLocaleString("id-ID")}
                        </span>
                      </div>
                    </div>

                    {/* Payment success visual detail blocks */}
                    {orderReceipt?.details.paymentMethod === "va" && (
                      <div className="bg-[#FDFCFB] border border-[#F2EDE7] rounded-2xl p-4 text-center space-y-1">
                        <span className="text-[10px] text-[#8C867E] font-extrabold uppercase tracking-wide">
                          Nomor Virtual Account {orderReceipt?.details.bankCode?.toUpperCase()} Anda
                        </span>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <span className="font-mono text-base font-extrabold text-[#5A5A40] tracking-wider">
                            {orderReceipt?.paymentCode}
                          </span>
                          <button 
                            onClick={() => copyToClipboard(orderReceipt?.paymentCode || "")}
                            className="p-1 px-2.5 bg-white text-[#5A5A40] border border-[#EBE7E0] hover:border-[#DCD7D0] rounded-lg cursor-pointer transition-colors text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1"
                            title="Salin Code VA"
                          >
                            <Copy className="w-3 h-3" /> Salin
                          </button>
                        </div>
                        <p className="text-[9.5px] text-[#8C867E] leading-normal pt-1 bg-[#F5F5F0] p-1.5 rounded-lg mt-2 font-mono">
                          STATUS: [SIMULATED SUCCESS] Pembayaran Transfer Sukses Dibukukan
                        </p>
                      </div>
                    )}

                    {orderReceipt?.details.paymentMethod === "cc" && (
                      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 text-center">
                        <span className="text-[10px] text-[#5A5A40] font-bold uppercase tracking-wider block">Otorisasi Finansial Berhasil</span>
                        <p className="font-mono text-sm font-bold text-emerald-800 tracking-wide mt-1">
                          {orderReceipt?.paymentCode}
                        </p>
                        <p className="text-[10px] text-[#5A5A40] opacity-80 mt-1 leading-normal">
                          Deteksi keaslian kartu berlogo Visa/Mastercard disetujui. Simulasi pengeluaran dana sukses.
                        </p>
                      </div>
                    )}

                    {/* Operational CTAs */}
                    <div className="space-y-2 pt-2">
                      <button
                        onClick={openReceiptWhatsApp}
                        className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full py-3 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-extrabold shadow-md transition-all active:scale-95 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        Kirim Struk WA ke Admin Pak Rahmat
                      </button>
                      <button
                        onClick={handleResetCheckoutFlow}
                        className="w-full bg-[#5A5A40] hover:bg-[#4A4A34] text-white rounded-full py-3 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-extrabold shadow-md transition-all active:scale-95 cursor-pointer"
                      >
                        Buat Simulasi Pesanan Baru
                      </button>
                    </div>

                  </div>
                )}

              </div>
            )}
            
          </section>

          {/* RIGHT PANEL: INTERACTIVE CHATBOT PANEL */}
          <section className="col-span-1 lg:col-span-5 xl:col-span-4 flex flex-col bg-white rounded-[32px] p-5 shadow-md border border-[#EBE7E0] h-[650px] lg:h-auto">
            
            {/* Chatbot Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#F2EDE7] mb-3">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-10 h-10 bg-[#5A5A40] text-yellow-100 rounded-full flex items-center justify-center font-bold font-serif text-lg">
                    R
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                </div>
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#3E3C38]">Asisten Bakpia Rahmat</h3>
                  <p className="text-[10px] text-green-600 font-bold flex items-center gap-1">
                    Aktif Menjawab • Online
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  setChatMessages([
                    {
                      id: `welcome-${Date.now()}`,
                      role: "assistant",
                      text: "Halo Kak! Chatbot telah diatur ulang. Silakan ajukan pertanyaan seputar Bakpia Pak Rahmat di Semarang. 😊",
                      timestamp: new Date()
                    }
                  ]);
                }}
                className="p-1 px-2 hover:bg-[#F5F5F0] rounded-md text-[10px] font-extrabold text-[#8C867E] hover:text-[#5A5A40] border border-transparent hover:border-[#EBE7E0] transition-colors"
                title="Reset Chat"
              >
                Reset
              </button>
            </div>

            {/* Chat Messages Log Area */}
            <div className="flex-grow overflow-y-auto pr-1 space-y-4 mb-3" style={{ maxHeight: "400px" }}>
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[9px] font-bold text-[#8C867E]">
                      {msg.role === "user" ? "Anda" : "Asisten Pak Rahmat"}
                    </span>
                    <span className="text-[8px] text-[#A09A92]">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed max-w-[85%] whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-[#5A5A40] text-white rounded-br-none"
                        : "bg-[#F5F5F0] text-[#3E3C38] rounded-bl-none border border-[#EBE7E0]"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col items-start">
                  <span className="text-[9px] font-bold text-[#8C867E] mb-1">Menulis jawaban...</span>
                  <div className="bg-[#F5F5F0] text-[#8C867E] p-3 rounded-2xl rounded-bl-none text-xs flex items-center gap-1 border border-[#EBE7E0]">
                    <span className="w-1.5 h-1.5 bg-[#8C867E] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#8C867E] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#8C867E] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* QUICK SUGGESTIONS CAROUSEL */}
            <div className="border-t border-[#F2EDE7] pt-2 mb-2">
              <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#8C867E] block mb-1">
                Saran Pertanyaan Cepat:
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-[80px] overflow-y-auto pb-1">
                <button
                  onClick={() => handleSuggestionClick("Di mana lokasi tokonya?")}
                  className="bg-[#F5F5F0] hover:bg-[#EAE7E0] px-2.5 py-1 rounded text-[10px] text-[#5A5A40] font-medium transition-colors text-left"
                >
                  📍 Lokasi Semarang
                </button>
                <button
                  onClick={() => handleSuggestionClick("Berapa lama bakpia ini tahan?")}
                  className="bg-[#F5F5F0] hover:bg-[#EAE7E0] px-2.5 py-1 rounded text-[10px] text-[#5A5A40] font-medium transition-colors text-left"
                >
                  ⏳ Ketahanan Simpan
                </button>
                <button
                  onClick={() => handleSuggestionClick("Apa produk best seller?")}
                  className="bg-[#F5F5F0] hover:bg-[#EAE7E0] px-2.5 py-1 rounded text-[10px] text-[#5A5A40] font-medium transition-colors text-left"
                >
                  ⭐️ Varian Best Seller
                </button>
                <button
                  onClick={() => handleSuggestionClick("Metode pembayaran apa saja?")}
                  className="bg-[#F5F5F0] hover:bg-[#EAE7E0] px-2.5 py-1 rounded text-[10px] text-[#5A5A40] font-medium transition-colors text-left"
                >
                  💳 QRIS / EDC kartu
                </button>
                <button
                  onClick={() => handleSuggestionClick("Apakah produknya halal?")}
                  className="bg-[#F5F5F0] hover:bg-[#EAE7E0] px-2.5 py-1 rounded text-[10px] text-[#5A5A40] font-medium transition-colors text-left"
                >
                  ✅ Kehalalan Produk
                </button>
              </div>
            </div>

            {/* Chat Input Area */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(userInput);
              }}
              className="flex items-center gap-2"
            >
              <input
                id="chatbot-input-field"
                type="text"
                placeholder="Ketik pertanyaan Anda..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                disabled={isTyping}
                className="flex-grow bg-[#F5F5F0] rounded-xl px-4 py-3 border border-transparent focus:border-[#5A5A40] focus:outline-none focus:bg-white text-xs text-[#3E3C38] font-medium transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!userInput.trim() || isTyping}
                className="bg-[#5A5A40] hover:bg-[#4A4A34] active:scale-95 text-white p-3 rounded-xl flex items-center justify-center transition-all disabled:opacity-40 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-2 text-center">
              <span className="text-[9px] text-[#8C867E]">
                Atau langsung tanya admin via{" "}
                <button 
                  type="button"
                  onClick={openWhatsApp} 
                  className="text-green-600 font-bold underline hover:text-green-700"
                >
                  WhatsApp Toko Resmi
                </button>
              </span>
            </div>

          </section>

        </div>

        {/* METRICS / STATS BAR */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4">
          <div className="bg-white rounded-2xl p-4 border border-[#EBE7E0] shadow-2xs text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#8C867E] mb-1">Status Kehalalan</p>
            <p className="text-lg font-serif italic text-[#5A5A40] flex items-center justify-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              100% Halal
            </p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#EBE7E0] shadow-2xs text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#8C867E] mb-1">Bahan Tambahan</p>
            <p className="text-lg font-serif italic text-[#5A5A40]">Tanpa Pengawet</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#EBE7E0] shadow-2xs text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#8C867E] mb-1">Pariwisata Edukasi</p>
            <p className="text-lg font-serif italic text-[#5A5A40]">Workshop Tersedia</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#EBE7E0] shadow-2xs text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#8C867E] mb-1">Rekomendasi Pre-Order</p>
            <p className="text-lg font-serif italic text-[#5A5A40]">H-2 Acara Besar</p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-[#DCD7D0] pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest font-bold text-[#8C867E] gap-4">
          <p>© 2026 Bakpia Pak Rahmat Semarang — Oleh-oleh Khas Kota Atlas</p>
          <div className="flex gap-6">
            <span className="hover:text-[#5A5A40] cursor-pointer">Instagram: @bakpiapakrahamat</span>
            <span className="hover:text-[#5A5A40] cursor-pointer font-mono text-[9px]">UTC-7 TIME SYSTEM</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
