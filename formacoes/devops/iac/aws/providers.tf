data "aws_caller_identity" "current" {}

terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "6.36.0"
    }
  }

  backend "s3" {
    bucket    = "rocketseat-state-600496202846"
    region  = "us-east-2"
    key     = "terraform.tfstate"
    encrypt = true

    profile = "bw3sley"
  }
}

provider "aws" {
  profile = "bw3sley"
}

resource "aws_s3_bucket" "terraform_state" {
  bucket = "rocketseat-state-${data.aws_caller_identity.current.account_id}"

  lifecycle {
    prevent_destroy = true
  }
}

resource "aws_s3_bucket_versioning" "terraform_state" {
  bucket = aws_s3_bucket.terraform_state.bucket

  versioning_configuration {
    status = "Enabled"
  }

  depends_on = [aws_s3_bucket.terraform_state]
}