const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models
const User = require('../models/users.model');
const Patient = require('../models/patient.model');
const Doctor = require('../models/doctor.model');

async function createTestUsers() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Create test patient
    console.log('Creating test patient...');
    
    // Check if patient already exists
    const existingPatientUser = await User.findOne({ userName: 'test2test' });
    if (existingPatientUser) {
      console.log('Test patient user already exists');
    } else {
      // Create Patient record
      const patient = new Patient({
        firstName: 'Test',
        lastName: 'Patient',
        email: 'test2test@example.com',
        phoneNumber: '555-0001',
        gender: 'Other'
      });
      await patient.save();
      console.log('Patient created with ID:', patient._id);

      // Hash password
      const hashedPassword = await bcrypt.hash('test2123', 10);

      // Create User account
      const patientUser = new User({
        userName: 'test2test',
        password: hashedPassword,
        entityId: patient._id,
        role: 'Patient'
      });
      await patientUser.save();
      console.log('Test patient user created successfully');
    }

    // Create test doctor
    console.log('Creating test doctor...');
    
    // Check if doctor already exists
    const existingDoctorUser = await User.findOne({ userName: 'dr.john.smith@hospital1.com' });
    if (existingDoctorUser) {
      console.log('Test doctor user already exists');
    } else {
      // Create Doctor record
      const doctor = new Doctor({
        firstName: 'John',
        lastName: 'Smith',
        email: 'dr.john.smith@hospital1.com',
        phoneNumber: '555-0002',
        gender: 'Male',
        doctorId: 'DOC001',
        department: 'Cardiology',
        specialization: 'Cardiovascular Surgery',
        availableTimeSlots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        isActive: true
      });
      await doctor.save();
      console.log('Doctor created with ID:', doctor._id);

      // Hash password
      const hashedPassword = await bcrypt.hash('SecurePassword123', 10);

      // Create User account
      const doctorUser = new User({
        userName: 'dr.john.smith@hospital1.com',
        password: hashedPassword,
        entityId: doctor._id,
        role: 'Doctor'
      });
      await doctorUser.save();
      console.log('Test doctor user created successfully');
    }

    console.log('\nTest users created successfully!');
    console.log('\nTest Login Credentials:');
    console.log('Patient:');
    console.log('  Email: test2test');
    console.log('  Password: test2123');
    console.log('Doctor:');
    console.log('  Email: dr.john.smith@hospital1.com');
    console.log('  Password: SecurePassword123');

  } catch (error) {
    console.error('Error creating test users:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the function
createTestUsers();
