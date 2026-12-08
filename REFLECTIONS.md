# CW-06 Required Reflections

## 1. Component Design & Reusability
Breaking the page into focused components makes each part easier to understand, reuse, and update. `Counter` owns the count and its button, while `List` only displays the items it receives. I could reuse `List` in a student or task app by passing it a different array and changing its display fields. `FilteredList` handles search and type selection, so a bug in filtering can be investigated without changing the counter.

## 2. State vs Props in UI Management
State is data a component owns and changes; props are read-only values a parent passes to a child. `Counter` owns its count, while `App` passes the produce array to `FilteredList`, which passes matching items to `List`. Calling `setState` tells React that state changed so React can render the updated output. Directly assigning to `this.state.count` does not follow React's update process and may leave the displayed value stale.

## 3. Asset Organization & Scalability
With 50 components, I would group related features into folders such as `components/counter`, `components/produce`, and `components/layout`, keeping each component's JSX and CSS together when useful. I would use PascalCase component filenames and matching component names. Shared helpers would go in `utils`, shared styles and design tokens in `styles`, images in `assets`, and tests beside the component they cover. This keeps related code discoverable and limits unrelated changes.

## 4. DOM vs React's Virtual DOM
With direct DOM methods, I would find and manually change an element after each event, which can become difficult to coordinate as the interface grows. React instead describes the UI from state and props, renders that description, compares it with the previous one, and commits needed DOM changes. For a counter click, the displayed count needs to change while unrelated page content can remain as-is. A render does not necessarily mean every DOM node changes, and targeted updates do not guarantee better performance in every case. Manually editing DOM nodes that React controls can cause the two views to conflict.

## 5. UI/UX Decisions for Learning & Accessibility
I would give the search input a visible label, keep keyboard focus visible, use clear filter names, and announce result-count or empty-result changes with a status region. The dropdown should be operable with a keyboard and have a clear current selection. Plain instructions and a visible example help beginners understand how search and type filters combine. The Virtual DOM can be abstract for new developers, so I would explain it as React comparing UI descriptions and then updating the necessary browser DOM, while clarifying that it is not a second browser DOM.
