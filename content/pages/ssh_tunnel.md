Title: SSH tunnel
Slug: ssh_tunnel
status: hidden

If the database is reachable only from an SSH server, pgcli can open a tunnel
through that server. With pip, install the optional SSH support in the same
environment as pgcli.

```bash
python -m pip install 'pgcli[sshtunnel]'
```

The PostgreSQL URI names the database as seen from the SSH server.
`--ssh-tunnel` names the SSH server as seen from your computer.
The examples below assume you can log in to the SSH server with a key.

## PostgreSQL runs on the SSH server

```
----------------------------------------------------------------------

                            |
-------------+              |     +----------+ my.server.com
    LOCAL    |              |     |  REMOTE  | :22 SSH
    CLIENT   | <== SSH Tunnel ==> |  SERVER  | :5432 Postgres instance
-------------+              |     +----------+
                            |
                         FIREWALL (only port 22 is open)

----------------------------------------------------------------------
```
Here, `localhost` refers to the SSH server. The default ports are 22 for
SSH and 5432 for PostgreSQL.

```bash
pgcli postgresql://user@localhost/mydatabase --ssh-tunnel my.server.com
```

## PostgreSQL runs on a private host

```
--------------------------------------------------------------------------------------------------


-------------+                    +----------+ my.server.com   +---------+ my.private.server.com
    LOCAL    |                    |  REMOTE  | :1022 SSH       | PRIVATE | :7777 Postgres instance
    CLIENT   | <== SSH Tunnel ==> |  SERVER  | <=============> | SERVER  |
-------------+                    +----------+                 +---------+
                                  my.server.com is the
                                  only server with access
                                  to my.private.server.com

--------------------------------------------------------------------------------------------------
```
Connect to the SSH server as `john` on port 1022. From there, reach
PostgreSQL as `user` on port 7777.

```bash
pgcli postgresql://user@my.private.server.com:7777/mydatabase \
    --ssh-tunnel john@my.server.com:1022
```

## Choose a tunnel automatically

In the [config file]({filename}/pages/config.md), match a database host
under `[ssh tunnels]` or a connection alias under `[dsn ssh tunnels]`.
Both sections use regular expressions.

```ini
[alias_dsn]
reports = postgresql://user@my.private.server.com:7777/mydatabase

[dsn ssh tunnels]
^reports$ = john@my.server.com:1022

[ssh tunnels]
^my\.private\.server\.com$ = my.server.com
```

With this configuration, `pgcli -D reports` uses the alias rule and connects
to the SSH server as `john` on port 1022. Passing the database URI directly
uses the host rule and port 22. The first match in each section wins.
An explicit `--ssh-tunnel` takes precedence over both sections.

## Caveats
* [ProxyJump](https://man.openbsd.org/ssh_config#ProxyJump) directives are
[not supported yet](https://github.com/pahaz/sshtunnel/issues/244) by [sshtunnel](https://github.com/pahaz/sshtunnel)
which is the library we use to create SSH tunnels.
A workaround is to replace the `ProxyJump` directive by a `ProxyCommand` directive.
Example: `ProxyJump %r@bastion.server.com` becomes `ProxyCommand ssh %r@bastion.server.com -W %h:%p`.
* [Include](https://man.openbsd.org/ssh_config#Include) directives are
[not supported yet](https://github.com/paramiko/paramiko/pull/1892) by
[paramiko](https://github.com/paramiko/paramiko), the Python SSH implementation used by `sshtunnel`.
The workaround is to put everything in your main config file.

