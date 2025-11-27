    // Background Slider
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    setInterval(nextSlide, 5000);

    // Supervisor Data
    const supervisors = [
        {
            id: 1,
            name: "Dr. Sarah Johnson",
            department: "Computer Science",
            email: "s.johnson@university.edu",
            expertise: ["AI/ML", "Data Science", "NLP"],
            currentProjects: 3,
            maxProjects: 5,
            rating: 4.8
        },
        {
            id: 2,
            name: "Prof. Michael Chen",
            department: "Software Engineering",
            email: "m.chen@university.edu",
            expertise: ["Web Development", "Cloud Computing", "DevOps"],
            currentProjects: 4,
            maxProjects: 6,
            rating: 4.6
        },
        {
            id: 3,
            name: "Dr. Emily Davis",
            department: "Data Science",
            email: "e.davis@university.edu",
            expertise: ["Machine Learning", "Big Data", "Statistics"],
            currentProjects: 2,
            maxProjects: 4,
            rating: 4.9
        },
        {
            id: 4,
            name: "Prof. Robert Wilson",
            department: "Cyber Security",
            email: "r.wilson@university.edu",
            expertise: ["Network Security", "Cryptography", "Ethical Hacking"],
            currentProjects: 5,
            maxProjects: 6,
            rating: 4.7
        },
        {
            id: 5,
            name: "Dr. Lisa Martinez",
            department: "Mobile Computing",
            email: "l.martinez@university.edu",
            expertise: ["Android Development", "iOS Development", "Flutter"],
            currentProjects: 3,
            maxProjects: 5,
            rating: 4.5
        },
        {
            id: 6,
            name: "Prof. James Anderson",
            department: "IoT & Embedded Systems",
            email: "j.anderson@university.edu",
            expertise: ["IoT", "Embedded Systems", "Robotics"],
            currentProjects: 4,
            maxProjects: 5,
            rating: 4.8
        }
    ];

    // Modal elements
    const ideaModal = document.getElementById('ideaModal');
    const supervisorModal = document.getElementById('supervisorModal');
    const ideaSubmissionCard = document.getElementById('ideaSubmissionCard');
    const supervisorSelectionCard = document.getElementById('supervisorSelectionCard');
    const viewIdeaBtn = document.getElementById('viewIdeaBtn');
    const selectSupervisorBtn = document.getElementById('selectSupervisorBtn');
    const closeModal = document.getElementById('closeModal');
    const closeSupervisorModal = document.getElementById('closeSupervisorModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const cancelSupervisorBtn = document.getElementById('cancelSupervisorBtn');
    const ideaForm = document.getElementById('ideaForm');
    const submitSupervisorBtn = document.getElementById('submitSupervisorBtn');
    const supervisorGrid = document.getElementById('supervisorGrid');

    // File upload elements for idea form
    const fileUploadArea = document.getElementById('fileUploadArea');
    const supportingDoc = document.getElementById('supportingDoc');
    const uploadedFile = document.getElementById('uploadedFile');
    const fileName = document.getElementById('fileName');
    const removeFile = document.getElementById('removeFile');
    const description = document.getElementById('description');
    const objectives = document.getElementById('objectives');
    const descriptionCount = document.getElementById('descriptionCount');
    const objectivesCount = document.getElementById('objectivesCount');
    const submitBtn = document.getElementById('submitBtn');

    let selectedSupervisorId = null;

    // Open idea modal
    ideaSubmissionCard.addEventListener('click', openIdeaModal);
    viewIdeaBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        openIdeaModal();
    });

    function openIdeaModal() {
        ideaModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close idea modal
    closeModal.addEventListener('click', closeIdeaModalFunc);
    cancelBtn.addEventListener('click', closeIdeaModalFunc);
    ideaModal.addEventListener('click', function(e) {
        if (e.target === ideaModal) {
            closeIdeaModalFunc();
        }
    });

    function closeIdeaModalFunc() {
        ideaModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Open supervisor modal
    supervisorSelectionCard.addEventListener('click', openSupervisorModal);
    selectSupervisorBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        openSupervisorModal();
    });

    function openSupervisorModal() {
        populateSupervisorGrid();
        supervisorModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close supervisor modal
    closeSupervisorModal.addEventListener('click', closeSupervisorModalFunc);
    cancelSupervisorBtn.addEventListener('click', closeSupervisorModalFunc);
    supervisorModal.addEventListener('click', function(e) {
        if (e.target === supervisorModal) {
            closeSupervisorModalFunc();
        }
    });

    function closeSupervisorModalFunc() {
        supervisorModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        selectedSupervisorId = null;
        submitSupervisorBtn.disabled = true;
    }

    // Populate supervisor grid
    function populateSupervisorGrid() {
        supervisorGrid.innerHTML = '';
        
        supervisors.forEach(supervisor => {
            const card = document.createElement('div');
            card.className = 'supervisor-card';
            card.innerHTML = `
                <div class="supervisor-info">
                    <div class="supervisor-avatar">${supervisor.name.split(' ').map(n => n[0]).join('')}</div>
                    <div class="supervisor-details">
                        <h4>${supervisor.name}</h4>
                        <p>${supervisor.department}</p>
                        <p><small>${supervisor.email}</small></p>
                    </div>
                </div>
                <div class="supervisor-expertise">
                    ${supervisor.expertise.map(exp => `<span class="expertise-tag">${exp}</span>`).join('')}
                </div>
                <div class="supervisor-stats">
                    <div class="stat">
                        <span class="stat-value">${supervisor.currentProjects}/${supervisor.maxProjects}</span>
                        <span>Projects</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${supervisor.rating}</span>
                        <span>Rating</span>
                    </div>
                    <div class="stat">
                        <span class="stat-value">${supervisor.maxProjects - supervisor.currentProjects}</span>
                        <span>Available</span>
                    </div>
                </div>
            `;
            
            card.addEventListener('click', () => selectSupervisor(supervisor.id, card));
            supervisorGrid.appendChild(card);
        });
    }

    // Select supervisor
    function selectSupervisor(supervisorId, cardElement) {
        selectedSupervisorId = supervisorId;
        
        // Remove selected class from all cards
        document.querySelectorAll('.supervisor-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        // Add selected class to clicked card
        cardElement.classList.add('selected');
        
        // Enable submit button
        submitSupervisorBtn.disabled = false;
    }

    // Submit supervisor selection
    submitSupervisorBtn.addEventListener('click', function() {
        if (!selectedSupervisorId) return;
        
        const selectedSupervisor = supervisors.find(s => s.id === selectedSupervisorId);
        
        // Show loading state
        submitSupervisorBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitSupervisorBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            alert(`Supervisor selection submitted successfully!\n\nYou have selected: ${selectedSupervisor.name}\n\nYou will be notified via email and notifications when ${selectedSupervisor.name} accepts or rejects your request.`);
            
            // Close modal
            closeSupervisorModalFunc();
            
            // Reset button
            submitSupervisorBtn.innerHTML = 'Submit Selection';
            
            // Update UI
            const statusBadge = document.querySelector('#supervisorSelectionCard .status-badge');
            statusBadge.textContent = 'Pending Approval';
            statusBadge.className = 'status-badge status-current';
            
            // Update progress
            const progressFill = document.querySelector('.progress-fill');
            progressFill.style.width = '70%';
            document.querySelector('.fyp-progress strong').textContent = '70%';
            
            // Add to activity
            const activityList = document.querySelector('.activity-list');
            const newActivity = document.createElement('li');
            newActivity.className = 'activity-item';
            newActivity.innerHTML = `
                <div class="activity-icon">
                    <i class="fas fa-user-tie"></i>
                </div>
                <div class="activity-content">
                    <h4>Supervisor Selection Submitted</h4>
                    <p>You have requested ${selectedSupervisor.name} as your FYP supervisor</p>
                    <div class="activity-time">Just now</div>
                </div>
            `;
            activityList.insertBefore(newActivity, activityList.firstChild);
        }, 2000);
    });

    // File upload functionality for idea form
    fileUploadArea.addEventListener('click', () => supportingDoc.click());
    
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.style.borderColor = '#4caf50';
        fileUploadArea.style.background = 'rgba(76, 175, 80, 0.1)';
    });
    
    fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.style.borderColor = '#ddd';
        fileUploadArea.style.background = '';
    });
    
    fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.style.borderColor = '#ddd';
        fileUploadArea.style.background = '';
        
        if (e.dataTransfer.files.length) {
            supportingDoc.files = e.dataTransfer.files;
            handleFileSelection();
        }
    });
    
    supportingDoc.addEventListener('change', handleFileSelection);
    
    function handleFileSelection() {
        if (supportingDoc.files.length) {
            const file = supportingDoc.files[0];
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                supportingDoc.value = '';
                return;
            }
            fileName.textContent = file.name;
            uploadedFile.style.display = 'flex';
        }
    }
    
    removeFile.addEventListener('click', () => {
        supportingDoc.value = '';
        uploadedFile.style.display = 'none';
    });
    
    // Character count for textareas
    description.addEventListener('input', updateCharacterCount);
    objectives.addEventListener('input', updateCharacterCount);
    
    function updateCharacterCount() {
        const descLength = description.value.length;
        const objLength = objectives.value.length;
        
        descriptionCount.textContent = `${descLength}/500 characters`;
        objectivesCount.textContent = `${objLength}/300 characters`;
        
        // Update styling based on character count
        descriptionCount.className = 'character-count';
        objectivesCount.className = 'character-count';
        
        if (descLength > 400) descriptionCount.classList.add('warning');
        if (descLength > 480) descriptionCount.classList.add('error');
        
        if (objLength > 250) objectivesCount.classList.add('warning');
        if (objLength > 280) objectivesCount.classList.add('error');
        
        // Enable/disable submit button based on requirements
        const isDescriptionValid = descLength >= 150 && descLength <= 500;
        const isObjectivesValid = objLength >= 50 && objLength <= 300;
        const isTitleValid = document.getElementById('projectTitle').value.length > 0;
        const isDomainValid = document.getElementById('domain').value !== '';
        
        submitBtn.disabled = !(isDescriptionValid && isObjectivesValid && isTitleValid && isDomainValid);
    }
    
    // Form submission for idea
    ideaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            alert('FYP idea submitted successfully! It will be reviewed by the department.');
            closeIdeaModalFunc();
            submitBtn.innerHTML = 'Submit Idea';
            submitBtn.disabled = false;
            ideaForm.reset();
            uploadedFile.style.display = 'none';
            updateCharacterCount();
            
            // Update the status in the UI
            const statusBadge = document.querySelector('#ideaSubmissionCard .status-badge');
            statusBadge.textContent = 'Completed';
            statusBadge.className = 'status-badge status-completed';
            
            // Update progress
            const progressFill = document.querySelector('.progress-fill');
            progressFill.style.width = '60%';
            document.querySelector('.fyp-progress strong').textContent = '60%';
            
            // Add to activity
            const activityList = document.querySelector('.activity-list');
            const newActivity = document.createElement('li');
            newActivity.className = 'activity-item';
            newActivity.innerHTML = `
                <div class="activity-icon">
                    <i class="fas fa-lightbulb"></i>
                </div>
                <div class="activity-content">
                    <h4>New FYP Idea Submitted</h4>
                    <p>You have submitted "${document.getElementById('projectTitle').value}" for review</p>
                    <div class="activity-time">Just now</div>
                </div>
            `;
            activityList.insertBefore(newActivity, activityList.firstChild);
        }, 2000);
    });
    
    // Initialize character count on load
    updateCharacterCount();

    // Proposal Defense Elements
const proposalModal = document.getElementById('proposalModal');
const guidelinesModal = document.getElementById('guidelinesModal');
const proposalCard = document.querySelector('#proposalDefenseCard'); // Make sure this ID exists in your HTML
const uploadProposalBtn = document.querySelector('#uploadProposalBtn'); // Make sure this exists
const viewGuidelinesBtns = document.querySelectorAll('#viewGuidelinesBtn, .view-guidelines-btn');
const closeProposalModal = document.getElementById('closeProposalModal');
const closeGuidelinesModal = document.getElementById('closeGuidelinesModal');
const cancelProposalBtn = document.getElementById('cancelProposalBtn');
const closeGuidelinesBtn = document.getElementById('closeGuidelinesBtn');
const submitProposalBtn = document.getElementById('submitProposalBtn');

// File upload elements for proposal
const proposalUploadArea = document.getElementById('proposalUploadArea');
const proposalDoc = document.getElementById('proposalDoc');
const proposalUploadedFile = document.getElementById('proposalUploadedFile');
const proposalFileName = document.getElementById('proposalFileName');
const removeProposalFile = document.getElementById('removeProposalFile');
const additionalNotes = document.getElementById('additionalNotes');
const notesCount = document.getElementById('notesCount');

// Open proposal modal
proposalCard.addEventListener('click', openProposalModal);
uploadProposalBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    openProposalModal();
});

function openProposalModal() {
    proposalModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close proposal modal
closeProposalModal.addEventListener('click', closeProposalModalFunc);
cancelProposalBtn.addEventListener('click', closeProposalModalFunc);
proposalModal.addEventListener('click', function(e) {
    if (e.target === proposalModal) {
        closeProposalModalFunc();
    }
});

function closeProposalModalFunc() {
    proposalModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Open guidelines modal
viewGuidelinesBtns.forEach(btn => {
    btn.addEventListener('click', openGuidelinesModal);
});

function openGuidelinesModal() {
    guidelinesModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close guidelines modal
closeGuidelinesModal.addEventListener('click', closeGuidelinesModalFunc);
closeGuidelinesBtn.addEventListener('click', closeGuidelinesModalFunc);
guidelinesModal.addEventListener('click', function(e) {
    if (e.target === guidelinesModal) {
        closeGuidelinesModalFunc();
    }
});

function closeGuidelinesModalFunc() {
    guidelinesModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// File upload functionality for proposal
proposalUploadArea.addEventListener('click', () => proposalDoc.click());

proposalUploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    proposalUploadArea.style.borderColor = '#4caf50';
    proposalUploadArea.style.background = 'rgba(76, 175, 80, 0.1)';
});

proposalUploadArea.addEventListener('dragleave', () => {
    proposalUploadArea.style.borderColor = '#ddd';
    proposalUploadArea.style.background = '';
});

proposalUploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    proposalUploadArea.style.borderColor = '#ddd';
    proposalUploadArea.style.background = '';
    
    if (e.dataTransfer.files.length) {
        proposalDoc.files = e.dataTransfer.files;
        handleProposalFileSelection();
    }
});

proposalDoc.addEventListener('change', handleProposalFileSelection);

function handleProposalFileSelection() {
    if (proposalDoc.files.length) {
        const file = proposalDoc.files[0];
        if (file.size > 10 * 1024 * 1024) {
            alert('File size must be less than 10MB');
            proposalDoc.value = '';
            return;
        }
        if (file.type !== 'application/pdf') {
            alert('Only PDF files are allowed');
            proposalDoc.value = '';
            return;
        }
        proposalFileName.textContent = file.name;
        proposalUploadedFile.style.display = 'flex';
    }
}

removeProposalFile.addEventListener('click', () => {
    proposalDoc.value = '';
    proposalUploadedFile.style.display = 'none';
});

// Character count for additional notes
additionalNotes.addEventListener('input', updateNotesCount);

function updateNotesCount() {
    const notesLength = additionalNotes.value.length;
    notesCount.textContent = `${notesLength}/200 characters`;
    
    notesCount.className = 'character-count';
    if (notesLength > 150) notesCount.classList.add('warning');
    if (notesLength > 190) notesCount.classList.add('error');
}

// Submit proposal
submitProposalBtn.addEventListener('click', function() {
    // Basic validation
    if (!proposalDoc.files.length) {
        alert('Please upload your proposal document');
        return;
    }
    
    const presentationDate = document.getElementById('presentationDate').value;
    const timeSlot = document.getElementById('timeSlot').value;
    
    if (!presentationDate || !timeSlot) {
        alert('Please select presentation date and time slot');
        return;
    }
    
    // Show loading state
    submitProposalBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitProposalBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        alert('Proposal defense submitted successfully!\n\nYour presentation has been scheduled. You will receive a confirmation email with the exact date and time.');
        
        // Close modal
        closeProposalModalFunc();
        
        // Reset button
        submitProposalBtn.innerHTML = 'Submit Proposal';
        submitProposalBtn.disabled = false;
        
        // Update UI
        const statusBadge = document.querySelector('#proposalDefenseCard .status-badge');
        statusBadge.textContent = 'Under Review';
        statusBadge.className = 'status-badge status-current';
        
        // Update progress
        const progressFill = document.querySelector('.progress-fill');
        progressFill.style.width = '80%';
        document.querySelector('.fyp-progress strong').textContent = '80%';
        
        // Add to activity
        const activityList = document.querySelector('.activity-list');
        const newActivity = document.createElement('li');
        newActivity.className = 'activity-item';
        newActivity.innerHTML = `
            <div class="activity-icon">
                <i class="fas fa-file-contract"></i>
            </div>
            <div class="activity-content">
                <h4>Proposal Defense Submitted</h4>
                <p>Your proposal defense has been scheduled for review</p>
                <div class="activity-time">Just now</div>
            </div>
        `;
        activityList.insertBefore(newActivity, activityList.firstChild);
    }, 2000);
});

// Initialize notes count
updateNotesCount();

// Set minimum date to tomorrow
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
document.getElementById('presentationDate').min = tomorrow.toISOString().split('T')[0];



