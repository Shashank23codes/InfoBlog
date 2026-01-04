# InfoBlog

InfoBlog is a modern, dynamic blogging platform built with React, Vite, and Tailwind CSS. It features a sleek, dark-themed UI and uses Supabase for real-time data management, authentication, and storage.

## Features

-   **Dynamic Content**: All blog posts, view counts, and metadata are stored and retrieved from Supabase.
-   **Admin Dashboard**: comprehensive dashboard to manage posts (Create, Edit, Delete, Publish/Unpublish).
-   **Rich Text Editor**: A custom markdown-supportive editor with a live preview mode for creating posts.
-   **Image Support**: upload/link cover images and icons for posts.
-   **Real-time Interactions**: Live view counters for blog posts.
-   **Responsive Design**: Fully responsive layout that looks great on desktop and mobile.
-   **Modern UI**: Built with Tailwind CSS v4, utilizing a premium dark mode aesthetic with glassmorphism effects.

## Tech Stack

-   **Frontend**: React (Vite)
-   **Styling**: Tailwind CSS, Lucide React (Icons)
-   **Backend / Database**: Supabase
-   **Routing**: React Router DOM

## Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn
-   A Supabase project

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd InfoBlog
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory by copying the example:
    ```bash
    cp .env.example .env
    ```
    Then, fill in your Supabase credentials in the `.env` file:
    ```env
    VITE_SUPABASE_URL=your_supabase_url
    VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Database Setup**
    -   Log in to your Supabase Dashboard.
    -   Go to the **SQL Editor**.
    -   Copy the contents of `supabase_setup.sql` (found in the root of this project) and paste it into the editor.
    -   Run the SQL script to create the `posts` table and set up the necessary functions and policies.

5.  **Run the Application**
    ```bash
    npm run dev
    ```

## Usage

-   **Home**: Browse all published blog posts.
-   **Post View**: Click on a post to read the full article.
-   **Admin**: Access `/admin` to manage your content. (Note: Currently set to explicit route, future improvements may add auth guards).

## Project Structure

```
src/
├── assets/          # Static assets
├── components/      # Reusable UI components
├── lib/             # Utilities (Supabase client, API helpers)
├── pages/           # Page components (Home, Post, Create/Edit, Admin)
├── App.jsx          # Main application layout
├── main.jsx         # Entry point
└── index.css        # Global styles and Tailwind imports
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).
