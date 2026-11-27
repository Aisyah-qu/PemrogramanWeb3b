import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

// Data inventaris laboratorium
let inventaris = [
  { id: 1, nama: 'Komputer', jumlah: 20, kondisi: 'Baik' },
  { id: 2, nama: 'Proyektor', jumlah: 5, kondisi: 'Baik' },
  { id: 3, nama: 'Switch', jumlah: 3, kondisi: 'Baik' },
  { id: 4, nama: 'Router', jumlah: 2, kondisi: 'Baik' }
]

// GET: Menampilkan semua inventaris
app.get('/api/inventaris', (c) => {
  return c.json(inventaris)
})

// GET: Menampilkan inventaris berdasarkan ID
app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))
  const barang = inventaris.find((item) => item.id === id)

  if (!barang) {
    return c.json({ pesan: 'Barang tidak ditemukan' }, 404)
  }

  return c.json(barang)
})

// POST: Menambahkan inventaris baru
app.post('/api/inventaris', async (c) => {
  const body = await c.req.json()

  const barangBaru = {
    id: inventaris.length > 0
      ? Math.max(...inventaris.map((item) => item.id)) + 1
      : 1,
    nama: body.nama,
    jumlah: body.jumlah,
    kondisi: body.kondisi
  }

  inventaris.push(barangBaru)

  return c.json({
    pesan: 'Barang berhasil ditambahkan',
    data: barangBaru
  }, 201)
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
