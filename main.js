document.addEventListener('DOMContentLoaded', () => {
    const postInput = document.getElementById('post-input');
    const submitBtn = document.getElementById('submit-post-btn');
    const feedContainer = document.getElementById('feed-container');

    // Auto-resize textarea
    postInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        
        // Enable/disable button based on input
        if (this.value.trim().length > 0) {
            submitBtn.style.opacity = '1';
            submitBtn.style.cursor = 'pointer';
        } else {
            submitBtn.style.opacity = '0.5';
            submitBtn.style.cursor = 'not-allowed';
        }
    });

    // Initial button state
    submitBtn.style.opacity = '0.5';
    submitBtn.style.cursor = 'not-allowed';

    // Handle post submission
    submitBtn.addEventListener('click', () => {
        const content = postInput.value.trim();
        
        if (content.length > 0) {
            createPost(content);
            postInput.value = '';
            postInput.style.height = 'auto'; // reset height
            submitBtn.style.opacity = '0.5';
            submitBtn.style.cursor = 'not-allowed';
        }
    });

    function createPost(content) {
        // Create new post element
        const article = document.createElement('article');
        article.className = 'post glass-panel';
        article.style.animation = 'fadeIn 0.5s ease forwards';
        
        // Get current time
        const now = new Date();
        const timeString = 'Just now';

        article.innerHTML = `
            <div class="post-header">
                <img src="https://i.pravatar.cc/150?img=68" alt="Alex R" class="avatar">
                <div class="post-meta">
                    <h4>Alex Rivers</h4>
                    <p>@arivers • ${timeString}</p>
                </div>
                <button class="post-options"><i class="ti ti-dots"></i></button>
            </div>
            <div class="post-content">
                <p>${escapeHTML(content)}</p>
            </div>
            <div class="post-footer">
                <button class="engagement-btn"><i class="ti ti-message-circle"></i> 0</button>
                <button class="engagement-btn"><i class="ti ti-repeat"></i> 0</button>
                <button class="engagement-btn"><i class="ti ti-heart"></i> 0</button>
                <button class="engagement-btn"><i class="ti ti-share"></i></button>
            </div>
        `;

        // Prepend to feed
        feedContainer.prepend(article);
        
        // Add event listener for the new like button
        const likeBtn = article.querySelector('.post-footer .engagement-btn:nth-child(3)');
        likeBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            
            // Simple animation
            icon.style.transform = 'scale(1.5)';
            setTimeout(() => {
                icon.style.transform = 'scale(1)';
            }, 200);

            // Toggle like logic
            const currentCount = parseInt(this.textContent.match(/\d+/) || 0);
            if(this.classList.contains('active')) {
                this.innerHTML = `<i class="ti ti-heart-filled" style="color:var(--accent-secondary)"></i> ${currentCount + 1}`;
            } else {
                this.innerHTML = `<i class="ti ti-heart"></i> ${currentCount - 1}`;
            }
        });
    }

    // Helper to prevent XSS in basic implementation
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag])
        );
    }
    
    // Setup existing like buttons
    const likeBtns = document.querySelectorAll('.post-footer .engagement-btn:nth-child(3)');
    likeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
            let currentText = this.innerHTML;
            let countMatch = currentText.match(/\d+/);
            let count = countMatch ? parseInt(countMatch[0]) : 0;
            
            if(this.classList.contains('active')) {
                this.innerHTML = `<i class="ti ti-heart-filled" style="color:var(--accent-secondary)"></i> ${count + 1}`;
            } else {
                // If it was already active in HTML (like the first post), it starts with ti-heart, let's fix that
                this.innerHTML = `<i class="ti ti-heart"></i> ${count > 0 ? count - 1 : 0}`;
                // Small fix: The first post had 148 likes and was already active. 
                // So clicking it should reduce to 147.
            }
        });
    });
});
