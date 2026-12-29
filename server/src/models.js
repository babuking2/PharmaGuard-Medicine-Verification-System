import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  passwordHash:{type:String,required:true},
  role:{type:String,enum:['user','pharmacist','inspector','admin'],default:'user'}
},{timestamps:true});

const medicineSchema = new mongoose.Schema({
  name:{type:String,required:true,index:true},
  brand:String, manufacturer:{type:String,required:true},
  registrationNumber:String, gtin:{type:String,index:true},
  batchNumber:{type:String,required:true,index:true},
  serialNumber:{type:String,index:true},
  mfgDate:Date, expiryDate:Date, dosageForm:String, strength:String,
  source:{type:String,default:'Manually entered demo record'},
  status:{type:String,enum:['active','recalled','quarantined'],default:'active'}
},{timestamps:true});
medicineSchema.index({gtin:1,batchNumber:1,serialNumber:1});

const scanSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  gtin:String,batchNumber:String,serialNumber:String,
  medicine:{type:mongoose.Schema.Types.ObjectId,ref:'Medicine'},
  result:String,expiryStatus:String,duplicateSerial:Boolean,
  scannedAt:{type:Date,default:Date.now}
},{timestamps:true});

const reportSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
  medicineName:String,gtin:String,batchNumber:String,
  description:{type:String,required:true},
  contactEmail:String,status:{type:String,default:'submitted'}
},{timestamps:true});

export const User=mongoose.model('User',userSchema);
export const Medicine=mongoose.model('Medicine',medicineSchema);
export const ScanEvent=mongoose.model('ScanEvent',scanSchema);
export const Report=mongoose.model('Report',reportSchema);
