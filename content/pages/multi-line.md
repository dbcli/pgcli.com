Title: Multi-line Mode
Slug: multi-line
status: hidden

By default, `Enter` runs the current query, even without a semicolon.
Press `F3` to toggle multi-line mode for the current session. The toolbar
shows whether it's on.

## Run a query when it ends with a semicolon

The default multi-line mode is `psql`. Try typing these two lines, pressing
`Enter` after each one.

```sql
SELECT
1;
```

The first `Enter` starts a new line. The second runs the query. A trailing
comment such as `SELECT 1; -- note` also works. Backslash commands such as
`\dt` run on `Enter` without a semicolon.

To start every session this way, set `multi_line = True` under `[main]` in
your [config file]({filename}/pages/config.md) and leave `multi_line_mode`
set to `psql`.

## Review several statements before running them

Set both options under `[main]` in your config file.

```ini
[main]
multi_line = True
multi_line_mode = safe
```

In `safe` mode, `Enter` inserts a new line even after a semicolon. Press
`Esc` then `Enter` (or `Alt+Enter`) to run the entire buffer. This also
works for a single query without a final semicolon.
