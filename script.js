// Document Upload Demo and Citation Analysis Preview

document.addEventListener('DOMContentLoaded', function() {
    const uploadArea = document.getElementById('uploadArea');
    let fileInput = document.getElementById('fileInput');
    const analysisPreview = document.getElementById('analysisPreview');
    const demoContent = document.getElementById('demoContent');
    
    // Sample citations for demo
    const sampleCitations = [
        {
            text: "Brown v. Board of Education, 347 U.S. 483 (1954)",
            verified: true,
            status: "Verified - Valid citation"
        },
        {
            text: "Roe v. Wade, 410 U.S. 113 (1973)",
            verified: true,
            status: "Verified - Valid citation"
        },
        {
            text: "Miranda v. Arizona, 384 U.S. 436 (1966)",
            verified: true,
            status: "Verified - Valid citation"
        },
        {
            text: "Smith v. Jones, 123 F.3d 456 (9th Cir. 2020)",
            verified: false,
            status: "Error - Case not found in database"
        },
        {
            text: "15 U.S.C. § 1 (2020)",
            verified: true,
            status: "Verified - Valid statute"
        }
    ];

    // Click to upload
    uploadArea.addEventListener('click', function() {
        fileInput.click();
    });

    // Drag and drop
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--gold)';
        uploadArea.style.background = 'rgba(212, 175, 55, 0.15)';
    });

    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'rgba(212, 175, 55, 0.4)';
        uploadArea.style.background = 'rgba(10, 25, 48, 0.3)';
    });

    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'rgba(212, 175, 55, 0.4)';
        uploadArea.style.background = 'rgba(10, 25, 48, 0.3)';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });

    // File input change
    fileInput.addEventListener('change', function(e) {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    // Handle file upload
    function handleFile(file) {
        // Validate file type
        const validTypes = ['application/pdf', 'application/msword', 
                          'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        const validExtensions = ['.pdf', '.doc', '.docx'];
        const fileName = file.name.toLowerCase();
        
        const isValidType = validTypes.includes(file.type) || 
                          validExtensions.some(ext => fileName.endsWith(ext));
        
        if (!isValidType) {
            alert('Please upload a PDF or Word document (.pdf, .doc, .docx)');
            return;
        }

        // Show loading state
        uploadArea.innerHTML = `
            <i class="bi bi-hourglass-split" style="font-size: 4rem; color: var(--gold); margin-bottom: 1rem; display: block; animation: spin 2s linear infinite;"></i>
            <p>Analyzing document...</p>
            <p class="small">${file.name}</p>
        `;

        // Simulate analysis delay
        setTimeout(() => {
            showAnalysisResults(file);
        }, 2000);
    }

    // Show analysis results
    function showAnalysisResults(file) {
        uploadArea.style.display = 'none';
        analysisPreview.style.display = 'block';

        // Generate random stats for demo
        const pageCount = Math.floor(Math.random() * 50) + 10;
        const citationCount = sampleCitations.length;
        const analysisTime = (Math.random() * 3 + 1).toFixed(1);

        // Update stats
        document.getElementById('pageCount').textContent = pageCount;
        document.getElementById('citationCount').textContent = citationCount;
        document.getElementById('analysisTime').textContent = analysisTime + 's';

        // Display citations
        const citationList = document.getElementById('citationList');
        citationList.innerHTML = '';

        sampleCitations.forEach((citation, index) => {
            setTimeout(() => {
                const citationItem = document.createElement('div');
                citationItem.className = `citation-item ${citation.verified ? 'verified' : 'error'}`;
                citationItem.style.opacity = '0';
                citationItem.style.transform = 'translateX(-20px)';
                
                citationItem.innerHTML = `
                    <div class="citation-text">${citation.text}</div>
                    <div class="citation-status ${citation.verified ? 'verified' : 'error'}">
                        <i class="bi ${citation.verified ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}"></i>
                        ${citation.status}
                    </div>
                `;
                
                citationList.appendChild(citationItem);
                
                // Animate in
                setTimeout(() => {
                    citationItem.style.transition = 'all 0.3s ease';
                    citationItem.style.opacity = '1';
                    citationItem.style.transform = 'translateX(0)';
                }, 50);
            }, index * 200);
        });

        // Add reset button
        if (!document.getElementById('resetBtn')) {
            const resetBtn = document.createElement('button');
            resetBtn.id = 'resetBtn';
            resetBtn.className = 'btn btn-gold mt-4';
            resetBtn.textContent = 'Analyze Another Document';
            resetBtn.onclick = resetDemo;
            analysisPreview.appendChild(resetBtn);
        }
    }

    // Reset demo
    function resetDemo() {
        analysisPreview.style.display = 'none';
        uploadArea.style.display = 'block';
        uploadArea.innerHTML = `
            <i class="bi bi-cloud-upload"></i>
            <p>Drag & drop your legal document here</p>
            <p class="small">or click to browse</p>
            <input type="file" id="fileInput" accept=".pdf,.doc,.docx" style="display: none;">
        `;
        
        // Re-attach file input reference and event listener
        fileInput = document.getElementById('fileInput');
        fileInput.addEventListener('change', function(e) {
            if (e.target.files.length > 0) {
                handleFile(e.target.files[0]);
            }
        });
        
        // Remove reset button
        const resetBtn = document.getElementById('resetBtn');
        if (resetBtn) {
            resetBtn.remove();
        }
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add spinning animation for loading
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your interest! Our team will contact you shortly to set up your free trial.');
            contactForm.reset();
        });
    }
});

