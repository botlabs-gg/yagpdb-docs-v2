+++
title = "Join & Leave Messages"
weight = 510
description = "Welcome new users, announce when users leave, and more."
+++

Notifications such as a welcoming direct message, a message in the server when users join or leave, as well as a simple message announcing when a channel's topic has changed.

![Overview of general feeds](./general_overview.png)

### Join Message

**Channel:** Choose what channel you want the bot to announce the message in.

**Message:** Write the message that you want the bot to say when someone joins.

### Leave Message

**Channel:** Choose what channel you want the bot to announce the message in.

**Message:** Write the message that you want the bot to say when someone leaves.

### Join Message in Direct Message

Write a message that you want the bot to send to the user via DM whenever someone joins your server.

### Topic Change Message

Choose what channel you want the bot to announce the topic change from a specific channel or the channel that the topic was changed in.

{{< callout context="tip" title="Tip: Custom Command Syntax" icon="outline/rocket" >}}

Custom command templates are supported for usage in all the notification feeds provided.

{{< /callout >}}

### Testing Your Messages

Join and leave messages each have a paper plane button next to the message box, and the DM message has a **Send test to your DMs** button.
Each one runs that exact message with you standing in for the member who joined or left.

Join and leave tests are posted to the channel the message is configured for, and mentions in them ping for real, so test somewhere quiet.
The DM message is sent to you directly.

Since YAGPDB picks one message at random from all the ones you have configured, the test button runs the message it sits next to rather than a random one.

Tests are limited to one every 10 seconds per server.
