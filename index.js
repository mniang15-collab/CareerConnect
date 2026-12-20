const express = require('express');
const supabaseClient = require('@supabase/supabase-js');
const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

const supabase = supabaseClient.createClient(
    supabaseUrl,
    supabaseKey
);

// HOME PAGE
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'Customers.html'));
});

// ABOUT PAGE
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// SAVED JOBS PAGE
app.get('/saved', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'saved.html'));
});

// GET CUSTOMERS
app.get('/customers', async (req, res) => {
    const { data, error } = await supabase
        .from('customer')
        .select();

    if (error) {
        console.log('Error:', error);
        return res.status(500).json({
            message: 'Unable to retrieve customers'
        });
    }

    res.json(data);
});

// ADD CUSTOMER
app.post('/customer', async (req, res) => {
    const { firstName, lastName, state } = req.body;

    if (!isValidStateAbbreviation(state)) {
        return res.status(400).json({
            message: 'Please enter a valid two-letter state abbreviation'
        });
    }

    const { data, error } = await supabase
        .from('customer')
        .insert([{
            customer_first_name: firstName,
            customer_last_name: lastName,
            customer_state: state
        }])
        .select();

    if (error) {
        console.log('Error:', error);
        return res.status(500).json({
            message: 'Unable to save customer'
        });
    }

    res.json(data);
});

// SEARCH JOBS USING ARBEITNOW API
app.get('/jobs', async (req, res) => {
    const search = req.query.search || '';
    const location = req.query.location || '';

    try {
        const response = await fetch(
            'https://www.arbeitnow.com/api/job-board-api'
        );

        if (!response.ok) {
            return res.status(500).json({
                message: 'Unable to retrieve job listings'
            });
        }

        const result = await response.json();

        let jobs = result.data || [];

        if (search) {
            jobs = jobs.filter(job =>
                (job.title || '').toLowerCase().includes(search.toLowerCase()) ||
                (job.company_name || '').toLowerCase().includes(search.toLowerCase())
            );
        }

        if (location) {
            jobs = jobs.filter(job =>
                (job.location || '').toLowerCase().includes(location.toLowerCase())
            );
        }

        res.json(jobs);

    } catch (error) {
        console.log('Job search error:', error);

        res.status(500).json({
            message: 'Something went wrong while searching for jobs'
        });
    }
});

// GET SAVED JOBS
app.get('/saved-jobs', async (req, res) => {
    const { data, error } = await supabase
        .from('saved_jobs')
        .select()
        .order('created_at', { ascending: false });

    if (error) {
        console.log('Error:', error);

        return res.status(500).json({
            message: 'Unable to retrieve saved jobs'
        });
    }

    res.json(data);
});

// SAVE A JOB
app.post('/saved-jobs', async (req, res) => {
    const {
        job_title,
        company_name,
        location,
        job_url
    } = req.body;

    const { data, error } = await supabase
        .from('saved_jobs')
        .insert([{
            job_title,
            company_name,
            location,
            job_url
        }])
        .select();

    if (error) {
        console.log('Error:', error);

        return res.status(500).json({
            message: 'Unable to save job'
        });
    }

    res.json(data);
});

// VERCEL SERVERLESS EXPORT
module.exports = app;