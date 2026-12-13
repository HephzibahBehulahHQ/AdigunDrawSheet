# AdigunDrawSheet project brief

Use the current production editor as the baseline. Maintain a local-first browser diagram editor and whiteboard for flowcharts, UML, BPMN, network and cloud architecture, wireframes, and freehand work. Guest users can draw, connect, edit, save, reopen, import, export, print, and share supported diagrams.

## Product constraints

- Preserve the existing canvas, two-row toolbar, floating panels, and Studio routing. Keep default diagram zoom at 100%. Change the interface only when the owner asks.
- Start with an empty canvas. Write diagram contents only on explicit save. Warn about unsaved edits before exit or replacement.
- Keep diagram components editable and connectable where the stencil supports it. Use the pinned upstream definitions and licenses. Follow the catalog and menu order when auditing or implementing.
- Keep workspace presets separate from appearance. Maintain English, German, Yorùbá, and Nigerian Pidgin interface text without translating user diagram contents.
- Keep cloud and account features gated until their real providers pass hosted acceptance. Account work must preserve product isolation. Do not add AI features during the current project scope.

## Implementation and release

[README.md](README.md) records measured production counts. The [menu inventory](ADIGUNDRAWSHEET%20MENU%20LIST.md) maps current commands to source. [HANDOFF.md](HANDOFF.md) records the pinned references, operating rules, and remaining verification.

Use the existing checkout and dependencies. Test that affected features work through their normal entry points. Compare layout and stencil behavior with the pinned draw.io source and official docs. Keep releases small, run staging checks, merge and deploy approved changes, and verify the live workspace revision.
