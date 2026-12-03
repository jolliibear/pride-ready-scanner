# Install Pride Ready Scanner

Portable edition **1.14.1**. This guide describes the official private-preview packages available through the [Pride Ready start page](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/start).

## Get the official package

Sign in, join Pride Ready and use the download available to your account. The full package is named `Pride_Ready_Scanner_1.14.1_Portable.zip`; the separate Claude upload package is `Pride_Ready_Scanner_1.14.1_Claude_Skill.zip`.

Keep the complete extracted folder together. The local MCP runtime requires Python 3.10 or later. Your AI host provides the model and the ability to read your website or document.

## Claude Code

Extract the portable ZIP. From the directory containing `pride-ready-scanner`, run:

```sh
claude --plugin-dir ./pride-ready-scanner
```

Check that the Pride Ready skills and local tools appear in the session. The package uses Claude's native plugin manifest and `${CLAUDE_PLUGIN_ROOT}` paths.

## Gemini CLI

Extract the same portable ZIP, then run:

```sh
gemini extensions install ./pride-ready-scanner
```

Open a new Gemini CLI session and inspect `/extensions list` and `/skills list`. The package includes `gemini-extension.json` and uses `${extensionPath}`. This route is for Gemini CLI.

## Agent Plugins and local MCP clients

For an application that supports Agent Plugins 1.0, use its plugin installation flow with the full extracted folder. The package includes `plugin.json` and `mcp.json` with `${PLUGIN_ROOT}` paths.

For an application with local MCP settings, generate a configuration containing the actual executable and file paths on your computer:

```sh
python3 pride-ready-scanner/runtime/configure.py
```

Merge the printed `pride-ready-scanner` entry into your existing configuration. The helper only prints configuration; it does not change settings or connect an account. Use `--client codex` for TOML or `--client vscode-legacy` for the legacy VS Code `servers` format.

On Windows, use the Python command installed on that computer. Native descriptors default to `python3`; update their executable setting if your installation uses a different command.

## Claude Custom Skills

Upload `Pride_Ready_Scanner_1.14.1_Claude_Skill.zip` through the host's Custom Skills controls, then enable it. Enable code execution where required by that host. This package contains one Skill root and its references; this route does not start a local stdio process in the browser.

## Try a real source

Provide a short document you are authorised to use or a public website, and ask:

> Use Pride Ready to review this source for LGBTQ+ customer or talent experience. Identify the material you read, connect findings to evidence, separate missing information from proposals, and suggest practical changes with someone responsible and a way to verify them.

If the host cannot read a page, provide its text or a document. The output should identify any source it could not access and any check it could not run.

## Hosted services

The portable analysis core can run independently of the hosted inbox. The official website currently uses ChatGPT sign-in for membership and download access. Submitting a report, managing permissions and receiving a receipt use the existing authenticated service and separate user choices.

External-client authentication to that private service has not been verified. The supplied local adapters contain no shared access token and do not enable a private remote connection automatically.

## Host format documentation

- [Claude plugin format](https://code.claude.com/docs/en/plugins/manifest-reference)
- [Gemini extension format](https://geminicli.com/docs/extensions/reference/)
- [Agent Plugins MCP format](https://agent-plugins.org/plugin-authors/mcp-servers)
- [VS Code agent plugin formats](https://code.visualstudio.com/docs/agents/reference/agent-plugin-reference)
- [Claude Custom Skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)

These links document installation formats. They are not vendor endorsements or marketplace listings for Pride Ready.
