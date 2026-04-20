import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey || supabaseUrl === 'YOUR_SUPABASE_URL') {
  console.log('ERROR: Supabase URL/Key is missing from .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkDatabase() {
  console.log('Checking Supabase connection...');
  
  // Try inserting a dummy row
  const fakeData = {
    name: "Test System",
    phone: "1234567890",
    address: "System Check",
    postcode: "00000",
    service: "System Test",
    date: "2099-01-01",
    time: "Morning"
  };

  const { data: insertData, error: insertError } = await supabase
    .from('bookings')
    .insert([fakeData])
    .select();

  if (insertError) {
    console.log('❌ INSERTION FAILED:', insertError.message, insertError.details, insertError.hint);
  } else {
    console.log('✅ INSERTION SUCCESSFUL. Row created successfully:', insertData);
  }

  // Try reading rows
  const { data: selectData, error: selectError } = await supabase
    .from('bookings')
    .select('*')
    .limit(5);
    
  if (selectError) {
    console.log('❌ SELECT FAILED:', selectError.message);
  } else {
    console.log(`✅ SELECT SUCCESSFUL. Found ${selectData.length} recent rows in the database.`);
  }

}

checkDatabase();
