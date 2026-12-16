# Learn Network

A website for learning computer networking fundamentals in Indonesian. Each chapter provides a concise explanation, small Node.js programs and commands you can run yourself together with their expected output, and a summary.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). The site is published at https://ko-learn.github.io/learn-network/.

## Running locally

```bash
npm install
npm run dev             # http://localhost:4321/learn-network/
npm run build           # output in dist/
npm run preview
npm run check:examples  # runs the examples in the lessons and compares their output
```

`check:examples` requires Node.js 22.13 or later and Bash (Git Bash on Windows).

## Content structure

The lessons are located in `src/content/docs/`, with one folder per section:

| Folder | Topics |
|---|---|
| `getting-started/` | Introduction to Networking, Setup |
| `model/` | The OSI Model, The TCP/IP Model and Encapsulation |
| `ip/` | Ethernet, MAC, and ARP, IPv4 Addresses, Subnets and CIDR, Routing, Private Addresses and NAT, IPv6 |
| `transport/` | Ports and Sockets, TCP, UDP |
| `services/` | DNS, DHCP, HTTP and TLS, Load Balancer Basics |
| `practical/` | Network Troubleshooting, Firewalls and VPNs, Ping and Traceroute |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-network`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://<owner>.github.io/learn-network/`.

If the repository is renamed, update `base` in `astro.config.mjs` accordingly.
