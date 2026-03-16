export interface Equipment {
  id: string;
  name: string;
  category: 'Tractor' | 'Harvester' | 'Rotavator' | 'Cultivator' | 'Seeder' | 'Sprayer' | 'Plough'
    | 'Power Tiller' | 'Paddy Transplanter' | 'Thresher' | 'Sugarcane Harvester'
    | 'Laser Land Leveler' | 'Mulcher' | 'Disc Harrow' | 'Seed Drill'
    | 'Fertilizer Spreader' | 'Boom Sprayer' | 'Potato Harvester' | 'Maize Sheller'
    | 'Reaper' | 'Bale Loader' | 'Chaff Cutter' | 'Water Pump' | 'Tractor Trailer'
    | 'Soil Cultivator' | 'Rotary Tiller' | 'Post Hole Digger';
  description: string;
  pricePerUnit: number;
  unitType: 'hour' | 'day';
  distance: number;
  isAvailable: boolean;
  rating: number;
  reviews: number;
  ownerName: string;
  location: string;
  imageUrl: string;
  lat: number;
  lng: number;
}

export interface Booking {
  id: string;
  equipmentId: string;
  equipmentName: string;
  startDate: string;
  duration: number;
  unitType: 'hour' | 'day';
  totalPrice: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  farmerName: string;
}

export const mockEquipment: Equipment[] = [
  // Original 8
  { id: '1', name: 'Mahindra 575 DI Tractor', category: 'Tractor', description: '45 HP tractor suitable for ploughing and hauling. Well maintained with new tyres.', pricePerUnit: 500, unitType: 'hour', distance: 2.3, isAvailable: true, rating: 4.5, reviews: 23, ownerName: 'Ramesh Kumar', location: 'Mandya, Karnataka', imageUrl: '', lat: 12.52, lng: 76.90 },
  { id: '2', name: 'John Deere Combine Harvester', category: 'Harvester', description: 'Self-propelled combine harvester for rice and wheat. High efficiency.', pricePerUnit: 3500, unitType: 'day', distance: 5.1, isAvailable: true, rating: 4.8, reviews: 45, ownerName: 'Suresh Patil', location: 'Raichur, Karnataka', imageUrl: '', lat: 16.20, lng: 77.37 },
  { id: '3', name: 'Shaktiman Rotavator', category: 'Rotavator', description: '5 feet rotavator for soil preparation. Works with 35+ HP tractors.', pricePerUnit: 400, unitType: 'hour', distance: 1.8, isAvailable: true, rating: 4.2, reviews: 12, ownerName: 'Venkatesh Gowda', location: 'Mysuru, Karnataka', imageUrl: '', lat: 12.31, lng: 76.66 },
  { id: '4', name: 'Spring Loaded Cultivator', category: 'Cultivator', description: '9 tyne spring loaded cultivator for deep soil tillage.', pricePerUnit: 350, unitType: 'hour', distance: 3.5, isAvailable: false, rating: 4.0, reviews: 8, ownerName: 'Manjunath Reddy', location: 'Bellary, Karnataka', imageUrl: '', lat: 15.14, lng: 76.92 },
  { id: '5', name: 'Seed Drill Machine', category: 'Seeder', description: '11 row seed drill for precise sowing. Saves seeds and time.', pricePerUnit: 300, unitType: 'hour', distance: 4.2, isAvailable: true, rating: 4.3, reviews: 15, ownerName: 'Anand Hegde', location: 'Dharwad, Karnataka', imageUrl: '', lat: 15.46, lng: 75.01 },
  { id: '6', name: 'Boom Sprayer 500L', category: 'Sprayer', description: '500 litre boom sprayer for pesticide and fertilizer application.', pricePerUnit: 250, unitType: 'hour', distance: 1.2, isAvailable: true, rating: 4.6, reviews: 30, ownerName: 'Prakash Naik', location: 'Hassan, Karnataka', imageUrl: '', lat: 13.00, lng: 76.10 },
  { id: '7', name: 'MB Plough 2-Bottom', category: 'Plough', description: 'Heavy duty 2-bottom MB plough for deep ploughing.', pricePerUnit: 350, unitType: 'hour', distance: 6.0, isAvailable: true, rating: 4.1, reviews: 10, ownerName: 'Basavaraj Desai', location: 'Hubli, Karnataka', imageUrl: '', lat: 15.36, lng: 75.12 },
  { id: '8', name: 'Eicher 380 Tractor', category: 'Tractor', description: '38 HP tractor ideal for light duty farming operations.', pricePerUnit: 450, unitType: 'hour', distance: 3.0, isAvailable: true, rating: 4.4, reviews: 18, ownerName: 'Mahadeva Swamy', location: 'Tumkur, Karnataka', imageUrl: '', lat: 13.34, lng: 77.10 },

  // New 20 equipment types
  { id: '9', name: 'Honda Power Tiller', category: 'Power Tiller', description: '9 HP power tiller for small and medium farms. Ideal for paddy fields.', pricePerUnit: 450, unitType: 'hour', distance: 2.0, isAvailable: true, rating: 4.3, reviews: 19, ownerName: 'Nagaraj Shetty', location: 'Bangalore, Karnataka', imageUrl: '', lat: 12.97, lng: 77.59 },
  { id: '10', name: 'Yanji Paddy Transplanter', category: 'Paddy Transplanter', description: '8-row riding type paddy transplanter for efficient rice planting.', pricePerUnit: 2500, unitType: 'day', distance: 4.5, isAvailable: true, rating: 4.7, reviews: 22, ownerName: 'Girish Bhat', location: 'Shimoga, Karnataka', imageUrl: '', lat: 13.93, lng: 75.57 },
  { id: '11', name: 'Multi-Crop Thresher', category: 'Thresher', description: 'Handles wheat, rice, maize and other grains. High throughput capacity.', pricePerUnit: 1800, unitType: 'day', distance: 3.8, isAvailable: true, rating: 4.4, reviews: 16, ownerName: 'Ravi Kulkarni', location: 'Belgaum, Karnataka', imageUrl: '', lat: 15.85, lng: 74.50 },
  { id: '12', name: 'Sugarcane Harvester Machine', category: 'Sugarcane Harvester', description: 'Mechanized sugarcane harvester. Cuts and cleans sugarcane efficiently.', pricePerUnit: 5000, unitType: 'day', distance: 7.2, isAvailable: true, rating: 4.6, reviews: 28, ownerName: 'Siddaraju KS', location: 'Mandya, Karnataka', imageUrl: '', lat: 12.52, lng: 76.89 },
  { id: '13', name: 'Trimble Laser Land Leveler', category: 'Laser Land Leveler', description: 'Precision laser-guided land leveling for improved irrigation efficiency.', pricePerUnit: 4000, unitType: 'day', distance: 5.5, isAvailable: false, rating: 4.8, reviews: 35, ownerName: 'Deepak Jain', location: 'Davangere, Karnataka', imageUrl: '', lat: 14.47, lng: 75.92 },
  { id: '14', name: 'Fieldking Mulcher', category: 'Mulcher', description: 'Mulcher for crop residue management. Helps in zero-tillage farming.', pricePerUnit: 600, unitType: 'hour', distance: 3.2, isAvailable: true, rating: 4.2, reviews: 11, ownerName: 'Kiran Patel', location: 'Gadag, Karnataka', imageUrl: '', lat: 15.43, lng: 75.63 },
  { id: '15', name: 'Mounted Disc Harrow', category: 'Disc Harrow', description: '16-disc heavy duty harrow for primary and secondary tillage.', pricePerUnit: 500, unitType: 'hour', distance: 2.8, isAvailable: true, rating: 4.3, reviews: 14, ownerName: 'Vishwanath Rao', location: 'Gulbarga, Karnataka', imageUrl: '', lat: 17.33, lng: 76.83 },
  { id: '16', name: 'Zero-Till Seed Drill', category: 'Seed Drill', description: '13-row zero-till seed drill for direct sowing without ploughing.', pricePerUnit: 350, unitType: 'hour', distance: 4.0, isAvailable: true, rating: 4.5, reviews: 20, ownerName: 'Santosh Reddy', location: 'Bidar, Karnataka', imageUrl: '', lat: 17.91, lng: 77.52 },
  { id: '17', name: 'Tractor Mounted Fertilizer Spreader', category: 'Fertilizer Spreader', description: '500 kg capacity broadcast spreader for granular fertilizers.', pricePerUnit: 300, unitType: 'hour', distance: 1.5, isAvailable: true, rating: 4.1, reviews: 9, ownerName: 'Ashok Gowda', location: 'Chitradurga, Karnataka', imageUrl: '', lat: 14.23, lng: 76.40 },
  { id: '18', name: 'Boom Sprayer 800L', category: 'Boom Sprayer', description: '800 litre hydraulic boom sprayer with 12m spray width.', pricePerUnit: 400, unitType: 'hour', distance: 2.5, isAvailable: true, rating: 4.4, reviews: 17, ownerName: 'Mahesh Kumar', location: 'Koppal, Karnataka', imageUrl: '', lat: 15.35, lng: 76.15 },
  { id: '19', name: 'Potato Digger Harvester', category: 'Potato Harvester', description: 'Single row potato harvester with soil separator and conveyor belt.', pricePerUnit: 2000, unitType: 'day', distance: 6.5, isAvailable: true, rating: 4.3, reviews: 13, ownerName: 'Rajendra Singh', location: 'Hassan, Karnataka', imageUrl: '', lat: 13.01, lng: 76.10 },
  { id: '20', name: 'Electric Maize Sheller', category: 'Maize Sheller', description: 'High capacity electric maize shelling machine. 1000 kg/hour output.', pricePerUnit: 1200, unitType: 'day', distance: 3.0, isAvailable: true, rating: 4.2, reviews: 10, ownerName: 'Hanumantha Reddy', location: 'Haveri, Karnataka', imageUrl: '', lat: 14.79, lng: 75.40 },
  { id: '21', name: 'Self-Propelled Reaper', category: 'Reaper', description: 'Walk-behind reaper for cutting wheat, rice and other crops.', pricePerUnit: 1500, unitType: 'day', distance: 4.8, isAvailable: true, rating: 4.5, reviews: 21, ownerName: 'Ganesh Yadav', location: 'Raichur, Karnataka', imageUrl: '', lat: 16.21, lng: 77.36 },
  { id: '22', name: 'Hydraulic Bale Loader', category: 'Bale Loader', description: 'Tractor-mounted bale loader for handling round and square bales.', pricePerUnit: 1800, unitType: 'day', distance: 8.0, isAvailable: false, rating: 4.0, reviews: 7, ownerName: 'Shivaraj Patil', location: 'Dharwad, Karnataka', imageUrl: '', lat: 15.46, lng: 75.02 },
  { id: '23', name: 'Chaff Cutter Machine', category: 'Chaff Cutter', description: 'Electric chaff cutter for preparing animal feed from dry fodder.', pricePerUnit: 800, unitType: 'day', distance: 1.8, isAvailable: true, rating: 4.3, reviews: 15, ownerName: 'Mallesh Gowda', location: 'Mandya, Karnataka', imageUrl: '', lat: 12.53, lng: 76.91 },
  { id: '24', name: 'Diesel Water Pump 5HP', category: 'Water Pump', description: '5 HP diesel water pump for irrigation. 500 LPM flow rate.', pricePerUnit: 200, unitType: 'hour', distance: 0.8, isAvailable: true, rating: 4.6, reviews: 32, ownerName: 'Shivakumar BN', location: 'Mysuru, Karnataka', imageUrl: '', lat: 12.30, lng: 76.65 },
  { id: '25', name: 'Hydraulic Tractor Trailer 6T', category: 'Tractor Trailer', description: '6 tonne capacity hydraulic tipping trailer for farm transport.', pricePerUnit: 1500, unitType: 'day', distance: 3.5, isAvailable: true, rating: 4.4, reviews: 18, ownerName: 'Chandrashekar', location: 'Tumkur, Karnataka', imageUrl: '', lat: 13.35, lng: 77.11 },
  { id: '26', name: 'Heavy Duty Soil Cultivator', category: 'Soil Cultivator', description: '11 tyne heavy duty soil cultivator for deep field preparation.', pricePerUnit: 400, unitType: 'hour', distance: 2.2, isAvailable: true, rating: 4.1, reviews: 9, ownerName: 'Jagadish Rao', location: 'Bellary, Karnataka', imageUrl: '', lat: 15.15, lng: 76.93 },
  { id: '27', name: 'Rotary Tiller 48 inch', category: 'Rotary Tiller', description: '48 inch rotary tiller for fine soil preparation. PTO driven.', pricePerUnit: 450, unitType: 'hour', distance: 2.6, isAvailable: true, rating: 4.2, reviews: 12, ownerName: 'Naveen Kumar', location: 'Shimoga, Karnataka', imageUrl: '', lat: 13.94, lng: 75.58 },
  { id: '28', name: 'Tractor Post Hole Digger', category: 'Post Hole Digger', description: '12 inch auger post hole digger for fencing and plantation.', pricePerUnit: 350, unitType: 'hour', distance: 5.0, isAvailable: true, rating: 4.0, reviews: 8, ownerName: 'Lokesh Reddy', location: 'Chitradurga, Karnataka', imageUrl: '', lat: 14.24, lng: 76.41 },
];

export const mockBookings: Booking[] = [
  { id: 'b1', equipmentId: '1', equipmentName: 'Mahindra 575 DI Tractor', startDate: '2026-03-15', duration: 4, unitType: 'hour', totalPrice: 2000, status: 'approved', farmerName: 'Raju Farmer' },
  { id: 'b2', equipmentId: '2', equipmentName: 'John Deere Combine Harvester', startDate: '2026-03-16', duration: 2, unitType: 'day', totalPrice: 7000, status: 'pending', farmerName: 'Sunil Kumar' },
  { id: 'b3', equipmentId: '6', equipmentName: 'Boom Sprayer 500L', startDate: '2026-03-12', duration: 3, unitType: 'hour', totalPrice: 750, status: 'completed', farmerName: 'Raju Farmer' },
];

export const mockWeather = {
  temp: 32,
  condition: 'Sunny',
  rainProb: '10%',
  humidity: '45%',
  windSpeed: '12 km/h',
  advice: 'weather.advice',
};

export function getRecommendation(crop: string, landSize: number, activity: string): { equipment: string; reason: string } {
  if (activity === 'harvesting' && crop === 'sugarcane') return { equipment: 'Sugarcane Harvester', reason: `Mechanized sugarcane harvesting for ${landSize} acres` };
  if (activity === 'harvesting' && crop === 'maize') return { equipment: 'Maize Sheller + Reaper', reason: `Reaper for cutting and sheller for processing ${landSize} acres of maize` };
  if (activity === 'harvesting' && crop === 'rice') return { equipment: 'Harvester + Paddy Transplanter', reason: `Combine harvester for ${landSize} acres of rice. Use Paddy Transplanter for next season.` };
  if (activity === 'harvesting') return { equipment: 'Harvester + Reaper', reason: `Optimal for harvesting ${crop} on ${landSize} acres` };
  if (activity === 'spraying') return { equipment: 'Boom Sprayer + Fertilizer Spreader', reason: `Boom sprayer for pesticides and spreader for fertilizers on ${landSize} acres of ${crop}` };
  if (activity === 'sowing' && landSize > 5) return { equipment: 'Seed Drill + Fertilizer Spreader', reason: `Zero-till seed drill with fertilizer spreader for ${landSize} acres of ${crop}` };
  if (activity === 'sowing') return { equipment: 'Seeder + Seed Drill', reason: `Precise sowing for ${crop} on ${landSize} acres` };
  if (activity === 'ploughing' && landSize > 10) return { equipment: 'Tractor + Disc Harrow + Laser Land Leveler', reason: `Heavy duty land preparation for ${landSize} acres with precision leveling` };
  if (activity === 'ploughing' && landSize > 5) return { equipment: 'Tractor + Rotavator + Disc Harrow', reason: `Heavy duty ploughing and soil preparation for ${landSize} acres` };
  if (activity === 'ploughing' && landSize <= 2) return { equipment: 'Power Tiller + Rotary Tiller', reason: `Power tiller ideal for ${landSize} acres of ${crop} — compact and efficient` };
  if (activity === 'ploughing') return { equipment: 'Tractor + Rotavator + Soil Cultivator', reason: `Standard ploughing and cultivation for ${landSize} acres of ${crop}` };
  return { equipment: 'Power Tiller', reason: `General purpose for ${landSize} acres` };
}
