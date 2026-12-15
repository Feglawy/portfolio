---
title: Local Homelab
summary: Built a self-hosted homelab across a Raspberry Pi Zero 2 W and a Linux PC, using Docker Compose, Nginx reverse proxy, and Tailscale for remote access.
tags: [Linux, Docker, Docker Compose, Networking, Raspberry Pi, Nginx, Tailscale, Self-hosting]
thumbnail: /projects/homelab/homelab.jpg
order: 6
---

## Overview

I built a personal homelab to gain practical experience with Linux server administration, networking, self-hosted applications, and infrastructure management.

The project started with an old mobile phone repurposed as a home server running Nginx and Vaultwarden. After the device stopped working, I migrated the setup to a Raspberry Pi Zero 2 W and gradually expanded the environment.

## Infrastructure

The homelab evolved across multiple devices:

- **Initial setup:** Repurposed an old mobile phone to host services.
- **Raspberry Pi migration:** Migrated the setup to a Raspberry Pi Zero 2 W.
- **Additional compute:** Used my personal Linux PC to host services that exceeded the Pi's available memory and processing capacity.

## Services and technologies

- **Docker Compose:** Used to define and manage containerized services.
- **Nginx:** Configured as a reverse proxy to route requests to hosted services.
- **Vaultwarden:** Self-hosted password management, made accessible remotely.
- **Tailscale:** Configured on the Raspberry Pi to provide secure remote access to Vaultwarden without directly exposing it to the public internet.
- **Calibre:** Hosted an ebook library management service.
- **Jellyfin:** Hosted a personal media server.
- **SSH:** Used for remote server administration and service management.

## Architecture and decisions

I distributed services across the Raspberry Pi and my personal PC based on available hardware resources.

The Raspberry Pi Zero 2 W became the primary lightweight server, while the PC handled services with higher resource requirements.

Docker Compose simplified service deployment and management, while Nginx acted as a reverse proxy for routing requests to the appropriate services.

For remote connectivity, I configured Tailscale on the Raspberry Pi. I intentionally limited remote access to the services I needed remotely, particularly Vaultwarden, while keeping media services available only within my local environment.

## Challenges

The main challenge was working with limited hardware resources, particularly the Raspberry Pi's memory capacity.

Instead of trying to run every service on one device, I distributed workloads across multiple machines. This gave me practical experience with managing services across different hosts and making infrastructure decisions based on resource constraints.

## What I learned

- Linux server administration and SSH.
- Containerized application deployment with Docker Compose.
- Reverse proxy configuration with Nginx.
- Remote access and private networking with Tailscale.
- Self-hosting and maintaining multiple services.
- Resource allocation across multiple machines.
- Troubleshooting hardware and infrastructure limitations.

## Future improvements

I plan to expand the homelab with additional infrastructure and network services as hardware resources allow.
