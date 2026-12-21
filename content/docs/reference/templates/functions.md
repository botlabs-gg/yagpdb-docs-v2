+++
title = "Functions"
weight = 1012
description = "A list of all available functions in YAGPDB's custom command templates."
+++

Functions are used to take action within template scripts.
Some functions accept arguments, and some functions return values you can send in your response or use as arguments for other functions.

---

## Channel

These functions relate to channels and threads.

{{< callout context="tip" title="Tip: Current Channel or Thread" icon="outline/rocket" >}}

Unless specified otherwise, these functions accept an ID, name, or `nil` for their thread or channel argument.

{{< /callout >}}

#### addThreadMember

```yag
{{ addThreadMember <thread> <member> }}
```

Adds a member to an existing thread.
Does nothing if either argument is invalid.

#### closeThread

```yag
{{ closeThread <thread> <lock> }}
```

Closes (archives) the given thread, optionally locking it at the same time.

- `lock`: whether to also lock the thread, so that only moderators can reopen it.
  Default `false`.

Passing `true` closes **and** locks in a single call;

#### createForumPost

```yag
{{ $post := createForumPost <channel> <name> <content> [values] }}
```

Creates a new forum post.
Returns a channel object on success.

- `channel`: the forum channel to post to.
- `name`: The post title.
  May not be empty.
  Must be a string.
- `content`: the initial message's content; may be a string, an embed, or a complex message.
  May not be empty.
- `values` (optional): Additional options for the post.
  May include:
  - `"slowmode"`: The thread's slowmode in seconds.
  - `"tags"`: One or more forum tag name or ID.
    Duplicate and invalid tags are ignored.

#### createThread

```yag
{{ $thread := createThread <channel> <messageID> <name> [private] [auto_archive_duration] [invitable] }}
```

Creates a new thread in the specified channel.
Returns a channel object on success.

- `channel`: the parent channel to create the thread in.
- `message`: either `nil` to create a channel thread, or a message ID to create a message thread.
- `private`: whether the thread is private.
  Default `false`.
- `auto_archive_duration`: how long the thread will show in the channel list after inactivity.
  Valid values are 60, 1440, 4320, and 10080 minutes.
  Defaults to 10080 (7 days).
- `invitable`: whether non-moderators can add other members to the thread. (true/false)

Note: There is no functional difference between a channel thread and a message thread.

Because the optional arguments are positional, you must provide the preceding ones if you wish to override a later option.
Consider the following example to create a public thread in the current channel with no message reference that is archived after an hour and allows non-moderators to add others:

```yag
{{ createThread nil nil "new thread" false 60 true }}
```

#### deleteForumPost

```yag
{{ deleteForumPost <post> }}
```

Deletes the given forum post.

This function is functionally the same to [deleteThread](#deletethread).
Use whichever function is semantically more meaningful in the context of your custom command.

#### deleteThread

```yag
{{ deleteThread <thread> }}
```

Deletes the given thread.

This function is functionally the same to [deleteForumPost](#deleteforumpost).
Use whichever function is semantically more meaningful in the context of your custom command.

#### editChannelName

```yag
{{ editChannelName <channel> <newName> }}
```

Edits the name of the given channel.

- `newName`: the new name for the channel.
  Must be a string.

This function is, together with [editChannelTopic](#editchanneltopic), limited to 10 calls per custom command execution.
In addition to this, Discord limits the number of channel modifications to 2 per 10 minutes.

#### editChannelTopic

```yag
{{ editChannelTopic <channel> <newTopic> }}
```

Edits the topic of the given channel.

- `newTopic`: the channel's new topic.
  Must be a string.
  Discord markdown is supported.

This function is, together with [editChannelName](#editchannelname), limited to 10 calls per custom command execution.
In addition to this, Discord limits the number of channel modifications to 2 per 10 minutes.

#### editThread

```yag
{{ editThread <thread> <opts> }}
```

Edits the specified thread.

- `opts`: a sdict containing the thread parameters to edit, supporting the following keys (all optional):
  - `slowmode`: the thread's slowmode in seconds.
  - `tags`: one or more forum tag name or ID.
    Duplicate and invalid tags are ignored.
  - `auto_archive_duration`: how long the thread will show in the channel list after inactivity.
  - `invitable`: whether non-moderators can add other members to the thread.
    Defaults to false.

#### getChannelOrThread

```yag
{{ $channel := getChannelOrThread <channel> }}
```

Returns the full channel or thread object for the given channel.

#### getChannelPins

```yag
{{ $pins := getChannelPins <channel> }}
```

Returns a slice of message objects pinned to the given channel or thread.

Rate-limited to 2 (premium: 4) calls per custom command execution.

#### getChannel

```yag
{{ $channel := getChannel <channel> }}
```

Returns the full channel object for the given channel.
Will not work for threads.

#### getPinCount

```yag
{{ $numPins := getPinCount <channel> }}
```

Returns the number of pinned messages in given channel.

#### getThread

```yag
{{ $thread := getThread <thread> }}
```

Returns the full thread object for the given thread.
Will not work for channels.

#### lockThread

```yag
{{ lockThread <thread> }}
```

Locks the given thread.
Shorthand for `closeThread <thread> true`.

#### openThread

```yag
{{ openThread <thread> }}
```

Reopens the given thread.

#### pinForumPost

```yag
{{ pinForumPost <post> }}
```

Pins the given forum post, which may be specified by its ID or name.

#### removeThreadMember

```yag
{{ removeThreadMember <thread> <member> }}
```

Removes the given member from the given thread.

#### setVoiceStatus

```yag
{{ setVoiceStatus <channel> <status> }}
```

Sets the status line shown on a voice channel, the short bit of text Discord displays next to the channel name.

- `channel`: the voice channel to set the status on.
  Passing a text channel or a thread is an error.
- `status`: the status text, at most 500 characters.
  Pass an empty string to clear it.

This function counts towards the same 10 calls per custom command execution limit as [editChannelName](#editchannelname) and [editChannelTopic](#editchanneltopic), and is additionally limited to one call per voice channel per execution.

#### unpinForumPost

```yag
{{ unpinForumPost <post> }}
```

Unpins the given forum post, which may be specified by its ID or name.

---

## Database

These functions help you interact with the [custom command database](/learn/intermediate/database).

#### dbBottomEntries

```yag
{{ $entries := dbBottomEntries <pattern> <amount> <nSkip> }}
```

Returns up to `amount` entries from the database, sorted in ascending order by the numeric value, then by entry ID.

- `amount`: the maximum number of entries to return, capped at 100.
- `pattern`: the PostgreSQL pattern to match entries against.
- `nSkip`: the number of entries to skip before returning results.

#### dbCount

```yag
{{ $count := dbCount <userID|pattern|query> }}
```

Returns the count of all matching database entries that are not expired.

The argument must be one of the following:

- `userID`: count entries for the given user ID.
- `pattern`: count only entries with keys matching the given pattern.
- `query`: an sdict with the following (all optional) keys:
  - `userID`: only count entries with a matching UserID field.
    Defaults to all UserIDs.
  - `pattern`: only counts entries with keys matching the given pattern.
    Defaults to all keys.

#### dbDelByID

```yag
{{ dbDelByID <userID> <ID> }}
```

Deletes a database entry under the given `userID` by its `ID`.

#### dbDelMultiple

```yag
{{ $numDeleted := dbDelMultiple <query> <amount> <nSkip> }}
```

Deletes up to `amount` entries from the database matching the given criteria.
Returns the number of deleted entries.

- `query`: an sdict with the following (all optional) keys:
  - `userID`: only delete entries with a matching UserID field.
    Defaults to all UserIDs.
  - `pattern`: only delete entries with keys matching the given pattern.
    Defaults to all keys.
  - `reverse`: whether to delete entries with the lowest value first.
    Default is `false` (highest value first).
- `amount`: the maximum number of entries to delete, capped at 100.
- `nSkip`: the number of entries to skip before deleting.

#### dbDel

```yag
{{ dbDel <userID> <key> }}
```

Deletes the specified entry from the database.

#### dbGetPatternReverse

```yag
{{ $entries := dbGetPatternReverse <userID> <pattern> <amount> <nSkip> }}
```

Retrieves up to `amount` entries from the database in descending order as a slice.

- `userID`: the user ID to retrieve entries for.
- `pattern`: the PostgreSQL pattern to match entries against.
- `amount`: the maximum number of entries to return, capped at 100.
- `nSkip`: the number of entries to skip before returning results.

See [dbGetPattern](#dbgetpattern) for a function that retrieves entries in ascending order.

#### dbGetPattern

```yag
{{ $entries := dbGetPattern <userID> <pattern> <amount> <nSkip> }}
```

Returns up to `amount` entries from the database in ascending order as a slice.

- `userID`: the user ID to retrieve entries for.
- `pattern`: the PostgreSQL pattern to match entries against.
- `amount`: the maximum number of entries to return, capped at 100.
- `nSkip`: the number of entries to skip before returning results.

See [dbGetPatternReverse](#dbgetpatternreverse) for a function that retrieves entries in descending order.

#### dbGet

```yag
{{ $entry := dbGet <userID> <key> }}
```

Returns the specified database entry.

#### dbIncr

```yag
{{ $newValue := dbIncr <userID> <key> <incrBy> }}
```

Increments the value of the specified database entry by `incrBy`.
Returns the new value as a floating-point number.

- `incrBy`: the amount to increment the value by.
  Must be a valid number.

#### dbRank

```yag
{{ $rank := dbRank <query> <userID> <key> }}
```

Returns the rank of the specified entry in the set of entries as defined by `query`.

- `query`: an sdict with the following (all optional) keys:
  - `userID`: only include entries with the given user ID.
  - `pattern`: only include entries with keys matching the given pattern.
  - `reverse`: if `true`, entries with lower values have higher ranks.
    Default is `false`.

#### dbSetExpire

```yag
{{ dbSetExpire <userID> <key> <value> <ttl> }}
```

Same as [dbSet](#dbset) but with an additional expiration `ttl` in seconds.

#### dbSet

```yag
{{ dbSet <userID> <key> <value> }}
```

Sets the value for the specified `key` and `userID` to `value`.

- `value`: an arbitrary value to set.

#### dbTopEntries

```yag
{{ $entries := dbTopEntries <pattern> <amount> <nSkip> }}
```

Returns up to `amount` entries from the database, sorted in descending order by the numeric value, then by entry ID.

- `pattern`: the PostgreSQL pattern to match entries against.
- `amount`: the maximum number of entries to return, capped at 100.
- `nSkip`: the number of entries to skip before returning results.

{{< callout context="caution" title="Caution: Storing Numerical Values" icon="outline/alert-triangle" >}}

Numerical values are stored as floating-point numbers in the database; large numbers such as user IDs will lose precision.
To avoid this, convert them to a string before writing to the database.

Because numerical `dict` keys are retrieved as an `int64`, you have to first convert to `int64` when retrieving such values.
So, to retrieve the value associated with the numerical key `N`: `{{ $dict.Get (toInt64 N)}}`.

{{< /callout >}}

---

## Encoding and Decoding

#### decodeBase64

```yag
{{ $decoded := decodeBase64 <string> }}
```

Undoes the transformation performed by [`encodeBase64`](#encodebase64), converting the base64-encoded `string` back to its original form.

#### encodeBase64

```yag
{{ $encoded := encodeBase64 <string> }}
```

Encodes the input `string` to base64.

#### hash

```yag
{{ $hash := hash <string> }}
```

Generates the SHA256 hash of the input string.

#### json

```yag
{{ $json := json <value> [indent] }}
```

Encodes `value` as JSON.
If the `indent` flag is `true`, the output is pretty-printed with appropriate indentation.

#### jsonToSdict

```yag
{{ $sdict := jsonToSdict <json> }}
```

Parses the JSON-encoded data into a string-dictionary, returning an error if the input was invalid JSON.

#### urlescape

```yag
{{ $result := urlescape <string> }}
```

Escapes the input `string` such that it can be safely placed inside a URL path segment, replacing special characters (including `/`) with `%XX` sequences as needed.

#### urlunescape

```yag
{{ $result := urlunescape <string> }}
```

Undos the transformation performed by [`urlescape`](#urlescape), converting encoded substrings of the form `%AB` to the byte `0xAB`.

#### urlquery

```yag
{{ $result := urlquery <string> }}
```

Returns the escaped value of the textual representation of the arguments in a form suitable for embedding in a URL query.

---

## Executing Custom Commands

These functions enable you to execute a custom command within an already running custom command.

#### cancelScheduledUniqueCC

```yag
{{ cancelScheduledUniqueCC <ccID> <key> }}
```

Cancels a previously scheduled custom command execution using [scheduleUniqueCC](#scheduleuniquecc).

#### execCC

```yag
{{ execCC <ccID> <channel> <delay> <data> }}
```

Executes another custom command specified by `ccID`.

- `ccID`: the ID of the custom command to execute.
- `channel`: the channel to execute the custom command in.
  May be `nil`, a channel ID, or a channel name.
- `delay`: the delay in seconds before executing the custom command.
- `data`: some arbitrary data to pass to the executed custom command.

Calling `execCC` with 0 delay sets `.StackDepth` to the current recursion depth and limits it to 2.
`execCC` is rate-limited strictly to a maximum of 10 delayed custom commands executed per channel per minute.
Executions beyond this number will be dropped.

##### Example

The following example showcases a custom command executing itself.

```yag
{{ if .ExecData }}
  {{ sendMessage nil (print "Executing custom command... Got data: " .ExecData) }}
  {{ return }}
{{ end }}

{{ sendMessage nil "Starting up..." }}
{{ execCC .CCID nil 5 "Hello, world!" }}
```

#### scheduleUniqueCC

```yag
{{ scheduleUniqueCC <ccID> <channel> <delay> <key> <data> }}
```

Schedules a custom command execution to occur in the future, identified by `key`.

- `ccID`: the ID of the custom command to execute.
- `channel`: the channel to execute the custom command in.
  May be `nil`, a channel ID, or a channel name.
- `delay`: the delay in seconds before executing the custom command.
- `key`: a unique key to identify the scheduled custom command.
- `data`: some arbitrary data to pass to the executed custom command.

To cancel such a scheduled custom command before it runs, use [cancelScheduledUniqueCC](#cancelscheduleduniquecc).

---

## Interactions

Use of interactions within YAGPDB is an advanced topic; the documentation should be used only as reference.
To learn about using interactions, [see here](/docs/reference/custom-interactions).

### Interaction Responses

- Only one interaction response may be sent to each interaction.
- If you do not send an interaction response, members will see "This application did not respond" on Discord.
- You may only send an interaction response to the interaction which triggered the command.
- Text output directly to the response is automatically sent as an interaction response if the interaction hasn't
  already been responded to.
- A CC executed with `execCC` by the triggered CC will be able to send initial responses to the triggering interaction.
- A response is not the same thing as a followup.

#### sendModal

```yag
{{ sendModal <modal> }}
```

Sends a modal to the member who triggered the interaction.

- `modal`: an sdict with the following keys:
  - `title`: the title of the modal.
  - `custom_id`: a unique identifier for the modal.
  - `fields`: a slice of sdicts with the following keys:
    - `label`: the label for the field.
    - `placeholder`: the placeholder text for the field.
    - `value`: the default value for the field.
    - `required`: whether the field is required.
    - `style`: the optional style of the field, either 1 for short or 2 for long. Defaults to 1 (short).
    - `min_length`: the minimum length of the field.
    - `max_length`: the maximum length of the field.

Alternatively, you can create a modal object using the [`cmodal`](#cmodal) function.

##### Example

```yag
{{ $modal := sdict
  "title" "My Custom Modal"
  "custom_id" "modals-my_first_modal"
  "fields" (cslice
    (sdict "label" "Name" "placeholder" "Duck" "required" true)
    (sdict "label" "Do you like ducks?" "value" "Heck no")
    (sdict "label" "Duck hate essay" "min_length" 100 "style" 2)) }}
{{ sendModal $modal }}
```

#### updateMessage

```yag
{{ updateMessage <newMessage> }}
```

Edits the message on which the button, select menu, or modal was triggered on.

- `newMessage`: the new message content.
  May be a string, an embed, or a [complex message edit](#complexmessageedit).

##### Example

The following example must be triggered by a component or modal submission.

```yag
{{ $button := cbutton "label" "I won!" "custom_id" "i_won" }}
{{ $content := printf "Press this button when you win! The last person who won was %s! They wanted to say they are a %s %s." .User.Mention adjective noun }}

{{ $message := complexMessageEdit "content" $content "buttons" $button }}
{{ updateMessage $message }}
```

#### updateMessageNoEscape

```yag
{{ updateMessageNoEscape <newMessage> }}
```

Same as [updateMessage](#updatemessage), plus it does not escape mentions.

### Interaction Followups

- Interaction followups may be sent up to 15 minutes after an interaction.
- To send a followup, you must have the interaction token of the interaction you are following up.
- You can send as many followups as you'd like.
- Text output directly to the response is automatically sent as an interaction followup if the interaction has
  already been responded to.
- A followup is not the same thing as a response.

#### editResponse

```yag
{{ editResponse <interactionToken> <messageID> <newContent> }}
```

Edits a response to an interaction.

- `interactionToken`: the token of the interaction to edit. `nil` for the triggering interaction.
- `messageID`: the ID of a follow-up message. `nil` for the original interaction response.
- `newContent`: the new content for the message.

##### Example

The following example must be triggered by a component trigger or modal submission.

```yag
{{ $token := .Interaction.Token }}

{{ sendResponse nil "Here's the first message!" }}
{{ $id := sendResponseRetID $token (complexMessage "content" "Here's a sneaky one!" "ephemeral" true) }}

{{ sleep 2 }}

{{ editResponse $token $id (print "I've edited this message to say " noun) }}
{{ $editedResponse := getResponse $token $id }}
{{ editResponse $token nil $editedResponse.Content }}
```

#### editResponseNoEscape

```yag
{{ editResponseNoEscape <interactionToken> <messageID> <newContent> }}
```

Same as [editResponse](#editresponse), plus it does not escape mentions.

#### Interaction Response/Followup Hybrids

Hybrid functions will send an interaction response if the interaction has not already been responded to, otherwise they will send the equivalent followup function.
See [editResponse](#editresponse) for an example using `sendResponse*` functions.

#### sendResponse

```yag
{{ sendResponse <interactionToken> <message> }}
```

Sends a message in response to an interaction.
Supports the `ephemeral` flag in `complexMessage`.

#### sendResponseNoEscape

```yag
{{ sendResponseNoEscape <interactionToken> <message> }}
```

Same as [sendResponse](#sendresponse), plus it does not escape mentions.

#### sendResponseNoEscapeRetID

```yag
{{ sendResponseNoEscapeRetID <interactionToken> <message> }}
```

Same as [sendResponseNoEscape](#sendresponsenoescape), but also returns the message ID.

#### sendResponseRetID

```yag
{{ sendResponseRetID <interactionToken> <message> }}
```

Same as [sendResponse](#sendresponse), but also returns the message ID.

### Interaction Miscellaneous

#### cbutton

```yag
{{ $button := cbutton "list of button values" }}
```

Creates a [button object](https://docs.discord.com/developers/components/reference#button) for use in interactions.

A link style button _must_ have a URL and may not have a Custom ID.
All other styles _must_ have a Custom ID and cannot have a URL.
All buttons must have either a label or an emoji.

##### Example

```yag
{{ $button := cbutton "label" "Button" "custom_id" "buttons-duck" }}
{{ $message := complexMessage "buttons" $button }}
{{ sendMessage nil $message }}
```

#### cmenu

```yag
{{ $menu := cmenu "list of select menu values" }}
```

Creates a [select menu object](https://docs.discord.com/developers/components/reference#string-select) for use in interactions.

The type should be provided as a string: `"text"`, `"user"`, `"role"`, `"mentionable"`, or `"channel"`.
Text type menus _must_ have `options`, while all other types cannot.

##### Example

```yag
{{ $menu := cmenu
  "type" "text"
  "placeholder" "Choose a terrible thing"
  "custom_id" "menus-duck"
  "options" (cslice
    (sdict "label" "Two Ducks" "value" "opt-1" "default" true)
    (sdict "label" "A Duck" "value" "duck-option" "emoji" (sdict "name" "🦆"))
    (sdict "label" "Half a Duck" "value" "third-option" "description" "Don't let the smaller amount fool you."))
  "max_values" 3 }}

{{ sendMessage nil (complexMessage "menus" $menu) }}
```

#### cmodal

```yag
{{ $modal := cmodal "list of modal values" }}
```

Creates a [modal object][modals] for use in interactions.
See [`sendModal`](#sendmodal) for more detail.

[modals]: https://docs.discord.com/developers/interactions/receiving-and-responding#interaction-response-object-modal

#### coverflowMenu

```yag
{{ $overflowMenu := coverflowMenu "list of overflow menu values" }}
```

Creates an overflow menu, a compact button that opens a list of actions.
It can be used anywhere a button can, and as a section's accessory.

`values` may be an sdict or a list of key-value pairs with either of the following keys, but not both:

- `items`: A slice of items, for a menu with a single unlabelled group.
- `groups`: A slice of sdicts, for a menu whose items are split into labelled groups, each with the following keys:
  - `label`: An optional heading for the group. Max 80 characters.
  - `items`: The group's items, at least one.

A menu holds between 1 and 8 groups, and at most 8 items in total across all of them.
Each item is an sdict with the following keys:

- `label`: The item's text. Required, between 1 and 80 characters.
- `description`: An optional line below the label. Max 100 characters.
- `custom_id`: A unique identifier, required unless the item is a link.
- `style`: The item's style, one of `default` (also `primary` or `secondary`), `danger` (also `destructive` or `red`),
  or `link` (also `url`). Defaults to `default`.
- `link`: The URL to open. Required for link items, and not allowed on any other style.
- `emoji`: An optional emoji shown beside the label.
- `disabled`: An optional bool.

Clicking an item triggers the custom command the same way a button does, with
[`.IsMenuAction`](/docs/reference/custom-interactions) set instead of `.IsButton`.

##### Example

```yag
{{ $menu := coverflowMenu "groups" (cslice
  (sdict "label" "Manage" "items" (cslice
    (sdict "label" "Edit" "custom_id" "edit")
    (sdict "label" "Delete" "custom_id" "delete" "style" "danger")))
  (sdict "items" (cslice
    (sdict "label" "Docs" "style" "link" "link" "https://docs.yagpdb.xyz")))) }}

{{ sendMessage nil (complexMessage "components" (componentBuilder "interactive_components" $menu)) }}
```

#### deleteInteractionResponse

```yag
{{ deleteInteractionResponse <interactionToken> <messageID> [delay] }}
```

Deletes the specified response or follow-up message.

- `interactionToken`: a valid interaction token or `nil` for the triggering interaction.
- `messageID`: valid message ID of a follow-up, or `nil` for the original interaction response.
- `delay`: an optional delay in seconds, max 10 seconds.
  Default: 10 seconds.

If you require a delay of more than 10 seconds, consider using `execCC` for deletion of an ephemeral response, or `deleteMessage` to delete a regular interaction response.

#### ephemeralResponse

```yag
{{ ephemeralResponse }}
```

Tells the bot to send the response text as an ephemeral message.
Only works when triggered by an interaction.
Works on responses and follow-ups.

##### Example

```yag
{{ ephemeralResponse }}

This text is invisible to others!
```

#### getResponse

```yag
{{ $response := getResponse <interactionToken> <messageID> }}
```

Returns the response or follow-up with the specified message ID belonging to the given interaction as a [message object](/docs/reference/templates/syntax-and-data#message).
Is also valid for ephemeral messages.

---

## Components V2

Components V2 provides a new way to create interactive and visually appealing message layouts in Discord applications, making it easier to control message formatting and user interaction while maintaining line length under 120 characters.

### componentBuilder

A `componentBuilder` simplifies building Discord's ComponentsV2 in custom commands.

```yag
{{ $component := componentBuilder (sdict [text] [section] [gallery] [file] [separator] [container] [collapsible] [buttons] [menus] [interactive_components] [allowed_mentions] [reply] [silent] [ephemeral]) }}
```

Returns a complex message object with the given components.

All keys are optional, but the Discord API will reject completey empty messages, so some content is required.

- `text`: A string or a slice of strings.
- `section`: A layout block that shows text with exactly one accessory: a button, a thumbnail or an overflow menu, with the following keys:
  - `text`: A string or a slice of strings.
  - `button`: A [button object](#cbutton).
  - `overflow_menu`: An [overflow menu object](#coverflowmenu).
  - `thumbnail`: An sdict with the following keys:
    - `media`: A string.
    - `description`: A string.
    - `spoiler`: A bool.
    - `size`: Optional size of the thumbnail, one of `large_responsive` (0), `large` (1), `medium_responsive` (2),
      `medium` (3) or `small` (4). Defaults to `large_responsive`.
- `gallery`: Displays one or more media items with optional descriptions and spoiler flags with the following keys:
  - `media`: A string.
  - `description`: A string.
  - `spoiler`: A bool.
- `file`: Attaches text files to the message and optionally displays them with the following keys:
  - `content`: A string. (max 100 000 chars)
  - `name`: A string. (.txt appended automatically)
- `separator`: Adds spacing between components with the following keys:
  - `true`: large separator
  - `false` or `nil`: small separator
- `container`: Top-level layout.
  Containers offer the ability to visually encapsulate a collection of components,
and have an optional customizable accent color bar.

Contains the following keys:

  - `components`: A [componentBuilder](#componentbuilder) or a slice thereof.
  - `color`: hex accent color (optional).
  - `spoiler`: hides content until revealed (optional).
- `collapsible`: A block of foldable items the reader can expand, with the following key:
  - `items`: A slice of 1 to 10 sdicts, each with the following keys:
    - `label`: The item's header. Required, between 1 and 100 characters.
    - `description`: An optional line below the label. Max 100 characters.
    - `expanded`: An optional bool for whether the item starts open. Defaults to false.
    - `components`: The components inside the item, at least one.
      Only action rows, sections, text, galleries, files and separators are allowed.
- `buttons`: Interactive [buttons](#cbutton) users can click.
  Can be single or multiple.
- `menus`: Interactive [menus](#cmenu)s users can select from.
  Can be single or multiple.
- `interactive_components`: Mix of buttons and menus, auto-distributed.
- `allowed_mentions`: A sdict with the following keys:
  - `users`: A slice of user IDs.
  - `roles`: A slice of role IDs.
  - `everyone`: A bool.
  - `replied_user`: A bool.
- `reply`: A sdict with the following keys:
  - `message_id`: A string.
  - `thread_id`: A string.
- `silent`: A bool.
- `ephemeral`: A bool.

### Component Builder Functions

The `ComponentBuilder` simplifies building Discord's V2 components, allowing complex layouts to be built incrementally.
It provides methods for constructing, manipulating, and exporting components in a format Discord understands, ensuring line length doesn't exceed 120 characters.

#### ComponentBuilder.Add

Adds a single component entry to the builder under the given key.

```yag
{{ $builder.Add <key> <value> }}
```

- `key` – The top-level key for the component (e.g., "text", "section", "buttons").
- `value` – The component data (string, sdict, Button, SelectMenu, etc.).

#### ComponentBuilder.AddSlice

Adds multiple components under one key.

```yag
{{ $builder.AddSlice <key> <values...> }}
```

- `key` – The top-level key for the component (e.g., "text", "section", "buttons").
- `values` – The component data (string, sdict, Button, SelectMenu, etc.).

#### ComponentBuilder.Merge

Combine another builder into the current one.

```yag
{{ $builder.Merge <other> }}
```

- `other` – The other component builder to merge.

#### ComponentBuilder.Get

Returns the component data for the given key.

```yag
{{ $value := <builder>.Get <key> }}
```

- `key` – The top-level key for the component (e.g., "text", "section", "buttons").

Example usage can be found at the [Components v2](/docs/reference/components-v2).

### Modal Components

These functions aid you in creating components for use in modals, which are sent using [`sendModal`](#sendmodal).

#### modalBuilder

```yag
{{ $builder := modalBuilder }}
```

Returns a `modalBuilder`, which simplifies the construction of modal components.

You can optionally pass the following **positional** arguments to initialize the modal with the given values:

```yag
{{ $builder := modalBuilder custom_id title components... }}
```

See also [modalBuilder.Set](#modalbuilderset).

##### modalBuilder.Set

```yag
{{ $builder.Set <key> <value> }}
```

Sets the value of a modal component field.
`key` must be one of the following:
- `title`: the modal's title. Max 45 characters.
- `custom_id`: a unique identifier for the modal.
- `components`: a slice of modal components, created with below functions.

##### modalBuilder.AddComponents

```yag
{{ $builder.AddComponents (values...) }}
```
Adds one or more modal components to the builder.
`values` may be a single component or a slice of components.

In addition to the already existing components, you can also create modal-specific components using the functions outlined below.

{{< callout context="caution" title="Warning" icon="outline/alert-triangle" >}}

All following components must be wrapped in a [label](#clabel) to be used in a modal.

{{< /callout >}}

#### ccheckbox

```yag
{{ $checkbox := ccheckbox (values...) }}
```

Returns a checkbox component for use in modals.

`values` may be an sdict or a list of key-value pairs with the following keys:

- `custom_id`: a unique identifier for the checkbox.
- `default`: optional bool for whether the checkbox is checked by default.

#### ccheckboxGroup

```yag
{{ $checkboxGroup := ccheckboxGroup (values...) }}
```

Returns a checkbox group component for use in modals.

`values` may be an sdict or a list of key-value pairs with the following keys:

- `custom_id`: a unique identifier for the checkbox group.
- `min_values`: optionally the minimum number of checkboxes that must be checked. Min 0, max 10, defaults to 1. If 0, `required` must be false.
- `max_values`: optionally the maximum number of checkboxes that can be checked. Min 1, max the number of options, defaults to number of options.
- `required`: optional bool for whether selecting within the group is required.
- `options`: a slice of sdicts with the following keys:
  - `label`: User-facing label for the checkbox.
  - `value`: the value that will be sent when the checkbox is checked.
  - `description`: the optional description for the checkbox. Max 100 characters.
  - `default`: optional bool for whether the checkbox is checked by default.

#### ccolorPicker

```yag
{{ $colorPicker := ccolorPicker (values...) }}
```

Returns a color picker component for use in modals.

`values` may be an sdict or a list of key-value pairs with the following keys:

- `custom_id`: a unique identifier for the color picker. Required.
- `required`: optional bool for whether a color must be picked.
- `default`: the optional color selected when the modal opens.

On submit the picked color arrives as a number.
It is `nil` when the picker is optional and the user left it empty.

#### cradioGroup

```yag
{{ $radioGroup := cradioGroup (values...) }}
```

Returns a radio group component for use in modals for selecting exactly one option from a defined list.

`values` may be an sdict or a list of key-value pairs with the following keys:

- `custom_id`: a unique identifier for the radio group.
- `required`: optional bool for whether selecting an option is required. Defaults to true.
- `options`: a slice of sdicts with the following keys:
  - `label`: User-facing label for the radio option.
  - `value`: the value that will be sent when the option is selected.
  - `description`: the optional description for the option. Max 100 characters.
  - `default`: optional bool for whether the option is selected by default. Only one option can be selected by default.

#### ctextInput

```yag
{{ $textInput := ctextInput (values...) }}
```

Returns a text input component for use in modals.

`values` may be an sdict or a list of key-value pairs with the following keys:

- `custom_id`: a unique identifier for the text input.
- `style`: the optional style of the text input, either 1 for short or 2 for long. Defaults to 1 (short).
- `min_length`: the optional minimum length of the input. Min 0, max 4000.
- `max_length`: the optional maximum length of the input. Min 1, max 4000.
- `required`: optional bool for whether the text input is required. Defaults to true.
- `value`: the optional default value for the text input. Max 4000 characters.
- `placeholder`: the optional placeholder text for the text input. Max 100 characters.

#### clabel

```yag
{{ $label := clabel (values...) }}
```

Returns a label component for use in modals.

Labels are top-level components that wrap modal components.

`values` may be an sdict or a list of key-value pairs with the following keys:

- `label`: the label text. Max 45 characters.
- `component`: The component within.
- `description`: the optional label description. Max 100 characters.

----

#### ctextDisplay

```yag
{{ $textDisplay := ctextDisplay (values...) }}
```

Creates a text display component.

`values` may be an sdict or a list of key-value pairs with the following keys:
- `content`: the text to display. Markdown supported.

---

## Math

#### abs

```yag
{{ $result := abs x }}
```

Returns the absolute value of the provided number.

#### add

```yag
{{ $sum := add x y [...] }}
```

Returns the sum of the provided numbers.
Detects the first number's type and performs the operation accordingly.

#### bitwiseAnd

```yag
{{ $result := bitwiseAnd x y [...] }}
```

Performs a bitwise AND operation on the provided numbers and returns the result.

#### bitwiseAndNot

```yag
{{ $result := bitwiseAndNot x y }}
```

Performs a bitwise AND NOT operation on the two provided numbers and returns the result.

#### bitwiseNot

```yag
{{ $result := bitwiseNot x }}
```

Performs a bitwise NOT operation on the provided number and returns the result.

#### bitwiseOr

```yag
{{ $result := bitwiseOr x y [...] }}
```

Performs a bitwise OR operation on the provided numbers and returns the result.

#### bitwiseXor

```yag
{{ $result := bitwiseXor x y }}
```

Performs a bitwise XOR operation on the two provided numbers and returns the result.

#### bitwiseLeftShift

```yag
{{ $result := bitwiseLeftShift x y }}
```

Shifts X left by Y bits and returns the result.

#### bitwiseRightShift

```yag
{{ $result := bitwiseRightShift x y }}
```

Shifts X right by Y bits and returns the result.

#### cbrt

```yag
{{ $result := cbrt x }}
```

Returns the cube root of the provided number.

#### div

```yag
{{ $result := div x y [...] }}
```

Performs division on the provided numbers.
Detects the first number's type and performs the operation accordingly.
If you need a floating-point number as a result of integer division, use [fdiv](#fdiv).

#### fdiv

```yag
{{ $result := fdiv x y [...] }}
```

Special case of [div](#div); always returns a floating-point number as result.

#### log

```yag
{{ $result := log x [base] }}
```

Returns the logarithm of X with the given base.
If no base is provided, the natural logarithm is used.

#### mathConst

```yag
{{ $result := mathConst "constant" }}
```

Returns the value of the specified math constant.
See the [math constants list](https://pkg.go.dev/math#pkg-constants).

#### max

```yag
{{ $result := max x y }}
```

Returns the larger of the two provided numbers.

#### min

```yag
{{ $result := min x y }}
```

Returns the smaller of the two provided numbers.

#### mod

```yag
{{ $result := mod x y }}
```

Returns the floating-point remainder of the division of X by Y.

Takes the sign of X, so `mod -5 3` results in `-2`, not `1`.
To ensure a non-negative result, use `mod` twice: `{{ mod (add (mod x y) y) y }}`.

#### mult

```yag
{{ $result := mult x y [...] }}
```

Performs multiplication on the provided numbers.
Detects the first number's type and returns the result accordingly.

#### pow

```yag
{{ $result := pow x y }}
```

Returns X raised to the power of Y as a floating-point number.

#### randInt

```yag
{{ $result := randInt [start] stop }}
```

Returns a random integer in the right-closed interval of `[0, stop)` or `[start, stop)` if two arguments are provided.
That is, the result is always greater than or equal to `start` and strictly less than `stop`.

#### randNorm

```yag
{{ $result := randNorm [mean] [stddev] }}
```

Returns a random floating-point number drawn from a normal (Gaussian) distribution.
Values near `mean` are most likely, and about 68% of results fall within one `stddev` of it.

- `mean` (optional): the center of the distribution.
  Default `0`.
- `stddev` (optional): the standard deviation, i.e. how spread out the results are.
  Default `1`.

#### round

```yag
{{ $result := round x }}
```

Returns the nearest integer to X as float.
Normal rounding rules apply.

#### roundCeil

```yag
{{ $result := roundCeil x }}
```

Returns the smallest integer greater than or equal to X.
Put simply, always round up.

#### roundEven

```yag
{{ $result := roundEven x }}
```

Returns the nearest integer to X, rounding ties (x.5) to the nearest even integer.

#### roundFloor

```yag
{{ $result := roundFloor x }}
```

Returns the largest integer less than or equal to X.
Put simply, always round down.

#### sqrt

```yag
{{ $result := sqrt x }}
```

Returns the square root of X as a floating-point number.

#### sub

```yag
{{ $result := sub x y [...] }}
```

Subtracts the provided numbers from each other.
Detects the first number's type and returns the result accordingly.

### Trigonometry

Angles are measured in radians, and every function here returns a floating-point number.
An argument that is not a number returns `NaN`.

#### sin

```yag
{{ $result := sin x }}
```

Returns the sine of X.

#### cos

```yag
{{ $result := cos x }}
```

Returns the cosine of X.

#### tan

```yag
{{ $result := tan x }}
```

Returns the tangent of X.

#### asin

```yag
{{ $result := asin x }}
```

Returns the arcsine of X, in the range `[-pi/2, pi/2]`.
Returns `NaN` if X is outside `[-1, 1]`.

#### acos

```yag
{{ $result := acos x }}
```

Returns the arccosine of X, in the range `[0, pi]`.
Returns `NaN` if X is outside `[-1, 1]`.

#### atan

```yag
{{ $result := atan x }}
```

Returns the arctangent of X, in the range `[-pi/2, pi/2]`.

#### atan2

```yag
{{ $result := atan2 y x }}
```

Returns the arctangent of `y/x`, using the signs of both arguments to pick the correct quadrant.
The result is in the range `[-pi, pi]`.

### Hyperbolic Functions

As with [trigonometry](#trigonometry), these take and return floating-point numbers, and a non-numeric argument returns `NaN`.

#### sinh

```yag
{{ $result := sinh x }}
```

Returns the hyperbolic sine of X.

#### cosh

```yag
{{ $result := cosh x }}
```

Returns the hyperbolic cosine of X.

#### tanh

```yag
{{ $result := tanh x }}
```

Returns the hyperbolic tangent of X.

#### asinh

```yag
{{ $result := asinh x }}
```

Returns the inverse hyperbolic sine of X.

#### acosh

```yag
{{ $result := acosh x }}
```

Returns the inverse hyperbolic cosine of X.
Returns `NaN` if X is less than `1`.

#### atanh

```yag
{{ $result := atanh x }}
```

Returns the inverse hyperbolic tangent of X.
Returns `NaN` if X is outside `[-1, 1]`.

### Exponents and Logarithms

See also [log](#log), which takes an arbitrary base, and [pow](#pow).

#### exp

```yag
{{ $result := exp x }}
```

Returns `e` raised to the power of X.

#### exp2

```yag
{{ $result := exp2 x }}
```

Returns `2` raised to the power of X.

#### expm1

```yag
{{ $result := expm1 x }}
```

Returns `e` raised to the power of X, minus one.
This keeps its accuracy when X is very close to zero, where `sub (exp x) 1` would lose it.

#### log2

```yag
{{ $result := log2 x }}
```

Returns the base-2 logarithm of X.

#### log10

```yag
{{ $result := log10 x }}
```

Returns the base-10 logarithm of X.

#### log1p

```yag
{{ $result := log1p x }}
```

Returns the natural logarithm of `1 + x`.
This keeps its accuracy when X is very close to zero, where `log (add 1 x)` would lose it.

#### logb

```yag
{{ $result := logb x }}
```

Returns the binary exponent of X as a floating-point number.

#### ilogb

```yag
{{ $result := ilogb x }}
```

Returns the binary exponent of X as a whole number.

#### ldexp

```yag
{{ $result := ldexp frac exp }}
```

Returns `frac` multiplied by `2` raised to the power of `exp`, which reverses [frexp](#frexp).

#### frexp

```yag
{{ $result := frexp x }}
```

Breaks X into a fraction and a power of two.
Returns a [slice](/docs/reference/templates/syntax-and-data#templates-slice) of two values: the fraction, in the range `[0.5, 1)`, and the exponent, so that `x` equals `frac * 2^exp`.

```yag
{{ $parts := frexp 8 }}
{{ index $parts 0 }} {{/* 0.5 */}}
{{ index $parts 1 }} {{/* 4 */}}
```

### Rounding and Decomposition

See also [round](#round), [roundCeil](#roundceil), [roundEven](#roundeven), and [roundFloor](#roundfloor).

#### trunc

```yag
{{ $result := trunc x }}
```

Returns X with its fractional part removed, rounding toward zero.

#### modf

```yag
{{ $result := modf x }}
```

Splits X into its whole and fractional parts.
Returns a [slice](/docs/reference/templates/syntax-and-data#templates-slice) of two values, both carrying the sign of X.

```yag
{{ $parts := modf -3.75 }}
{{ index $parts 0 }} {{/* -3 */}}
{{ index $parts 1 }} {{/* -0.75 */}}
```

#### remainder

```yag
{{ $result := remainder x y }}
```

Returns the IEEE 754 remainder of X divided by Y.
Unlike [mod](#mod), this rounds the quotient to the nearest whole number rather than toward zero, so the result may have either sign.

#### dim

```yag
{{ $result := dim x y }}
```

Returns `x - y` when that is positive, and `0` otherwise.

#### hypot

```yag
{{ $result := hypot x y }}
```

Returns the square root of `x*x + y*y`, computed without overflowing on large inputs.

#### fma

```yag
{{ $result := fma x y z }}
```

Returns `x*y + z`, rounded once at the end rather than after the multiplication.

#### copySign

```yag
{{ $result := copySign x y }}
```

Returns the magnitude of X with the sign of Y.

#### nextAfter

```yag
{{ $result := nextAfter x y }}
```

Returns the next floating-point number representable after X in the direction of Y.

### Special Functions

#### erf

```yag
{{ $result := erf x }}
```

Returns the error function of X.

#### erfc

```yag
{{ $result := erfc x }}
```

Returns the complementary error function of X, which is `1 - erf x` computed without losing accuracy for large X.

#### erfInv

```yag
{{ $result := erfInv x }}
```

Returns the inverse of [erf](#erf).

#### erfcInv

```yag
{{ $result := erfcInv x }}
```

Returns the inverse of [erfc](#erfc).

#### gamma

```yag
{{ $result := gamma x }}
```

Returns the gamma function of X.

#### lgamma

```yag
{{ $result := lgamma x }}
```

Returns a [slice](/docs/reference/templates/syntax-and-data#templates-slice) of two values: the natural logarithm of the absolute value of `gamma x`, and the sign of `gamma x` as `1` or `-1`.
Use this instead of [gamma](#gamma) when the result would otherwise be too large to represent.

#### j0

```yag
{{ $result := j0 x }}
```

Returns the Bessel function of the first kind of order zero.

#### j1

```yag
{{ $result := j1 x }}
```

Returns the Bessel function of the first kind of order one.

#### jn

```yag
{{ $result := jn n x }}
```

Returns the Bessel function of the first kind of order N.
N must be between `-1000` and `1000`, and anything else raises an error.

#### y0

```yag
{{ $result := y0 x }}
```

Returns the Bessel function of the second kind of order zero.

#### y1

```yag
{{ $result := y1 x }}
```

Returns the Bessel function of the second kind of order one.

#### yn

```yag
{{ $result := yn n x }}
```

Returns the Bessel function of the second kind of order N.
N must be between `-1000` and `1000`, and anything else raises an error.

### Number Checks

#### isNaN

```yag
{{ $result := isNaN x }}
```

Reports whether X is `NaN`, the value math functions return when there is no meaningful answer.
Comparing a value to `NaN` with `eq` never matches, not even against another `NaN`, so use this instead.

#### isInf

```yag
{{ $result := isInf x [sign] }}
```

Reports whether X is an infinity.
A positive `sign` checks for positive infinity only and a negative one for negative infinity only.
Omitting it, or passing `0`, matches either.

#### signBit

```yag
{{ $result := signBit x }}
```

Reports whether X is negative, including negative zero.

---

## Member

#### editNickname

```yag
{{ editNickname "newNick" }}
```

Edits the nickname of the member who triggered the command.
The bot must have the `MANAGE_NICKNAMES` permission and be higher in the role hierarchy than the member.
The bot cannot change the nickname of the server owner.

#### getMember

```yag
{{ $member := getMember <mention|userID> }}
```

Returns the [member object](/docs/reference/templates/syntax-and-data#member) for the given mention or user ID.

#### getMemberVoiceState

```yag
{{$state := getMemberVoiceState <member> }}
```

Returns the voice state for the member specified by ID or mention, or `nil` if the member is not in a voice channel.

#### getTargetPermissionsIn

```yag
{{ $perms := getTargetPermissionsIn <memberID> <channelID> }}
```

Returns the permissions of the specified member in the given channel as a [permissions bitfield][perms].

[perms]: https://docs.discord.com/developers/topics/permissions#permissions

##### Example

To calculate the permission in a channel other than the current channel, for which we could just use the [hasPermissions](#haspermissions) or [targetHasPermissions](#targethaspermissions) function, we will have to use bitwise operations:

```yag
{{ $perms := getTargetPermissionsIn .User.ID $someChannel }}
{{ $mask := bitwiseAnd .Permissions.ManageRoles $perms }}
{{ if eq $mask .Permissions.ManageRoles }}
  You have the permissions to manage roles!
{{ else }}
  You do not have the permissions to manage roles!
{{ end }}
```

#### hasPermissions

```yag
{{ $hasPerms := hasPermissions <permission> }}
```

Returns whether the member who triggered the command has all the specified permission bits.
See [`.Permissions`](/docs/reference/templates/syntax-and-data/#context-data) for more information.

##### Example

```yag
{{ if hasPermissions .Permissions.Administrator }}
  You have the Administrator permission!
{{ else }}
  You do not have the Administrator permission.
{{ end }}
```

#### hasAnyPermissions

```yag
{{ $hasPerms := hasAnyPermissions <permissions> }}
```

Same as [hasPermissions](#haspermissions) but only requires one of the bits set.

##### Example

```yag
{{ $perms := bitwiseOr .Permissions.Administrator .Permissions.ManageServer }}
{{ if hasAnyPermissions $perms }}
  You have either Administrator or Manage Server permission!
{{ else }}
  You do **not** have either Administrator or Manage Server permission!
{{ end }}
```

#### memberAbove

```yag
{{ $isAbove := memberAbove <a> <b> }}
```

Returns whether member `a` is higher than member `b` in the role hierarchy.
Both `a` and `b` must be a member object.

#### memberAboveRole

```yag
{{ $isAbove := memberAboveRole <member> <role> }}
```

Returns whether the specified member is higher than the specified role in the role hierarchy.
`member` must be a member object, `role` must be a role object.

#### onlineCount

```yag
{{ $count := onlineCount }}
```

Returns the count of online members on the current server, including bots.

#### targetHasPermissions

```yag
{{ $hasPerms := targetHasPermissions <memberID> <permission> }}
```

Returns whether the specified member has all the specified permission bits.

#### targetHasAnyPermissions

```yag
{{ $hasPerms := targetHasAnyPermissions <memberID> <permission> }}
```

Same as [targetHasPermissions](#targethaspermissions) but only requires one of the bits set.

---

## Mentions

Certain mentions are escaped by default, such that they don't ping.
These functions help you actually _pinging_ these special mentions.

#### mentionEveryone

```yag
{{ mentionEveryone }}
```

Mentions `@everyone` without escaping it.

#### mentionHere

```yag
{{ mentionHere }}
```

Mentions `@here` without escaping it.

#### mentionRole

```yag
{{ mentionRole <role> }}
```

Mentions `role`, which may be specified by ID, mention, name, or role object, without escaping it.

#### mentionRoleID

```yag
{{ mentionRoleID <roleID> }}
```

Mentions the given role without escaping it.

#### mentionRoleName

```yag
{{ mentionRoleName <roleName> }}
```

Mentions the role with the given name without escaping it.
Searches for first case-insensitive match.

Prefer [mentionRoleID](#mentionroleid), as IDs are guaranteed to be unique and do not change with role edits.

---

## Message

#### addMessageReactions

```yag
{{ addMessageReactions <channel> <messageID> <emojis...> }}
```

Adds reactions to a message with the given ID.

- `emojis...`: a list of emojis to add as reactions.
  May also be a slice of emojis.

Default emojis are best used in the Unicode format for these purposes.
Custom emojis follow a specific format in these functions.
Please see the example below.

##### Example

```yag
{{ addMessageReactions nil .Message.ID "👍" "👎" "yagpdb:505114640032858114" }}
```

#### addReactions

```yag
{{ addReactions <emojis...> }}
```

Adds reactions to the message that triggered the command.

- `emojis...`: a list of emojis to add as reactions.
  May also be a slice of emojis.

#### addResponseReactions

```yag
{{ addResponseReactions <emojis...> }}
```

Adds reactions to the response message.

- `emojis...`: a list of emojis to add as reactions.
  May also be a slice of emojis.

Note that a message sent via [sendMessage](#sendmessage) is not the response---use [addMessageReactions](#addmessagereactions) for that.

#### complexMessageEdit

```yag
{{ $message := complexMessageEdit [allowed_mentions] [content] [embed] [silent] [suppress_embeds] [is_components_v2] }}
```

Creates a complex message object for use in [editMessage](#editmessage) or [editMessageNoEscape](#editmessagenoescape).

- `allowed_mentions`: an sdict with the following keys:
  - `parse`: a slice of accepted values for mentions.
    May include `users`, `roles`, and `everyone`.
  - `users`: a slice of user IDs to mention.
  - `roles`: a slice of role IDs to mention.
  - `replied_user`: whether to mention the replied user.
- `content`: the new content for the message.
- `embed`: an embed object or a slice of up to 10 embed objects.
- `silent`: whether to suppress push and desktop notifications.
- `suppress_embeds`: whether to suppress embeds in the message.
- `is_components_v2`: whether the message uses components v2.
  Irreversibly switches the message to use components v2.

All of these keys are optional, but providing none of them will have no effect.
See [complexMessage](#complexmessage) for an example.

Setting `suppress_embeds` to `false` on a message with already suppressed embeds will not re-enable them.

#### complexMessage

```yag
{{ $message := complexMessage [allowed_mentions] [content] [embed] [file] [filename] [reply] [silent] [menus] [buttons] [sticker] [forward] [suppress_embeds] [is_components_v2] }}
```

Creates a complex message object for use in [sendMessage](#sendmessage) functions.

- `allowed_mentions`: an sdict with the following keys:
  - `parse`: a slice of accepted values for mentions.
    May include `users`, `roles`, and `everyone`.
  - `users`: a slice of user IDs to mention.
  - `roles`: a slice of role IDs to mention.
  - `replied_user`: whether to mention the replied user.
- `content`: the message content.
- `embed`: an embed object or a slice of up to 10 embed objects.
- `file`: the content to print as a file.
- `filename`: the name of the file.
- `reply`: the ID of the message to reply to.
- `silent`: whether to suppress push and desktop notifications.
- `menus`: a single [select menu object](#cmenu).
- `buttons`: a slice of [button objects](#cbutton).
- `sticker`: single sticker ID or a slice of sticker IDs
- `forward`: an sdict containing `channel` and `message` keys specifying the message to forward
- `suppress_embeds`: whether to suppress embeds in the message.
- `is_components_v2`: whether the message uses components v2.
  Irreversibly switches the message to use components v2.

All of these keys are optional, but providing an empty content, file, or no embeds will result in no message being sent.

##### Example

The following example will output a message with an embed, some content, and a file attachment.
It will also reply to the triggering message and ping the author of that message, but suppress the resulting notification.

```yag
{{ $message := complexMessage
  "allowed_mentions" (sdict
    "replied_user" true
  )
  "content" "Hello, world!"
  "embed" (cembed
    "title" "Embed Title"
    "description" "Embed Description"
    "color" 0xff0000
  )
  "file" "This is a file."
  "filename" "example.txt"
  "reply" .Message.ID
  "silent" true
}}
{{ sendMessage nil $message }}
```

Example for sending a sticker message:

```yag
{{ sendMessage nil ( complexMessage
  "sticker" 749054660769218631
) }}
```

Example for sending multiple stickers in a message:

```yag
{{ sendMessage nil ( complexMessage
  "sticker" ( cslice 749054660769218631 819128604311027752 1308344035563274291 )
) }}
```

Example of a message forward:

```yag
{{ sendMessage nil (complexMessage
    "forward" (sdict
        "channel" .Channel.ID
        "message" .Message.ID
    )
) }}
```

#### deleteAllMessageReactions

```yag
{{ deleteAllMessageReactions <channel> <messageID> [emojis...] }}
```

Deletes all reactions from a message, optionally constrained to specific emojis.

- `emojis`: the emojis to delete.
  May also be a slice.
  Not providing this argument will delete any and all reactions.

#### deleteMessageReaction

```yag
{{ deleteMessageReaction <channel> <messageID> <userID> <emojis...> }}
```

Deletes a specific user's reaction from a message.

- `userID`: the ID of the user whose reaction to delete.
- `emojis...`: the emojis to delete.
  May also be a slice.

#### deleteMessage

```yag
{{ deleteMessage <channel> <messageID> [delay] }}
```

Deletes the specified message.

- `delay`: an optional delay in seconds to delete the message after.
  Defaults to 10 seconds.
  Max 86400 seconds (1 day).

#### deleteResponse

```yag
{{ deleteResponse [delay] }}
```

Deletes the response message.

- `delay`: an optional delay in seconds to delete after.
  Defaults to 10 seconds.
  Max 86400 seconds (1 day).

#### deleteTrigger

```yag
{{ deleteTrigger [delay] }}
```

Deletes the triggering message.

- `delay`: an optional delay in seconds to delete after.
  Defaults to 10 seconds.
  Max 86400 seconds (1 day).

#### editMessageNoEscape

```yag
{{ editMessageNoEscape <channel> <messageID> <newMessageContent> }}
```

Edits the given message without escaping mentions.

- `newMessageContent`: the new content for the message.
  May also be the result from [complexMessageEdit](#complexmessageedit).

#### editMessage

```yag
{{ editMessage <channel> <messageID> <newMessageContent> }}
```

Edits the given message with escaping mentions.

- `newMessageContent`: the new content for the message.
  May also be the result from [complexMessageEdit](#complexmessageedit).

#### getMessage

```yag
{{ $message := getMessage <channel> <messageID> }}
```

Returns the [message object](/docs/reference/templates/syntax-and-data#message) for the given message ID in the specified channel.

#### pinMessage

```yag
{{ pinMessage <channel> <messageID> }}
```

Pins the specified message.

#### publishMessage

```yag
{{ publishMessage <channel> <messageID> }}
```

Publishes the specified message.

#### publishResponse

```yag
{{ publishResponse }}
```

Publishes the response message.

For this to work, the custom command must be running in such an announcement channel.

#### sendDM

```yag
{{ sendDM <message> }}
```

Sends a direct message to the triggering user.

- `message`: the message to send.
  May also be the result from a [complexMessage](#complexmessage) call.

#### sendMessageNoEscapeRetID

```yag
{{ $messageID := sendMessageNoEscapeRetID <channel> <message> }}
```

Same as [sendMessageNoEscape](#sendmessagenoescape), but also returns the message ID.

#### sendMessageNoEscape

```yag
{{ sendMessageNoEscape <channel> <message> }}
```

Same as [sendMessage](#sendmessage), but does not escape mentions.

#### sendMessageRetID

```yag
{{ $messageID := sendMessageRetID <channel> <message> }}
```

Same as [sendMessage](#sendmessage), but also returns the message ID.

#### sendMessage

```yag
{{ sendMessage <channel> <message> }}
```

Sends a message in the specified channel.

- `message`: the message to send.
  May also be the result from a [complexMessage](#complexmessage) call.

#### unpinMessage

```yag
{{ unpinMessage <channel> <messageID> }}
```

Unpins the specified message.

---

## Regex Functions

{{< callout context="tip" title="Tip: Use Backticks for Regular Expressions" icon="outline/rocket" >}}

When supplying regular expressions to the following functions, it is convenient to use backticks (\`) instead of double quotation marks.
The backticks ensure that the content is interpreted verbatim as a *raw string*, which avoids needing to double-escape backslashes.

For example, to search for the regular expression `\w+` in the string `$s`:

```yag
{{ reFind `\w+` $s }} {{/* ok */}}
{{ reFind "\w+" $s }} {{/* not ok; \w is interpreted as string escape sequence */}}
{{ reFind "\\w+" $s }} {{/* also ok; same result as first line */}}
```

{{< /callout >}}

#### reFind

```yag
{{ $result := reFind <regex> <text> }}
```

Returns the first match of the regular expression `regex` in `text`, or the empty string if the pattern did not match anywhere.

#### reFindAll

```yag
{{ $result := reFindAll <regex> <text> [count] }}
```

Returns a slice of successive matches of `regex` in `text`.
If `count` is provided, the number of matches is limited to that amount; otherwise, all matches are returned.

#### reFindAllSubmatches

```yag
{{ $result := reFindAllSubmatches <regex> <text> [count] }}
```

Returns a slice of successive submatches of `regex` in `text`.
Each submatch is itself a slice containing the match of the entire expression, followed by any matches of capturing groups.
If `count` is provided, the number of submatches is limited to that amount; otherwise, all submatches are returned.

#### reQuoteMeta

```yag
{{ $result := reQuoteMeta <string> }}
```

Escapes all regular expression metacharacters in the input `string`; the result is a regular expression matching the literal input string.

#### reReplace

```yag
{{ $result := reReplace <regex> <text> <replacement> }}
```

Replaces all matches of `regex` in `text` with `replacement`.

#### reSplit

```yag
{{ $result := reSplit <regex> <text> [count] }}
```

Splits the `text` around each match of `regex`, returning a slice of delimited substrings.

if the `count` parameter is specified, it limits the number of substrings to return:

- `count > 0`: at most `count` substrings; the last substring will be the unsplit remainder;
- `count == 0`: the result is `nil` (zero substrings);
- `count < 0`: all substrings.

---

## Role Functions

#### addRole

```yag
{{ $role := addRole <role> [delay] }}
```

Adds the specified role to the triggering member.

- `role`: a role ID, mention, name, or role object.
- `delay`: an optional delay in seconds.

#### addRoleID

```yag
{{ addRoleID <roleID> [delay] }}
```

Adds the specified role ID to the triggering member.

- `delay`: an optional delay in seconds.

#### addRoleName

```yag
{{ addRoleName <roleName> [delay] }}
```

Adds the first case-insensitive matching role name to the triggering member.

- `delay`: an optional delay in seconds.

#### getRole

```yag
{{ $role := getRole <role> }}
```

Returns a [role object](https://docs.discord.com/developers/topics/permissions#role-object). `role` may either be an ID or a name to match against (ignoring case).

#### getRoleID

```yag
{{ $role := getRoleID <roleID> }}
```

Returns a [role object](https://docs.discord.com/developers/topics/permissions#role-object) by its ID.

#### getRoleName

```yag
{{ $role := getRoleName <roleName> }}
```

Returns a [role object](https://docs.discord.com/developers/topics/permissions#role-object) by its name (case-insensitive).

#### giveRole

```yag
{{ giveRole <member> <role> [delay] }}
```

Gives the specified role to the target member.

- `role`: a role ID, mention, name, or role object.
- `delay`: an optional delay in seconds.

#### giveRoleID

```yag
{{ giveRoleID <member> <roleID> [delay] ]}}
```

Gives the role specified by its ID to the target member.

- `member`: the member to target.
  Either an ID, mention, or user object, but must be part of the server.
- `delay`: an optional delay in seconds.

#### giveRoleName

```yag
{{ giveRoleName <member> <roleName> [delay] }}
```

Gives the first case-insensitive matching role name to the target member.

- `delay`: an optional delay in seconds.

#### hasRole

```yag
{{ $result := hasRole <role> }}
```

Reports whether the triggering member has the specified role.

- `role`: a role ID, mention, name, or role object.

#### hasRoleID

```yag
{{ $result := hasRoleID <roleID> }}
```

Reports whether the triggering member has the specified role ID.

#### hasRoleName

```yag
{{ $result := hasRoleName <roleName> }}
```

Reports whether the triggering member has the specified role name (case-insensitive).

#### removeRole

```yag
{{ removeRole <role> [delay] }}
```

Removes the specified role from the triggering member.

- `role`: a role ID, mention, name, or role object.
- `delay`: an optional delay in seconds.

#### removeRoleID

```yag
{{ removeRoleID <roleID> [delay] }}
```

Removes the role with the specified ID from the triggering member with an optional delay in seconds.

#### removeRoleName

```yag
{{ removeRoleName <roleName> [delay] }}
```

Removes the first case-insensitive matching role name from the triggering member with an optional delay in seconds.

#### roleAbove

```yag
{{ $result := roleAbove <role1> <role2> }}
```

Reports whether `role1` is above `role2` in the role hierarchy.
Both arguments must be a [role object](https://docs.discord.com/developers/topics/permissions#role-object).

#### setRoles

```yag
{{ setRoles <target> <newRoles> }}
```

Sets the roles of the specified user to the provided list of role IDs.
The roles are overwritten, so any existing roles are removed if not included in the new list.
`newRoles` must be a slice. `target` may be a user ID, mention, or user object, but must be a member of the server.

#### takeRole

```yag
{{ takeRole <target> <role> [delay] }}
```

Removes the specified role from the target member.

- `target`: a user ID, mention, or user object.
  The target must be part of the server.
- `role`: a role ID, mention, name or role object.
- `delay`: an optional delay in seconds.

#### takeRoleID

```yag
{{ takeRoleID <target> <roleID> [delay] }}
```

Removes the specified role from `target`. `target` may be a user ID, mention, or user object, but must be a member of the server.

- `delay`: an optional delay in seconds.

#### takeRoleName

```yag
{{ takeRoleName <target> <roleName> [delay] }}
```

Removes the first case-insensitive matching role name from `target` with an optional delay in seconds. `target` may be a user ID, mention, or user object, but must be a member of the server.

#### targetHasRole

```yag
{{ $result := targetHasRole <target> <role> }}
```

Reports whether the target member has the specified role.

- `role`: a role ID, mention, name or role object.

#### targetHasRoleID

```yag
{{ $result := targetHasRoleID <target> <roleID> }}
```

Reports whether the specified target has the specified role ID. `target` may be a user ID, mention, or user object, but must be a member of the server.

#### targetHasRoleName

```yag
{{ $result := targetHasRoleName <target> <roleName> }}
```

Reports whether the specified target has the specified role name (case-insensitive). `target` may be a user ID, mention, or user object, but must be a member of the server.

---

## String Manipulation

{{< callout context="note" title="Note: RegEx Limitations" icon="outline/info-circle" >}}

All regexp functions are limited to 10 different pattern calls per CC.

{{< /callout >}}

#### hasPrefix

```yag
{{ $result := hasPrefix <string> <prefix> }}
```

Reports whether the given `string` begins with `prefix`.

#### hasSuffix

```yag
{{ $result := hasSuffix <string> <suffix> }}
```

Reports whether the given `string` ends with `suffix`.

#### joinStr

```yag
{{ $result := joinStr <separator> <args...> }}
```

Concatenates `args...` in order, inserting the given `separator` between consecutive arguments and returns the result.
As a special case, slices of strings are formatted as if each element was provided separately, so

```yag
{{ joinStr " " (cslice "cat" "dog") }}
```

yields `cat dog`.

See also [printf](#printf) if you just want to concatenate arguments without a separator.

#### lower

```yag
{{ $result := lower <string> }}
```

Converts `string` to all lowercase and returns the result.

#### print

```yag
{{ $result := print <args...> }}
```

Concatenates the arguments in order, adding spaces between arguments when neither is a string.

#### println

```yag
{{ $result := println <args...> }}
```

Concatenates the arguments in order, adding spaces between arguments and inserting a newline at the end.

#### printf

```yag
{{ $result := printf <format> <args...> }}
```

Interpolates `args...` according to `format`.
See the [Go `fmt` package documentation](https://pkg.go.dev/fmt).

#### sanitizeText

```yag
{{ $result := sanitizeText <string> }}
```

Replaces accented and confusable characters in `string` with their normal, ISO-Latin variants.

#### split

```yag
{{ $result := split <string> <separator> }}
```

Splits `string` around each instance of `separator`, returning a slice of delimited substrings.

#### title

```yag
{{ $result := title <string> }}
```

Returns the string with the first letter of each word capitalized. (Title Case)

#### trimSpace

```yag
{{ $result := trimSpace <string> }}
```

Returns the string with all leading and trailing white space removed.

#### upper

```yag
{{ $result := upper <string> }}
```

Converts `string` to all uppercase and returns the result.

---

## Time

#### currentTime

```yag
{{ $time := currentTime }}
```

Returns the current time in UTC.

#### formatTime

```yag
{{ $formatted := formatTime <time> <layout> }}
```

Formats `time` according to `layout`.
Within the layout string, certain phrases represent placeholders that are replaced with the actual data from `time`: for instance, `Monday` is replaced with the weekday.
A list of common placeholders follows; see the [Go `time` package documentation](https://pkg.go.dev/time#pkg-constants) for the full list.

| Placeholder | Meaning                     |
| ----------- | --------------------------- |
| Mon         | Weekday (abbreviated)       |
| Monday      | Weekday (full name)         |
| 2           | Day of month (single digit) |
| 02          | Day of month (zero padded)  |
| Jan         | Month (abbreviated)         |
| January     | Month (full name)           |
| 1           | Month (single digit)        |
| 01          | Month (zero padded)         |
| 15          | Hour (24-hour format)       |
| 3           | Hour (12-hour format)       |
| 04          | Minute (zero padded)        |
| 05          | Second (zero padded)        |
| MST         | Timezone (abbreviated)      |
| 2006        | Year (full year)            |
| PM          | AM-PM                       |

#### humanizeDurationHours

```yag
{{ $formatted := humanizeDurationHours <duration> }}
```

Returns `duration` as a human-readable string, rounded down to the nearest hour.

#### humanizeDurationMinutes

```yag
{{ $formatted := humanizeDurationMinutes <duration> }}
```

Returns `duration` as a human-readable string, rounded down to the nearest minute.

#### humanizeDurationSeconds

```yag
{{ $formatted := humanizeDurationSeconds <duration> }}
```

Returns `duration` as a human-readable string, rounded down to the nearest second.

#### humanizeTimeSinceDays

```yag
{{ $formatted := humanizeTimeSinceDays <time> }}
```

Returns the duration that has passed since the specified `time` as a human-readable string, rounded down to the nearest day.

#### loadLocation

```yag
{{ $location := loadLocation "location" }}
```

Searches the IANA Time Zone database for the given location name, returning the corresponding location object on success. (Given a time object `$time`, `$time.In $location` then returns a copy of the time set in the given location for display purposes.)

As a special case, providing `UTC`, or the empty string `""`, yields the UTC location.
Providing `Local` yields the local time zone of the host YAGPDB server.

#### newDate

```yag
{{ $time := newDate <year> <month> <day> <hour> <minute> <second> [location] }}
```

Returns the time object corresponding to

```txt
yyyy-mm-dd hh:mm:ss
```

In the appropriate zone for that time in the given location.

The month, day, hour, min, and sec values may be outside their usual ranges and will be normalized during the conversion.
For example, October 32 converts to November 1.

A daylight savings time transition skips or repeats times.
For example, in the United States, March 13, 2011 2:15am never occurred, while November 6, 2011 1:15am occurred twice.
In such cases, the choice of time zone, and therefore the time, is not well-defined.
`newDate` returns a time that is correct in one of the two zones involved in the transition, but it does not guarantee which.

#### parseTime

```yag
{{ $time := parseTime <input> <layout> [location] }}
```

Undos the operation performed by [`formatTime`](#formattime): that is, given some `input` string representing a time using the given `layout`, `parseTime` returns the corresponding time object in the specified location, or UTC by default.
If the input is invalid or does not follow `layout`, the zero time is returned.

A slice of layouts may be provided, in which case the input is matched against each in order until one matches or the end of the slice is reached.

#### snowflakeToTime

```yag
{{ $time := snowflakeToTime <snowflake> }}
```

Returns the UTC time at which the given Discord snowflake was created.

#### timestampToTime

```yag
{{ $time := timestampToTime <unixSeconds> }}
```

Returns the UTC time corresponding to the given UNIX time, measured in seconds since January 1, 1970.

#### weekNumber

```yag
{{ $week := weekNumber <time> }}
```

Returns the ISO 8601 week number in which the time occurs, ranging between 1 and 53.
Jan 01 to Jan 03 of year n might belong to week 52 or 53 of year n-1, and Dec 29 to Dec 31 might belong to week 1 of year n+1.

{{< callout context="note" title="Note: Discord Timestamp Formatting" icon="outline/info-circle" >}}

Discord Timestamp Styles referenced on [Discord message documentation](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) can be done using the `print` function:

`{{print "<t:" currentTime.Unix ":F>"}}` for "Long Date/Time" formatting.

{{< /callout >}}

---

## Type Conversion

#### structToSdict

```yag
{{ $sdict := structToSdict <struct> }}
```

Constructs a sdict form the fields of `struct`.

#### toByte

```yag
{{ $bytes := toByte <string> }}
```

Converts `string` to a slice of UTF-8 bytes.

#### toDuration

```yag
{{ $duration := toDuration <x> }}
```

Converts the input, which may be a number (interpreted as nanoseconds) or a duration string such as `5m`, to a duration object.
Returns the zero duration for invalid inputs.

#### toFloat

```yag
{{ $y := toFloat <x> }}
```

Converts the input `x` to a float64, returning zero for invalid inputs.

#### toInt64

```yag
{{ $n := toInt64 <x> [base] }}
```

Converts the input to an int64 in the given base (0, 2 to 36), returning zero for invalid inputs.
Defaults to base 10 (decimal) if not specified.

#### toInt

```yag
{{ $n := toInt <x> [base] }}
```

Converts the input to an integer in the given base (0, 2 to 36), returning zero for invalid inputs.
Defaults to base 10 (decimal) if not specified.

#### toRune

```yag
{{ $runes := toRune <string> }}
```

Converts the given string to a slice of runes (Unicode code points).

#### toString

Aliases: `str`.

```yag
{{ $str := toString <x> }}
```

Converts the input to a string, returning the empty string for invalid inputs.

---

## User

#### currentUserAgeHuman

```yag
{{ $age := currentUserAgeHuman }}
```

Returns the account age of the current user as a human-readable string.

#### currentUserAgeMinutes

```yag
{{ $age := currentUserAgeMinutes }}
```

Returns the account age of the current user in a human-readable format, rounded down to minutes.

#### currentUserCreated

```yag
{{ $time := currentUserCreated }}
```

Returns the time object corresponding to when the current user was created.

#### userArg

```yag
{{ $user := userArg <input> }}
```

Returns the full user object specified by `input`, which can be an ID or a mention.

---

## Miscellaneous

#### adjective

```yag
{{ $adj := adjective }}
```

Returns a random adjective.

#### cembed

```yag
{{ $embed := cembed [title] [url] [description] [color] [fields] [author] [thumbnail] [image] [footer] }}
```

Returns an embed object to send with [sendMessage](#sendmessage)-related functions.

All keys are optional, but the Discord API will reject completey empty embeds, so _some_ content is required.

- `title`: the title of the embed
- `url`: the URL to hyperlink the title with
- `description`: the main text
- `color`: which color to display on the left side of the embed
- `fields`: a slice of sdicts with the following keys:
  - `name`: the name of the field
  - `value`: which text to have inside this field
  - `inline`: an optional boolean whether this field should be displayed in-line with other fields
- `author`: Shows some details at the very top of the embed.
  Is an sdict with the following keys:
  - `name`: The name of the author
  - `url`: the URL to hyperlink the name with
  - `icon_url`: the author's icon
- `thumbnail`: a small image in the top-right corner.
  Is an sdict with the following keys:
  - `url`: the image's URL
- `image`: an image to display at full width at the bottom of the embed.
  Is an sdict with the following keys:
  - `url`: the image's URL
- `footer`: Shows some details at the very bottom of the embed.
  Is an sdict with the following keys:
  - `text`: the footer's text
  - `icon_url`: a small icon to display to the left of the footer's text
- `timestamp`: a (static) timestamp to display to the right of the footer's text

{{< callout context="tip" title="Tip: Custom Commands Embed Generator" icon="outline/rocket" >}}

To help you get used to the embed structure in custom commands, check out <https://yagpdbembeds.netlify.app>, a community-made embed visualizer for YAGPDB's custom command system.

{{< /callout >}}

#### createTicket

```yag
{{ $ticket := createTicket <author> <topic> }}
```

Creates a new ticket associated to the specified author with given topic, returning a [template ticket](/docs/reference/templates/syntax-and-data#template-ticket) for that ticket.

- `author`: the member to associate this ticket with.
- `topic`: the topic of this ticket.
  Must be a string.

{{< callout context="caution" title="Warning: Dependency on Ticketing System" icon="outline/alert-triangle" >}}

For this function to work correctly, the ticketing system must be enabled.

{{< /callout >}}

#### cslice

```yag
{{ $slice := cslice [values...] }}
```

Creates a slice of the provided values.

#### dict

```yag
{{ $dict := dict [values...] }}
```

Creates a dictionary from the provided key-value pairs.
The number of parameters must be even.

#### execAdmin

```yag
{{ $resp := execAdmin "command" [args...] }}
```

Runs the given command with the provided (optional) arguments as the bot and returns the response.

This will not work for commands which have their response marked as a manual response, i.e. `/fun wouldyourather` and `/poll`.

#### execTemplate

```yag
{{ execTemplate "template" [data...] }}
```

Executes the associated `"template"` template, optionally with data.
Please see [Associated Templates](/docs/reference/templates/syntax-and-data#associated-templates).

#### exec

```yag
{{ $resp := exec "command" [args...] }}
```

Executes the given command with the provided (optional) arguments as the triggering user and returns the response.
For a custom command triggered by an interaction, such as a slash command, button, or context menu, the triggering user is the member who used that interaction.

This will not work for commands which have their response marked as a manual response, i.e. `/fun wouldyourather` and `/poll`.

#### getWarnings

```yag
{{ $warnings := getWarnings <user> }}
```

Returns a slice of warnings imposed on the specified user.

- `user`: the user to get the warnings for.
  Can be either a user ID or a user object.

#### humanizeThousands

```yag
{{ $formatted := humanizeThousands <number> }}
```

Places commas to separate groups of thousands in a number.

- `number`: the number to format.
  Must be an int or a string.
  Must be a whole number.

#### in

```yag
{{ $result := in <sequence> <value> }}
```

Returns whether the case-sensitive `value` is in the `sequence`. `sequence` can be a slice or string.

#### inFold

```yag
{{ $result := inFold <sequence> <value> }}
```

Same as [in](#in), but is case-insensitive. `sequence` can be a slice or string.

#### index

```yag
{{ $item := index <list> <index> }}
```

Returns the item at the specified index in `list`.

`list` is zero-indexed, so the first item is at index 0. `list` can be a slice, map, or string.

If you are indexing a map (that is, `dict` or `sdict`), `index` must be matching the key (as maps are unordered).
Indexing a string type returns the character at that position as a rune.

You may optionally add additional indices in case you have nested structures, like `index $x 0 1`.
This is equivalent to chaining `index` calls, e.g. `index (index $x 0) 1`.

#### kindOf

```yag
{{ $kind := kindOf <value> [indirect] }}
```

Returns the [kind](https://pkg.go.dev/reflect#Kind) of the provided value.

If `value` is behind an `interface{}` or pointer, set `indirect` to true to read the inner value.
Most users of this function will want to do this.

#### len

```yag
{{ $length := len <list> }}
```

Returns the length of the provided list. `list` can be a slice, map, or string.

#### noun

```yag
{{ $noun := noun }}
```

Returns a random noun.

#### parseArgs

```yag
{{ $args := parseArgs <requiredArgs> <errorMessage> [...cargs] }}
```

Parses arguments passed to the custom command.
Ensures that at least `requiredArgs` are passed and checks that these arguments match as specified by `carg...`, emits `errorMessage` otherwise.

Passing an empty string as `errorMessage` will generate one for you based on the provided argument definitions.

The result has the `.Get N` and `.IsSet N` methods available, returning the value or reporting whether the argument is present, respectively, at position `N` (starting from 0).

- `...cargs`: a list of argument definitions.
  Must have at least `requiredArgs` elements.
  Has the following arguments:

  - `"type"`: the type of this argument as a quoted string.
  - `"name"`: the name of this argument.
    Must be a string.

An argument's `"type"` must be one of the following:

- `int`: whole number
- `float`: decimal number
- `string`: text
- `user`: user mentions, resolves to a [user object]
- `userid`: mentions or user IDs, resolves to the ID itself
- `member`: mentions or user IDs, resolves to a [member object]
- `channel`: channel mention or ID, resolves to a [channel object]
- `role`: role name or ID, resolves to a [role object]
- `duration`: duration that is human-readable, i.e `10h5m` or `10 hour 5 minutes` would both resolve to the same
  duration

[user object]: /docs/reference/templates/syntax-and-data/#user
[member object]: /docs/reference/templates/syntax-and-data/#member
[channel object]: /docs/reference/templates/syntax-and-data/#channel
[role object]: https://docs.discord.com/developers/topics/permissions#role-object

Additionally, the `int`, `float`, and `duration` type support validation ranges in the interval `(min, max)`, where for `duration` it is in [time.Duration format](/docs/reference/templates/syntax-and-data#time) values.

##### Example

```yag
{{ $args := parseArgs 1 "" (carg "int" "coolness level" 0 100) (carg "member" "target member") }}
Coolness: {{ $args.Get 0 }}
{{- if $args.IsSet 1 }}
Target: {{ ($args.Get 1).User }}
{{- else }}
Target: {{ .User }}
{{ end }}
```

Please see our [in-depth guide] in the learning resources for a full breakdown of this function and how to make good use of it.

[in-depth guide]: /learn/beginner/command-arguments

#### sdict

```yag
{{ $map := sdict [values...] }}
```

Creates a dictionary from the provided key-value pairs.
The number of parameters must be even.
The keys must be of string type.

#### sendTemplateDM

```yag
{{ $messageID := sendTemplateDM "template" [data] }}
```

Same as [sendTemplate](#sendtemplate), but sends it to the triggering user's direct messages instead and returns the _response_ message's ID.

#### sendTemplate

```yag
{{ $messageID := sendTemplate <channel> "template" [data] }}
```

Sends an [Associated Template](/docs/reference/templates/syntax-and-data#associated-templates) to `channel`, with optional `data`, returning the _response_ message's ID.

#### seq

```yag
{{ $sequence := seq <start> <stop> }}
```

Creates a new slice with integer-type elements, starting from `start` and ending at `stop-1`. `start` and `stop` must be whole numbers.
Limited to 10,000 elements.

#### shuffle

```yag
{{ $shuffled := shuffle <list> }}
```

Returns a shuffled (randomized) version of the provided list.

#### sleep

```yag
{{ sleep <seconds> }}
```

Pauses the execution of the custom command for the specified number of seconds.
The maximum duration is 60 seconds, combined across all `sleep` calls within the custom command and its associated templates.

#### slice

```yag
{{ $result := slice <item> <start> [end] }}
```

Returns a subslice of the input `item` (which may be an array, slice, or string) containing the elements starting at index `start` (inclusive), and ending at index `end`, exclusive.
If only `start` is provided, it is interpreted as the start index and the subslice extends to the end of `item`.

#### sort

```yag
{{ $sorted := sort <list> [options] }}
```

Returns the given list in a sorted order.
The list's items must all be of the same type.
The optional `options` argument is an sdict with the following (optional) keys:

- `key`: if sorting a list of maps, the key's value to sort by.
  This key must be present on all maps in the slice.
- `reverse`: whether to sort in reverse (descending) order.
  Default: `false`.

Limited to 1 call on regular servers and 3 calls on premium servers.

#### verb

```yag
{{ $verb := verb }}
```

Returns a random verb.
