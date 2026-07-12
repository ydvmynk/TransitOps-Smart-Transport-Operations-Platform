export const vehicles = [
  { id: 'V-001', name: 'Freightliner Cascadia', status: 'Active', type: 'Heavy Truck', location: 'Chicago, IL', fuelLevel: 78, mileage: 124500 },
  { id: 'V-002', name: 'Volvo VNL 860', status: 'Active', type: 'Heavy Truck', location: 'St. Louis, MO', fuelLevel: 45, mileage: 89200 },
  { id: 'V-003', name: 'Kenworth T680', status: 'Maintenance', type: 'Heavy Truck', location: 'Dallas, TX', fuelLevel: 12, mileage: 215000 },
  { id: 'V-004', name: 'Peterbilt 579', status: 'Available', type: 'Heavy Truck', location: 'Houston, TX', fuelLevel: 100, mileage: 45000 },
  { id: 'V-005', name: 'Ford Transit 350', status: 'Active', type: 'Van', location: 'Chicago, IL', fuelLevel: 62, mileage: 32000 },
  { id: 'V-006', name: 'Ram ProMaster', status: 'Available', type: 'Van', location: 'Indianapolis, IN', fuelLevel: 85, mileage: 18500 },
];

export const drivers = [
  { id: 'D-101', name: 'James Wilson', status: 'On Duty', phone: '(555) 123-4567', vehicle: 'V-001', hoursToday: 6.5 },
  { id: 'D-102', name: 'Sarah Chen', status: 'Off Duty', phone: '(555) 234-5678', vehicle: 'None', hoursToday: 0 },
  { id: 'D-103', name: 'Michael Rodriguez', status: 'On Duty', phone: '(555) 345-6789', vehicle: 'V-002', hoursToday: 4.2 },
  { id: 'D-104', name: 'David Thompson', status: 'On Duty', phone: '(555) 456-7890', vehicle: 'V-005', hoursToday: 8.1 },
  { id: 'D-105', name: 'Emily Davis', status: 'Off Duty', phone: '(555) 567-8901', vehicle: 'None', hoursToday: 0 },
];

export const recentTrips = [
  { id: 'TRP-8492', driver: 'James Wilson', vehicle: 'V-001', origin: 'Chicago, IL', destination: 'Detroit, MI', status: 'In Progress', progress: 65, eta: '2h 15m' },
  { id: 'TRP-8491', driver: 'Michael Rodriguez', vehicle: 'V-002', origin: 'St. Louis, MO', destination: 'Kansas City, MO', status: 'In Progress', progress: 30, eta: '3h 45m' },
  { id: 'TRP-8490', driver: 'David Thompson', vehicle: 'V-005', origin: 'Chicago, IL', destination: 'Milwaukee, WI', status: 'Completed', progress: 100, eta: '-' },
  { id: 'TRP-8489', driver: 'Sarah Chen', vehicle: 'V-004', origin: 'Houston, TX', destination: 'Austin, TX', status: 'Completed', progress: 100, eta: '-' },
];

export const utilizationData = [
  { name: 'Mon', active: 42, idle: 8 },
  { name: 'Tue', active: 45, idle: 5 },
  { name: 'Wed', active: 38, idle: 12 },
  { name: 'Thu', active: 47, idle: 3 },
  { name: 'Fri', active: 48, idle: 2 },
  { name: 'Sat', active: 25, idle: 25 },
  { name: 'Sun', active: 20, idle: 30 },
];

export const fleetStatus = {
  active: 42,
  available: 5,
  maintenance: 3,
  total: 50
};
