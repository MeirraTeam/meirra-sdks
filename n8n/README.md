# n8n-nodes-meirra

Meirra is a lead generation and SEO platform that finds, verifies and enriches business contacts and checks how websites rank and perform.

An [n8n](https://n8n.io) community node for the Meirra API (contract 1.15.0): 19 operations and 2 polling triggers.

## Install

In n8n: Settings, Community Nodes, Install, then enter `n8n-nodes-meirra`.

## Credentials

Create an API key in your Meirra account (Developers page) and paste it into the **Meirra API** credential. The credential test reads your balance, which is free.

## Operations

- **Verify Email**: Verify one email address. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Verify Emails (Batch)**: Verify up to 100 email addresses. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Find Email**: Find the email address of a named person at a domain. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Guess Email**: Guess likely email patterns for a named person at a domain. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Score Email**: Score the deliverability of one email address. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Enrich Company**: Company profile for a domain. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Enrich Contact**: Contact profile from an email or a domain and name. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Start Lead Search**: Start a lead search by country, industry and city (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Start Local Business Search**: Start a search for business leads from maps listings (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Start Site Audit**: Site audit of up to options.depth pages (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Crawl Page**: Fetch and parse one page (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Start SEO Report**: SEO report for a URL (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Start Page Speed Check**: Start a page speed check for one URL (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Check Search Ranking**: Search ranking of a domain for one keyword. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Check Search Rankings (Batch)**: Search ranking of a domain for up to 50 keywords. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Generate Personalised Opener**: Generate an AI hook for one lead (synchronous). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Generate Subject Line**: Generate an AI subject line for one lead (synchronous). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).
- **Get Job Result**: Poll an async job and read its result. Free.
- **Get Credit Balance**: Current prepaid credit balance. Free.

## Triggers

- **New API Call**: Triggers when a new call is made with your Meirra API key, with what it cost and the balance after.
- **New Personalised Opener Ready**: Triggers when a personalised opener finishes generating for one of your leads.

Paid operations debit your prepaid Meirra credit balance at the live price list: https://api.meirra.com/v1/pricing.

Documentation: https://api.meirra.com/developers

This package is generated from the Meirra OpenAPI; changes are made there, not here.
