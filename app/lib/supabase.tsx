import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ceyuhjgdyxsikfgozhfb.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNleXVoamdkeXhzaWtmZ296aGZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxMjM5MjksImV4cCI6MjA5NzY5OTkyOX0.ez1DsO5979fniCCi6VIuOjJ3ZHXO6Jr2YmPUUUwfaww'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)