Deployment Guide — DevOps GitOps Template

Local development
- docker-compose with a minimal Kubernetes-control-plane flavor (kind/k3d)
- Local GitOps repo mirroring prod

Production considerations
- Cloud IaC modules; multi-env promotion gates; policy checks
- Centralized secret management and audit logs
