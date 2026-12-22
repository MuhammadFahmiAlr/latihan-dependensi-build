# Keputusan Arsitektur Pengelolaan Dependensi

## Studi Kasus 1: Konflik Versi (Dependency Hell)

Dua layanan harus berjalan di server yang sama namun memerlukan versi mayor `libX` yang tidak kompatibel:

- `service-a` membutuhkan `libX@1.4.0` (API v1)
- `service-b` membutuhkan `libX@2.1.0` (API v2 dengan *breaking change*)

### Strategi Terpilih: Isolasi Container (Docker)

Masing-masing layanan dibungkus dalam image Docker terpisah berbasis `node:20.11.1-alpine` dengan *multi-stage build* dan `node_modules` sendiri.

### Alasan & Trade-off

- Menghilangkan risiko bentrok versi secara penuh (isolasi *filesystem* dan runtime).
- Tidak memaksa salah satu tim melakukan *refactor* besar secara mendadak.
- *Trade-off* berupa sedikit tambahan penggunaan RAM/disk dapat ditekan memakai base image Alpine.

### Alternatif yang Dipertimbangkan

- **Monorepo (npm Workspaces):** berguna jika dikelola satu tim, tetapi mekanisme *hoisting* tetap berpotensi membingungkan.
- **`overrides` / `resolutions`:** tidak cocok karena memaksa satu versi yang menyebabkan *runtime error* saat terdapat *breaking change*.
