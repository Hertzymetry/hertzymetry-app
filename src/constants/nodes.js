// Same nodes as the web dashboard — must stay in sync
export const NODES = [
  { id: 'heavy_motor_001', label: 'Heavy Motor 001', location: 'Line A - Floor 1' },
  { id: 'pump_control_002', label: 'Pump Control 002', location: 'Line B - Liquid Valve' },
  { id: 'temp_node_003', label: 'Temp Node 003', location: 'Line C - Storage Cryo' },
  { id: 'blower_fan_005', label: 'Blower Fan 005', location: 'Line A - Coolant Fan' },
  { id: 'conveyor_006', label: 'Conveyor 006', location: 'Line D - Assembly Belt' },
];

export function getNodeLabel(nodeId) {
  return NODES.find((n) => n.id === nodeId)?.label ?? nodeId;
}
