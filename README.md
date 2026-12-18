# CarriageWise

CarriageWise helps train passengers choose where to wait on a platform. The app is designed to combine carriage features, short-platform stopping positions, and live occupancy information so passengers can board more easily.

## Repository layout

- `frontend/` — TypeScript web app built with Vite.
- `backend/` — .NET solution containing the Transport for NSW GTFS Realtime client and an Azure Functions API.
- `docs/` — architecture notes and local setup guidance.

## Prerequisites

- Node.js 20.19+ or 22.12+ and npm
- .NET 8 SDK
- Azure Functions Core Tools v4 to run the API locally

## Run the frontend

```sh
cd frontend
npm install
npm run dev
```

Create a production build with `npm run build`.

## Build and run the backend

Build the solution from the repository root:

```sh
dotnet build backend/CarriageWise.sln
```

Run the API locally with Azure Functions Core Tools:

```sh
cd backend/src/CarriageWise.Api
func start
```

The starter API exposes `GET /api/health`. Local Function settings belong in the ignored `local.settings.json`; do not commit credentials.

The Core client fetches the configured Transport for NSW GTFS Realtime feed as a protobuf payload. A Transport for NSW API key and feed URL must be supplied by the backend host when the integration is wired into an endpoint. See [the architecture notes](docs/architecture.md).

## Status

This repository is an initial application scaffold. The frontend currently presents a placeholder journey-planning screen, and live trip, occupancy, and carriage-feature data are not connected yet.
