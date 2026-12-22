# Latihan Dependensi dan Build - Standarisasi Coding Minggu 13

Proyek praktikum pengelolaan dependensi dan build deterministik menggunakan Node.js, npm, Dockerfile multi-stage, Dependabot, dan GitHub Actions.

## Identitas

- Nama: Muhammad Fahmi Al Rosyid
- NIM: E41250491
- Golongan: B
- Program Studi: Teknik Informatika, Politeknik Negeri Jember

## Menjalankan Secara Lokal

```bash
npm ci
npm test
npm start
```

## Ringkasan Fitur

- Versi Node.js dikunci melalui `.nvmrc` (`20.11.1`).
- Versi dependensi langsung menggunakan *exact pin* pada `package.json` dan `package-lock.json` di-commit ke Git.
- Pipeline CI 4 job di `.github/workflows/ci.yml` (`build`, `test`, `security-audit`, `docker-build`).
- Pembaruan dependensi mingguan otomatis lewat `.github/dependabot.yml`.
- Studi kasus isolasi container pada `studi-kasus/` dan dokumentasi keputusan di `docs/dependencies.md`.
