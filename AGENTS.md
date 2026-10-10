# Project decisions

- Send contact-form messages through a server-only TanStack `createServerFn` and keep the provider API key out of browser code, so credentials are not exposed to visitors.