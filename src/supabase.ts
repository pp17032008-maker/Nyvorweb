import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ppytshpklerjdnkljqag.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBweXRzaHBrbGVyamRua2xqcWFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAyMzAwNDksImV4cCI6MjEwNTgwNjA0OX0.iC68g3OfYLjGVUUxP0Hefv0Dv7XCNl5Z9GG-HR-fD3E';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);