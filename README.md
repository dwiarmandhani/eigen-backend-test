# Eigen Backend Test - Library Management API

Backend API untuk sistem manajemen perpustakaan sebagai technical test PT Eigen Tri Mathema.

Aplikasi ini dibuat menggunakan NestJS dengan TypeScript dan Prisma ORM sebagai backend service untuk mengelola data buku, member, peminjaman, dan pengembalian buku.

---

# Tech Stack

* NestJS
* TypeScript
* MySQL
* Prisma ORM
* Swagger API Documentation
* Jest Unit Testing

---

# Features

## 1. Book Management

Menampilkan seluruh daftar buku yang tersedia.

### Endpoint

```
GET /books
```

### Response Example

```json
[
  {
    "code": "JK-45",
    "title": "Harry Potter",
    "author": "J.K Rowling",
    "availableStock": 1
  }
]
```

### Business Rules

* Menampilkan semua buku.
* Buku yang sedang dipinjam tidak dihitung sebagai stock tersedia.

---

# 2. Member Management

Menampilkan seluruh member beserta jumlah buku yang sedang dipinjam.

### Endpoint

```
GET /members
```

### Response Example

```json
[
  {
    "code": "M001",
    "name": "Angga",
    "borrowedBooks": 1
  }
]
```

---

# 3. Borrow Book

Member dapat melakukan peminjaman buku.

### Endpoint

```
POST /borrowings
```

### Request Body

```json
{
  "memberCode": "M001",
  "bookCode": "JK-45"
}
```

## Borrowing Validation

Sistem memiliki beberapa aturan:

### Maximum Borrow Limit

Member tidak dapat meminjam lebih dari 2 buku.

---

### Book Availability

Buku yang sedang dipinjam oleh member lain tidak dapat dipinjam kembali.

---

### Member Penalty

Member yang sedang terkena penalty tidak dapat melakukan peminjaman.

Penalty diberikan apabila:

* Buku dikembalikan setelah lebih dari 7 hari.
* Member tidak dapat meminjam buku selama 3 hari.

---

# 4. Return Book

Member dapat mengembalikan buku yang sedang dipinjam.

### Endpoint

```
POST /borrowings/return
```

### Request Body

```json
{
  "memberCode": "M001",
  "bookCode": "JK-45"
}
```

## Return Validation

* Buku harus merupakan buku yang pernah dipinjam oleh member tersebut.
* Status peminjaman akan diperbarui.
* Sistem melakukan pengecekan keterlambatan pengembalian.

---

# Database Structure

Database menggunakan MySQL dengan Prisma ORM.

## Member

| Field        | Type     |
| ------------ | -------- |
| id           | Int      |
| code         | String   |
| name         | String   |
| penaltyUntil | DateTime |

## Book

| Field  | Type   |
| ------ | ------ |
| id     | Int    |
| code   | String |
| title  | String |
| author | String |
| stock  | Int    |

## Borrowing

| Field      | Type     |
| ---------- | -------- |
| id         | Int      |
| memberId   | Int      |
| bookId     | Int      |
| borrowDate | DateTime |
| returnedAt | DateTime |

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/dwiarmandhani/eigen-backend-test.git

cd eigen-backend-test
```

---

## 2. Install Dependencies

```bash
npm install
```

---

# Environment Configuration

Buat file:

```
.env
```

Isi:

```env
DATABASE_URL="mysql://root:@localhost:3306/eigen_library"

PORT=3000
```

---

# Database Setup

Generate Prisma Client:

```bash
npx prisma generate
```

Run migration:

```bash
npx prisma migrate dev --name init
```

Run database seed:

```bash
npx prisma db seed
```

---

# Initial Data

## Books

```
JK-45
Harry Potter
J.K Rowling


SHR-1
A Study in Scarlet
Arthur Conan Doyle


TW-11
Twilight
Stephenie Meyer


HOB-83
The Hobbit
J.R.R Tolkien


NRN-7
The Lion, the Witch and the Wardrobe
C.S Lewis
```

---

## Members

```
M001 - Angga

M002 - Ferry

M003 - Putri
```

---

# Running Application

Development mode:

```bash
npm run start:dev
```

Application berjalan pada:

```
http://localhost:3000
```

---

# Swagger Documentation

Swagger digunakan sebagai dokumentasi dan testing API.

Akses:

```
http://localhost:3000/api
```

Swagger menyediakan:

* API endpoint documentation
* Request schema
* Response schema
* API testing interface

---

# Unit Testing

Project menggunakan Jest untuk melakukan testing business logic.

Menjalankan test:

```bash
npm run test
```

## Test Coverage

### Borrowing Test

✅ Member berhasil melakukan peminjaman buku

✅ Member tidak dapat meminjam ketika terkena penalty

✅ Member tidak dapat meminjam lebih dari 2 buku

✅ Buku yang sedang dipinjam tidak dapat dipinjam kembali

### Return Test

✅ Member berhasil mengembalikan buku

---

# Project Structure

```
src
│
├── books
│   ├── books.controller.ts
│   ├── books.service.ts
│   └── dto
│
├── members
│   ├── members.controller.ts
│   ├── members.service.ts
│   └── dto
│
├── borrowings
│   ├── borrowings.controller.ts
│   ├── borrowings.service.ts
│   └── dto
│
├── prisma
│   └── prisma.service.ts
│
├── app.module.ts
└── main.ts
```

---

# API Summary

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| GET    | `/books`             | Get available books |
| GET    | `/members`           | Get members data    |
| POST   | `/borrowings`        | Borrow a book       |
| POST   | `/borrowings/return` | Return a book       |

---

# Development Notes

Project ini dibuat dengan pendekatan modular NestJS:

* Controller bertanggung jawab menangani HTTP request.
* Service menangani business logic.
* Prisma ORM digunakan untuk komunikasi database.
* DTO digunakan untuk validasi request.
* Jest digunakan untuk menguji logic service.

---

# Author

Developed for PT Eigen Tri Mathema Backend Technical Test.

Built with:

NestJS + TypeScript + Prisma + MySQL
