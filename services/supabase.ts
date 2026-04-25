import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tgsvuybetafvykgeiqjh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRnc3Z1eWJldGFmdnlrZ2VpcWpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1MjMzMzgsImV4cCI6MjA4MjA5OTMzOH0.18tG1c9MapG2MJHl-G4h8_N0T_6zn3pgodyHxAtWvLw';

export const supabase = createClient(supabaseUrl, supabaseKey);