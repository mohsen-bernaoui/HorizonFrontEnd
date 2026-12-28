# Horizon web app

Front end of a management system for a training centre: students, teachers, programmes, classes, courses, rooms, grades, attendance, diplomas, payments and invoices. The interface is in French. The API is in [HorizonBackEnd](https://github.com/mohsen-bernaoui/HorizonBackEnd).

![Student list](docs/screenshots/students.png)

| Programmes | Classes |
| --- | --- |
| ![Programme list](docs/screenshots/programmes.png) | ![Class list](docs/screenshots/classes.png) |

The screenshots show made-up sample data.

## Stack

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Query, React Router.

## Run it

Start the API first, then:

```bash
cp .env.example .env   # VITE_API_URL, default http://localhost:3000
npm ci
npm run dev            # http://localhost:5173
```

`npm run build` takes the API address from `.env.production` unless `VITE_API_URL` is set.

## Known limits

- The build does not type-check: `tsc` still reports about 200 errors.
- There are no front-end tests.
- Sessions last 12 hours; the refresh-token route of the API is not used yet.

## Team

A group project. The commit history shows who did what: Mohsen Bernaoui, BahaEddinDridi, omaymaf, farahzekri, sarraTouhami and Salha-Ben-Abdelkader.
