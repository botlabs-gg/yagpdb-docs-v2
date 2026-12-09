+++
title = "RSS"
description = "Stay updated with RSS"
weight = 550
+++

Receive notifications from your favorite RSS feeds directly in your Discord server.

{{< callout context="note" title="Note: Required Bot Permissions" icon="outline/info-circle" >}}

The bot requires at least the "Read Messages" and "Send Messages" permissions in the channel you want to post the feed in.

{{< /callout >}}

![Showcase of the RSS feed interface.](rss.png)


## Adding an RSS Feed

To add a new feed simply copy the RSS feed URL and paste it into the "Feed URL" field under "New Feed", then select a channel to post it to.
Optionally select a role to mention when a new post is made, or `@everyone`.
Then, click "Add" to add the feed to your server.

Due to the polling nature of RSS, new posts may take up to a minute to appear in your server.
A feed that keeps failing is retried less and less often, starting at every 5 minutes and backing off to every 2 hours.

## Managing RSS Feeds

All your added RSS feeds are listed under "Current RSS Feeds".
From here you can disable, enable or delete existing feeds, as well as edit them to change the channel or the role to mention.

{{< callout context="caution" title="Warning: Maximum Number of Feeds" icon="outline/info-circle" >}}

You cannot have more than 2 active RSS feeds at a time (10 with [Premium](/docs/welcome/premium)).
If you have that many feeds active, you cannot add more until you disable or delete at least one of those.

{{< /callout >}}

## Custom Announcements{#custom-announcements}

{{< callout context="premium" title="Premium: Custom Announcements" icon="outline/sparkles" >}}

Replacing the built-in post announcement with your own is a [premium](/docs/welcome/premium) feature.

{{< /callout >}}

The **Custom Announcement** card replaces the message YAGPDB posts for new entries, for every feed on the server at once.
Turn it on with the switch in the card header, write your message, and click **Save**.

The message is a [custom command template](/docs/custom-commands/) of up to 5,000 characters.
It runs once per message the feed posts, covering up to **5** new posts at a time, and whatever text it outputs is posted as a plain message.
If it outputs nothing, nothing is posted.

The box starts out holding the default announcement, which rebuilds the standard feed message with a [component builder](/docs/reference/components-v2).
That makes it a useful starting point rather than a blank page.

### Template Data

On top of the usual template functions, these are available:

- `{{ .Feeds }}` - The new posts, oldest first. See the fields listed below.
- `{{ .FeedName }}` - The feed's name, or its domain when the feed does not give one.
- `{{ .FeedLink }}` - The feed's website. Can be empty.
- `{{ .FeedURL }}` - The feed URL you added on the dashboard.
- `{{ .Mentions }}` - The feed's mention settings rendered as mentions, empty when it has none.
- `{{ .IsTest }}` - `true` when the message was produced by **Send test**, `false` for a real post.

Each entry in `.Feeds` carries the following, any of which may be empty:

- `.Title` - The post's title, or `Untitled` when the feed gives none.
- `.Link` - A link to the post.
- `.Description` - A short summary, trimmed to 200 characters.
- `.Author` - The post's author.
- `.Image` - A link to the post's image.
- `.Categories` - A list of the categories the post is filed under.
- `.Published` - The time the post was published, as a time value.

{{< callout context="caution" title="Warning: Mentions Are Not Added for You" icon="outline/alert-triangle" >}}

A custom announcement only mentions what it actually outputs, so each feed's **Mention Roles** and **Mention Everyone** settings no longer add a mention on their own.
Output `{{ .Mentions }}` somewhere in your message to keep honoring them.

{{< /callout >}}

### Testing Your Announcement

Pick a feed under **Test with feed** and click **Send test** to run the message currently in the box against that feed's latest posts.
You do not have to save first, so you can try a draft before committing to it.
The result is posted to that feed's channel, and mentions in it ping exactly as a real announcement would, so test somewhere quiet.

Tests are limited to one every 10 seconds per server.
If the template fails to run, the error is posted to the same channel instead of the message.
