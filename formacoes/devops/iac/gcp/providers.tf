terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "7.25.0"
    }
  }
}

provider "google" {
    project = "rocketseat-iac"
    region = "us-central1"
}