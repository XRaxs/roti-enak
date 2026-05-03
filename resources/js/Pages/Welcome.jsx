import { Head, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Welcome({ products }) {
    const [cart, setCart] = useState([]);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    
    const [formData, setFormData] = useState({
        customer_name: '',
        customer_phone: '',
        order_type: 'pickup',
        delivery_address: ''
    });

    // Efek untuk navbar transparan jadi solid saat scroll
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                if (existingItem.quantity >= product.stock) {
                    alert('Stok habis!');
                    return prevCart;
                }
                return prevCart.map(item => 
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const totalCartPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    const submitOrder = (e) => {
        e.preventDefault();
        router.post('/checkout', { ...formData, total_price: totalCartPrice, items: cart }, {
            onSuccess: () => {
                setCart([]);
                setIsCheckoutOpen(false);
                alert('Pesanan berhasil dikirim!');
            }
        });
    };

    return (
        <div className="bg-white font-sans text-gray-900 scroll-smooth">
            <Head title="Toko Roti Lezat - Kehangatan di Setiap Gigitan" />

            {/* --- NAVIGATION (Pill Style) --- */}
            <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[90%] max-w-4xl ${isScrolled ? 'top-4' : 'top-8'}`}>
                <div className="bg-white/80 backdrop-blur-md border border-white/20 shadow-lg rounded-full px-6 py-3 flex justify-between items-center">
                    <span className="font-black text-orange-600 text-xl tracking-tighter">ROTI.ENAK</span>
                    <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-gray-600">
                        <a href="#home" className="hover:text-orange-500">Home</a>
                        <a href="#features" className="hover:text-orange-500">Kelebihan</a>
                        <a href="#menu" className="hover:text-orange-500">Menu</a>
                        <a href="#contact" className="hover:text-orange-500">Kontak</a>
                    </div>
                    <button onClick={() => document.getElementById('menu').scrollIntoView()} className="bg-orange-500 text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-orange-600 transition-all">
                        ORDER SEKARANG
                    </button>
                </div>
            </nav>

            {/* --- HERO SECTION --- */}
            <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-orange-50">
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-200 rounded-full blur-3xl animate-pulse"></div>
                </div>
                
                <div className="relative z-10 text-center px-4 max-w-4xl">
                    <span className="inline-block py-1 px-4 rounded-full bg-orange-100 text-orange-600 text-xs font-bold mb-4">EST. 2024</span>
                    <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-none mb-6">
                        Kehangatan <br /> <span className="text-orange-500">Setiap Gigitan.</span>
                    </h1>
                    <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed">
                        Dibuat dengan bahan organik pilihan dan cinta yang tulus. Nikmati roti fresh yang baru keluar dari oven setiap harinya.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="#menu" className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform">
                            Lihat Menu Hari Ini
                        </a>
                    </div>
                </div>
            </section>

            {/* --- FEATURES SECTION --- */}
            <section id="features" className="py-24 px-6 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    <div className="p-8 rounded-3xl bg-orange-50 border border-orange-100">
                        <div className="text-4xl mb-4 text-orange-500">🌾</div>
                        <h3 className="text-xl font-bold mb-2">Bahan Premium</h3>
                        <p className="text-gray-500">Hanya menggunakan tepung organik dan mentega kualitas tinggi dari peternakan lokal.</p>
                    </div>
                    <div className="p-8 rounded-3xl bg-orange-50 border border-orange-100">
                        <div className="text-4xl mb-4 text-orange-500">🔥</div>
                        <h3 className="text-xl font-bold mb-2">Panggang Tiap Pagi</h3>
                        <p className="text-gray-500">Kami menjamin roti yang sampai ke tangan Anda selalu dalam kondisi paling fresh.</p>
                    </div>
                    <div className="p-8 rounded-3xl bg-orange-50 border border-orange-100">
                        <div className="text-4xl mb-4 text-orange-500">🚚</div>
                        <h3 className="text-xl font-bold mb-2">Gratis Pengiriman</h3>
                        <p className="text-gray-500">Khusus area sekitar kampus Universitas Trunojoyo Madura, kami antar tanpa ongkir.</p>
                    </div>
                </div>
            </section>

            {/* --- PRODUCT MENU SECTION --- */}
            <section id="menu" className="py-24 px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-gray-900 mb-4">Katalog Roti Favorit</h2>
                        <div className="h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <div key={product.id} className="group bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
                                <div className="relative overflow-hidden rounded-2xl mb-4 h-56 bg-gray-100">
                                    {product.image ? (
                                        <img src={`/storage/${product.image}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-gray-300">🍞</div>
                                    )}
                                </div>
                                <div className="px-2">
                                    <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">{product.description}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-orange-600 font-black text-lg">Rp {product.price.toLocaleString('id-ID')}</span>
                                        <button onClick={() => addToCart(product)} disabled={product.stock < 1} className="bg-orange-100 text-orange-600 p-3 rounded-2xl hover:bg-orange-500 hover:text-white transition-colors disabled:opacity-30">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- CONTACT SECTION --- */}
            <section id="contact" className="py-24 px-6 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-5xl font-black text-gray-900 mb-6 leading-tight">Mampir ke Dapur <br /> Kami Yuk!</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="bg-orange-100 p-4 rounded-2xl text-orange-600">📍</div>
                                <div>
                                    <h4 className="font-bold">Lokasi</h4>
                                    <p className="text-gray-500">Jl. Raya Telang, Kamal, Bangkalan (Area UTM)</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-green-100 p-4 rounded-2xl text-green-600">💬</div>
                                <div>
                                    <h4 className="font-bold">WhatsApp</h4>
                                    <p className="text-gray-500">0812-3456-7890</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-blue-100 p-4 rounded-2xl text-blue-600">⏰</div>
                                <div>
                                    <h4 className="font-bold">Jam Operasional</h4>
                                    <p className="text-gray-500">Senin - Sabtu: 07.00 - 20.00</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-100 h-96 rounded-[3rem] overflow-hidden shadow-inner flex items-center justify-center text-gray-400 border-8 border-gray-50">
                        {/* Bisa diisi iframe Google Maps */}
                        Peta Lokasi Toko Roti
                    </div>
                </div>
            </section>

            {/* --- FOOTER --- */}
            <footer className="py-12 border-t border-gray-100 text-center text-gray-400 text-sm">
                <p>&copy; 2026 Toko Roti Lezat - Imam Arishandi Irfanto (Wisnu GG).</p>
            </footer>

            {/* --- FLOATING CART & CHECKOUT MODAL --- */}
            {/* (Tetap gunakan logika Cart dan Modal dari kode sebelumnya di bagian ini) */}
            {cart.length > 0 && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md animate-fade-in-up">
                    <div className="bg-gray-900 text-white rounded-full p-4 pl-8 flex justify-between items-center shadow-2xl border border-white/10">
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Total Pesanan</p>
                            <p className="text-xl font-black">Rp {totalCartPrice.toLocaleString('id-ID')}</p>
                        </div>
                        <button onClick={() => setIsCheckoutOpen(true)} className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full font-bold transition-all">
                            Checkout
                        </button>
                    </div>
                </div>
            )}

            {/* Modal Checkout tetap sama fungsinya */}
            {isCheckoutOpen && (
                // ... (Masukkan kode Modal dari jawaban sebelumnya di sini)
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
                    <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-md p-8 relative">
                        <button onClick={() => setIsCheckoutOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-black font-bold">✕</button>
                        <h2 className="text-3xl font-black text-gray-900 mb-8">Siap Diproses?</h2>
                        <form onSubmit={submitOrder} className="space-y-4">
                            <input type="text" required placeholder="Nama Lengkap" value={formData.customer_name} onChange={e => setFormData({...formData, customer_name: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500" />
                            <input type="text" required placeholder="Nomor WhatsApp" value={formData.customer_phone} onChange={e => setFormData({...formData, customer_phone: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500" />
                            <div className="grid grid-cols-2 gap-4">
                                <button type="button" onClick={() => setFormData({...formData, order_type: 'pickup'})} className={`p-4 rounded-2xl border-2 font-bold transition-all ${formData.order_type === 'pickup' ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-100 text-gray-400'}`}>Ambil di Toko</button>
                                <button type="button" onClick={() => setFormData({...formData, order_type: 'delivery'})} className={`p-4 rounded-2xl border-2 font-bold transition-all ${formData.order_type === 'delivery' ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-100 text-gray-400'}`}>Delivery</button>
                            </div>
                            {formData.order_type === 'delivery' && (
                                <textarea required placeholder="Alamat Pengiriman Lengkap" value={formData.delivery_address} onChange={e => setFormData({...formData, delivery_address: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500" rows="3" />
                            )}
                            <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-5 rounded-2xl shadow-lg mt-4 transition-all">
                                KONFIRMASI PESANAN SEKARANG
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}