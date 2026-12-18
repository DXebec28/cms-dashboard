const get = id => document.getElementById(id);
const storageKey = "contenthub.posts.v1";

const form = get("content-form");
const titleInput = get("content-title");
const categoryInput = get("content-category");
const statusInput = get("content-status");
const bodyInput = get("content-body");
const imageInput = get("content-image");
const saveButton = get("save-button");

const searchInput = get("search");
const categoryFilter = get("category-filter");
const statusFilter = get("status-filter");

let posts = [];
let editing = null;
let imageData = "";
let savedData = null;

function showMessage(text, type = "") {
    get("form-message").className = type;
    get("form-message").textContent = text;
}

// Save changes before clearing the editor
function savePosts(nextPosts) {
    try {
        if (localStorage.getItem(storageKey) !== savedData) {
            alert("Your saved content has changed. Copy any unsaved text, then reload the page.");
            return false;
        }

        const data = JSON.stringify(nextPosts);

        localStorage.setItem(storageKey, data);

        savedData = data;
        posts = nextPosts;

        return true;
    } catch {
        alert("Could not save. Check browser storage or try a smaller image.");
        return false;
    }
}

// Display content and apply filters
function renderTable() {
    const list = get("content-list");
    const query = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const status = statusFilter.value;

    const results = posts.filter(post => {
        return post.title.toLowerCase().includes(query)
            && (category === "all" || post.category === category)
            && (status === "all" || post.status === status);
    });

    list.replaceChildren();

    for (const post of results) {
        const row = list.insertRow();

        row.insertCell().textContent = post.title;
        row.insertCell().textContent = post.category;

        const badge = document.createElement("span");

        badge.className = "status " + post.status.toLowerCase();
        badge.textContent = post.status;

        row.insertCell().append(badge);

        row.insertCell().textContent =
            new Date(post.updated).toLocaleDateString();

        const actions = document.createElement("div");
        actions.className = "actions";

        const edit = document.createElement("button");

        edit.type = "button";
        edit.className = "edit-btn";
        edit.textContent = "Edit";

        edit.addEventListener("click", () => editPost(post));

        const remove = document.createElement("button");

        remove.type = "button";
        remove.className = "delete-btn";
        remove.textContent = "Delete";

        remove.addEventListener("click", () => deletePost(post));

        actions.append(edit, remove);
        row.insertCell().append(actions);
    }

    get("empty-content").hidden = results.length > 0;

    get("empty-content").textContent = posts.length
        ? "No content matches your filters."
        : "No content yet. Add your first post below.";
}

// Update statistics and media library
function renderDashboard() {
    const published = posts.filter(post => post.status === "Published");
    const images = posts.filter(post => post.image);

    get("total-count").textContent = posts.length;
    get("published-count").textContent = published.length;
    get("draft-count").textContent = posts.length - published.length;
    get("media-count").textContent = images.length;

    const grid = get("media-grid");

    grid.replaceChildren();

    get("empty-media").hidden = images.length > 0;

    for (const post of images) {
        const card = document.createElement("article");
        card.className = "media-card";

        const image = document.createElement("img");

        image.alt = post.title;
        image.loading = "lazy";
        image.src = post.image;

        const caption = document.createElement("p");
        caption.textContent = post.title;

        card.append(image, caption);
        grid.append(card);
    }

    renderTable();
}

// Update the featured image
function setImage(data) {
    imageData = data;

    imageInput.value = "";
    saveButton.disabled = false;

    get("image-preview").hidden = !data;

    if (data) {
        get("preview-image").src = data;
    } else {
        get("preview-image").removeAttribute("src");
    }
}

// Reset the content editor
function resetEditor() {
    form.reset();

    editing = null;

    setImage("");

    get("editor-title").textContent = "Add Content";
    saveButton.textContent = "Save Content";
    get("cancel-edit").hidden = true;

    showMessage("");
}

// Edit existing content
function editPost(post) {
    if (editing !== post) {
        if (hasChanges() && !confirm("Discard your unsaved changes?")) {
            return;
        }

        editing = post;

        titleInput.value = post.title;
        categoryInput.value = post.category;
        statusInput.value = post.status;
        bodyInput.value = post.body;

        setImage(post.image);

        get("editor-title").textContent = "Edit Content";
        saveButton.textContent = "Update Content";
        get("cancel-edit").hidden = false;

        showMessage("");
    }

    location.hash = "editor";

    get("editor").scrollIntoView();
    titleInput.focus({ preventScroll: true });
}

// Check for unsaved changes
function hasChanges() {
    return titleInput.value !== (editing?.title ?? "")
        || categoryInput.value !== (editing?.category ?? "")
        || statusInput.value !== (editing?.status ?? "Draft")
        || bodyInput.value !== (editing?.body ?? "")
        || imageData !== (editing?.image ?? "")
        || saveButton.disabled;
}

// Delete content
function deletePost(post) {
    const confirmed = confirm(
        'Delete "' + post.title + '" and its featured image?'
    );

    if (!confirmed) return;

    const remaining = posts.filter(item => item !== post);

    if (savePosts(remaining)) {
        if (editing === post) {
            resetEditor();
        } else if (get("form-message").className === "success") {
            showMessage("");
        }

        renderDashboard();
    }
}

// Create or update content
form.addEventListener("submit", event => {
    event.preventDefault();

    if (saveButton.disabled) return;

    const post = {
        title: titleInput.value.trim(),
        category: categoryInput.value,
        status: statusInput.value,
        body: bodyInput.value.trim(),
        image: imageData,
        updated: Date.now()
    };

    if (!post.title || !post.body) {
        showMessage("Enter a title and some content.", "error");
        return;
    }

    const message = editing
        ? "Content updated."
        : "Content saved.";

    const remaining = posts.filter(item => item !== editing);

    if (!savePosts([post, ...remaining])) return;

    resetEditor();

    searchInput.value = "";
    categoryFilter.value = "all";
    statusFilter.value = "all";

    renderDashboard();
    showMessage(message, "success");
});

// Image upload and preview
imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];

    saveButton.disabled = false;
    showMessage("");

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type) || file.size > 1024 * 1024) {
        imageInput.value = "";

        showMessage(
            "Choose a JPG, PNG or WebP image up to 1 MB.",
            "error"
        );

        return;
    }

    saveButton.disabled = true;

    showMessage("Loading image…");

    const reader = new FileReader();

    function imageError() {
        if (imageInput.files[0] !== file) return;

        imageInput.value = "";
        saveButton.disabled = false;

        showMessage(
            "Could not open this image. Try another file.",
            "error"
        );
    }

    reader.onerror = imageError;

    reader.onload = () => {
        if (imageInput.files[0] !== file) return;

        const preview = new Image();

        preview.onerror = imageError;

        preview.onload = () => {
            if (imageInput.files[0] !== file) return;

            setImage(reader.result);
            showMessage("");
        };

        preview.src = reader.result;
    };

    reader.readAsDataURL(file);
});

// Remove the featured image
get("remove-image").addEventListener("click", () => {
    setImage("");
    showMessage("");
});

// Editor and search controls
get("cancel-edit").addEventListener("click", resetEditor);

searchInput.addEventListener("input", renderTable);

categoryFilter.addEventListener("change", renderTable);

statusFilter.addEventListener("change", renderTable);

// Start a new post while editing
document.querySelectorAll('a[href="#editor"]').forEach(link => {
    link.addEventListener("click", event => {
        if (!editing) return;

        if (hasChanges() && !confirm("Discard your unsaved changes?")) {
            event.preventDefault();
            return;
        }

        resetEditor();
    });
});

// Highlight the selected navigation link
function updateNavigation() {
    const hash = location.hash || "#dashboard";

    document.querySelectorAll(".sidebar-nav a").forEach(link => {
        link.classList.toggle("active", link.hash === hash);
    });
}

window.addEventListener("hashchange", updateNavigation);

updateNavigation();

// Sample content for first-time visitors
const cafeImage = "https://dxebec28.github.io/le-cafe/Image/kai-weekend-cafe.png";

function createSamplePosts() {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;

    return [
        {
            title: "Weekend menu at Le Café",
            category: "Page",
            status: "Published",
            body: "Start with an egg sandwich and an iced coffee, or share a strawberry waffle over two matcha lattes.",
            image: cafeImage,
            updated: now
        },
        {
            title: "Matcha Latte",
            category: "Product",
            status: "Published",
            body: "We whisk the matcha to order and pour it over cold milk. ¥550 a glass.",
            image: "",
            updated: now - day
        },
        {
            title: "A second batch of strawberry waffles",
            category: "Announcement",
            status: "Draft",
            body: "We sold out before noon last Saturday. This weekend, we'll have another batch ready at 2 pm.",
            image: "",
            updated: now - 2 * day
        },
        {
            title: "Why we brew our iced coffee overnight",
            category: "Blog",
            status: "Published",
            body: "Our first job on Friday evening is to grind the beans for Saturday morning. A slow, cold brew keeps the coffee smooth even as the ice melts.",
            image: "",
            updated: now - 3 * day
        }
    ];
}

// Load saved content
try {
    let data = localStorage.getItem(storageKey);

    if (data === null) {
        data = JSON.stringify(createSamplePosts());
        localStorage.setItem(storageKey, data);
    }

    const items = JSON.parse(data);

    const valid = Array.isArray(items) && items.every(post =>
        post
        && typeof post.title === "string"
        && typeof post.body === "string"
        && typeof post.category === "string"
        && Number.isFinite(post.updated)
        && ["Draft", "Published"].includes(post.status)
        && typeof post.image === "string"
        && (
            !post.image
            || post.image === cafeImage
            || /^data:image\/(jpeg|png|webp);base64,/.test(post.image)
        )
    );

    if (!valid) {
        throw new Error("Invalid content");
    }

    savedData = data;
    posts = items;

    renderDashboard();
} catch {
    saveButton.disabled = true;
    imageInput.disabled = true;

    get("empty-content").textContent = "Could not load saved content.";

    showMessage("Check your browser storage and reload the page.", "error");
}

// Clear old success messages when typing
form.addEventListener("input", () => {
    if (get("form-message").className === "success") {
        showMessage("");
    }
});
