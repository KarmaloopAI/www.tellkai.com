---
layout: page
title: "AI customer support for BigCommerce stores, over MCP"
permalink: /integrations/bigcommerce/
eyebrow: Integrations
heading: Kai answers your BigCommerce store's shoppers.
lede: Kai is a customer-support AI that answers email, chat and phone for BigCommerce stores, using live catalog, cart and order context through the Model Context Protocol.
description: Kai is AI customer support for BigCommerce stores. It answers email, chat and phone with live catalog, cart and order context, connected over the Model Context Protocol.
---

Kai is a customer-support AI agent by Gritsa. It answers your customers on email, chat and
phone from one shared conversation, acts on what it finds (lookups, updates, payment links),
and hands off to a human when your rules say so. For a store on BigCommerce, Kai works with
your catalog and store data through MCP servers, so the answers it gives match what is in
your store right now, not a stale script.

## What Kai does for a BigCommerce store

- **Answers the questions your shoppers actually ask.** Do you have this in stock, what
  variants does it come in, how much is shipping, where is my order. Kai answers from live
  store data instead of a script.
- **Works on every channel at once.** Email, website chat and phone share one conversation,
  so a customer can start on chat and finish on email without repeating themselves.
- **Acts, not just replies.** Kai can send a payment link, keep the ticket current while it
  works and point shoppers at the right product, within the guardrails you set.
- **Sells when support opens the door.** When a support thread turns into buying intent,
  Kai can pick it up and guide the shopper toward the cart.
- **Escalates on your terms.** You set the goals, guardrails, tone and handoff rules in the
  Strategy Center, in plain language.

## How Kai connects to a BigCommerce store

Kai connects through the Model Context Protocol (MCP), the open standard for giving AI
agents governed access to data and actions. BigCommerce supports MCP in three ways, and
Kai can plug into any MCP server.

- **Catalog and cart, through Storefront MCP.** BigCommerce's Storefront MCP is generally
  available, and every store gets the storefront tools: an agent can search your product
  catalog, get product details and variants, build a cart and hand the shopper a checkout
  link. Kai uses these tools to answer catalog questions and move shoppers toward checkout.
- **The shopper's own context.** On Stencil storefronts, Storefront Session Sync links the
  agent to the shopper's existing browser session, so the conversation carries their login,
  cart and personalized pricing instead of starting from zero.
- **Orders and refunds, through Store Management MCP.** BigCommerce's Store Management MCP
  can look up orders, quote a refund and create one, and read store details. It is in early
  access and acts as a control panel user, limited to the scopes you grant that user. Kai
  uses it for order status and refund questions within those limits, and hands anything
  beyond them to your team.
- **B2B Edition stores.** On B2B Edition, authenticated buyers get extra Storefront tools:
  shopping lists and quotes. Kai can work with those too, for stores that sell B2B.
- **Your other systems.** Kai also connects to Salesforce, HubSpot, Microsoft Dynamics 365,
  Zoho CRM and Oracle NetSuite over MCP, so support, CRM and ERP context stay in one
  conversation. See the [full integrations list](/integrations/).

## What you need

1. An active BigCommerce store.
2. The Storefront MCP server for your storefront, plus Store Management MCP access if you
   want Kai to handle order status and refunds (early access, granted per user).
3. A Kai plan. Start with the 14-day free trial, connect a channel and let Kai take its
   first conversations before you pay anything.

## How much does Kai cost?

Starter is $49 per month with one connected channel and 1,000 AI-handled conversations.
Scale Up is $199 per month with unlimited channels, 5,000 conversations and API access.
Enterprise is custom. Every plan starts with a 14-day free trial, no payment details. Full
details on the [pricing page](/pricing/).

## Kai on other platforms

Kai also answers customers for [Shopify](/integrations/shopify/),
[WooCommerce](/integrations/woocommerce/), [Wix](/integrations/wix/),
[Webflow](/integrations/webflow/) and [Magento](/integrations/magento/) stores, with the
same one-conversation model and live data over MCP.
