import { z } from 'zod'
import { zValidator } from '@hono/zod-validator'
import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const registerSchema = z.object({
  nama: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(8, 'Password minimal 8 karakter'),
  umur: z.number().min(17, 'Umur minimal 17 tahun'),
})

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

app.post(
  '/api/auth/register',
  zValidator('json', registerSchema, (result, c) => {
    if (!result.success) {
      return c.json({
        message: 'Validasi gagal',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      }, 400)
    }
  }),
  (c) => {
    const data = c.req.valid('json')

    return c.json({
      message: 'Pendaftaran berhasil',
      data: data,
    }, 201)
  }
)

// Tambahkan endpoint register di sini
app.post(
  '/api/auth/register',
  zValidator('json', registerSchema, (result, c) => {
    if (!result.success) {
      return c.json({
        message: 'Validasi gagal',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      }, 400)
    }
  }),
  (c) => {
    const data = c.req.valid('json')

    return c.json({
      message: 'Pendaftaran berhasil',
      data: data,
    }, 201)
  }
)

// Baris ini tetap paling bawah
export default app
serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
