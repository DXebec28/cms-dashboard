# ContentHub

A responsive content management dashboard built with HTML, CSS
and vanilla JavaScript.

After building my Le Café website, I wanted to explore how
website content could be managed from an admin dashboard.
I created ContentHub to practise building an interface where
users can create, edit and organise content in one place.

## Live Demo

[Open ContentHub](https://dxebec28.github.io/cms-dashboard/)

## Features

- Dashboard with automatically updated statistics
- Create, edit and delete content
- Manage drafts and published posts
- Search content by title
- Filter by category and publication status
- Upload and preview featured images
- Browse images in the media library
- Form validation and error messages
- Confirmation before deleting content
- Persistent browser storage
- Responsive layout and mobile navigation
- Custom SVG icons and favicon

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Web Storage API (localStorage)
- FileReader API
- Git and GitHub
- GitHub Pages

## How It Works

ContentHub stores posts as JavaScript objects. Each post
contains a title, category, publication status, body text,
featured image and last updated date.

Whenever a post is created, edited or deleted, the dashboard
updates the content table, statistics and media library.

Content is saved in the browser using localStorage so that
it remains available after refreshing the page.

## Sample Content

First-time visitors can explore the dashboard using sample
content based on my [Le Café](https://dxebec28.github.io/le-cafe/)
project.

The sample posts can be edited or deleted just like newly
created content.

Changes made in ContentHub do not affect the actual Le Café
website.

## Project Structure

```text
cms-dashboard/
├── index.html
├── style.css
├── script.js
├── favicon.svg
└── README.md
```

## How to Run Locally

1. Clone the repository.

   ```bash
   git clone https://github.com/DXebec28/cms-dashboard.git
   ```

2. Open the project folder.

   ```bash
   cd cms-dashboard
   ```

3. Open the folder in Visual Studio Code.

4. Run index.html using the Live Server extension.

No additional JavaScript packages or build tools are required.

## What I Practised

- Creating responsive layouts with CSS Grid and Flexbox
- Working with JavaScript arrays and objects
- Handling form submissions and user input
- Updating the DOM dynamically
- Implementing CRUD operations
- Combining search and category filters
- Reading and displaying image files
- Saving and retrieving data using JSON
- Handling browser storage errors
- Testing and debugging interactive features

## Challenges

One challenge was keeping the dashboard statistics, content
table and media library consistent whenever a post changed.

I used a renderDashboard function to update these sections
from the same collection of posts.

Another challenge was managing image uploads. I added file
type validation, a 1 MB upload limit and error handling for
cases where the browser runs out of storage space.

## Project Limitations

ContentHub is a front-end portfolio project.

- Data is stored locally in the user's browser.
- Uploaded images are limited to 1 MB each.
- Browser storage capacity is limited.
- Content is not synchronised across devices.
- Publishing a post only changes its status within the demo.
- The dashboard does not include authentication or a backend
  database.

## Future Improvements

- Add a backend using Node.js and Express
- Connect the dashboard to a database
- Implement user authentication
- Add pagination for larger content collections
- Support rich text editing
- Add content export and import
- Introduce a light and dark theme switcher

## Developer

**Phyo Hein Kyaw (Kai)**

Based in Kyoto, Japan.

Currently learning web development and building practical
projects using HTML, CSS and JavaScript.

- [Portfolio](https://dxebec28.github.io/)
- [GitHub](https://github.com/DXebec28)
- [Le Café](https://dxebec28.github.io/le-cafe/)
