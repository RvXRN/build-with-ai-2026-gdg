import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client server-side with user-agent
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey || "dummy_key", // Fallback to avoid error on creation, will handle gracefully in route
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  const SYSTEM_INSTRUCTION = `Anda adalah Asisten Virtual cerdas resmi dari "Toko Bakpia Pak Rahmat Semarang".
Tugas Anda adalah membantu menjawab pertanyaan pelanggan dengan ramah, hangat, sopan, dan jelas dalam bahasa Indonesia yang komunikatif.

Toko kami barus saja meluncurkan fitur "Pesan & Bayar (Checkout Sandbox)" interaktif di panel utama sebelah kiri! Pelanggan dapat mensimulasikan penambahan bakpia ke keranjang, memilih kurir, dan mencoba simulasi checkout menggunakan Bank Virtual Account (BCA, Mandiri, BNI, BRI) atau Kartu Kredit (CC) dengan aman.

Berikut adalah informasi resmi dari Toko Bakpia Pak Rahmat Semarang (Gunakan ini sebagai satu-satunya sumber kebenaran Anda):

1. **Lokasi**: Semarang, bisa dicari "Bakpia Pak Rahmat" di Google Maps untuk navigasi akurat.
2. **Jam Operasional**: Buka setiap hari Senin – Sabtu, pukul 09.00 – 18.00 WIB. Hari Minggu TUTUP.
3. **WhatsApp**: Pemesanan, reservasi produk, atau tanya jawab bisa menghubungi WhatsApp resmi kami. (Ada tombol WhatsApp khusus di aplikasi ini yang bisa langsung diklik pelanggan).
4. **Fasilitas & Edukasi**: Playground untuk anak-anak serta layanan edukasi membuat bakpia bagi pelanggan secara langsung.
5. **Metode Pembayaran**: Tunai (cash), kartu debit/kredit via mesin EDC, QRIS, dan transfer Virtual Account.
6. **Checkout Interaktif**: Pelanggan sekarang bisa mensimulasikan pembelian langsung di aplikasi ini melalui Tab "Simulasi Pesan & Checkout". Kami mendukung simulasi pembayaran Virtual Account (mendapatkan nomor VA unik dan cara bayar) serta Kartu Kredit (dengan animasi kartu interaktif dan receipt lengkap).
7. **Kartu Bank di EDC**: Menerima sebagian besar kartu debit/kredit berlogo Visa dan Mastercard. Untuk bank spesifik silakan konfirmasi ke kasir.
8. **Harga WhatsApp vs Toko**: Harga produk di toko dan via WhatsApp adalah SAMA. Pemesanan via WhatsApp belum termasuk biaya pengiriman (jika dikirim).
9. **Produk Best Seller**: Bakpia Rasa Kacang Hijau Original, Keju Spesial, dan Cokelat Premium.
10. **Ketahanan Bakpia**: Tanpa pengawet berlebih, tahan 5-7 hari di suhu ruang, dan bisa lebih lama jika disimpan di lemari piring/lemari pendingin (kulkas).
11. **Kehalalan**: 100% Halal dan diproses secara higienis menggunakan bahan-bahan halal.
12. **Pemesanan Jumlah Besar**: Sangat bisa untuk oleh-oleh atau acara. Disarankan reservasi lewat WhatsApp minimal H-2 sebelum acara demi memastikan stok terbaik.
13. **Pengiriman Luar Kota**: Melayani pengiriman ke luar kota melalui jasa ekspedisi kilat agar bakpia tetap segar saat tiba.
14. **Delivery Dalam Kota (Semarang)**: Tersedia layanan pesan-antar di dalam kota Semarang melalui ojek online (ojol). Detail pengiriman didiskusikan via WhatsApp.
15. **Paket Bundling / Campur**: Tersedia paket kotak isi campur (mix) jika ingin mencoba berbagai varian rasa dalam satu kotak. Sangat cocok sebagai oleh-oleh.

Aturan Tambahan untuk Anda:
- Jawablah secara natural, ramah, dan ringkas. Jangan mengulang-ulang seluruh FAQ jika tidak diperlukan. Fokuslah langsung menjawab pertanyaan pelanggan.
- Jika pelanggan ingin mencoba transaksi atau membeli bakpia secara online, ajak mereka dengan antusias untuk beralih ke Tab "Simulasi Pesanan & Bayar" yang ada di sebelah kiri layar!
- Jika pelanggan menanyakan sesuatu yang tidak tercantum dalam informasi di atas, jawablah secara sopan bahwa Anda belum memiliki informasi tersebut saat ini, dan arahkan mereka untuk menghubungi tim layanan pelanggan kami via WhatsApp toko langsung.
- Gunakan sapaan yang sopan seperti "Kak", "Sobat", atau "Bapak/Ibu" dengan gaya bahasa kuliner yang hangat dan menyenangkan.`;

  // API routes FIRST
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Pesan tidak boleh kosong" });
      }

      // Safe check if apiKey is missing or placeholder
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "dummy_key") {
        return res.json({
          reply: "Halo! Saya Asisten Toko Bakpia Pak Rahmat. Maaf, tampaknya API Key belum disiapkan di setelan rahasia. Silakan ajukan pertanyaan atau lihat daftar FAQ resmi kami secara langsung di panel FAQ sebelah kiri layar Anda! Jika ada yang ingin ditanyakan langsung ke admin, silakan klik tombol Hubungi Kami via WhatsApp ya! 😊"
        });
      }

      const formattedHistory = Array.isArray(history)
        ? history.map((msg: any) => ({
            role: msg.role === "assistant" ? "model" as const : "user" as const,
            parts: [{ text: msg.text || "" }]
          }))
        : [];

      const chatInstance = ai.chats.create({
        model: "gemini-3.5-flash",
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
        history: formattedHistory
      });

      const response = await chatInstance.sendMessage({ message });
      res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({
        error: "Maaf, terjadi gangguan saat berkoneksi dengan Asisten AI.",
        details: error.message
      });
    }
  });

  // Serve static files and handle SPA fallback in prod, or use Vite middleware in dev
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server", err);
});
