# Quotient – AI-Powered Quotes & Invoicing

Quotient is a full-stack web application prototype that simplifies the process of creating business quotations and invoices using artificial intelligence.

The application was developed as a technical demonstration of an AI-powered B2B SaaS platform.

## Features

- **AI-generated quotations** – Generate professional quotations using Google Gemini.
- **AI-assisted invoicing** – Convert approved quotations into invoices with AI-generated descriptions.
- **Customer management** – Manage customer information and billing details.
- **Service management** – Register services, descriptions, and prices.
- **Automated calculations** – Calculate VAT and invoice totals.
- **Invoice numbering** – Automatically assign invoice numbers upon approval.
- **PDF export** – Print invoices or save them as PDF.
- **Dashboard** – View statistics, recent quotations, and invoices.
- **Authentication** – Protected functionality using Payload CMS authentication.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack web framework |
| React | Frontend |
| TypeScript | Application development |
| Payload CMS | Backend, REST API and administration |
| SQLite | Local database |
| Google Gemini | AI text generation |
| CSS | Responsive UI |

## How It Works

1. Register a customer and a service.
2. Create a quotation.
3. Generate quotation text using Gemini AI.
4. Review and approve the quotation.
5. Convert the approved quotation into an invoice.
6. Review the invoice and export it as PDF.

AI is responsible for generating descriptions, while financial calculations are handled programmatically.

## Getting Started

**Prerequisites:** Node.js 22, npm and a Google Gemini API key.

Clone the repository:

```bash
git clone https://github.com/eritho91/quotient-demo.git
cd quotient-demo
```

Install dependencies:

```bash
npm install
```

Configure the required environment variables in `.env`, including your Payload secret, database connection settings and `GEMINI_API_KEY`.

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

The application runs locally using SQLite. Database files and environment variables are excluded from version control.

## Project Status

**Functional prototype – not production-ready.**

The core quotation-to-invoice workflow is implemented, including AI integration, authentication, document management and PDF printing.

Potential future improvements include payment integrations, multi-tenant support, automated invoice delivery and a fully independent frontend.

## Author

**Erik Thorell**

Software Development Student – Java & Full-Stack Development

[GitHub](https://github.com/eritho91)
