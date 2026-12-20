# CareerConnect Developer Manual

**Developer:** Mamadou Niang  
**Course:** INST377  
**Project:** CareerConnect

## 1. Project Overview

CareerConnect is a job search platform designed to help college students and recent graduates discover internships and entry-level opportunities.

Users can search for jobs by title and location, view job listings, and save opportunities for later.

## 2. Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Supabase
- Arbeitnow Job Board API
- Chart.js
- SweetAlert2

## 3. Installation Instructions

1. Clone the CareerConnect GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the required dependencies:

```bash
npm install
```

4. Create a `.env` file in the main project folder.
5. Add the Supabase environment variables:

```text
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_publishable_key
```

6. Start the application:

```bash
npm start
```

7. Open `http://localhost:3000` in your browser.

## 4. Application Pages

### Home Page

Users can search for jobs by job title and location. Job listings are retrieved from the Arbeitnow API and displayed as cards.

### Saved Jobs Page

Users can view opportunities they previously saved. Chart.js displays an overview of saved job application statuses.

### About Page

Provides information about CareerConnect, its purpose, and the technologies used.

## 5. API Endpoints

### GET /jobs

Retrieves job listings from the Arbeitnow Job Board API. Supports searching by job title, company, and location.

### GET /saved-jobs

Retrieves saved job records from the Supabase database.

### POST /saved-jobs

Adds a job to the Supabase saved_jobs table.

Request body:

```json
{
  "job_title": "Software Engineer",
  "company_name": "Example Company",
  "location": "Berlin",
  "job_url": "https://example.com/job"
}
```

## 6. Database Structure

The Supabase database contains a table named `saved_jobs`.

Columns:

- id
- created_at
- job_title
- company_name
- location
- job_url
- application_status

## 7. JavaScript Libraries

### Chart.js

Used to display a doughnut chart showing saved job application statuses.

### SweetAlert2

Used to display confirmation and error messages when users save jobs.

## 8. Known Issues and Future Improvements

- Job listings depend on the availability of the external Arbeitnow API.
- The application does not currently have individual user accounts.
- Job listings could be filtered further by internship and entry-level categories.
- Application status editing could be expanded in future versions.
