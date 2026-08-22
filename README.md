# 🎬 CineSearch

> A modern movie discovery web application for searching, exploring, and discovering movies and TV series.

CineSearch is a frontend web application that allows users to search for movies and TV series, filter and sort search results, view detailed movie information, save favourite movies, explore trending content, and watch movie trailers through YouTube.

---

## ✨ Features

### 🔍 Movie Search

* Search for movies, TV series, and episodes.
* Displays movie posters, titles, release years, and types.
* Uses the OMDb API for movie data.

### 🎭 Type Filter

Filter search results by:

* Movies
* Series
* Episodes
* All Types

### 📅 Year Filter

Search for movies released in a specific year.

### ↕️ Sorting

Sort search results by:

* Year — Newest
* Year — Oldest
* Title — A-Z
* Title — Z-A
* Default order

### 📄 Load More

Load additional search results without leaving the current page.

### ❤️ Favourites

* Add movies to favourites.
* Remove movies from favourites.
* Favourite movies are stored using browser `localStorage`.
* Favourites remain available after refreshing the page.

### 🔥 Trending

Provides a dedicated trending section containing popular movie searches.

### 🎬 Movie Details

View detailed information about a selected movie, including:

* Poster
* Title
* Year
* Rated
* Release date
* Runtime
* Genre
* Director
* Actors
* Language
* IMDb rating
* IMDb votes
* Plot

### ▶️ Movie Trailers

* Search for movie trailers using the YouTube Data API.
* Displays trailers inside CineSearch using a popup/modal.
* Includes autoplay when the trailer opens.
* Close the trailer using the close button, outside click, or `Esc` key.

### 📱 Responsive Design

The interface adapts to different screen sizes, including desktop, tablet, and mobile devices.

---

## 🛠️ Technologies Used

| Technology          | Purpose                               |
| ------------------- | ------------------------------------- |
| HTML5               | Website structure                     |
| CSS3                | Styling and responsive design         |
| JavaScript          | Application logic and API integration |
| OMDb API            | Movie and TV information              |
| YouTube Data API v3 | Movie trailer search                  |
| LocalStorage        | Storing favourite movies              |

---

## 🔌 APIs Used

### OMDb API

CineSearch uses the OMDb API to retrieve movie information such as:

* Movie title
* Poster
* Release year
* Type
* Rating
* Genre
* Director
* Actors
* Plot
* Runtime
* Language
* IMDb information

### YouTube Data API v3

The YouTube Data API is used to search for movie trailers.

The selected trailer is displayed using the YouTube embedded player rather than downloading or hosting the video.

---

## 📂 Project Structure

```text
CineSearch/
│
├── index.html
│
├── pages/
│   └── movie.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd CineSearch
```

### 3. Configure API Keys

Open:

```text
js/script.js
```

Add your OMDb and YouTube API keys:

```javascript
const API_KEY = "YOUR_OMDB_API_KEY";
const YOUTUBE_API_KEY = "YOUR_YOUTUBE_API_KEY";
```

### 4. Run the Project

You can open `index.html` directly in a browser.

For the best development experience, use a local development server such as **VS Code Live Server**.

---


## 💾 Data Storage

CineSearch uses the browser's `localStorage` to store favourite movies.

Example:

```text
Browser
   │
   └── localStorage
          │
          └── favourites
```

This allows favourites to remain available after refreshing the page.

No separate database is currently required for the favourite feature.

---

## 🎬 Trailer Workflow

The trailer system works approximately as follows:

```text
User selects movie
        ↓
Movie title sent to YouTube Data API
        ↓
YouTube searches for the official trailer
        ↓
Trailer video ID returned
        ↓
YouTube embedded player opens
        ↓
User watches trailer inside CineSearch
```

---

## 🎯 Project Objective

The objective of CineSearch is to provide a simple and user-friendly platform for discovering movies and TV series.

Instead of searching for movie information across different websites, users can use CineSearch to:

* Search for movies
* Filter and sort results
* Explore movie details
* Save favourite movies
* Discover trending content
* Watch movie trailers

---

## 🎨 User Interface

CineSearch uses a dark, cinema-inspired interface with:

* Dark background
* Red accent colors
* Movie poster cards
* Responsive movie grid
* Interactive buttons
* Trailer popup

The design is inspired by modern movie-streaming interfaces while maintaining an original CineSearch layout.

---



## 📌 Current Status

### Completed ✅

* [x] Movie search
* [x] Type filtering
* [x] Year filtering
* [x] Sorting
* [x] Load more functionality
* [x] Favourite movies
* [x] Trending section
* [x] Movie details page
* [x] YouTube trailer search
* [x] Trailer popup/modal
* [x] Responsive design

---
