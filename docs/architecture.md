# Architecture

CarriageWise is split into a browser client and an Azure Functions backend:

- `frontend/` contains the TypeScript/Vite application and will present journey, platform, carriage-feature, and occupancy information.
- `backend/src/CarriageWise.Core/` contains transport-data integration independent of the hosting layer. `TfnswGtfsRealtimeClient` requests a configured Transport for NSW GTFS Realtime endpoint and returns its protobuf response bytes for a later decoding layer.
- `backend/src/CarriageWise.Api/` is the .NET isolated-worker Azure Functions host. It currently provides a health endpoint as a starting point for the application API.

The feed URL and API key should be provided through backend configuration, not committed to source control. The client does not yet decode GTFS Realtime protobuf messages or expose live feed data through the API.

## Initial development sequence

1. Configure the approved Transport for NSW GTFS Realtime feed and credentials locally.
2. Decode feed messages in the Core layer and map the required train, stop, and vehicle data.
3. Add API endpoints for the frontend and define how carriage features, short-platform information, and occupancy data are sourced.
4. Replace the frontend placeholder with live journey and platform guidance.
