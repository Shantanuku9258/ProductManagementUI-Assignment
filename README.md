# Product Management UI

A clean, modern, and fully responsive React application for managing products with a professional, minimal design.

## Features

- **Product Listing**: View products in both Card/Grid and List/Table views with easy toggle
- **Search Functionality**: Real-time search with 500ms debounce to filter products by name
- **Add/Edit Products**: Full CRUD operations with form validation
- **Pagination**: Client-side pagination with 6 products per page
- **Responsive Design**: Fully responsive layout for desktop and mobile devices
- **Clean UI**: Modern, minimal design using Tailwind CSS

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- No external UI libraries

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── ProductCard.jsx      # Card view component
│   ├── ProductTable.jsx     # Table view component
│   ├── ProductForm.jsx      # Add/Edit form component
│   ├── Pagination.jsx       # Pagination component
│   └── SearchBar.jsx        # Search input component
├── utils/
│   └── debounce.js          # Debounce utility function
├── App.jsx                   # Main application component
├── main.jsx                  # Application entry point
└── index.css                 # Global styles
```

## Features in Detail

### Product Management
- Add new products with validation
- Edit existing products
- Delete products with confirmation
- All data stored in React state (no backend)

### Search
- Real-time filtering by product name
- 500ms debounce to optimize performance
- Works with both view modes

### Views
- **Card View**: Grid layout with product cards
- **List View**: Table layout with all product details
- Easy toggle between views

### Pagination
- 6 products per page
- Automatically adjusts when searching
- Smooth scrolling to top on page change

## Form Validation

The product form validates:
- Name: Required
- Price: Required, must be a positive number
- Category: Required
- Stock: Optional, must be a non-negative number if provided
- Description: Optional

