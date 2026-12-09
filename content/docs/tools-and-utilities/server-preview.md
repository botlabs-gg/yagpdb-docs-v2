+++
title = "Server Preview"
weight = 740
description = "Give your server a shareable link that unfurls into a rich invite card."
+++

A server preview turns a short YAGPDB link into a card that Discord expands in chat, showing your server's banner, icon, name, member counts, and a **Join Server** button.
Anyone who clicks the link is sent straight to your invite.

This is useful anywhere you would otherwise paste a bare `discord.gg` link: a partner server, a social media bio, a forum signature, or your own announcements.

## Turning It On

Open the **Server Preview** page on the control panel and tick **Enable the server preview**.

You also have to pick an **Invite channel**.
YAGPDB creates one permanent invite in that channel, and both the link and the **Join Server** button lead to it.

{{< callout context="note" title="Note: Required Bot Permission" icon="outline/info-circle" >}}

The bot needs the **Create Invite** permission in the channel you choose, otherwise the settings cannot be saved.

{{< /callout >}}

If your server has a vanity URL, the preview uses that instead, and the invite created here is kept as a fallback in case the vanity URL is lost.

{{< callout context="caution" title="Warning: Do Not Delete the Invite" icon="outline/alert-triangle" >}}

Deleting that invite, or the channel it lives in, turns the preview off.
The link then stops working until you pick a channel again and save.

{{< /callout >}}

## The Preview Link

Your link is shown at the top of the page and looks like this:

```txt
https://yagpdb.xyz/s/123456789012345678
```

The number is your server ID.
Opening the link in a browser redirects to the invite, while Discord and other services that build link previews get the card instead.

### Links Are Versioned

Discord caches link previews per URL, so a message that already contains your link keeps showing the card as it looked when it was posted.

To work around this, the link gains a version marker every time you save:

```txt
https://yagpdb.xyz/s/123456789012345678?v=mf3k9p
```

Always copy the link from the dashboard after making changes, so that what you share reflects your latest settings.
Older versions of the link keep working, they just show the older card.

## What the Card Shows

By default the card carries your server's banner, icon, name, description, live member counts, and the **Join Server** button.

Three switches control what is included:

| Switch                          | Effect when turned off                    |
| ------------------------------- | ----------------------------------------- |
| **Show member counts**          | Hides the online and total member counts. |
| **Show the server description** | Hides your server description.            |
| **Show the server banner**      | Hides the banner image, leaving the icon. |

The banner, icon, and description all come from your Discord server settings, so there is nothing to type in here.
Descriptions are trimmed to 120 characters, matching what Discord itself shows.

Member counts are cached and refresh every few minutes, so they lag slightly behind the real number.

The **Preview** card on the right of the page shows roughly how the result looks in Discord, and updates as you change the settings.

## Customization

{{< callout context="premium" title="Premium: Preview Customization" icon="outline/sparkles" >}}

Everything in this section is a [premium](/docs/welcome/premium) feature.

If a server loses premium, these settings are cleared and the custom link is released for anyone else to claim.
The preview itself keeps working with the default appearance.

{{< /callout >}}

### Custom Link

Replace the server ID in your link with a word of your choosing:

```txt
https://yagpdb.xyz/s/mycoolserver
```

A custom link must be 3 to 32 characters of lowercase letters, numbers, and hyphens, and cannot start or end with a hyphen.
It also cannot be made of numbers alone, contain `yagpdb`, `discord`, `botlabs`, or `nitro`, or be one of a short list of reserved words such as `admin`, `support`, and `staff`.

Custom links are first come, first served across all of YAGPDB, so a name already taken by another server is refused.

The server ID link keeps working alongside the custom one.

### Accent Color

Sets the color of the bar down the side of the card.
Leave it empty for Discord's default blurple.

### Custom Text

Up to 500 characters of your own text, added below the server description.
Discord markdown is supported.

### Custom Buttons

Up to 3 extra link buttons alongside **Join Server**, each with a label of up to 40 characters and an `https://` link.

### Hiding the Footer

Turning on **Hide the "Powered by" line** removes the attribution line at the bottom of the card.

{{< callout context="caution" title="Warning: What Custom Text and Buttons May Contain" icon="outline/alert-triangle" >}}

Custom text and button links are checked when you save, and are rejected if they contain:

- An invite to any Discord server. The **Join Server** button already links to yours.
- A link to another server's preview.
- A link flagged as a scam, or as unsafe by Google Safe Browsing.
- A masked link such as `[text](url)` in the custom text. Paste the link directly instead.

If the checks cannot be run at that moment, saving fails rather than letting the content through.

{{< /callout >}}

Discord caps how much a preview card can hold, so a combination of custom text and buttons that is too long is refused on save, with a note on roughly how much to trim.

## Moderation

A server preview is a public, YAGPDB-branded page, so bot owners can suspend one that is misused.
A suspended preview stops working, and its settings can no longer be changed from the control panel.

Previews are also hidden automatically for servers that have been banned from the bot.
