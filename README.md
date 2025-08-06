# Static Product List - React App

## Description

This is a simple static product list built using React. It demonstrates how to render a list of items using `.map()` function, without involving any state management.

## How to Run

1. Clone the repo:

   ```bash
   git clone <url-repo>
   cd product-list
   npm install
   npm start
   npm test
   

* Components

ProductList

    Maps over a hardcoded products array.

    Displays each product's name, description, and price.

    Each product card uses the id as a unique key.

Styling Choices

    Used CSS Flexbox for layout.

    Clean card layout with rounded corners and spacing.

    Emphasis on product price using bold green text.

Test Coverage
Normal Tests

    Rendering all product cards

    Displaying correct name and price

    Ensuring content format is consistent

Edge Case Tests

    Empty product list

    Missing fields in product

    Duplicate product IDs
