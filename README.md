# City Air Quality IoT Monitoring System (Course Project)

This project implements a distributed IoT system for monitoring urban air quality using 50+ simulated sensors, an Edge Gateway, and a Cloud-based data pipeline.

## Architecture
The system follows the **Edge-to-Cloud** paradigm:
- **Edge Layer:** 50+ AQI Sensors (simulated) using **SenML** format.
- **Gateway Layer:** Node.js application for data ingestion, Edge AI classification, and filtering.
- **Cloud/Infrastructure Layer:** - **MQTT Broker:** Eclipse Mosquitto (standard-based interoperability).
  - **Storage:** InfluxDB (Time-series database for raw data).
  - **Visualization:** Grafana (Real-time dashboards).

[Image of IoT architecture diagram showing sensors connecting to a gateway then to a cloud server]

## Features
- **Interoperability:** Uses **oneM2M** concepts and **SenML (RFC 8428)** data formats.
- **Edge AI:** Local data classification (Good/Unhealthy/Hazardous) directly on the gateway to reduce cloud latency.
- **DevOps:** Fully containerized using **Docker Compose** with healthchecks.
- **CI/CD:** Automated testing and build pipeline via GitHub Actions.

## Tech Stack
- **Protocols:** MQTT, HTTP.
- **Database:** InfluxDB 2.7.
- **Visualization:** Grafana.
- **Runtime:** Node.js.
- **Infrastructure:** Docker & Docker Compose.

## Analytics
The system calculates:
- Real-time PM2.5 averages via **Flux** queries.
- Anomaly detection using Z-score logic at the Edge level.
