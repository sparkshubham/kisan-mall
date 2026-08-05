# Kisan Tag Generator

A React 19 + TypeScript + Tailwind CSS web application that generates printable supermarket-style product tags from Excel files.

## Features

- Upload `.xlsx`, `.xls`, or `.csv` files with Product Name, MRP, and Sale Price columns
- Five A4 print layouts: 1, 2, 6, 9, or 12 tags per page
- Live preview with zoom and page navigation
- Customizable store name, logo, colors, font size, borders, and padding
- Print directly or save as PDF
- Handles 10,000+ products with paginated preview and on-demand print/PDF rendering

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Excel Format

| Product Name       | MRP | Sale Price |
|--------------------|-----|------------|
| Fortune Oil 5L     | 980 | 899        |
| Aashirvaad Atta 10kg | 650 | 599      |

## Build

```bash
npm run build
npm run preview
```

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- SheetJS (xlsx)
- react-to-print
- jsPDF + html2canvas
- React Hook Form
