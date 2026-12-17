---
layout: page
title: "AI customer support for Wix sites, over MCP"
permalink: /integrations/wix/
eyebrow: Integrations
heading: Kai answers your Wix site's customers.
lede: Kai is a customer-support AI that answers email, chat and phone for Wix sites, using live catalog, booking and business data through the Model Context Protocol.
description: Kai is AI customer support for Wix sites. It answers email, chat and phone with live product, service and business context, connected over the Model Context Protocol.
---

Kai is a customer-support AI agent by Gritsa. It answers your customers on email, chat and
phone from one shared conversation, acts on what it finds (bookings, payment links, next
steps), and hands off to a human when your rules say so. For a Wix site, Kai reads product,
service and business context through the site's own MCP server, so the answers it gives are
about your real business, not a guess.

## What Kai does for a Wix site

- **Answers the questions your inbox actually gets.** What do you sell, how much is it, can
  I book for Friday, where are you. Kai answers from your live site data instead of a script.
- **Works on every channel at once.** Email, website chat and phone share one conversation,
  so a customer can start on chat and finish on email without repeating themselves.
- **Acts, not just replies.** Kai can send a payment link, keep the ticket current while it
  works and point customers at the right product, within the guardrails you set.
- **Sells when support opens the door.** When a support thread turns into buying intent, Kai
  can pick it up and guide the customer toward the purchase.
- **Escalates on your terms.** You set the goals, guardrails, tone and handoff rules in the
  Strategy Center, in plain language.

## How Kai connects to a Wix site

Kai connects through the Model Context Protocol (MCP), the open standard for giving AI agents
governed access to data and actions. Wix gives every site its own built-in MCP server, and
Kai can plug into any MCP server.

- **Your site is already an MCP server.** Every Wix site exposes a built-in MCP endpoint at
  `<your-site.com>/_api/mcp`, with no extra setup and no sign-in. Kai connects to that
  endpoint and works with your site's live data.
- **What Kai can see and do.** Through the site MCP, Kai can search your site's content,
  discover your products and services, get your business details (contact information,
  location, hours), book services and reservations, and start a purchase that the customer
  completes on your site.
- **Access, done properly.** The site MCP needs no authentication because an external agent
  connects as an anonymous visitor: it can only see and do what a regular visitor can. It
  cannot reach password-protected pages, members-only areas or private backend data. That is
  the right boundary for a customer-facing assistant, and Kai works within it.
- **Works across Wix editors.** The endpoint belongs to the site, not the editor: Wix Studio,
  the Wix Editor and Wix-managed headless sites all expose it. A self-managed headless
  project exposes it on the Wix site rather than the frontend you host elsewhere.
- **Your other systems.** Kai also connects to Salesforce, HubSpot, Microsoft Dynamics 365,
  Zoho CRM and Oracle NetSuite over MCP, so support, CRM and ERP context stay in one
  conversation. See the [full integrations list](/integrations/).

## What you need

1. A Wix site, on any editor.
2. Your site's MCP endpoint: `<your-site.com>/_api/mcp`.
3. A Kai plan. Start with the 14-day free trial, connect a channel and let Kai take its first
   conversations before you pay anything.

## How much does Kai cost?

Starter is $49 per month with one connected channel and 1,000 AI-handled conversations.
Scale Up is $199 per month with unlimited channels, 5,000 conversations and API access.
Enterprise is custom. Every plan starts with a 14-day free trial, no payment details. Full
details on the [pricing page](/pricing/).

## Kai on other platforms

Kai also answers customers for [Shopify](/integrations/shopify/),
[WooCommerce](/integrations/woocommerce/), [BigCommerce](/integrations/bigcommerce/),
[Webflow](/integrations/webflow/) and [Magento](/integrations/magento/) stores, with the
same one-conversation model and live data over MCP.
