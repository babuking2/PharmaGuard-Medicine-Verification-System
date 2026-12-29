import 'dotenv/config';
import bcrypt from 'bcryptjs';
import {connectDB} from './config/db.js';
import {User,Medicine} from './models.js';
await connectDB();
await User.deleteMany({email:{$in:['admin@pharmaguard.local','pharmacist@pharmaguard.local']}});
await User.create([
 {name:'Demo Administrator',email:'admin@pharmaguard.local',passwordHash:await bcrypt.hash('Admin123!',12),role:'admin'},
 {name:'Demo Pharmacist',email:'pharmacist@pharmaguard.local',passwordHash:await bcrypt.hash('Pharma123!',12),role:'pharmacist'}
]);
await Medicine.deleteMany({source:'Fictional demo seed'});
await Medicine.insertMany([
 {name:'Paracetamol 500 mg',brand:'DemoCare',manufacturer:'Demo Pharma Ltd',registrationNumber:'DEMO-REG-001',gtin:'09506000134352',batchNumber:'PC-2026-001',serialNumber:'PG000001',mfgDate:'2026-01-01',expiryDate:'2028-01-01',dosageForm:'Tablet',strength:'500 mg',source:'Fictional demo seed'},
 {name:'Cetirizine 10 mg',brand:'AllerDemo',manufacturer:'Demo Pharma Ltd',registrationNumber:'DEMO-REG-002',gtin:'09506000134369',batchNumber:'CZ-2025-014',serialNumber:'PG000002',mfgDate:'2025-01-01',expiryDate:'2026-12-01',dosageForm:'Tablet',strength:'10 mg',source:'Fictional demo seed'}
]);
console.log('Demo data seeded');process.exit(0);
