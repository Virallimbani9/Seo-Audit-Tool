# Technical SEO Audit Tool

A full-stack Technical SEO Audit application that crawls a website's primary navigation, analyzes SEO-related issues, and presents results through an intuitive dashboard.

---

## Features

### Crawl & Audit

* Start from a website homepage
* Detect primary navigation links
* Crawl internal links found in navigation
* Deduplicate URLs
* Restrict crawling to the same domain

### SEO Analysis

For each crawled page:

* Title Tag Validation
* Meta Description Validation
* H1 Count Validation
* Canonical Tag Detection
* Noindex Detection
* HTTP Status Code Check
* Large Page Detection (>2MB)
* Internal Link Count

### Dashboard

* Audit Overview
* Summary Metrics
* Issue Counts by Type
* Page-Level Breakdown
* Expandable Issue Details
* Severity Indicators

---

# Tech Stack Choices

## Frontend

### React + Vite

Chosen because:

* Fast development experience
* Lightweight setup
* Excellent React ecosystem support
* Ideal for SPA dashboards

### Material UI

Chosen because:

* Professional appearance
* Responsive design out of the box
* Rich component library
* Faster UI development

### Axios

Chosen because:

* Clean HTTP request handling
* Better interceptors and configuration compared to Fetch API

---

## Backend

### Node.js + Express

Chosen because:

* Lightweight and fast
* Large ecosystem
* Excellent fit for REST APIs
* Easy integration with crawling libraries

### Cheerio

Chosen because:

* Fast HTML parsing
* jQuery-like API
* Ideal for extracting SEO metadata and navigation links

### Mongoose

Chosen because:

* Simplifies MongoDB interaction
* Schema validation support
* Cleaner data modeling

---

## Database

### MongoDB

Chosen because:

* Flexible document structure
* Suitable for storing audit results
* Easy scalability for future enhancements

---

## Containerization

### Docker & Docker Compose

Chosen because:

* Consistent environment across systems
* Easy project setup
* One-command application startup
* Simplifies evaluation process

---

# Assumptions on Navigation Detection

The crawler identifies primary navigation links using:

```html
<nav>
    <a href="/about">About</a>
    <a href="/pricing">Pricing</a>
</nav>
```

Assumptions:

1. Primary navigation links are located inside the `<nav>` element.
2. Only internal links are crawled.
3. External links are ignored.
4. URLs are normalized and deduplicated.
5. Homepage is always included in the audit.
6. JavaScript-rendered navigation is not executed.
7. Crawl depth is limited to homepage navigation links only.

These assumptions keep crawling predictable and aligned with the assignment requirements.

---

# Data Flow

## 1. User Starts Audit

Frontend sends:

```http
POST /audit
```

Request:

```json
{
  "url": "https://example.com"
}
```

---

## 2. Backend Processing

The backend:

1. Receives URL
2. Crawls homepage
3. Extracts navigation links
4. Crawls internal pages
5. Runs SEO analysis
6. Stores results in MongoDB

---

## 3. Persist Results

Audit results are saved using MongoDB:

```text
Audit
 ├── audit_id
 ├── url
 ├── summary
 └── pages[]
```

---

## 4. Retrieve Results

Frontend requests:

```http
GET /audit/:auditId
```

Backend returns:

```json
{
  "audit_id": "abc123",
  "summary": {},
  "pages": []
}
```

---

## 5. Display Dashboard

Frontend displays:

* Summary Metrics
* Issue Counts
* Page Details
* Severity Indicators

---

# Project Structure

```text
SEO-Audit-Tool
│
├── backend
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── services
│   ├── .env
│   └── server.js
│
├── frontend
│   ├── api
│   ├── pages
│   ├── components
│   └── App.jsx
│
├── docker-compose.yml
│
└── README.md
```

---

# How to Run via Docker

## Prerequisites

* Docker Desktop
* Docker Compose

Verify installation:

```bash
docker --version
docker compose version
```

---

## Clone Repository

```bash
git clone <repository-url>

cd SEO-Audit-Tool
```

---

## Start Application

```bash
docker compose up --build
```

This starts:

* MongoDB
* Backend API
* Frontend Application

---

## Access Application

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

MongoDB:

```text
mongodb://localhost:27017
```

---

## Stop Application

```bash
docker compose down
```

---

# What I Would Improve With More Time

## Background Job Queue

Currently audits run synchronously.

Future improvement:

* BullMQ
* Redis
* Queue-based processing

Benefits:

* Faster API response
* Better scalability

---

## Advanced Crawling

Support:

* XML Sitemap discovery
* Robots.txt parsing
* Multi-level crawling
* JavaScript-rendered pages using Puppeteer

---

## Additional SEO Checks

Add:

* Open Graph tags
* Twitter Cards
* Structured Data Validation
* Image Alt Text Analysis
* Broken Link Detection
* Redirect Chain Analysis

---

## Dashboard Enhancements

Add:

* Charts and visualizations
* Filtering and search
* Export to CSV/PDF
* Historical audit comparison

---

## Authentication

Add:

* User accounts
* Audit history
* Team workspaces

---

## Production Deployment

Deploy using:

* Nginx
* Docker Swarm / Kubernetes
* CI/CD pipeline
* Cloud hosting (AWS, Azure, GCP)

---

# Author

Developed as a Full Stack Developer Take-Home Assignment using:

* React
* Node.js
* Express
* MongoDB
* Docker
