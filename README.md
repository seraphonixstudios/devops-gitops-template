DevOps Platform & GitOps Template

A starter repository for building a GitOps-driven DevOps platform with cluster provisioning, CI/CD pipelines, policy-as-code, and observability.

What’s inside:
- GitOps engine (ArgoCD or Flux) and IaC patterns
- Multi-env pipelines and cluster bootstrap
- Policy-as-code libraries (OPA/Gatekeeper)
- Secrets management patterns
- Observability stack and dashboards
- Starter Kubernetes manifests and CI/CD workflows

Next steps: pick your cloud provider and Git provider and I’ll tailor the starter for you.

UI Smoke Tests
- Run UI tests from: starter/tests/ui
- Commands:
  1) cd devops-gitops-template/starter/tests/ui
  2) npm install
  3) npm run test-ui
- Tests cover test-errors.html across Chromium, Firefox, and WebKit; ensure the Notifications UI server is running (port 4000).
