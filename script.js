 // --- DATABASE ---
        const DATA = {
            users: [
                { id: 1, name: "Sarah Connor", color: "#e91e63", role: "Designer" },
                { id: 2, name: "Michael Scott", color: "#9c27b0", role: "Manager" },
                { id: 3, name: "James Bond", color: "#3f51b5", role: "Specialist" },
                { id: 4, name: "Elena Gilbert", color: "#00bcd4", role: "Analyst" },
                { id: 5, name: "Bruce Wayne", color: "#4caf50", role: "CEO" },
                { id: 6, name: "Diana Prince", color: "#ff9800", role: "Legal" }
            ],
            posts: [
                { author: "Global Tech", text: "The future of abstract architecture is evolving rapidly. Here is a look at the new tech hub.", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600" },
                { author: "Creative Mind", text: "Working with gradients and shadows can transform a UI from basic to premium.", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600" }
            ],
            explore: [
                { type: 'img', src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300" },
                { type: 'vid', src: "https://assets.mixkit.co/videos/preview/mixkit-abstract-motion-of-white-lines-on-black-background-30472-large.mp4" },
                { type: 'img', src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300" },
                { type: 'img', src: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=300" },
                { type: 'vid', src: "https://assets.mixkit.co/videos/preview/mixkit-bright-light-flashing-on-a-blue-background-30485-large.mp4" },
                { type: 'img', src: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=300" }
            ],
            messages: [
                { from: "Sarah", text: "Can you review the design file?", time: "2h" },
                { from: "James", text: "The meeting is moved to 4 PM.", time: "4h" },
                { from: "System", text: "Welcome to NexusPro Professional.", time: "1d" }
            ]
        };

        const TRANSLATIONS = {
            en: { title: "Settings" },
            es: { title: "Ajustes" },
            fr: { title: "Paramètres" }
        };

        // --- CORE FUNCTIONS ---

        function init() {
            document.getElementById('my-avatar-big').style.background = "#1877f2";
            renderStories();
            renderMessages();
            renderExplore();
            renderSuggestions();
            DATA.posts.forEach(p => addPostToDOM(p.author, p.text, p.img, '#1877f2'));
        }

        function renderStories() {
            const list = document.getElementById('story-list');
            DATA.users.forEach(u => {
                const div = document.createElement('div');
                div.className = 'story-circle';
                div.style.background = u.color;
                div.innerHTML = `<div style="height:100%; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold;">${u.name[0]}</div><span>${u.name}</span>`;
                div.onclick = () => {
                    document.getElementById('viewer-img').src = `https://via.placeholder.com/400x600/${u.color.substring(1)}/ffffff?text=${u.name}`;
                    document.getElementById('viewer-name').innerText = u.name + "'s Story";
                    toggleModal('story-viewer');
                };
                list.appendChild(div);
            });
        }

        function renderMessages() {
            const list = document.getElementById('inbox-list');
            list.innerHTML = DATA.messages.map(m => `
                <div class="msg-row">
                    <div class="avatar" style="background:#673ab7; width:35px; height:35px; font-size:14px;">${m.from[0]}</div>
                    <div>
                        <div style="font-size:13px; font-weight:700;">${m.from} <span style="font-weight:400; font-size:10px; color:var(--text-sub);">${m.time}</span></div>
                        <div style="font-size:12px; color:var(--text-sub);">${m.text}</div>
                    </div>
                </div>
            `).join('');
        }

        function renderExplore() {
            const grid = document.getElementById('explore-gallery');
            grid.innerHTML = DATA.explore.map(m => 
                m.type === 'img' 
                ? `<img src="${m.src}" class="explore-item">` 
                : `<video src="${m.src}" class="explore-item" muted loop onmouseover="this.play()" onmouseout="this.pause()"></video>`
            ).join('');
        }

        function renderSuggestions() {
            const list = document.getElementById('follow-list');
            list.innerHTML = DATA.users.slice(0, 4).map(u => `
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <div class="avatar" style="background:${u.color}; width:35px; height:35px; font-size:14px;">${u.name[0]}</div>
                        <div style="font-size:13px; font-weight:700;">${u.name}</div>
                    </div>
                    <button class="btn btn-p" style="padding:4px 10px; font-size:10px;" onclick="followUser(this)">Follow</button>
                </div>
            `).join('');
        }

        // --- HANDLERS ---

        let currentUpload = null;

        function handleFile(input, type) {
            const file = input.files[0];
            const reader = new FileReader();
            reader.onload = (e) => {
                if (type === 'post') {
                    document.getElementById('post-preview-img').src = e.target.result;
                    document.getElementById('post-preview-box').style.display = 'block';
                    currentUpload = e.target.result;
                } else {
                    const newStory = document.createElement('div');
                    newStory.className = 'story-circle';
                    newStory.style.backgroundImage = `url(${e.target.result})`;
                    newStory.style.backgroundSize = 'cover';
                    newStory.innerHTML = `<span>My Story</span>`;
                    document.getElementById('story-list').prepend(newStory);
                    alert("Story added successfully!");
                }
            };
            reader.readAsDataURL(file);
        }

        function publishPost() {
            const text = document.getElementById('post-input-text').value;
            addPostToDOM("Alex Rivera", text || "Shared a new update", currentUpload, "#1877f2");
            document.getElementById('post-preview-box').style.display = 'none';
            document.getElementById('post-input-text').value = "";
        }

        function addPostToDOM(author, text, img, color) {
            const feed = document.getElementById('news-feed');
            const card = document.createElement('div');
            card.className = 'card post-card';
            card.innerHTML = `
                <div class="post-header">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <div class="avatar" style="background:${color}; width:40px; height:40px;">${author[0]}</div>
                        <div><b style="font-size:14px;">${author}</b><p style="font-size:11px; color:var(--text-sub);">Just now</p></div>
                    </div>
                    <i class="fas fa-ellipsis-h" style="color:var(--text-sub);"></i>
                </div>
                <p style="font-size:14px;">${text}</p>
                ${img ? `<img src="${img}" class="post-img">` : ''}
                <div class="post-options">
                    <span class="opt-item"><i class="far fa-thumbs-up"></i> Like</span>
                    <span class="opt-item"><i class="far fa-comment"></i> Comment</span>
                    <span class="opt-item"><i class="fas fa-share"></i> Share</span>
                </div>
            `;
            feed.prepend(card);
        }

        function toggleModal(id) {
            const el = document.getElementById(id);
            el.style.display = el.style.display === 'flex' ? 'none' : 'flex';
        }

        function toggleTheme() {
            const body = document.body;
            body.setAttribute('data-theme', body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
        }

        function setLang(lang) {
            document.querySelector('.lang-set-title').innerText = TRANSLATIONS[lang].title;
        }

        function followUser(btn) {
            btn.innerText = "Following";
            btn.style.background = "#e4e6eb";
            btn.style.color = "#000";
            let count = document.getElementById('stat-following');
            count.innerText = (parseInt(count.innerText.replace(',','')) + 1).toLocaleString();
        }
        
        // Replace your old publishPost function with this:
async function publishPost() {
    const text = document.getElementById('post-input-text').value;
    const fileInput = document.getElementById('file-post');
    const formData = new FormData();
    
    formData.append('text', text);
    if(fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
    }

    try {
        const response = await fetch('/api/posts', {
            method: 'POST',
            body: formData
        });
        const newPost = await response.json();
        
        // Add to UI
        addPostToDOM(newPost.author, newPost.text, newPost.img, newPost.color);
        
        // Clear UI
        document.getElementById('post-preview-box').style.display = 'none';
        document.getElementById('post-input-text').value = "";
        fileInput.value = ""; 
    } catch (err) {
        console.error("Upload failed", err);
    }
}

// Update handleFile for Stories
async function handleFile(input, type) {
    if (type === 'post') {
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('post-preview-img').src = e.target.result;
            document.getElementById('post-preview-box').style.display = 'block';
        };
        reader.readAsDataURL(input.files[0]);
    } else {
        // Upload Story to Server
        const formData = new FormData();
        formData.append('image', input.files[0]);
        
        const response = await fetch('/api/stories', { method: 'POST', body: formData });
        const data = await response.json();
        
        if(data.success) {
            const list = document.getElementById('story-list');
            const div = document.createElement('div');
            div.className = 'story-circle';
            div.style.backgroundImage = `url(${data.url})`;
            div.style.backgroundSize = 'cover';
            div.innerHTML = `<span>My Story</span>`;
            list.prepend(div);
        }
    }
}

// Function to fetch posts from server on load
async function loadPostsFromServer() {
 const response = await fetch('/api/posts');
    const posts = await response.json();
    posts.forEach(p => addPostToDOM(p.author, p.text, p.img, p.color));
}

// Call this in your init()
window.onload = () => {
    init();
    loadPostsFromServer();
};


        init();