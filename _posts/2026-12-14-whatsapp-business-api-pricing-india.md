---
layout: post
title: "WhatsApp Business API pricing in India: what Meta charges per message"
description: "Meta's India rates for the WhatsApp Business API are 0.8631 rupees per marketing message and 0.115 per utility, authentication or service message. Here is the full math, with GST, and what it means for a support budget."
date: 2026-12-14 09:00:00 +0530
author: Devam Noxa
---

Every blog post about WhatsApp API pricing in India quotes the same two numbers and stops there.
The numbers are right. They are also the smallest part of the bill. What actually decides your
monthly cost is which message categories you send, whether replies land inside a free window,
and how many of your conversations an AI agent closes without a human.

Here is the full picture, taken from Meta's own pricing documentation and rate card, opened on
12 December 2026. Meta's rates change on a published calendar, so check the rate card before you
budget anything.

## The rates, from Meta's rate card

Meta's INR rate card, effective 1 October 2026, charges per delivered message to Indian
recipients:

| Message category | Rate per delivered message |
|---|---|
| Marketing | ₹0.8631 |
| Utility | ₹0.1150 |
| Authentication | ₹0.1150 |
| Service | ₹0.1150 |
| Authentication (international) | ₹2.4971 |

Three things in that table surprise people:

1. **Service messages are no longer free.** Meta stopped charging for them in November 2024 and
   started again on 1 October 2026. Each business phone number gets 1,000 free service messages
   per month; the 1,001st delivered service message is charged. Unused free messages do not roll
   over.
2. **Marketing is 7.5 times the cost of utility.** A promotional blast is not the same line item
   as an order update. Budget them separately.
3. **Authentication to international numbers costs over 21 times the domestic rate.** If you send
   OTPs to users abroad, that is its own budget line.

Meta charges only for delivered messages, and never charges for messages a user sends to you.
Since 1 July 2025 billing is per message, not per conversation.

## GST: the number most posts skip

Meta's rate card is exclusive of GST. In India, GST on these charges applies at 18 percent. So
the effective cost per delivered message is:

| Message category | Rate card | With 18% GST |
|---|---|---|
| Marketing | ₹0.8631 | ₹1.0185 |
| Utility | ₹0.1150 | ₹0.1357 |
| Service (after free tier) | ₹0.1150 | ₹0.1357 |
| Authentication | ₹0.1150 | ₹0.1357 |

A marketing message costs about ₹1.02 delivered. A utility or service message costs about ₹0.14.
Those two rounded numbers are the ones to hold in your head when you read a vendor's pricing page,
because vendors quote the rate card and the GST shows up on the invoice.

## The free windows, and why they decide your support bill

Two mechanisms in Meta's pricing decide whether a support conversation costs anything at all.

**The customer service window.** When a user messages you on WhatsApp, a 24-hour timer starts.
While it is open, you can send non-template messages. When a user messages you again before it
expires, the timer resets. Support conversations live inside this window: the customer asks, you
answer, the timer resets with every reply.

**The free entry point window.** If a user messages you from an ad that clicks to WhatsApp, and
you respond within the customer service window, your response opens a free entry point window
that can stay open up to 7 days. While it is open, Meta does not charge for marketing, utility,
authentication or service messages to that user.

The consequence for a support budget: a customer who messages you first, and stays in
conversation, generates replies that fall in the customer service window. What you pay depends on
the message category you send. A support agent answering with service-category messages pays the
utility-level rate after the free tier, not the marketing rate.

## What a support conversation actually costs

Consider a typical support exchange, for example: a customer asks where their order is, the
business replies twice, the customer says thanks. That is three delivered business messages.

- If the replies are service-category messages and the number has used its 1,000 free service
  messages for the month: 3 × ₹0.1357 with GST, about ₹0.41.
- If the number is still inside its free tier: ₹0.
- If the conversation started from a click-to-WhatsApp ad and the free entry point window is
  open: ₹0.

Compare that with the same conversation handled by phone. The WhatsApp line item is paise. The
agent minutes are not. This is the actual argument for moving support to WhatsApp in India, and
it is the one the per-message blog posts never do the math on.

## Where an AI agent changes the math

The per-message rates are fixed by Meta. What varies is how many messages a conversation needs
and how many conversations need a human.

An AI support agent on WhatsApp changes both. It answers the where-is-my-order question in one
reply instead of a back-and-forth. It handles the conversation at 2am without a shift. It hands
the genuinely hard cases to your team with the context already attached.

Kai, our customer-support AI, covers email, website chat and phone. It does not connect to
WhatsApp today. If your support volume lives on WhatsApp, Meta's own Business AI inside the
WhatsApp Business app is the first thing to switch on there. Where Kai changes the math is
everything around the WhatsApp conversation: the order questions that arrive by email (for a
store, that is most of them; see [Kai for Shopify stores](/integrations/shopify/)), the
chat widget on your site, and the phone calls after hours. The Meta charges stay the same;
the number of conversations your team touches drops with it. If you want to see what that
looks like on your own volume, Kai has a 14-day free trial with no payment details, the plan
pricing is on our [pricing page](/pricing/), and [Kai for small business in
India](/small-business/) explains where WhatsApp fits in a small team's support setup.

## Check the source before you budget

Meta's rates change on a published calendar. The next scheduled update is 1 January 2027, and
Meta has said the INR rates for India will not change on that date. Rates after that depend on
the following calendar entry. The authoritative source is Meta's own pricing documentation at
developers.facebook.com, and the interactive rate card on business.whatsapp.com. Vendors,
including us, quote from it; when a vendor's number disagrees with the rate card, the rate card
wins.
