// 1. Initial Data Store Configuration (Pre-loaded Mock Database)
let posts = [
    {
        id: 1,
        title: "Understanding CSS Grid Layouts",
        date: "June 05, 2026",
        body: "CSS Grid Layout excels at dividing a page into major regions or defining the relationship in terms of size, position, and layer, between parts of a control built from HTML primitives. Like tables, grid layout enables an author to align elements into columns and rows. However, many more layouts are either easier or are possible with CSS grid than they were with tables.",
        comments: [
            { name: "Rahul Sharma", text: "This simplified grids so much for me. Thanks!" },
            { name: "Sneha Reddi", text: "Can you explain grid-template-areas next?" }
        ]
    },
    {
        id: 2,
        title: "A Beginner's Guide to JavaScript Closures",
        date: "June 07, 2026",
        body: "A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment). In other words, a closure gives you access to an outer function's scope from an inner function. In JavaScript, closures are created every time a function is created, at function creation time.",
        comments: [
            { name: "Anish Kumar", text: "Ah, finally closures make perfect sense." }
        ]
    }
];

// 2. Track State of Current Viewing Session
let currentActivePostId = null;

// 3. Document DOM Core Element Selectors
const postsGrid = document.getElementById('postsGrid');
const emptyStateHint = document.getElementById('emptyStateHint');
const activeArticleContainer = document.getElementById('activeArticleContainer');
const articleTitle = document.getElementById('articleTitle');
const articleDate = document.getElementById('articleDate');
const articleBody = document.getElementById('articleBody');
const commentsList = document.getElementById('commentsList');
const commentCount = document.getElementById('commentCount');
const commentForm = document.getElementById('commentForm');

// Modal Elements
const createPostModal = document.getElementById('createPostModal');
const navCreateBtn = document.getElementById('navCreateBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const newPostForm = document.getElementById('newPostForm');

// 4. Render Article Feed Summaries (Left Panel Roll)
function renderFeed() {
    postsGrid.innerHTML = "";
    
    posts.forEach(post => {
        const card = document.createElement('div');
        card.classList.add('post-card-summary');
        
        // Keep active selection styling persistent during re-renders
        if (post.id === currentActivePostId) {
            card.classList.add('selected-active');
        }

        // Clip string text lengths for clean snippet summaries
        const textSnippet = post.body.length > 90 ? post.body.substring(0, 90) + "..." : post.body;

        card.innerHTML = `
            <h3>${post.title}</h3>
            <p>${textSnippet}</p>
        `;

        card.addEventListener('click', () => selectArticle(post.id));
        postsGrid.appendChild(card);
    });
}

// 5. Expand Full Article and Comments Tree View (Right Reading Panel)
function selectArticle(postId) {
    currentActivePostId = postId;
    const post = posts.find(p => p.id === postId);

    if (!post) return;

    // Swap panel layout views (Hide initial loading hint text, reveal article structure)
    emptyStateHint.classList.add('hidden');
    activeArticleContainer.classList.remove('hidden');

    // Display article contents
    articleTitle.textContent = post.title;
    articleDate.textContent = post.date;
    articleBody.textContent = post.body;

    // Render corresponding comments sub-tree structure
    renderComments(post);
    
    // Refresh selection styling frames across all summary feed cards
    renderFeed();
}

// 6. Append and Render Active Post Comments Node Array
function renderComments(post) {
    commentsList.innerHTML = "";
    commentCount.textContent = post.comments.length;

    post.comments.forEach(comment => {
        const commentDiv = document.createElement('div');
        commentDiv.classList.add('comment-node');
        commentDiv.innerHTML = `
            <h5>👤 ${comment.name}</h5>
            <p>${comment.text}</p>
        `;
        commentsList.appendChild(commentDiv);
    });
}

// 7. Event Handlers & Submissions Logic Routing
commentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!currentActivePostId) return;

    const nameInput = document.getElementById('commenterName');
    const textInput = document.getElementById('commentText');

    const targetPost = posts.find(p => p.id === currentActivePostId);
    
    // Inject custom comment structure parameters inside selected array map node
    targetPost.comments.push({
        name: nameInput.value.trim(),
        text: textInput.value.trim()
    });

    // Reset layout fields
    nameInput.value = "";
    textInput.value = "";

    // Refresh display layout states
    renderComments(targetPost);
});

// New Article Creation Event Submission Routing Frame
newPostForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const titleValue = document.getElementById('postTitleInput').value.trim();
    const bodyValue = document.getElementById('postBodyInput').value.trim();
    
    const formattedDate = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric'
    });

    const newCreatedPost = {
        id: Date.now(), // Generate dynamic timestamps to act as clean unique entity IDs
        title: titleValue,
        date: formattedDate,
        body: bodyValue,
        comments: []
    };

    // Prepend fresh record elements to view layout arrays instantly
    posts.unshift(newCreatedPost);

    // Reset inputs, close window frames, and trigger view canvas updates
    newPostForm.reset();
    createPostModal.classList.add('hidden');
    
    renderFeed();
    selectArticle(newCreatedPost.id); // Load the newly typed article right into the reading pane
});

// Modal UI Control Interfacing Layers
navCreateBtn.addEventListener('click', () => createPostModal.classList.remove('hidden'));
closeModalBtn.addEventListener('click', () => createPostModal.classList.add('hidden'));

// Close overlay if background shadow backdrop space fields get clicked directly
createPostModal.addEventListener('click', (e) => {
    if (e.target === createPostModal) createPostModal.classList.add('hidden');
});

// 8. Bootstrap Application Boot Execution Sequence
renderFeed();