+++
title = "Reddit"
weight = 520
description = "Stalk Reddit without actually using Reddit."
+++

Get notifications from your favorite subreddits directly in your Discord server.

<!--more-->

## Reddit Feed

![Small showcase of the Reddit feeds interface.](./reddit.png)

To get notifications from a subreddit, simply enter the name of the subreddit in the subreddit field without the `r/` in front (for example, to add a feed for the `r/jonas747`, you would put "jonas747" as the subreddit name).
Then, specify which channel you would like the bot to post the feed in.

Setting a feed's channel to None turns it off.

### Fast and Slow Feeds

Feeds live under one of two tabs, and a feed belongs to the tab it was created in.

**Fast / Simple** posts new submissions about a minute after they appear, with no score filtering.
Up to 300 posts an hour.

**Slow / Advanced** waits 15 minutes before posting, which lets it skip posts that did not reach a
minimum score in that time.
This is the better choice for busy subreddits.
Up to 200 posts an hour.

### NSFW Filtering

Each feed decides what to do with posts marked NSFW on Reddit:

- **None** posts everything.
- **Ignore NSFW Posts** skips them.
- **Only post NSFW Posts** skips everything else.

{{< callout context="caution" title="Warning: Age-Restricted Channels" icon="outline/alert-triangle" >}}

If an NSFW post would go to a channel that is not marked age-restricted, the bot posts only a link to
Reddit and leaves out the content, including the title.
Mark the channel age-restricted to have those posts show in full.

{{< /callout >}}

### Minimum Score

Slow feeds only.
The score a post has to reach in the 15 minutes before the feed posts it.
Posts below it are skipped.

### How Posts Look

By default a feed posts a card with the post's images and buttons.
Turn on **Plain text** to get a short text message with a link instead.

**Use spoiler tags** is on by default and hides posts that are marked as spoilers on Reddit.

## Filters

{{< callout context="note" title="Note: Premium Only" icon="outline/info-circle" >}}

Filtering feeds by flair, word or phrase is a [Premium](/docs/welcome/premium) feature.

{{< /callout >}}

Four lists narrow down what a feed posts:

| Filter                                     | Effect                                                   |
| ------------------------------------------ | -------------------------------------------------------- |
| Only these flairs                          | Only post submissions carrying one of these flairs.      |
| Skip these flairs                          | Never post submissions carrying one of these flairs.     |
| Only titles with these words or phrases    | Only post submissions whose title contains one of them.  |
| Skip titles with these words or phrases    | Never post submissions whose title contains one of them. |

Type a word or phrase and press Enter or comma to add it.

Matching ignores case and only matches whole words, so `art` does not match `party`.
Leaving a list empty means it does not narrow anything down.

The limits are 10 flairs per feed, counting both flair lists together, and 20 words or phrases in each
of the two title lists.
Every entry can be at most 64 characters.

## Limits

You can have 20 Reddit feeds (1000 with [Premium](/docs/welcome/premium)).
