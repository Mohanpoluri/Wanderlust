# Wanderlust 🌍

![Wanderlust Banner](https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80) 
*(Note: You can replace this banner image with an actual screenshot of your home page)*

**Live Demo:** [https://wanderlust-8egv.onrender.com/](https://wanderlust-8egv.onrender.com/)

Wanderlust is a comprehensive, full-stack vacation rental platform inspired by Airbnb. It provides a robust marketplace for users to list properties, browse available accommodations, and leave reviews. The application is built using the Node.js/Express framework and features a monolithic architecture with server-side rendered EJS templates.

---

## ✨ Core Features & Technical Details

### 🔐 User Authentication & Authorization
*   **Passport.js Integration:** Implemented local authentication strategy (`passport-local`). 
*   **User Modeling:** Utilized `passport-local-mongoose` to simplify user schema creation and handle secure password hashing/salting out of the box.
*   **Authorization Middleware:** Custom middleware ensures users must be logged in to create listings or leave reviews. Furthermore, only the `owner` of a listing or the author of a review has permission to edit or delete their respective data.

### 🖼️ Cloudinary Image Uploads
*   **Multipart Form Data:** Used `multer` to handle `multipart/form-data` necessary for file uploads.
*   **Cloud Storage:** Integrated `multer-storage-cloudinary` to directly upload image files to Cloudinary cloud storage instead of keeping them on the local server.
*   **Configuration:** 
    *   Files are securely uploaded to a dedicated folder (`wanderlust_DEV`) on Cloudinary.
    *   File formats are strictly restricted to `png`, `jpg`, and `jpeg`.
*   **Data Storage:** The MongoDB database only stores the lightweight Cloudinary `url` and `filename` rather than the image buffer, keeping the database fast and efficient.

### 🗺️ Mapbox Interactive Maps
*   **Forward Geocoding:** Integrated `@mapbox/mapbox-sdk` on the backend. When a user creates a new listing, the text `location` (e.g., "New York, NY") is sent to Mapbox's geocoding API, which returns exact GeoJSON coordinates (longitude/latitude).
*   **GeoJSON Data Model:** The listing schema stores these coordinates in a dedicated `geometry` field adhering to standard GeoJSON formatting (`type: 'Point'`).
*   **Interactive UI:** Used `mapbox-gl-js` on the frontend (`public/js/map.js`) to render dynamic maps on the individual listing show pages.
*   **Custom Markers:** A custom colored marker (`#ff5667`) is placed on the map at the exact coordinates, complete with a popup displaying the property title and an informational message.

### 🗄️ Database & Schema Design
*   **Mongoose ODM:** Used Mongoose to enforce schema structure in MongoDB.
*   **Relational Data:** 
    *   **One-to-Many:** Listings contain an array of ObjectIds referencing multiple `Review` documents.
    *   **One-to-One:** Listings and Reviews both store a reference to their associated `User` document.
*   **Cascading Deletions:** Implemented Mongoose `post('findOneAndDelete')` middleware on the Listing schema. When a listing is deleted, this hook automatically finds and deletes all associated reviews to prevent orphaned data in the database.

### 🛡️ Security & Error Handling
*   **Server-Side Validation:** Utilized `joi` to define and enforce strict data validation schemas before data even reaches the Mongoose models, preventing malformed data from crashing the server.
*   **Custom Error Class:** Implemented an `ExpressError` utility class to standardize error status codes and messages.
*   **Global Error Middleware:** A catch-all error handling middleware intercepts thrown errors and renders a user-friendly `error.ejs` template.

### 🍪 Session & State Management
*   **Persistent Sessions:** Instead of the default memory store, sessions are stored securely in MongoDB using `connect-mongo`. This prevents users from being logged out when the server restarts and avoids memory leaks.
*   **Session Configuration:** Cookies are set to be `httpOnly` for security, with a max age of 7 days. `touchAfter` is configured to 24 hours to reduce unnecessary database writes if the session hasn't changed.
*   **Flash Messages:** Used `connect-flash` to temporarily store success and error messages in the session, displaying them to the user via Bootstrap alerts after redirects.

---

## 🛠️ Tech Stack

**Backend:**
*   **Runtime:** [Node.js](https://nodejs.org/) (v22.17.0)
*   **Framework:** [Express.js](https://expressjs.com/)
*   **Database:** [MongoDB](https://www.mongodb.com/) (Atlas)
*   **ODM:** `mongoose`
*   **Templating:** `ejs`, `ejs-mate` (for layout support)

**Key Libraries & Services:**
*   **Authentication:** `passport`, `passport-local`, `passport-local-mongoose`
*   **Image Handling:** `cloudinary`, `multer`, `multer-storage-cloudinary`
*   **Maps & Geocoding:** `@mapbox/mapbox-sdk`
*   **Validation:** `joi`
*   **Sessions & State:** `express-session`, `connect-mongo`, `connect-flash`
*   **Utilities:** `method-override` (for PUT/DELETE forms), `dotenv`

---

## 🚀 Getting Started

To run this project locally, follow these steps:

### Prerequisites
*   Node.js installed
*   MongoDB installed locally or a MongoDB Atlas connection string
*   Cloudinary Account (Cloud Name, API Key, API Secret)
*   Mapbox Account (Public Token)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/Wanderlust.git
    cd Wanderlust
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env` file in the root directory and add the following keys. Replace the placeholder values with your actual credentials:
    ```env
    CLOUD_NAME=your_cloudinary_cloud_name
    CLOUD_API_KEY=your_cloudinary_api_key
    CLOUD_API_SECRET=your_cloudinary_api_secret
    MAP_TOKEN=your_mapbox_public_token
    ATLASDB_URL=your_mongodb_connection_string
    SECRET=your_session_secret_key
    ```

4.  **Run the application:**
    ```bash
    # For development mode with auto-reloading
    npx nodemon app.js
    
    # For standard execution
    node app.js
    ```

5.  **Open in Browser:**
    Navigate to `http://localhost:8080` in your web browser.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📝 License

This project is licensed under the ISC License.

---

## 📞 Contact

**Mohan Poluri**
*   **Email:** [polurimohan1@gmail.com](mailto:polurimohan1@gmail.com)
*   **Phone:** +91 9505490371
