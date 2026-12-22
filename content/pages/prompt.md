Title: Prompt
Slug: prompt
status: hidden

The default prompt shows your username, the short hostname, and the database
name, for example `alice@db:shop>`. Its format is `'\u@\h:\d> '`. If the
default prompt exceeds 30 characters, pgcli shortens it to `'\d> '`.

## Customize the prompt

To try a different prompt for one session, pass `--prompt` when starting pgcli.

```bash
pgcli --prompt '\d\T\# ' shop
```

For a regular user connected to `shop`, this displays `shop>` when idle,
`shop*>` inside a transaction, and `shop!>` if the transaction has failed.

To keep this format, set `prompt` in the `[main]` section of your
[config file]({filename}/pages/config.md).

```text
[main]
prompt = '\d\T\# '
```

The `--prompt` option overrides the config file. When connecting with a
DSN alias, you can use `--prompt-dsn` to override both settings for that
connection. For example, if you have an alias named `reports`, try
`pgcli -D reports --prompt-dsn '\dsn_alias:\d> '`.

## Format sequences

* `\u` shows the username.
* `\h` shows the short hostname (`db` for `db.example.com`). IP addresses stay intact.
* `\H` shows the full host.
* `\d` shows the database name.
* `\p` shows the database port.
* `\i` shows the PostgreSQL backend process ID.
* `\#` shows `#` for a superuser and `>` for other users.
* `\T` shows `*` in a transaction, `!` in a failed transaction, `?` when disconnected, and nothing when idle.
* `\dsn_alias` shows the DSN alias, if used.
* `\service` shows the PostgreSQL service name, if used.
* `\t` shows the current date and time.
* `\n` starts a new line.
