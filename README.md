# Jarvis Discord Gateway

A small Discord gateway bot for Cinder and Crown LLC. It listens on configured channels and forwards each message to a Jarvis listener endpoint.

Tokens, listener URLs, and secrets are supplied at runtime through environment variables. They are not stored in this repository.

`package.json` describes this project as: "Jarvis Discord Gateway for Cinder & Crown." The GitHub description is: "Gateway for Jarvis to Discord."

This README does not claim the bot is running in production.

## Run

```bash
npm start
```

Requires Node.js and these environment variables:

- `JARVIS_BOT_TOKEN`
- `JARVIS_LISTENER_URL`
- `JARVIS_SECRET`

## License

Licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE). Related branding is a trademark of Cinder and Crown LLC. See [TRADEMARKS.md](TRADEMARKS.md).
