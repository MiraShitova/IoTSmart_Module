const mqtt = require('mqtt');
const client = mqtt.connect('mqtt://localhost:1883');

const sensors = Array.from({ length: 50 }, (_, i) => `sensor_${i + 1}`);

client.on('connect', () => {
    console.log(" Simulators started! Sending data from 50 sensors...");
    
    setInterval(() => {
        const randomSensor = sensors[Math.floor(Math.random() * sensors.length)];
        const payload = {
            n: randomSensor, 
            v: (Math.random() * 200).toFixed(2),
            u: "ug/m3", 
            t: new Date().toISOString()
        };

        client.publish('city/sensors/air/1', JSON.stringify(payload));
        console.log(`Sent: ${randomSensor} -> ${payload.v} ug/m3`);
    }, 1000); 
}); 