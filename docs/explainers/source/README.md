# README explainers

The GIFs in `docs/explainers/` are animated illustrations of Goodframes screens, built as
React scenes with the Stageshow kit and recorded to GIF. They use the app's own colors and
type (from `photocull/ui/styles.css`) and photos cropped from `docs/screenshots/`.

| Scene | GIF | Story |
|---|---|---|
| `gf-brief` | `brief.gif` | Describe the shoot, Claude replies, the brief and its price fill in, start the cull |
| `gf-moment` | `moment.gif` | Three frames scored, the pick lands with its reason, overruled, undone with `U` |
| `gf-gem` | `gem.gif` | A dark frame marked as a hidden gem, `E` shows it after the edit recipe |

## Rebuilding

1. Copy every folder here (`gf-brief`, `gf-moment`, `gf-gem` and the shared `gf-assets`)
   into Stageshow's `examples/`.
2. Run the Stageshow playground and open `?capture=gf-moment` (and the others) to preview.
3. Record the capture route and encode at 1000 px wide, 20 fps. Each script calls
   `a.mark('end')` before its final hold, so a recorder can stop on the payoff instead of
   catching the loop restarting.
