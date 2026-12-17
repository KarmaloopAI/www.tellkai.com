---
layout: page
title: "AI customer support for Shopify stores, over MCP"
permalink: /integrations/shopify/
eyebrow: Integrations
heading: Kai answers your Shopify store's customers.
lede: Kai is a customer-support AI that answers email, chat and phone for Shopify stores, using live product and order data through the Model Context Protocol.
description: Kai is AI customer support for Shopify stores. It answers email, chat and phone with live catalog and order context, connected over the Model Context Protocol.
---

Kai is a customer-support AI agent by Gritsa. It answers your customers on email, chat and
phone from one shared conversation, acts on what it finds (order lookups, swaps, payment
links), and hands off to a human when your rules say so. For a Shopify store, Kai reads
product and order context through MCP servers, so the answers it gives are about the real
order, not a guess.

## What Kai does for a Shopify store

- **Answers the questions your inbox actually gets.** Where is my order, can I swap this,
  what fits with the thing I bought. Kai answers from your catalog and order data instead of
  a script.
- **Works on every channel at once.** Email, website chat and phone share one conversation,
  so a customer can start on chat and finish on email without repeating themselves.
- **Acts, not just replies.** Kai can send a payment link, process a swap and keep the ticket
  current while it works, within the guardrails you set.
- **Sells when support opens the door.** When a support thread turns into buying intent, Kai
  can pick it up and point the customer at the right product.
- **Escalates on your terms.** You set the goals, guardrails, tone and handoff rules in the
  Strategy Center, in plain language.

## How Kai connects to Shopify

Kai connects through the Model Context Protocol (MCP), the open standard for giving AI agents
governed access to data and actions. Shopify ships official MCP servers, and Kai can plug into
any MCP server.

- **Catalog and shopping.** Shopify's Storefront Catalog MCP lets an agent search and discover
  products from a single merchant's catalog. Shop MCP, Shopify's hosted server at
  mcp.shop.com, lets an agent find products from Shopify merchants and check out. Kai uses
  these to answer product questions with live data.
- **Orders and customers.** Order and customer records live behind Shopify's Admin API. A
  store exposes them to an agent by running an MCP server over the Admin API, either one of
  the community servers or one you build. Kai plugs into whichever MCP server you point it at,
  and sees only what that server's credentials allow.
- **Your other systems.** Kai also connects to Salesforce, HubSpot, Microsoft Dynamics 365,
  Zoho CRM and Oracle NetSuite over MCP, so support, CRM and ERP context stay in one
  conversation. See the [full integrations list](/integrations/).

## What you need

1. A Shopify store.
2. An MCP server for the data you want Kai to use: Shopify's catalog servers for products, an
   Admin API server for orders and customers.
3. A Kai plan. Start with the 14-day free trial, connect a channel and let Kai take its first
   conversations before you pay anything.

## How much does Kai cost?

Starter is $49 per month with one connected channel and 1,000 AI-handled conversations.
Scale Up is $199 per month with unlimited channels, 5,000 conversations and API access.
Enterprise is custom. Every plan starts with a 14-day free trial, no payment details. Full
details on the [pricing page](/pricing/).

## Kai on other platforms

Kai also answers customers for [WooCommerce](/integrations/woocommerce/),
[Wix](/integrations/wix/), [BigCommerce](/integrations/bigcommerce/),
[Webflow](/integrations/webflow/) and [Magento](/integrations/magento/) stores, with the
same one-conversation model and live data over MCP.
