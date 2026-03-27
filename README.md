# Система моніторингу якості повітря в місті

Даний проект реалізує розподілену IoT-систему для моніторингу якості повітря в місті з використанням 50+ симульованих датчиків, Edge Gateway та Cloud-пайплайну обробки даних.

## Architecture
Система побудована на основі парадигми Edge-to-Cloud:
* **Edge Layer:** 50+ датчиків AQI (симульовані), що використовують формат SenML.
* **Gateway Layer:** Додаток на Node.js для збору даних, Edge AI класифікації та фільтрації.
* **Cloud/Infrastructure Layer:**
    * **MQTT Broker:** Eclipse Mosquitto забезпечення інтероперабельності.
    * **Storage:** InfluxDB для збереження сирих даних.
    * **Visualization:** Grafana.
<img width="1524" height="555" alt="image" src="https://github.com/user-attachments/assets/65a3f658-20a4-4499-a5d7-d4f385f303cc" />

## Features
* **Interoperability:** Використання концепцій oneM2M та форматів даних SenML (RFC 8428).
* **Edge AI:** Локальна класифікація даних (Good/Unhealthy/Hazardous) безпосередньо на шлюзі для зменшення затримки та навантаження на хмару.
* **DevOps:** Повна контейнеризація за допомогою Docker Compose з використанням healthchecks для моніторингу стану сервісів.
* **CI/CD:** Автоматизований пайплайн тестування та збірки через GitHub Actions.  

## Tech Stack
* **Protocols:** MQTT, HTTP.
* **Database:** InfluxDB 2.7.
* **Visualization:** Grafana.
* **Runtime:** Node.js.
* **Infrastructure:** Docker & Docker Compose.

## Analytics
Система виконує:
* Розрахунок середніх значень PM2.5 у реальному часі за допомогою Flux запитів.
* Виявлення аномалій на основі логіки Z-score на рівні Edge.

## Ethics & Legal
* **Privacy:** Застосовано принцип Data minimization (персональні дані не збираються).
* **Compliance:** Відповідність GDPR та Закону України про захист персональних даних. Анонімізація геолокації датчиків для захисту приватності мешканців.
* **Transparency:** Відкритий доступ до екологічних даних для громадян через публічний інтерфейс моніторингу.
