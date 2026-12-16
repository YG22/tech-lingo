<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep vocabulary matching and set lookup in `src/lib/word-search.ts`, with search state in the home URL, so results and navigation share one source of truth.
- Empty search inputs follow the interface language direction; entered queries use automatic direction, with clear-button spacing tied to its physical position to avoid mixed-language overlap.
