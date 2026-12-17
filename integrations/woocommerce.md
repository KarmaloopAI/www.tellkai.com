---
layout: page
title: "AI customer support for WooCommerce stores, over MCP"
permalink: /integrations/woocommerce/
eyebrow: Integrations
heading: Kai answers your WooCommerce store's customers.
lede: Kai is a customer-support AI that answers email, chat and phone for WooCommerce stores, using live product and order data through the Model Context Protocol.
description: Kai is AI customer support for WooCommerce stores. It answers email, chat and phone with live catalog and order context, connected over the Model Context Protocol.
---

Kai is a customer-support AI agent by Gritsa. It answers your customers on email, chat and
phone from one shared conversation, acts on what it finds (order lookups, swaps, payment
links), and hands off to a human when your rules say so. For a WooCommerce store, Kai reads
product and order context through MCP servers, so the answers it gives are about the real
order, not a guess.

## What Kai does for a WooCommerce store

- **Answers the questions your inbox actually gets.** Where is my order, can I swap this,
  when does this ship. Kai answers from your catalog and order data instead of a script.
- **Works on every channel at once.** Email, website chat and phone share one conversation,
  so a customer can start on chat and finish on email without repeating themselves.
- **Acts, not just replies.** Kai can send a payment link, process a swap and keep the ticket
  current while it works, within the guardrails you set.
- **Sells when support opens the door.** When a support thread turns into buying intent, Kai
  can pick it up and point the customer at the right product.
- **Escalates on your terms.** You set the goals, guardrails, tone and handoff rules in the
  Strategy Center, in plain language.

## How Kai connects to WooCommerce

Kai connects through the Model Context Protocol (MCP), the open standard for giving AI agents
governed access to data and actions. WooCommerce ships MCP support in the box, and Kai can
plug into any MCP server.

- **Products and orders.** WooCommerce registers product and order abilities through the
  WordPress Abilities API. Install the MCP Adapter plugin and those abilities become available
  to MCP clients at your store's MCP endpoint. The integration is in developer preview, so
  pin your setup and test after WooCommerce updates.
- **Access, done properly.** The MCP Adapter authenticates with a WordPress Application
  Password, not your account password and not a REST API key. Use a dedicated WordPress user
  with only the capabilities Kai needs, over HTTPS. Kai sees only what that user's
  credentials allow.
- **WooCommerce AI stores.** If you run the WooCommerce AI extension with your store connected
  to WordPress.com, its MCP server endpoint works with Kai the same way.
- **Your other systems.** Kai also connects to Salesforce, HubSpot, Microsoft Dynamics 365,
  Zoho CRM and Oracle NetSuite over MCP, so support, CRM and ERP context stay in one
  conversation. See the [full integrations list](/integrations/).

## What you need

1. A WooCommerce store on WordPress.
2. The MCP Adapter plugin activated, with an Application Password for a dedicated user.
3. A Kai plan. Start with the 14-day free trial, connect a channel and let Kai take its first
   conversations before you pay anything.

## How much does Kai cost?

Starter is $49 per month with one connected channel and 1,000 AI-handled conversations.
Scale Up is $199 per month with unlimited channels, 5,000 conversations and API access.
Enterprise is custom. Every plan starts with a 14-day free trial, no payment details. Full
details on the [pricing page](/pricing/).

## Kai on other platforms

Kai also answers customers for [Shopify](/integrations/shopify/),
[Wix](/integrations/wix/), [BigCommerce](/integrations/bigcommerce/),
[Webflow](/integrations/webflow/) and [Magento](/integrations/magento/) stores, with the
same one-conversation model and live data over MCP.
