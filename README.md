# InternSync - Internship Documentation System

InternSync is a web-based application designed to help interns document their daily activities, track time in/out, and store photographic evidence of their work.

The system is built as a **Progressive Single Page Application (SPA)** that runs entirely in the browser. It prioritizes privacy and ease of use by storing all data locally on your device.

## Key Features

-   **Daily Logging**: Record Date, Time In, Time Out, and detailed Activity descriptions.
-   **Photo Evidence**: Attach photos to your daily logs (stored locally).
-   **Dashboard Overview**: View all your entries in a clean, responsive grid layout.
-   **Local Persistence**: Data is saved to your browser's Local Storage, meaning no internet connection is required to view or add entries after the initial load.
-   **Responsive Design**: Works seamlessly on desktop and mobile devices.

## Tech Stack

-   **Frontend**: React (with TypeScript)
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS v4
-   **Icons**: Flaticon & Lucide React
-   **Storage**: Browser LocalStorage

## Setup Instructions

### Prerequisites

Ensure you have **Node.js** installed on your machine. You can download it from [nodejs.org](https://nodejs.org/).

### Installation

1.  Open your terminal or command prompt.
2.  Navigate to the project directory:
    ```bash
    cd InternSync
    ```
3.  Install the required dependencies:
    ```bash
    npm install
    ```

### Running the Application (Development)

To start the local development server:

```bash
npm run dev
```

This will typically host the application at `http://localhost:5173`. Open this URL in your browser to use the app.

### Building for Production

If you want to create a production-ready build (static files):

```bash
npm run build
```

The output files will be generated in the `dist` folder. You can serve these files using any static file server (e.g., `serve -s dist`).

## Important Note on Data

**Your data is stored in your browser.**
-   If you clear your browser cookies/site data, **your entries will be deleted**.
-   Data is **not synced** between devices (e.g., entries made on your laptop will not show up on your phone).
