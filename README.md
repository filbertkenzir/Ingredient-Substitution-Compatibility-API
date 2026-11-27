# Ingredient Substitution & Compatibility API

REST API untuk mengelola bahan makanan, melihat rekomendasi bahan pengganti (*ingredient substitution*), dan memeriksa kompatibilitas dua bahan (*ingredient compatibility*).

## Identitas
- Nama: Filbert Kenzi Raditya
- NIM: 2510511155
- Project: Ingredient Substitution & Compatibility API

## Teknologi
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Fitur
- CRUD data ingredients.
- Pencarian berdasarkan nama/deskripsi.
- Filter berdasarkan kategori, dietary tag, dan allergen.
- Melihat daftar bahan pengganti.
- Memeriksa skor kompatibilitas berdasarkan data yang disimpan.

> Catatan: skor kompatibilitas merupakan data referensi yang dimasukkan ke database, bukan klaim ilmiah atau jaminan hasil resep.

## Instalasi
1. Pastikan Node.js, npm, dan MongoDB sudah terpasang atau siapkan MongoDB Atlas.
2. Clone repository:
   ```bash
   git clone https://github.com/filbertkenzir/Ingredient-Substitution-Compatibility-API.git
   cd Ingredient-Substitution-Compatibility-API
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Salin `.env.example` menjadi `.env`, lalu sesuaikan koneksi MongoDB:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/ingredient_substitution_db
   ```
5. Jalankan server:
   ```bash
   npm run dev
   ```
   atau:
   ```bash
   npm start
   ```

Server berjalan di `http://localhost:3000`.

## Model Ingredient
- `name` (String, wajib, unik)
- `category` (String, wajib)
- `description` (String)
- `dietaryTags` (Array of String)
- `allergens` (Array of String)
- `flavorProfile` (Array of String)
- `texture` (String)
- `substitutions` (Array: ingredientName, ratio, notes)
- `compatibility` (Array: ingredientName, score 0-100, reason)

## API Endpoints

Base URL: `http://localhost:3000/api/ingredients`

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/` | Mendapatkan seluruh ingredients |
| GET | `/:id` | Mendapatkan detail ingredient |
| POST | `/` | Membuat ingredient |
| PUT | `/:id` | Memperbarui ingredient |
| DELETE | `/:id` | Menghapus ingredient |
| GET | `/:id/substitutions` | Melihat rekomendasi substitusi |
| GET | `/compatibility?ingredientA=Milk&ingredientB=Butter` | Memeriksa kompatibilitas |

### Query parameter pencarian/filter
- `search`: mencari nama atau deskripsi, contoh `?search=milk`
- `category`: filter kategori, contoh `?category=Dairy`
- `dietaryTag`: filter tag diet, contoh `?dietaryTag=vegan`
- `allergenFree`: mengecualikan bahan dengan alergen tertentu, contoh `?allergenFree=soy`

### Contoh body POST
```json
{
  "name": "Susu Kedelai",
  "category": "Dairy Alternative",
  "description": "Alternatif susu berbahan dasar kedelai",
  "dietaryTags": ["vegan", "dairy-free"],
  "allergens": ["soy"],
  "flavorProfile": ["creamy", "mild"],
  "texture": "smooth",
  "substitutions": [
    {
      "ingredientName": "Susu Almond",
      "ratio": "1:1",
      "notes": "Dapat digunakan sebagai alternatif susu kedelai"
    }
  ],
  "compatibility": [
    {
      "ingredientName": "Tepung Terigu",
      "score": 90,
      "reason": "Dapat digunakan bersama dalam berbagai resep"
    }
  ]
}
```

## HTTP Status Code
- `200`: request berhasil.
- `201`: data berhasil dibuat.
- `400`: input atau ID tidak valid.
- `404`: data/route tidak ditemukan.
- `409`: nama ingredient duplikat.
- `500`: kesalahan server.

## Pengujian
Import file `postman/Ingredient Substitution & Compatibility API.postman_collection.json` ke Postman. Jalankan request dan sesuaikan `baseUrl` serta `ingredientId` setelah membuat data pertama.


## GitHub
Repository: https://github.com/filbertkenzir/Ingredient-Substitution-Compatibility-API

## Video 
Youtube: https://youtu.be/Zx8kNOAkCkg?si=gNXfLpSwMC8gRFq7
