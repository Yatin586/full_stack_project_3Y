 
let jobs = JSON.parse(localStorage.getItem("companyJobs")) || [];

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");
    
    updateDashboard();
}

document.getElementById("profileForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const profile = {
        name: document.getElementById("companyName").value,
        hr: document.getElementById("hrName").value,
        email: document.getElementById("companyEmail").value,
        phone: document.getElementById("phone").value,
        website: document.getElementById("website").value,
        address: document.getElementById("address").value
    };

    localStorage.setItem("companyProfile", JSON.stringify(profile));

    alert("Company Profile Saved Successfully!");
});

function loadProfile() {
    const profile = JSON.parse(localStorage.getItem("companyProfile"));

    if (!profile) return;

    document.getElementById("companyName").value = profile.name;
    document.getElementById("hrName").value = profile.hr;
    document.getElementById("companyEmail").value = profile.email;
    document.getElementById("phone").value = profile.phone;
    document.getElementById("website").value = profile.website;
    document.getElementById("address").value = profile.address;
}

document.getElementById("jobForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const job = {
        id: Date.now(),
        title: document.getElementById("jobTitle").value,
        description: document.getElementById("jobDescription").value,
        skills: document.getElementById("skills").value,
        salary: document.getElementById("salary").value,
        eligibility: document.getElementById("eligibility").value,
        location: document.getElementById("location").value
    };

    jobs.push(job);

    localStorage.setItem("companyJobs", JSON.stringify(jobs));

    alert("Job Posted Successfully!");

    this.reset();

    showPage("jobs");
});

function displayJobs() {
    const jobList = document.getElementById("jobList");

    jobList.innerHTML = "";

    if (jobs.length === 0) {
        jobList.innerHTML = "<p>No jobs posted yet.</p>";
        return;
    }

    jobs.forEach(job => {
        const card = document.createElement("div");
        card.className = "job-card";

        const title = document.createElement("h3");
        title.textContent = job.title;

        const description = document.createElement("p");
        description.textContent = job.description;

        const skills = document.createElement("p");
        skills.textContent = "Skills: " + job.skills;

        const salary = document.createElement("p");
        salary.textContent = "Salary: " + job.salary + " LPA";

        const eligibility = document.createElement("p");
        eligibility.textContent = "Eligibility: " + job.eligibility;

        const location = document.createElement("p");
        location.textContent = "Location: " + job.location;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete Job";
        deleteButton.addEventListener("click", () => deleteJob(job.id));

        card.append(title, description, skills, salary, eligibility, location, deleteButton);
        jobList.appendChild(card);
    });
}

function deleteJob(id) {
    jobs = jobs.filter(job => job.id !== id);

    localStorage.setItem("companyJobs", JSON.stringify(jobs));

    displayJobs();
    updateDashboard();
}

function updateDashboard() {
    document.getElementById("totalJobs").textContent = jobs.length;
    document.getElementById("activeJobs").textContent = jobs.length;
    displayJobs();
}

function logout() {
    alert("Company Logout Successfully!");
    showPage("dashboard");
}

loadProfile();
updateDashboard();
