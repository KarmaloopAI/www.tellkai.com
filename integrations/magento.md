---
layout: page
title: "AI customer support for Magento stores, over MCP"
permalink: /integrations/magento/
eyebrow: Integrations
heading: Kai answers your Magento store's shoppers.
lede: Kai is a customer-support AI that answers email, chat and phone for Magento and Adobe Commerce stores, using live catalog, cart and order context through the Model Context Protocol.
description: Kai is AI customer support for Magento stores. It answers email, chat and phone with live catalog, cart and order context, connected over the Model Context Protocol.
---

Kai is a customer-support AI agent by Gritsa. It answers your customers on email, chat and
phone from one shared conversation, acts on what it finds (lookups, updates, payment links),
and hands off to a human when your rules say so. For a store on Magento or Adobe Commerce,
Kai works with your catalog and store data through MCP servers, so the answers it gives
match what is in your store right now, not a stale script.

## What Kai does for a Magento store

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

## How Kai connects to a Magento or Adobe Commerce store

Kai connects through the Model Context Protocol (MCP), the open standard for giving AI
agents governed access to data and actions. Adobe Commerce ships its own Shopper MCP
Server, which exposes catalog, cart and checkout tools to any compatible agent, and Kai
can plug into any MCP server.

- **Product discovery, generally available.** Adobe's Shopper MCP Server exposes catalog
  tools on every supported deployment: search products by keyword or attribute, read
  searchable attributes and facets, get full product details and configurable variants.
  Kai uses these tools to answer catalog questions from your live catalog. The search
  tools rely on Adobe Live Search, which your store needs configured.
- **Cart management, generally available.** On Adobe Commerce on cloud or on-premises and
  Adobe Commerce as a Cloud Service, the agent can add products to a guest cart, show
  contents and totals, change quantities and remove items. Kai uses this to move a shopper
  from a question to a ready cart. (Adobe Commerce Optimizer has no transaction backend,
  so cart tools are not part of its server.)
- **Checkout and order lookup, early access.** Adobe's checkout tools are in early access
  and need an invitation: guest checkout that collects details and places the order after
  the shopper confirms, and signed-in checkout where the shopper signs in from the agent
  and the agent can use their cart, addresses and account, including order lookup. Kai
  uses these where your store has them, and hands everything else to your team.
- **Your own tools.** Adobe's server supports custom tools built on Adobe App Builder, so
  store-specific logic (loyalty, warranties, store credit) can sit behind MCP too, and
  Kai can use it like any other tool.
- **Your other systems.** Kai also connects to Salesforce, HubSpot, Microsoft Dynamics 365,
  Zoho CRM and Oracle NetSuite over MCP, so support, CRM and ERP context stay in one
  conversation. See the [full integrations list](/integrations/).

## What about Magento Open Source?

Adobe's Shopper MCP Server documentation covers Adobe Commerce deployments. If you run
Magento Open Source, the MCP route still works: put an MCP server in front of your store's
APIs (community servers exist, or build one) and Kai connects to it like any other MCP
server. The pattern is the same, governed tools over your live data.

## What you need

1. A Magento or Adobe Commerce store, with Adobe Live Search configured if you want Kai
   answering catalog questions through Adobe's own server.
2. The Shopper MCP Server connection for your deployment. Checkout tools are early access
   and need an invitation from Adobe; without them Kai handles catalog, cart and support
   and escalates orders to your team.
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
[BigCommerce](/integrations/bigcommerce/) and [Webflow](/integrations/webflow/) stores,
with the same one-conversation model and live data over MCP.
