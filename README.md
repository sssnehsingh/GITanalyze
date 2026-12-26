# GITanalyze

A full-stack tool for visualizing a developer's GitHub profile, showcasing contributions, fields of expertise, language breakdowns, and community engagement in an intuitive dark-mode dashboard.

## Features

- **GitHub Profile Visualization:** Comprehensive overview of a developer's profile, including contributions, repositories, organizations, and stats.
- **Field of Contributions:** Graphical breakdown of the areas and repositories a developer contributes to the most.
- **GitHub GraphQL API Integration:** Fetches real-time user data directly from GitHub with authenticated rate-limit tracking.
- **Dynamic Chart Generation:** Interactive visualizations for commit timelines, repository language distributions, and pull request statistics.
- **Persistent Storage:** Integrated with MongoDB Atlas and Mongoose for data persistence and querying.
- **Responsive UI:** Built with Next.js and Tailwind CSS for fast rendering and a clean experience across screen sizes.

## Screenshots

<img src="./public/screenshots/2.png" width="75%" />
<img src="./public/screenshots/3.png" width="75%" />
<img src="./public/screenshots/4.png" width="75%" />
<img src="./public/screenshots/5.png" width="75%" />
<img src="./public/screenshots/6.png" width="75%" />

## Tech Stack

- **Frontend:** Next.js 14, React, Tailwind CSS
- **Backend:** Node.js, Next.js API Routes
- **Database:** MongoDB Atlas, Mongoose
- **API:** GitHub GraphQL API

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sssnehsingh/GITanalyze.git
```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env` in the root directory and fill in your values:
   ```bash
   cp .env.example .env
   ```
   ```env
   GITHUB_TOKEN=your_github_personal_access_token
   MONGODB_URI=your_mongodb_connection_string
   BASE_URL=http://localhost:3000
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Author

- **Sneh Singh** — [@sssnehsingh](https://github.com/sssnehsingh)

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## Credits

Based on [Gitglance](https://github.com/devxprite/gitglance) by Prateek (`devxprite`).