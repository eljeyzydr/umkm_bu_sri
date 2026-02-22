const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());


let orders = [];
let orderIdCounter = 1;

const menus = [
  { id: 1, nama: "Nasi Rendang",      kategori: "makanan", harga: 22000, rating: 4.8, stok: 20, terjual: 152, gambar: "/images/menu/nasi-rendang.jpg" },
  { id: 2, nama: "Nasi Ayam Geprek",  kategori: "makanan", harga: 18000, rating: 4.9, stok: 15, terjual: 210, gambar: "/images/menu/nasi-ayam-geprek.jpg" },
  { id: 3, nama: "Mie Ayam Bakso",    kategori: "makanan", harga: 15000, rating: 4.7, stok: 18, terjual: 98,  gambar: "/images/menu/mie-ayam-bakso.jpg" },
  { id: 4, nama: "Nasi Goreng",       kategori: "makanan", harga: 20000, rating: 4.6, stok: 12, terjual: 176, gambar: "/images/menu/nasi-goreng.jpg" },
  { id: 5, nama: "Soto Ayam",         kategori: "makanan", harga: 16000, rating: 4.8, stok: 10, terjual: 134, gambar: "/images/menu/soto-ayam.jpg" },
  { id: 6, nama: "Gado-Gado",         kategori: "makanan", harga: 14000, rating: 4.5, stok: 8,  terjual: 89,  gambar: "/images/menu/gado-gado.jpg" },
  { id: 7, nama: "Es Teh Manis",      kategori: "minuman", harga: 5000,  rating: 4.5, stok: 50, terjual: 320, gambar: "/images/menu/es-teh-manis.jpg" },
  { id: 8, nama: "Es Jeruk Peras",    kategori: "minuman", harga: 8000,  rating: 4.7, stok: 30, terjual: 187, gambar: "/images/menu/es-jeruk-peras.jpg" },
  { id: 9, nama: "Kopi Susu Aren",    kategori: "minuman", harga: 12000, rating: 4.9, stok: 25, terjual: 241, gambar: "/images/menu/kopi-susu-aren.jpg" },
  { id: 10, nama: "Jus Alpukat",      kategori: "minuman", harga: 13000, rating: 4.6, stok: 20, terjual: 115, gambar: "/images/menu/jus-alpukat.jpg" },
  { id: 11, nama: "Pisang Goreng",    kategori: "snack",   harga: 8000,  rating: 4.7, stok: 40, terjual: 203, gambar: "/images/menu/pisang-goreng.jpg" },
  { id: 12, nama: "Martabak Mini",    kategori: "snack",   harga: 10000, rating: 4.5, stok: 20, terjual: 156, gambar: "/images/menu/martabak-mini.jpg" },
];


app.get("/api/menu", (req, res) => {
  const { kategori, search } = req.query;
  let data = [...menus];
  if (kategori) data = data.filter(m => m.kategori === kategori);
  if (search)   data = data.filter(m => m.nama.toLowerCase().includes(search.toLowerCase()));
  res.json({ success: true, data });
});

app.get("/api/menu/:id", (req, res) => {
  const item = menus.find(m => m.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ success: false, message: "Menu tidak ditemukan" });
  res.json({ success: true, data: item });
});


app.post("/api/order", (req, res) => {
  const { nama, meja, items, catatan } = req.body;

  if (!nama || !meja || !items || items.length === 0) {
    return res.status(400).json({ success: false, message: "Nama, nomor meja, dan item pesanan wajib diisi." });
  }


  const resolvedItems = [];
  for (const item of items) {
    const menu = menus.find(m => m.id === item.menuId);
    if (!menu) return res.status(400).json({ success: false, message: `Menu ID ${item.menuId} tidak ditemukan.` });
    if (menu.stok < item.qty) return res.status(400).json({ success: false, message: `Stok ${menu.nama} tidak mencukupi (tersisa ${menu.stok}).` });
    resolvedItems.push({ menuId: menu.id, nama: menu.nama, harga: menu.harga, qty: item.qty, subtotal: menu.harga * item.qty });
  }


  resolvedItems.forEach(ri => {
    const menu = menus.find(m => m.id === ri.menuId);
    menu.stok    -= ri.qty;
    menu.terjual += ri.qty;
  });

  const total = resolvedItems.reduce((s, i) => s + i.subtotal, 0);
  const order = {
    id: orderIdCounter++,
    kode: `ORD-${String(orderIdCounter - 1).padStart(4, "0")}`,
    nama,
    meja,
    items: resolvedItems,
    catatan: catatan || "",
    total,
    status: "antri",   
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json({ success: true, message: "Pesanan berhasil dibuat!", data: order });
});


app.get("/api/order/:kode", (req, res) => {
  const order = orders.find(o => o.kode === req.params.kode.toUpperCase());
  if (!order) return res.status(404).json({ success: false, message: "Kode pesanan tidak ditemukan." });
  res.json({ success: true, data: order });
});


app.get("/api/orders", (req, res) => {
  res.json({ success: true, data: [...orders].reverse(), total: orders.length });
});


app.patch("/api/order/:kode/status", (req, res) => {
  const order = orders.find(o => o.kode === req.params.kode.toUpperCase());
  if (!order) return res.status(404).json({ success: false, message: "Pesanan tidak ditemukan." });
  const { status } = req.body;
  const validStatuses = ["antri", "diproses", "selesai", "dibatalkan"];
  if (!validStatuses.includes(status)) return res.status(400).json({ success: false, message: "Status tidak valid." });
  order.status = status;
  res.json({ success: true, message: "Status diperbarui.", data: order });
});


app.delete("/api/order/:kode", (req, res) => {
  const idx = orders.findIndex(o => o.kode === req.params.kode.toUpperCase());
  if (idx === -1) return res.status(404).json({ success: false, message: "Pesanan tidak ditemukan." });
  const order = orders[idx];
  if (order.status !== "antri") return res.status(400).json({ success: false, message: "Pesanan yang sudah diproses tidak bisa dibatalkan." });
  order.items.forEach(ri => {
    const menu = menus.find(m => m.id === ri.menuId);
    if (menu) { menu.stok += ri.qty; menu.terjual -= ri.qty; }
  });
  order.status = "dibatalkan";
  res.json({ success: true, message: "Pesanan berhasil dibatalkan." });
});


app.get("/api/stats", (req, res) => {
  const totalPendapatan = orders.filter(o => o.status !== "dibatalkan").reduce((s, o) => s + o.total, 0);
  const totalOrder = orders.filter(o => o.status !== "dibatalkan").length;
  const menuTerlaris = [...menus].sort((a, b) => b.terjual - a.terjual)[0];
  res.json({
    success: true,
    data: {
      totalPendapatan,
      totalOrder,
      menuTerlaris: menuTerlaris?.nama,
      ratingRataRata: (menus.reduce((s, m) => s + m.rating, 0) / menus.length).toFixed(1),
    },
  });
});

app.listen(3001, () => console.log("http://localhost:3001"));
