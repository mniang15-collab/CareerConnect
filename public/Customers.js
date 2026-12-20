
async function searchJobs() {
    const search = document.getElementById('jobSearch').value;
    const location = document.getElementById('locationSearch').value;

    const jobListings = document.getElementById('jobListings');
    const jobMessage = document.getElementById('jobMessage');

    jobListings.innerHTML = '';
    jobMessage.textContent = 'Searching for jobs...';

    try {
        const response = await fetch(
            `/jobs?search=${encodeURIComponent(search)}&location=${encodeURIComponent(location)}`
        );

        const jobs = await response.json();

        if (!response.ok) {
            throw new Error('Unable to load jobs');
        }

        jobMessage.textContent = '';

        if (jobs.length === 0) {
            jobMessage.textContent = 'No jobs found. Try another search.';
            return;
        }

        // Display each job as a card
        jobs.forEach((job) => {
            const jobCard = document.createElement('div');
            jobCard.setAttribute('class', 'job-card');

            const jobTitle = document.createElement('h3');
            jobTitle.textContent = job.title;

            const companyName = document.createElement('p');
            companyName.textContent = 'Company: ' + job.company_name;

            const jobLocation = document.createElement('p');
            jobLocation.textContent = 'Location: ' + job.location;

            const jobType = document.createElement('p');
            jobType.textContent = job.remote ? 'Remote' : 'On-site';

            const jobLink = document.createElement('a');
            jobLink.textContent = 'View Job';
            jobLink.href = job.url;
            jobLink.target = '_blank';
            jobLink.rel = 'noopener noreferrer';

            // Create a Save Job button
            const saveButton = document.createElement('button');
            saveButton.textContent = 'Save Job';

            saveButton.addEventListener('click', function () {
                saveJob(job);
            });

            jobCard.appendChild(jobTitle);
            jobCard.appendChild(companyName);
            jobCard.appendChild(jobLocation);
            jobCard.appendChild(jobType);
            jobCard.appendChild(jobLink);
            jobCard.appendChild(saveButton);

            jobListings.appendChild(jobCard);
        });

        jobMessage.textContent = jobs.length + ' job listings found.';

    } catch (error) {
        console.log('Error:', error);
        jobMessage.textContent = 'Something went wrong. Please try again.';
    }
}

// Save a job to the Supabase database
async function saveJob(job) {
    try {
        const response = await fetch('/saved-jobs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                job_title: job.title,
                company_name: job.company_name,
                location: job.location,
                job_url: job.url
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        // Show a confirmation using SweetAlert2
        Swal.fire({
            title: 'Job Saved!',
            text: 'This opportunity has been added to your saved jobs.',
            icon: 'success',
            confirmButtonColor: '#1c65a6'
        });

    } catch (error) {
        console.log('Error saving job:', error);

        Swal.fire({
            title: 'Something went wrong',
            text: 'Unable to save this job. Please try again.',
            icon: 'error',
            confirmButtonColor: '#1c65a6'
        });
    }
}

// Search when the button is clicked
document.getElementById('searchButton').addEventListener('click', searchJobs);
