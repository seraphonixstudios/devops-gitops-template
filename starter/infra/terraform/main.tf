terraform {
  required_version = ">= 1.5"
}

provider "aws" {
  region = var.region
}

module "network" {
  source = "./modules/network"
}

module "eks" {
  source = "./modules/eks"
}

variable "region" {
  type    = string
  default = "us-east-1"
}
