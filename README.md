# Product Management CRUD — [productmanagementcrud.vercel.app](https://productmanagementcrud.vercel.app)

A small product manager written in plain JavaScript: add a product with price, taxes, ads and discount, watch the total update as you type, then edit, delete or search the list. Everything is saved in localStorage, so the data is still there after a refresh. No framework and no build step.

## Features

- Create a product with title, price, taxes, ads, discount, quantity and category
- Total recalculated on every keystroke: price + taxes + ads - discount
- A count field that adds several copies of the same product in one click
- Edit any row: the form fills with its values and the button switches to update
- Delete a single row, or clear everything with delete all
- Search by title or by category, with a button to choose which field to match
- Data persists in localStorage under the product key

## Tech Stack

HTML, CSS, vanilla JavaScript, Bootstrap 5, Font Awesome.

## Run locally

No install, no build. Clone the repo and open index.html in your browser.

    git clone https://github.com/mohamed-mansour374/CRUD.git

Then open index.html (or run: npx serve . if your browser blocks localStorage on file:// pages).

## Notes

Doing create and edit with one form took the most thought. A mood variable plus the stored index decide whether the button adds a new product or overwrites an existing one, and the table is re-rendered from the array after every change.
