# Advent of dbt

Advent of dbt is a puzzle calendar for people who already know dbt basics. It ran in December 2026, and **all 12 days are open for good: start whenever you like, nothing is timed.** Each day has a short story and a two-part challenge that teaches one feature of dbt v2, in this one dbt project, which grows a little every day. Everything runs locally on DuckDB.

**The puzzles are on the website: https://dbt-labs.github.io/advent-of-dbt/.** It lists the topic of each day, with links to the docs. Start with its [Start here](https://dbt-labs.github.io/advent-of-dbt/start-here.html) page.

## Get started

You need **dbt 2.0.13 or later** ([how to install it](https://docs.getdbt.com/docs/local/install-dbt?version=2)) and git.

```shell
git clone https://github.com/dbt-labs/advent-of-dbt.git
cd advent-of-dbt
git checkout -f day-01-start
dbt deps
dbt build
```

This loads the seeds into a local DuckDB file (`advent_of_dbt.duckdb`) and builds everything. Each day's page on the website says what to do next.

Every day has a `day-NN-start` tag and a `day-NN-solution` tag here.

## Jump to any day

Get the tags, check out the day you want and carry on:

```shell
git fetch --tags --force
git checkout -f day-07-start
git clean -fd
```

`git checkout -f` throws away your changes to the project's files, and `git clean -fd` deletes the files you added, so copy anything you want to keep first.

## Where to talk

Join `#advent-of-dbt` in the [dbt Community Slack](https://www.getdbt.com/community/join-the-community), with one thread per day. Please keep answers out of the main channel. Share your progress on LinkedIn with `#AdventOfdbt`.

## Support

This project is provided as-is, without SLAs, and is maintained on a best-effort basis. To report a problem or ask a question, open an issue. To report a security vulnerability, follow the [dbt Labs security policy](https://github.com/dbt-labs/.github/blob/main/SECURITY.md) and do not use a public issue.

## License

[Apache 2.0](LICENSE)
