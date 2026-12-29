import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectDB } from './config/db.js';
import { User,Medicine,ScanEvent,Report } from './models.js';
import { auth,allow } from './middleware.js';

const app=express();
app.use(helmet());
app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'}));
app.use(express.json({limit:'2mb'}));
app.use('/api',rateLimit({windowMs:15*60*1000,limit:300}));
const router=express.Router();

const tokenFor=u=>jwt.sign({id:u._id},process.env.JWT_SECRET,{expiresIn:'8h'});
router.post('/auth/register',async(req,res)=>{
  try{
    const {name,email,password}=req.body;
    if(!name||!email||!password||password.length<10) return res.status(400).json({message:'Name, email and password (10+ characters) are required'});
    const exists=await User.findOne({email});
    if(exists)return res.status(409).json({message:'Email already registered'});
    const user=await User.create({name,email,passwordHash:await bcrypt.hash(password,12),role:'user'});
    res.status(201).json({token:tokenFor(user),user:{id:user._id,name:user.name,email:user.email,role:user.role}});
  }catch(e){res.status(400).json({message:'Could not register account'});}
});
router.post('/auth/login',async(req,res)=>{
  const user=await User.findOne({email:req.body.email});
  if(!user||!await bcrypt.compare(req.body.password||'',user.passwordHash))return res.status(401).json({message:'Invalid email or password'});
  res.json({token:tokenFor(user),user:{id:user._id,name:user.name,email:user.email,role:user.role}});
});
router.get('/auth/me',auth,(req,res)=>res.json({user:req.user}));

router.get('/medicines',auth,async(req,res)=>{
  const s=(req.query.search||'').trim();
  const filter=s?{$or:['name','brand','manufacturer','gtin','batchNumber','registrationNumber'].map(k=>({[k]:{$regex:s,$options:'i'}}))}:{};
  res.json(await Medicine.find(filter).sort({updatedAt:-1}).limit(100));
});
router.get('/medicines/:id',auth,async(req,res)=>{
  const m=await Medicine.findById(req.params.id); if(!m)return res.status(404).json({message:'Record not found'}); res.json(m);
});
router.post('/medicines',auth,allow('pharmacist','inspector','admin'),async(req,res)=>{
  try{
    const fields=['name','brand','manufacturer','registrationNumber','gtin','batchNumber','serialNumber','mfgDate','expiryDate','dosageForm','strength','source'];
    const data=Object.fromEntries(fields.filter(k=>req.body[k]!==undefined).map(k=>[k,req.body[k]]));
    if(!data.name||!data.manufacturer||!data.batchNumber)return res.status(400).json({message:'Name, manufacturer and batch number are required'});
    res.status(201).json(await Medicine.create(data));
  }catch(e){res.status(400).json({message:'Invalid medicine data'});}
});
function expiryStatus(date){
  if(!date)return 'date_unavailable';
  const d=new Date(date); if(Number.isNaN(d.getTime()))return 'invalid_date';
  const today=new Date(); today.setHours(0,0,0,0);
  const days=Math.ceil((d-today)/86400000);
  return days<0?'expired':days<=90?'near_expiry':'not_expired';
}
router.post('/verify',auth,async(req,res)=>{
  const {gtin,batchNumber,serialNumber}=req.body||{};
  if(!gtin&&!batchNumber&&!serialNumber)return res.status(400).json({message:'Enter or scan at least one identifier'});
  const query={};
  if(gtin)query.gtin=String(gtin).trim();
  if(batchNumber)query.batchNumber=String(batchNumber).trim();
  if(serialNumber)query.serialNumber=String(serialNumber).trim();
  const medicine=await Medicine.findOne(query);
  const duplicateSerial=serialNumber?!!(await ScanEvent.findOne({serialNumber,medicine:{$ne:null}})):false;
  const exp=medicine?expiryStatus(medicine.expiryDate):'unknown';
  const result=!medicine?'not_found':medicine.status!=='active'?'record_requires_review':'record_match';
  const event=await ScanEvent.create({user:req.user._id,gtin,batchNumber,serialNumber,medicine:medicine?._id,result,expiryStatus:exp,duplicateSerial});
  res.json({
    result:duplicateSerial?'duplicate_serial_review':result,
    expiryStatus:exp,
    duplicateSerial,
    message:!medicine?'No matching record in PharmaGuard database. This alone does not prove a product is counterfeit.':duplicateSerial?'Serial has appeared in earlier scans; refer for human investigation.':'Identifiers match a PharmaGuard record. This is not proof of physical authenticity.',
    medicine,eventId:event._id
  });
});
router.get('/scans',auth,async(req,res)=>res.json(await ScanEvent.find({user:req.user._id}).populate('medicine').sort({scannedAt:-1}).limit(100)));
router.post('/reports',auth,async(req,res)=>{
  const {description}=req.body||{}; if(!description||description.trim().length<10)return res.status(400).json({message:'Please provide a description of at least 10 characters'});
  const report=await Report.create({...req.body,user:req.user._id});res.status(201).json(report);
});
router.get('/reports',auth,allow('inspector','admin'),async(req,res)=>res.json(await Report.find().populate('user','name email').sort({createdAt:-1})));
router.get('/dashboard',auth,allow('inspector','admin'),async(req,res)=>{
  const [medicines,scans,reports,expired,suspicious]=await Promise.all([
    Medicine.countDocuments(),ScanEvent.countDocuments(),Report.countDocuments(),
    Medicine.countDocuments({expiryDate:{$lt:new Date()}}),
    ScanEvent.countDocuments({$or:[{result:'not_found'},{duplicateSerial:true}]})
  ]);
  res.json({medicines,scans,reports,expired,suspicious});
});
app.use('/api',router);
app.get('/health',(req,res)=>res.json({status:'ok'}));
const port=process.env.PORT||5000;
connectDB().then(()=>app.listen(port,()=>console.log(`PharmaGuard API listening on ${port}`))).catch(e=>{console.error(e);process.exit(1);});
