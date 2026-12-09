+++
title = "Autorole"
weight = 710
description = "Automatically assign roles to members when they join."
+++

{{< callout context="note" title="Note: Required Permissions" icon="outline/info-circle" >}}

Make sure that the bot has permission to manage roles **and** that the role the bot is assigning is below the highest role the bot has.

{{< /callout >}}

{{< callout context="caution" title="Warning: Discord Verification Levels" icon="outline/alert-triangle" >}}

Be careful when using autorole to automatically give new members roles.
Discord's in-built new member verification only works on members with no roles, rendering it useless if members are given roles right after they join.

{{< /callout >}}

![Autorole view](overview_autorole.png)

### Configuration

The different parameters you can set up on this site are:

- **Automatically assign members this role**: Select the role that you want the bot to auto assign.
  A server without premium can pick one role here.
  With [premium](/docs/welcome/premium), the field reads **Automatically assign members these roles (up to 5)** and accepts up to five.
- **Minutes of membership required for role**: Requires that a member must be on the server for `x` minutes before
  assigning the role.
- **Require one of these roles to be present on the member**: If a person does not have one of the following roles on
  them they will not be given a role.
- **Ignore people with the following roles**: If a person has one of the following roles on them they will not be given
  a role.
- **Only assign role when they join, do not give it back if it's removed from them afterwards**: Only assign the role to them once when they joined.
  If they lose the role sometime after, the bot will not give it back to them.
  Note that this means what it says - if this option is unticked and you remove this role manually from someone, it will be given back automatically.
- **Only assign the role after a member has completed Discord's Membership Screening**: The autorole will only assign
  the set role after member has completed the server's Membership Screening.

The settings above apply to all of the configured roles together: a member who qualifies is given every one of them they are missing, and a member who does not qualify is given none of them.

### Multiple Autoroles

{{< callout context="premium" title="Premium: Multiple Autoroles" icon="outline/sparkles" >}}

Assigning more than one autorole is a [premium](/docs/welcome/premium) feature.

If a server loses premium, the extra roles are dropped from the configuration and the first role in the list keeps being assigned on its own.
Roles already handed out to members are not removed.

{{< /callout >}}

When several roles are configured, YAGPDB adds them in a single edit to the member.
If that edit fails because a role cannot be assigned, for example because it was moved above the bot's highest role or deleted, the bot retries the roles one at a time so the others still go through, and then drops the role that failed:

- If it was the first role in the list, autorole is turned off entirely.
- If it was one of the extra roles, only that role is removed and the rest keep working.

### Retroactive Full Scan

This feature is only available for premium users and it scans the server completely, assigning the autoroles to the eligible members (if they don't have them already).
