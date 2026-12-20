
async function loadSavedJobs() {
    const savedJobListings = document.getElementById('savedJobListings');
    const savedMessage = document.getElementById('savedMessage');

    try {
        const response = await fetch('/saved-jobs');
        const jobs = await response.json();

        if (!response.ok) {
            throw new Error('Unable to load saved jobs');
        }

        savedJobListings.innerHTML = '';

        if (jobs.length === 0) {
            savedMessage.textContent = 'You have not saved any jobs yet.';
        } else {
            savedMessage.textContent = jobs.length + ' saved jobs';

            // Display saved jobs
            jobs.forEach((job) => {
                const jobCard = document.createElement('div');
                jobCard.setAttribute('class', 'job-card');

                const jobTitle = document.createElement('h3');
                jobTitle.textContent = job.job_title;

                const companyName = document.createElement('p');
                companyName.textContent = 'Company: ' + job.company_name;

                const jobLocation = document.createElement('p');
                jobLocation.textContent = 'Location: ' + job.location;

                const jobStatus = document.createElement('p');
                jobStatus.textContent = 'Status: ' + job.application_status;

                const jobLink = document.createElement('a');
                jobLink.textContent = 'View Job';
                jobLink.href = job.job_url;
                jobLink.target = '_blank';
                jobLink.rel = 'noopener noreferrer';

                jobCard.appendChild(jobTitle);
                jobCard.appendChild(companyName);
                jobCard.appendChild(jobLocation);
                jobCard.appendChild(jobStatus);
                jobCard.appendChild(jobLink);

                savedJobListings.appendChild(jobCard);
            });
        }

        // Count jobs by application status
        const savedCount = jobs.filter((job) =>
            job.application_status === 'Saved'
        ).length;

        const appliedCount = jobs.filter((job) =>
            job.application_status === 'Applied'
        ).length;

        const interviewCount = jobs.filter((job) =>
            job.application_status === 'Interview'
        ).length;

        // Create a chart using Chart.js
        const chartArea = document.getElementById('jobsChart');

        new Chart(chartArea, {
            type: 'doughnut',
            data: {
                labels: ['Saved', 'Applied', 'Interview'],
                datasets: [{
                    data: [savedCount, appliedCount, interviewCount],
                    backgroundColor: [
                        '#1c65a6',
                        '#e5a000',
                        '#2b9b72'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    title: {
                        display: true,
                        text: 'Your Job Application Progress'
                    }
                }
            }
        });

    } catch (error) {
        console.log('Error:', error);
        savedMessage.textContent = 'Unable to load saved jobs.';
    }
}

// Load saved jobs when the page opens
window.onload = loadSavedJobs;
