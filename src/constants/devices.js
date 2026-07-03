// Same devices as the web dashboard — must stay in sync
export const DEVICES = [
  {
    id: 'heavy_motor_001', name: 'ESP32 Vibration Sensor v1', type: 'Vibration Monitor',
    location: 'Line A - Floor 1', status: 'Active', ip: '192.168.1.104', signal: '-65 dBm',
    speed: '400 Hz', load: '78%', temp: '42.5 °C', ram: '184 KB free', uptime: '14 days, 6h',
    wifiChan: 'Channel 6', firmware: 'v2.1.4',
  },
  {
    id: 'pump_control_002', name: 'ESP32 Pump Relay Controller', type: 'Fluid Control',
    location: 'Line B - Liquid Valve', status: 'Standby', ip: '192.168.1.112', signal: '-58 dBm',
    speed: '100 Hz', load: '12%', temp: '38.2 °C', ram: '210 KB free', uptime: '38 days, 12h',
    wifiChan: 'Channel 11', firmware: 'v2.0.8',
  },
  {
    id: 'temp_node_003', name: 'ESP32 Ambient Temp Sensor', type: 'Thermal Monitor',
    location: 'Line C - Storage Cryo', status: 'Active', ip: '192.168.1.121', signal: '-72 dBm',
    speed: '10 Hz', load: '4%', temp: '35.0 °C', ram: '242 KB free', uptime: '8 days, 2h',
    wifiChan: 'Channel 1', firmware: 'v1.8.9',
  },
  {
    id: 'blower_fan_005', name: 'ESP32 Blower Speed Controller', type: 'Air Flow Monitor',
    location: 'Line A - Coolant Fan', status: 'Warning', ip: '192.168.1.105', signal: '-80 dBm',
    speed: '250 Hz', load: '88%', temp: '58.4 °C', ram: '98 KB free', uptime: '3 days, 14h',
    wifiChan: 'Channel 6', firmware: 'v2.1.4',
  },
  {
    id: 'hydraulic_006', name: 'ESP32 Hydraulic Pressure Trans', type: 'Pressure Monitor',
    location: 'Line B - Hydro Jack', status: 'Active', ip: '192.168.1.116', signal: '-61 dBm',
    speed: '150 Hz', load: '42%', temp: '44.1 °C', ram: '170 KB free', uptime: '12 days, 18h',
    wifiChan: 'Channel 11', firmware: 'v2.1.0',
  },
  {
    id: 'compressor_007', name: 'ESP32 Air Compressor Analyzer', type: 'Vibration Monitor',
    location: 'Line D - Utility Block', status: 'Critical', ip: '192.168.1.132', signal: '-88 dBm',
    speed: '300 Hz', load: '95%', temp: '74.2 °C', ram: '52 KB free', uptime: '21 days, 9h',
    wifiChan: 'Channel 1', firmware: 'v2.1.2',
  },
  {
    id: 'exhaust_008', name: 'ESP32 Exhaust Fan Monitor', type: 'Air Flow Monitor',
    location: 'Line C - Vent Out', status: 'Active', ip: '192.168.1.124', signal: '-69 dBm',
    speed: '120 Hz', load: '28%', temp: '39.8 °C', ram: '204 KB free', uptime: '17 days, 4h',
    wifiChan: 'Channel 1', firmware: 'v1.9.2',
  },
  {
    id: 'conveyor_004', name: 'ESP32 Conveyor Encoder Node', type: 'Position Tracker',
    location: 'Warehouse - Loader 2', status: 'Offline', ip: '192.168.1.99', signal: 'N/A',
    speed: 'N/A', load: 'N/A', temp: 'N/A', ram: 'N/A', uptime: 'N/A',
    wifiChan: 'N/A', firmware: 'v2.0.4',
  },
];
