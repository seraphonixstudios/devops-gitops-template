DevOps GitOps Template — Architecture

- Git as source of truth; CI/CD pushes to clusters via GitOps
- IaC modules for cluster provisioning (Terraform/Pulumi)
- GitOps controllers (ArgoCD/Flux) with drift detection
- Policy-as-code (OPA/Gatekeeper) for RBAC, quotas, and security gates
- Secrets management (Vault, Sealed Secrets)
- Observability (Prometheus, Grafana, Tempo)
- Multi-env separation with approvals and rollback
