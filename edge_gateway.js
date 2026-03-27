    const mqtt = require('mqtt');
const { InfluxDB, Point } = require('@influxdata/influxdb-client');

const token = 'U8NB64qmDlnehY72hGE4ic2Ys1uEByHOeOpQk0StYo9jbKt7UVanH_8nd2GeNASjvy-E40tMWWIfmkM8fzNdXA=='; 
const org = 'my_iot_org';
const bucket = 'Modul';
const client = new InfluxDB({ url: 'http://localhost:8086', token: token });
const writeApi = client.getWriteApi(org, bucket);

const broker = mqtt.connect('mqtt://localhost:1883');

broker.on('connect', () => {
    console.log('Edge Gateway connected to MQTT Broker');
    broker.subscribe('city/sensors/air/#'); 
});

broker.on('message', (topic, message) => {
    const data = JSON.parse(message.toString());
    
    let status = "Good";
    if (parseFloat(data.v) > 50) status = "Unhealthy";
    if (parseFloat(data.v) > 150) status = "Hazardous";

    console.log(`[Edge Logic] Sensor: ${data.n}, PM2.5: ${data.v}, Status: ${status}`);

    const point = new Point('air_sensor')
        .tag('sensor_id', data.n)
        .tag('status', status)
        .floatField('pm25', data.v)
        .timestamp(new Date());

    writeApi.writePoint(point);
    console.log(`Saved to InfluxDB: ${data.v} from ${data.n}`); 
}); 