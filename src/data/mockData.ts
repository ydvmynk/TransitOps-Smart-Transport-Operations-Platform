export const vehicles = [
  { id: 'V-001', name: 'Freightliner Cascadia', status: 'Active', type: 'Heavy Truck', location: 'Chicago, IL', fuelLevel: 78, mileage: 124500, registrationNumber: 'IL-8492X', capacity: '80,000 lbs', driverAssignment: 'Driver 1', maintenanceStatus: 'Good' },
  { id: 'V-002', name: 'Volvo VNL 860', status: 'Active', type: 'Heavy Truck', location: 'St. Louis, MO', fuelLevel: 45, mileage: 89200, registrationNumber: 'MO-1123Y', capacity: '80,000 lbs', driverAssignment: 'Driver 3', maintenanceStatus: 'Good' },
  { id: 'V-003', name: 'Kenworth T680', status: 'Maintenance', type: 'Heavy Truck', location: 'Dallas, TX', fuelLevel: 12, mileage: 215000, registrationNumber: 'TX-4432A', capacity: '80,000 lbs', driverAssignment: 'Unassigned', maintenanceStatus: 'Critical' },
  { id: 'V-004', name: 'Peterbilt 579', status: 'Available', type: 'Heavy Truck', location: 'Houston, TX', fuelLevel: 100, mileage: 45000, registrationNumber: 'TX-9981B', capacity: '80,000 lbs', driverAssignment: 'Unassigned', maintenanceStatus: 'Good' },
  { id: 'V-005', name: 'Ford Transit 350', status: 'Active', type: 'Van', location: 'Chicago, IL', fuelLevel: 62, mileage: 32000, registrationNumber: 'IL-2211C', capacity: '3,500 lbs', driverAssignment: 'Driver 4', maintenanceStatus: 'Due Soon' },
  { id: 'V-006', name: 'Ram ProMaster', status: 'Available', type: 'Van', location: 'Indianapolis, IN', fuelLevel: 85, mileage: 18500, registrationNumber: 'IN-7765D', capacity: '4,000 lbs', driverAssignment: 'Unassigned', maintenanceStatus: 'Good' },
];

export const drivers = [
  { 
    id: 'D-101', name: 'Driver 1', status: 'On Duty', phone: '(555) 123-4567', vehicle: 'V-001', hoursToday: 6.5, 
    licenseNumber: 'CDL-492811', licenseExpiry: '2027-05-14', 
    safetyScore: 98, experienceYears: 12, licenseCategory: 'Class A CDL',
    documents: [{ name: 'Medical Card', status: 'Valid' }, { name: 'Background Check', status: 'Valid' }],
    tripHistory: { completed: 420, totalMiles: 154000 }
  },
  { 
    id: 'D-102', name: 'Driver 2', status: 'Off Duty', phone: '(555) 234-5678', vehicle: 'None', hoursToday: 0,
    licenseNumber: 'CDL-893022', licenseExpiry: '2026-08-02', 
    safetyScore: 95, experienceYears: 8, licenseCategory: 'Class A CDL',
    documents: [{ name: 'Medical Card', status: 'Expiring Soon' }, { name: 'Background Check', status: 'Valid' }],
    tripHistory: { completed: 280, totalMiles: 92000 }
  },
  { 
    id: 'D-103', name: 'Driver 3', status: 'On Duty', phone: '(555) 345-6789', vehicle: 'V-002', hoursToday: 4.2,
    licenseNumber: 'CDL-228913', licenseExpiry: '2028-11-20', 
    safetyScore: 99, experienceYears: 15, licenseCategory: 'Class A CDL',
    documents: [{ name: 'Medical Card', status: 'Valid' }, { name: 'Background Check', status: 'Valid' }],
    tripHistory: { completed: 850, totalMiles: 320000 }
  },
  { 
    id: 'D-104', name: 'Driver 4', status: 'Suspended', phone: '(555) 456-7890', vehicle: 'None', hoursToday: 0,
    licenseNumber: 'CDL-774209', licenseExpiry: '2026-02-15', 
    safetyScore: 68, experienceYears: 3, licenseCategory: 'Class B CDL',
    documents: [{ name: 'Medical Card', status: 'Invalid' }, { name: 'Background Check', status: 'Valid' }],
    tripHistory: { completed: 45, totalMiles: 12000 }
  },
  { 
    id: 'D-105', name: 'Driver 5', status: 'Off Duty', phone: '(555) 567-8901', vehicle: 'None', hoursToday: 0,
    licenseNumber: 'CDL-119028', licenseExpiry: '2029-01-10', 
    safetyScore: 92, experienceYears: 6, licenseCategory: 'Class A CDL',
    documents: [{ name: 'Medical Card', status: 'Valid' }, { name: 'Background Check', status: 'Valid' }],
    tripHistory: { completed: 190, totalMiles: 65000 }
  },
  { 
    id: 'D-106', name: 'Driver 6', status: 'On Duty', phone: '(555) 678-9012', vehicle: 'V-005', hoursToday: 2.1,
    licenseNumber: 'CDL-998234', licenseExpiry: '2026-07-30', 
    safetyScore: 88, experienceYears: 4, licenseCategory: 'Class C CDL',
    documents: [{ name: 'Medical Card', status: 'Valid' }, { name: 'Background Check', status: 'Valid' }],
    tripHistory: { completed: 120, totalMiles: 35000 }
  },
];

export const recentTrips = [
  { 
    id: 'TRP-8492', driver: 'Driver 1', vehicle: 'V-001', origin: 'Chicago, IL', destination: 'Detroit, MI', 
    status: 'In Transit', progress: 65, eta: '14:30', departureTime: '09:00', arrivalTime: '-', cargoWeight: '42,000 lbs',
    timelineStatus: 'In Transit', coordinates: { start: {x: 65, y: 40}, end: {x: 72, y: 38}, current: {x: 69, y: 39} }
  },
  { 
    id: 'TRP-8491', driver: 'Driver 3', vehicle: 'V-002', origin: 'St. Louis, MO', destination: 'Kansas City, MO', 
    status: 'In Transit', progress: 30, eta: '16:45', departureTime: '11:15', arrivalTime: '-', cargoWeight: '18,500 lbs',
    timelineStatus: 'Dispatched', coordinates: { start: {x: 55, y: 50}, end: {x: 48, y: 48}, current: {x: 52, y: 49} }
  },
  { 
    id: 'TRP-8490', driver: 'Driver 4', vehicle: 'V-005', origin: 'Chicago, IL', destination: 'Milwaukee, WI', 
    status: 'Completed', progress: 100, eta: '-', departureTime: '06:30', arrivalTime: '08:15', cargoWeight: '3,200 lbs',
    timelineStatus: 'Completed', coordinates: { start: {x: 65, y: 40}, end: {x: 63, y: 33}, current: {x: 63, y: 33} }
  },
  { 
    id: 'TRP-8489', driver: 'Driver 2', vehicle: 'V-004', origin: 'Houston, TX', destination: 'Austin, TX', 
    status: 'Completed', progress: 100, eta: '-', departureTime: '14:00', arrivalTime: '16:45', cargoWeight: '75,000 lbs',
    timelineStatus: 'Completed', coordinates: { start: {x: 55, y: 85}, end: {x: 50, y: 80}, current: {x: 50, y: 80} }
  },
  { 
    id: 'TRP-8493', driver: 'Unassigned', vehicle: 'Unassigned', origin: 'Dallas, TX', destination: 'Denver, CO', 
    status: 'Draft', progress: 0, eta: '-', departureTime: '-', arrivalTime: '-', cargoWeight: '62,000 lbs',
    timelineStatus: 'Draft', coordinates: { start: {x: 52, y: 80}, end: {x: 35, y: 45}, current: {x: 52, y: 80} }
  },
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

export const fuelAnalyticsData = [
  { name: 'W1', consumption: 4000, cost: 12000 },
  { name: 'W2', consumption: 3800, cost: 11400 },
  { name: 'W3', consumption: 4200, cost: 12600 },
  { name: 'W4', consumption: 3900, cost: 11700 },
];

export const maintenanceAlerts = [
  { id: 'MA-001', vehicle: 'V-003', issue: 'Engine Diagnostics', priority: 'High', date: 'Today' },
  { id: 'MA-002', vehicle: 'V-008', issue: 'Brake Pad Replacement', priority: 'Medium', date: 'Tomorrow' },
  { id: 'MA-003', vehicle: 'V-012', issue: 'Oil Change 10k', priority: 'Low', date: 'In 3 days' },
];

export const liveAlerts = [
  { id: 'LA-1', type: 'Speeding', message: 'V-001 exceeded speed limit by 15mph', time: '5m ago', severity: 'warning' },
  { id: 'LA-2', type: 'Route Deviation', message: 'V-005 off designated route', time: '12m ago', severity: 'info' },
  { id: 'LA-3', type: 'Hard Braking', message: 'V-002 recorded hard braking event', time: '1h ago', severity: 'warning' },
];

export const activityTimeline = [
  { id: 1, title: 'Trip Completed', description: 'TRP-8490 finished successfully.', time: '10:42 AM', type: 'success' },
  { id: 2, title: 'Maintenance Started', description: 'V-003 entered shop for engine diagnostics.', time: '09:15 AM', type: 'warning' },
  { id: 3, title: 'Refueling', description: 'V-001 refueled 80 gallons at Pilot Flying J.', time: '08:30 AM', type: 'info' },
  { id: 4, title: 'Driver Logged In', description: 'Driver 1 started shift.', time: '06:00 AM', type: 'default' },
];

export const weatherData = {
  location: 'Chicago, IL (HQ)',
  condition: 'Partly Cloudy',
  temp: 72,
  wind: '12 mph SW',
  forecast: 'Clear skies expected later tonight. Good driving conditions.'
};

export const vehicleDiagnostics = [
  {
    id: 'V-001',
    overallHealth: 92,
    oilLife: 78,
    tireTread: { frontLeft: 8, frontRight: 8, rearLeft: 7, rearRight: 7 }, // in /32 inch
    brakePad: 65, // percentage
    batteryVoltage: 13.8,
    engineTemp: 195, // Fahrenheit
    lastServiced: '2026-06-15'
  },
  {
    id: 'V-003',
    overallHealth: 45,
    oilLife: 12,
    tireTread: { frontLeft: 4, frontRight: 4, rearLeft: 5, rearRight: 5 },
    brakePad: 15, // critical
    batteryVoltage: 11.2, // warning
    engineTemp: 220, // high
    lastServiced: '2025-11-20'
  }
];

export const maintenanceSchedule = [
  { id: 'MS-1', vehicle: 'V-005', task: 'Oil Change', date: '2026-07-15', status: 'Scheduled' },
  { id: 'MS-2', vehicle: 'V-008', task: 'Brake Inspection', date: '2026-07-16', status: 'Scheduled' },
  { id: 'MS-3', vehicle: 'V-003', task: 'Engine Diagnostics', date: '2026-07-12', status: 'In Progress' },
];

export const maintenanceCosts = [
  { month: 'Jan', parts: 4500, labor: 6000 },
  { month: 'Feb', parts: 3200, labor: 4800 },
  { month: 'Mar', parts: 5100, labor: 7200 },
  { month: 'Apr', parts: 2800, labor: 4100 },
  { month: 'May', parts: 6200, labor: 8500 },
  { month: 'Jun', parts: 3900, labor: 5400 },
];

export const serviceTimeline = [
  { id: 'TL-1', date: '2026-07-10', vehicle: 'V-001', title: 'Routine Inspection', description: 'Passed 50-point inspection.', type: 'inspection' },
  { id: 'TL-2', date: '2026-07-08', vehicle: 'V-002', title: 'Tire Replacement', description: 'Replaced all 4 tires (Michelin X Line Energy).', type: 'repair' },
  { id: 'TL-3', date: '2026-07-05', vehicle: 'V-004', title: 'Preventative Maintenance', description: 'Oil and filter change.', type: 'pm' },
];

export const fuelLogs = [
  { id: 'FL-001', date: '2026-07-12', vehicle: 'V-001', driver: 'Driver 1', gallons: 120, cost: 450.50, location: 'Pilot Flying J, Chicago IL' },
  { id: 'FL-002', date: '2026-07-11', vehicle: 'V-002', driver: 'Driver 3', gallons: 85, cost: 320.00, location: 'Love\'s, St. Louis MO' },
  { id: 'FL-003', date: '2026-07-10', vehicle: 'V-005', driver: 'Driver 4', gallons: 25, cost: 95.20, location: 'Shell, Milwaukee WI' },
  { id: 'FL-004', date: '2026-07-09', vehicle: 'V-004', driver: 'Driver 2', gallons: 110, cost: 412.00, location: 'TA, Houston TX' },
];

export const expenseHistory = [
  { id: 'EXP-101', date: '2026-07-12', category: 'Tolls', amount: 45.00, description: 'I-90 Tolls', vehicle: 'V-001' },
  { id: 'EXP-102', date: '2026-07-10', category: 'Maintenance', amount: 1200.00, description: 'Brake Replacement', vehicle: 'V-002' },
  { id: 'EXP-103', date: '2026-07-08', category: 'Software', amount: 250.00, description: 'Samsara Subscription', vehicle: 'All' },
  { id: 'EXP-104', date: '2026-07-05', category: 'Fines', amount: 150.00, description: 'Parking Violation', vehicle: 'V-005' },
];

export const expenseCategories = [
  { name: 'Fuel', percentage: 65, amount: 24500, color: '#3b82f6' },
  { name: 'Maintenance', percentage: 20, amount: 7500, color: '#10b981' },
  { name: 'Tolls & Fees', percentage: 10, amount: 3800, color: '#f59e0b' },
  { name: 'Software & Misc', percentage: 5, amount: 1900, color: '#6366f1' },
];

export const vehicleFuelComparison = [
  { id: 'V-001', name: 'Freightliner Cascadia', mpg: 7.2, costPerMile: 0.58 },
  { id: 'V-002', name: 'Volvo VNL 860', mpg: 6.8, costPerMile: 0.62 },
  { id: 'V-004', name: 'Peterbilt 579', mpg: 6.5, costPerMile: 0.65 },
  { id: 'V-005', name: 'Ford Transit 350', mpg: 14.5, costPerMile: 0.28 },
];

export const revenueVsCost = [
  { month: 'Jan', revenue: 145000, cost: 92000 },
  { month: 'Feb', revenue: 138000, cost: 89000 },
  { month: 'Mar', revenue: 162000, cost: 95000 },
  { month: 'Apr', revenue: 158000, cost: 94000 },
  { month: 'May', revenue: 185000, cost: 102000 },
  { month: 'Jun', revenue: 175000, cost: 98000 },
  { month: 'Jul', revenue: 190000, cost: 105000 },
];

export const driverPerformanceMetrics = [
  { id: 'D-101', name: 'Driver 1', safetyScore: 98, onTimeRate: 95, incidents: 0 },
  { id: 'D-102', name: 'Driver 2', safetyScore: 95, onTimeRate: 92, incidents: 1 },
  { id: 'D-103', name: 'Driver 3', safetyScore: 99, onTimeRate: 98, incidents: 0 },
  { id: 'D-104', name: 'Driver 4', safetyScore: 68, onTimeRate: 85, incidents: 3 },
  { id: 'D-105', name: 'Driver 5', safetyScore: 92, onTimeRate: 90, incidents: 0 },
  { id: 'D-106', name: 'Driver 6', safetyScore: 88, onTimeRate: 89, incidents: 1 },
];

export const vehicleROI = [
  { id: 'V-001', purchaseCost: 140000, currentValue: 95000, revenueGenerated: 320000, maintenanceCost: 15000 },
  { id: 'V-002', purchaseCost: 145000, currentValue: 105000, revenueGenerated: 280000, maintenanceCost: 12000 },
  { id: 'V-004', purchaseCost: 135000, currentValue: 90000, revenueGenerated: 250000, maintenanceCost: 18000 },
  { id: 'V-005', purchaseCost: 45000, currentValue: 32000, revenueGenerated: 110000, maintenanceCost: 4000 },
];

export const notificationCenterData = [
  { id: 'NOT-01', title: 'License Expiring Soon', description: 'Driver 2 (CDL-893022) medical card expires in 3 days.', priority: 'warning', type: 'driver', time: '10 mins ago', read: false },
  { id: 'NOT-02', title: 'Critical Maintenance Required', description: 'V-003 brake pads are at critical wear level (15%). Immediate service needed.', priority: 'critical', type: 'vehicle', time: '1 hour ago', read: false },
  { id: 'NOT-03', title: 'Trip Delayed', description: 'TRP-8491 is delayed by 45 minutes due to heavy traffic on I-70.', priority: 'warning', type: 'trip', time: '2 hours ago', read: true },
  { id: 'NOT-04', title: 'Fuel Anomaly Detected', description: 'V-002 reported a 15% drop in fuel efficiency over the last 100 miles.', priority: 'critical', type: 'fuel', time: '3 hours ago', read: true },
  { id: 'NOT-05', title: 'Driver Unavailable', description: 'Driver 4 status changed to Suspended pending document verification.', priority: 'info', type: 'driver', time: '5 hours ago', read: true },
  { id: 'NOT-06', title: 'New Trip Assigned', description: 'TRP-8493 has been drafted and is pending driver assignment.', priority: 'success', type: 'trip', time: '1 day ago', read: true },
  { id: 'NOT-07', title: 'Maintenance Completed', description: 'V-005 oil change completed. Vehicle is back in active rotation.', priority: 'success', type: 'vehicle', time: '1 day ago', read: true },
];
