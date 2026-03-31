data "aws_caller_identity" "current" {}

resource "aws_s3_bucket" "bucket" {
  bucket = "${var.s3_bucket_name}-${data.aws_caller_identity.current.account_id}-${terraform.workspace}"

  tags = var.s3_tags
}