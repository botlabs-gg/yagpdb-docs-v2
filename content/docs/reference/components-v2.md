+++
title = "Components V2"
weight = 1020
description = "Be fancier, use components!"
+++

## componentBuilder

The `componentBuilder` is a helper for building Discord’s new Components V2 (sections, buttons, menus, galleries).
It provides a simple template-based way to assemble complex message layouts without needing to write raw JSON.
You describe components with key–value pairs and `componentBuilder` handles conversion and validation for you.

This makes it easier to:

- Create rich messages with text, images, and files.
- Add interactive components like buttons and select menus.
- Group and style components with containers.
- Control delivery with meta options like ephemeral replies.

### Text

Displays plain text content, supporting markdown.
Can be a string or a slice of strings.

```yag
{{ $text := componentBuilder
    "text" "Component Builder v2 test!"
}}

{{/* or */}}

{{ $text := componentBuilder
    "text" (cslice
        "### Ingredients"
        "`200g` pasta sheets"
        "`500g` minced beef"
        "`300ml` tomato sauce"
    )
}}
```

![example of text](texts.png)

### Section

A layout block that shows text with exactly one accessory: a button, a thumbnail or an overflow menu.

`text`: A string, or slice of strings.

`button`: [Button](/docs/reference/templates/functions#cbutton)

`overflow_menu`: [Overflow menu](/docs/reference/templates/functions#coverflowmenu)

`thumbnail`: sdict with keys media, description, spoiler, size

`size` is optional and accepts `large_responsive` (the default), `large`, `medium_responsive`, `medium` or `small`.

###### Example

For brevity, this example shows both a button and a thumbnail within a single section, but only one of those accessories must be used per section.

```yag
{{ $section := componentBuilder
    "section" (sdict
        "text" "🍲 **Lasagna Recipe**"
        "thumbnail" (sdict
            "media" "https://http.cat/103"
            "description" "Alt text"
            "spoiler" false
        )
        "button" (cbutton (sdict "label" "Set Servings" "custom_id" "set-servings" "style" "primary"))
    )
}}
```

![example of section](section.png)

### Gallery

Displays one or more media items with optional descriptions and spoiler flags.

`media`: string

`description`: string (optional)

`spoiler`: bool (optional)

```yag
{{ $gallery := componentBuilder
    "gallery" (cslice
        (sdict "media" "https://http.cat/103")
        (sdict "media" "https://http.cat/420" "description" "I dont have food pics")
        (sdict "media" "https://http.cat/451" "description" "So have random cats" "spoiler" true)
    )
}}
```

![example of gallery](gallery.png)

### File

Attaches text files to the message and optionally displays them.

`content`: string (max 100 000 chars)

`name`: string (filename, .txt appended automatically)

```yag
{{ $file := componentBuilder
    "file" (cslice
        (sdict
            "content" "Step 1: Boil pasta\nStep 2: Cook beef\nStep 3: Layer & bake"
            "name" "lasagna_recipe"
        )
        (sdict
            "content" "Tips:\n- Use fresh herbs\n- Let it rest 10 min before serving"
            "name" "lasagna_tips"
            "spoiler" true
        )
    )
}}
```

![example of file](file.png)

### Separator

Adds spacing between components.

`true`: large separator

`false` or `nil`: small separator

```yag
{{ $separator := componentBuilder "separator" true }}
```

### Container

Groups multiple components with optional styling.

`components`: ComponentBuilder or list of entries

`color`: hex accent color (optional)

`spoiler`: hides content until revealed (optional)

```yag
{{ $container := componentBuilder
    "container" (sdict
        "color" 0xF5CDF6
        "spoiler" false
        "components" (componentBuilder
            "text" "🍲 **Lasagna Recipe**"
            "buttons" (cslice
                (cbutton (sdict "label" "Start" "custom_id" "start" "style" "primary"))
                (cbutton (sdict "label" "Cancel" "custom_id" "cancel" "style" "danger"))
            )
        )
    )
}}
```

![example of container](container.png)

### Collapsible

A block of foldable items.
Each item shows its label, and the reader expands it to see the components inside.
Useful for long messages where most readers only care about one part.

`items`: A slice of 1 to 10 sdicts, each with:

- `label`: the item's header, between 1 and 100 characters
- `description`: an optional line under the label, max 100 characters
- `expanded`: optional bool, whether the item starts open
- `components`: the components inside, at least one

An item can only hold action rows, sections, text, galleries, files and separators.
Containers and nested collapsibles are not allowed.

```yag
{{ $collapsible := componentBuilder
    "collapsible" (sdict
        "items" (cslice
            (sdict
                "label" "Ingredients"
                "expanded" true
                "components" (componentBuilder "text" "`200g` pasta sheets\n`500g` minced beef")
            )
            (sdict
                "label" "Method"
                "description" "Takes about an hour"
                "components" (componentBuilder "text" "1. Boil pasta\n2. Cook beef\n3. Layer and bake")
            )
        )
    )
}}
```

### Overflow Menu

A compact button that opens a list of actions, so a message can offer more
choices than its five button slots allow.
See [coverflowMenu](/docs/reference/templates/functions#coverflowmenu).

- Items can be grouped under optional headings with `groups`, or listed flat with `items`

- Between 1 and 8 groups, and at most 8 items across all of them

- Usable anywhere a button is, and as a section's accessory

- Clicking an item triggers your command with `.IsMenuAction` set instead of `.IsButton`

```yag
{{ $overflow := componentBuilder
    "interactive_components" (coverflowMenu
        "groups" (cslice
            (sdict "label" "Servings" "items" (cslice
                (sdict "label" "Halve" "custom_id" "halve")
                (sdict "label" "Double" "custom_id" "double")
            ))
            (sdict "items" (cslice
                (sdict "label" "Start over" "custom_id" "reset" "style" "danger")
            ))
        )
    )
}}
```

### Buttons

Interactive buttons users can click.
Can be single or multiple. see [cbutton](/docs/reference/templates/functions#cbutton).

- Maximum 25 buttons total (5 rows \* 5 buttons)

- Link buttons don’t need a `custom_id`

```yag
{{ $buttons := componentBuilder
    "buttons" (cslice
        (cbutton "label" "-" "custom_id" "decrease" "style" "danger")
        (cbutton "label" "+" "custom_id" "increase" "style" "success")
        (cbutton "label" "Random" "custom_id" "random" "style" "secondary")
    )
}}
```

![example of buttons](button.png)

### Menus

Select menus for user options. see [cmenu](/docs/reference/templates/functions#cmenu).

- Maximum 5 menus per message

- Each menu occupies its own row

```yag
{{ $menu := componentBuilder
    "menus" (cmenu
        "custom_id" "unit-select"
        "options" (cslice
            (sdict "label" "Metric" "value" "metric")
            (sdict "label" "Imperial" "value" "imperial")
            (sdict "label" "Kelvin" "value" "kelvin")
        )
    )
}}
```

![example of menus](menu.png)

### Interactive Components

Mix of buttons and menus, auto-distributed. see [cbutton](/docs/reference/templates/functions#cbutton) and [cmenu](/docs/reference/templates/functions#cmenu), respectively.

Accepts:

- Single component

- Slice of components

- Slice of slices (to define rows)

```yag
{{ $interactive := componentBuilder
    "interactive_components" (cslice
        (cbutton "label" "Approve" "custom_id" "approve" "style" "success")
        (cbutton "label" "Reject" "custom_id" "reject" "style" "danger")
        (cmenu
            "custom_id" "priority-select"
            "options" (cslice
                (sdict "label" "High" "value" "high")
                (sdict "label" "Medium" "value" "medium")
                (sdict "label" "Low" "value" "low")
            )
        )
    )
}}
```

### Meta keys

- `allowed_mentions`: control pings (users, roles, everyone)

- `reply`: message ID to reply to

- `silent`: suppress notifications

- `ephemeral`: message visible only to interaction user (only available in interactions)

###### Example

This example combines text, sections, gallery, files, buttons, menus, and container styling into a single, cohesive layout.

```yag
{{ $section := sdict
    "text" "🍲 **Lasagna Recipe**"
    "button" (cbutton "label" "Set Servings" "custom_id" "set-servings" "style" "primary")
}}

{{ $pasta := cslice "### Ingredients" "`200g` pasta sheets" "`500g` minced beef" "`300ml` tomato sauce" "`200g` mozzarella cheese" "`1` onion, diced" }}

{{ $oven := cslice "### Oven Settings" "Mode: `Bake`" "Temp: `180°C`" "Time: `45 minutes`" }}

{{ $gallery := cslice
    (sdict "media" "https://http.cat/420" "description" "Step 1: Prep ingredients")
    (sdict "media" "https://http.cat/451" "description" "Step 2: Into the oven!" "spoiler" true)
}}

{{ $file := cslice
    (sdict
        "content" "Step 1: Boil pasta\nStep 2: Cook beef with onion\nStep 3: Layer pasta, beef, sauce, cheese\nStep 4: Bake at 180°C for 45 min"
        "name" "lasagna_recipe"
    )
    (sdict
        "content" "Tips:\n- Use fresh herbs for better flavor\n- Let it rest 10 min before serving"
        "name" "lasagna_tips"
        "spoiler" true
    )
}}

{{ $buttons := cslice
    (cbutton "label" "➖ Less Cheese" "custom_id" "less-cheese" "style" "danger")
    (cbutton "label" "➕ More Cheese" "custom_id" "more-cheese" "style" "success")
    (cbutton "label" "🍷 Suggest Wine Pairing" "custom_id" "wine" "style" "secondary")
}}

{{ $menus := cmenu
    "custom_id" "sauce-select"
    "options" (cslice
        (sdict "label" "Classic Tomato" "value" "tomato")
        (sdict "label" "White Sauce" "value" "bechamel")
        (sdict "label" "Spicy Arrabbiata" "value" "arrabbiata")
    )
}}

{{ $comp := componentBuilder
    "silent" true
    "container" (sdict
        "color" 0xF5CDF6
        "components" (componentBuilder
            "section" $section
            "text" $pasta
            "separator" true
            "text" $oven
            "gallery" $gallery
            "file" $file
            "separator" true
            "buttons" $buttons
            "menus" $menus
        )
    )
}}

{{ sendMessage nil $comp }}
```

![example of full](all.png)

## Component Builder Helper Functions

The helper function provides methods to construct, manipulate, and get Discord V2 message components programmatically.

These methods allow you to build complex layouts incrementally and retrieve them in a format that Discord understands.

### componentBuilder.Add

Adds a single component entry to the builder under the given key.

```yag
{{ $cb.Add <key> <value> }}
```

Parameters:

- `key` – The top-level key for the component (e.g., "text", "section", "buttons").
- `value` – The component data (string, sdict, Button, SelectMenu, etc.).

###### Example

```yag
{{ $builder := componentBuilder }}
{{ $section := sdict
    "text" "🍲 **Lasagna Recipe**"
    "button" (cbutton "label" "Set Servings" "custom_id" "set-servings" "style" "primary")
}}
{{ $builder.Add "section" $section }}
```

### componentBuilder.AddSlice

Adds multiple components under one key.

```yag
{{ $cb.AddSlice <key> <values...> }}
```

Parameters:

- `key` – The top-level key for the component (e.g., "text", "section", "buttons").
- `values` – The component data (string, sdict, Button, SelectMenu, etc.).

###### Example

```yag
{{ $builder := componentBuilder }}
{{ $pasta := cslice
    "### Ingredients"
    "`200g` pasta sheets"
    "`500g` minced beef"
    "`300ml` tomato sauce"
    "`200g` mozzarella cheese"
    "`1` onion, diced"
}}
{{ $builder.AddSlice "text" $pasta }}
```

### componentBuilder.Merge

Combine another builder into the current one.

```yag
{{ $cb.Merge <componentBuilder> }}
```

Parameters:

- `other` – The builder to merge.

###### Example

```yag
{{ $builder1 := componentBuilder }}
{{ $builder2 := componentBuilder }}
{{ $oven := cslice
    "### Oven Settings"
    "Mode: `Bake`"
    "Temp: `180°C`"
    "Time: `45 minutes`"
}}
{{ $section := sdict
    "text" "🍲 **Lasagna Recipe**"
    "button" (cbutton "label" "Set Servings" "custom_id" "set-servings" "style" "primary")
}}
{{ $builder1.Add "section" $section }}
{{ $builder2.AddSlice "text" $oven }}
{{ $builder1.Merge $builder2 }}
```

### componentBuilder from a message

Passing a message object to `componentBuilder` rebuilds a builder from the components already on that message.
This is the easy way to edit one component of an existing message without describing the whole layout again.

```yag
{{ $cb := componentBuilder .Message }}
{{ $cb.Add "text" "Edited!" }}
{{ editMessage nil .Message.ID $cb }}
```

File components are dropped when rebuilding, because their contents are not carried on the message object.

### Saving a builder to the database

A `componentBuilder` can be stored with [`dbSet`](/docs/custom-commands/database) and read back later, so a layout can be built in one custom command and reused in another.

```yag
{{ dbSet 0 "my_layout" $cb }}

{{/* later, in another custom command */}}
{{ $cb := (dbGet 0 "my_layout").Value }}
{{ sendMessage nil $cb }}
```

Values nested too deeply to store are rejected with `componentBuilder value is nested too deeply to store`.

### componentBuilder.Set

Replace the component carrying a given custom ID.

```yag
{{ $cb.Set <custom id> <component> }}
```

Parameters:

- `custom id` – The custom ID of the component to replace.
- `component` – The component to put in its place.

This is how you change one button or menu on a message without rebuilding the whole layout, and it is the only
way to change the button attached to a section.

### componentBuilder.Del

Remove the component carrying a given custom ID.

```yag
{{ $cb.Del <custom id> }}
```

A section's button cannot be removed this way, because a section requires one; replace it with
[componentBuilder.Set](#componentbuilderset) instead.

### componentBuilder.Get

Retrieve components stored under a key.

```yag
{{ $components := $cb.Get <key> }}
```

Parameters:

- `key` – The top-level key for the component (e.g., "text", "section", "buttons").

###### Example

```yag
{{ $textComponents := $builder1.Get "text" }}
```

`$textComponents` now contains the ingredient and oven text slices.

---

Here's an example of how to use the helper function to create a complex layout:

###### Example (with helper function)

```yag
{{ $section := sdict
    "text" "🍲 **Lasagna Recipe**"
    "button" (cbutton "label" "Set Servings" "custom_id" "set-servings" "style" "primary")
}}
{{ $pasta := cslice
    "### Ingredients"
    "`200g` pasta sheets"
    "`500g` minced beef"
    "`300ml` tomato sauce"
    "`200g` mozzarella cheese"
    "`1` onion, diced"
}}
{{ $oven := cslice
    "### Oven Settings"
    "Mode: `Bake`"
    "Temp: `180°C`"
    "Time: `45 minutes`"
}}
{{ $gallery := cslice
    (sdict "media" "https://http.cat/420" "description" "Step 1: Prep ingredients")
    (sdict "media" "https://http.cat/451" "description" "Step 2: Into the oven!" "spoiler" true)
}}
{{ $file := cslice
    (sdict
        "content" "Step 1: Boil pasta\nStep 2: Cook beef with onion\nStep 3: Layer pasta, beef, sauce, cheese\nStep 4: Bake at 180°C for 45 min"
        "name" "lasagna_recipe"
    )
    (sdict
        "content" "Tips:\n- Use fresh herbs for better flavor\n- Let it rest 10 min before serving"
        "name" "lasagna_tips"
        "spoiler" true
    )
}}
{{ $buttons := cslice
    (cbutton "label" "➖ Less Cheese" "custom_id" "less-cheese" "style" "danger")
    (cbutton "label" "➕ More Cheese" "custom_id" "more-cheese" "style" "success")
    (cbutton "label" "🍷 Suggest Wine Pairing" "custom_id" "wine" "style" "secondary")
}}
{{ $menus := cmenu
    "custom_id" "sauce-select"
    "options" (cslice
        (sdict "label" "Classic Tomato" "value" "tomato")
        (sdict "label" "White Sauce" "value" "bechamel")
        (sdict "label" "Spicy Arrabbiata" "value" "arrabbiata")
    )
}}

{{ $builder := componentBuilder }}

{{ $builder.Add "section" $section }}

{{ $builder.AddSlice "text" $pasta }}

{{ $builder.Add "separator" true }}

{{ $builder.AddSlice "text" $oven }}

{{ $builder.Add "separator" true }}

{{ $builder.Add "gallery" $gallery }}
{{ $builder.Add "file" $file }}

{{ $builder.Add "separator" true }}

{{ $builder.Add "buttons" $buttons }}
{{ $builder.Add "menus" $menus }}

{{ $container := componentBuilder }}

{{ $container.Add "container" (sdict
    "color" 0xF5CDF6
    "components" $builder
  )
}}

{{ sendMessage nil $container }}
```
