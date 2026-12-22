# Changelog

Semua perubahan penting pada proyek `latihan-dependensi-build` dicatat di dokumen ini.

## [1.0.1] - 2026-12-22

### Security
- Upgrade `express` dari `4.18.2` ke `4.22.3` (exact pin) untuk menutup advisory keamanan pada dependensi transitif (`body-parser`, `cookie`, `path-to-regexp`, `qs`, `send`, dan `serve-static`).
- Uji instalasi dan upgrade `lodash` (`4.17.15` -> `4.18.1`), lalu menghapus `lodash` karena tidak dipakai oleh kode aplikasi.
- Hasil akhir `npm audit`: `0 vulnerabilities`.

### Added
- Workflow CI 4 job di `.github/workflows/ci.yml` (`build`, `test`, `security-audit`, `docker-build`).
- Jadwal pembaruan otomatis mingguan di `.github/dependabot.yml`.
- Dokumentasi keputusan dependensi di `docs/dependencies.md` dan contoh isolasi container pada `studi-kasus/`.

## [1.0.0] - 2026-12-22

### Added
- Starter repository Express dengan `GET /` dan `GET /health`.
- Manifest `package.json`, lockfile `package-lock.json`, `.nvmrc` (`20.11.1`), `.gitignore`, `.dockerignore`, smoke test `test.js`, dan `Dockerfile` multi-stage.
