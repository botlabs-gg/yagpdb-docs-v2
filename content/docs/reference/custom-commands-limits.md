+++
title = "Custom Commands Limits"
weight = 1030
description = "Limits? I'm at my limit!"
+++

Various limits in YAGPDB custom commands (CC) for smooth functioning of the bot and misuse prevention.

## Overall

- **Max amount of CCs:** 100/500 (free/prem)
- **Max CCs that can be triggered by a single action:** 3/5 (free/prem)
- **Character limit:** 10k (5k for join/leave msg, warn dm, etc...)
- **Limit writer:** 25kB
- **Max operations:** 1M/2.5M (free/prem)
- **Response Character Limit:** 2k
- **Generic API based Action call limit:** 100 per CC
- **State Lock based Actions:** 500 per CC (mentionRoleName/ID ; hasRoleName ; targetHasRoleName/ID)
- **Expression nesting depth:** 10,000 nested parentheses. Going deeper fails to parse with `max expression nesting depth exceeded`.
- **Memory per execution:** 200MB/500MB (free/prem). A script that allocates more than this is stopped.
- **Memory per `/customcommands eval`:** 40MB/100MB (free/prem)
- **Single value size:** 1MB. Formatting or encoding a value larger than this fails with `Value is too large (max 1MB)`.
- **Cost of storing a value:** the methods that put a value into a container (`Set`, `Append`, `AppendSlice`,
  `Add`, `AddSlice` and `Merge`) are charged for the size of what you insert rather than counting as a single
  operation. Building a slice or dict one element at a time stays cheap, but repeatedly re-storing a large
  value inside itself runs out of operations instead of running forever.

## Interaction Triggers

Limits on the custom commands that register themselves with Discord.

- **Enabled slash commands:** 10/50 (free/prem)
- **Subcommands per slash command:** 10/25 (free/prem). Discord caps a command at 25 options, so the premium limit cannot go higher.
- **Options per command or subcommand:** 25 (Discord limit)
- **Enabled context menu commands, per type:** 5/15 (free/prem), counted separately for user and message commands.

## Calling a Custom Command

### execCC

- **Calls per CC:** 1/10 (free/prem) -> counter key "runcc"
- **StackDepth limit:** 2 (executing with 0 delay)
- **Delay limit:** int64 limit (292 years)
- **Channel limit:** 10 executions per channel, per minute

### scheduleUniqueCC

- **Calls per CC:** 1/10 (free/prem) -> counter key "runcc"
- **Delay limit:** int64 limit (292 years)
- **Data size:** the data you pass along is subject to the 1MB single value size limit and fails with
  `ExecData is too big` when it is larger.
- There can only be 1 per server per key

### cancelScheduledUniqueCC

- **Calls per CC:** 10/10 (free/prem) -> counter key "cancelcc"

## Context

- **Max file size (complexMessage):** 100kB
- **jsonToSdict:** charged against the memory limit for what the decoded maps and slices occupy, not just the
  length of the string you pass in. A short string describing deeply nested structures can therefore cost a lot.
- **joinStr max string length:** 1000kB
- **sendDM:** 1 call per CC -> counter key "send_dm"
- **sendTemplate/sendTemplateDM:** 3 calls per CC -> counter key "exec_child"
- **addReactions:** 20 calls per CC -> counter key "add_reaction_trigger".
  Each reaction added counts towards the limit.
- **addResponseReactions:** 20 calls per CC -> counter key "add_reaction_response".
  Each reaction added counts towards the limit.
- **addMessageReactions:** 20 calls per CC -> counter key "add_reaction_message".
  Each reaction added counts towards the limit.
- **deleteMessageReaction:** 10 calls per CC -> counter key "del_reaction_message".
  Each reaction removed counts towards the limit.
- **editChannelName/Topic:** 10 calls per CC -> counter key "edit_channel"
- **regex cache limit:** 10 (this means you cant have more than 10 different regexes on a CC)
- **Regex complexity:** a single regex may compile to at most 100,000 instructions, and all regexes in one execution to 200,000 in total. Long word lists are fine; deeply nested or heavily repeated patterns are what hit this.
- **onlineCount:** 1 call per cc -> counter key "online_users"
- **onlineCountBots:** 1 call per cc -> counter key "online_bots"
- **editNickname:** 2 calls per cc -> counter key "edit_nick"
- **Append/AppendSlice limit:** 10k size limit of resulting slice
- **exec/execAdmin:** 5 calls per cc -> no key
- **deleteResponse/deleteMessage/deleteTrigger max delay:** 86400s
- **take/removeRoleID/Name max delay:** int64 limit (292 years)
- **sleep:** 60 seconds

## DATABASE

### Overall Limits

- **Max amount of DBs:** Membercount \*50\*1/10(free/prem)
- **Key length limit:** 256
- **Expire limit:** int64 limit (292 years)
- **Value size limit:** 100kB

### Database Interactions

- **Calls per CC:** 10/50 (free/prem) -> counter key "db_interactions"
- Valid for all database commands ->
  - dbDel/dbDelByID
  - dbGet
  - dbIncr
  - dbSet/dbSetExpire

### Database Multiple Entry Interactions

Multiple entries all count to general "db_interactions" limit as well.

- **Calls per CC:** 2/10 (free/prem) -> counter key "db_multiple"
- Valid for all database multiple entry related commands ->
  - dbCount
  - dbDelMultiple
  - dbGetPattern
  - dbRank
  - dbTopEntries
